"""Config flow: currency, how often to ask, and an optional CoinGecko key. The list itself lives in the panel."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigEntry, ConfigFlow, ConfigFlowResult, OptionsFlow
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.selector import (
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)

from .api import MarketApi, WatchlistError
from .const import CONF_API_KEY, CONF_CURRENCY, CONF_INTERVAL, CURRENCIES, DEFAULT_INTERVAL, DOMAIN


def _schema(currency: str) -> vol.Schema:
    return vol.Schema(
        {
            vol.Required(CONF_CURRENCY, default=currency): SelectSelector(
                SelectSelectorConfig(options=list(CURRENCIES), mode=SelectSelectorMode.DROPDOWN)
            ),
            vol.Required(CONF_INTERVAL, default=DEFAULT_INTERVAL): NumberSelector(
                NumberSelectorConfig(min=5, max=120, step=5, unit_of_measurement="min", mode=NumberSelectorMode.BOX)
            ),
            vol.Optional(CONF_API_KEY): TextSelector(TextSelectorConfig(type=TextSelectorType.PASSWORD)),
        }
    )


async def _check(hass: HomeAssistant, user_input: dict[str, Any]) -> tuple[dict[str, Any], dict[str, str]]:
    """Cleaned options and errors."""
    options = {
        CONF_CURRENCY: user_input[CONF_CURRENCY],
        CONF_INTERVAL: int(user_input[CONF_INTERVAL]),
    }
    key = (user_input.get(CONF_API_KEY) or "").strip()
    if key:
        options[CONF_API_KEY] = key
        try:
            await MarketApi(async_get_clientsession(hass), options[CONF_CURRENCY], key).check_key()
        except WatchlistError as err:
            return options, {CONF_API_KEY: "invalid_key"} if err.code == "refused" else {"base": "cannot_connect"}
    return options, {}


class WatchlistConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            options, errors = await _check(self.hass, user_input)
            if not errors:
                return self.async_create_entry(title="Watchlist", data={}, options=options)
        home = self.hass.config.currency
        schema = _schema(home if home in CURRENCIES else "EUR")
        return self.async_show_form(
            step_id="user", data_schema=self.add_suggested_values_to_schema(schema, user_input), errors=errors
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return WatchlistOptionsFlow()


class WatchlistOptionsFlow(OptionsFlow):
    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            options, errors = await _check(self.hass, user_input)
            if not errors:
                return self.async_create_entry(data=options)
        schema = self.add_suggested_values_to_schema(_schema("EUR"), user_input or self.config_entry.options)
        return self.async_show_form(step_id="init", data_schema=schema, errors=errors)
