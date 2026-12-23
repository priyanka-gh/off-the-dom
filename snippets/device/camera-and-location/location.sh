#!/bin/sh
# Sets the emulator's GPS to a fixed public place (beside the Eiffel Tower),
# runs native/Where.tsx, answers the permission dialog, walks the GPS east in
# five 3-second steps. The app should report the places set here, or points between two of them
# (Android smooths a jump).
# The permission is answered in the dialog, not with `pm grant`: a grant flagged
# ONE_TIME by an earlier "Only this time" is taken back when run.sh stops the app.
H="$(cd "$(dirname "$0")" && pwd)"; TAG=loc; . "$H/lib.sh"
a shell cmd location set-location-enabled true
a emu geo fix 2.29450 48.85840 >/dev/null
ungrant ACCESS_FINE_LOCATION ACCESS_COARSE_LOCATION
start Where.tsx
tapon "While using the app"
waitlog "watching" 30
for lon in 2.29550 2.29650 2.29750 2.29850 2.29950; do sleep 3; echo "   script: geo fix 48.85840, $lon"; a emu geo fix $lon 48.85840 >/dev/null; done
waitlog "done" 30
echo "== app log"; logs
