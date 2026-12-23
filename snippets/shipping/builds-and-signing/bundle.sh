#!/bin/sh
# What is in the store bundle (.aab), built for four kinds of processor:
#   ARCHS=armeabi-v7a,arm64-v8a,x86,x86_64 sh ../build.sh bundleRelease
HERE="$(cd "$(dirname "$0")" && pwd)"; . "$HERE/../env.sh"; f="$APP/android/app/build/outputs/bundle/release/app-release.aab"
echo "app-release.aab: $(( $(stat -f %z "$f") / 1024 )) KB"
unzip -v "$f" | awk '$NF ~ /^base\/lib\// { split($NF,p,"/"); s[p[3]]+=$3 } $NF ~ /index.android.bundle$/ { b=$3 } END { for (k in s) printf "%7d KB  lib/%s\n", s[k]/1024, k; printf "%7d KB  your JavaScript\n", b/1024 }' | sort -rn
adb install "$f" 2>&1 | clean | head -2
