#!/bin/sh
# Runs ReRender with each variant on the emulator and prints its result line.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"
for V in plain memo inline; do
  sed "s/__VARIANT__/$V/" "$H/native/ReRender.tsx.template" > "$H/native/ReRender.tsx"
  perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../lists/re-renders-cost-more/native/ReRender.tsx >/dev/null
  for i in $(seq 1 40); do grep -q "^ LOG  $V: 20 updates" "$D/metro.log" && break; sleep 2; done
  grep -o "$V: 20 updates.*" "$D/metro.log" | head -1
done
