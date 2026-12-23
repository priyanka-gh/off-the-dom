#!/bin/sh
# For each variant: start the image server, run ListImages, scroll through all
# 60 rows and back, then print the app's memory and the server's request count.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"
A="$HOME/Library/Android/sdk/platform-tools/adb"
# Taps "Wait" on any "isn't responding" dialog, which this emulator shows
# when the host is busy, so it cannot swallow the swipes.
calm() { set -- $($A exec-out uiautomator dump /dev/tty 2>/dev/null | grep -oE 'text="Wait"[^>]*bounds="[^"]*"' | grep -oE '[0-9]+' | tail -4); [ -n "$4" ] && $A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )) && echo "   (tapped Wait on a system dialog)" >&2; }
swipe() { calm; $A shell input swipe 540 $1 540 $2 400; sleep 2; }
if lsof -nP -iTCP:8090 -sTCP:LISTEN >/dev/null; then echo "port 8090 is already in use: is another run going?"; exit 1; fi
$A reverse tcp:8090 tcp:8090 >/dev/null
for V in ${VS:-small big big-resize}; do
  python3 "$H/server/serve.py" > "$H/runs/server-$V.log" 2>&1 & SERVER=$!
  sed "s/__VARIANT__/$V/" "$H/native/ListImages.tsx.template" > "$H/native/ListImages.tsx"
  perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../lists/images-in-lists/native/ListImages.tsx >/dev/null
  sleep 5
  for i in 1 2 3 4 5 6 7; do swipe 2000 600; done
  sh "$D/shot.sh" "$H/runs/scrolled-$V.png"
  for i in 1 2 3 4 5 6 7; do swipe 600 2000; done
  sleep 3
  pss=$($A shell dumpsys meminfo host.exp.exponent | grep -m1 -E "TOTAL PSS:|^ *TOTAL " | grep -oE "[0-9]+" | head -1)
  kill $SERVER
  echo "$V: app memory (PSS) $((pss / 1024)) MB, image requests $(grep -c 'GET /' "$H/runs/server-$V.log"), $(grep -o "$V: [0-9]* images loaded" "$D/metro.log" | tail -1)"
done
