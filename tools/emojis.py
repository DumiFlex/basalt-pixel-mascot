"""Draws the emojis: one face per mascot, twenty well-known moods, and two of their own each.

    python tools/emojis.py gus                  all of his, into mascots/gus/emojis/, with a zip
    python tools/emojis.py gus --out some/place somewhere else
    python tools/emojis.py gus pog --sheet a.png only a picture to look at, big and at the sizes a chat shows

A face is drawn on 42 x 42 pixels and scaled by three into 128 x 128, the size Discord asks for.
"""
import argparse, math, pathlib, zipfile
import numpy as np
from PIL import Image, ImageDraw

N, SCALE, SIZE = 42, 3, 128
INK, WHITE = '#17131f', '#ffffff'
RED, SKY = ('#a8233a', '#ef4358', '#ff8a92'), ('#3b8fe0', '#74c4ff', '#d5f1ff')
Y, X = np.mgrid[0:N, 0:N]


# ---- shapes: which pixels ----
def ell(cx, cy, rx, ry=None):
    return ((X - cx) / rx) ** 2 + ((Y - cy) / (ry or rx)) ** 2 <= 1


def box(x, y, w, h):
    return (X >= x) & (X < x + w) & (Y >= y) & (Y < y + h)


def poly(*points):
    im = Image.new('1', (N, N))
    ImageDraw.Draw(im).polygon([tuple(p) for p in points], fill=1)
    return np.array(im)


def smooth(*points):
    """A closed curve through the points."""
    out, n = [], len(points)
    for i in range(n):
        a, b, c, d = (np.array(points[(i + k) % n], float) for k in (-1, 0, 1, 2))
        for t in np.arange(0, 1, .1):
            out.append(tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)))
    return poly(*out)


def stroke(points, w=2):
    """A line through the points, w thick."""
    m = np.zeros((N, N), bool)
    for (a, b), (c, d) in zip(points, points[1:]):
        n = max(1, int(max(abs(c - a), abs(d - b)) * 2))
        for i in range(n + 1):
            x, y = round(a + (c - a) * i / n), round(b + (d - b) * i / n)
            m[max(0, y):max(0, y + w), max(0, x):max(0, x + w)] = True
    return m


def near(m, dx, dy):
    """The shape moved: true where the pixel at (x + dx, y + dy) belongs to it."""
    p = np.pad(m, 4)
    return p[4 + dy:4 + dy + N, 4 + dx:4 + dx + N]


# ---- drawing ----
def rgb(c):
    return tuple(bytes.fromhex(c[1:])) + (255,)


def mixed(a, b, t):
    return '#' + ''.join(f'{round(p + (q - p) * t):02x}' for p, q in zip(rgb(a)[:3], rgb(b)[:3]))


def flat(d, m, c):
    d[m] = rgb(c)


def part(d, m, ramp, ink=INK, n=1):
    """Like in the animations: flat, a thin light edge at the top left, a thin shade at the bottom right, an ink line round it."""
    dark, base, light = ramp
    flat(d, m, base)
    flat(d, m & (~near(m, 0, -1) | ~near(m, -1, -1)), light)
    flat(d, m & (~near(m, 0, n) | ~near(m, 1, 0) | ~near(m, n, n)), dark)
    if ink:
        flat(d, ~m & (near(m, 1, 0) | near(m, -1, 0) | near(m, 0, 1) | near(m, 0, -1)), ink)


def art(d, x, y, rows, colours, flip=False):
    for j, row in enumerate(rows):
        for i, k in enumerate(row[::-1] if flip else row):
            if k in colours and 0 <= x + i < N and 0 <= y + j < N:
                d[y + j, x + i] = rgb(colours[k])


HEART = ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...']


