#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
for file in public/models/*.glb; do
  name=$(basename "$file")
  ./node_modules/.bin/gltf-transform weld "$file" "$work/weld-$name"
  ./node_modules/.bin/gltf-transform simplify "$work/weld-$name" "$work/simplify-$name" --ratio .55 --error .007
  ./node_modules/.bin/gltf-transform meshopt "$work/simplify-$name" "$file" --level high
done
