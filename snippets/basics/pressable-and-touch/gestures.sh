#!/bin/sh
# Drives DevicePress.tsx on the emulator and prints what Metro logged after
# each gesture. Run after: sh ../../_device/run.sh ../basics/pressable-and-touch/native/DevicePress.tsx
A="$HOME/Library/Android/sdk/platform-tools/adb"
LOG="$(dirname "$0")/../../_device/metro.log"
DUMP=$($A exec-out uiautomator dump /dev/tty 2>/dev/null)
# bounds of an element by its accessibilityLabel -> "x1 y1 x2 y2"
b() { echo "$DUMP" | grep -oE "content-desc=\"$1\"[^>]*bounds=\"[^\"]*\"" | grep -oE '[0-9]+' | tail -4 | tr '\n' ' '; }
cx() { set -- $(b $1); echo $(( ($1 + $3) / 2 )); }
cy() { set -- $(b $1); echo $(( ($2 + $4) / 2 )); }
step() {
  n=$(wc -l < "$LOG"); echo "## $1"; shift; "$@"; sleep 1.5
  tail -n +$((n + 1)) "$LOG" | grep "LOG" | sed 's/^ *LOG  //'; [ -z "$(tail -n +$((n + 1)) "$LOG" | grep LOG)" ] && echo "(nothing logged)"; echo
}
echo "pixels per unit: 2.625"
echo "a-main: $(b a-main)| b-slop: $(b b-slop)| c-noslop: $(b c-noslop)| row-3: $(b row-3)"; echo
step "1. tap A" $A shell input tap $(cx a-main) $(cy a-main)
step "2. hold A for 1000 ms" $A shell input swipe $(cx a-main) $(cy a-main) $(cx a-main) $(cy a-main) 1000
step "3. press A, slide 500 px down, lift" $A shell input swipe $(cx a-main) $(cy a-main) $(cx a-main) $(( $(cy a-main) + 500 )) 800
set -- $(b b-slop); step "4. tap 16 units (42 px) right of B's edge (B has hitSlop 24)" $A shell input tap $(( $3 + 42 )) $(cy b-slop)
set -- $(b c-noslop); step "5. tap 16 units (42 px) right of C's edge (C has no hitSlop)" $A shell input tap $(( $3 + 42 )) $(cy c-noslop)
step "6. tap D (disabled)" $A shell input tap $(cx d-disabled) $(cy d-disabled)
step "7. swipe up 400 px starting on row 3" $A shell input swipe $(cx row-3) $(cy row-3) $(cx row-3) $(( $(cy row-3) - 400 )) 300
($A shell input swipe $(cx a-main) $(cy a-main) $(cx a-main) $(cy a-main) 2000 &); sleep 0.8; $A exec-out screencap -p > "$(dirname "$0")/runs/pressed-android.png"; sleep 2
echo "## 8. screenshot taken 0.8 s into a 2 s hold on A"
