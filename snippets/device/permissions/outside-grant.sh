#!/bin/sh
# Grants location with adb while Expo Go is stopped, then launches the app
# fresh and checks: does expo-location see a grant it did not ask for?
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"
A="$HOME/Library/Android/sdk/platform-tools/adb"; P=host.exp.exponent
$A shell am force-stop $P
for p in android.permission.ACCESS_FINE_LOCATION android.permission.ACCESS_COARSE_LOCATION; do $A shell pm revoke $P $p; $A shell pm clear-permission-flags $P $p user-set user-fixed; $A shell pm grant $P $p; done
$A shell dumpsys package $P | grep -E "ACCESS_FINE_LOCATION: granted" | sed 's/^ */   os: /'
$A logcat -c
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../device/permissions/native/Permissions.tsx >/dev/null; sleep 4
$A logcat -d -s ReactNativeJS:V | grep -oE "\[perm\].*"
