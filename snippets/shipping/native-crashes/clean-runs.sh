#!/bin/sh
# Installs the release app from nothing, so that it runs the JavaScript it came
# with and no downloaded update, then repeats again.sh, later.sh and return.sh.
HERE="$(cd "$(dirname "$0")" && pwd)"; . "$HERE/../env.sh"; . "$HERE/../lib.sh"
a uninstall $ID >/dev/null 2>&1; a install "$APP/android/app/build/outputs/apk/release/app-release.apk" >/dev/null 2>&1
launch >/dev/null; logs | grep embedded > "$HERE/runs/clean.out.txt"
echo "== back key on the first screen" >> "$HERE/runs/clean.out.txt"
top() { a shell dumpsys activity activities | grep -m1 -oE "topResumedActivity.*" | grep -oE "[a-zA-Z.]+/[a-zA-Z.]+"; }
{ echo "before: $(top), process $(pid)"; a shell input keyevent 4; sleep 3; echo "after:  $(top), process $(pid)"; } >> "$HERE/runs/clean.out.txt"
for s in again later return; do sh "$HERE/$s.sh" > "$HERE/runs/$s.out.txt" 2>&1; done
