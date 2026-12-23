#!/bin/sh
# Drives KeyboardTaps.tsx on the emulator and prints what Metro logged after
# each step. Run after: sh ../../_device/run.sh ../basics/text-input-and-keyboard/native/KeyboardTaps.tsx
A="$HOME/Library/Android/sdk/platform-tools/adb"
LOG="$(dirname "$0")/../../_device/metro.log"
DUMP=$($A exec-out uiautomator dump /dev/tty 2>/dev/null)
b() { echo "$DUMP" | grep -oE "content-desc=\"$1\"[^>]*bounds=\"[^\"]*\"" | grep -oE '[0-9]+' | tail -4 | tr '\n' ' '; }
tap() { set -- $(b $1); $A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); }
kb() { $A shell dumpsys input_method | grep -m1 -oE "mInputShown=[a-z]+"; }
step() {
  n=$(wc -l < "$LOG"); echo "## $1"; shift; "$@"; sleep 2.5
  out=$(tail -n +$((n + 1)) "$LOG" | grep "LOG" | sed 's/^ *LOG  //'); echo "${out:-(nothing logged)}"; echo "   [$(kb)]"; echo
}
step "1. tap input A" tap input-a
step "2. type 'hi there'" $A shell input text "hi%sthere"
step "3. press Enter" $A shell input keyevent 66
step "4. tap input B (ScrollView, default)" tap input-b
step "5. tap Save B, once" tap save-b
step "6. tap Save B again" tap save-b
step "7. tap input C (ScrollView, keyboardShouldPersistTaps=handled)" tap input-c
step "8. tap Save C, once" tap save-c
