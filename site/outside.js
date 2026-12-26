/* The house from outside, and what is round it: roof, walls, five shops, sky, garden and the ground below. */
import { INK, Picture, hash, mix, tones } from './pixels.js?v=131';
import { ROOM } from './rooms.js?v=131';

const BRICK = ['#a8503c', '#b85c44', '#9c4635', '#c26a4e'],
  MORTAR = '#6e3a34';
function bricks(p, x0, y0, w, h, at = 0) {
  p.rect(x0, y0, w, h, MORTAR);
  for (let r = 0; r * 5 < h; r++)
    for (let i = -1; i * 11 < w; i++) {
      const c = BRICK[Math.floor(hash(r * 31 + i * 7 + at) * 4)];
      for (let x = 0; x < 10; x++)
        for (let y = 0; y < 4; y++) {
          const X = i * 11 + (r % 2) * 5 + x,
            Y = r * 5 + y;
          if (X >= 0 && X < w && Y < h) p.put(x0 + X, y0 + Y, y === 0 ? mix(c, '#ffd9b0', 0.3) : y === 3 ? mix(c, INK, 0.28) : c);
        }
    }
}

/* ---- the house, seen like a doll's house: rooms open, a frame of bricks round them ---- */
export const plan = cols => {
  const side = cols > 2 ? 10 : 5,
    gap = cols > 2 ? 8 : 6,
    slab = 18,
    rows = 8 / cols,
    w = side * 2 + cols * ROOM.w + (cols - 1) * gap;
  return {
    cols,
    rows,
    w,
    slab,
    h: 6 + rows * (ROOM.h + slab),
    at: i => ({ x: side + (i % cols) * (ROOM.w + gap), y: 6 + Math.floor(i / cols) * (ROOM.h + slab) }),
  };
};
export function walls(cols) {
  const f = plan(cols),
    p = new Picture(f.w, f.h);
  bricks(p, 0, 0, f.w, f.h);
  p.rect(0, 0, f.w, 6, '#3a2430');
  p.rect(0, 0, 1, f.h, INK);
  p.rect(f.w - 1, 0, 1, f.h, INK);
  p.rect(1, 0, 1, f.h, '#e09a78');
  for (let r = 0; r < f.rows; r++) {
    const y = f.at(r * cols).y + ROOM.h;
    /* a ledge of stone between two floors, with a place for the name under each room */
    const [a, b, c, d] = tones('#cdb894');
    p.rect(0, y, f.w, f.slab, b);
    p.rect(0, y, f.w, 1, INK);
    p.rect(0, y + 1, f.w, 1, d);
    p.rect(0, y + 2, f.w, 1, c);
    p.rect(0, y + f.slab - 3, f.w, 2, a);
    p.rect(0, y + f.slab - 1, f.w, 1, INK);
    for (let i = 0; i < cols; i++)
      for (const k of [-3, 34, 98, 137]) {
        p.rect(f.at(i).x + k, y + 3, 1, f.slab - 6, a);
        p.rect(f.at(i).x + k + 1, y + 3, 1, f.slab - 6, c);
      }
    for (let i = 0; i < f.w / 3; i++)
      p.rect(hash(i + r * 90) * f.w, y + 4 + hash(i + 9 + r) * (f.slab - 9), 2, 1, i % 2 ? mix(b, a, 0.35) : c);
  }
  for (let i = 0; i < 8; i++) {
    const { x, y } = f.at(i);
    p.rect(x - 1, y - 1, ROOM.w + 2, ROOM.h + 1, INK);
  }
  return p;
}

