#!/bin/sh
# Runs native/Camera.tsx with the camera permission not yet given, answers the
# dialog, and saves screenshots of the dialog and of the preview with the photo.
H="$(cd "$(dirname "$0")" && pwd)"; TAG=cam; . "$H/lib.sh"
ungrant CAMERA
start Camera.tsx
waitlog "without permission for" 15; sleep 1; screen; sh "$D/shot.sh" "$H/runs/camera-dialog.png"
tapon "While using the app"
waitlog "done" 40; sleep 2; sh "$D/shot.sh" "$H/runs/camera.png"
echo "== app log"; logs