# ---- the mascots. Each says where its eyes and mouth are and draws its head ----
class Mascot:
    ink = INK
    eyes, mouth = ((13, 20), (28, 20)), (20, 30)
    top, skin, cheek = 6, ('#444444', '#888888', '#cccccc'), '#ff8fb1'
    hand = None                                    # what a hand looks like, if not like the skin
    lift = 0                                       # how far down it goes to make room on top
    heat = .75                                     # how red it gets
    hair = ()                                      # where a clown's wig shows
    brow = True                                    # False: it is under a hat

    def __init__(self):
        self.tint, self.dy, self.bare = None, 0, False

    def r(self, ramp):
        return tuple(mixed(c, self.tint, self.heat) for c in ramp) if self.tint else ramp

    def at(self, *points):
        return [(x, y + self.dy) for x, y in points]

    def eye(self, d, x, y, kind, side):
        """side is -1 for the left one, 1 for the right one"""
        dark = self.ink
        if kind == 'open':
            self.pupil(d, x, y)
        elif kind == 'wide':
            flat(d, ell(x, y, 5.5), dark)
            flat(d, ell(x, y, 4.5), WHITE)
            flat(d, box(x - 1, y - 1, 2, 2), dark)
        elif kind == 'happy':
            flat(d, stroke([(x - 4, y + 2), (x - 1, y - 2), (x, y - 2), (x + 3, y + 2)]), dark)
        elif kind == 'closed':
            flat(d, stroke([(x - 4, y), (x - 2, y + 2), (x + 1, y + 2), (x + 3, y)]), dark)
        elif kind == 'tight':
            flat(d, stroke([(x + 3 * side, y - 3), (x - 3 * side, y), (x + 3 * side, y + 3)]), dark)
        elif kind == 'heart':
            m = np.zeros((N, N), bool)
            for j, row in enumerate(['.###.###.', '#########', '#########', '#########', '.#######.', '..#####..', '...###...', '....#....']):
                for i, k in enumerate(row):
                    if k == '#' and 0 <= y - 4 + j < N and 0 <= x - 4 + i < N:
                        m[y - 4 + j, x - 4 + i] = True
            part(d, m, ('#c4213c', '#ff4060', '#ff8a9c'), dark)
            flat(d, box(x - 3, y - 2, 2, 2), WHITE)
        elif kind in ('side', 'half', 'up'):
            m = ell(x, y, 5.5, 5)
            flat(d, m, dark)
            low = ell(x, y, 4.5, 4)
            flat(d, low, WHITE)
            if kind == 'up':
                flat(d, box(x + 0, y - 4, 3, 4) & low, dark)
            else:
                dx = 1 if kind == 'side' else -1
                flat(d, box(x + dx, y, 3, 4) & low, dark)
                flat(d, m & (Y < y), self.r(self.skin)[1])
                flat(d, box(x - 5, y - 1, 11, 2), dark)
        elif kind == 'angry':
            self.pupil(d, x, y + 1)
            m = poly((x - 6, y - 7), (x + 6, y - 7), (x + 6, y - 1 if side < 0 else y - 5), (x - 6, y - 5 if side < 0 else y - 1))
            flat(d, m, self.r(self.skin)[1])
            flat(d, stroke([(x - 5, y - 5 if side < 0 else y - 1), (x + 4, y - 1 if side < 0 else y - 5)], 2), dark)
        elif kind == 'sad':
            self.pupil(d, x, y + 1)
            flat(d, stroke([(x - 5, y - 4 if side < 0 else y - 7), (x + 4, y - 7 if side < 0 else y - 4)], 2), dark)
        elif kind == 'wet':
            flat(d, ell(x, y, 5.5), dark)
            flat(d, ell(x, y + 2, 3.5, 2.5), '#4a6fb0')
            flat(d, box(x - 3, y - 3, 3, 3), WHITE)
            flat(d, box(x + 1, y + 1, 2, 2), WHITE)
        elif kind == 'dead':
            flat(d, stroke([(x - 3, y - 3), (x + 2, y + 2)]) | stroke([(x + 2, y - 3), (x - 3, y + 2)]), dark)

    def pupil(self, d, x, y):
        flat(d, ell(x - .5, y - .5, 2.6, 4), self.ink)
        flat(d, box(x - 2, y - 3, 2, 3), WHITE)

    def lips(self, d, x, y, kind):
        dark, red, tongue = self.ink, '#8c2340', '#ff7d8e'
        if kind == 'smile':
            flat(d, stroke([(x - 4, y - 1), (x - 2, y + 1), (x + 2, y + 1), (x + 4, y - 1)]), dark)
        elif kind == 'smirk':
            flat(d, stroke([(x - 4, y + 1), (x + 1, y + 1), (x + 4, y - 2)]), dark)
        elif kind == 'flat':
            flat(d, box(x - 4, y, 10, 2), dark)
        elif kind == 'frown':
            flat(d, stroke([(x - 4, y + 2), (x - 2, y), (x + 2, y), (x + 4, y + 2)]), dark)
        elif kind == 'wavy':
            flat(d, stroke([(x - 6, y + 1), (x - 3, y - 1), (x, y + 1), (x + 3, y - 1), (x + 6, y + 1)]), dark)
        elif kind == 'o':
            flat(d, ell(x + .5, y + .5, 2.9, 2.9), dark)
        elif kind == 'pog':
            flat(d, ell(x + .5, y + 1, 6.4, 6.6), dark)
            flat(d, ell(x + .5, y + 1, 5.3, 5.5), red)
            flat(d, ell(x + .5, y + 5, 4, 2.6) & ell(x + .5, y + 1, 5.3, 5.5), tongue)
        elif kind in ('laugh', 'grit', 'wail'):
            m = ell(x + .5, y - 2, 8.4, 9) & (Y >= y - 2) if kind != 'wail' else ell(x + .5, y + 5, 7.6, 8) & (Y <= y + 5)
            if kind == 'grit':
                m = box(x - 7, y - 2, 16, 7)
            flat(d, m, red)
            if kind == 'laugh':
                flat(d, m & (Y <= y), WHITE)
                flat(d, ell(x + .5, y + 6, 4.4, 2.6) & m, tongue)
            elif kind == 'grit':
                flat(d, m, WHITE)
                flat(d, m & ((Y == y + 1) | ((X - x) % 4 == 0)), '#9a8fa8')
            else:
                flat(d, ell(x + .5, y + 5, 4.4, 2.6) & m, tongue)
            flat(d, m & ~(near(m, 1, 0) & near(m, -1, 0) & near(m, 0, 1) & near(m, 0, -1)), dark)

    def cheeks(self, d):
        for (x, y), s in zip(self.eyes, (-1, 1)):
            flat(d, box(x + 3 * s - 2, y + 5 + self.dy, 5, 2), self.cheek)

    def on_brain(self, d):
        """What still fits on top of a very big brain."""

    def paw(self, d, x, y, r=4.4):
        part(d, ell(x, y, r), self.r(self.hand or self.skin), self.ink)

    def face(self, d, eyes, mouth, blush=False):
        self.head(d)
        if blush:
            self.cheeks(d)
        kinds = eyes if isinstance(eyes, tuple) else (eyes, eyes)
        for (x, y), kind, side in zip(self.eyes, kinds, (-1, 1)):
            self.eye(d, x, y + self.dy, kind, side)
        self.lips(d, self.mouth[0], self.mouth[1] + self.dy, mouth)


