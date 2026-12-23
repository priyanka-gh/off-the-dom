#!/bin/sh
# Signs the same APK with a key made for this test, and tries to install it over
# the one signed with the template's debug key. The key is thrown away.
. "$(dirname "$0")/../env.sh"; APK="$APP/android/app/build/outputs/apk/release/app-release.apk"; T=$(mktemp -d); ID=dev.offthedom.pothole
install() { a install "$@" 2>&1 | grep -E "Success|Failure|INSTALL" | clean | sed "s#$T/##g" | cut -c1-260; }
a uninstall $ID >/dev/null 2>&1
echo "== 1. install the build signed with the debug key"; install -r "$APK"
echo "== 2. make a key, and sign the same file with it"
keytool -genkeypair -keystore "$T/release.jks" -alias pothole -keyalg RSA -keysize 2048 -validity 10000 -storepass "test-only-$$" -dname "CN=Pothole Test" 2>/dev/null
apksigner sign --ks "$T/release.jks" --ks-pass "pass:test-only-$$" --out "$T/mine.apk" "$APK"; apksigner verify --print-certs "$T/mine.apk" | grep -E "DN|SHA-256" | head -2
echo "== 3. install it over the first"; install -r "$T/mine.apk"
echo "== 4. an APK with no signature"; cp "$APK" "$T/none.apk"; zip -qd "$T/none.apk" 'META-INF/*' 2>/dev/null; zipalign -f -p 4 "$T/none.apk" "$T/none-aligned.apk"; install -r "$T/none-aligned.apk"
rm -r "$T"
