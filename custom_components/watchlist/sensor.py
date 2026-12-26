"""Price and change of the day as sensors, for automations and statistics."""

from __future__ import annotations

from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorStateClass
from homeassistant.const import PERCENTAGE
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceEntryType, DeviceInfo
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity

from .const import CRYPTO, DOMAIN
from .coordinator import WatchlistConfigEntry, WatchlistCoordinator

PARALLEL_UPDATES = 0


async def async_setup_entry(
    hass: HomeAssistant, entry: WatchlistConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback
) -> None:
    coordinator = entry.runtime_data
    known: set[str] = set()

    @callback
    def follow_list() -> None:
        current = {a["id"]: a for a in coordinator.assets}
        new = [a for key, a in current.items() if key not in known]
        known.intersection_update(current)
        known.update(a["id"] for a in new)
        async_add_entities([cls(coordinator, a) for a in new for cls in (PriceSensor, ChangeSensor)])

    follow_list()
    entry.async_on_unload(coordinator.async_add_listener(follow_list))


class WatchlistSensor(CoordinatorEntity[WatchlistCoordinator], SensorEntity):
    _attr_has_entity_name = True
    _attr_attribution = "Yahoo Finance, CoinGecko"
    _attr_state_class = SensorStateClass.MEASUREMENT
    key: str

    def __init__(self, coordinator: WatchlistCoordinator, asset: dict[str, str]) -> None:
        super().__init__(coordinator)
        self._asset = asset["id"]
        self._attr_translation_key = self.key
        self._attr_unique_id = f"{asset['id']}_{self.key}"
        self.entity_id = f"sensor.watchlist_{asset['id']}_{self.key}"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, asset["id"])},
            entry_type=DeviceEntryType.SERVICE,
            name=asset["name"],
            model=asset["symbol"],
            manufacturer="CoinGecko" if asset["kind"] == CRYPTO else "Yahoo Finance",
        )

    @property
    def quote(self) -> dict[str, Any]:
        return self.coordinator.data.get(self._asset) or {}

    @property
    def available(self) -> bool:
        # A weekend without trading is fine, a source that has been silent for hours is not
        return self.native_value is not None and self.coordinator.is_current(self._asset)


class PriceSensor(WatchlistSensor):
    key = "price"

    @property
    def native_value(self) -> float | None:
        return self.quote.get("price")

    @property
    def native_unit_of_measurement(self) -> str | None:
        return self.quote.get("currency")


class ChangeSensor(WatchlistSensor):
    key = "change"
    _attr_native_unit_of_measurement = PERCENTAGE
    _attr_suggested_display_precision = 2

    @property
    def native_value(self) -> float | None:
        return self.quote.get("change_day")