class Rollo(Mascot):
    """A chameleon from the front: a pointed crest and eyes on turrets."""
    ink = '#352a6b'
    skin = ('#319d8a', '#34d399', '#89e5c4')
    eyes, mouth, top = ((8, 17), (33, 17)), (20, 31), 9
    lift, hair = 6, ((4, 8), (37, 8), (9, 5), (32, 5), (13, 3), (28, 3))

    def head(self, d):
        part(d, smooth(*self.at((21, 1), (27, 8), (30, 16), (37, 25), (35, 34), (27, 40), (21, 41), (15, 40), (7, 34), (5, 25), (12, 16), (15, 8))), self.r(self.skin), self.ink, 2)
        flat(d, box(21, 5 + self.dy, 1, 9), self.r(self.skin)[2])
        flat(d, box(18, 25 + self.dy, 1, 2) | box(23, 25 + self.dy, 1, 2), self.r(self.skin)[0])

    def eye(self, d, x, y, kind, side):
        skin, white = self.r(self.skin), ('#bfb8c7', '#fffaf0', '#ffffff')
        shut = kind in ('happy', 'closed', 'tight', 'dead')
        part(d, ell(x, y, 7.2), skin if shut else white, self.ink)
        look = {'open': (1.5, 1), 'wide': (0, 0), 'side': (3, 1), 'half': (-2, 2), 'up': (2, -3), 'angry': (-2 * side, 2), 'sad': (-1 * side, 2)}.get(kind)
        if look:
            r = 1.6 if kind == 'wide' else 3
            flat(d, ell(x + look[0], y + look[1], r), '#1d1638')
            if kind != 'wide':
                flat(d, box(round(x + look[0]) - 2, round(y + look[1]) - 2, 2, 2), WHITE)
        lid = None
        if kind in ('side', 'half'):
            lid = Y < y - 1
        elif kind == 'angry':
            lid = Y < y - 2 - (X - x) * side * .6
        elif kind == 'sad':
            lid = Y < y - 3 + (X - x) * side * .6
        if lid is not None:
            m = ell(x, y, 7.2) & lid
            flat(d, m, skin[1])
            flat(d, ell(x, y, 7.2) & ~lid & (near(m, 0, -1) | near(m, 0, -2)), self.ink)
        elif shut or kind in ('heart', 'wet'):
            super().eye(d, x, y, kind, side)


