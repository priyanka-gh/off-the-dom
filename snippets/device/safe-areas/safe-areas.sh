#!/bin/sh
# Runs native/SafeAreas.tsx on one phone shape, and puts the emulator back after:
#   sh safe-areas.sh gesture | buttons
# gesture: the gesture bar. buttons: the three navigation buttons. The emulator's
# Pixel 7 profile has a camera cutout in the status bar in both.
# Each layout is confirmed in the log before a screenshot or a tap.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; S="$1"
a() { perl -e 'alarm 15; exec @ARGV' "$HOME/Library/Android/sdk/platform-tools/adb" "$@"; }
NAV=com.android.internal.systemui.navbar
restore() { a shell cmd overlay enable-exclusive --category $NAV.gestural; }
trap restore EXIT
logs() { a logcat -d -s ReactNativeJS:V | grep -oE "\[safe\].*"; }
until_log() { for i in $(seq 1 12); do logs | grep -q "$1: header" && return; sleep 0.5; done; echo "   (never reached: $1)"; exit 1; }
next() { a shell input tap 540 1200; until_log "$1"; sleep 1; }
shot() { sh "$D/shot.sh" "$H/runs/$S-$1.png"; }
send() { # taps the middle of the button, at the place the app last logged
  y=$(logs | grep "button from" | tail -1 | sed -E 's/.*button from ([0-9.]+) to ([0-9.]+).*/\1 \2/' | awk '{printf "%d", ($1+$2)/2*2.625}')
  a shell log -p i -t ReactNativeJS "'[safe]            script: tap the middle of Send report'"; a shell input tap 540 "$y"; sleep 2; }
restore
[ "$S" = buttons ] && a shell cmd overlay enable-exclusive --category $NAV.threebutton
sleep 5; a logcat -c
perl -e 'alarm 60; exec @ARGV' sh "$D/run.sh" ../device/safe-areas/native/SafeAreas.tsx >/dev/null || { echo "app did not load"; exit 1; }
until_log "nothing"; shot nothing
next "SafeAreaView"; shot core
next "dark status bar text"; shot dark
next "light status bar text"; shot light; send
a shell input tap 540 1200; sleep 2; send; shot after-tap
logs
