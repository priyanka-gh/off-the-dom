#!/bin/sh
# Installs the shipping chapters' release app and starts it with no network and
# no development server. Build it first: sh snippets/shipping/build.sh
SH="$(cd "$(dirname "$0")/../../shipping" && pwd)"; OUT="$(cd "$(dirname "$0")" && pwd)/runs"; . "$SH/env.sh"; . "$SH/lib.sh"
trap 'a shell cmd connectivity airplane-mode disable' EXIT
a install -r "$APP/android/app/build/outputs/apk/release/app-release.apk" 2>&1 | grep -E "Success|Failure"
a shell cmd connectivity airplane-mode enable; sleep 2
echo "airplane mode: $(a shell cmd connectivity airplane-mode)"; launch
echo "process: $(a shell ps -A -o USER,PID,RSS,NAME | grep $ID)"
logs; a exec-out screencap -p > "$OUT/app.png"
