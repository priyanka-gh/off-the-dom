#!/bin/sh
# The same error, but pressed 15 s after launch, when expo-updates has stopped
# watching for a bad start (ErrorRecovery.kt waits 10 s). Two fresh starts.
HERE="$(cd "$(dirname "$0")" && pwd)"; . "$HERE/../env.sh"; . "$HERE/../lib.sh"
for i in 1 2; do
  launch >/dev/null; sleep 12; tapon "JavaScript error" >/dev/null; n=0
  while [ -n "$(pid)" ] && [ $n -lt 14 ]; do sleep 1; n=$((n+1)); done
  [ -n "$(pid)" ] && r="alive after $n s" || r="gone after about $n s"
  echo "run $i: $r; $(a logcat -d -v brief -s ReactNativeJS:E | grep -c TypeError) error logged; $(a logcat -d -v brief -s AndroidRuntime:E | grep -o 'FATAL EXCEPTION.*')"
  a exec-out screencap -p > "$HERE/runs/later.png"
done
[ -n "$(pid)" ] && { a logcat -c; tapon "Get update"; sleep 4; echo "tapping again: $(logs | tail -1)"; }
exit 0
