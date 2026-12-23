#!/bin/sh
# After the empty screen: leave the app with the home button, open it again from
# its icon, and count the texts on screen. Then close it properly and try again.
HERE="$(cd "$(dirname "$0")" && pwd)"; . "$HERE/../env.sh"; . "$HERE/../lib.sh"
texts() { echo "$1: $(ui | grep "package=\"$ID\"" | grep -cE 'text="[^"]+"') texts on screen, process $(pid)"; }
open() { a shell am start -W -a android.intent.action.MAIN -c android.intent.category.LAUNCHER -n $ID/.MainActivity >/dev/null; sleep 4; }
launch >/dev/null; sleep 12; texts "open"; tapon "JavaScript error" >/dev/null; sleep 4; texts "after the error"
a shell input keyevent 3; sleep 2; open; texts "home, then the icon"
a shell am force-stop $ID; open; texts "closed, then the icon"