class Bruno(Mascot):
    """A capybara from the front, with the bird on top."""
    skin, cheek = ('#96593a', '#bf8049', '#e3b173'), '#f0906a'
    eyes, mouth, top = ((9, 20), (32, 20)), (20, 36), 11
    lift, hair = 5, ((3, 17), (38, 17), (4, 11), (37, 11), (9, 7), (32, 7))

    def head(self, d):
        o, skin = self.dy, self.r(self.skin)
        for x in (7, 34):
            part(d, ell(x, 12 + o, 4), skin, self.ink)
            flat(d, ell(x, 12 + o, 1.6), skin[0])
        part(d, smooth(*self.at((6, 15), (13, 10), (28, 10), (35, 15), (39, 26), (37, 36), (29, 41), (12, 41), (4, 36), (2, 26))), skin, self.ink, 2)
        if not self.bare:
            bird(d, 15, 1 + o)
        part(d, smooth(*self.at((14, 22), (27, 22), (31, 27), (29, 33), (20, 35), (12, 33), (10, 27))), self.r(('#54302f', '#6d4038', '#865444')), None, 2)
        for x in (14, 25):
            flat(d, box(x, 26 + o, 3, 3), self.ink)
        flat(d, box(20, 31 + o, 2, 3), self.ink)

    def lips(self, d, x, y, kind):
        super().lips(d, x, y - (2 if kind in ('pog', 'laugh', 'grit', 'wail') else 1), kind)


def bird(d, x, y):
    part(d, ell(x + 6, y + 5, 5.4, 4) | poly((x + 10, y + 3), (x + 14, y), (x + 12, y + 6)), ('#e09a2b', '#ffd04f', '#fff0a0'))
    flat(d, box(x - 1, y + 4, 3, 2), '#f0703a')
    flat(d, box(x + 3, y + 3, 1, 2), INK)


class Gus(Mascot):
    """A goose from the front. The beak is the mouth."""
    skin, cheek = ('#b7c0dc', '#f3f6fd', '#ffffff'), '#ffb3c4'
    eyes, mouth, top = ((11, 15), (30, 15)), (20, 24), 3
    lift, heat, hair = 11, .6, ((5, 8), (36, 8), (4, 14), (37, 14), (9, 3), (32, 3))
    beak = ('#d2601f', '#f78f35', '#ffb766')

    def head(self, d):
        neck = smooth(*self.at((10, 28), (31, 28), (32, 36), (38, 46), (3, 46), (9, 36)))
        part(d, smooth(*self.at((20, 2), (30, 4), (37, 13), (36, 24), (31, 31), (20, 33), (10, 31), (5, 24), (4, 13), (11, 4))) | neck, self.r(self.skin), self.ink, 2)

    def lips(self, d, x, y, kind):
        x += .5
        up, low = self.beak, ('#a8461a', '#d2601f', '#f78f35')
        wide = {'pog': 9, 'laugh': 7, 'wail': 7, 'grit': 4, 'o': 4}.get(kind, 0)
        if wide:
            part(d, smooth((x - 7, y), (x + 7, y), (x + 5, y + wide + 1), (x, y + wide + 4), (x - 5, y + wide + 1)), low, self.ink)
            flat(d, smooth((x - 5, y), (x + 5, y), (x + 3, y + wide), (x, y + wide + 1), (x - 3, y + wide)), '#8c2340')
            if wide > 4:
                flat(d, ell(x, y + wide - 1, 2.6, 2), '#ff7d8e')
        else:
            part(d, smooth((x - 5, y + 2), (x + 5, y + 2), (x + 3, y + 6), (x - 3, y + 6)), low, self.ink)
        corner = {'frown': 3, 'wavy': 2, 'wail': 2, 'smile': -2, 'smirk': -1, 'laugh': -2}.get(kind, 0)
        part(d, smooth((x - 9, y + 1 + corner), (x - 5, y - 3), (x, y - 6), (x + 5, y - 3), (x + 9, y + 1 + (corner if kind != 'smirk' else -4)), (x + 4, y + 3), (x, y + 4), (x - 4, y + 3)), up, self.ink)
        flat(d, box(round(x) - 3, y - 2, 1, 2) | box(round(x) + 2, y - 2, 1, 2), up[0])

    def paw(self, d, x, y, r=4.4):
        part(d, ell(x, y, r + .6, r - .4) | ell(x + (3 if x < 21 else -3), y + 2, r - 1), ('#b7c0dc', '#dfe5f3', '#ffffff'), self.ink)


