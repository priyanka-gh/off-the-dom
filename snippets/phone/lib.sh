# Shared by the phone chapters' scripts. Set H (the script's folder) and TAG first.
D="$H/../../_device"; P=host.exp.exponent
a() { perl -e 'alarm 20; exec @ARGV' "$HOME/Library/Android/sdk/platform-tools/adb" "$@"; }
logs() { a logcat -d -s ReactNativeJS:V | grep -oE "\[$TAG\].*"; }
waitlog() { for i in $(seq 1 "$2"); do logs | grep -q "$1" && return 0; sleep 1; done; echo "   (no \"$1\" within $2 s)"; return 1; }
start() { a logcat -c; perl -e 'alarm 70; exec @ARGV' sh "$D/run.sh" "../phone/$1" >/dev/null || { echo "   (app did not load)"; exit 1; }; }
