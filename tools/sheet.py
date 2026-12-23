"""Frames side by side, to look for jumps and clipping.

    python tools/sheet.py cobble hello:0:20 wave --step 2 --outfit santa --out sheet.png
"""
import argparse, json, pathlib, subprocess
import numpy as np
from PIL import Image, ImageDraw

ap = argparse.ArgumentParser()
ap.add_argument('mascot'); ap.add_argument('animations', nargs='+')
ap.add_argument('--step', default='1'); ap.add_argument('--outfit', default='plain')
ap.add_argument('--scale', type=int, default=2); ap.add_argument('--columns', type=int, default=12); ap.add_argument('--out', default='sheet.png')
a = ap.parse_args()

cells = []
for what in a.animations:
    d = json.loads(subprocess.check_output(['node', pathlib.Path(__file__).with_name('frames.js'), a.mascot, what, a.step, a.outfit]))
    cells += [(f"{what.split(':')[0]} {d['from'] + i * d['step']}", f) for i, f in enumerate(d['frames'])]
w, h = d['W'], d['H']
sheet = Image.new('RGB', (a.columns * w * a.scale, -(-len(cells) // a.columns) * h * a.scale))
pen = ImageDraw.Draw(sheet)
for i, (label, frame) in enumerate(cells):
    row, col = divmod(i, a.columns)
    back = (84, 96, 120) if (row + col) % 2 else (100, 112, 136)
    px = np.array([back if not c else (28, 24, 32) if len(c) == 9 else tuple(bytes.fromhex(c[1:] if len(c) > 4 else ''.join(x * 2 for x in c[1:]))) for c in frame], np.uint8).reshape(h, w, 3)
    at = (col * w * a.scale, row * h * a.scale)
    sheet.paste(Image.fromarray(px).resize((w * a.scale, h * a.scale), 0), at)
    pen.text((at[0] + 3, at[1] + 2), label, fill='#fff')
sheet.save(a.out)
