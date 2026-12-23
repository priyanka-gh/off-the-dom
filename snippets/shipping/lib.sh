# Shared by the scripts that drive the installed app. Needs env.sh first.
ID=dev.offthedom.pothole
logs() { a logcat -d -v brief -s ReactNativeJS:V | grep -oE "\[app\].*"; }
launch() { a shell am force-stop $ID; a logcat -c; a shell am start -W -n $ID/.MainActivity | grep -E "TotalTime|Error"; sleep 3; }
ui() { a exec-out uiautomator dump /dev/tty 2>/dev/null | sed 's/></>\n</g'; }
tapon() { set -- "$1" $(ui | grep "text=\"$1\"" | head -1 | grep -oE 'bounds="[^"]*"' | grep -oE '[0-9]+'); [ -n "$5" ] || { echo "   (no \"$1\" on screen)"; return 1; }; echo "   script: tap \"$1\""; a shell input tap $(( ($2 + $4) / 2 )) $(( ($3 + $5) / 2 )); }
pid() { a shell pidof $ID; }
