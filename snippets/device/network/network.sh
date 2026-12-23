#!/bin/sh
# Starts server.mjs, runs native/Network.tsx, goes offline with airplane mode,
# taps "offline test", comes back online, and prints the app's [net] lines from
# logcat and the server's request log.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"
A="$HOME/Library/Android/sdk/platform-tools/adb"
lsof -nP -iTCP:8090 -sTCP:LISTEN >/dev/null && { echo "port 8090 is busy"; exit 1; }
node "$H/server.mjs" > "$H/runs/server.log" 2>&1 & SERVER=$!
$A logcat -c
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../device/network/native/Network.tsx >/dev/null
net() { $A logcat -d -s ReactNativeJS:V | grep -oE "\[net\].*"; }
waitfor() { for i in $(seq 1 40); do net | grep -q "$1" && return; sleep 2; done; echo "timed out waiting for $1"; }
waitfor "online tests done"
$A shell cmd connectivity airplane-mode enable; sleep 8
for i in 1 2 3 4 5; do set -- $($A exec-out uiautomator dump /dev/tty 2>/dev/null | grep -oE 'content-desc="offline test"[^>]*bounds="[^"]*"' | grep -oE '[0-9]+' | tail -4); [ -n "$4" ] && break; sleep 2; done
$A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 ))
waitfor "offline tests done"
$A shell cmd connectivity airplane-mode disable; sleep 15
net
echo "== server"; cat "$H/runs/server.log"
kill $SERVER
