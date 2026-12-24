"""Draws every animation of a mascot as a GIF with a transparent background, twice.

    python tools/gifs.py gus            all of them
    python tools/gifs.py gus hello wave only these

gifs/<animation>.gif has everything that happens in it and nothing around it. Only a few loose sparks or wind lines
may run over the edge.
gifs/emoji/<animation>.gif is for chats, which fit the longest side of a picture into a small square: a square that
stays close on the mascot and follows him, so he is as big as he can be. What is far from him is not in it. It is
never over the 256 KB Discord takes.
"""
import io, json, pathlib, subprocess, sys
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image

HERE = pathlib.Path(__file__).parent
SCALE, LIMIT, CLEAR = 4, 256 * 1024, 255
EMOJI = [(3, 1), (2, 1), (3, 2), (2, 2), (1, 1), (1, 2)]   # scale, and every how many pictures: the first that is light enough
CLOSE, MOST = 1.04, 1.12                          # how much room an emoji leaves around the mascot, and how much more when there is something to see
SPECK, KEEP = 5, .9                               # a loose bit up to this many pixels is a spark; how many of those must be in the picture
REST = ['idle', 'idle-calm']                       # the animation in which he just stands there
WHOLE = {'gus': ['mirror']}                       # means nothing without the thing next to him: the emoji has everything in it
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


def around(masks):
    """The cut (left, top, right, bottom) that holds everything drawn in these frames."""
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
    return min(xs), min(ys), max(xs) + 1, max(ys) + 1


def biggest(mask):
    """The largest bit of a mask that hangs together; a gap of one pixel, such as an ink line, doesn't split it."""
    left, best = set(zip(*(n.tolist() for n in np.nonzero(mask)))), []
    while left:
        bit, queue = [], [left.pop()]
        while queue:
            y, x = queue.pop()
            bit.append((y, x))
            near = [(y + j, x + i) for j in range(-2, 3) for i in range(-2, 3) if (y + j, x + i) in left]
            left.difference_update(near)
            queue += near
        if len(bit) > len(best):
            best = bit
    return np.array(best).reshape(-1, 2)


def firm(frame, w):
    """Everything that is drawn except the shadow."""
    return np.array([bool(c) and len(c) == 7 for c in frame]).reshape(-1, w)


class Body:
    """What a mascot looks like at rest, to find him again in any picture."""

    def __init__(self, name, rest):
        d = frames(name, rest)
        seen = Counter(c for f in d['frames'] for c in f if c and len(c) == 7)
        ink = min(seen, key=lambda c: sum(rgb(c)))
        self.skin = {c for c, n in seen.items() if c != ink and n > len(d['frames']) * 12}
        self.least, self.w, self.h = 1, d['W'], d['H']
        x0, y0, x1, y1 = self.box(d['frames'][0], d['W'])
        self.least = self.mask(d['frames'][0], d['W']).sum() * .3
        self.w, self.h = x1 - x0 + 2, y1 - y0 + 2                # his ink line goes around his colours
        self.side = round((self.w * self.h) ** .5 * CLOSE)       # a long one shows his face and loses the tip of his tail
        self.front = held(firm(d['frames'][0], d['W']), x0, y0, x1, y1, False, round(self.side * .3))   # a flipper, not a present
        self.shape = self.outline(d['frames'][0], d['W'], (x0, y0, x1, y1))

    def mask(self, frame, w):
        return np.array([c in self.skin for c in frame]).reshape(-1, w)

    def box(self, frame, w):
        """Where he is in a picture, or None: by his colours, or in a costume by what is as big as he is."""
        for mask in self.mask(frame, w), firm(frame, w):
            at = biggest(mask)
            if len(at) < self.least:                             # hidden, or that is something else
                continue
            y0, x0, y1, x1 = *at.min(0), *(at.max(0) + 1)
            if x1 - x0 < self.w * 1.4 and y1 - y0 < max(self.w, self.h) * 1.4:   # else something else hangs on him
                return x0, y0, x1, y1

    def outline(self, frame, w, box):
        x0, y0, x1, y1 = box
        cut = Image.fromarray((self.mask(frame, w)[y0:y1, x0:x1] * 255).astype(np.uint8))
        return np.array(cut.resize((24, 24))) > 127

    def turned(self, frame, w, box):
        """Whether he looks to the right in this picture. At rest he looks to the left."""
        now = self.outline(frame, w, box)
        return (now == self.shape[:, ::-1]).sum() > (now == self.shape).sum() + 30


def hat_top(solid, x0, y0, x1, y1):
    """Where the thing on his head ends: the first empty line above him."""
    y = y0
    while y > 0 and solid[y - 1, x0:x1].any():
        y -= 1
    return y


