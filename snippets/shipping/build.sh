#!/bin/sh
# Builds the shared app's release APK for the emulator's processor only:
#   sh build.sh [assembleRelease|bundleRelease|...]
. "$(dirname "$0")/env.sh"; cd "$APP/android"
START=$(date +%s); ./gradlew "${1:-assembleRelease}" -PreactNativeArchitectures="${ARCHS:-x86_64}" --console=plain $EXTRA 2>&1 | clean
echo "took $(( $(date +%s) - START )) s"
