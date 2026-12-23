#!/bin/sh
# Permission given, but location switched off for the whole phone (and switched
# on again at the end). Run location.sh first: it gets the permission.
H="$(cd "$(dirname "$0")" && pwd)"; TAG=off; . "$H/lib.sh"
trap 'a shell cmd location set-location-enabled true' EXIT
a shell cmd location set-location-enabled false; sleep 2
start LocationOff.tsx
screen; tapon "Close"  # Android's own notice about location being off, if it shows
waitlog "Dialog true" 15; sleep 2; screen; sh "$D/shot.sh" "$H/runs/location-off.png"
tapon "No thanks"; waitlog "done" 15
echo "== app log"; logs