def held(solid, x0, y0, x1, y1, right, reach):
    """How far the thing in front of his face sticks out; 0 when it goes on for longer than reach, like a floor."""
    rows = solid[max(0, y0 - 4):y1 + 2]
    ahead = rows[:, x1:x1 + reach] if right else rows[:, max(0, x0 - reach):x0][:, ::-1]
    lines = np.flatnonzero(ahead.sum(0) > 2)
    if len(lines) < 3 or ahead.sum() < 20 or lines[-1] >= reach - 1:
        return 0
    return lines[-1] + 1


def follow(low, high, wish):
    """Where the camera is in every picture: at wish, moved as little as it takes to stay between low and high."""
    at = np.clip(wish, low, high).astype(float)
    pad = np.pad(at, 4, mode='edge')
    return np.round(np.convolve(pad, np.ones(9) / 9, 'valid')).astype(int)


def close_up(d, pics, body, whole):
    """The pictures cut to a square that follows the mascot."""
    w, n = d['W'], len(pics)
    boxes = [body.box(f, w) for f in d['frames']]
    found = [i for i, b in enumerate(boxes) if b]
    x0, y0, x1, y1 = around([p != CLEAR for p in pics])
    side = max(x1 - x0, y1 - y0)
    if whole:
        x, y = (x0 + x1 - side) // 2, (y0 + y1 - side) // 2
        return [np.pad(p, side, constant_values=CLEAR)[y + side:y + 2 * side, x + side:x + 2 * side] for p in pics]
    side = min(side, round(body.side * MOST))
    if not found:                                                # not to be seen at all: the middle of what there is
        boxes, found = [(x0, y0, x1, y1)] * n, range(n)
    a = np.array([boxes[min(found, key=lambda j: abs(j - i))] for i in range(n)], float)
    right = np.array([bool(boxes[i]) and body.turned(d['frames'][i], w, boxes[i]) for i in range(n)])
    left, top, end, low = a.T
    left, top, end, low = left - 1, top - 1, end + 1, low + 1
    solid = [firm(f, w) for f in d['frames']]
    hat = np.array([top[i] - hat_top(p, *a[i].astype(int)) for i, p in enumerate(solid)])
    top -= np.minimum(hat, np.maximum(side - (low - top), side * .15))   # a hat stays on the picture before his feet do
    reach = round(side * .3)
    front = [held(p, *a[i].astype(int), right[i], reach) for i, p in enumerate(solid)]
    front = np.quantile(front, .75)
    front = front if front > body.front + 2 else 0   # the same for all pictures, so the camera stays calm
    left, end = left - np.where(right, 0, front), end + np.where(right, front, 0)
    wide, tall = np.minimum(end - left, side), np.minimum(low - top, side)
    face = np.where(right, end - wide, left)                     # the part of him that has to be in it
    full = np.zeros(pics[0].shape)
    for p in pics:
        full += p != CLEAR
    full = np.pad(full, side)

    def best(axis, low, high):
        line = np.concatenate([[0], np.cumsum(full.sum(axis))])
        spots = range(int(np.median(low)), int(np.median(high)) + 1)
        return max(spots, key=lambda s: (line[s + 2 * side] - line[s + side], -abs(s - (spots[0] + spots[-1]) / 2)))
    xl, xh, yl, yh = face + wide - side, face, top + tall - side, top
    xs, ys = follow(xl, xh, best(0, xl, xh)), follow(yl, yh, best(1, yl, yh))
    return [np.pad(p, side, constant_values=CLEAR)[y + side:y + 2 * side, x + side:x + 2 * side]
            if min(x, y) > -side else np.full((side, side), CLEAR, np.uint8) for p, x, y in zip(pics, xs, ys)]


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


def make(name, anim, out, body):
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
    x0, y0, x1, y1 = around([p != CLEAR for p in pics])
    data = encode(*merged([p[y0:y1, x0:x1] for p in pics], fps, 1), palette, SCALE)
    (out / f'{anim}.gif').write_bytes(data)
    near = close_up(d, pics, body, anim in WHOLE.get(name, []))
    for scale, step in EMOJI:
        light = encode(*merged(near, fps, step), palette, scale)
        if len(light) <= LIMIT:
            break
    else:
        raise ValueError(f'{name} {anim} is too heavy for an emoji')
    (out / 'emoji' / f'{anim}.gif').write_bytes(light)
    return f'{anim:16} {x1 - x0:3} x {y1 - y0:3} {len(data) // 1024:4} KB   emoji {near[0].shape[0]:3} x{scale / step} {len(light) // 1024:4} KB'


if __name__ == '__main__':
    name, only = sys.argv[1], sys.argv[2:]
    out = HERE.parent / 'mascots' / name / 'gifs'
    (out / 'emoji').mkdir(parents=True, exist_ok=True)
    names = frames(name, 'list')
    for old in out.rglob('*.gif'):
        if old.stem not in names:
            old.unlink()
    body = Body(name, next(n for n in REST if n in names))
    with ThreadPoolExecutor(4) as pool:
        for line in pool.map(lambda a: make(name, a, out, body), only or names):
            print(line)
