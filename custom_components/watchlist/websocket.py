"""WebSocket interface of panel and card. Everybody may look, administrators may change the list."""

from __future__ import annotations

from collections.abc import Awaitable, Callable
from functools import wraps
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .api import WatchlistError
from .const import CRYPTO, DOMAIN, ETF, MAX_ASSETS, ORDERS, RANGES, SIZES
from .coordinator import WatchlistCoordinator

type Connection = websocket_api.ActiveConnection
type Handler = Callable[[dict[str, Any], WatchlistCoordinator], Awaitable[Any]]

TEXT = vol.All(str, vol.Strip, vol.Length(min=1, max=120))
ID = vol.All(str, vol.Length(min=1, max=140))


def _coordinator(hass: HomeAssistant) -> WatchlistCoordinator:
    for entry in hass.config_entries.async_loaded_entries(DOMAIN):
        return entry.runtime_data
    raise WatchlistError("not_loaded", "not loaded")


def with_list(handler: Handler) -> Callable[..., Awaitable[None]]:
    @wraps(handler)
    async def wrapper(hass: HomeAssistant, connection: Connection, msg: dict[str, Any]) -> None:
        try:
            result = await handler(msg, _coordinator(hass))
        except WatchlistError as err:
            connection.send_error(msg["id"], err.code, str(err))
        else:
            connection.send_result(msg["id"], result)

    return wrapper


@callback
def async_register_websocket(hass: HomeAssistant) -> None:
    for command in (ws_subscribe, ws_chart, ws_search, ws_add, ws_remove, ws_sort, ws_view):
        websocket_api.async_register_command(hass, command)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def ws_subscribe(hass: HomeAssistant, connection: Connection, msg: dict[str, Any]) -> None:
    """The list with its quotes, once and after every change."""
    try:
        coordinator = _coordinator(hass)
    except WatchlistError as err:
        connection.send_error(msg["id"], err.code, str(err))
        return

    @callback
    def send() -> None:
        event = {**coordinator.snapshot(), "can_edit": connection.user.is_admin}
        connection.send_message(websocket_api.event_message(msg["id"], event))

    stop = coordinator.async_add_listener(send)

    @callback
    def closed() -> None:
        """The integration is unloaded; the view subscribes again after a reload."""
        stop()
        connection.send_message(websocket_api.event_message(msg["id"], {"closed": True}))

    coordinator.views.add(closed)

    @callback
    def unsubscribe() -> None:
        stop()
        coordinator.views.discard(closed)

    connection.subscriptions[msg["id"]] = unsubscribe
    connection.send_result(msg["id"])
    send()


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/chart", vol.Required("asset_id"): ID, vol.Required("range"): vol.In(RANGES)}
)
@websocket_api.async_response
@with_list
async def ws_chart(msg: dict[str, Any], coordinator: WatchlistCoordinator) -> dict[str, Any]:
    return await coordinator.async_chart(msg["asset_id"], msg["range"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/search",
        vol.Required("kind"): vol.In((CRYPTO, ETF)),
        vol.Required("query"): vol.All(TEXT, vol.Length(min=2)),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
@with_list
async def ws_search(msg: dict[str, Any], coordinator: WatchlistCoordinator) -> list[dict[str, Any]]:
    api = coordinator.api
    return await (api.search_coins if msg["kind"] == CRYPTO else api.search_funds)(msg["query"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/add",
        vol.Required("kind"): vol.In((CRYPTO, ETF)),
        vol.Required("ref"): TEXT,
        vol.Required("name"): vol.All(str, vol.Length(max=200)),
        vol.Required("symbol"): vol.All(str, vol.Length(max=40)),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
@with_list
async def ws_add(msg: dict[str, Any], coordinator: WatchlistCoordinator) -> str:
    return await coordinator.async_add(msg["kind"], msg["ref"], msg["name"], msg["symbol"])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/remove", vol.Required("asset_id"): ID})
@websocket_api.require_admin
@websocket_api.async_response
@with_list
async def ws_remove(msg: dict[str, Any], coordinator: WatchlistCoordinator) -> None:
    await coordinator.async_remove(msg["asset_id"])


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/sort", vol.Required("order"): vol.All([ID], vol.Length(max=MAX_ASSETS))}
)
@websocket_api.require_admin
@websocket_api.async_response
@with_list
async def ws_sort(msg: dict[str, Any], coordinator: WatchlistCoordinator) -> None:
    await coordinator.async_sort(msg["order"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/view",
        vol.Optional("overview"): vol.In(SIZES),
        vol.Optional("detail"): vol.In(SIZES),
        vol.Optional("order"): vol.In(ORDERS),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
@with_list
async def ws_view(msg: dict[str, Any], coordinator: WatchlistCoordinator) -> None:
    await coordinator.async_set_view({key: msg[key] for key in ("overview", "detail", "order") if key in msg})
