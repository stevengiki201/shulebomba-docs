#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RAW="$ROOT/assets/screenshots/raw"
PUBLIC="$ROOT/public/screenshots"
OPTIMIZED="$ROOT/assets/screenshots/optimized"

mkdir -p "$PUBLIC" "$OPTIMIZED"

shopt -s nullglob
files=("$RAW"/*.png)
shopt -u nullglob

if [ ${#files[@]} -eq 0 ]; then
  echo "No raw PNG screenshots found in $RAW"
  exit 1
fi

for input in "${files[@]}"; do
  name="$(basename "$input" .png)"
  ffmpeg -loglevel error -y -i "$input" -vf "scale=900:-1" -c:v libwebp -quality 82 "$PUBLIC/$name.webp"
  cp "$PUBLIC/$name.webp" "$OPTIMIZED/$name.webp"
  echo "optimized $name.webp"
done

echo "Optimized ${#files[@]} screenshots."
