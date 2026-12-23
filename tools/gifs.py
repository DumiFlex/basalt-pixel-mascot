"""Draws every animation of a mascot as a GIF with a transparent background.

    python tools/gifs.py cobble            all of them
    python tools/gifs.py cobble hello wave only these
"""
import json, pathlib, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

HERE = pathlib.Path(__file__).parent
NAME, ONLY = sys.argv[1], sys.argv[2:]
OUT = HERE.parent / 'mascots' / NAME / 'gifs'
SCALE, CLEAR = 4, 255
frames = lambda what: json.loads(subprocess.check_output(['node', HERE / 'frames.js', NAME, what]))


def rgb(c):
    if len(c) == 9:                               # the shadow, see-through elsewhere
        return (28, 24, 32)
    h = c[1:] if len(c) == 7 else ''.join(x * 2 for x in c[1:])
    return tuple(bytes.fromhex(h))


def make(name):
    d = frames(name)
    w, h, fps = d['W'], d['H'], d['fps']
    colours = sorted({rgb(c) for f in d['frames'] for c in f if c})
    if len(colours) > CLEAR:                      # too many for one GIF: settle for the nearest 255
        strip = Image.new('RGB', (len(colours), 1))
        strip.putdata(colours)
        few = strip.quantize(CLEAR, dither=0)
        palette, index = few.getpalette()[:CLEAR * 3], dict(zip(colours, few.tobytes()))
    else:
        palette, index = [v for c in colours for v in c], {c: i for i, c in enumerate(colours)}
    palette = (palette + [0] * 768)[:768]
    images = []
    for f in d['frames']:
        im = Image.new('P', (w, h), CLEAR)
        im.putdata([index[rgb(c)] if c else CLEAR for c in f])
        im.putpalette(palette)
        images.append(im.resize((w * SCALE, h * SCALE), 0))
    times = [(round((i + 1) * 100 / fps) - round(i * 100 / fps)) * 10 for i in range(len(images))]
    images[0].save(OUT / f'{name}.gif', save_all=True, append_images=images[1:], duration=times, loop=0, disposal=2, transparency=CLEAR, optimize=False)


OUT.mkdir(exist_ok=True)
names = json.loads(subprocess.check_output(['node', HERE / 'frames.js', NAME, 'list']))
for old in OUT.glob('*.gif'):
    if old.stem not in names:
        old.unlink()
with ThreadPoolExecutor(4) as pool:
    list(pool.map(make, ONLY or names))
