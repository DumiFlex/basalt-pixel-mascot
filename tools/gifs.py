"""Draws every animation of a mascot as a GIF with a transparent background, cut to fit.

    python tools/gifs.py gus            all of them
    python tools/gifs.py gus hello wave only these

Each one is a square just big enough for everything that happens in it, so it also works as an emoji.
Only a few loose sparks or wind lines may run over the edge. Discord takes emojis up to 256 KB: a GIF
that is heavier gets a smaller copy in gifs/small/, and site/small.js tells the pages which ones have one.
"""
import io, json, pathlib, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image

HERE = pathlib.Path(__file__).parent
SCALE, LIMIT, CLEAR = 4, 256 * 1024, 255
SMALLER = [(3, 1), (2, 1), (1, 1), (1, 2)]       # scale, and every how many pictures: the first that is light enough
SPECK, KEEP = 5, .9                               # a loose bit up to this many pixels is a spark; how many of those must be in the picture
INKS = {9: (28, 24, 32)}                          # the shadow, see-through elsewhere


def frames(name, what):
    return json.loads(subprocess.check_output(['node', HERE / 'frames.js', name, what]))


def rgb(c):
    if len(c) == 9:
        return INKS[9]
    return tuple(bytes.fromhex(c[1:] if len(c) == 7 else ''.join(x * 2 for x in c[1:])))


def loose(mask):
    """The pixels of a frame that belong to a small loose bit or a thin line."""
    left, out = set(zip(*np.nonzero(mask))), []
    while left:
        bit, queue = [], [left.pop()]
        while queue:
            y, x = queue.pop()
            bit.append((y, x))
            for n in [(y + j, x + i) for j in (-1, 0, 1) for i in (-1, 0, 1)]:
                if n in left:
                    left.remove(n)
                    queue.append(n)
        if len(bit) <= SPECK or len({y for y, _ in bit}) == 1:
            out += bit
    return out


def square(masks):
    """The square cut (left, top, side) that holds everything drawn in these frames. It may stick out of the drawing."""
    ys, xs, sy, sx = [], [], [], []
    for m in masks:
        specks = loose(m)
        solid = m.copy()
        for y, x in specks:
            solid[y, x] = False
            sy.append(y)
            sx.append(x)
        a, b = np.nonzero(solid)
        if len(a):
            ys += [a.min(), a.max()]
            xs += [b.min(), b.max()]
    if sx:
        cut = (1 - KEEP) / 2
        ys += [int(np.quantile(sy, cut)), int(np.quantile(sy, 1 - cut))]
        xs += [int(np.quantile(sx, cut)), int(np.quantile(sx, 1 - cut))]
    x0, x1, y0, y1 = min(xs), max(xs) + 1, min(ys), max(ys) + 1
    side = max(x1 - x0, y1 - y0)
    return (x0 + x1 - side) // 2, (y0 + y1 - side) // 2, side


def encode(pics, times, palette, scale):
    ims = []
    for p in pics:
        im = Image.fromarray(p.repeat(scale, 0).repeat(scale, 1))
        im.putpalette(palette)
        ims.append(im)
    out = io.BytesIO()
    ims[0].save(out, 'GIF', save_all=True, append_images=ims[1:], duration=times, loop=0, disposal=2, transparency=CLEAR, optimize=False)
    return out.getvalue()


def merged(pics, fps, step):
    """Every step-th picture and how long it stays; one that doesn't change is one longer frame."""
    cut, times, last = [], [], 0
    for i in range(0, len(pics), step):
        end = round(min(i + step, len(pics)) * 100 / fps) * 10
        if cut and (cut[-1] == pics[i]).all():
            times[-1] += end - last
        else:
            cut.append(pics[i])
            times.append(end - last)
        last = end
    return cut, times


def make(name, anim, out):
    d = frames(name, anim)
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
    pics = [np.array([index[rgb(c)] if c else CLEAR for c in f], np.uint8).reshape(h, w) for f in d['frames']]
    x, y, side = square([p != CLEAR for p in pics])
    room = [np.pad(p, side, constant_values=CLEAR)[y + side:y + 2 * side, x + side:x + 2 * side] for p in pics]
    data = encode(*merged(room, fps, 1), palette, SCALE)
    (out / f'{anim}.gif').write_bytes(data)
    small = out / 'small' / f'{anim}.gif'
    small.unlink(missing_ok=True)
    if len(data) <= LIMIT:
        return anim, side, SCALE, len(data)
    for scale, step in SMALLER:
        data = encode(*merged(room, fps, step), palette, scale)
        if len(data) <= LIMIT:
            break
    else:
        raise ValueError(f'{name} {anim} is too heavy for an emoji')
    small.parent.mkdir(exist_ok=True)
    small.write_bytes(data)
    return anim, side, scale / step, len(data)


def listed():
    """Which animations of which mascot have a smaller copy, for the pages."""
    have = {p.name: sorted(g.stem for g in p.glob('gifs/small/*.gif')) for p in sorted((HERE.parent / 'mascots').iterdir()) if p.is_dir()}
    rows = ''.join(f"  {k}: '{' '.join(v)}'.split(' '),\n" for k, v in have.items() if v)
    (HERE.parent / 'site' / 'small.js').write_text(f'/* Made by tools/gifs.py: the GIFs that are too heavy for a Discord emoji and have a copy in gifs/small/. */\nexport const SMALL = {{\n{rows}}};\n')


if __name__ == '__main__':
    name, only = sys.argv[1], sys.argv[2:]
    out = HERE.parent / 'mascots' / name / 'gifs'
    out.mkdir(exist_ok=True)
    names = frames(name, 'list')
    for old in out.rglob('*.gif'):
        if old.stem not in names:
            old.unlink()
    with ThreadPoolExecutor(4) as pool:
        for anim, side, scale, size in pool.map(lambda a: make(name, a, out), only or names):
            print(f'{anim:16} {side:3} px x{scale} {size // 1024:4} KB')
    listed()
