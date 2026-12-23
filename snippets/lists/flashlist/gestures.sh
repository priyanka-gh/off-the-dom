#!/bin/sh
# Drives FlashDemo.tsx: star and heart row 1, scroll down in steps, and after
# each step list which visible rows show a star or heart. Prints Metro's log.
# Run after: sh ../../_device/run.sh ../lists/flashlist/native/FlashDemo.tsx
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; R="$H/runs"
A="$HOME/Library/Android/sdk/platform-tools/adb"; LOG="$D/metro.log"
dump() { $A exec-out uiautomator dump /dev/tty 2>/dev/null; }
tap() { set -- $(dump | grep -oE "content-desc=\"$1\"[^>]*bounds=\"[^\"]*\"" | grep -oE '[0-9]+' | tail -4); $A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); sleep 2; }
visible() { d=$(dump); rows=$(echo "$d" | grep -oE 'star-[0-9]+' | grep -oE '[0-9]+' | sort -n); echo "   visible rows $(echo "$rows" | head -1) to $(echo "$rows" | tail -1); on: $(echo "$d" | grep -oE '(star|heart)-[0-9]+-on' | tr '\n' ' ')"; }
sleep 4
tap star-1-off; tap heart-1-off
echo "## after tapping row 1's star and heart"; visible
for i in 1 2 3 4; do $A shell input swipe 540 2100 540 500 300; sleep 3; echo "## after swipe $i"; visible; done
sh "$D/shot.sh" "$R/after-swipes.png"
tap report
for i in 1 2 3 4 5 6; do $A shell input swipe 540 500 540 2100 300; sleep 2; done; sleep 2
echo "## back at the top"; visible
sh "$D/shot.sh" "$R/back-at-top.png"
echo; echo "## Metro log"; sed -n '/Logs for/,$p' "$LOG" | grep LOG | sed 's/^ *LOG  //'
