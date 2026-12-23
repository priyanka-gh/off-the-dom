#!/bin/sh
# Drives native/Screens.tsx: count to 3, open Details, wait, go back with the
# header's back button, read the count, then open Details with a function param.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"
A="$HOME/Library/Android/sdk/platform-tools/adb"
ui() { $A exec-out uiautomator dump /dev/tty 2>/dev/null; }
tap() { set -- $(ui | grep -oE "content-desc=\"$1\"[^>]*bounds=\"[^\"]*\"" | head -1 | grep -oE '[0-9]+' | tail -4)
  [ -n "$4" ] || { echo "   could not find $1"; return 1; }; $A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); sleep 1.5; }
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../navigation/screens-not-urls/native/Screens.tsx >/dev/null
sleep 4
tap "add one"; tap "add one"; tap "add one"
echo "## before: $(ui | grep -oE 'content-desc="count-[0-9]+"')"
tap "open 42"; sleep 5
echo "## on Details, back button: $(ui | grep -oE 'content-desc="(Navigate up|Go back|[^"]*[Bb]ack[^"]*)"' | head -1)"
B=$(ui | grep -oE 'content-desc="(Navigate up|Go back|[^"]*[Bb]ack[^"]*)"' | head -1 | sed 's/content-desc="//; s/"$//')
tap "$B"; sleep 1
echo "## after back: $(ui | grep -oE 'content-desc="count-[0-9]+"')"
tap "open with a function"; sleep 3
sed -n '/Logs for/,$p' "$D/metro.log" | grep -vE "Bundl|Logs for" | cut -c1-220
