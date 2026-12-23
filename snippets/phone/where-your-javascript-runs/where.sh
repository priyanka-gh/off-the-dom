#!/bin/sh
# Runs native/Where.tsx in Expo Go and prints what it logged.
H="$(cd "$(dirname "$0")" && pwd)"; TAG=js; . "$H/../lib.sh"
start where-your-javascript-runs/native/Where.tsx; waitlog done 15; logs
