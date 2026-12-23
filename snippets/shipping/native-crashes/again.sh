#!/bin/sh
# The same press handler error five times, each in a fresh start of the app.
# Prints whether the process died, how long that took, and who logged the end.
HERE="$(cd "$(dirname "$0")" && pwd)"; . "$HERE/../env.sh"; . "$HERE/../lib.sh"
for i in 1 2 3 4 5; do
  launch >/dev/null; tapon "JavaScript error" >/dev/null; n=0
  while [ -n "$(pid)" ] && [ $n -lt 14 ]; do sleep 1; n=$((n+1)); done
  [ -n "$(pid)" ] && r="alive after $n s" || r="gone after about $n s"
  echo "run $i: $r; $(a logcat -d -v brief -s ReactNativeJS:E | grep -c TypeError) error logged; $(a logcat -d -v brief -s AndroidRuntime:E | grep -o 'FATAL EXCEPTION.*')"
done
