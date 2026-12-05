"""802.1Q VLAN model of the switch (cmd 109) with the rules that keep the switch manageable.

The device always receives the complete object {vlan, vlantype, vlanid[], vlanport[], porttype}:
`vlanport[i]` is the member bitmask of `vlanid[i]`, `porttype` the bitmask of the trunk (tagged) ports,
all other ports are access (untagged). Bit n stands for array index n. The port type is a property of
the port, the device has no per-VLAN tagged/untagged setting. VLAN 1 is built in and never listed.

Seen on a real GPS208: a trunk port carries every listed VLAN whether or not it is in its member mask (VLANs that
are not listed do not pass), and the switch drops trunk ports from the masks it stores. A VlanConfig therefore lists access ports only; `to_calldata` adds the trunk
ports to every mask (as written and acknowledged on the device, a mask is then never empty). An access port in two
VLANs is refused by the switch.

This module has no Home Assistant imports, the probe scripts use it too.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Any

MODE_8021Q = 1
MODE_MTU = 2
MODE_PORT = 3
MODE_NAMES = {MODE_8021Q: "8021q", MODE_MTU: "mtu", MODE_PORT: "port"}

MIN_VLAN_ID = 2
MAX_VLAN_ID = 4094
MAX_VLANS = 16  # limit of the vendor web UI


class VlanError(ValueError):
    """A configuration that must not be written. `code` is stable and translated by the dashboard."""

    def __init__(self, code: str, detail: str = "") -> None:
        super().__init__(f"{code}: {detail}" if detail else code)
        self.code = code
        self.detail = detail


@dataclass(frozen=True)
class Vlan:
    vlan_id: int
    ports: frozenset[int]


@dataclass(frozen=True)
class VlanConfig:
    enabled: bool
    mode: int
    vlans: tuple[Vlan, ...] = ()
    trunks: frozenset[int] = frozenset()

    def __post_init__(self) -> None:
        # 802.1Q: membership of a trunk port carries no information, the switch does not store it
        if self.mode == MODE_8021Q and self.trunks:
            object.__setattr__(self, "vlans", tuple(Vlan(v.vlan_id, v.ports - self.trunks) for v in self.vlans))

    def same_as(self, other: VlanConfig) -> bool:
        """Equal in effect: the order of the VLAN list does not matter."""
        key = lambda c: (c.enabled, c.mode, sorted((v.vlan_id, sorted(v.ports)) for v in c.vlans), sorted(c.trunks))
        return key(self) == key(other)

    def to_calldata(self) -> dict[str, Any]:
        ordered = sorted(self.vlans, key=lambda v: v.vlan_id)
        return {
            "vlan": int(self.enabled),
            "vlantype": self.mode,
            "vlanid": [v.vlan_id for v in ordered],
            "vlanport": [_mask(v.ports | self.trunks) for v in ordered],
            "porttype": _mask(self.trunks),
        }

    def to_payload(self) -> dict[str, Any]:
        """Shape of the WebSocket API: the ports of a VLAN are its access ports."""
        return {
            "enabled": self.enabled,
            "mode": MODE_NAMES.get(self.mode, "unknown"),
            "vlans": [{"id": v.vlan_id, "ports": sorted(v.ports)} for v in sorted(self.vlans, key=lambda v: v.vlan_id)],
            "trunks": sorted(self.trunks),
        }


def _mask(ports) -> int:
    mask = 0
    for index in ports:
        mask |= 1 << index
    return mask


def _ports(mask: int, total: int) -> frozenset[int]:
    return frozenset(i for i in range(total) if mask >> i & 1)


def parse(raw: Any, total_ports: int) -> VlanConfig | None:
    """The `vlan` object of cmd 200, or None if the device does not report a usable one."""
    try:
        ids = raw.get("vlanid") or []
        masks = raw.get("vlanport") or []
        # MTU-VLAN keeps one mask for a fixed group, so ids and masks are paired as far as both reach
        vlans = tuple(Vlan(int(i), _ports(int(m), total_ports)) for i, m in zip(ids, masks))
        return VlanConfig(
            enabled=bool(int(raw["vlan"])),
            mode=int(raw["vlantype"]),
            vlans=vlans,
            trunks=_ports(int(raw.get("porttype") or 0), total_ports),
        )
    except (AttributeError, KeyError, TypeError, ValueError):
        return None


def validate(
    config: VlanConfig, total_ports: int, uplinks: set[int], *, allow_multi_access: bool = False
) -> None:
    """Raise VlanError for anything that must not reach the switch.

    `allow_multi_access` exists for the behaviour test on real hardware only. The uplink rule has no switch off:
    the switch is only manageable through VLAN 1, so an uplink must never become an access port of another VLAN.
    """
    if config.mode != MODE_8021Q:
        raise VlanError("only_8021q")
    if len(config.vlans) > MAX_VLANS:
        raise VlanError("too_many_vlans", str(MAX_VLANS))
    ids = [v.vlan_id for v in config.vlans]
    for vlan_id in ids:
        if not MIN_VLAN_ID <= vlan_id <= MAX_VLAN_ID:
            raise VlanError("invalid_id", str(vlan_id))
    if len(set(ids)) != len(ids):
        raise VlanError("duplicate_id")
    valid = set(range(total_ports))
    if not config.trunks <= valid or any(not v.ports <= valid for v in config.vlans):
        raise VlanError("unknown_port")
    if not config.enabled:
        return  # switching VLAN off must always work, whatever is stored; enabling checks again
    if config.vlans and not config.trunks:
        raise VlanError("no_trunk")
    for index in valid - config.trunks:
        member_of = [v.vlan_id for v in config.vlans if index in v.ports]
        if member_of and index in uplinks:
            raise VlanError("uplink_access", str(index))
        if len(member_of) > 1 and not allow_multi_access:
            raise VlanError("multi_access", str(index))
