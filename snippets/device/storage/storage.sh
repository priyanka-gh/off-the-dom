#!/bin/sh
# Launches Storage twice with the same fresh run id. run.sh force-stops Expo Go
# first, so the second launch is a new process reading what the first stored.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; M="$D/metro.log"
RUN=r$(date +%s); sed "s/__RUN__/$RUN/" "$H/native/Storage.tsx.template" > "$H/native/Storage.tsx"
for L in 1 2; do
  echo "== launch $L (run id $RUN)"
  perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../device/storage/native/Storage.tsx >/dev/null
  sleep 10; grep -E "^ (LOG|WARN|ERROR)" "$M" | cut -c1-240
done
