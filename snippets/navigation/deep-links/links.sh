#!/bin/sh
# Opens deep links in Expo Go, with the app running (warm) and from a stopped
# app (cold), for both linking configs. The Mac's LAN IP is redacted in the output.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; M="$D/metro.log"
A="$HOME/Library/Android/sdk/platform-tools/adb"; IP=$(ipconfig getifaddr en0)
seen=0
new() { n=$(wc -l < "$M"); sed -n "$((seen + 1)),${n}p" "$M" | grep -E "^ (LOG|WARN|ERROR)" | sed 's/^ LOG  /      /'; seen=$n; }
open() { $A shell am start -a android.intent.action.VIEW -d "\"exp://$IP:8081/--/$1\"" host.exp.exponent >/dev/null; sleep ${2:-4}; }
top() { $A shell dumpsys activity activities | grep -m1 -E "topResumedActivity" | grep -oE "/[.A-Za-z]+Activity"; }
for V in ${VS:-plain initial}; do
  if [ $V = initial ]; then I="initialRouteName: 'Home',"; else I=""; fi
  sed "s/__INITIAL__/$I/" "$H/native/Links.tsx.template" > "$H/native/Links.tsx"
  echo "=========== $V (${I:-no initialRouteName})"
  perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../navigation/deep-links/native/Links.tsx >/dev/null
  sleep 4; seen=$(grep -n "Bundled" "$M" | tail -1 | cut -d: -f1); echo "## app opened normally"; new
  for L in post/42 "user/ada%20lovelace" "post/42?ref=mail" nope/x; do echo "## warm link /--/$L"; open "$L"; new; done
  echo "## cold link /--/post/7 (Expo Go force-stopped first)"
  $A shell am force-stop host.exp.exponent; sleep 2; open post/7 25; new
  sh "$D/shot.sh" "$H/runs/cold-$V-before-back.png"
  echo "## back key"; $A shell input keyevent 4; sleep 4; new; echo "   top activity: $(top)"
  sh "$D/shot.sh" "$H/runs/cold-$V-after-back.png"
done 2>&1 | sed "s/$IP/<lan-ip>/g"
