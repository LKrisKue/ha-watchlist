"""Constants of the watchlist."""

from __future__ import annotations

DOMAIN = "watchlist"
VERSION = "0.2.0"
STORAGE_VERSION = 1

PANEL_PATH = "watchlist"
STATIC_URL = f"/{DOMAIN}_static"
PANEL_URL = f"{STATIC_URL}/watchlist-panel.js"
CARD_URL = f"{STATIC_URL}/watchlist-card.js"

CONF_API_KEY = "api_key"
CONF_CURRENCY = "currency"
CONF_INTERVAL = "interval"
CURRENCIES = ("EUR", "USD", "CHF", "GBP")
DEFAULT_INTERVAL = 10

CRYPTO = "crypto"
ETF = "etf"
MAX_ASSETS = 40

# Size of the charts, the same for everybody; each dashboard card has its own
SIZES = ("s", "m", "l", "xl")
DEFAULT_VIEW = {"overview": "m", "detail": "m"}

# Range → how long a chart stays fresh, in seconds
RANGES = {
    "1d": 300,
    "1w": 900,
    "1m": 1800,
    "3m": 10800,
    "6m": 10800,
    "ytd": 10800,
    "1y": 10800,
    "5y": 43200,
    "max": 43200,
}

# A sensor becomes unavailable when its source has not answered for this long
MAX_AGE = 6 * 3600
