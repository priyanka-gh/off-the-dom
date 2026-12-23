#!/bin/sh
# Works on a copy of the app: generates android/, edits it by hand, changes
# app.json, and generates it again, to see what is kept.
HERE="$(cd "$(dirname "$0")" && pwd)"; . "$HERE/../env.sh"; T=$(mktemp -d); trap 'rm -r "$T"' EXIT
export CI=1 EXPO_NO_TELEMETRY=1
mkdir "$T/app"; cd "$APP"; cp -R App.tsx app.json index.ts package.json tsconfig.json assets "$T/app/"; mkdir -p "$T/app/modules/phone-facts/android"; cp modules/phone-facts/*.* "$T/app/modules/phone-facts/"; cp -R modules/phone-facts/android/build.gradle modules/phone-facts/android/src "$T/app/modules/phone-facts/android/"
ln -s "$APP/node_modules" "$T/app/node_modules"; cd "$T/app"; git init -q .
pre() { perl -e 'alarm 100; exec @ARGV' npx expo prebuild --platform android --no-install "$@" > "$T/log" 2>&1 || { echo "prebuild failed"; clean < "$T/log" | tail -5; }; }
S=android/app/src/main; show() { grep -E 'app_name' $S/res/values/strings.xml | sed 's/^ *//'; echo "CAMERA permission: $(grep -c 'permission.CAMERA' $S/AndroidManifest.xml)   my comment: $(grep -c 'edited by hand' $S/java/dev/offthedom/pothole/MainApplication.kt)"; }
echo "== 1. files you wrote, native folders not counted"; find . -type f -not -path "./.git/*" -not -path "./modules/*" | sort | sed 's/^/  /'
s=$(date +%s); pre; echo "== 2. expo prebuild, $(( $(date +%s) - s )) s"; echo "files in android/: $(find android -type f | wc -l | tr -d ' ')"; show
echo '// edited by hand' >> $S/java/dev/offthedom/pothole/MainApplication.kt; echo "== 3. after a comment added by hand"; show
sed -i '' -e 's/"name": "Pothole"/"name": "Pothole Pro"/' -e 's/"versionCode": 1/"versionCode": 2, "permissions": ["android.permission.CAMERA"]/' app.json
pre; echo "== 4. app.json changed, expo prebuild"; show
pre --clean; echo "== 5. expo prebuild --clean"; show