class Moby(Mascot):
    """A whale: a round front, a white belly, the tail behind him."""
    ink = '#17235c'
    skin, cheek = ('#3546c4', '#4f6bff', '#8ea4ff'), '#ff9ac0'
    eyes, mouth, top = ((9, 22), (28, 22)), (18, 32), 9
    lift, hair = 7, ((2, 20), (37, 20), (4, 14), (34, 14), (9, 9), (29, 9))

    def head(self, d):
        o, skin = self.dy, self.r(self.skin)
        part(d, smooth((30, 22 + o), (34, 14 + o), (33, 9 + o), (28, 5 + o), (28, 2 + o), (34, 3 + o), (37, 7 + o), (40, 3 + o), (41, 6 + o), (39, 11 + o), (39, 20 + o), (37, 30 + o)), skin, self.ink)
        body = smooth(*self.at((19, 8), (29, 11), (36, 19), (38, 30), (34, 38), (24, 41), (12, 41), (3, 37), (1, 28), (3, 18), (10, 10)))
        part(d, body, skin, self.ink, 2)
        belly = body & smooth(*self.at((0, 29), (10, 28), (19, 29), (28, 28), (35, 31), (34, 42), (18, 45), (0, 42)))
        flat(d, belly, WHITE)
        flat(d, belly & (~near(belly, 0, 2)), '#b4dcfb')

    def paw(self, d, x, y, r=4.4):
        s = 1 if x < 21 else -1
        part(d, smooth((x - 4 * s, y - 4), (x + 3 * s, y - 3), (x + 5 * s, y + 1), (x + 2 * s, y + 4), (x - 5 * s, y + 3)), self.r(self.skin), self.ink)


ALL = {'rollo': Rollo, 'bruno': Bruno, 'gus': Gus, 'moby': Moby}


# ---- things ----
def drop(d, x, y, big=1):
    part(d, ell(x, y + 1, 1.6 + big, 1.9 + big) | poly((x - 1, y), (x, y - 4 - big), (x + 1, y)), SKY, '#2a5fa8')


def mug(d, x, y, c=('#c9ccda', '#ffffff', '#ffffff')):
    flat(d, ell(x + 9, y + 4, 4, 3.8) & ~ell(x + 9, y + 4, 2, 1.8), INK)
    part(d, box(x, y, 9, 9), c)
    flat(d, box(x + 1, y + 1, 7, 2), '#6b3a22')


def steam(d, x, y):
    for i in (0, 4):
        flat(d, stroke([(x + i, y), (x + i + 1, y - 2), (x + i, y - 4)], 1), '#e6ecf5')


def flames(d, points, k=1):
    for x, y, w, h in points:
        for t, c in ((1, '#d93a1c'), (.7, '#ff8a24'), (.4, '#ffd75a')):
            a, b = w * t * k, h * t * k
            flat(d, smooth((x - a, y), (x - a * .7, y - b * .45), (x - a * .1, y - b), (x + a * .3, y - b * .6), (x + a * .8, y - b * .7), (x + a, y)), c)


def shades(d, m):
    (a, y), (b, _) = m.eyes
    y += m.dy - 3
    flat(d, box(max(0, a - 8), y - 1, b - a + 16 - max(0, a + b - 33 - 8), 2), '#0c0a12')
    for x in (a, b):
        flat(d, box(x - 5, y, 11, 6) | box(x - 4, y + 6, 9, 1) | box(x - 3, y + 7, 7, 1), '#0c0a12')
        for i in range(3):
            flat(d, box(x - 3 + i, y + 2 + i, 1, 1) | box(x + i, y + 1 + i, 1, 1), WHITE)


def letter(d, x, y, s, c=WHITE, ink=INK):
    m = np.zeros((N, N), bool)
    m |= box(x, y, s, 2) | box(x, y + s, s, 2) | stroke([(x + s - 2, y + 1), (x, y + s - 1)], 2)
    part(d, m, (c, c, c), ink)


# ---- the moods ----
def pog(d, m):
    m.face(d, 'wide', 'pog')


def lul(d, m):
    m.face(d, 'tight', 'laugh', True)
    for (x, y), s in zip(m.eyes, (-1, 1)):
        drop(d, min(38, max(3, x + 6 * s)), y + 6 + m.dy)


def cry(d, m):
    m.face(d, 'closed', 'wail')
    for x, y in m.eyes:
        a = box(x - 2, y + 4 + m.dy, 5, N)
        flat(d, a, '#4aa3ee')
        flat(d, box(x - 1, y + 4 + m.dy, 3, N), '#8fd2ff')
        flat(d, box(x - 1, y + 4 + m.dy, 1, N), '#e2f6ff')


def sad(d, m):
    m.face(d, 'sad', 'frown')
    x, y = m.eyes[0]
    drop(d, x - 1, y + 10 + m.dy)


def rage(d, m):
    m.tint = '#ff2a1e'
    m.face(d, 'angry', 'grit')
    art(d, 32, 1, ['..#.#..', '..#.#..', '###.###', '.......', '###.###', '..#.#..', '..#.#..'], {'#': '#ff2438'})


