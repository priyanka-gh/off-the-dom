#!/bin/sh
# Steps 1-3 of gestures.sh again, but submitting with the on-screen keyboard's
# action key (bottom right) instead of `adb shell input keyevent 66`.
A="$HOME/Library/Android/sdk/platform-tools/adb"
LOG="$(dirname "$0")/../../_device/metro.log"
set -- $($A exec-out uiautomator dump /dev/tty 2>/dev/null | grep -oE 'content-desc="input-a"[^>]*bounds="[^"]*"' | grep -oE '[0-9]+' | tail -4)
$A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); sleep 2.5
$A shell input text "hi%sthere"; sleep 2
$A exec-out screencap -p > "$(dirname "$0")/runs/typing-android.png"
n=$(wc -l < "$LOG")
echo "## 3b. tap the keyboard's action key (994, 2180)"
$A shell input tap 994 2180; sleep 2.5
tail -n +$((n + 1)) "$LOG" | grep LOG | sed 's/^ *LOG  //'
echo "   [$($A shell dumpsys input_method | grep -m1 -oE 'mInputShown=[a-z]+')]"
