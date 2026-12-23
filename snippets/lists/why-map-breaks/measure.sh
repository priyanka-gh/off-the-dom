#!/bin/sh
# For each N, renders MapRows with N rows on the emulator, waits for its log
# line, then reads the app's memory.  sh measure.sh   (emulator booted)
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"
A="$HOME/Library/Android/sdk/platform-tools/adb"
for N in ${NS:-0 100 1000 3000 10000}; do
  sed "s/__N__/$N/" "$H/native/MapRows.tsx.template" > "$H/native/MapRows.tsx"
  perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../lists/why-map-breaks/native/MapRows.tsx >/dev/null
  for i in $(seq 1 60); do grep -q "N=$N committed" "$D/metro.log" && break; sleep 2; done
  sleep 3
  line=$(grep -o "N=$N committed.*" "$D/metro.log" | head -1)
  pss=$($A shell dumpsys meminfo host.exp.exponent | grep -m1 -E "TOTAL PSS:|^ *TOTAL " | grep -oE "[0-9]+" | head -1)
  echo "${line:-N=$N no log after 120 s}, app memory (PSS) $((pss / 1024)) MB"
done