/* ---- the roof, wider than the house by OVER on each side ---- */
export const OVER = 9;
export function roof(cols) {
  const f = plan(cols),
    w = f.w + OVER * 2,
    high = 46,
    p = new Picture(w, high + 50),
    top = 50,
    lean = y => Math.round((high - 8 - y) * 0.62) + 2,
    wide = cols > 2;
  const chimney = x => {
    p.part(t => bricks(t, x, 16, 22, 56, 5));
    p.rect(x + 17, 17, 5, 54, '#17131c50');
    p.block(x - 2, 14, 26, 5, '#cdb894');
    p.block(x + 3, 6, 6, 8, '#b8603f');
    p.block(x + 13, 8, 6, 6, '#b8603f');
  };
  chimney(Math.round(w * (wide ? 0.8 : 0.76)));
  /* tiles, each row a little darker towards its lower edge */
  p.part(t => {
    for (let y = 0; y < high - 7; y++) {
      const x0 = lean(y),
        r = Math.floor(y / 6),
        j = y % 6;
      for (let x = x0; x < w - x0; x++) {
        const at = x + (r % 2) * 5,
          k = at % 10,
          c = ['#5a4a72', '#64537e', '#524368', '#6d5a86'][Math.floor(hash(Math.floor(at / 10) * 3 + r * 17) * 4)];
        const round = j === 5 && (k < 2 || k > 7);
        t.put(
          x,
          top + y,
          k === 9 || round
            ? '#33273f'
            : j === 0
              ? mix(c, '#17131c', 0.45)
              : j === 1 || k === 0
                ? mix(c, '#d8c8ff', 0.24)
                : j === 5
                  ? mix(c, '#17131c', 0.2)
                  : c,
        );
      }
    }
  });
  /* the ridge */
  const rx = lean(0) - 2;
  for (let x = rx; x < w - rx; x += 12) p.block(x, top - 3, Math.min(11, w - rx - x), 4, '#7d6a98');
  /* dormers: somebody left the light on */
  for (const cx of (wide ? [0.22, 0.5] : [0.3]).map(k => Math.round(w * k))) {
    p.part(t => {
      t.rect(cx - 15, top + 6, 30, 30, '#d8c49e');
      t.rect(cx - 15, top + 6, 2, 30, '#f2e4c4');
      t.rect(cx + 12, top + 6, 3, 30, '#a8906c');
    });
    p.block(cx - 10, top + 9, 20, 22, '#7a4a34');
    p.rect(cx - 8, top + 11, 16, 18, '#ffcf73');
    p.rect(cx - 8, top + 11, 16, 6, '#ffe6a2');
    for (const s of [-1, 1])
      for (let j = 0; j < 14; j++)
        p.rect(
          s < 0 ? cx - 8 : cx + 8 - Math.max(1, 5 - j / 3),
          top + 11 + j,
          Math.max(1, 5 - j / 3),
          1,
          j % 4 ? '#e8806a' : '#f29a80',
        );
    p.rect(cx - 1, top + 11, 2, 18, '#7a4a34');
    p.rect(cx - 8, top + 19, 16, 2, '#7a4a34');
    p.block(cx - 13, top + 31, 26, 4, '#cdb894');
    for (let i = 0; i < 8; i++) {
      p.rect(cx - 12 + i * 3, top + 29 - (i % 2), 3, 3, i % 3 ? '#4f8a4a' : '#69a858');
      if (i % 2) p.rect(cx - 12 + i * 3, top + 27, 2, 2, ['#ff8fa8', '#ffd45e', '#ffffff'][i % 3]);
    }
    p.part(t => {
      for (let j = 0; j < 17; j++) {
        const half = 2 + j * 1.15;
        for (let x = -half; x <= half; x++)
          t.put(
            cx + x,
            top - 9 + j,
            Math.abs(x) > half - 3 ? (x < 0 ? '#9a86b8' : '#4a3c60') : (j + 1) % 5 === 0 ? '#4a3c60' : '#6d5a86',
          );
      }
      for (let j = 0; j < 9; j++) {
        const half = j * 1.1;
        t.rect(cx - half, top - 1 + j, half * 2, 1, '#d8c49e');
      }
    });
    p.part(t => t.ell(cx, top + 4, 2, 2, '#ffcf73'), '#7a4a34');
  }
  /* the vane: a goose, who else would sit up there */
  const vx = Math.round(w * (wide ? 0.655 : 0.55));
  p.rect(vx, top - 36, 1, 34, INK);
  p.rect(vx + 1, top - 36, 1, 34, '#8a7a5a');
  p.rect(vx - 8, top - 19, 18, 1, INK);
  p.art(vx - 13, top - 21, ['w.w', 'w.w', 'www', 'w.w'], { w: '#4a3a30' });
  p.art(vx + 12, top - 21, ['eee', 'ee.', 'e..', 'eee'], { e: '#4a3a30' });
  p.part(t =>
    t.art(
      vx - 9,
      top - 46,
      [
        '..ggg...........',
        '.ggkg...........',
        'yyggg...........',
        '..ggg........gg.',
        '...ggg....ggggg.',
        '...gggggggggggg.',
        '...ggggddddggg..',
        '....gggggdggg...',
        '.....ggggggg....',
        '........g.......',
      ],
      { g: '#f2c14a', y: '#ff9d3c', k: INK, d: '#c08c22' },
    ),
  );
  /* gutter, and a pipe down the side */
  p.block(0, top + high - 7, w, 6, '#8d9aa0');
  p.rect(1, top + high - 5, w - 2, 1, '#5f6c74');
  p.h = top + high;
  p.data = p.data.slice(0, p.w * p.h * 4);
  return Object.assign(p, { smoke: { x: Math.round(w * (wide ? 0.8 : 0.76)) + 6, y: 4 } });
}

