#!/bin/sh
# Turns the release build's stack traces back into file names and lines, with
# the two maps the build wrote: R8's mapping.txt and the JavaScript source map.
HERE="$(cd "$(dirname "$0")" && pwd)"; . "$HERE/../env.sh"; cd "$HERE"; B="$APP/android/app/build"
echo "== the native crash, with mapping.txt"
grep -vE "^(FATAL|Process)" runs/native-crash.log.txt | "$ANDROID_HOME/cmdline-tools/latest/bin/retrace" "$B/outputs/mapping/release/mapping.txt" 2>&1 | clean | head -6
echo "== the JavaScript error, with index.android.bundle.map"
grep -E "^[A-Za-z_$]+[0-9$]*@1:" runs/javascript-error.log.txt | head -4 | while IFS= read -r l; do
  printf '%s  ->  ' "$l"; "$APP/node_modules/.bin/metro-symbolicate" "$B/generated/sourcemaps/react/release/index.android.bundle.map" 1 "${l##*:}" | clean; done
echo "== the two maps"; ls -l "$B/outputs/mapping/release/mapping.txt" "$B/generated/sourcemaps/react/release/index.android.bundle.map" | awk '{ printf "%d KB  ", $5/1024; n=split($NF,p,"/"); print p[n] }'
