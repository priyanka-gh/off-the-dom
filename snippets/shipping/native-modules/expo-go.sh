#!/bin/sh
# Asks for the PhoneFacts module inside Expo Go, which was built without it.
H="$(cd "$(dirname "$0")" && pwd)"; TAG=mod; . "$H/../../phone/lib.sh"
a logcat -c; perl -e 'alarm 90; exec @ARGV' sh "$D/run.sh" ../shipping/native-modules/native/InExpoGo.tsx >/dev/null || echo "app did not load"
waitlog required 15; logs
