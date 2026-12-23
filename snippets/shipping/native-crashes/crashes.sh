#!/bin/sh
# Three failures in the release app: an error in a press handler, an error while
# rendering, and a native error on the UI thread behind a try/catch.
HERE="$(cd "$(dirname "$0")" && pwd)"; . "$HERE/../env.sh"; . "$HERE/../lib.sh"; cd "$HERE"
crash() { a logcat -d -v brief -s AndroidRuntime:E ReactNativeJS:E | sed -E 's/^[A-Z]\/[A-Za-z]+ *\( *[0-9]+\): //' | grep -v "^---"; }
a install -r "$APP/android/app/build/outputs/apk/release/app-release.apk" >/dev/null 2>&1
for b in "JavaScript error" "Render error" "Native crash"; do
  f="runs/$(echo "$b" | tr ' A-Z' '-a-z')"
  echo "== $b"; launch >/dev/null; echo "   process before: $(pid)"; tapon "$b"; n=0; while [ -n "$(pid)" ] && [ $n -lt 12 ]; do sleep 1; n=$((n+1)); done
  [ -n "$(pid)" ] && echo "   process still there after $n s" || echo "   process gone after about $n s"
  a exec-out screencap -p > "$f.png"; crash > "$f.log.txt"; cut -c1-200 "$f.log.txt" | head -12
done
