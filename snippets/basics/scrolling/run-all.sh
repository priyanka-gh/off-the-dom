#!/bin/sh
# Runs the three scrolling screens on the emulator, swipes each, and prints
# Metro's log for each one.  sh run-all.sh   (emulator already booted)
D="$(cd "$(dirname "$0")/../../_device" && pwd)"; R="$(dirname "$0")/runs"
A="$HOME/Library/Android/sdk/platform-tools/adb"
logs() { sed -n '/Logs for/,$p' "$D/metro.log" | grep "LOG" | sed 's/^ *LOG  //'; }
run() { perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" "../basics/scrolling/native/$1" >/dev/null; sleep 3; }

echo "## PlainView.tsx: swipe up 1200 px"
run PlainView.tsx; sh "$D/shot.sh" "$R/plain-before.png"
$A shell input swipe 540 2000 540 800 400; sleep 2; sh "$D/shot.sh" "$R/plain-after.png"
logs; echo "screens identical before and after the swipe: $(cmp -s "$R/plain-before.png" "$R/plain-after.png" && echo yes || echo no)"; echo

echo "## Unbounded.tsx: swipe up 1200 px"
run Unbounded.tsx; sh "$D/shot.sh" "$R/unbounded-before.png"
$A shell input swipe 540 2000 540 800 400; sleep 2; sh "$D/shot.sh" "$R/unbounded-after.png"
logs | sort -u; echo "screens identical before and after the swipe: $(cmp -s "$R/unbounded-before.png" "$R/unbounded-after.png" && echo yes || echo no)"; echo

echo "## Scrolling.tsx: one fling up, then pull down from the top"
run Scrolling.tsx
$A shell input swipe 540 2000 540 800 300; sleep 4; sh "$D/shot.sh" "$R/scrolling-flung.png"
$A shell input swipe 540 800 540 2000 300; sleep 4
$A shell input swipe 540 800 540 2000 300; sleep 4
$A shell input swipe 540 800 540 2000 300; sleep 4
($A shell input swipe 540 700 540 1500 1500 &); sleep 1.2; sh "$D/shot.sh" "$R/scrolling-pull.png"; sleep 3
logs
