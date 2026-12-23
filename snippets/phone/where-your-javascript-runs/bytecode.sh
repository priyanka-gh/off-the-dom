#!/bin/sh
# Compiles a small file with the Hermes compiler that ships with React Native
# 0.88.2, the way a release build does, and shows what comes out.
cd "$(dirname "$0")"; HC=../../_device/node_modules/hermes-compiler/hermesc/osx-bin/hermesc; T=$(mktemp -d)
printf 'function total(prices) {\n  return prices.reduce((a, b) => a + b, 0);\n}\nprint(total([3, 4]));\n' > "$T/total.js"
echo "== total.js"; cat "$T/total.js"
$HC -emit-binary -O -out "$T/total.hbc" "$T/total.js"
echo "== first bytes of total.hbc"; xxd -l 16 "$T/total.hbc"; file -b "$T/total.hbc"
echo "== part of the bytecode"; $HC -dump-bytecode -O "$T/total.js" | grep -A12 "^Function<total>"
printf 'const x = ;\n' > "$T/bad.js"; echo "== a syntax error is found while compiling"; $HC -emit-binary -out "$T/bad.hbc" "$T/bad.js" 2>&1 | sed "s#$T/##"
rm -r "$T"
