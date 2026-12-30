#!/usr/bin/env python3
"""Decode version-controlled base64 images and the registry archive for the site build.

Binary assets are stored as base64 text in this repository (figures,
PWA icons, hero backgrounds) and decoded here, in CI, before the Jekyll
build; the .b64 files are removed so they never reach the published
site. Locally, run this script (or the generators in tools/) to
materialize the real files.
"""
from pathlib import Path
import base64
root = Path(__file__).resolve().parent.parent
patterns = [
    (root/'images', '*.png.b64'),
    (root/'assets'/'icons', '*.b64'),
    (root/'assets'/'images', '*.b64'),
]
for base, pattern in patterns:
    if not base.exists():
        continue
    for path in sorted(base.rglob(pattern)):
        original = path.with_suffix('')
        original.write_bytes(base64.b64decode(path.read_text()))
        path.unlink()
        print('decoded', original.relative_to(root))
archive = root/'assets/data/ctpbok-registry-draft.zip'
parts = sorted(archive.parent.glob(archive.name+'.b64.part*'))
if parts:
    archive.write_bytes(b''.join(base64.b64decode(p.read_text()) for p in parts))
    for p in parts: p.unlink()
    print('decoded', archive.relative_to(root))
