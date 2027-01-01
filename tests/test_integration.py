"""Setup, list, charts and sensors through the WebSocket interface."""

from __future__ import annotations

from datetime import datetime, timedelta
import re
from unittest.mock import patch

from pytest_homeassistant_custom_component.common import async_fire_time_changed

from homeassistant.config_entries import SOURCE_USER
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.helpers import entity_registry as er
from homeassistant.util import dt as dt_util

from custom_components.watchlist.api import Limiter
from custom_components.watchlist.const import DOMAIN
from custom_components.watchlist.diagnostics import async_get_config_entry_diagnostics

from .conftest import BITCOIN, WORLD, yahoo


async def _call(client, command: str, **msg):
    await client.send_json_auto_id({"type": f"{DOMAIN}/{command}", **msg})
    while (reply := await client.receive_json())["type"] != "result":
        pass
    return reply


async def _fill(hass, hass_ws_client):
    client = await hass_ws_client(hass)
    assert (await _call(client, "add", **BITCOIN))["result"] == "crypto_bitcoin"
    assert (await _call(client, "add", **WORLD))["result"] == "etf_vwrl_as"
    await hass.async_block_till_done()
    return client


async def test_panel(hass, entry) -> None:
    assert "watchlist" in hass.data["frontend_panels"]


async def test_add_creates_sensors(hass, entry, hass_ws_client) -> None:
    client = await _fill(hass, hass_ws_client)
    price = hass.states.get("sensor.watchlist_crypto_bitcoin_price")
    assert (price.state, price.attributes["unit_of_measurement"]) == ("46093.0", "EUR")
    assert hass.states.get("sensor.watchlist_etf_vwrl_as_change").state == "0.63"
    assert entry.runtime_data.asset("etf_vwrl_as")["name"] == "Vanguard FTSE All-World UCITS ETF"
    assert (await _call(client, "add", **BITCOIN))["error"]["code"] == "exists"


