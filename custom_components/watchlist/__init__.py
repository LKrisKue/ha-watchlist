"""Watchlist: crypto and ETFs with charts and key figures."""

from __future__ import annotations

import pathlib

from homeassistant.components import panel_custom
from homeassistant.components.frontend import add_extra_js_url, async_remove_panel
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType

from .const import CARD_URL, DOMAIN, PANEL_PATH, PANEL_URL, STATIC_URL, VERSION
from .coordinator import WatchlistConfigEntry, WatchlistCoordinator, storage
from .websocket import async_register_websocket

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
PLATFORMS = [Platform.SENSOR]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Static files and WebSocket commands (once); the panel follows the config entry."""
    folder = pathlib.Path(__file__).parent / "frontend"
    await hass.http.async_register_static_paths([StaticPathConfig(STATIC_URL, str(folder), True)])
    # The card is available in every dashboard without registering a resource by hand
    add_extra_js_url(hass, f"{CARD_URL}?v={VERSION}")
    async_register_websocket(hass)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: WatchlistConfigEntry) -> bool:
    coordinator = WatchlistCoordinator(hass, entry)
    await coordinator.async_load()
    # Works without an answer, too: the list is there and the quotes follow
    await coordinator.async_refresh()
    entry.runtime_data = coordinator
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_PATH,
        webcomponent_name="watchlist-panel",
        module_url=f"{PANEL_URL}?v={VERSION}",
        sidebar_title="Watchlist",
        sidebar_icon="mdi:chart-line",
        require_admin=False,
        config={},
        embed_iframe=False,
    )
    entry.async_on_unload(entry.add_update_listener(_options_changed))
    return True


async def _options_changed(hass: HomeAssistant, entry: WatchlistConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: WatchlistConfigEntry) -> bool:
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    async_remove_panel(hass, PANEL_PATH)
    for closed in list(entry.runtime_data.views):
        closed()
    return True


async def async_remove_entry(hass: HomeAssistant, entry: WatchlistConfigEntry) -> None:
    """Deleting the integration deletes the list."""
    await storage(hass, entry.entry_id).async_remove()
