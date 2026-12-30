#!/usr/bin/env python3
"""Decode version-controlled base64 images and the registry archive for the site build."""
from pathlib import Path
import base64
root = Path(__file__).resolve().parent.parent
for path in sorted((root/'images').rglob('*.png.b64')):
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