def love(d, m):
    m.face(d, 'heart', 'smile', True)


def cool(d, m):
    m.face(d, 'open', 'smirk')
    shades(d, m)


def think(d, m):
    m.face(d, 'up', 'flat')
    u, v = m.eyes[1]
    if m.brow:
        flat(d, stroke([(u - 4, v - 8), (u, v - 10), (u + 4, v - 8)]), m.ink)
    c = m.r(m.hand or m.skin)
    part(d, ell(10, 38, 7, 4.6) | stroke([(12, 35), (23, 35)], 3) | stroke([(5, 37), (4, 30)], 3), c, m.ink)
    flat(d, box(11, 38, 5, 1) | box(11, 40, 4, 1), c[0])


def fine(d, m):
    flames(d, [(4, 41, 7, 30), (38, 41, 7, 34), (13, 41, 6, 38), (29, 41, 6, 40)])
    m.face(d, 'open', 'smile')
    flames(d, [(3, 42, 5, 13), (12, 42, 4, 8)])
    mug(d, 26, 32)
    steam(d, 28, 30)


def popcorn(d, m):
    m.dy = -3
    m.face(d, 'side', 'o')
    pops = [(12, 32), (16, 30), (20, 31), (24, 30), (28, 32), (22, 28)]
    for x, y in pops:
        part(d, ell(x, y, 2.6), ('#f2c14a', '#fff3c4', '#ffffff'))
    b = poly((9, 33), (32, 33), (29, 43), (12, 43))
    part(d, b, ('#d9d3e0', '#ffffff', '#ffffff'))
    flat(d, b & (((X + (Y - 33) * (20 - X) // 40) - 9) // 4 % 2 == 0), '#e8374a')
    m.paw(d, 8, 38, 3.8)
    m.paw(d, 34, 38, 3.8)


def sus(d, m):
    m.face(d, 'side', 'flat')


def sip(d, m):
    m.face(d, 'half', 'flat')
    y = m.mouth[1] + m.dy
    top = min(30, y - 1)
    part(d, ell(20, top + 1, 9, 9) & (Y >= top + 1), ('#c9ccda', '#ffffff', '#ffffff'))
    flat(d, box(12, top + 1, 17, 2), '#b5793a')
    flat(d, box(15, top + 5, 2, 2) | box(23, top + 5, 2, 2) | box(19, top + 7, 2, 2), '#6f8cf0')
    m.paw(d, 31, top + 5, 4)


def bigbrain(d, m):
    m.bare, m.dy = True, m.lift
    for i in range(12):
        a = i * math.pi / 6 + .26
        flat(d, stroke([(20 + 15 * math.cos(a), 14 + 13 * math.sin(a)), (20 + 24 * math.cos(a), 14 + 21 * math.sin(a))], 2), '#7de3ff' if i % 2 else '#c9f5ff')
    m.face(d, 'half', 'smirk')
    t = m.top + m.dy
    b = ell(13, t - 4, 8, 6.4) | ell(28, t - 4, 8, 6.4) | ell(20, t - 8, 9, 6) | ell(20, t - 2, 13, 4)
    part(d, b, ('#d9608c', '#ff9dbb', '#ffd0dd'), '#6d2350')
    for a in ([(20, t - 13), (21, t - 8), (20, t - 1)], [(9, t - 6), (13, t - 7), (14, t - 3)], [(26, t - 9), (30, t - 7), (28, t - 3)], [(14, t - 11), (17, t - 8)], [(33, t - 4), (31, t - 2)]):
        flat(d, stroke(a, 1), '#c2487a')
    m.on_brain(d)


def clown(d, m):
    m.face(d, 'open', 'smile', True)
    for i, (x, y) in enumerate(m.hair):
        part(d, ell(x, y, 4.2), [('#c42a2a', '#ff4d3d', '#ff9080'), ('#2f8fd8', '#4fc0ff', '#a5e2ff'), ('#d69a1c', '#ffd23f', '#fff0a0')][i // 2])
    for x, y in m.eyes:
        flat(d, box(x - 1, y + 5, 2, 3), '#3d7bff')
    x, y = m.mouth
    part(d, ell(x + .5, (y + m.eyes[0][1]) / 2, 3.6), RED)


def comfy(d, m):
    """Rolled up in a blanket with stars on it."""
    c = ('#5b4a9e', '#7f6bd0', '#a898ec')
    part(d, smooth((2, 24), (8, 16), (33, 16), (39, 24), (42, 36), (39, 44), (2, 44), (-1, 36)), c, INK, 2)
    m.face(d, 'closed', 'smile', True)
    side, middle = m.eyes[0][1] + 6, m.mouth[1] + (9 if isinstance(m, Gus) else 4)
    wrap = (Y >= middle - (middle - side) * (np.abs(X - m.mouth[0]) / 20) ** 2.4) & box(1, 0, 40, N)
    part(d, wrap, c, INK, 2)
    roll = wrap & ~near(wrap, 0, -3)
    flat(d, roll, c[2])
    for a, b in ((3, 35), (9, 38), (17, 40), (26, 39), (33, 37), (38, 33)):
        flat(d, box(a, b, 2, 2) & wrap, '#ffe293')


def stonks(d, m):
    m.face(d, 'half', 'smirk')
    line = [(1, 39), (9, 33), (19, 39), (35, 19)]
    for w, c in ((5, INK), (3, '#ff8a24')):
        k = (5 - w) // 2
        flat(d, stroke([(x + k, y + k - 1) for x, y in line], w), c)
    part(d, poly((28, 18), (39, 9), (40, 24)), ('#d9601c', '#ff8a24', '#ffc070'))


def salute(d, m):
    m.face(d, 'sad', 'flat')
    x, y = m.eyes[1]
    drop(d, m.eyes[0][0], y + 9)
    c = m.r(m.hand or m.skin)
    part(d, stroke([(36, 42), (37, y + 4)], 5), c, m.ink)
    part(d, smooth((x - 6, y - 7), (x - 1, y - 9), (38, y - 2), (42, y + 4), (38, y + 8), (34, y + 4), (x, y - 3)), c, m.ink)
    flat(d, stroke([(x - 1, y - 6), (37, y + 2)], 1), c[0])


def facepalm(d, m):
    m.face(d, 'closed', 'frown')
    x, y = m.mouth[0], m.eyes[0][1]
    c = m.r(m.hand or m.skin)
    part(d, stroke([(35, 42), (x + 5, y + 3)], 6), c, m.ink, 2)
    for i, up in ((-7, 5), (5, 6), (-3, 8), (1, 8)):
        part(d, stroke([(x + i, y + 1), (x + i, y - up)], 3), c, m.ink)
    part(d, ell(x + .5, y + 2, 8, 5), c, None, 2)
    flat(d, ~ell(x + .5, y + 2, 8, 5) & ell(x + .5, y + 2, 9, 6) & (Y > y + 1) & (X < x + 5), m.ink)


def ok(d, m):
    m.face(d, 'happy', 'smile', True)
    c = m.r(m.hand or m.skin)
    part(d, stroke([(33, 32), (32, 24)], 4) | ell(33, 34, 6, 5), c, m.ink)
    for y in (32, 35):
        flat(d, box(33, y, 6, 1), c[0])


def sleep(d, m):
    m.face(d, 'closed', 'o')
    letter(d, 32, 1, 7)
    letter(d, 26, 7, 4)


# ---- their own ----
def hide(d, m):
    """Only his eyes are left of him."""
    m.head(d)
    d[..., 3] = d[..., 3] // 255 * 80
    for (x, y), s in zip(m.eyes, (-1, 1)):
        m.eye(d, x, y, 'side', s)


def vibe(d, m):
    m.face(d, 'happy', 'laugh')
    band = ['#ff5d73', '#ff9d3c', '#ffd84a', '#4fdc8a', '#4db8ff', '#a77bff']
    for old, t in zip(m.skin, (-.25, 0, .35)):
        where = (d == rgb(old)).all(-1)
        for i, c in enumerate(band):
            flat(d, where & (((X + Y) // 6) % 6 == i), mixed(c, '#ffffff' if t > 0 else '#30205a', abs(t)))


def spa(d, m):
    m.bare = True
    m.face(d, 'closed', 'smile', True)
    part(d, box(12, 5, 18, 5) | box(14, 3, 14, 3), ('#c9d3e6', '#ffffff', '#ffffff'))
    flat(d, box(12, 7, 18, 1), '#ff8a92')
    water = Y >= 37 + (X // 4 % 2)
    flat(d, water, '#4aa3ee')
    flat(d, water & ~near(water, 0, -1), '#d5f1ff')
    for x, y in ((5, 37), (36, 38)):
        part(d, ell(x, y, 3.4), ('#d9851c', '#ffb52e', '#ffe08a'))
        flat(d, box(x, y - 4, 2, 2), '#3f9a4a')


def yuzu(d, m):
    m.bare, m.dy = True, 0
    m.face(d, 'half', 'flat')
    part(d, ell(20.5, 6, 5.6, 5), ('#d9851c', '#ffb52e', '#ffe08a'))
    part(d, poly((21, 1), (27, 0), (24, 3)), ('#2f7a3a', '#4db85a', '#8fe09a'))


def knife(d, m):
    m.face(d, 'angry', 'flat')
    y = m.mouth[1] + 3
    part(d, box(9, y, 11, 4), ('#4a2a1a', '#7a4a2c', '#a86b41'))
    part(d, poly((20, y - 2), (38, y - 2), (41, y + 1), (36, y + 5), (20, y + 5)), ('#8f9ab5', '#dfe6f2', '#ffffff'))
    part(d, smooth((13, y - 1), (17, y - 5), (20, y - 8), (24, y - 5), (28, y - 1), (20, y + 1)), m.beak, m.ink)


def honk(d, m):
    m.face(d, 'angry', 'pog')
    for a in ([(1, 21), (4, 23)], [(0, 28), (4, 28)], [(1, 35), (4, 33)], [(40, 21), (37, 23)], [(41, 28), (37, 28)], [(40, 35), (37, 33)]):
        flat(d, stroke(a, 2), '#ff5d3c')


def spout(d, m):
    m.dy = 4
    m.face(d, 'happy', 'laugh', True)
    part(d, box(17, 6, 4, 8) | ell(13, 6, 4.6, 3) | ell(25, 6, 4.6, 3) | ell(19, 4, 5, 3), SKY, '#2a5fa8')
    drop(d, 6, 11, 0)
    drop(d, 30, 10, 0)


def gulp(d, m):
    """Everything goes in."""
    m.head(d)
    for (x, y), s in zip(m.eyes, (-1, 1)):
        m.eye(d, x, y - 5, 'happy', s)
    hole = ell(18.5, 31, 15.5, 9.4)
    flat(d, hole, m.ink)
    flat(d, ell(18.5, 31, 14.4, 8.4), '#8c2340')
    flat(d, ell(18.5, 38, 10, 4.5) & ell(18.5, 31, 14.4, 8.4), '#ff7d8e')
    part(d, ell(17, 30, 6, 3.6) | poly((21, 30), (27, 26), (27, 34)), ('#d9851c', '#ffb52e', '#ffe08a'))
    flat(d, box(13, 29, 2, 2), INK)


MOODS = [pog, lul, love, cool, ok, think, sus, stonks, bigbrain, popcorn, sip, comfy, sleep, sad, cry, salute, facepalm, rage, clown, fine]
OWN = {'rollo': [hide, vibe], 'bruno': [yuzu, spa], 'gus': [honk, knife], 'moby': [spout, gulp]}


def draw(name, mood):
    d = np.zeros((N, N, 4), np.uint8)
    mood(d, ALL[name]())
    big = Image.fromarray(d).resize((N * SCALE, N * SCALE), 0)
    out = Image.new('RGBA', (SIZE, SIZE))
    out.paste(big, ((SIZE - N * SCALE) // 2,) * 2)
    return out


def sheet(pics, path):
    """Each one on dark and light, big and at the two sizes a chat shows."""
    columns = 11
    im = Image.new('RGB', (columns * 134, -(-len(pics) // columns) * 184), '#313338')
    pen = ImageDraw.Draw(im)
    for i, (name, p) in enumerate(pics):
        x, y = i % columns * 134, i // columns * 184
        im.paste(p, (x + 3, y + 2), p)
        for size, a, back in ((48, 4, None), (22, 56, None), (48, 82, '#ffffff')):
            q = p.resize((size, size), Image.LANCZOS)
            if back:
                pen.rectangle([x + a, y + 132, x + a + size, y + 180], fill=back)
            im.paste(q, (x + a, y + 132 + (48 - size) // 2), q)
        pen.text((x + 56, y + 170), name[:5], fill='#fff')
    im.save(path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('mascot', choices=ALL)
    ap.add_argument('moods', nargs='*')
    ap.add_argument('--out')
    ap.add_argument('--sheet')
    a = ap.parse_args()
    pics = [(f.__name__, draw(a.mascot, f)) for f in MOODS + OWN[a.mascot] if not a.moods or f.__name__ in a.moods]
    if a.sheet:
        sheet(pics, a.sheet)
    else:
        out = pathlib.Path(a.out) if a.out else pathlib.Path(__file__).parent.parent / 'mascots' / a.mascot / 'emojis'
        out.mkdir(parents=True, exist_ok=True)
        for mood, p in pics:
            p.save(out / f'{a.mascot}_{mood}.png')
        with zipfile.ZipFile(out / f'{a.mascot}-emojis.zip', 'w') as z:
            for f in sorted(out.glob('*.png')):    # always the same date, so the file only changes when a picture does
                z.writestr(zipfile.ZipInfo(f.name), f.read_bytes())


if __name__ == '__main__':
    main()
