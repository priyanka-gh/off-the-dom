#!/bin/sh
# Stars rows 1 and 11, jumps to row 5001 with getItemLayout, jumps back, and
# prints the log. Run after: sh ../../_device/run.sh ../lists/flatlist/native/FlatDemo.tsx
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; R="$H/runs"
A="$HOME/Library/Android/sdk/platform-tools/adb"; LOG="$D/metro.log"
tap() { set -- $($A exec-out uiautomator dump /dev/tty 2>/dev/null | grep -oE "content-desc=\"$1\"[^>]*bounds=\"[^\"]*\"" | grep -oE '[0-9]+' | tail -4); $A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); sleep 2; }
sleep 4; n=$(grep -n "Logs for" "$LOG" | cut -d: -f1)
tap star-1; tap star-11; sh "$D/shot.sh" "$R/state-starred.png"
tap layout; tap index5000; sleep 3; tap top; sleep 3
sh "$D/shot.sh" "$R/state-back.png"
tail -n +$n "$LOG" | grep LOG | sed 's/^ *LOG  //'