/* ---- the wall of the ground floor ---- */
export function street(w, h) {
  const p = new Picture(w, h),
    [a, b, c, d] = tones('#dcc59c');
  p.rect(0, 0, w, h, b);
  for (let i = 0; i < (w * h) / 60; i++)
    p.rect(hash(i) * w, hash(i + 700) * h, 1 + hash(i + 3) * 5, 1, i % 2 ? mix(b, a, 0.2) : mix(b, c, 0.6));
  /* where the plaster came off */
  for (const [x, y, s] of [
    [w * 0.93, 20, 7],
    [w * 0.03, h * 0.5, 6],
    [w * 0.62, 12, 5],
  ]) {
    const q = new Picture(26, 20);
    bricks(q, 0, 0, 26, 20, 3);
    for (let j = 0; j < 20; j++)
      for (let i = 0; i < 26; i++)
        if (((i - 13) / (s + 5)) ** 2 + ((j - 10) / s) ** 2 < 0.7 + hash(i * 3 + j) * 0.3)
          p.put(
            x + i - 13,
            y + j - 10,
            '#' + [0, 1, 2].map(k => q.data[(j * 26 + i) * 4 + k].toString(16).padStart(2, '0')).join(''),
          );
  }
  /* corner stones, and a foot of stone */
  for (const right of [0, 1])
    for (let y = 2, i = 0; y < h - 12; y += 11, i++) {
      const wide = i % 2 ? 9 : 14;
      p.block(right ? w - wide - 1 : 1, y, wide, 10, '#c0a67c', a);
    }
  for (let x = 0, i = 0; x < w; x += 20, i++) p.block(x, h - 11, 19, 10, i % 3 ? '#9c8f88' : '#a89a90', '#5a4f54');
  p.rect(0, 0, w, 3, mix(a, INK, 0.3));
  p.rect(0, 3, w, 2, a);
  p.rect(0, 0, 1, h, INK);
  p.rect(w - 1, 0, 1, h, INK);
  p.rect(1, 0, 1, h, d);
  return p;
}

