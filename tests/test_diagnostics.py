"""The support file: useful for a new model, free of addresses, serial number, password and typed names."""

from __future__ import annotations

import json

import pytest
from homeassistant.const import CONF_HOST, CONF_PASSWORD
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.goalake_poe_switch import api, port_names
from custom_components.goalake_poe_switch.const import DOMAIN
from custom_components.goalake_poe_switch.diagnostics import async_get_config_entry_diagnostics, scrub_raw


@pytest.fixture(autouse=True)
def _enable(enable_custom_integrations):
    yield


async def test_support_file_has_what_a_new_model_needs_and_no_secrets(hass: HomeAssistant, device) -> None:
    entry = MockConfigEntry(domain=DOMAIN, unique_id="020000000001", title="GPS208 (0001)",
                            data={CONF_HOST: "192.0.2.10", CONF_PASSWORD: "S3cret-Pw!x", "model": "GPS208 V3"})
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    port_names.async_set(hass, entry, {"7": "Kinderzimmer Access Point"})

    result = await async_get_config_entry_diagnostics(hass, entry)
    support = result["support"]
    assert support["model"] == "GPS208" and support["serial_prefix"] == "GPS208"
    assert support["poe_ports"] == 8 and support["total_ports"] == 10
    assert support["layout"] == "descending" and support["model_verified"] is True
    assert support["integration_version"] and support["firmware"] == "6.1.260430"
    assert result["raw_reply"]["detail"]["link"] and len(result["raw_reply"]["detail"]["pw"]) == 8
    assert result["entry"]["options"]["port_names"] == {"7": "<set>"}
    assert result["entry"]["data"]["model"] == "GPS208 V3"

    text = json.dumps(result)
    for secret in ("S3cret-Pw!x", "192.0.2.10", "127.0.0.1", "192.0.2.1", "255.255.255.0", "020000000001",
                   "SIMULATED00", "Kinderzimmer"):
        assert secret not in text, secret


def test_unknown_text_in_the_raw_reply_is_removed() -> None:
    raw = {"detail": {"sn": "GPS316X", "ssid": "Home-WiFi", "ip2": "192.168.1.5", "mac2": "020000000001",
                      "V": "6.1.260430", "vol": "52.4", "tp": "1300", "link": [0, 1], "note": {"x": ["a", "12"]}}}
    out = scrub_raw(raw)["detail"]
    assert out["sn"] == out["ssid"] == out["ip2"] == out["mac2"] == "**REDACTED**"
    assert out["V"] == "6.1.260430" and out["vol"] == "52.4" and out["tp"] == "1300" and out["link"] == [0, 1]
    assert out["note"] == {"x": ["**REDACTED**", "12"]}


def test_layout_info() -> None:
    assert api.layout_info("GPS316V000") == {"layout": "ascending", "model_verified": True}
    assert api.layout_info("GPS204000") == {"layout": "descending", "model_verified": False}
    assert api.layout_info("") == {"layout": "descending", "model_verified": False}
