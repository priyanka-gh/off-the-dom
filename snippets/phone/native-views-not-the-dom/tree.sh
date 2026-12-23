#!/bin/sh
# Runs native/Tree.tsx and prints Android's own hierarchy of the views on screen,
# from React Native's root view down.
H="$(cd "$(dirname "$0")" && pwd)"; TAG=tree; . "$H/../lib.sh"
start native-views-not-the-dom/native/Tree.tsx; waitlog ready 15; sleep 2
sh "$D/shot.sh" "$H/runs/card.png"; logs
a shell dumpsys activity top > "$H/runs/hierarchy.txt"
grep -n "" "$H/runs/hierarchy.txt" | grep -E "ReactSurfaceView|Reveal" | head -3
python3 -I "$H/hierarchy.py" "$H/runs/hierarchy.txt"
