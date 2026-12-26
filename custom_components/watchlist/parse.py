"""Turns the answers of Yahoo Finance and CoinGecko into one common form. No Home Assistant, no network."""

from __future__ import annotations

from datetime import UTC, datetime
import re
from typing import Any

DAY = 86400
# Some exchanges quote in hundredths of the currency
MINOR_UNITS = {"GBp": "GBP", "GBX": "GBP", "ILA": "ILS", "ZAc": "ZAR"}
# Listings in euros first, the German ones on top
EURO_LISTINGS = (".DE", ".F", ".AS", ".PA", ".MI", ".MU", ".SG", ".DU", ".BE", ".HM", ".MC", ".VI", ".BR")
FUND_TYPES = ("ETF", "MUTUALFUND")
_ISIN = re.compile(r"^[A-Z]{2}[A-Z0-9]{9}\d$")


class ParseError(Exception):
    """The answer holds no usable data."""


def is_isin(text: str) -> bool:
    return bool(_ISIN.match(text.strip().upper()))


def number(value: Any) -> float | None:
    """A price without the noise of 32-bit floats (127.70500183 → 127.705)."""
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return None
    return float(f"{value:.7g}")


def percent(price: float | None, base: float | None) -> float | None:
    return round((price / base - 1) * 100, 2) if price is not None and base else None


# ─── Yahoo Finance ─────────────────────────────────────────────────────────


def _yahoo(payload: Any) -> tuple[dict[str, Any], list[list[float]], str, float]:
    """Meta data, [[time, close], …], currency and the divisor for prices."""
    try:
        result = payload["chart"]["result"][0]
        meta = result["meta"]
        times = result.get("timestamp") or []
        closes = result["indicators"]["quote"][0].get("close") or []
    except (KeyError, IndexError, TypeError) as err:
        raise ParseError("unexpected answer") from err
    unit = meta.get("currency") or ""
    divisor = 100 if unit in MINOR_UNITS else 1
    points = [
        [int(t), number(c / divisor)] for t, c in zip(times, closes, strict=False) if isinstance(c, (int, float))
    ]
    return meta, points, MINOR_UNITS.get(unit, unit), divisor


def yahoo_chart(payload: Any, *, whole: bool = False, first_as_base: bool = False) -> dict[str, Any]:
    """`whole`: everything since the start; `first_as_base`: a rolling window, compared with its first price."""
    meta, points, currency, divisor = _yahoo(payload)
    if len(points) < 2:
        raise ParseError("no data for this range")
    before = meta.get("chartPreviousClose")
    base = points[0][1] if whole or first_as_base or not before else number(before / divisor)
    return {"points": points, "base": base, "currency": currency}


