#!/bin/sh
# Drives native/StacksTabs.tsx and prints, after each step, the app's new log lines.
H="$(cd "$(dirname "$0")" && pwd)"; D="$H/../../_device"; M="$D/metro.log"
A="$HOME/Library/Android/sdk/platform-tools/adb"
ui() { $A exec-out uiautomator dump /dev/tty 2>/dev/null; }
seen=0
new() { n=$(wc -l < "$M"); sed -n "$((seen + 1)),${n}p" "$M" | grep -E "^ (LOG|WARN|ERROR)" | sed 's/^ LOG  /      /'; seen=$n; }
tap() { set -- $(ui | grep -oE "content-desc=\"$1[^\"]*\"[^>]*bounds=\"[^\"]*\"" | head -1 | grep -oE '[0-9]+' | tail -4)
  [ -n "$4" ] || { echo "   could not find it"; return 1; }; $A shell input tap $(( ($1 + $3) / 2 )) $(( ($2 + $4) / 2 )); sleep 2.5; }
step() { echo "## $1"; tap "$1"; new; }
perl -e 'alarm 200; exec @ARGV' sh "$D/run.sh" ../navigation/stacks-and-tabs/native/StacksTabs.tsx >/dev/null
sleep 4; seen=$(grep -n "Bundled" "$M" | tail -1 | cut -d: -f1); echo "## start"; new
step "navigate to post 1"
step "navigate to post 2 from post"
step "push post 3 from post"
step "tab-profile"
step "profile add one"; step "profile add one"
step "tab-feed"
echo "   on screen: $(ui | grep -oE 'text="Post [0-9]+"' | head -1)"
step "tab-profile"
echo "   on screen: $(ui | grep -oE 'content-desc="profile-count-[0-9]+"')"
step "tab-feed"
step "tab-feed"
echo "   (second tap on the Feed tab while it is shown)"
step "push post 1"
step "push post 3 from post"
step "push post 3 from post"
step "pop to top"
echo "   --- navigate to a route lower in the stack"
step "push post 1"
step "push post 3 from post"
step "navigate to post 1 from post"
step "pop to top"
step "push post 1"
step "push post 3 from post"
step "popTo post 1 from post"
