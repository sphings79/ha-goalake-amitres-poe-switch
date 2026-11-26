"""VLAN model: parsing, encoding and the rules that keep the switch manageable. No Home Assistant needed."""

from __future__ import annotations

import pytest

from custom_components.goalake_poe_switch import vlan

PORT1, PORT2, LAN2, LAN1 = 7, 6, 8, 9
UPLINKS = {LAN1, LAN2}


def config(*vlans: tuple[int, set[int]], trunks=(), enabled=True, mode=vlan.MODE_8021Q) -> vlan.VlanConfig:
    return vlan.VlanConfig(enabled, mode, tuple(vlan.Vlan(i, frozenset(p)) for i, p in vlans), frozenset(trunks))


def check(c: vlan.VlanConfig, **kw) -> None:
    vlan.validate(c, 10, UPLINKS, **kw)


def test_bit_n_is_array_index_n() -> None:
    c = config((99, {PORT2, LAN1}), (10, {PORT1}), trunks={LAN1})
    assert c.to_calldata() == {
        "vlan": 1, "vlantype": 1, "vlanid": [10, 99], "vlanport": [640, 576], "porttype": 512,
    }
    parsed = vlan.parse(c.to_calldata(), 10)
    assert parsed is not None and parsed.same_as(c)
    assert parsed.to_payload()["vlans"][1] == {"id": 99, "ports": [PORT2]}


def test_trunk_membership_is_not_kept() -> None:
    # what the real switch reports after a write with trunk ports in the masks
    stored = vlan.parse({"vlan": 1, "vlantype": 1, "porttype": 576, "vlanid": [20, 99], "vlanport": [0, 0]}, 10)
    wanted = config((20, {PORT2, LAN1}), (99, set()), trunks={PORT2, LAN1})
    assert stored is not None and stored.same_as(wanted)
    assert wanted.to_calldata()["vlanport"] == [576, 576]
    # other modes keep their masks as reported
    mtu = config((1, {LAN1}), trunks={LAN1}, mode=vlan.MODE_MTU)
    assert mtu.vlans[0].ports == {LAN1}


def test_parse_factory_state_and_garbage() -> None:
    factory = vlan.parse({"vlan": 0, "vlantype": 1, "porttype": 0, "vlanid": [], "vlanport": []}, 10)
    assert factory == config(enabled=False)
    for raw in (None, {}, {"vlan": "x", "vlantype": 1}, []):
        assert vlan.parse(raw, 10) is None


@pytest.mark.parametrize(
    "c",
    [
        config(enabled=False),
        config(),
        config((10, {LAN1}), (20, {PORT1}), (30, {PORT1}), enabled=False),  # switching off always works
        config((10, {PORT1}), trunks={LAN1}),
        config((10, {PORT1, LAN1}), (20, {PORT2, LAN1}), trunks={LAN1}),
        config((10, {PORT1}), (20, {PORT1}), trunks={PORT1}),
    ],
)
def test_valid(c) -> None:
    check(c)


@pytest.mark.parametrize(
    ("c", "code"),
    [
        (config(mode=vlan.MODE_MTU), "only_8021q"),
        (config(*[(i, set()) for i in range(2, 19)], trunks={LAN1}), "too_many_vlans"),
        (config((1, set()), trunks={LAN1}), "invalid_id"),
        (config((4095, set()), trunks={LAN1}), "invalid_id"),
        (config((10, set()), (10, set()), trunks={LAN1}), "duplicate_id"),
        (config((10, {12}), trunks={LAN1}), "unknown_port"),
        (config(trunks={10}), "unknown_port"),
        (config((10, {PORT1})), "no_trunk"),
        (config((10, {LAN1}), trunks={PORT1}), "uplink_access"),
        (config((10, {LAN2}), trunks={LAN1}), "uplink_access"),
        (config((10, {PORT1}), (20, {PORT1}), trunks={LAN1}), "multi_access"),
    ],
)
def test_refused(c, code) -> None:
    with pytest.raises(vlan.VlanError) as err:
        check(c)
    assert err.value.code == code


def test_test_flag_never_unlocks_the_uplinks() -> None:
    check(config((10, {PORT1}), (20, {PORT1}), trunks={LAN1}), allow_multi_access=True)
    with pytest.raises(vlan.VlanError):
        check(config((10, {LAN1}), trunks={PORT1}), allow_multi_access=True)
