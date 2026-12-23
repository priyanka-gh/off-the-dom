#!/bin/sh
# Drives FlatDemo.tsx and prints what Metro logged after each step.
# Run after: sh ../../_device/run.sh ../lists/flatlist/native/FlatDemo.tsx
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; R="$H/runs"
A="$HOME/Library/Android/sdk/platform-tools/adb"; LOG="$D/metro.log"
tap() { set -- $($A exec-out uiautomator dump /dev/tty 2>/dev/null | grep -oE "content-desc=\"$1\"[^>]*bounds=\"[^\"]*\"" | grep -oE '[0-9]+' | tail -4); $A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); }
step() { n=$(wc -l < "$LOG"); echo "## $1"; shift; "$@"; sleep 4; out=$(tail -n +$((n + 1)) "$LOG" | grep "LOG" | sed 's/^ *LOG  //'); echo "${out:-(nothing logged)}"; echo; }
echo "## start"; sleep 4; sed -n '/Logs for/,$p' "$LOG" | grep LOG | sed 's/^ *LOG  //'; echo
step "1. tap row 1's star" tap star-1
sh "$D/shot.sh" "$R/starred.png"
step "2. jump to the end" tap end
step "3. jump back to the top" tap top
sh "$D/shot.sh" "$R/back-at-top.png"
echo "## 4. fast fling, screenshot 0.15 s in"
($A shell input swipe 540 2100 540 500 60 &); sleep 0.15; sh "$D/shot.sh" "$R/fling.png"; sleep 4; echo
step "5. jump to the top, then scrollToIndex(5000) without getItemLayout" sh -c "true"
tap top; sleep 3
step "5b. scrollToIndex(5000)" tap index5000
step "6. turn on getItemLayout" tap layout
step "7. scrollToIndex(5000) again" tap index5000
