#!/bin/sh
# Runs one sample on the Android emulator in Expo Go.
#   sh run.sh ../basics/view-and-text/native/DeviceChecks.tsx
# Copies the sample over App.tsx, (re)starts Metro, waits for the bundle,
# and leaves Metro's log in metro.log. Stops only Metro, never the emulator.
set -e
cd "$(dirname "$0")"
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$ANDROID_HOME/platform-tools:$PATH"
# WATCH=1 leaves Metro watching files, for Fast Refresh.
[ -n "$WATCH" ] || export CI=1

pkill -f "expo start --android" 2>/dev/null || true
adb shell am force-stop host.exp.exponent || true
cp "$1" App.tsx
# A sample's images live in a sample-assets folder next to it.
rm -rf sample-assets
if [ -d "$(dirname "$1")/sample-assets" ]; then cp -R "$(dirname "$1")/sample-assets" sample-assets; fi
: > metro.log
nohup npx expo start --android --port 8081 > metro.log 2>&1 &
for i in $(seq 1 60); do
  grep -q "Bundled" metro.log && break
  sleep 3
done
grep "Bundled" metro.log
sleep 8
