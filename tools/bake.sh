#!/bin/sh
# Run at the project root. Requires Node, g++ with OpenMP, and Python with Pillow.
set -eu
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
node tools/escena.cjs "${1:-32}" > "$tmp/map"
g++ -O3 -ffast-math -march=native -std=c++17 -fopenmp tools/hornear.cpp -o "$tmp/bake"
OMP_NUM_THREADS=3 "$tmp/bake" "${2:-20}" < "$tmp/map" > "$tmp/rgb"
python3 - "$tmp/rgb" <<'PY'
import sys,json,os
suffix=os.environ.get("QX_MAPA") or ""
from PIL import Image
size = (4096,json.load(open('dist/luz'+suffix+'.json'))['h'])
with open(sys.argv[1],'rb') as f:
    im=Image.frombytes('RGB',size,f.read())
im.save('dist/luz'+suffix+'.webp',lossless=True,method=2)
PY
