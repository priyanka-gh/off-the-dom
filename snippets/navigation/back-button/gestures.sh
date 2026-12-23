#!/bin/sh
# Drives native/Back.tsx with the hardware back key (keyevent 4) and the
# edge-swipe back gesture, printing the app's new log lines after each step.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; M="$D/metro.log"
A="$HOME/Library/Android/sdk/platform-tools/adb"
ui() { $A exec-out uiautomator dump /dev/tty 2>/dev/null; }
seen=0
new() { n=$(wc -l < "$M"); sed -n "$((seen + 1)),${n}p" "$M" | grep -E "^ (LOG|WARN|ERROR)" | sed 's/^ LOG  /      /'; seen=$n; }
center() { set -- $(grep -oE '[0-9]+' | tail -4); [ -n "$4" ] && $A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); }
tap() { ui | grep -oE "content-desc=\"$1\"[^>]*bounds=\"[^\"]*\"" | head -1 | center || echo "   could not find $1"; sleep 2.5; }
taptext() { ui | grep -oiE "text=\"$1\"[^>]*bounds=\"[^\"]*\"" | head -1 | center || echo "   could not find $1"; sleep 2.5; }
step() { echo "## $1"; shift; "$@"; new; }
back() { $A shell input keyevent 4; sleep 2.5; }
edge() { $A shell input swipe 3 1200 500 1200 250; sleep 2.5; }
top() { $A shell dumpsys activity activities | grep -m1 -E "topResumedActivity|mResumedActivity" | grep -oE "[a-z.]+/[A-Za-z.]+" | head -1; }
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../navigation/back-button/native/Back.tsx >/dev/null
sleep 4; seen=$(grep -n "Bundled" "$M" | tail -1 | cut -d: -f1); echo "## start"; new
step "open post" tap "open post"; step "back key" back
step "open post" tap "open post"; step "edge swipe from the left" edge
step "tab-profile" tap "tab-profile"; step "tab-settings" tap "tab-settings"; step "back key" back
step "open locked" tap "open locked"; step "back key" back; step "edge swipe" edge
echo "   on screen: $(ui | grep -oE 'text="Locked[^"]*"')"
step "header back arrow" tap "Navigate up"
step "open edit (nothing typed)" tap "open edit"; step "back key" back
step "open edit" tap "open edit"; step "type hi" sh -c "$A shell input tap 540 420; sleep 1; $A shell input text hi; sleep 1; $A shell input keyevent 111; sleep 1"
step "back key" back
sh "$D/shot.sh" "$H/runs/discard-alert.png"
echo "   dialog: $(ui | grep -oE 'text="[^"]+"' | grep -iE 'discard|keep|unsaved' | tr '\n' ' ')"
step "keep editing" taptext "keep editing"
step "header back arrow" tap "Navigate up"
step "discard" taptext "discard"
echo "## back key on the first screen of the first tab"
echo "   before: $(top)"; back; sleep 2; echo "   after:  $(top)"; new
