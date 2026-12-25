#!/bin/sh
# Eenmalig: npm i three@0.170.0 esbuild@0.24.0 @fontsource/italiana @fontsource/forum @fontsource/nunito
set -e
npx esbuild game.js --bundle --minify --format=esm --outfile=out.js
python3 build.py
