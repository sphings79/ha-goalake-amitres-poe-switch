#!/bin/sh
# Guided VLAN behaviour test on a real switch. Run it yourself, in a terminal:
#
#   dev-sim/vlan_test.sh
#
# The web password is asked once (hidden) and used for all steps. To keep it for several runs of one
# terminal session, set it beforehand (it is never written to a file):
#
#   read -s "GOALAKE_PASSWORD?Switch password: "; export GOALAKE_PASSWORD      (zsh)
#
# Settings (environment variables): SWITCH_IP, TEST_PORT (switch port of the test device), UPLINK,
# VLAN_A (test VLAN), VLAN_B (second test VLAN, empty = skip the steps with two VLANs).
# The defaults fit the network the test was prepared for: VLAN 10 untagged (switch management), 20 and 99
# among the tagged VLANs on the uplink. NET_A / NET_B only describe the expected addresses.
# Every step is applied after you confirm it, then the test port is switched off and on, so the device asks
# for a new address, and you note what you see. The test device can be a computer or any other device that
# uses DHCP; tagged traffic can only be checked with a computer (tcpdump).
# The switch is set back to factory VLAN state at the end, also when you abort. Output and notes go to
# dev-sim/logs/ (ignored by git).
cd "$(dirname "$0")/.." || exit 1

SWITCH_IP="${SWITCH_IP:-192.168.181.131}"
TEST_PORT="${TEST_PORT:-2}"
UPLINK="${UPLINK:-LAN1}"
VLAN_A="${VLAN_A:-20}"
VLAN_B="${VLAN_B-99}"
if [ "$VLAN_A" = 20 ]; then NET_A="${NET_A:-192.168.20.x or 21.x}"; fi
if [ "$VLAN_B" = 99 ]; then NET_B="${NET_B:-192.168.99.x}"; fi
NET_HOME="${NET_HOME:-192.168.181.x}"
PYTHON="${PYTHON:-.venv/bin/python}"

mkdir -p dev-sim/logs
LOG="dev-sim/logs/vlan-test-$(date +%Y%m%d-%H%M%S).log"
CHANGED=0

say() { printf '%s\n' "$*" | tee -a "$LOG"; }

probe() { # arguments of probe_vlan.py after the address
    say "\$ probe_vlan.py $SWITCH_IP $*"
    output=$("$PYTHON" dev-sim/probe_vlan.py "$SWITCH_IP" "$@" 2>&1)
    status=$?
    say "$output"
    return $status
}

finish() {
    trap - EXIT INT TERM
    stty echo 2>/dev/null
    if [ "$CHANGED" = 1 ]; then
        say ""
        say "== Back to factory VLAN state"
        if probe reset --yes; then
            CHANGED=0
            # let the test device ask for its home address again
            probe bounce "$TEST_PORT" --yes || say "Pull the cable of the test device and plug it in again."
        else
            say "RESET FAILED. Run the script's reset by hand, or reset the switch at the device:"
            say "  $PYTHON dev-sim/probe_vlan.py $SWITCH_IP reset --yes"
            say "Reset at the device (deletes ALL settings): with the mode switch on WEB, flip it to CLOUD"
            say "and back to WEB within 1 second. The switch restarts with factory settings."
        fi
    fi
    say ""
    say "Log: $LOG"
}
trap finish EXIT
trap 'exit 130' INT TERM

if [ -z "${GOALAKE_PASSWORD:-}" ]; then
    printf 'Switch password: '
    stty -echo
    IFS= read -r GOALAKE_PASSWORD
    stty echo
    printf '\n'
fi
export GOALAKE_PASSWORD

say "VLAN test on $SWITCH_IP: test port $TEST_PORT, uplink $UPLINK, VLAN $VLAN_A${VLAN_B:+ and $VLAN_B}"
say "Disable the integration entry for this switch in Home Assistant first (one session at a time)."
say ""
say "== 0. Present state"
probe show || exit 1
links=$(printf '%s\n' "$output" | grep '^ports with link:')
case "$links " in
    *" $UPLINK ("*) ;;
    *) say "$UPLINK has no link. Plug the uplink into $UPLINK or set UPLINK. Nothing was changed."; exit 1 ;;
esac
say ""
say "Only the test device may be on port $TEST_PORT: the steps move that port into other networks."
say "Every step also applies to the running switch, devices on the other ports can drop out for a moment."
printf 'Is the test device, and nothing else, plugged into port %s? [y/N] ' "$TEST_PORT"
read -r answer; [ "$answer" = y ] || exit 0
case "$links " in
    *" $TEST_PORT ("*) ;;
    *) say "Port $TEST_PORT has no link. Nothing was changed."; exit 1 ;;
esac
case "$output" in
    *"enabled: no"*) ;;
    *) printf 'VLAN is already switched on. The test DELETES this configuration. Continue? [y/N] '
       read -r answer; [ "$answer" = y ] || exit 0 ;;
esac

step() { # title, expectation to check, arguments of apply
    title=$1; question=$2; shift 2
    say ""
    say "== $title"
    printf 'Apply this step? [Enter = yes, s = skip, q = quit] '
    read -r answer || exit 1
    case "$answer" in
        s) say "skipped"; return 0 ;;
        q) exit 0 ;;
    esac
    CHANGED=1
    if ! probe apply "$@" --yes; then
        say "The step failed, the test stops here."
        exit 1
    fi
    if ! probe bounce "$TEST_PORT" --yes; then
        say "Switching the port did not work as expected: pull the cable and plug it in again."
    fi
    say ""
    say "Wait for the test device to get an address, then check ($question)."
    printf 'IP address of the test device (Enter = none): '
    read -r address || exit 1
    printf 'Tags seen in tcpdump (for example "99", "99 98", "none"; Enter = not checked): '
    read -r tags || exit 1
    printf 'Other remarks (Enter = none): '
    read -r remarks || exit 1
    say "note: ip=${address:-none} tags=${tags:--} remarks=${remarks:--}"
}

A=$VLAN_A; B=$VLAN_B; P=$TEST_PORT; U=$UPLINK
a="VLAN $A${NET_A:+ = $NET_A}"
b="VLAN $B${NET_B:+ = $NET_B}"
say ""
say "Expected addresses: untagged = $NET_HOME, $a${B:+, $b}"
say "Other test devices: read the address in UniFi. With a computer (adapter name from: networksetup -listallhardwareports):"
say "  ipconfig getifaddr enX"
say "  sudo tcpdump -i enX -e -n -c 60"

step "1. Port $P access in VLAN $A, $U trunk and member" "expected: address from $a" \
    --vlan "$A:$P,$U" --trunk "$U"
step "2. Port $P access in VLAN $A, $U trunk but NOT member" "does it still get VLAN $A" \
    --vlan "$A:$P" --trunk "$U"
step "3. Port $P trunk and member of VLAN $A" "tag $A, and which network arrives untagged" \
    --vlan "$A:$P,$U" --trunk "$U,$P"
step "4. Port $P trunk but NOT member of VLAN $A" "does tag $A still arrive" \
    --vlan "$A:$U" --trunk "$U,$P"
if [ -n "$B" ]; then
    step "5. Port $P trunk, member of VLAN $A and $B" "both tags expected" \
        --vlan "$A:$P,$U" --vlan "$B:$P,$U" --trunk "$U,$P"
    step "6. Port $P access in VLAN $A and $B (not offered by the editor)" "which network it gets, any tags" \
        --vlan "$A:$P,$U" --vlan "$B:$P,$U" --trunk "$U" --allow-multi-access
fi
say ""
say "All steps done."
