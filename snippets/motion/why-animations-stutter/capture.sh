#!/bin/sh
# Starts TwoDrivers, taps to start the animation, and takes screencaps on the
# device for 15 s, named by the device clock in ms (the same clock as the app's
# Date.now()). Then pulls them and prints both boxes' positions.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; A="$HOME/Library/Android/sdk/platform-tools/adb"
F="$H/runs/frames"; rm -rf "$F"; mkdir -p "$F"
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../motion/why-animations-stutter/native/TwoDrivers.tsx >/dev/null
sleep 5
# Android's sh does 32-bit arithmetic, so the loop counts whole seconds and the
# file names are the nanosecond clock with its last six digits cut off (ms).
$A shell 'rm -rf /data/local/tmp/f; mkdir /data/local/tmp/f; input tap 540 1800; e=$(( $(date +%s) + 15 ));
  while [ $(date +%s) -lt $e ]; do n=$(date +%s%N); screencap /data/local/tmp/f/${n%??????}.raw; done'
$A pull /data/local/tmp/f/. "$F" >/dev/null
python3 "$H/track.py" "$F"/*.raw
grep -E "^ LOG  (start|block|js done|native done)" "$D/metro.log"