/* ---- the shops: 104 by 118, each with something of its own in the window ---- */
export const SHOP = { w: 104, h: 118 };
const GOODS = {
  dsh(p, x, y) {
    /* a tank, and a cuddly whale nobody bought yet */
    p.glow(x + 24, y + 20, 34, 30, '#5fd0ff', 0.4);
    p.part(
      t => (
        t.rect(x + 4, y + 13, 24, 21, '#3a8fc4'),
        t.rect(x + 4, y + 13, 24, 3, '#a8e4f8'),
        t.rect(x + 4, y + 30, 24, 4, '#e2c890')
      ),
    );
    for (const [a, b] of [
      [8, 29],
      [11, 27],
      [20, 28],
    ])
      p.line(
        [
          [x + a, y + 30],
          [x + a + 1, y + b - 6],
        ],
        '#4fb06a',
      );
    p.art(x + 13, y + 20, ['.oo.o', 'okooo', '.oo.o'], { o: '#ffb23e', k: INK });
    p.art(x + 20, y + 24, ['p.pp', 'pppp', 'p.pp'], { p: '#ff8fb0' });
    for (const [a, b] of [
      [10, 18],
      [12, 23],
      [23, 19],
    ])
      p.put(x + a, y + b, '#d8f6ff');
    p.part(t =>
      t.art(
        x + 33,
        y + 22,
        [
          '...........b.b',
          '...........bbb',
          '..bbbbbb....b.',
          '.bbbbbbbb..bb.',
          'bbbbbbbbbbbbb.',
          'bbkbbbbbbbbb..',
          'bbbbbbbbbbb...',
          'wwwwbbbbbb....',
          '.wwwwbbbb.....',
        ],
        { b: '#4b6cf0', k: INK, w: '#ffffff' },
      ),
    );
    p.wood(x + 30, y + 31, 20, 3, '#a8713f');
  },
  claude(p, x, y) {
    /* pots fresh from the wheel */
    p.glow(x + 25, y + 16, 34, 28, '#ffb870', 0.4);
    p.wood(x + 2, y + 17, 21, 3, '#8a5236');
    for (const [cx, by, s, c] of [
      [8, 17, 4, '#d9785a'],
      [17, 17, 3, '#e8c08a'],
      [36, 34, 8, '#c96a48'],
      [13, 34, 5, '#8fa89a'],
    ])
      p.part(t => {
        const [a, b, d, e] = tones(c);
        t.ell(x + cx, y + by - s, s, s, b);
        t.rect(x + cx - s / 2, y + by - s * 2 - 3, s + 1, 4, b);
        t.rect(x + cx - s / 2 - 1, y + by - s * 2 - 3, s + 3, 1, d);
        t.rect(x + cx - s + 1, y + by - s - 2, 1, 4, e);
        t.rect(x + cx + s - 1, y + by - s - 1, 1, 4, a);
        t.rect(x + cx - s + 1, y + by - s + 1, s * 2 - 1, 1, d);
      });
    for (let i = 0; i < 5; i++)
      p.line(
        [
          [x + 36, y + 14],
          [x + 30 + i * 3, y + 3 + Math.abs(i - 2)],
        ],
        i % 2 ? '#c9a24a' : '#e2c069',
      );
  },
  opencode(p, x, y) {
    /* old machines, still running */
    p.glow(x + 24, y + 18, 34, 28, '#8affb0', 0.28);
    p.block(x + 4, y + 9, 27, 21, '#c9c2b0');
    p.rect(x + 7, y + 12, 21, 14, '#0f1a16');
    for (const [r, l] of [
      [0, 9],
      [1, 14],
      [2, 6],
      [3, 12],
    ])
      p.rect(x + 9, y + 14 + r * 3, l, 1, r % 2 ? '#4aa868' : '#7df0a0');
    p.rect(x + 17, y + 23, 2, 1, '#e0ffe8');
    p.block(x + 8, y + 30, 19, 4, '#a89f8a');
    p.block(x + 36, y + 20, 13, 14, '#6a6472');
    p.rect(x + 38, y + 22, 9, 2, INK);
    for (let i = 0; i < 3; i++) p.rect(x + 38 + i * 3, y + 27, 2, 1, ['#ff6a5a', '#ffd45e', '#7df0a0'][i]);
    p.part(
      t => (
        t.rect(x + 38, y + 12, 9, 7, '#e8e2d2'),
        t.rect(x + 40, y + 12, 5, 3, '#8a8478'),
        t.rect(x + 40, y + 16, 5, 3, '#c0563a')
      ),
    );
  },
  chatgpt(p, x, y) {
    /* small clouds in jars */
    p.glow(x + 24, y + 16, 34, 30, '#b8c8ff', 0.4);
    p.wood(x + 2, y + 16, 22, 3, '#6a5a8a');
    for (const [cx, by, s, c] of [
      [8, 16, 5, '#ffffff'],
      [18, 16, 4, '#ffc8dc'],
      [35, 34, 11, '#aab8f0'],
      [13, 34, 6, '#ffe2a0'],
    ]) {
      p.part(t => {
        t.rect(x + cx - s, y + by - s * 2, s * 2, s * 2, '#5a6a9c');
        t.rect(x + cx - s + 1, y + by - s * 2 - 2, s * 2 - 2, 2, '#c08a4c');
      });
      p.rect(x + cx - s + 1, y + by - s * 2 + 1, 1, s * 2 - 3, '#dfeaff');
      const r = s * 0.42;
      p.ell(x + cx - r, y + by - s * 0.8, r, r, c);
      p.ell(x + cx + r, y + by - s * 0.8, r, r, mix(c, '#5a6a9c', 0.2));
      p.ell(x + cx, y + by - s * 1.1, r * 1.15, r * 1.1, c);
    }
    p.rect(x + 32, y + 21, 1, 2, INK);
    p.rect(x + 37, y + 21, 1, 2, INK);
  },
  windows(p, x, y) {
    /* a window with a view of itself */
    p.glow(x + 24, y + 16, 34, 30, '#9fe0ff', 0.4);
    p.block(x + 3, y + 7, 34, 24, '#3a4250');
    for (let j = 0; j < 20; j++) p.rect(x + 5, y + 9 + j, 30, 1, mix('#4f9fe8', '#b8e4ff', j / 20));
    p.poly(
      [
        [x + 5, y + 28],
        [x + 5, y + 23],
        [x + 13, y + 18],
        [x + 24, y + 22],
        [x + 34, y + 19],
        [x + 34, y + 28],
      ],
      '#5fae5c',
    );
    p.rect(x + 5, y + 26, 30, 3, '#1f2a3c');
    for (let i = 0; i < 4; i++) p.rect(x + 15 + i * 3, y + 27, 2, 1, ['#6fd0ff', '#ffd45e', '#ff8a7a', '#8af0a0'][i]);
    p.part(t => (t.rect(x + 9, y + 12, 13, 9, '#f4f6fa'), t.rect(x + 9, y + 12, 13, 2, '#5b8df0')));
    p.block(x + 15, y + 31, 10, 3, '#2a303c');
    p.part(
      t => (
        t.rect(x + 42, y + 25, 7, 9, '#e8604c'),
        t.rect(x + 42, y + 25, 2, 9, '#ff9a80'),
        t.rect(x + 49, y + 27, 2, 4, '#e8604c')
      ),
    );
    for (const [a, b] of [
      [43, 21],
      [45, 19],
      [44, 17],
    ])
      p.put(x + a, y + b, '#ffffff');
  },
};
export function shop(id, colour) {
  const p = new Picture(SHOP.w, SHOP.h),
    [a, b, c] = tones(colour),
    low = SHOP.h - 8;
  /* the front, in wood */
  p.block(2, 4, 100, low - 4, colour);
  for (const x of [5, 96]) (p.rect(x, 8, 3, low - 12, a), p.rect(x, 8, 1, low - 12, c));
  /* the board for the name, words are put on it by the page */
  p.block(0, 2, 104, 5, mix(colour, '#fff0cf', 0.15));
  p.block(3, 8, 98, 24, mix(colour, INK, 0.62));
  p.rect(5, 10, 94, 1, mix(colour, '#ffe6b0', 0.5));
  p.rect(5, 29, 94, 1, mix(colour, '#ffe6b0', 0.5));
  p.rect(5, 10, 1, 20, mix(colour, '#ffe6b0', 0.5));
  p.rect(98, 10, 1, 20, mix(colour, '#ffe6b0', 0.5));
  /* the window */
  p.block(8, 46, 56, 44, a);
  p.rect(10, 48, 52, 38, mix(colour, '#1c1428', 0.72));
  for (let j = 0; j < 38; j += 1)
    p.rect(10, 48 + j, 52, 1, mix(mix(colour, '#ffe0a0', 0.35), '#2a1c30', Math.min(1, 0.35 + j / 70)));
  GOODS[id](p, 10, 51);
  p.rect(10, 85, 52, 1, INK);
  for (let i = 0; i < 9; i++)
    (p.put(22 - i, 48 + i * 2, '#ffffff70'),
      p.put(22 - i, 49 + i * 2, '#ffffff70'),
      p.put(27 - i, 48 + i * 2, '#ffffff40'),
      p.put(27 - i, 49 + i * 2, '#ffffff40'));
  p.rect(35, 48, 1, 38, a);
  p.block(6, 88, 60, 4, mix(colour, '#fff0cf', 0.2));
  for (const x of [11, 38]) (p.rect(x, 96, 23, 10, a), p.rect(x + 1, 97, 22, 9, mix(b, a, 0.35)), p.rect(x, 106, 24, 1, c));
  /* the door */
  p.block(69, 44, 25, low - 44, mix(colour, INK, 0.3));
  p.block(72, 48, 19, 27, a);
  for (let j = 0; j < 23; j++) p.rect(74, 50 + j, 15, 1, mix('#ffe9a8', '#e8a050', j / 26));
  p.rect(81, 50, 1, 23, a);
  p.rect(74, 61, 15, 1, a);
  p.part(t => (t.rect(76, 55, 11, 6, '#fff6dc'), t.put(81, 53, '#8a5236')), '#5a3a2c');
  p.rect(78, 57, 7, 1, '#c0563a');
  p.rect(78, 59, 5, 1, '#8a7a6a');
  p.rect(74, 80, 15, 22, mix(colour, INK, 0.42));
  p.rect(74, 102, 15, 1, c);
  p.block(90, 77, 2, 4, '#ffd45e');
  /* the awning, over both */
  p.part(t => {
    for (let y = 0; y < 14; y++)
      for (let x = 2 - y * 0.15; x < 102 + y * 0.15; x++) {
        const k = Math.floor(x / 10) % 2,
          col = k ? '#fbf0da' : mix(colour, '#ffffff', 0.12),
          hang = y > 9 && Math.abs((x % 10) - 4.5) > 5.6 - (y - 9) * 1.05;
        if (!hang) t.put(x, 33 + y, y < 2 ? mix(col, '#ffffff', 0.4) : y > 8 ? mix(col, INK, 0.2) : col);
      }
  });
  for (let y = 47; y < 51; y++) for (let x = 8; x < 94; x++) if (y < 49 || (x + y) % 2) p.put(x, y, '#17131c60');
  /* two steps, and a lamp */
  p.block(66, low - 2, 31, 4, '#b8aca4');
  p.block(62, low + 3, 39, 4, '#a4978f');
  p.block(4, low, 58, 3, '#9c8f88');
  return p;
}

