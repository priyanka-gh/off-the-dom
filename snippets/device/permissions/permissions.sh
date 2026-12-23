#!/bin/sh
# Walks Expo Go's location permission through deny, deny, blocked, settings,
# grant and revoke from outside, then "Only this time". Prints the app's [perm]
# log lines and what the script saw on screen.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"
A="$HOME/Library/Android/sdk/platform-tools/adb"; P=host.exp.exponent
FINE=android.permission.ACCESS_FINE_LOCATION; COARSE=android.permission.ACCESS_COARSE_LOCATION
reset() { $A shell am force-stop $P; $A shell pm reset-permissions -p $P; for p in $FINE $COARSE; do $A shell pm revoke $P $p; $A shell pm clear-permission-flags $P $p user-set user-fixed; done; }
ui() { $A exec-out uiautomator dump /dev/tty 2>/dev/null; }
screen() { echo "   screen: $(ui | grep -oE 'text="[^"]+"' | sed 's/text=//' | tr '\n' ' ' | cut -c1-300)"; }
tapon() { # $1 = attribute (content-desc or text), $2 = value
  for i in 1 2 3 4 5; do set -- "$1" "$2" $(ui | grep -oE "$1=\"$2\"[^>]*bounds=\"[^\"]*\"" | grep -oE '[0-9]+' | tail -4); [ -n "$6" ] && break; sleep 2; done
  [ -z "$6" ] && { echo "   (no \"$2\" on screen)"; return 1; }
  echo "   script: tap \"$2\""; $A shell input tap $(( ($3 + $5) / 2 )) $(( ($4 + $6) / 2 )); sleep 3; }
pid() { $A shell pidof $P; }
reset; $A logcat -c
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../device/permissions/native/Permissions.tsx >/dev/null; sleep 3
tapon content-desc check
tapon content-desc request; sleep 1; screen; sh "$D/shot.sh" "$H/runs/dialog.png"; tapon text "Don’t allow" || tapon text "Don't allow"
tapon content-desc request; sleep 1; screen; tapon text "Don’t allow" || tapon text "Don't allow"
tapon content-desc request; sleep 1; screen
tapon content-desc settings; sleep 2; screen; sh "$D/shot.sh" "$H/runs/settings.png"
echo "   script: back"; $A shell input keyevent 4; sleep 4
echo "   script: pm grant while running, pid before $(pid)"; $A shell pm grant $P $FINE; $A shell pm grant $P $COARSE; sleep 3; echo "   pid after $(pid)"
tapon content-desc check
echo "   script: pm revoke while running, pid before $(pid)"; $A shell pm revoke $P $FINE; $A shell pm revoke $P $COARSE; sleep 3; echo "   pid after $(pid)"
sleep 2; screen
echo "== Only this time"
reset
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../device/permissions/native/Permissions.tsx >/dev/null; sleep 3
tapon content-desc request; sleep 1; tapon text "Only this time"
tapon content-desc check
echo "== app log"
$A logcat -d -s ReactNativeJS:V | grep -oE "\[perm\].*"
