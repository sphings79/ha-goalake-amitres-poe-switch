"""VLAN names. The switch stores none, so they are kept in Home Assistant, per config entry."""

from __future__ import annotations

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store

from .const import DOMAIN
from .vlan import MAX_VLAN_ID

MAX_NAME_LENGTH = 32
MAX_NAMES = 32
DATA_NAMES = "vlan_names"
STORAGE_KEY = f"{DOMAIN}.vlan_names"


async def async_load(hass: HomeAssistant) -> None:
    """Read the stored names once, so the push to the panel stays synchronous."""
    data = hass.data.setdefault(DOMAIN, {})
    if DATA_NAMES in data:
        return
    store: Store = Store(hass, 1, STORAGE_KEY)
    stored = await store.async_load()
    # two entries may be set up at the same time: the first result wins
    data.setdefault(DATA_NAMES, (store, stored if isinstance(stored, dict) else {}))


@callback
def get(hass: HomeAssistant, entry_id: str) -> dict[str, str]:
    stored = hass.data.get(DOMAIN, {}).get(DATA_NAMES)
    return dict(stored[1].get(entry_id, {})) if stored else {}


def clean(names: dict) -> dict[str, str]:
    """Keep valid ids (VLAN 1 included) with a non-empty, printable name. Raises ValueError for bad input."""
    out: dict[str, str] = {}
    for key, name in names.items():
        if not isinstance(key, str) or not key.isdecimal() or not 1 <= int(key) <= MAX_VLAN_ID:
            raise ValueError("invalid VLAN id")
        if not isinstance(name, str):
            raise ValueError("a name must be text")
        name = "".join(c for c in name if c.isprintable()).strip()
        if len(name) > MAX_NAME_LENGTH:
            raise ValueError(f"a name may have {MAX_NAME_LENGTH} characters")
        if name:
            out[str(int(key))] = name
    if len(out) > MAX_NAMES:
        raise ValueError("too many names")
    return out


async def async_set(hass: HomeAssistant, entry_id: str, names: dict[str, str]) -> None:
    await async_load(hass)
    store, stored = hass.data[DOMAIN][DATA_NAMES]
    if names:
        stored[entry_id] = names
    else:
        stored.pop(entry_id, None)
    await store.async_save(stored)
