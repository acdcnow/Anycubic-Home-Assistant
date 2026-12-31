"""Whole-integration test harness.

Where the other modules pin individual behaviours, this module walks one config
entry through the whole lifecycle -- setup, every platform, devices, the action
layer, entity services, reload and unload -- against the captured Kobra S1 +
ACE Pro payload and the real Anycubic API client. It is the check that the
pieces are still wired together after an upstream sync or a frontend rebuild.

Run it with the cross-platform runner in ``harness/run.py``::

    python harness/run.py                          # the whole gate
    python harness/run.py pytest tests/test_integration_harness.py
"""

from __future__ import annotations

from pathlib import Path
from unittest.mock import AsyncMock, PropertyMock, patch

import anycubic_cloud_frontend
import pytest
from helpers import PRINTER_ID, setup_entry
from homeassistant.config_entries import ConfigEntryState
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er

from custom_components.anycubic_cloud.const import DOMAIN, PLATFORMS
from custom_components.anycubic_cloud.services import SERVICES

NOZZLE_ENTITY_ID = "number.anycubic_kobra_s1_set_nozzle_temperature"
SPEED_MODE_ENTITY_ID = "select.anycubic_kobra_s1_print_speed_mode"


def _printer_device_id(hass: HomeAssistant) -> str:
    """The printer device id, which the actions can target."""
    for device in dr.async_get(hass).devices:
        if any(domain == DOMAIN for domain, _ in device.identifiers) and device.via_device_id is None:
            return device.id
    raise AssertionError("no printer device registered")


class TestWholeIntegration:
    """The complete integration, from setup to unload."""

    async def test_one_entry_brings_up_the_whole_integration(self, hass: HomeAssistant, mock_entry, mock_api) -> None:
        await setup_entry(hass, mock_entry)

        assert mock_entry.state is ConfigEntryState.LOADED
        assert PRINTER_ID in mock_entry.runtime_data.printers

        # Every declared platform produces entities with unique ids.
        registry = er.async_get(hass)
        entities = er.async_entries_for_config_entry(registry, mock_entry.entry_id)
        domains = {entity.domain for entity in entities}
        expected_domains = {platform.value for platform in PLATFORMS if platform is not Platform.IMAGE}
        assert expected_domains <= domains, f"no entities for: {expected_domains - domains}"
        assert len(entities) > 100
        assert all(entity.unique_id for entity in entities)

        # States are live for the entities a user touches first.
        assert hass.states.get(NOZZLE_ENTITY_ID) is not None
        assert hass.states.get(SPEED_MODE_ENTITY_ID) is not None

        # Devices: the printer and its ACE as a child device.
        devices = dr.async_entries_for_config_entry(dr.async_get(hass), mock_entry.entry_id)
        printer = next(device for device in devices if device.via_device_id is None)
        ace = next(device for device in devices if device.via_device_id is not None)
        assert ace.via_device_id == printer.id

        # Actions are registered for automations.
        missing_services = [name for name, _ in SERVICES if not hass.services.has_service(DOMAIN, name)]
        assert not missing_services, f"unregistered actions: {missing_services}"

        # Frontend: sidebar panel, dashboard card and the files being served.
        assert DOMAIN in hass.data.get("frontend_panels", {})
        frontend_dir = Path(anycubic_cloud_frontend.locate_dir())
        assert (frontend_dir / anycubic_cloud_frontend.card_js).is_file()
        assert (frontend_dir / anycubic_cloud_frontend.entrypoint_js).is_file()

    async def test_entity_service_reaches_the_printer(self, hass: HomeAssistant, mock_entry, mock_api) -> None:
        await setup_entry(hass, mock_entry)
        _, printer = mock_api
        called = AsyncMock()

        with patch.object(type(printer), "set_target_temperature", called):
            await hass.services.async_call(
                "number",
                "set_value",
                {"entity_id": NOZZLE_ENTITY_ID, "value": 215},
                blocking=True,
            )

        called.assert_awaited_once_with(target_nozzle_temp=215)

    async def test_integration_action_reaches_the_printer(self, hass: HomeAssistant, mock_entry, mock_api) -> None:
        await setup_entry(hass, mock_entry)
        _, printer = mock_api
        called = AsyncMock()

        with (
            patch.object(type(printer), "is_busy", PropertyMock(return_value=True)),
            patch.object(type(printer), "latest_project", PropertyMock(return_value=object())),
            patch.object(type(printer), "latest_project_print_in_progress", PropertyMock(return_value=True)),
            patch.object(type(printer), "change_print_setting_speed_mode", called),
        ):
            await hass.services.async_call(
                DOMAIN,
                "change_print_speed_mode",
                {
                    "config_entry": mock_entry.entry_id,
                    "device_id": _printer_device_id(hass),
                    "speed_mode": 3,
                },
                blocking=True,
            )

        called.assert_awaited_once_with(3)

    async def test_reload_keeps_the_integration_and_unload_cleans_up(self, hass: HomeAssistant, mock_entry, mock_api) -> None:
        await setup_entry(hass, mock_entry)
        assert hass.states.get(NOZZLE_ENTITY_ID) is not None

        assert await hass.config_entries.async_reload(mock_entry.entry_id)
        await hass.async_block_till_done()
        assert mock_entry.state is ConfigEntryState.LOADED
        assert hass.states.get(NOZZLE_ENTITY_ID) is not None
        assert DOMAIN in hass.data.get("frontend_panels", {})

        assert await hass.config_entries.async_unload(mock_entry.entry_id)
        await hass.async_block_till_done()
        assert mock_entry.state is ConfigEntryState.NOT_LOADED
        remaining = hass.states.get(NOZZLE_ENTITY_ID)
        assert remaining is None or remaining.state == "unavailable"
        assert DOMAIN not in hass.data.get("frontend_panels", {})


class TestFrontendBundle:
    """The committed dashboard bundle is part of what this repository ships."""

    def test_card_bundle_registers_both_cards(self) -> None:
        bundle = Path(__file__).resolve().parent.parent / "frontend_panel" / "dist" / "anycubic-card.js"
        assert bundle.is_file(), "frontend_panel/dist/anycubic-card.js is missing"

        text = bundle.read_text(encoding="utf-8")
        assert "anycubic-card" in text
        assert "anycubic-workbench-card" in text
        assert "ANYCUBIC-CARD" in text


class TestSetupFailureDoesNotTakeTheFrontendDown:
    """A dead cloud still leaves the card and panel registered (2.x behaviour)."""

    async def test_bad_token_keeps_panel_and_card(self, hass: HomeAssistant, mock_entry, mock_api) -> None:
        api, _printer = mock_api
        api.check_api_tokens = AsyncMock(return_value=False)

        await setup_entry(hass, mock_entry)

        assert mock_entry.state is ConfigEntryState.SETUP_ERROR
        assert DOMAIN in hass.data.get("frontend_panels", {})


if __name__ == "__main__":
    raise SystemExit(pytest.main([__file__, "-q"]))
