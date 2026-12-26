#!/usr/bin/env python3
"""Restore the CTPBOK Obsidian vault's binary files (66 figure PNGs and the
authoritative Reference Edition v1.4 DOCX) from their base64 copies.

The GitHub connector used to publish this repository accepts text files only,
so binaries are stored as ``<filename>.b64``. Run this once after cloning:

    python3 obsidian/restore-binaries.py

It decodes every ``*.b64`` file under ``obsidian/`` in place. The .b64 files
can be deleted afterwards. Then open the ``obsidian/`` folder as a vault in
Obsidian and start from ``00 Start Here.md``.
"""
import base64
from pathlib import Path

root = Path(__file__).parent
count = 0
for b64 in sorted(root.rglob("*.b64")):
    target = b64.with_suffix("")
    target.write_bytes(base64.b64decode(b64.read_text()))
    count += 1
    print("restored", target.relative_to(root))
# large binaries are split as <filename>.b64.part01, .part02, ...
parts = {}
for part in sorted(root.rglob("*.b64.part*")):
    base_name = part.name.split(".b64.part")[0]
    parts.setdefault(part.parent / base_name, []).append(part)
for target, chunks in sorted(parts.items()):
    data = "".join(c.read_text() for c in sorted(chunks))
    target.write_bytes(base64.b64decode(data))
    count += 1
    print("restored", target.relative_to(root), f"({len(chunks)} parts)")
print(f"{count} binary files restored.")
