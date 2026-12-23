#!/bin/sh
# Compiles main.cpp against the Yoga source inside react-native (snippets/_verify).
set -e
cd "$(dirname "$0")"
YOGA=../../../_verify/node_modules/react-native/ReactCommon/yoga
clang++ -std=c++20 -O1 -I"$YOGA" main.cpp $(find "$YOGA/yoga" -name '*.cpp') -o rn-yoga