async def test_unknown_is_not_added(hass, entry, market, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    market(coins=[], status=404)
    assert (await _call(client, "add", **BITCOIN))["error"]["code"] == "not_found"
    assert (await _call(client, "add", **WORLD))["error"]["code"] == "not_found"
    market(fund=yahoo(instrumentType="EQUITY"))
    assert (await _call(client, "add", **WORLD))["error"]["code"] == "not_found"
    assert entry.runtime_data.assets == []


async def test_list_survives_reload(hass, entry, hass_ws_client) -> None:
    client = await _fill(hass, hass_ws_client)
    assert (await _call(client, "sort", order=["etf_vwrl_as", "crypto_bitcoin"]))["success"]
    assert (await _call(client, "sort", order=["etf_vwrl_as"]))["error"]["code"] == "changed"
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert [a["id"] for a in entry.runtime_data.assets] == ["etf_vwrl_as", "crypto_bitcoin"]
    assert hass.states.get("sensor.watchlist_crypto_bitcoin_price").state == "46093.0"


async def test_remove_and_add_again(hass, entry, hass_ws_client) -> None:
    client = await _fill(hass, hass_ws_client)
    assert (await _call(client, "remove", asset_id="crypto_bitcoin"))["success"]
    await hass.async_block_till_done()
    assert hass.states.get("sensor.watchlist_crypto_bitcoin_price") is None
    assert er.async_get(hass).async_get("sensor.watchlist_crypto_bitcoin_price") is None
    assert (await _call(client, "add", **BITCOIN))["success"]
    await hass.async_block_till_done()
    assert hass.states.get("sensor.watchlist_crypto_bitcoin_price").state == "46093.0"


async def test_chart_of_fund_is_cached(hass, entry, hass_ws_client, aioclient_mock) -> None:
    client = await _fill(hass, hass_ws_client)
    chart = (await _call(client, "chart", asset_id="etf_vwrl_as", range="1y"))["result"]
    assert chart["base"] == 141.4
    count = aioclient_mock.call_count
    assert (await _call(client, "chart", asset_id="etf_vwrl_as", range="1y"))["result"] == chart
    assert aioclient_mock.call_count == count
    assert (await _call(client, "chart", asset_id="gone", range="1y"))["error"]["code"] == "unknown_asset"


async def test_chart_of_coin(hass, entry, market, hass_ws_client) -> None:
    client = await _fill(hass, hass_ws_client)
    # Yahoo has the same coin
    assert len((await _call(client, "chart", asset_id="crypto_bitcoin", range="5y"))["result"]["points"]) == 7
    # Same symbol, different price: another coin
    market(btc=yahoo(regularMarketPrice=0.02))
    assert len((await _call(client, "chart", asset_id="crypto_bitcoin", range="1m"))["result"]["points"]) == 3
    assert (await _call(client, "chart", asset_id="crypto_bitcoin", range="max"))["error"]["code"] == "one_year_only"


async def test_one_source_down_keeps_the_rest(hass, entry, market, hass_ws_client) -> None:
    await _fill(hass, hass_ws_client)
    market(coin_status=429, fund=yahoo(regularMarketPrice=170))
    async_fire_time_changed(hass, dt_util.utcnow() + timedelta(minutes=11))
    await hass.async_block_till_done(wait_background_tasks=True)
    assert hass.states.get("sensor.watchlist_etf_vwrl_as_price").state == "170.0"
    assert hass.states.get("sensor.watchlist_crypto_bitcoin_price").state == "46093.0"
    # Silent for too long: better no value than an old one
    entry.runtime_data._fetched["crypto_bitcoin"] -= 7 * 3600
    entry.runtime_data.async_update_listeners()
    assert hass.states.get("sensor.watchlist_crypto_bitcoin_price").state == "unavailable"


async def test_guests_look_only(hass, entry, hass_ws_client, hass_read_only_access_token) -> None:
    await _fill(hass, hass_ws_client)
    guest = await hass_ws_client(hass, hass_read_only_access_token)
    assert (await _call(guest, "chart", asset_id="etf_vwrl_as", range="1m"))["success"]
    for command, msg in (("add", BITCOIN), ("remove", {"asset_id": "etf_vwrl_as"}), ("sort", {"order": []}),
                         ("search", {"kind": "etf", "query": "world"})):
        assert (await _call(guest, command, **msg))["error"]["code"] == "unauthorized"
    await guest.send_json_auto_id({"type": f"{DOMAIN}/subscribe"})
    assert (await guest.receive_json())["success"]
    event = (await guest.receive_json())["event"]
    assert event["can_edit"] is False
    assert len(event["assets"]) == 2


async def test_open_view_hears_about_reload(hass, entry, hass_ws_client) -> None:
    client = await hass_ws_client(hass)
    await client.send_json_auto_id({"type": f"{DOMAIN}/subscribe"})
    assert (await client.receive_json())["success"]
    assert (await client.receive_json())["event"]["assets"] == []
    assert await hass.config_entries.async_reload(entry.entry_id)
    assert (await client.receive_json())["event"] == {"closed": True}


async def test_isin_finds_all_exchanges(hass, entry, hass_ws_client, aioclient_mock) -> None:
    def hit(symbol, name="World ETF"):
        return {"symbol": symbol, "longname": name, "quoteType": "ETF", "exchDisp": "X"}

    url = r"https://query1\.finance\.yahoo\.com/v1/finance/search\?.*q="
    aioclient_mock.get(re.compile(url + "IE00B4L5Y983"), json={"quotes": [hit("IWDA.L")]})
    aioclient_mock.get(re.compile(url + "World"), json={"quotes": [hit("IWDA.L"), hit("EUNL.DE"), hit("Z", "Other")]})
    client = await hass_ws_client(hass)
    found = (await _call(client, "search", kind="etf", query="IE00B4L5Y983"))["result"]
    assert [r["ref"] for r in found] == ["EUNL.DE", "IWDA.L"]


async def test_large_ishares_funds_are_found_without_core(hass, entry, hass_ws_client, aioclient_mock) -> None:
    def answer(*symbols):
        return {"quotes": [{"symbol": s, "longname": s, "quoteType": "ETF"} for s in symbols]}

    url = r"https://query1\.finance\.yahoo\.com/v1/finance/search\?.*q=iShares.{1,3}"
    aioclient_mock.get(re.compile(url + "Core"), json=answer("EUNK.DE", "BOTH.DE"))
    aioclient_mock.get(re.compile(url + "MSCI"), json=answer("ESIF.DE", "BOTH.DE"))
    client = await hass_ws_client(hass)
    found = (await _call(client, "search", kind="etf", query="iShares MSCI Europe"))["result"]
    assert [r["ref"] for r in found] == ["EUNK.DE", "BOTH.DE", "ESIF.DE"]


async def test_yahoo_is_asked_openly_and_a_limit_is_respected(hass, entry, market, hass_ws_client, aioclient_mock) -> None:
    client = await hass_ws_client(hass)
    market(status=429)
    count = aioclient_mock.call_count
    assert (await _call(client, "add", **WORLD))["error"]["code"] == "rate_limit"
    # No second attempt through the other host
    assert aioclient_mock.call_count == count + 1
    agent = aioclient_mock.mock_calls[-1][3]["User-Agent"]
    assert "ha-watchlist/" in agent
    assert "Chrome" not in agent


async def test_chart_sizes_are_kept(hass, entry, hass_ws_client, hass_read_only_access_token) -> None:
    client = await hass_ws_client(hass)
    assert entry.runtime_data.snapshot()["view"] == {"overview": "m", "detail": "m", "order": "manual"}
    assert (await _call(client, "view", overview="xl"))["success"]
    assert not (await _call(client, "view", detail="huge"))["success"]
    guest = await hass_ws_client(hass, hass_read_only_access_token)
    assert (await _call(guest, "view", detail="s"))["error"]["code"] == "unauthorized"
    assert await hass.config_entries.async_reload(entry.entry_id)
    assert entry.runtime_data.snapshot()["view"] == {"overview": "xl", "detail": "m", "order": "manual"}


async def test_order_by_name_keeps_the_own_order(hass, entry, hass_ws_client) -> None:
    client = await _fill(hass, hass_ws_client)
    await _call(client, "sort", order=["etf_vwrl_as", "crypto_bitcoin"])

    def shown():
        return [a["id"] for a in entry.runtime_data.snapshot()["assets"]]

    assert shown() == ["etf_vwrl_as", "crypto_bitcoin"]
    assert (await _call(client, "view", order="name"))["success"]
    assert shown() == ["crypto_bitcoin", "etf_vwrl_as"]
    assert (await _call(client, "view", order="manual"))["success"]
    assert shown() == ["etf_vwrl_as", "crypto_bitcoin"]


async def test_config_flow_checks_the_key(hass, market) -> None:
    flow = await hass.config_entries.flow.async_init(DOMAIN, context={"source": SOURCE_USER})
    given = {"currency": "EUR", "interval": 15, "api_key": "wrong"}
    market(coin_status=401)
    result = await hass.config_entries.flow.async_configure(flow["flow_id"], given)
    assert result["errors"] == {"api_key": "invalid_key"}
    market()
    result = await hass.config_entries.flow.async_configure(flow["flow_id"], {**given, "api_key": "right"})
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    entry = hass.config_entries.async_entries(DOMAIN)[0]
    assert "right" not in str(await async_get_config_entry_diagnostics(hass, entry))
    # The key can be taken out again
    flow = await hass.config_entries.options.async_init(entry.entry_id)
    result = await hass.config_entries.options.async_configure(flow["flow_id"], {"currency": "USD", "interval": 10})
    await hass.async_block_till_done()
    assert entry.options == {"currency": "USD", "interval": 10}
    assert entry.runtime_data.api.currency == "USD"


async def test_starts_without_network(hass, market, hass_ws_client) -> None:
    from pytest_homeassistant_custom_component.common import MockConfigEntry

    market(status=503, coin_status=503)
    entry = MockConfigEntry(domain=DOMAIN, options={"currency": "EUR", "interval": 10})
    entry.add_to_hass(hass)
    from custom_components.watchlist.coordinator import storage

    await storage(hass, entry.entry_id).async_save({"assets": [{"id": "crypto_bitcoin", **BITCOIN}]})
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get("sensor.watchlist_crypto_bitcoin_price").state == "unavailable"


async def test_limiter_makes_the_next_one_wait() -> None:
    import time

    limit = Limiter(2, 0.2)
    start = time.monotonic()
    for _ in range(3):
        await limit.wait()
    assert time.monotonic() - start >= 0.19


async def test_year_to_date_in_january(hass, entry, market, hass_ws_client, aioclient_mock) -> None:
    await hass.config.async_set_time_zone("Europe/Berlin")
    await _fill(hass, hass_ws_client)
    coordinator = entry.runtime_data

    async def interval(asset_id: str, now: str) -> str:
        coordinator._charts.clear()
        with patch("custom_components.watchlist.coordinator.dt_util.now", return_value=datetime.fromisoformat(now)):
            await coordinator.async_chart(asset_id, "ytd")
        return aioclient_mock.mock_calls[-1][1].query["interval"]

    assert await interval("crypto_bitcoin", "2026-12-26T12:00:00+01:00") == "1d"
    assert await interval("crypto_bitcoin", "2027-01-01T18:00:00+01:00") == "5m"
    assert await interval("crypto_bitcoin", "2027-02-10T12:00:00+01:00") == "1h"
    # The last trade was in December: the exchange still shows the old year
    assert await interval("etf_vwrl_as", "2027-01-01T18:00:00+01:00") == "1d"
    # First trading day
    coordinator.data["etf_vwrl_as"]["time"] = 1799053200
    assert await interval("etf_vwrl_as", "2027-01-04T12:00:00+01:00") == "5m"
