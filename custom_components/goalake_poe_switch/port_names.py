"""Custom port names. The switch stores none, so they are kept in the options of the config entry."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .const import CONF_PORT_NAMES

MAX_NAME_LENGTH = 40


def get(entry: ConfigEntry) -> dict[str, str]:
    """The stored names, keyed by array index as text."""
    stored = entry.options.get(CONF_PORT_NAMES)
    return dict(stored) if isinstance(stored, dict) else {}


def clean(names: dict, total_ports: int) -> dict[str, str]:
    """Keep valid indexes with a non-empty, printable name. Raises ValueError for bad input."""
    out: dict[str, str] = {}
    for key, name in names.items():
        if not isinstance(key, str) or not key.isdecimal() or int(key) >= total_ports:
            raise ValueError("invalid port index")
        if not isinstance(name, str):
            raise ValueError("a name must be text")
        name = "".join(c for c in name if c.isprintable()).strip()
        if len(name) > MAX_NAME_LENGTH:
            raise ValueError(f"a name may have {MAX_NAME_LENGTH} characters")
        if name:
            out[str(int(key))] = name
    return out


def async_set(hass: HomeAssistant, entry: ConfigEntry, names: dict[str, str]) -> None:
    """Store the names; all other options stay. The entry is not reloaded."""
    options = {k: v for k, v in entry.options.items() if k != CONF_PORT_NAMES}
    if names:
        options[CONF_PORT_NAMES] = names
    hass.config_entries.async_update_entry(entry, options=options)
