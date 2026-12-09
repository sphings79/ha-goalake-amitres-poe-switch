"""Diagnostics: the support file a user attaches to an issue. Secrets and personal data are removed."""

from __future__ import annotations

import re
from dataclasses import asdict
from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration

from . import GoalakeConfigEntry
from .api import layout_info, model_from_serial
from .const import CONF_PORT_NAMES, DOMAIN

TO_REDACT = {"password", "host", "mac", "serial", "ip", "gw", "mask", "dns", "unique_id", "sn"}
REDACTED = "**REDACTED**"
# short numbers and three-part versions of the switch reply (52.4, 6.1.260430) are kept, any other text is not
# (so neither an IPv4 address nor a 12 digit MAC address survives under a key nobody knows)
_PLAIN_VALUE = re.compile(r"^(-?\d{1,9}(\.\d{1,6})?|\d{1,3}\.\d{1,3}\.\d{1,9})$")


def scrub_raw(value: Any) -> Any:
    """Copy of the reply of the switch without addresses, serial number or any unknown text."""
    if isinstance(value, dict):
        return {k: REDACTED if k in TO_REDACT else scrub_raw(v) for k, v in value.items()}
    if isinstance(value, list):
        return [scrub_raw(v) for v in value]
    if isinstance(value, str):
        return value if _PLAIN_VALUE.match(value) else REDACTED
    return value


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: GoalakeConfigEntry
) -> dict[str, Any]:
    coordinator = entry.runtime_data
    switch = coordinator.data
    data = asdict(switch)
    raw = data.pop("raw", {})
    # port sets are not JSON
    data["vlan"] = None if switch.vlan is None else switch.vlan.to_payload()
    options = dict(entry.options)
    if CONF_PORT_NAMES in options:  # text typed by the user: only show how many are set
        options[CONF_PORT_NAMES] = {k: "<set>" for k in options[CONF_PORT_NAMES]}
    poe_ports = sum(1 for p in switch.ports if p.is_poe)
    integration = await async_get_integration(hass, DOMAIN)
    return {
        "support": {
            "integration_version": str(integration.version),
            "home_assistant_version": hass.config.as_dict().get("version"),
            "model": model_from_serial(switch.serial),
            "serial_prefix": (switch.serial or "")[:6],
            "firmware": switch.firmware,
            "poe_ports": poe_ports,
            "total_ports": len(switch.ports),
            **layout_info(switch.serial),
        },
        "entry": async_redact_data(
            {"data": dict(entry.data), "options": options, "unique_id": entry.unique_id}, TO_REDACT
        ),
        "last_update_success": coordinator.last_update_success,
        "data": async_redact_data(data, TO_REDACT),
        "raw_reply": scrub_raw(raw),
    }
