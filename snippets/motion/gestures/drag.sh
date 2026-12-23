#!/bin/sh
# Starts Drag, starts the 12 s block, drags each box 250 dp right during it,
# then takes one screenshot during the block and one after it.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; A="$HOME/Library/Android/sdk/platform-tools/adb"
F="$H/runs/frames"; rm -rf "$F"; mkdir -p "$F"
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../motion/gestures/native/Drag.tsx >/dev/null
sleep 5
# The block button's position, unless NOBLOCK is set (a control run with no block).
# Waits until the app is on screen in both modes.
for i in 1 2 3 4 5 6 7 8; do
  set -- $($A exec-out uiautomator dump /dev/tty 2>/dev/null | grep -oE 'content-desc="block"[^>]*bounds="[^"]*"' | grep -oE '[0-9]+' | tail -4)
  [ -n "$4" ] && break; sleep 2
done
[ -n "$4" ] || { echo "app did not appear"; exit 1; }
TAP="input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 ));"
[ -n "$NOBLOCK" ] && TAP="echo no block;"
# One device-side script, so nothing waits on the Mac between steps. Box centres
# are at x 50 dp = 131 px; rows at 230, 350, 470 dp = 604, 919, 1234 px.
$A shell "$TAP sleep 1;
  echo swipes start \$(date +%s); input swipe 131 604 787 604 800; input swipe 131 919 787 919 800; input swipe 131 1234 787 1234 800;
  echo swipes end \$(date +%s); screencap /data/local/tmp/during.raw; echo during-block screenshot taken \$(date +%s)"
sleep 14; $A shell screencap /data/local/tmp/after.raw
$A pull /data/local/tmp/during.raw "$F/1-during-block.raw" >/dev/null; $A pull /data/local/tmp/after.raw "$F/2-after-block.raw" >/dev/null
python3 "$H/track.py" "$F"/1-during-block.raw "$F"/2-after-block.raw
grep -E "^ (LOG|WARN|ERROR)" "$D/metro.log" | cut -c1-200
