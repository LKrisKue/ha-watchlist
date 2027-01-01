"""The list, its quotes and the charts."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
from datetime import timedelta
import logging
import time
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.storage import Store
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator
from homeassistant.util import dt as dt_util, slugify

from .api import MarketApi, WatchlistError
from .const import (
    CONF_API_KEY,
    CONF_CURRENCY,
    CONF_INTERVAL,
    CRYPTO,
    DEFAULT_INTERVAL,
    DEFAULT_VIEW,
    DOMAIN,
    ETF,
    MAX_AGE,
    MAX_ASSETS,
    RANGES,
    STORAGE_VERSION,
)

_LOGGER = logging.getLogger(__name__)

type WatchlistConfigEntry = ConfigEntry[WatchlistCoordinator]


def storage(hass: HomeAssistant, entry_id: str) -> Store[dict[str, Any]]:
    return Store(hass, STORAGE_VERSION, f"{DOMAIN}.{entry_id}")


class WatchlistCoordinator(DataUpdateCoordinator[dict[str, dict[str, Any]]]):
    """`data` maps the id of an asset to its quote. A source that fails leaves the last quotes in place."""

    config_entry: WatchlistConfigEntry

    def __init__(self, hass: HomeAssistant, entry: WatchlistConfigEntry) -> None:
        super().__init__(
            hass,
            _LOGGER,
            config_entry=entry,
            name=DOMAIN,
            update_interval=timedelta(minutes=int(entry.options.get(CONF_INTERVAL, DEFAULT_INTERVAL))),
        )
        self.api = MarketApi(
            async_get_clientsession(hass),
            entry.options.get(CONF_CURRENCY, "EUR"),
            entry.options.get(CONF_API_KEY) or None,
        )
        self.assets: list[dict[str, str]] = []
        self.view = dict(DEFAULT_VIEW)
        self.data = {}
        # Open panels and cards, told when the integration is unloaded
        self.views: set[Callable[[], None]] = set()
        self._store = storage(hass, entry.entry_id)
        self._fetched: dict[str, float] = {}
        self._charts: dict[tuple[str, str], tuple[float, dict[str, Any]]] = {}
        self._locks: dict[tuple[str, str], asyncio.Lock] = {}
        self._failing: set[str] = set()

    async def async_load(self) -> None:
        stored = await self._store.async_load() or {}
        self.assets = stored.get("assets", [])
        self.view = {**DEFAULT_VIEW, **stored.get("view", {})}

    def asset(self, asset_id: str) -> dict[str, str]:
        for asset in self.assets:
            if asset["id"] == asset_id:
                return asset
        raise WatchlistError("unknown_asset", "not on the list")

    # ─── Quotes ────────────────────────────────────────────────────────────

    async def _async_update_data(self) -> dict[str, dict[str, Any]]:
        assets = list(self.assets)
        fresh: dict[str, dict[str, Any]] = {}
        coins = {a["ref"]: a["id"] for a in assets if a["kind"] == CRYPTO}

        async def load_coins() -> None:
            quotes = await self.api.coins(list(coins))
            fresh.update({coins[ref]: quote for ref, quote in quotes.items() if ref in coins})

        async def load_fund(asset: dict[str, str]) -> None:
            fresh[asset["id"]] = (await self.api.fund(asset["ref"]))[0]

        jobs = {a["name"]: load_fund(a) for a in assets if a["kind"] == ETF}
        if coins:
            jobs["CoinGecko"] = load_coins()
        for name, result in zip(jobs, await asyncio.gather(*jobs.values(), return_exceptions=True), strict=True):
            if isinstance(result, WatchlistError):
                # Once when it starts, not every few minutes
                level = logging.DEBUG if name in self._failing else logging.WARNING
                _LOGGER.log(level, "No new quotes for %s: %s", name, result)
                self._failing.add(name)
            elif isinstance(result, BaseException):
                raise result
            else:
                self._failing.discard(name)
        now = time.time()
        self._fetched.update(dict.fromkeys(fresh, now))
        # Assets may have been added or removed while the requests were running
        known = {a["id"] for a in self.assets}
        return {key: quote for key, quote in {**self.data, **fresh}.items() if key in known}

    def is_current(self, asset_id: str) -> bool:
        return time.time() - self._fetched.get(asset_id, 0) < MAX_AGE

    def snapshot(self) -> dict[str, Any]:
        """What panel and card show. The user's own order is kept while the list is shown by name."""
        assets = self.assets
        if self.view["order"] == "name":
            assets = sorted(assets, key=lambda a: a["name"].casefold())
        return {
            "assets": [
                {**a, "quote": self.data.get(a["id"]), "fetched": int(self._fetched.get(a["id"], 0)) or None}
                for a in assets
            ],
            "currency": self.api.currency,
            "view": self.view,
        }

    # ─── Charts ────────────────────────────────────────────────────────────

    async def async_chart(self, asset_id: str, span: str) -> dict[str, Any]:
        """Fetched on demand and kept for a while; an old chart is better than none."""
        asset = self.asset(asset_id)
        key = (asset_id, span)
        # Several open dashboards ask for the same chart at the same time
        now = dt_util.now()
        # At the start of the year "ytd" is as short as the ranges that are refreshed often
        fresh_for = RANGES["1w"] if span == "ytd" and now.timetuple().tm_yday <= 21 else RANGES[span]
        async with self._locks.setdefault(key, asyncio.Lock()):
            cached = self._charts.get(key)
            if cached and time.monotonic() - cached[0] < fresh_for:
                return cached[1]
            try:
                quote = self.data.get(asset_id) or {}
                if asset["kind"] == ETF:
                    traded = dt_util.as_local(dt_util.utc_from_timestamp(quote["time"])) if quote.get("time") else None
                    chart = await self.api.fund_chart(asset["ref"], span, traded)
                else:
                    price = quote.get("price")
                    chart = await self.api.coin_chart(asset["ref"], asset["symbol"], span, price, now)
            except WatchlistError:
                if cached:
                    return cached[1]
                raise
            self._charts[key] = (time.monotonic(), chart)
            return chart

    # ─── Changing the list ─────────────────────────────────────────────────

    async def _save(self) -> None:
        await self._store.async_save({"assets": self.assets, "view": self.view})
        self.async_update_listeners()

    async def async_set_view(self, change: dict[str, str]) -> None:
        self.view = {**self.view, **change}
        await self._save()

    async def async_add(self, kind: str, ref: str, name: str, symbol: str) -> str:
        """Only what has a quote gets on the list."""
        asset_id = f"{kind}_{slugify(ref)}"
        if len(self.assets) >= MAX_ASSETS:
            raise WatchlistError("too_many", f"at most {MAX_ASSETS}")
        if kind == ETF:
            quote, full_name = await self.api.fund(ref)
            name = full_name or name
        else:
            quote = (await self.api.coins([ref])).get(ref)
            if quote is None:
                raise WatchlistError("not_found", "no price")
        if any(a["id"] == asset_id for a in self.assets):
            raise WatchlistError("exists", "already on the list")
        self.assets.append({"id": asset_id, "kind": kind, "ref": ref, "symbol": symbol, "name": name})
        self.data = {**self.data, asset_id: quote}
        self._fetched[asset_id] = time.time()
        await self._save()
        return asset_id

    async def async_remove(self, asset_id: str) -> None:
        self.assets.remove(self.asset(asset_id))
        self.data = {key: quote for key, quote in self.data.items() if key != asset_id}
        self._charts = {key: chart for key, chart in self._charts.items() if key[0] != asset_id}
        registry = dr.async_get(self.hass)
        # Takes the sensors along
        if device := registry.async_get_device(identifiers={(DOMAIN, asset_id)}):
            registry.async_remove_device(device.id)
        await self._save()

    async def async_sort(self, order: list[str]) -> None:
        if sorted(order) != sorted(a["id"] for a in self.assets):
            raise WatchlistError("changed", "the list has changed")
        self.assets.sort(key=lambda a: order.index(a["id"]))
        await self._save()
