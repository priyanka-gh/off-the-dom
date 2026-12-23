#!/bin/sh
# Runs native/Differences.tsx on Android and opens its alert and its toast.
H="$(cd "$(dirname "$0")" && pwd)"; TAG=plat; . "$H/../../phone/lib.sh"
startp() { a logcat -c; perl -e 'alarm 90; exec @ARGV' sh "$D/run.sh" "../device/platform-differences/native/Differences.tsx" >/dev/null || { echo "   (app did not load)"; exit 1; }; }
ui() { a exec-out uiautomator dump /dev/tty 2>/dev/null | sed 's/></>\n</g'; }
tapon() { set -- "$1" $(ui | grep -i "text=\"$1\"" | grep -oE 'bounds="[^"]*"' | grep -oE '[0-9]+'); [ -n "$5" ] && a shell input tap $(( ($2 + $4) / 2 )) $(( ($3 + $5) / 2 )); echo "   script: tap $1"; }
startp; waitlog ready 15; sleep 2; sh "$D/shot.sh" "$H/runs/screen.png"
buttons() { echo "   buttons, left to right: $(ui | grep 'widget.Button' | grep -oE 'text="[^"]+"|bounds="\[[0-9]+' | paste - - | sed -E 's/text="([^"]+)".*\[([0-9]+)/\2 \1/' | sort -n | cut -d' ' -f2 | tr '\n' ' ')"; }
tapon "Show alert"; sleep 2; sh "$D/shot.sh" "$H/runs/alert.png"; buttons
a shell input tap 540 300; sleep 1; echo "   script: tap outside the alert"; buttons
tapon Cancel; sleep 1
tapon "Show four"; sleep 2; buttons; tapon Archive; sleep 1
tapon "Show toast"; sleep 1; sh "$D/shot.sh" "$H/runs/toast.png"
logs
