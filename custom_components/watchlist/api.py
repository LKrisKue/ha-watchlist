"""Access to Yahoo Finance (ETFs, charts) and CoinGecko (crypto). Neither gets anything but the symbols."""

from __future__ import annotations

import asyncio
from collections import deque
from datetime import datetime
import logging
import re
import time
from typing import Any
from urllib.parse import quote as url_quote

import aiohttp

from . import parse
from .const import VERSION
from .parse import DAY, ParseError

_LOGGER = logging.getLogger(__name__)

YAHOO_HOSTS = ("https://query1.finance.yahoo.com", "https://query2.finance.yahoo.com")
# Says who is asking. Yahoo turns away libraries' default names, and programs that pretend to be a browser
YAHOO_HEADERS = {
    "User-Agent": f"Mozilla/5.0 (compatible; ha-watchlist/{VERSION}; +https://github.com/LKrisKue/ha-watchlist)",
    "Accept": "application/json",
}
COINGECKO = "https://api.coingecko.com/api/v3"
TIMEOUT = aiohttp.ClientTimeout(total=20)

# Range → Yahoo's range and interval for funds (trading days)
FUND_RANGES = {
    "1d": ("1d", "5m"),
    "1w": ("5d", "15m"),
    "1m": ("1mo", "1h"),
    "3m": ("3mo", "1d"),
    "6m": ("6mo", "1d"),
    "ytd": ("ytd", "1d"),
    "1y": ("1y", "1d"),
    "5y": ("5y", "1wk"),
    "max": ("max", "1mo"),
}
# Range → days and interval for coins, which trade around the clock
COIN_RANGES = {
    "1d": (1, "5m"),
    "1w": (7, "30m"),
    "1m": (30, "1h"),
    "3m": (90, "1d"),
    "6m": (180, "1d"),
    "ytd": (None, "1d"),
    "1y": (365, "1d"),
    "5y": (5 * 365, "1wk"),
}


def ytd_interval(day: int) -> str:
    """One price a day is too little while the year is young: on 1 January it would be a single point."""
    if day <= 5:
        return "5m"
    return "30m" if day <= 21 else "1h" if day <= 50 else "1d"


# Farther apart than this, Yahoo's symbol is a different coin
SAME_COIN = 0.03


class WatchlistError(Exception):
    """Something the user should hear about; the code selects the text."""

    def __init__(self, code: str, message: str) -> None:
        super().__init__(message)
        self.code = code


class Limiter:
    """At most `calls` within `period` seconds; whoever comes later waits in line."""

    def __init__(self, calls: int, period: float) -> None:
        self._calls = calls
        self._period = period
        self._past: deque[float] = deque()
        self._lock = asyncio.Lock()

    async def wait(self) -> None:
        async with self._lock:
            now = time.monotonic()
            while self._past and now - self._past[0] >= self._period:
                self._past.popleft()
            if len(self._past) >= self._calls:
                await asyncio.sleep(self._period - (now - self._past[0]))
                self._past.popleft()
            self._past.append(time.monotonic())


