#!/bin/sh
# Saves a screenshot of the emulator:  sh shot.sh <file.png>
"$HOME/Library/Android/sdk/platform-tools/adb" exec-out screencap -p > "$1"
