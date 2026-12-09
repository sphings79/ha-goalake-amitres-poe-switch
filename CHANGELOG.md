# Changelog

## Unreleased

- Support file: *Download diagnostics* now includes the model, firmware, port layout and the raw reply of the switch (without password, addresses, serial number, port and VLAN names), and the repository has an issue form for problems and other switch models. This makes it easy to add support for further models.
- GPS316V-1CDA: port numbering and uplink names (LAN1, LAN2, SFP) now match the printed labels. Other models are unchanged.
- HACS installs the release archive (`goalake_poe_switch.zip`) instead of the source tarball, so downloads show up in the release statistics.
- Custom port names (also for LAN1, LAN2, SFP): set by administrators in the dashboard, stored in the config entry options of the switch. The Lovelace card shows them
  under the port label when *Show port names* is switched on in the card editor (off by default).

## 1.1.0

- 802.1Q VLAN editor in the dashboard panel, for administrators: up to 16 VLANs, port type access (untagged) or trunk (tagged),
  trunk ports carrying all VLANs
  set up on the switch, VLAN names stored in Home Assistant.
- Protection against locking yourself out: LAN1 and LAN2 can never become access ports of another VLAN. Changes are summarised,
  confirmed, written once and read back; a configuration changed in the meantime is not overwritten.
- Documentation: port isolation on the device must be off.
- Panel and card show the state of every port as a coloured RJ45 jack instead of a dot.

## 1.0.1

- Brighter icon, light-theme screenshots in the README, social preview image.
- Hints in the setup and re-authentication dialogs and in the README: the mode switch on the device must be set to Web, and after a
  password change in the switch's web interface one has to log out, log in with the new password and log out again.
- Sponsoring link (Buy Me a Coffee) and a request for a star.

## 1.0.0

First release.

- Local control of Goalake / Amitres PoE switches (tested on a GPS208): no cloud, one reused login session, backoff when the
  switch refuses a login (it allows one session at a time).
- Setup: network search in the add dialog, discovery by multicast and DHCP, reauth, reconfigure, polling interval option,
  diagnostics with secrets redacted.
- Entities: supply voltage, total and per-port PoE power, temperature, link, speed, traffic, PoE on/off, Extend (10 Mbit/s
  long-cable mode), port mode, priority, rate limits, flow control, port restart, LLDP, storm control, watchdog, auto extend,
  power warning threshold, reboot.
- Dashboard panel in the sidebar: overview of all switches, port front view, per-port settings, switch features, seven colour
  schemes, light/dark, German and English. Changes need a Home Assistant administrator (checked on the server).
- Lovelace card `custom:goalake-poe-switch-card` with a UI editor.
- Writes are limited to the PoE ports so a mistake cannot cut the connection to the switch.