class MarketApi:
    def __init__(self, session: aiohttp.ClientSession, currency: str, api_key: str | None) -> None:
        self._session = session
        self.currency = currency
        self._key = api_key
        self._yahoo_limit = Limiter(4, 2)
        # Without a key CoinGecko allows about five calls a minute
        self._coin_limit = Limiter(30 if api_key else 5, 60)
        # Coin id → whether Yahoo has the same coin
        self._on_yahoo: dict[str, bool] = {}

    # ─── Requests ──────────────────────────────────────────────────────────

    async def _get(self, url: str, params: dict[str, str], headers: dict[str, str]) -> Any:
        try:
            async with self._session.get(url, params=params, headers=headers, timeout=TIMEOUT) as response:
                if response.status == 404:
                    raise WatchlistError("not_found", "not found")
                if response.status == 429:
                    raise WatchlistError("rate_limit", "too many requests")
                if response.status in (401, 403):
                    raise WatchlistError("refused", f"HTTP {response.status}")
                if response.status != 200:
                    raise WatchlistError("no_answer", f"HTTP {response.status}")
                return await response.json(content_type=None)
        except (aiohttp.ClientError, TimeoutError, ValueError) as err:
            raise WatchlistError("no_answer", str(err) or type(err).__name__) from err

    async def _yahoo(self, path: str, params: dict[str, str]) -> Any:
        error: WatchlistError | None = None
        for host in YAHOO_HOSTS:
            await self._yahoo_limit.wait()
            try:
                return await self._get(f"{host}{path}", params, YAHOO_HEADERS)
            except WatchlistError as err:
                # The second host is for outages, not for getting around a limit
                if err.code != "no_answer":
                    raise
                error = err
        assert error is not None
        raise error

    async def _yahoo_chart(self, symbol: str, params: dict[str, str]) -> Any:
        return await self._yahoo(f"/v8/finance/chart/{url_quote(symbol, safe='')}", params)

    async def _coingecko(self, path: str, params: dict[str, str]) -> Any:
        await self._coin_limit.wait()
        headers = {"Accept": "application/json"} | ({"x-cg-demo-api-key": self._key} if self._key else {})
        return await self._get(f"{COINGECKO}{path}", params, headers)

    async def check_key(self) -> None:
        await self._coingecko("/ping", {})

    # ─── Quotes ────────────────────────────────────────────────────────────

    async def fund(self, symbol: str) -> tuple[dict[str, Any], str | None]:
        """Quote and full name."""
        payload = await self._yahoo_chart(symbol, {"range": "1y", "interval": "1d", "events": "div"})
        try:
            if parse.yahoo_type(payload) not in parse.FUND_TYPES:
                raise WatchlistError("not_found", "not a fund")
            return parse.yahoo_quote(payload), parse.yahoo_name(payload)
        except ParseError as err:
            raise WatchlistError("no_data", str(err)) from err

    async def coins(self, ids: list[str]) -> dict[str, dict[str, Any]]:
        """All coins with one request."""
        payload = await self._coingecko(
            "/coins/markets",
            {
                "vs_currency": self.currency.lower(),
                "ids": ",".join(ids),
                "price_change_percentage": "24h,7d,30d,1y",
                "per_page": "250",
            },
        )
        try:
            return parse.coin_quotes(payload, self.currency)
        except ParseError as err:
            raise WatchlistError("no_data", str(err)) from err

    # ─── Search ────────────────────────────────────────────────────────────

    async def search_funds(self, query: str) -> list[dict[str, Any]]:
        async def search(text: str) -> list[dict[str, Any]]:
            payload = await self._yahoo("/v1/finance/search", {"q": text, "quotesCount": "20", "newsCount": "0"})
            return parse.yahoo_search(payload, euro_first=self.currency == "EUR")

        rows = await search(query)
        if parse.is_isin(query) and rows:
            # An ISIN finds one exchange only; the name of the fund finds the others
            name = rows[0]["name"]
            more = [r for r in await search(name) if r["name"] == name]
            symbols = {r["ref"] for r in more}
            rows = more + [r for r in rows if r["ref"] not in symbols]
        elif re.search(r"\bishares\b", query, re.I) and not re.search(r"\bcore\b", query, re.I):
            # The large funds are called "iShares Core …", which Yahoo does not find without that word
            core = await search(re.sub(r"\bishares\b", "iShares Core", query, count=1, flags=re.I))
            symbols = {r["ref"] for r in core}
            rows = core + [r for r in rows if r["ref"] not in symbols]
        return rows

    async def search_coins(self, query: str) -> list[dict[str, Any]]:
        return parse.coin_search(await self._coingecko("/search", {"query": query}))

    # ─── Charts ────────────────────────────────────────────────────────────

    async def fund_chart(self, symbol: str, span: str, traded: datetime | None) -> dict[str, Any]:
        """`traded`: last trade. Until the first one of a new year, "ytd" is still the old year."""
        range_, interval = FUND_RANGES[span]
        if span == "ytd" and traded:
            interval = ytd_interval(traded.timetuple().tm_yday)
        payload = await self._yahoo_chart(symbol, {"range": range_, "interval": interval})
        try:
            return parse.yahoo_chart(payload, whole=span == "max")
        except ParseError as err:
            raise WatchlistError("no_data", str(err)) from err

    async def coin_chart(self, coin: str, symbol: str, span: str, price: float | None, now: datetime) -> dict[str, Any]:
        """From Yahoo, which is quick and goes back for years, if it has the same coin – else from CoinGecko."""
        end = int(now.timestamp())
        if span == "ytd":
            start = int(now.replace(month=1, day=1, hour=0, minute=0, second=0, microsecond=0).timestamp())
        elif span == "max":
            start = 0
        else:
            start = end - COIN_RANGES[span][0] * DAY

        if price and self._on_yahoo.get(coin, True):
            interval = "1mo" if span == "max" else COIN_RANGES[span][1]
            if span == "ytd":
                interval = ytd_interval(now.timetuple().tm_yday)
            window = (
                {"range": "max"} if span == "max" else {"period1": str(start), "period2": str(end)}
            )
            try:
                payload = await self._yahoo_chart(f"{symbol}-{self.currency}", {**window, "interval": interval})
                chart = parse.yahoo_chart(payload, first_as_base=True)
                live = payload["chart"]["result"][0]["meta"].get("regularMarketPrice") or 0
                same = chart["currency"] == self.currency and abs(live / price - 1) <= SAME_COIN
                self._on_yahoo[coin] = same
                if same:
                    return chart
            except WatchlistError as err:
                if err.code == "not_found":
                    self._on_yahoo[coin] = False
                _LOGGER.debug("No chart for %s from Yahoo: %s", coin, err)
            except ParseError as err:
                _LOGGER.debug("No chart for %s from Yahoo: %s", coin, err)

        if span in ("5y", "max"):
            raise WatchlistError("one_year_only", "CoinGecko has one year only")
        days = max(1, min(365, -(-(end - start) // DAY)))
        payload = await self._coingecko(
            f"/coins/{url_quote(coin, safe='')}/market_chart",
            {"vs_currency": self.currency.lower(), "days": str(days)},
        )
        try:
            return parse.coin_chart(payload, self.currency, since=start if span == "ytd" else None)
        except ParseError as err:
            raise WatchlistError("no_data", str(err)) from err
