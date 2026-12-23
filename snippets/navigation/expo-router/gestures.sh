#!/bin/sh
# Drives the Expo Router sample: Links, back, a missing route, then deep links
# into the running app and into a stopped one. The LAN IP is redacted.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; M="$D/metro.log"
A="$HOME/Library/Android/sdk/platform-tools/adb"; IP=$(ipconfig getifaddr en0)
ui() { $A exec-out uiautomator dump /dev/tty 2>/dev/null; }
seen=0
new() { n=$(wc -l < "$M"); sed -n "$((seen + 1)),${n}p" "$M" | grep -E "^ (LOG|WARN|ERROR)" | sed 's/^ LOG  /      /' | cut -c1-240; seen=$n; }
center() { set -- $(grep -oE '[0-9]+' | tail -4); [ -n "$4" ] && $A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); }
tap() { ui | grep -oE "content-desc=\"$1\"[^>]*bounds=\"[^\"]*\"" | head -1 | center || echo "   could not find $1"; sleep 3; }
shown() { echo "   on screen: $(ui | grep -oE 'text="(Post [0-9]+|User [^"]*|Nothing at [^"]*|Link to /post/42)"' | sort -u | tr '\n' ' ')"; }
step() { echo "## $1"; shift; "$@"; new; shown; }
back() { $A shell input keyevent 4; sleep 3; }
open() { $A shell am start -a android.intent.action.VIEW -d "\"exp://$IP:8081/--/$1\"" host.exp.exponent >/dev/null; sleep ${2:-4}; }
top() { $A shell dumpsys activity activities | grep -m1 -E "topResumedActivity" | grep -oE "/[.A-Za-z]+Activity"; }
{
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../navigation/expo-router/native/RouterApp.tsx >/dev/null
sleep 5; seen=$(grep -n "Bundled" "$M" | tail -1 | cut -d: -f1); echo "## start"; new; shown
step "link to /post/42" tap "link post 42"
step "link to /post/43 from the post" tap "link post 43"
step "back key" back
step "back key" back
step "link to a user" tap "link user"
step "back key" back
step "router.push('/nowhere')" tap "push nowhere"
step "back key" back
step "warm deep link /--/post/7" open post/7
echo "## cold deep link /--/post/8 (Expo Go force-stopped first)"
$A shell am force-stop host.exp.exponent; sleep 2; open post/8 25; new; shown
step "back key" back; echo "   top activity: $(top)"
} 2>&1 | sed "s/$IP/<lan-ip>/g"
