"""VLAN tests on a real switch. Run it yourself, it needs the web password.

    GOALAKE_PASSWORD='...' .venv/bin/python dev-sim/probe_vlan.py <ip> show
    GOALAKE_PASSWORD='...' .venv/bin/python dev-sim/probe_vlan.py <ip> apply --vlan 99:2 --trunk LAN1 --yes
    GOALAKE_PASSWORD='...' .venv/bin/python dev-sim/probe_vlan.py <ip> reset --yes
    GOALAKE_PASSWORD='...' .venv/bin/python dev-sim/probe_vlan.py <ip> bounce 2 --yes

show   = print the ports with link and the current configuration (read only).
apply  = replace the configuration. `--vlan ID:ports` (repeatable, access ports comma separated, may be empty),
         `--trunk ports` = tagged ports (they carry every listed VLAN), all others are access (untagged). The configuration STAYS on the switch
         so the traffic can be examined. `--allow-multi-access` permits one access port in several VLANs (test only).
reset  = factory state: VLAN off, no VLANs, no trunks.
bounce = switch one numbered port off (port mode "down") and on again, so the device on it asks for a new address.

LAN1 and LAN2 can never be access ports of a VLAN other than 1. Without --yes nothing is changed.
The script logs out at the end, so the web interface of the switch can be used between two calls.
"""

from __future__ import annotations

import asyncio
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

import aiohttp  # noqa: E402

from custom_components.goalake_poe_switch import api, vlan  # noqa: E402

FACTORY = vlan.VlanConfig(enabled=False, mode=vlan.MODE_8021Q)
OFF_SECONDS = 8
MISMATCH = 3  # exit code: written and acknowledged, but the switch reports something else


def describe(config: vlan.VlanConfig | None, data: api.SwitchData) -> str:
    if config is None:
        return "  the switch reports no VLAN configuration"
    names = {p.index: p.label for p in data.ports}
    order = sorted(names, key=lambda i: (not names[i].startswith("LAN"), names[i]))
    listed = lambda ports: ", ".join(names[i] for i in order if i in ports) or "-"
    lines = [f"  enabled: {'yes' if config.enabled else 'no'}   mode: {vlan.MODE_NAMES.get(config.mode, config.mode)}",
             f"  trunk ports: {listed(config.trunks)}"]
    lines += [f"  VLAN {v.vlan_id:<5} access ports: {listed(v.ports)}" for v in sorted(config.vlans, key=lambda v: v.vlan_id)]
    return "\n".join(lines)


def port_set(text: str, data: api.SwitchData) -> frozenset[int]:
    by_label = {p.label.upper(): p.index for p in data.ports}
    out = set()
    for label in filter(None, (t.strip().upper() for t in text.split(","))):
        if label not in by_label:
            raise SystemExit(f"unknown port '{label}', known: {', '.join(by_label)}")
        out.add(by_label[label])
    return frozenset(out)


async def bounce(client: api.GoalakeClient, data: api.SwitchData, label: str, yes: bool) -> int:
    port = next((p for p in data.ports if p.label.upper() == label.upper()), None)
    if port is None or not port.is_poe:
        print(f"refused: '{label}' is not a numbered port, an uplink is never switched off")
        return 1
    if not yes:
        print("dry run, nothing changed; add --yes to switch the port off and on")
        return 0
    restore = port.phy_mode if port.phy_mode in api.PORT_MODES and port.phy_mode != 0 else api.MODE_DEFAULT
    try:
        await client.set_port_mode(port.index, 0)
        await asyncio.sleep(OFF_SECONDS)
        during = (await client.fetch_all()).ports
        dropped = not next(p for p in during if p.index == port.index).connected
    finally:
        try:
            await client.set_port_mode(port.index, restore)
        except api.GoalakeError:
            print(f"port {port.label} may still be OFF: set it to {api.PORT_MODES[restore]} in the web interface")
            raise
    for _ in range(10):
        await asyncio.sleep(2)
        now = next(p for p in (await client.fetch_all()).ports if p.index == port.index)
        if now.connected:
            break
    print(f"port {port.label}: link {'dropped' if dropped else 'STAYED UP'} while off,"
          f" {'back' if now.connected else 'NOT back'} afterwards (mode {api.PORT_MODES[restore]})")
    return 0 if dropped and now.connected else 1


def values(args: list[str], flag: str) -> list[str]:
    return [args[i + 1] for i, a in enumerate(args[:-1]) if a == flag]


async def main() -> int:
    args = sys.argv[1:]
    if len(args) < 2 or args[1] not in ("show", "apply", "reset", "bounce") or (args[1] == "bounce" and len(args) < 3):
        print(__doc__)
        return 2
    ip, action = args[0], args[1]
    password = os.environ.get("GOALAKE_PASSWORD")
    if not password:
        print("GOALAKE_PASSWORD is not set")
        return 2
    async with aiohttp.ClientSession(cookie_jar=aiohttp.DummyCookieJar()) as http:
        client = api.GoalakeClient(http, ip, password)
        try:
            data = await client.fetch_all()
            if action == "bounce":
                return await bounce(client, data, args[2], "--yes" in args)
            linked = [f"{x.label} ({x.speed_mbps}M)" for x in data.ports if x.connected]
            print(f"ports with link: {', '.join(linked) or '-'}")
            print("current configuration:")
            print(describe(data.vlan, data))
            if action == "show":
                return 0
            if action == "reset":
                wanted = FACTORY
            else:
                vlans = []
                for item in values(args, "--vlan"):
                    number, _, ports = item.partition(":")
                    vlans.append(vlan.Vlan(int(number), port_set(ports, data)))
                trunks = port_set(",".join(values(args, "--trunk")), data)
                wanted = vlan.VlanConfig(True, vlan.MODE_8021Q, tuple(vlans), trunks)
                try:
                    vlan.validate(wanted, len(data.ports), data.uplinks,
                                  allow_multi_access="--allow-multi-access" in args)
                except vlan.VlanError as err:
                    print(f"refused: {err}")
                    return 1
            print("new configuration:")
            print(describe(wanted, data))
            print(f"  sends: {wanted.to_calldata()}")
            if "--yes" not in args:
                print("dry run, nothing changed; add --yes to write")
                return 0
            await client.set_vlan(wanted)
            print("write acknowledged")
            await asyncio.sleep(3)
            after = await client.fetch_all()
            print("read back:")
            print(describe(after.vlan, after))
            same = after.vlan is not None and after.vlan.same_as(wanted)
            print("RESULT: OK" if same else "RESULT: MISMATCH")
            return 0 if same else MISMATCH
        except api.GoalakeError as err:
            print(f"ERROR {type(err).__name__}: {err}")
            if action in ("apply", "reset") and isinstance(err, api.CannotConnect):
                print("If the switch stays unreachable after a write, the new configuration cut the management path:"
                      " reset the switch at the device (deletes ALL settings): with the mode switch on WEB,"
                      " flip it to CLOUD and back to WEB within 1 second.")
            return 1
        finally:
            await client.close()


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
