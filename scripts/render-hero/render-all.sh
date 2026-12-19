#!/usr/bin/env bash
# Renders every hero variant at full resolution, then post-processes it. Outputs PNG masters to $OUT.
# Usage: scripts/render-hero/render-all.sh <work-dir> [spp]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="${1:?work dir}"; SPP="${2:-100}"
mkdir -p "$OUT"
gcc -O3 -march=native -fopenmp -o "$OUT/pt" "$HERE/pt.c" -lm
for v in desktop tablet mobile orbital; do
  SPP=$SPP python3 "$HERE/scene.py" "$v" "$OUT/$v.txt" 1
  read -r W H < <(head -1 "$OUT/$v.txt" | awk '{print $2, $3}')
  "$OUT/pt" "$OUT/$v.txt" "$OUT/$v.raw"
  python3 "$HERE/post.py" "$OUT/$v.raw" "$W" "$H" "$OUT/$v-master.png" "$v"
done
