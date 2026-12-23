#!/bin/sh
# What is inside the release APK, and who signed it.
. "$(dirname "$0")/../env.sh"; APK="${1:-$APP/android/app/build/outputs/apk/release/app-release.apk}"
echo "size: $(( $(wc -c < "$APK") / 1024 )) KB, $(unzip -l "$APK" | tail -1 | awk '{print $2}') files"
echo "== the largest files"; unzip -l "$APK" | awk '$1 ~ /^[0-9]+$/ && NF>=4 {printf "%7d KB  %s\n", $1/1024, $4}' | sort -rn | head -14
echo "== the JavaScript"; unzip -p "$APK" assets/index.android.bundle | head -c 16 | xxd; unzip -p "$APK" assets/index.android.bundle | file -b -
echo "== what the system is told"; aapt2 dump badging "$APK" | grep -E "^package|sdkVersion|targetSdk|uses-permission|native-code|application-label:" | sed -E "s/ platformBuildVersion.*//"
echo "== signature"; apksigner verify --print-certs "$APK" | grep -E "DN|SHA-256" | head -4
