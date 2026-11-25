"""VLAN commands of the WebSocket API: administrators only, protected uplinks, stale drafts, names."""

from __future__ import annotations

import dataclasses
import itertools

import pytest
from homeassistant.const import CONF_HOST, CONF_PASSWORD
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.goalake_poe_switch import api, vlan, vlan_names
from custom_components.goalake_poe_switch.const import DOMAIN

PORT1, LAN1 = 7, 9
FACTORY = {"enabled": False, "mode": "8021q", "vlans": [], "trunks": []}
GOOD = {"enabled": True, "vlans": [{"id": 10, "ports": [PORT1, LAN1]}], "trunks": [LAN1]}
_ids = itertools.count(1)


@pytest.fixture(autouse=True)
def _enable(enable_custom_integrations):
    yield


@pytest.fixture
def switch(device):
    """A switch that remembers what was written."""
    state = {"data": device.fetch.return_value}

    async def fetch(*_):
        return state["data"]

    async def set_vlan(config):
        state["data"] = dataclasses.replace(state["data"], vlan=config)

    device.fetch.side_effect = fetch
    device.set_vlan.side_effect = set_vlan
    device.state = state
    return device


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


async def write(ws, entry, config=GOOD, base=FACTORY, confirm=True):
    return await call(ws, "vlan/write", entry_id=entry.entry_id, config=config, base=base, confirm=confirm)


async def test_write_and_payload(hass: HomeAssistant, hass_ws_client, switch) -> None:
    entry = await setup(hass)
    ws = await hass_ws_client(hass)
    assert (await call(ws, "devices"))["result"][0]["vlan"] == {**FACTORY, "names": {}}
    assert (await write(ws, entry))["success"]
    assert switch.set_vlan.await_args.args[0].to_calldata()["vlanport"] == [640]
    result = (await call(ws, "devices"))["result"][0]["vlan"]
    assert result["enabled"] and result["vlans"] == [{"id": 10, "ports": [PORT1, LAN1]}] and result["trunks"] == [LAN1]


async def test_non_admin_sees_and_changes_nothing(
    hass: HomeAssistant, hass_ws_client, hass_read_only_access_token, switch
) -> None:
    entry = await setup(hass)
    ws = await hass_ws_client(hass, hass_read_only_access_token)
    assert "vlan" not in (await call(ws, "devices"))["result"][0]
    for msg in (await write(ws, entry), await call(ws, "vlan/names", entry_id=entry.entry_id, names={"1": "x"})):
        assert not msg["success"] and msg["error"]["code"] == "unauthorized"
    switch.set_vlan.assert_not_awaited()


@pytest.mark.parametrize(
    ("kwargs", "code"),
    [
        ({"confirm": False}, "invalid_format"),
        ({"config": {**GOOD, "trunks": [PORT1]}}, "uplink_access"),
        ({"config": {**GOOD, "trunks": []}}, "no_trunk"),
        ({"base": {**FACTORY, "enabled": True}}, "stale"),
        ({"base": {**FACTORY, "mode": "mtu"}}, "stale"),
    ],
)
async def test_refused_without_writing(hass: HomeAssistant, hass_ws_client, switch, kwargs, code) -> None:
    entry = await setup(hass)
    ws = await hass_ws_client(hass)
    msg = await write(ws, entry, **kwargs)
    assert not msg["success"] and msg["error"]["code"] == code
    switch.set_vlan.assert_not_awaited()


async def test_other_mode_cannot_just_be_switched_off(hass: HomeAssistant, hass_ws_client, switch) -> None:
    mtu = vlan.VlanConfig(True, vlan.MODE_MTU, (vlan.Vlan(2, frozenset()),))
    switch.state["data"] = dataclasses.replace(switch.state["data"], vlan=mtu)
    entry = await setup(hass)
    ws = await hass_ws_client(hass)
    msg = await write(ws, entry, config={"enabled": False, "vlans": [], "trunks": []}, base=mtu.to_payload())
    assert msg["error"]["code"] == "only_8021q"
    assert (await write(ws, entry, base=mtu.to_payload()))["success"]


async def test_lost_connection_after_the_write(hass: HomeAssistant, hass_ws_client, switch) -> None:
    entry = await setup(hass)
    ws = await hass_ws_client(hass)
    switch.set_vlan.side_effect = api.CannotConnect("cmd 109: empty reply")
    assert (await write(ws, entry))["error"]["code"] == "unconfirmed"


async def test_mismatch_is_reported(hass: HomeAssistant, hass_ws_client, switch) -> None:
    entry = await setup(hass)
    ws = await hass_ws_client(hass)
    switch.set_vlan.side_effect = None  # acknowledged, but nothing changes
    assert (await write(ws, entry))["error"]["code"] == "mismatch"


async def test_names_are_stored_cleaned_and_removed(hass: HomeAssistant, hass_ws_client, switch) -> None:
    entry = await setup(hass)
    ws = await hass_ws_client(hass)
    names = {"1": "Management", "10": "  Cameras\n ", "20": ""}
    assert (await call(ws, "vlan/names", entry_id=entry.entry_id, names=names))["success"]
    stored = {"1": "Management", "10": "Cameras"}
    assert (await call(ws, "devices"))["result"][0]["vlan"]["names"] == stored
    switch.set_vlan.assert_not_awaited()
    for bad in ({"0": "x"}, {"abc": "x"}, {"10": "x" * 33}, {"10": 5}):
        assert not (await call(ws, "vlan/names", entry_id=entry.entry_id, names=bad))["success"]
    assert vlan_names.get(hass, entry.entry_id) == stored
    await hass.config_entries.async_remove(entry.entry_id)
    await hass.async_block_till_done()
    assert vlan_names.get(hass, entry.entry_id) == {}