/* ---- the sky with everything that grows. ground: where the street is ---- */
export function outside(w, h, mid, half) {
  const p = new Picture(w, h),
    SKY = ['#5fb0da', '#74bfe0', '#8bcde6', '#a3dae9', '#bbe5ea', '#d2eee8', '#e6f4e2'];
  const d = p.data;
  const M = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const cols = SKY.map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)));
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const v = Math.min(6, Math.floor((y / h) * 7 + (M[(y % 4) * 4 + (x % 4)] / 16 - 0.5) * 0.35)),
        c = cols[Math.max(0, v)],
        i = (y * w + x) * 4;
      d[i] = c[0];
      d[i + 1] = c[1];
      d[i + 2] = c[2];
      d[i + 3] = 255;
    }
  /* hills far away, then nearer */
  const ridge = (base, tall, slow, seed, c) => {
    const [a, b, l] = tones(c);
    for (let x = 0; x < w; x++) {
      const y = Math.round(base - tall * (0.5 + 0.5 * Math.sin(x / slow + seed)) - 5 * Math.sin(x / (slow * 0.31) + seed * 3));
      p.rect(x, y, 1, h - y, b);
      p.rect(x, y, 1, 2, l);
      if ((x + y) % 3 === 0) p.rect(x, y + 3, 1, 2, mix(b, l, 0.5));
      if (hash(x + seed) > 0.8) p.rect(x, y + 8 + hash(x + 2) * 50, 2, 1, mix(b, a, 0.3));
    }
  };
  ridge(h - 78, 26, 70, 1, '#9cc9b4');
  ridge(h - 48, 22, 46, 2.6, '#7fb57e');
  ridge(h - 24, 12, 38, 4.4, '#62a05a');
  const tree = (x, y, s, seed, c = '#4a8a4c') => {
    p.part(t => (t.rect(x - 2, y - 16 * s, 4, 16 * s, '#7a5238'), t.rect(x - 2, y - 16 * s, 1, 16 * s, '#a87850')));
    const [a, b, l, e] = tones(c),
      blobs = [];
    for (let i = 0; i < 9; i++)
      blobs.push([
        x + (hash(seed + i) - 0.5) * 30 * s,
        y - 24 * s - hash(seed + i + 20) * 24 * s,
        (7 + hash(seed + i + 40) * 6) * s,
      ]);
    p.part(t => {
      for (const [u, v, r] of blobs) t.ell(u, v, r, r * 0.9, a);
      for (const [u, v, r] of blobs) t.ell(u - 1, v - 1.5, r - 1.5, r * 0.9 - 2, b);
      for (const [u, v, r] of blobs) {
        t.ell(u - r * 0.3, v - r * 0.35, r * 0.5, r * 0.36, l);
        for (let q = 0; q < 5; q++)
          t.rect(u + (hash(seed + q + u) - 0.6) * r * 1.2, v + (hash(q * 3 + v) - 0.5) * r, 2, 1, q % 2 ? e : a);
      }
    }, '#1d3a2a');
  };
  for (let x = 14, i = 0; x < w; x += 34 + hash(i + 3) * 22, i++)
    if (Math.abs(x - mid) > half + 12)
      tree(x, h - 6 - hash(i) * 12, 0.9 + hash(i + 8) * 0.5, i * 13 + 3, i % 3 ? '#4a8a4c' : '#5f9a48');
  /* a fence, and flowers in front of it */
  for (let x = 2; x < w; x += 8) {
    if (Math.abs(x - mid) < half + 4) continue;
    p.rect(x - 1, h - 14, 9, 2, '#d8c8a8');
    p.rect(x - 1, h - 12, 9, 1, '#8a7658');
    p.part(
      t => (t.rect(x, h - 19, 4, 17, '#f2e6cc'), t.rect(x + 3, h - 19, 1, 17, '#c4b08c'), t.rect(x + 1, h - 20, 2, 1, '#f2e6cc')),
      '#6a5a48',
    );
  }
  for (let x = 0; x < w; x += 3) {
    const t = 3 + hash(x) * 4;
    p.line(
      [
        [x, h],
        [x + hash(x + 1) * 3 - 1, h - t],
      ],
      x % 2 ? '#4f8f46' : '#7cb85a',
    );
    if (hash(x + 5) > 0.86)
      p.art(x, h - t - 3, ['.f.', 'fyf', '.f.'], { f: ['#ff8fa8', '#ffffff', '#ffd45e', '#b49af0'][x % 4], y: '#ffb23e' });
  }
  return p;
}
export function cloud(seed) {
  const w = 58 + Math.round(hash(seed) * 34),
    p = new Picture(w, 26),
    n = 6;
  const l = Array.from({ length: n }, (_, i) => [
    8 + ((w - 16) * i) / (n - 1),
    17 - Math.sin((i / (n - 1)) * Math.PI) * 6 + hash(seed + i) * 2,
    5 + Math.sin((i / (n - 1)) * Math.PI) * 4.4 + hash(seed + i * 3) * 1.6,
  ]);
  for (const [x, y, r] of l) p.ell(x, y, r * 1.15, r, '#b4dcee');
  for (const [x, y, r] of l) p.ell(x, y - 1.6, r * 1.1, r - 1.2, '#e2f3f8');
  for (const [x, y, r] of l) p.ell(x - 1, y - 3, r * 0.85, r * 0.68, '#ffffff');
  p.data.fill(0, 21 * w * 4);
  return p;
}
/* what is under the street, a piece that fits to itself on all sides */
export function earth(s = 192) {
  const p = new Picture(s, s);
  p.rect(0, 0, s, s, '#3d2a30');
  const put = (x, y, w, c) => {
    for (let i = 0; i < w; i++) p.put((Math.round(x) + i) % s, ((Math.round(y) % s) + s) % s, c);
  };
  for (let i = 0; i < 420; i++) put(hash(i) * s, hash(i + 900) * s, 1 + hash(i + 5) * 4, i % 3 ? '#37252b' : '#463138');
  for (let i = 0; i < 13; i++) {
    const x = hash(i + 60) * s,
      y = hash(i + 160) * s,
      r = 2 + Math.floor(hash(i + 70) * 3);
    for (let j = -r; j <= r; j++) {
      const half = Math.round(Math.sqrt(1 - (j / (r + 0.6)) ** 2) * (r * 1.7));
      put(x - half - 1 + s, y + j, half * 2 + 2, '#30202a');
      put(x - half + s, y + j, half * 2, j < 0 ? '#57424a' : '#4a363e');
      if (j === -r + 1) put(x - half + 1 + s, y + j, half, '#6a5258');
    }
  }
  return p;
}
/* the edge between the street and what is below it: paving, then roots */
export function kerb(w) {
  const p = new Picture(w, 34);
  for (let i = 0, x = -hash(3) * 10; x < w; i++) {
    const wide = 17 + Math.round(hash(i) * 9);
    p.block(x, 1, wide - 1, 8, ['#a89c98', '#b4a8a2', '#9c908e'][i % 3], '#4a3f46');
    x += wide;
  }
  for (let i = 0, x = -8; x < w; i++) {
    const wide = 24 + Math.round(hash(i + 40) * 14);
    p.block(x, 10, wide - 1, 6, ['#857a7a', '#8f8484', '#7b7072'][i % 3], '#3a3038');
    x += wide;
  }
  p.rect(0, 17, w, 2, '#2a1b21');
  for (let x = 5; x < w; x += 19 + hash(x) * 40) {
    let u = x;
    for (let j = 0; j < 5 + hash(x + 2) * 11; j++) {
      p.put(u, 18 + j, '#8a6248');
      p.put(u + 1, 18 + j, '#5a3d32');
      u += Math.round((hash(x + j) - 0.5) * 2);
    }
  }
  return p;
}
