#!/bin/sh
# Runs native/Defaults.tsx through the checks named there.
#   sh defaults.sh         at the normal font size
#   sh defaults.sh large   with the phone's font size set to 1.5 first (put back after)
H="$(cd "$(dirname "$0")" && pwd)"; TAG=def; . "$H/../lib.sh"
trap 'a shell settings put system font_scale 1.0' EXIT
ui() { a exec-out uiautomator dump /dev/tty 2>/dev/null | tr '>' '>\n' | sed 's/></>\n</g'; }
hold() { # long-press the text $1. The copy menu is a window uiautomator does not list: see the screenshots.
  set -- "$1" $(ui | grep "text=\"$1\"" | grep -oE 'bounds="[^"]*"' | grep -oE '[0-9]+')
  a shell input swipe $(( $2 + 60 )) $(( ($3 + $5) / 2 )) $(( $2 + 60 )) $(( ($3 + $5) / 2 )) 1200; sleep 2; }
if [ "$1" = large ]; then
  a shell settings put system font_scale 1.5; sleep 3
  start what-the-browser-did-for-you/native/Defaults.tsx; waitlog ready 15; sleep 1; logs; sh "$D/shot.sh" "$H/runs/font-large.png"; exit
fi
a shell settings put system font_scale 1.0
start what-the-browser-did-for-you/native/Defaults.tsx; waitlog ready 15; sleep 2
hold Plainparagraph; sh "$D/shot.sh" "$H/runs/held-plain.png"; hold Selectableparagraph; sh "$D/shot.sh" "$H/runs/held-selectable.png"
a shell input tap 540 1900; sleep 1  # an empty place, to end the selection
echo "== what accessibility tools are told"
ui | grep -E 'content-desc="Send|text="Send' | sed -E 's/.*(text="[^"]*").*(class="[^"]*").*(content-desc="[^"]*").*/\1 \2 \3/'
a shell input keyevent 3; sleep 10
a shell input keyevent 187; sleep 2; a shell input keyevent 187; sleep 4  # recent apps, twice: back to the last app
echo "== app log"; logs
