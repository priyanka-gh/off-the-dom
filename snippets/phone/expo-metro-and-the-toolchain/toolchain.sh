#!/bin/sh
# What Metro serves, and what it does when a file changes under a running app.
# Runs native/Refresh.tsx, then edits the copy in _device/App.tsx.
H="$(cd "$(dirname "$0")" && pwd)"; TAG=tool; . "$H/../lib.sh"; F="$D/App.tsx"
U='http://127.0.0.1:8081/index.ts.bundle?platform'
edit() { a logcat -c; sed "$1" "$F" > "$F.new" && cat "$F.new" > "$F"; rm "$F.new"; sleep 5; echo "== $2"; logs; }
export WATCH=1; start expo-metro-and-the-toolchain/native/Refresh.tsx; waitlog "App mounted" 15; echo "== first load"; logs
echo "== the bundle, asked for with curl"
for q in "android&dev=true" "android&dev=false&minify=true" "ios&dev=true"; do
  curl -s --max-time 40 "$U=$q" -o "$H/runs/b.js"; echo "platform=$q: $(( $(wc -c < "$H/runs/b.js") / 1024 )) KB, $(grep -c '^__d(' "$H/runs/b.js") modules, greeting from $(grep -oE "greeting\.(android|ios)\.ts'?\"?|'greeting\.ts'" "$H/runs/b.js" | head -1 | tr -d "'\"")"
done; rm -f "$H/runs/b.js"
for i in 1 2 3; do a shell input tap 540 420; sleep 1; done
edit "s/'orange'/'gold'/" "changed the colour, after three taps"
edit "s/const log/const extra = 1; const log/" "changed a line outside the component"
edit "s/<Text style/<Text stile=/" "saved a syntax error"; sh "$D/shot.sh" "$H/runs/syntax-error.png"; sleep 1
grep -A8 "SyntaxError" "$D/metro.log" | sed -E 's#/Users/[^ ]*/_device/##g' | head -9
edit "s/<Text stile=/<Text style/" "fixed it"
