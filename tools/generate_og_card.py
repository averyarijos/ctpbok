#!/usr/bin/env python3
"""Generate the CTPBOK social preview card (Open Graph / Twitter image).

Output: assets/images/og-card.png.b64 (1200x630 PNG, base64 text, matching
the repository convention decoded by tools/decode_images.py in CI). The
layout references it as /assets/images/og-card.png via og:image and
twitter:image in _layouts/default.html.

Design: deep-teal brand gradient (from assets/icons/icon.svg), warm-paper
wordmark, cyan/violet node-triangle motif. Composition is centered so the
wordmark survives square thumbnail crops (e.g. LinkedIn composer).

Fonts (SIL OFL, same families as the site): Space Grotesk, Inter, and
IBM Plex Mono. Point --font-dir at a directory containing
SpaceGrotesk[wght].ttf (or SpaceGrotesk.ttf), Inter[opsz,wght].ttf (or
Inter.ttf), and IBMPlexMono-Medium.ttf, e.g. from
https://github.com/google/fonts/tree/main/ofl
"""
import argparse
import base64
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

S = 2  # supersample factor
W, H = 1200 * S, 630 * S
PAPER = (243, 241, 234)
CYAN = (87, 199, 204)
VIOLET = (169, 155, 224)
TOP = (10, 94, 99)     # #0a5e63
BOTTOM = (5, 52, 57)   # deepened #07484d


def find_font(font_dir: Path, *names: str) -> str:
    for name in names:
        candidate = font_dir / name
        if candidate.exists():
            return str(candidate)
    raise SystemExit(f"missing font, looked for {names} in {font_dir}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--font-dir", default="/tmp/ogfonts")
    parser.add_argument(
        "--out",
        default=str(Path(__file__).resolve().parent.parent
                    / "assets" / "images" / "og-card.png.b64"),
    )
    args = parser.parse_args()
    font_dir = Path(args.font_dir)
    sg = find_font(font_dir, "SpaceGrotesk[wght].ttf", "SpaceGrotesk.ttf")
    inter = find_font(font_dir, "Inter[opsz,wght].ttf", "Inter.ttf")
    mono = find_font(font_dir, "IBMPlexMono-Medium.ttf")

    img = Image.new("RGB", (W, H), TOP)
    px = img.load()
    for y in range(H):
        t = y / H
        color = tuple(int(TOP[i] + (BOTTOM[i] - TOP[i]) * t) for i in range(3))
        for x in range(W):
            px[x, y] = color

    glow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(glow).ellipse(
        [W * 0.45, -H * 0.55, W * 1.25, H * 0.75], fill=70)
    glow = glow.filter(ImageFilter.GaussianBlur(180 * S))
    img = Image.composite(Image.new("RGB", (W, H), (23, 128, 133)), img, glow)
    d = ImageDraw.Draw(img, "RGBA")

    def font(path, size, weight=None):
        f = ImageFont.truetype(path, int(size * S))
        if weight:
            try:
                f.set_variation_by_axes([weight])
            except Exception:
                pass
        return f

    # Node-triangle motif from assets/icons/icon.svg, right side.
    nodes = [(952, 168, 46, CYAN), (1092, 330, 36, PAPER), (928, 472, 41, VIOLET)]
    for i in range(3):
        x1, y1, _, _ = nodes[i]
        x2, y2, _, _ = nodes[(i + 1) % 3]
        d.line([x1 * S, y1 * S, x2 * S, y2 * S], fill=CYAN + (120,), width=5 * S)
    for cx, cy, r, col in nodes:
        d.ellipse([(cx - r - 22) * S, (cy - r - 22) * S,
                   (cx + r + 22) * S, (cy + r + 22) * S],
                  outline=col + (110,), width=4 * S)
        d.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S],
                  fill=col + (255,))
    d.ellipse([(1010 - 300) * S, (320 - 300) * S,
               (1010 + 300) * S, (320 + 300) * S],
              outline=PAPER + (36,), width=2 * S)

    def center(y, text, f, fill):
        w = d.textlength(text, font=f) / S
        d.text(((600 - w / 2) * S, y * S), text, font=f, fill=fill)

    center(92, "A  M E T H O D O L O G I C A L   R E F E R E N C E",
           font(mono, 21), CYAN + (255,))
    center(142, "CTPBOK", font(sg, 160, 700), PAPER + (255,))
    center(348, "Critical Technical Pluralism", font(sg, 46, 500), PAPER + (255,))
    center(406, "Body of Knowledge", font(sg, 46, 500), PAPER + (255,))
    d.rectangle([(600 - 36) * S, 500 * S, (600 + 36) * S, 504 * S],
                fill=CYAN + (255,))
    center(522, "What are you trying to think through?",
           font(inter, 30, 400), PAPER + (215,))

    img = img.resize((1200, 630), Image.LANCZOS)
    out = Path(args.out)
    if out.suffix == ".b64":
        import io
        buf = io.BytesIO()
        img.save(buf, format="PNG", optimize=True)
        out.write_text(base64.encodebytes(buf.getvalue()).decode())
    else:
        img.save(out, optimize=True)
    print("wrote", out, img.size)


if __name__ == "__main__":
    main()