def yahoo_quote(payload: Any) -> dict[str, Any]:
    """Current values and key figures from one year of daily prices."""
    meta, points, currency, divisor = _yahoo(payload)

    def value(key: str) -> float | None:
        raw = meta.get(key)
        return number(raw / divisor) if isinstance(raw, (int, float)) else None

    price = value("regularMarketPrice")
    if price is None:
        raise ParseError("no price")
    at = int(meta.get("regularMarketTime") or 0)
    zone = int(meta.get("gmtoffset") or 0)

    def before(moment: float) -> float | None:
        """Last close on or before the day of this moment."""
        day = int((moment + zone) // DAY)
        closes = [c for t, c in points if (t + zone) // DAY <= day]
        return closes[-1] if closes else None

    previous = before(at - DAY)
    change = meta.get("regularMarketChangePercent")
    change = round(change, 2) if isinstance(change, (int, float)) else percent(price, previous)
    year_start = datetime(datetime.fromtimestamp(at, UTC).year, 1, 1, tzinfo=UTC).timestamp()
    a_year_ago = value("chartPreviousClose")

    dividends = ((payload["chart"]["result"][0].get("events") or {}).get("dividends") or {}).values()
    recent = [d for d in dividends if d.get("date", 0) > at - 365 * DAY and isinstance(d.get("amount"), (int, float))]
    paid = sum(d["amount"] for d in recent) / divisor
    return {
        "price": price,
        "currency": currency,
        "time": at,
        "change_day": change,
        "change_1w": percent(price, before(at - 7 * DAY)),
        "change_1m": percent(price, before(at - 30 * DAY)),
        "change_ytd": percent(price, before(year_start - DAY / 2)),
        "change_1y": percent(price, a_year_ago) if _covers_a_year(points, at) else None,
        "day_high": value("regularMarketDayHigh"),
        "day_low": value("regularMarketDayLow"),
        "year_high": value("fiftyTwoWeekHigh"),
        "year_low": value("fiftyTwoWeekLow"),
        "volume": meta.get("regularMarketVolume"),
        "exchange": meta.get("fullExchangeName"),
        "since": meta.get("firstTradeDate"),
        "dividends": number(paid) if recent else None,
        "dividend_yield": round(paid / price * 100, 2) if recent and price else None,
        "last_dividend": max((d["date"] for d in recent), default=None),
    }


def _covers_a_year(points: list[list[float]], at: int) -> bool:
    """A fund younger than a year has no one-year performance."""
    return bool(points) and points[0][0] <= at - 355 * DAY


def yahoo_name(payload: Any) -> str | None:
    meta = _yahoo(payload)[0]
    return meta.get("longName") or meta.get("shortName")


def yahoo_type(payload: Any) -> str | None:
    return _yahoo(payload)[0].get("instrumentType")


def yahoo_search(payload: Any, *, euro_first: bool) -> list[dict[str, Any]]:
    rows = [
        {
            "ref": q["symbol"],
            "symbol": q["symbol"],
            "name": q.get("longname") or q.get("shortname") or q["symbol"],
            "detail": q.get("exchDisp") or q.get("exchange") or "",
        }
        for q in (payload or {}).get("quotes") or []
        if q.get("symbol") and q.get("quoteType") in FUND_TYPES
    ]
    if euro_first:

        def rank(row: dict[str, Any]) -> int:
            return next((i for i, end in enumerate(EURO_LISTINGS) if row["symbol"].endswith(end)), len(EURO_LISTINGS))

        rows.sort(key=rank)
    return rows


# ─── CoinGecko ─────────────────────────────────────────────────────────────


def _timestamp(text: Any) -> int | None:
    try:
        return int(datetime.fromisoformat(text).timestamp())
    except (TypeError, ValueError):
        return None


def coin_quotes(payload: Any, currency: str) -> dict[str, dict[str, Any]]:
    """Coin id → quote. Coins without a price are left out."""
    if not isinstance(payload, list):
        raise ParseError("unexpected answer")
    quotes = {}
    for c in payload:
        if number(c.get("current_price")) is None:
            continue

        def change(key: str, coin: dict[str, Any] = c) -> float | None:
            value = coin.get(f"price_change_percentage_{key}_in_currency")
            return round(value, 2) if isinstance(value, (int, float)) else None

        quotes[c["id"]] = {
            "price": number(c["current_price"]),
            "currency": currency,
            "time": _timestamp(c.get("last_updated")),
            "change_day": change("24h"),
            "change_1w": change("7d"),
            "change_1m": change("30d"),
            "change_1y": change("1y"),
            "day_high": number(c.get("high_24h")),
            "day_low": number(c.get("low_24h")),
            "volume": c.get("total_volume"),
            "market_cap": c.get("market_cap"),
            "rank": c.get("market_cap_rank"),
            "supply": c.get("circulating_supply"),
            "max_supply": c.get("max_supply"),
            "ath": number(c.get("ath")),
            "ath_change": round(c["ath_change_percentage"], 2) if c.get("ath_change_percentage") is not None else None,
            "ath_date": _timestamp(c.get("ath_date")),
        }
    return quotes


def coin_chart(payload: Any, currency: str, since: float | None = None) -> dict[str, Any]:
    try:
        points = [
            [int(t / 1000), number(p)]
            for t, p in payload["prices"]
            if isinstance(p, (int, float)) and (since is None or t / 1000 >= since)
        ]
    except (KeyError, TypeError, ValueError) as err:
        raise ParseError("unexpected answer") from err
    if len(points) < 2:
        raise ParseError("no data for this range")
    return {"points": points, "base": points[0][1], "currency": currency}


def coin_search(payload: Any) -> list[dict[str, Any]]:
    return [
        {
            "ref": c["id"],
            "symbol": (c.get("symbol") or "").upper(),
            "name": c.get("name") or c["id"],
            "detail": f"#{c['market_cap_rank']}" if c.get("market_cap_rank") else "",
        }
        for c in (payload or {}).get("coins") or []
        if c.get("id")
    ][:12]
