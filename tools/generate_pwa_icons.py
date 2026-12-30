#!/usr/bin/env python3
"""Generate CTPBOK PWA icons from the site brand identity.

Brand source: assets/css/style.css -- accent teal #0A5E63, warm-paper
#F3F1EA, light teal #57C7CC, secondary violet #5B4E8C, and the skewed
bracket mark used by .brand::before in the top navigation. The icon
pairs that bracket with a small dependency network (three linked nodes),
the CTPBOK's elementary analytical unit.

Run: python3 tools/generate_pwa_icons.py
Outputs PNG icons into assets/icons/. Deterministic; no external assets.
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "icons"

TEAL = (10, 94, 99)        # --accent
TEAL_DARK = (7, 72, 77)    # --accent-strong
TEAL_LIGHT = (87, 199, 204)  # dark-theme --accent
PAPER = (243, 241, 234)    # --canvas (warm paper)
VIOLET = (169, 155, 224)   # dark-theme --secondary, visible on teal

SS = 4  # supersampling factor


def lerp(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


def draw_icon(size, maskable=False, rounded=False):
    """Draw the icon at `size` px. Maskable icons are full-bleed with the
    artwork inside the central 80% safe zone; rounded icons get
    transparent corners for use as a conventional app icon."""
    s = size * SS
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # Background: restrained diagonal teal gradient.
    for y in range(s):
        d.line([(0, y), (s, y)], fill=lerp(TEAL, TEAL_DARK, y / s) + (255,))
    if rounded:
        mask = Image.new("L", (s, s), 0)
        ImageDraw.Draw(mask).rounded_rectangle(
            [0, 0, s - 1, s - 1], radius=int(s * 0.185), fill=255)
        img.putalpha(mask)
        d = ImageDraw.Draw(img)

    # Artwork box: maskable keeps everything in the safe zone.
    pad = s * (0.20 if maskable else 0.155)
    box = s - 2 * pad

    # Skewed bracket (the .brand mark), paper colored, left of center.
    # Points of a "[" stroke with a -12 degree shear, drawn as a polygon.
    bx, by = pad + box * 0.02, pad + box * 0.06
    bw, bh = box * 0.34, box * 0.88
    t = box * 0.115           # stroke thickness
    shear = bh * 0.10         # top shifted right, as in the CSS mark
    pts = [
        (bx + shear + bw, by), (bx + shear, by), (bx, by + bh),
        (bx + bw, by + bh), (bx + bw, by + bh - t), (bx + t, by + bh - t),
        (bx + shear + t, by + t), (bx + shear + bw, by + t),
    ]
    d.polygon(pts, fill=PAPER + (255,))

    # Dependency network: three nodes, linked, right of the bracket.
    nodes = [
        (pad + box * 0.66, pad + box * 0.24, box * 0.085, TEAL_LIGHT),
        (pad + box * 0.88, pad + box * 0.52, box * 0.065, PAPER),
        (pad + box * 0.64, pad + box * 0.78, box * 0.075, VIOLET),
    ]
    link_w = max(2, int(box * 0.028))
    for i in range(len(nodes)):
        for j in range(i + 1, len(nodes)):
            d.line([(nodes[i][0], nodes[i][1]), (nodes[j][0], nodes[j][1])],
                   fill=TEAL_LIGHT + (190,), width=link_w)
    for x, y, r, color in nodes:
        d.ellipse([x - r, y - r, x + r, y + r], fill=color + (255,))
        ring = r * 1.45
        d.ellipse([x - ring, y - ring, x + ring, y + ring],
                  outline=color + (110,), width=max(2, int(box * 0.016)))

    return img.resize((size, size), Image.LANCZOS)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    jobs = []
    for size in (48, 72, 96, 128, 144, 152, 192, 256, 384, 512):
        jobs.append((f"icon-{size}.png", draw_icon(size, rounded=True)))
    for size in (192, 512):
        jobs.append((f"icon-maskable-{size}.png", draw_icon(size, maskable=True)))
    jobs.append(("apple-touch-icon.png", draw_icon(180)))  # iOS applies its own mask
    jobs.append(("favicon-32.png", draw_icon(32, rounded=True)))
    jobs.append(("favicon-16.png", draw_icon(16, rounded=True)))
    for name, img in jobs:
        img.save(OUT / name, optimize=True)
        print(f"{name}: {img.size[0]}x{img.size[1]}")
    # Multi-resolution .ico for legacy browsers.
    draw_icon(48, rounded=True).save(
        OUT / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    print("favicon.ico: 16/32/48")


if __name__ == "__main__":
    main()
