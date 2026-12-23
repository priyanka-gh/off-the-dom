# Shared by location.sh and camera.sh. Every adb call has a time limit.
D="$H/../../_device"; P=host.exp.exponent; PERM=android.permission
a() { perl -e 'alarm 20; exec @ARGV' "$HOME/Library/Android/sdk/platform-tools/adb" "$@"; }
logs() { a logcat -d -s ReactNativeJS:V | grep -oE "\[$TAG\].*"; }
waitlog() { for i in $(seq 1 "$2"); do logs | grep -q "$1" && return 0; sleep 1; done; echo "   (no \"$1\" within $2 s)"; return 1; }
ui() { a exec-out uiautomator dump /dev/tty 2>/dev/null; }
screen() { echo "   screen: $(ui | grep -oE 'text="[^"]+"' | sed 's/text=//' | tr '\n' ' ' | cut -c1-400)"; }
tapon() { # $1 = text on the button
  for i in 1 2 3; do set -- "$1" $(ui | grep -oE "text=\"$1\"[^>]*bounds=\"[^\"]*\"" | grep -oE '[0-9]+' | tail -4); [ -n "$5" ] && break; sleep 1; done
  [ -z "$5" ] && { echo "   (no \"$1\" on screen)"; return 1; }
  echo "   script: tap \"$1\""; a shell input tap $(( ($2 + $4) / 2 )) $(( ($3 + $5) / 2 )); }
ungrant() { a shell am force-stop $P; for p in "$@"; do a shell pm revoke $P $PERM.$p; a shell pm clear-permission-flags $P $PERM.$p user-set user-fixed; done; }
start() { a logcat -c; perl -e 'alarm 60; exec @ARGV' sh "$D/run.sh" "../device/camera-and-location/native/$1" >/dev/null || { echo "   (app did not load)"; screen; exit 1; }; }
