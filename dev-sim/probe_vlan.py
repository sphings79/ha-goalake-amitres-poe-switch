"""VLAN tests on a real switch. Run it yourself, it needs the web password.

    GOALAKE_PASSWORD='...' .venv/bin/python dev-sim/probe_vlan.py <ip> show
    GOALAKE_PASSWORD='...' .venv/bin/python dev-sim/probe_vlan.py <ip> apply --vlan 99:2 --trunk LAN1 --yes
    GOALAKE_PASSWORD='...' .venv/bin/python dev-sim/probe_vlan.py <ip> reset --yes

show   = print the ports with link and the current configuration (read only).
apply  = replace the configuration. `--vlan ID:ports` (repeatable, ports comma separated, may be empty),
         `--trunk ports` = tagged ports, all others are access (untagged). The configuration STAYS on the switch
         so the traffic can be examined. `--allow-multi-access` permits one access port in several VLANs (test only).
reset  = factory state: VLAN off, no VLANs, no trunks.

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


def describe(config: vlan.VlanConfig | None, data: api.SwitchData) -> str:
    if config is None:
        return "  the switch reports no VLAN configuration"
    names = {p.index: p.label for p in data.ports}
    order = sorted(names, key=lambda i: (not names[i].startswith("LAN"), names[i]))
    listed = lambda ports: ", ".join(names[i] for i in order if i in ports) or "-"
    lines = [f"  enabled: {'yes' if config.enabled else 'no'}   mode: {vlan.MODE_NAMES.get(config.mode, config.mode)}",
             f"  trunk ports: {listed(config.trunks)}"]
    lines += [f"  VLAN {v.vlan_id:<5} members: {listed(v.ports)}" for v in sorted(config.vlans, key=lambda v: v.vlan_id)]
    lines.append(f"  raw: {config.to_calldata()}")
    return "\n".join(lines)


def port_set(text: str, data: api.SwitchData) -> frozenset[int]:
    by_label = {p.label.upper(): p.index for p in data.ports}
    out = set()
    for label in filter(None, (t.strip().upper() for t in text.split(","))):
        if label not in by_label:
            raise SystemExit(f"unknown port '{label}', known: {', '.join(by_label)}")
        out.add(by_label[label])
    return frozenset(out)


def values(args: list[str], flag: str) -> list[str]:
    return [args[i + 1] for i, a in enumerate(args[:-1]) if a == flag]


async def main() -> int:
    args = sys.argv[1:]
    if len(args) < 2 or args[1] not in ("show", "apply", "reset"):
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
            return 0 if same else 1
        except api.GoalakeError as err:
            print(f"ERROR {type(err).__name__}: {err}")
            if action != "show":
                print("If the switch stays unreachable after a write, the new configuration cut the management path:"
                      " reset the switch at the device.")
            return 1
        finally:
            await client.close()


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
