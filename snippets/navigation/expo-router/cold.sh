#!/bin/sh
# Cold deep link into the sample in $1 (native or native-anchor), then back.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; M="$D/metro.log"
A="$HOME/Library/Android/sdk/platform-tools/adb"; IP=$(ipconfig getifaddr en0)
new() { grep -E "^ (LOG|WARN|ERROR)" "$M" | sed 's/^ LOG  /      /' | cut -c1-240 | tail -n +$((seen + 1)); seen=$(grep -cE "^ (LOG|WARN|ERROR)" "$M"); }
top() { $A shell dumpsys activity activities | grep -m1 -E "topResumedActivity" | grep -oE "/[.A-Za-z]+Activity"; }
{
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../navigation/expo-router/$1/RouterApp.tsx >/dev/null
sleep 4; seen=$(grep -cE "^ (LOG|WARN|ERROR)" "$M")
echo "## cold deep link /--/post/8 ($1)"
$A shell am force-stop host.exp.exponent; sleep 2
$A shell am start -a android.intent.action.VIEW -d "\"exp://$IP:8081/--/post/8\"" host.exp.exponent >/dev/null; sleep 25; new
sh "$D/shot.sh" "$H/runs/cold-$1.png"
echo "## back key"; $A shell input keyevent 4; sleep 4; new; echo "   top activity: $(top)"
} 2>&1 | sed "s/$IP/<lan-ip>/g"
