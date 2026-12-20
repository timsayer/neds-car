#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
if [ "$#" -eq 0 ]; then set -- public/models/*.glb; fi
for file in "$@"; do
  name=$(basename "$file")
  ./node_modules/.bin/gltf-transform weld "$file" "$work/weld-$name"
  ratio=.55; error=.007
  if [ "$name" = rowan.glb ]; then ratio=.82; error=.002; fi
  ./node_modules/.bin/gltf-transform simplify "$work/weld-$name" "$work/simplify-$name" --ratio "$ratio" --error "$error"
  ./node_modules/.bin/gltf-transform meshopt "$work/simplify-$name" "$file" --level high
done
