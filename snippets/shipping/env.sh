# Tools for the shipping chapters. The JDK and Gradle's cache live in
# snippets/_tools (git-ignored): Temurin 17 from adoptium.net, unpacked to _tools/jdk.
ROOT="$(cd "$(dirname "$0")" && while [ ! -d snippets ]; do cd ..; done; pwd)"
export JAVA_HOME="$ROOT/snippets/_tools/jdk/Contents/Home" GRADLE_USER_HOME="$ROOT/snippets/_tools/gradle-home"
export ANDROID_HOME="$HOME/Library/Android/sdk" NODE_ENV=production
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/build-tools/37.0.0:$PATH"
APP="$ROOT/snippets/shipping/app"
a() { perl -e 'alarm 25; exec @ARGV' adb "$@"; }
# Gradle prints this machine's paths; keep them out of saved output.
clean() { sed -e "s#$ROOT/##g" -e "s#$HOME#~#g"; }
