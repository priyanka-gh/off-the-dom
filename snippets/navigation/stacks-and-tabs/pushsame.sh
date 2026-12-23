#!/bin/sh
# With getId: push a Post whose id is already on top.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; M="$D/metro.log"
A="$HOME/Library/Android/sdk/platform-tools/adb"
ui() { $A exec-out uiautomator dump /dev/tty 2>/dev/null; }
seen=0
new() { n=$(wc -l < "$M"); sed -n "$((seen + 1)),${n}p" "$M" | grep -E "^ (LOG|WARN|ERROR)" | sed 's/^ LOG  /      /'; seen=$n; }
tap() { set -- $(ui | grep -oE "content-desc=\"$1[^\"]*\"[^>]*bounds=\"[^\"]*\"" | head -1 | grep -oE '[0-9]+' | tail -4)
  [ -n "$4" ] || { echo "   could not find it"; return 1; }; $A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); sleep 3; }
shown() { echo "   on screen: $(ui | grep -oE 'text="(Post [0-9]+|List)"' | tr '\n' ' ')$(ui | grep -q 'push post 1"' && echo '[List buttons]')"; }
step() { echo "## $1"; tap "$1"; new; shown; }
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../navigation/stacks-and-tabs/native/StacksTabsGetId.tsx >/dev/null
sleep 4; seen=$(grep -n "Bundled" "$M" | tail -1 | cut -d: -f1); new
step "push post 1"; step "push post 3 from post"; step "push post 3 from post"
step "Navigate up"
