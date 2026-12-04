#!/usr/bin/env python3
"""Key the existing Grok green-screen image; no redraw, rig or action generation."""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / '人物/生成/grok_绿幕_Q版.png'
OUTPUT = ROOT / '人物/q版/grok.png'


def prepare():
    image = Image.open(SOURCE).convert('RGBA')
    pixels = []
    data = image.get_flattened_data() if hasattr(image, "get_flattened_data") else image.getdata()
    for r, g, b, original_alpha in data:
        excess = g - max(r, b)
        if g > 30 and excess > 12:
            coverage = max(0.0, 1.0 - (excess - 12) / 65)
            alpha = round(original_alpha * coverage)
            # Remove green spill only in keyed edge pixels; don't retouch gold/hair.
            pixels.append((r, min(g, max(r, b)), b, alpha) if alpha else (0, 0, 0, 0))
        else:
            pixels.append((r, g, b, original_alpha))
    image.putdata(pixels)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    image.save(OUTPUT, optimize=True)
    print(f'GROK_READY {OUTPUT.relative_to(ROOT)} {image.width}x{image.height} bbox={image.getbbox()}')


if __name__ == '__main__':
    prepare()
