#!/bin/sh
# Walks native/App.tsx through the same steps as web.mjs, on the emulator.
H="$(cd "$(dirname "$0")" && pwd)"; TAG=port; . "$H/../../phone/lib.sh"
S=../projects/port-a-web-app/native
run() { a logcat -c; perl -e 'alarm 90; exec @ARGV' sh "$D/run.sh" "$1" >/dev/null || { echo "app did not load"; exit 1; }; }
ui() { a exec-out uiautomator dump /dev/tty 2>/dev/null | sed 's/></>\n</g'; }
at() { ui | grep "$1" | head -1 | grep -oE 'bounds="[^"]*"' | grep -oE '[0-9]+' | tr '\n' ' '; }
tapon() { set -- $(at "$1"); a shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); sleep 1; }
list() { echo "$1: $(ui | awk '/RecyclerView|ScrollView/{p=1} p' | grep 'widget.TextView' | grep -oE 'text="[^"]+"' | cut -d'"' -f2 | paste -sd, - | sed 's/,/, /g')"; }
# Start empty: the app offers no way to clear itself, so remove only its own key.
sed "s#AsyncStorage.getItem('reports')#AsyncStorage.removeItem('reports').then(() => AsyncStorage.getItem('reports'))#" "$H/native/App.tsx" > "$H/native/Empty.tsx"
run "$S/Empty.tsx"; rm "$H/native/Empty.tsx"; waitlog loaded 15; list "start"
tapon 'text="Street"'; a shell input text "Mill%sRoad"; a shell input keyevent 66; sleep 1
tapon 'text="Street"'; a shell input text "High%sStreet"; sleep 1; tapon 'text="Add"'; list "added two"
a shell input keyevent 111; sleep 1; tapon 'text="Mill Road"'; list "tapped Mill Road"; sh "$D/shot.sh" "$H/runs/native.png"
tapon 'content-desc="Only open"'; list "only open"
run "$S/App.tsx"; waitlog loaded 15; list "after a restart"; logs
