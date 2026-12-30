#!/usr/bin/env python3
"""Decode images/*.png.b64 back to images/*.png (figures are stored as
base64 text in this repository) and remove the .b64 files.
Run by GitHub Actions before the Jekyll build; run locally the same way:
    python3 tools/decode_images.py
"""
import base64, glob, os, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = sorted(glob.glob(os.path.join(root, "images", "*.png.b64")))
if not files:
    print("no images/*.png.b64 found (already decoded?)")
for f in files:
    out = f[:-4]
    with open(f) as fh:
        data = base64.b64decode(fh.read())
    with open(out, "wb") as fh:
        fh.write(data)
    os.remove(f)
    print("decoded", os.path.relpath(out, root), len(data), "bytes")
print(f"{len(files)} figures decoded")
