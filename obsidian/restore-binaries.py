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
print(f"{count} binary files restored.")
