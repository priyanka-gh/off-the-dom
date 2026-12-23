#!/bin/sh
# Changes one line of the app, exports only its JavaScript, serves it with
# server.mjs, and lets the installed release app find it. Then offers the same
# update for another runtime version. Puts App.tsx back at the end.
HERE="$(cd "$(dirname "$0")" && pwd)"; . "$HERE/../env.sh"; . "$HERE/../lib.sh"; cd "$HERE"; T=$(mktemp -d); cp "$APP/App.tsx" "$T/App.tsx"
trap 'cp "$T/App.tsx" "$APP/App.tsx"; kill $SRV 2>/dev/null; rm -r "$T"' EXIT
sed -i '' "s/const LABEL = 'Bundle A'/const LABEL = 'Bundle B'/" "$APP/App.tsx"
s=$(date +%s); (cd "$APP" && npx expo export --platform android --output-dir "$T/dist" >/dev/null 2>&1); echo "export took $(( $(date +%s) - s )) s"
a uninstall $ID >/dev/null 2>&1; a install "$APP/android/app/build/outputs/apk/release/app-release.apk" >/dev/null 2>&1
node server.mjs "$T/dist" 2.0.0 > "$T/s.log" & SRV=$!; sleep 2
echo "== 1. the server has an update for runtime 2.0.0"; launch >/dev/null; tapon "Get update"; sleep 4; logs; kill $SRV; cat "$T/s.log"
node server.mjs "$T/dist" 1.0.0 > "$T/s.log" & SRV=$!; sleep 2
echo "== 2. the server has an update for runtime 1.0.0"; a logcat -c; tapon "Get update"; sleep 6; logs; cat "$T/s.log"; a exec-out screencap -p > runs/before.png
echo "== 3. reload"; a logcat -c; tapon "Reload"; sleep 5; logs; a exec-out screencap -p > runs/after.png
kill $SRV; echo "== 4. stop the server, start the app again"; launch >/dev/null; logs | head -2
