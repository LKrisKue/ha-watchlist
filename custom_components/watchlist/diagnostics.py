"""Diagnostics: the list and its quotes, without the key."""

from __future__ import annotations

from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant

from .const import CONF_API_KEY
from .coordinator import WatchlistConfigEntry


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry: WatchlistConfigEntry) -> dict[str, Any]:
    return {"options": async_redact_data(dict(entry.options), {CONF_API_KEY}), **entry.runtime_data.snapshot()}
