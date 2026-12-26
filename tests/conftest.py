"""A real (test) Home Assistant; Yahoo and CoinGecko are played back with shortened real answers."""

from __future__ import annotations

from collections.abc import Callable
import copy
import re

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.watchlist.const import DOMAIN

FUND = {
    "chart": {
        "result": [
            {
                "meta": {
                    "currency": "EUR", "symbol": "VWRL.AS", "fullExchangeName": "Amsterdam", "instrumentType": "ETF",
                    "firstTradeDate": 1337670000, "regularMarketTime": 1798117228, "gmtoffset": 3600,
                    "regularMarketPrice": 164.98, "regularMarketChangePercent": 0.634, "fiftyTwoWeekHigh": 168.04,
                    "fiftyTwoWeekLow": 136.8, "regularMarketDayHigh": 165.2, "regularMarketDayLow": 164.88,
                    "regularMarketVolume": 16310, "longName": "Vanguard FTSE All-World UCITS ETF",
                    "chartPreviousClose": 141.4,
                },
                # 2025-12-24, 12-30, 2026-01-02, 11-23, 12-16, 12-17 (no trade), 12-22, 12-23
                "timestamp": [
                    1766563200, 1767081600, 1767340800, 1795420800, 1797408000, 1797494400, 1797926400, 1798117228,
                ],
                "events": {"dividends": {
                    "1": {"amount": 0.39747, "date": 1773907200}, "2": {"amount": 0.788333, "date": 1781766000},
                    "3": {"amount": 0.473075, "date": 1789628400}, "4": {"amount": 0.557285, "date": 1797494400},
                }},
                "indicators": {"quote": [{
                    "close": [141.60000610351562, 142.0, 143.0, 160.0, 162.5, None, 163.94, 164.97999572753906]
                }]},
            }
        ],
        "error": None,
    }
}
COIN = {
    "id": "bitcoin", "symbol": "btc", "name": "Bitcoin", "current_price": 46093, "market_cap": 927596637089,
    "market_cap_rank": 1, "total_volume": 17923052154, "high_24h": 46869, "low_24h": 45495,
    "circulating_supply": 20124390.625, "max_supply": 21000000.0, "ath": 107662, "ath_change_percentage": -57.18702,
    "ath_date": "2025-10-06T10:57:42.000Z", "last_updated": "2026-12-26T14:27:46.000Z",
    "price_change_percentage_1y_in_currency": -44.2728, "price_change_percentage_24h_in_currency": -0.47112,
    "price_change_percentage_30d_in_currency": -18.7378, "price_change_percentage_7d_in_currency": 4.7127,
}
COIN_CHART = {"prices": [[1798156800000, 45939.47], [1798243200000, 46462.86], [1798295210000, 45975.72]]}
BITCOIN = {"kind": "crypto", "ref": "bitcoin", "name": "Bitcoin", "symbol": "BTC"}
WORLD = {"kind": "etf", "ref": "VWRL.AS", "name": "Vanguard", "symbol": "VWRL.AS"}


def yahoo(**meta) -> dict:
    answer = copy.deepcopy(FUND)
    answer["chart"]["result"][0]["meta"].update(meta)
    return answer


BTC_EUR = yahoo(symbol="BTC-EUR", instrumentType="CRYPTOCURRENCY", regularMarketPrice=46116.57)


@pytest.fixture(autouse=True)
def auto_enable_custom_integrations(enable_custom_integrations):
    yield


@pytest.fixture
def market(aioclient_mock) -> Callable[..., None]:
    """Sets the answers: all good unless told otherwise."""

    def answers(*, fund=FUND, btc=BTC_EUR, coins=None, coin_chart=COIN_CHART, status=200, coin_status=200) -> None:
        aioclient_mock.clear_requests()
        for host in ("query1", "query2"):
            yh = rf"https://{host}\.finance\.yahoo\.com"
            aioclient_mock.get(re.compile(rf"{yh}/v8/finance/chart/BTC-EUR"), json=btc, status=200 if btc else 404)
            aioclient_mock.get(re.compile(rf"{yh}/v8/finance/chart/VWRL\.AS"), json=fund, status=status)
        cg = r"https://api\.coingecko\.com/api/v3"
        aioclient_mock.get(re.compile(rf"{cg}/coins/markets"), json=[COIN] if coins is None else coins, status=coin_status)
        aioclient_mock.get(re.compile(rf"{cg}/coins/bitcoin/market_chart"), json=coin_chart, status=coin_status)
        aioclient_mock.get(re.compile(rf"{cg}/ping"), json={}, status=coin_status)

    answers()
    return answers


@pytest.fixture
async def entry(hass, market):
    entry = MockConfigEntry(domain=DOMAIN, title="Watchlist", options={"currency": "EUR", "interval": 10})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry
