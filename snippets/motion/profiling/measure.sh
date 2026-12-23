#!/bin/sh
# For each variant: start it, reset the counters (app and Android's gfxinfo),
# scroll six screens down and back, then print the app's report and Android's
# frame statistics.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; M="$D/metro.log"
A="$HOME/Library/Android/sdk/platform-tools/adb"; P=host.exp.exponent
# uiautomator cannot dump this screen (it never goes idle: the clock ticks twice
# a second), so the buttons are tapped by position. reset is at about (34, 67) dp
# and report at about (98, 67) dp; the app logs each tap, which confirms it.
tap() { case $1 in reset) $A shell input tap 89 176;; report) $A shell input tap 257 176;; esac; sleep 1.5; }
for V in ${VS:-slow fixed}; do
  sed "s/__VARIANT__/$V/" "$H/native/Slow.tsx.template" > "$H/native/Slow.tsx"
  perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../motion/profiling/native/Slow.tsx >/dev/null
  sleep 6; tap reset; grep -q "$V: reset" "$M" || echo "   reset tap not confirmed"; $A shell dumpsys gfxinfo $P reset >/dev/null
  for i in 1 2 3 4 5 6; do $A shell input swipe 540 2000 540 500 300; sleep 1; done
  for i in 1 2 3 4 5 6; do $A shell input swipe 540 500 540 2000 300; sleep 1; done
  sleep 2; tap report; sleep 2
  echo "== $V"
  grep -oE "$V: (supported entry types|over ).*" "$M" | tail -2
  $A shell dumpsys gfxinfo $P | grep -m6 -E "Total frames rendered|Janky frames:|50th percentile:|90th percentile:|99th percentile:" | sed 's/^ */   gfxinfo: /'
done
