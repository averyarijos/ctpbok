#!/usr/bin/env python3
"""Generate the blurred abstract homepage-hero background.

Self-hosted (no hotlinked stock/Imgur image) so it works offline in the
PWA, cannot rot, and carries no third-party license. Derived from the
site palette in assets/css/style.css: warm paper, deep teal, light teal,
and the secondary violet, with a faint dependency-network motif under a
heavy blur. Deterministic (fixed seed).

Run: python3 tools/generate_hero_background.py
"""
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUT_LIGHT = ROOT / "assets" / "images" / "hero-abstract-blur.jpg"
OUT_DARK = ROOT / "assets" / "images" / "hero-abstract-blur-dark.jpg"

W, H = 1600, 900
PAPER = (243, 241, 234)
TEAL = (10, 94, 99)
TEAL_LIGHT = (87, 199, 204)
VIOLET = (91, 78, 140)
SAND = (227, 219, 194)
# Dark theme tokens from style.css: canvas / surface / accent / secondary.
GRAPHITE = (11, 16, 19)
TEAL_DEEP = (22, 51, 58)
VIOLET_DARK = (39, 34, 64)


def build(out, base, blobs, node_color, node_alpha, link_alpha):
    rng = random.Random(20261230)
    img = Image.new("RGB", (W, H), base)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)

    # Large soft color fields (the abstract), kept to the edges so the
    # centered hero text sits on a quiet field.
    # blobs supplied by caller, one palette per theme
    for x, y, r, color, alpha in blobs:
        d.ellipse([x, y, x + r, y + r * 0.82], fill=color + (alpha,))

    # Faint dependency network, mostly peripheral.
    nodes = [(rng.uniform(0, W), rng.uniform(0, H)) for _ in range(46)]
    for i, (x1, y1) in enumerate(nodes):
        for x2, y2 in nodes[i + 1:]:
            dist = ((x1 - x2) ** 2 + (y1 - y2) ** 2) ** 0.5
            if dist < 300:
                d.line([(x1, y1), (x2, y2)], fill=node_color + (link_alpha,), width=2)
    for x, y in nodes:
        r = rng.uniform(3, 7)
        d.ellipse([x - r, y - r, x + r, y + r], fill=node_color + (node_alpha,))

    img = Image.alpha_composite(img.convert("RGBA"), layer).convert("RGB")
    img = img.filter(ImageFilter.GaussianBlur(46))
    # A second, lighter pass keeps edges buttery after compression.
    img = img.filter(ImageFilter.GaussianBlur(6))
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, quality=82, optimize=True, progressive=True)
    print(f"{out.relative_to(ROOT)}: {W}x{H}, {out.stat().st_size // 1024} KiB")


def main():
    # Light: warm-paper field, teal/violet/sand glows at the edges.
    build(OUT_LIGHT, PAPER, [
        (-260, -300, 760, TEAL, 120), (1080, -380, 820, TEAL_LIGHT, 105),
        (1240, 430, 760, VIOLET, 82), (-340, 520, 720, SAND, 130),
        (520, 640, 620, TEAL, 62), (430, -420, 560, VIOLET, 55),
    ], TEAL, 90, 46)
    # Dark: teal-graphite field, deeper teal and violet glows, light-teal
    # network — art-directed for the dark theme, not an inversion.
    build(OUT_DARK, GRAPHITE, [
        (-260, -300, 760, TEAL, 150), (1080, -380, 820, TEAL_DEEP, 190),
        (1240, 430, 760, VIOLET_DARK, 200), (-340, 520, 720, TEAL_DEEP, 170),
        (520, 640, 620, TEAL, 90), (430, -420, 560, VIOLET, 80),
    ], TEAL_LIGHT, 80, 40)


if __name__ == "__main__":
    main()
