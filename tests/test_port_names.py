"""Custom port names: stored in the config entry options, admin only, cleaned, kept by the options flow."""

from __future__ import annotations

import itertools

import pytest
from homeassistant.config_entries import ConfigEntryState
from homeassistant.const import CONF_HOST, CONF_PASSWORD
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.goalake_poe_switch import port_names
from custom_components.goalake_poe_switch.const import CONF_PORT_NAMES, CONF_SCAN_INTERVAL, DOMAIN

_ids = itertools.count(1)


@pytest.fixture(autouse=True)
def _enable(enable_custom_integrations):
    yield


async def setup(hass: HomeAssistant) -> MockConfigEntry:
    entry = MockConfigEntry(domain=DOMAIN, unique_id="020000000001", title="GPS208 (0001)",
                            data={CONF_HOST: "192.0.2.10", CONF_PASSWORD: "S3cret-Pw!x"})
    entry.add_to_hass(hass)
    await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def call(ws, kind: str, **kw):
    await ws.send_json({"id": next(_ids), "type": f"{DOMAIN}/{kind}", **kw})
    return await ws.receive_json()


def names_of(msg) -> dict[int, str | None]:
    return {p["index"]: p["name"] for p in msg["result"][0]["ports"]}


async def test_names_are_stored_cleaned_and_shown(hass: HomeAssistant, hass_ws_client, device) -> None:
    entry = await setup(hass)
    ws = await hass_ws_client(hass)
    assert set(names_of(await call(ws, "devices")).values()) == {None}
    runtime = entry.runtime_data
    sent = {"7": "  Kitchen AP\n ", "9": "<b>Uplink</b>", "8": ""}
    assert (await call(ws, "port/names", entry_id=entry.entry_id, names=sent))["success"]
    shown = names_of(await call(ws, "devices"))
    assert shown[7] == "Kitchen AP" and shown[9] == "<b>Uplink</b>" and shown[8] is None  # text, never HTML
    assert entry.options[CONF_PORT_NAMES] == {"7": "Kitchen AP", "9": "<b>Uplink</b>"}
    # saving a name must neither reload the entry nor touch the switch
    assert entry.state is ConfigEntryState.LOADED and entry.runtime_data is runtime
    device.set_vlan.assert_not_awaited()
    for bad in ({"10": "x"}, {"-1": "x"}, {"abc": "x"}, {"1": "x" * 41}, {"1": 5}):
        assert not (await call(ws, "port/names", entry_id=entry.entry_id, names=bad))["success"]
    assert port_names.get(entry) == {"7": "Kitchen AP", "9": "<b>Uplink</b>"}
    assert (await call(ws, "port/names", entry_id=entry.entry_id, names={}))["success"]
    assert CONF_PORT_NAMES not in entry.options


async def test_non_admin_cannot_change_names_but_sees_them(
    hass: HomeAssistant, hass_ws_client, hass_read_only_access_token, device
) -> None:
    entry = await setup(hass)
    port_names.async_set(hass, entry, {"7": "Kitchen AP"})
    ws = await hass_ws_client(hass, hass_read_only_access_token)
    assert names_of(await call(ws, "devices"))[7] == "Kitchen AP"
    msg = await call(ws, "port/names", entry_id=entry.entry_id, names={"7": "x"})
    assert not msg["success"] and msg["error"]["code"] == "unauthorized"
    assert port_names.get(entry) == {"7": "Kitchen AP"}


async def test_unknown_switch(hass: HomeAssistant, hass_ws_client, device) -> None:
    await setup(hass)
    ws = await hass_ws_client(hass)
    assert (await call(ws, "port/names", entry_id="nope", names={}))["error"]["code"] == "not_found"


async def test_options_flow_keeps_the_names(hass: HomeAssistant, device) -> None:
    entry = await setup(hass)
    port_names.async_set(hass, entry, {"7": "Kitchen AP"})
    result = await hass.config_entries.options.async_init(entry.entry_id)
    await hass.config_entries.options.async_configure(result["flow_id"], {CONF_SCAN_INTERVAL: 60})
    await hass.async_block_till_done()
    assert entry.options[CONF_SCAN_INTERVAL] == 60 and entry.options[CONF_PORT_NAMES] == {"7": "Kitchen AP"}
