/* The rooms of the house on the front page, one for each mascot, 134 by 104 pixels. Whoever lives there stands on GROUND. */
import { INK, Picture, hash, mix, tones } from './pixels.js?v=131';

export const ROOM = { w: 134, h: 104, ground: 95 };
const { w: W, h: H } = ROOM,
  WALL = 80;

/* ---- what several of them have ---- */
function shell(p, { wall, skirt, floor, stone }) {
  p.rect(0, 0, W, WALL, wall[0]);
  wall[1]?.(p);
  const [a, b] = tones(floor);
  p.rect(0, WALL, W, H - WALL, b);
  /* a few wide boards that run towards you; stone: slabs instead */
  const seam = mix(b, a, 0.45);
  for (let y = WALL; y < H; y++) {
    const near = (y - WALL) / (H - WALL),
      open = 1 + near * 0.55;
    if (stone && y - WALL === 10) p.rect(0, y, W, 1, seam);
    for (let i = -5; i <= 5; i++) p.put(W / 2 + (i + (stone && y - WALL > 10 ? 0.5 : 0)) * 25 * open, y, seam);
  }
  p.rect(0, WALL, W, 3, mix(b, a, 0.3));
  p.rect(0, WALL - 5, W, 5, tones(skirt)[1]);
  p.rect(0, WALL - 5, W, 1, tones(skirt)[2]);
  p.rect(0, WALL - 1, W, 1, tones(skirt)[0]);
  p.rect(0, WALL, W, 1, INK);
}
/* a shadow under the ceiling */
const dim = (p, strong = 0.5) => p.shade((x, y) => (y < 13 ? strong * 0.6 : 0));
const beam = (p, c) => {
  p.wood(-2, -2, W + 4, 7, c);
};
/* a thing on the floor throws a shadow on it */
const under = (p, x, y, w) => {
  p.rect(x, y, w, 1, '#17131c80');
  p.rect(x + 1, y + 1, w - 2, 1, '#17131c50');
};
function frame(p, x, y, w, h, c, view) {
  p.block(x, y, w, h, c);
  const t = new Picture(w - 4, h - 4);
  view(t);
  p.part(q => q.rect(x + 2, y + 2, w - 4, h - 4, '#000000'), tones(c)[0]);
  for (let j = 0; j < t.h; j++)
    for (let i = 0; i < t.w; i++)
      p.data.set(t.data.subarray((j * t.w + i) * 4, (j * t.w + i) * 4 + 4), ((y + 2 + j) * W + x + 2 + i) * 4);
}
function pane(p, x, y, w, h, c, view) {
  frame(p, x, y, w, h, c, view);
  const [, b, d] = tones(c),
    mx = x + (w >> 1),
    my = y + Math.round(h * 0.45);
  p.rect(mx - 1, y + 2, 2, h - 4, b);
  p.rect(x + 2, my, w - 4, 2, b);
  p.rect(mx - 1, y + 2, 1, h - 4, d);
  p.rect(x + 2, my, w - 4, 1, d);
  p.block(x - 2, y + h, w + 4, 3, c);
}
const lamp = (p, x, y, c, light = '#ffd98a') => {
  p.rect(x, 5, 1, y - 5, INK);
  p.part(t => {
    const [a, b, d] = tones(c);
    for (let j = 0; j < 7; j++) {
      const half = 2 + j;
      t.rect(x - half, y + j, half * 2 + 1, 1, b);
      t.rect(x - half, y + j, 2, 1, d);
      t.rect(x + half - 1, y + j, 2, 1, a);
    }
  });
  p.rect(x - 4, y + 8, 9, 1, '#fff6d8');
  p.rect(x - 2, y + 9, 5, 1, '#fff6d8');
  p.glow(x, y + 12, 46, 52, light, 0.42);
};
const plant = (p, x, y, pot, leaf, tall = 16, seed = 1) => {
  under(p, x - 7, y, 14);
  const [a, b, c, d] = tones(leaf);
  for (let i = 0; i < 7; i++) {
    const lean = (i - 3) * 3.4 + (hash(i + seed) - 0.5) * 2,
      high = tall * (0.75 + hash(i + seed * 7) * 0.35) - Math.abs(i - 3) * 1.6;
    p.part(t => {
      for (let j = 0; j <= high; j++) {
        const u = j / high,
          fat = Math.sin(Math.min(1, u * 1.1) * Math.PI) * 2.6;
        for (let q = -fat; q <= fat; q++) t.put(x + lean * u * u * 1.5 + q, y - 9 - j, q < -1 ? c : q > 1 ? a : b);
        t.put(x + lean * u * u * 1.5, y - 9 - j, i % 2 ? c : d);
      }
    });
  }
  p.part(t => {
    const [e, f, g] = tones(pot);
    for (let j = 0; j < 9; j++) {
      const half = 6 - (j > 2 ? Math.floor((j - 1) / 3) : 0);
      t.rect(x - half, y - 9 + j, half * 2, 1, j === 3 ? e : f);
      t.rect(x - half, y - 9 + j, 2, 1, g);
      t.rect(x + half - 2, y - 9 + j, 2, 1, e);
    }
  });
};
const BOOKS = ['#b8402f', '#d79a35', '#3d6fa3', '#4f8a56', '#7b4f92', '#c96a3a', '#d8c9a0', '#2f7f86'];
const books = (p, x, y, w, seed) => {
  for (let i = 0; i < w;) {
    const c = BOOKS[Math.floor(hash(seed + i) * BOOKS.length)],
      wide = 3 + Math.round(hash(seed + i + 4) * 1.4),
      high = 7 + Math.round(hash(seed + i + 9) * 3);
    if (i + wide > w) break;
    if (hash(seed + i + 77) > 0.1) {
      const [a, b] = tones(c);
      p.rect(x + i, y - high, wide, high, b);
      p.rect(x + i + wide - 1, y - high, 1, high, a);
    }
    i += wide;
  }
};
/* shelves with an open front. rows: what stands on each, drawn by a function that gets x, y of the board and its width */
const shelves = (p, x, y, w, h, c, rows) => {
  under(p, x - 1, y + h + 1, w + 2);
  p.wood(x, y, w, h, c);
  const [a] = tones(c),
    step = (h - 3) / rows.length;
  rows.forEach((fill, i) => {
    const top = Math.round(y + 3 + i * step),
      low = Math.round(y + 3 + (i + 1) * step) - 3;
    p.rect(x + 3, top, w - 6, low - top, mix(a, INK, 0.45));
    p.rect(x + 3, top, w - 6, 2, INK);
    fill(x + 3, low, w - 6);
  });
};
const board = (p, x, y, w, c) => {
  p.rect(x + 3, y + 3, 1, 4, INK);
  p.rect(x + w - 4, y + 3, 1, 4, INK);
  p.wood(x, y, w, 3, c);
};
const rug = (p, cx, w, c, trim) => {
  const [a, b] = tones(c);
  for (let y = 0; y < 13; y++) {
    const half = w / 2 + y * 0.8,
      edge = y < 1 || y > 11;
    p.rect(cx - half, 88 + y, half * 2, 1, edge ? a : b);
    if (!edge) {
      p.rect(cx - half + 2, 88 + y, 2, 1, trim);
      p.rect(cx + half - 4, 88 + y, 2, 1, trim);
      if (y === 2 || y === 10) p.rect(cx - half + 2, 88 + y, half * 2 - 4, 1, trim);
    }
  }
};
const sky = (t, l) => l.forEach((c, i) => t.rect(0, Math.floor((i * t.h) / l.length), t.w, t.h, c));

/* ---- Salty: a wizard's study with a fire that is part of the rock ---- */
function cobble(p) {
  shell(p, {
    wall: [
      '#4a3a4a',
      q => {
        for (const [x, y, w] of [
          [42, 12, 16],
          [44, 60, 20],
          [66, 52, 14],
          [4, 9, 18],
          [50, 68, 12],
          [124, 40, 10],
        ])
          (q.rect(x, y, w, 7, '#54434f'), q.rect(x, y + 7, w, 1, '#3f3140'));
      },
    ],
    skirt: '#3c2f3e',
    floor: '#4b4450',
    stone: true,
  });
  beam(p, '#5b3a2a');
  /* round window: it is always night where he looks out */
  p.part(t => t.ell(67, 27, 13, 13, '#8a6a4c'));
  p.ell(67, 27, 11, 11, INK);
  for (let y = -10; y <= 10; y++)
    for (let x = -10; x <= 10; x++)
      if (x * x + y * y <= 102) p.put(67 + x, 27 + y, y < -3 ? '#1d2350' : y < 4 ? '#2d3270' : '#4a4690');
  p.ell(71, 23, 4, 4, '#fff0c4');
  p.ell(69, 22, 3.4, 3.4, '#1d2350');
  for (const [x, y] of [
    [60, 24],
    [64, 33],
    [74, 31],
  ])
    p.put(x, y, '#fff6d8');
  shelves(p, 5, 18, 34, 59, '#6e4429', [
    (x, y, w) => {
      books(p, x + 1, y, w - 12, 11);
      p.part(t => t.ell(x + w - 6, y - 5, 4, 4, '#6fd0e8'));
      p.put(x + w - 8, y - 7, '#ffffff');
      p.block(x + w - 9, y - 2, 6, 2, '#c99b3e');
    },
    (x, y, w) => {
      for (const [i, c] of [
        [2, '#5fd06a'],
        [10, '#d85fc0'],
        [18, '#ffb23e'],
      ]) {
        p.part(t => {
          t.rect(x + i + 1, y - 9, 2, 3, '#cfe6ee');
          t.ell(x + i + 1.5, y - 4, 3, 3, c);
          t.rect(x + i, y - 5, 1, 2, '#ffffff');
        });
        p.rect(x + i + 1, y - 10, 2, 1, '#8a5a34');
      }
    },
    (x, y, w) => books(p, x + 1, y, w - 2, 31),
  ]);
  /* the fireplace */
  under(p, 84, 81, 46);
  p.block(90, 6, 32, 36, '#5d5564');
  p.block(86, 48, 40, 32, '#6b6272');
  p.part(t => {
    t.ell(106, 64, 13, 11, '#1a1014');
    t.rect(93, 64, 27, 16, '#1a1014');
  });
  p.glow(106, 78, 22, 22, '#ff6a20', 0.9);
  for (let i = 0; i < 9; i++) {
    const x = 97 + i * 2.3,
      high = 7 + hash(i + 5) * 9 - Math.abs(i - 4) * 1.3;
    for (let j = 0; j < high; j++)
      p.rect(
        x - (j < high / 2 ? 1 : 0) + Math.sin(j / 2 + i),
        78 - j,
        j < high / 2 ? 3 : 2,
        1,
        j < high * 0.3 ? '#fff0b0' : j < high * 0.6 ? '#ffb43a' : '#f0601c',
      );
  }
  p.wood(96, 76, 20, 4, '#5a3420');
  p.block(83, 42, 46, 5, '#7c7284');
  for (const [x, h] of [
    [88, 9],
    [93, 6],
  ]) {
    p.part(t => (t.rect(x, 42 - h, 3, h, '#f4e8cc'), t.rect(x + 2, 42 - h, 1, h, '#cdb890')));
    p.rect(x + 1, 39 - h, 1, 2, '#ffd45e');
    p.glow(x + 1, 39 - h, 12, 12, '#ffb84a', 0.6);
  }
  p.part(t =>
    t.art(114, 32, ['.ww.', 'wwww', 'wkwk', 'wwww', '.ww.', 'gggg', 'gggg'], { w: '#e9e2d2', k: '#3a2f3a', g: '#8a3428' }),
  );
  p.glow(106, 82, 60, 34, '#ff8a3a', 0.5);
  dim(p, 0.42);
}

/* ---- Rollo: half jungle, half desk ---- */
function rollo(p) {
  shell(p, {
    wall: [
      '#2f7258',
      q => {
        for (let x = 0; x < W; x += 24) q.rect(x, 0, 12, WALL, '#33785d');
      },
    ],
    skirt: '#7a5236',
    floor: '#a3703f',
  });
  beam(p, '#7a5236');
  pane(p, 49, 14, 32, 30, '#e2d3ae', t => {
    sky(t, ['#8fd2e6', '#b4e4e2', '#d6f0d8']);
    t.ell(7, 24, 9, 8, '#5fa85a');
    t.ell(20, 25, 11, 7, '#4b9150');
    t.ell(5, 8, 3, 1.5, '#ffffff');
  });
  /* the desk: his graph is on the screen */
  under(p, 86, 81, 44);
  p.wood(88, 62, 4, 19, '#8a5c38');
  p.wood(124, 62, 4, 19, '#8a5c38');
  p.wood(108, 62, 16, 13, '#96653f');
  p.rect(108, 68, 16, 1, '#5b3a24');
  p.rect(115, 65, 3, 1, '#ffd45e');
  p.rect(115, 71, 3, 1, '#ffd45e');
  p.wood(84, 58, 48, 4, '#b07a4a');
  p.block(105, 54, 8, 4, '#4b5160');
  p.block(92, 31, 35, 23, '#4b5160');
  p.rect(94, 33, 31, 18, '#16202b');
  const node = (x, y, w, h, c) => (p.rect(x, y, w, h, '#33424f'), p.rect(x, y, w, 2, c));
  p.line(
    [
      [103, 38],
      [107, 38],
      [108, 43],
      [111, 43],
    ],
    '#ffd45e',
  );
  p.line(
    [
      [103, 46],
      [107, 46],
      [108, 44],
      [111, 44],
    ],
    '#7fd858',
  );
  p.line(
    [
      [119, 41],
      [121, 41],
      [121, 47],
    ],
    '#ff8fc0',
  );
  node(96, 35, 7, 6, '#7fd858');
  node(96, 43, 7, 6, '#5fc8e8');
  node(111, 39, 8, 8, '#d79aff');
  node(118, 47, 6, 3, '#ff8fc0');
  p.glow(109, 42, 34, 26, '#7ff0c0', 0.25);
  p.part(t => (t.rect(87, 53, 4, 5, '#e85f5f'), t.rect(87, 53, 1, 5, '#ff9a8a'), t.put(91, 55, '#e85f5f')));
  /* a big green corner */
  plant(p, 14, 82, '#c4643c', '#4f9f4a', 34, 3);
  /* the branch across the room, and what hangs from it */
  p.part(t => {
    for (let x = 0; x < W; x++) {
      const y = 9 + Math.round(1.5 * Math.sin(x / 13));
      t.rect(x, y, 1, 4, '#6e4a30');
      t.put(x, y, '#9a6d48');
      t.put(x, y + 3, '#4a3022');
    }
  });
  for (let i = 0; i < 6; i++) {
    const x = 8 + i * 23 + hash(i) * 5,
      long = i % 3 === 1 ? 15 + hash(i + 3) * 10 : 5 + hash(i + 8) * 5;
    for (let j = 0; j < long; j++) {
      const at = x + Math.sin(j / 4 + i) * 1.4;
      p.put(at, 13 + j, '#2f6a35');
      if (j % 3 === 1) p.part(t => t.rect(at + (j % 2 ? 1 : -3), 13 + j, 2, 2, j % 2 ? '#7cc45a' : '#5aa848'), '#1d4527');
    }
  }
  p.glow(64, 26, 60, 60, '#f4ffc8', 0.3);
  dim(p, 0.38);
}

/* ---- Bruno: a bath house with all the time in the world ---- */
function bruno(p) {
  shell(p, {
    wall: [
      '#c08a58',
      q => {
        for (let x = 16; x < W; x += 24) {
          q.rect(x, 0, 1, WALL, '#a8744a');
        }
      },
    ],
    skirt: '#8a5736',
    floor: '#b8875a',
  });
  beam(p, '#7d4c30');
  /* the paper window, open on the mountain */
  frame(p, 44, 15, 56, 38, '#7d4c30', t => {
    sky(t, ['#f6b98a', '#f8cfa0', '#fbe3bd']);
    t.ell(38, 12, 6, 6, '#fff6dc');
    t.poly(
      [
        [4, 34],
        [22, 9],
        [27, 9],
        [46, 34],
      ],
      '#7f7bb0',
    );
    t.poly(
      [
        [17, 16],
        [22, 9],
        [27, 9],
        [32, 16],
        [29, 14],
        [26, 18],
        [23, 14],
        [20, 17],
      ],
      '#fdf6f0',
    );
    for (let i = 0; i < 9; i++) t.ell(i * 7, 34, 6, 5 + hash(i) * 4, i % 2 ? '#5d8a62' : '#4b7a58');
  });
  for (const x of [46, 83]) {
    p.rect(x, 17, 15, 34, '#fdf0d6');
    for (const i of [0, 7, 14]) p.rect(x + i, 17, 1, 34, '#9a6844');
    for (let j = 0; j <= 2; j++) p.rect(x, 17 + j * 16.8, 15, 1, '#9a6844');
  }
  p.glow(72, 34, 52, 44, '#ffd9a0', 0.4);
  /* paper lantern */
  p.rect(21, 5, 1, 7, INK);
  p.part(t => {
    t.ell(21, 21, 8, 9, '#e8583c');
    t.ell(19, 19, 5, 6, '#ff8a5c');
    for (let j = 0; j < 5; j++) t.rect(13, 14 + j * 3.6, 17, 1, '#b83a2c');
    t.rect(18, 11, 7, 2, '#33242a');
    t.rect(18, 30, 7, 2, '#33242a');
  });
  p.rect(21, 33, 1, 4, '#ffd45e');
  p.glow(21, 22, 32, 32, '#ff9a5a', 0.55);
  /* crate of yuzu, a stool with a bucket, bamboo */
  under(p, 8, 83, 28);
  p.wood(9, 69, 26, 14, '#a8713f', 5);
  for (let i = 0; i < 5; i++)
    p.part(t => (t.ell(12 + i * 5, 67 - (i % 2) * 2, 3, 3, '#f2b632'), t.put(11 + i * 5, 65 - (i % 2) * 2, '#fff0a8')));
  p.part(t => t.rect(19, 72, 6, 6, '#f7e6c4'));
  p.ell(21.5, 74.5, 2, 2, '#f2b632');
  for (let i = 0; i < 3; i++) {
    const x = 108 + i * 8,
      top = 14 + hash(i) * 14;
    p.part(t => {
      t.rect(x, top, 3, 68 - top, '#6fae58');
      t.rect(x, top, 1, 68 - top, '#a4d67a');
      for (let y = top + 6; y < 66; y += 10) t.rect(x, y, 3, 1, '#3f7a42');
    });
    for (let j = 0; j < 2; j++) {
      const y = top + 5 + j * 18,
        s = j % 2 ? 1 : -1;
      p.part(
        t =>
          t.poly(
            [
              [x + 1 + s * 2, y],
              [x + 1 + s * 7, y + 2],
              [x + 1 + s * 8, y + 5],
              [x + 1 + s * 3, y + 2],
            ],
            j % 2 ? '#8cc868' : '#5a9a4c',
          ),
        '#2a5230',
      );
    }
  }
  under(p, 104, 83, 27);
  p.block(105, 68, 25, 15, '#5a6f86');
  p.rect(105, 72, 25, 1, '#8fa8bd');
  p.ell(117, 77, 3, 3, '#8fa8bd');
  dim(p, 0.4);
}

/* ---- Gus: everything in here belongs to somebody else ---- */
function gus(p) {
  shell(p, {
    wall: [
      '#7fa9b8',
      q => {
        for (let x = 0; x < W; x += 24) q.rect(x, 0, 12, WALL, '#87b1bf');
      },
    ],
    skirt: '#f0e6d2',
    floor: '#8d6a4c',
  });
  beam(p, '#e9dcc2');
  pane(p, 50, 14, 34, 32, '#f6eeda', t => {
    sky(t, ['#a8dcee', '#c6ecf2', '#e2f6ee']);
    t.ell(8, 26, 10, 8, '#7fbf6a');
    t.ell(24, 27, 11, 8, '#68ab5c');
    for (let i = 0; i < 6; i++) (t.rect(2 + i * 5, 20, 2, 9, '#e8dcc0'), t.rect(0, 23, 30, 1, '#e8dcc0'));
  });
  for (const [x, s] of [
    [46, 1],
    [78, -1],
  ])
    p.part(t => {
      for (let j = 0; j < 38; j++) {
        const w = 10 - Math.round(3 * Math.sin((j / 38) * Math.PI));
        const at = s > 0 ? x : x + 10 - w;
        t.rect(at, 12 + j, w, 1, '#d8655a');
        t.put(at + 3, 12 + j, '#ef8a78');
        t.put(at + w - 1, 12 + j, '#a8423f');
      }
    });
  p.wood(42, 9, 50, 3, '#c99b5a');
  /* a poster that is about him, and he is proud of it */
  p.part(t => t.rect(12, 14, 25, 33, '#efdcae'));
  p.rect(12, 14, 25, 1, '#fff2cc');
  p.rect(36, 14, 1, 33, '#c4a870');
  p.art(
    13,
    17,
    [
      'w.w.www.ww..www.www.ww.',
      'w.w.w.w.w.w..w..w...w.w',
      'w.w.www.w.w..w..ww..w.w',
      'www.w.w.w.w..w..w...w.w',
      'w.w.w.w.w.w..w..www.ww.',
    ],
    { w: '#7a4a30' },
  );
  p.rect(17, 24, 15, 14, '#c9e0de');
  p.part(
    t =>
      t.art(
        19,
        26,
        [
          '..www......',
          '.wwkw......',
          'oowww......',
          '..www......',
          '..www...w..',
          '..wwwwwwww.',
          '..wwwwwwww.',
          '...wwwwww..',
          '....o.o....',
        ],
        { w: '#ffffff', k: '#17131c', o: '#ff9d3c' },
      ),
    '#5a7a80',
  );
  p.rect(16, 41, 17, 1, '#7a4a30');
  /* the heap: a sign, a cone, a bell, a boot, a gnome */
  under(p, 90, 82, 40);
  p.wood(120, 38, 3, 44, '#a87b4c');
  p.part(t => {
    t.poly(
      [
        [121, 24],
        [131, 34],
        [121, 44],
        [111, 34],
      ],
      '#ffcc3a',
    );
    t.poly(
      [
        [121, 27],
        [128, 34],
        [121, 41],
        [114, 34],
      ],
      '#ffdc6a',
    );
  });
  p.part(t => t.art(117, 30, ['.kk....', 'kkk....', '.kk..k.', '.kkkkk.', '..kkk..', '..k.k..'], { k: '#2b2233' }), '#ffdc6a');
  p.part(t => {
    for (let j = 0; j < 20; j++)
      t.rect(98 - j * 0.3, 60 + j, 3 + j * 0.6, 1, (j > 5 && j < 9) || (j > 13 && j < 17) ? '#ffffff' : '#f0702c');
    t.rect(90, 80, 19, 2, '#d85a1c');
  });
  p.part(t =>
    t.art(
      113,
      68,
      [
        '.rr...',
        '.rrr..',
        'rrrrr.',
        'fffff.',
        'fkfkf.',
        'wwwww.',
        'wwwww.',
        '.www..',
        'bbbbb.',
        'bbbbb.',
        'bbbbb.',
        'nn.nn.',
        'nn.nn.',
      ],
      { r: '#d6453d', f: '#f4c4a0', k: '#17131c', w: '#ffffff', b: '#3f6fb0', n: '#6b4228' },
    ),
  );
  /* his nest is a suitcase */
  under(p, 5, 84, 38);
  p.block(6, 67, 35, 16, '#9a5c3c');
  p.rect(12, 67, 3, 16, '#6a3c28');
  p.rect(32, 67, 3, 16, '#6a3c28');
  p.rect(12, 74, 3, 2, '#ffd45e');
  p.rect(32, 74, 3, 2, '#ffd45e');
  p.part(t => t.rect(19, 71, 8, 6, '#e9d8b0'));
  p.rect(20, 73, 6, 1, '#d6453d');
  p.part(t => {
    t.ell(23, 66, 19, 6, '#b8923f');
    for (let i = 0; i < 14; i++) {
      const x = 5 + hash(i) * 34,
        y = 66 - hash(i + 40) * 5.5 * Math.sin((Math.min(33, x - 4) / 35) * Math.PI);
      t.line(
        [
          [x, y],
          [x + 4 + hash(i + 9) * 3, y - 2 + hash(i + 2) * 4],
        ],
        ['#e2c069', '#f2da92', '#cfa550'][i % 3],
      );
    }
  });
  p.block(6, 67, 35, 3, '#b8714c');
  p.glow(67, 34, 60, 50, '#e8fbff', 0.32);
  dim(p, 0.34);
}

/* ---- Moby: below deck ---- */
function moby(p) {
  shell(p, {
    wall: [
      '#2f5f8c',
      q => {
        for (const y of [27, 54]) (q.rect(0, y, W, 1, '#244c72'), q.rect(0, y + 1, W, 1, '#3b709c'));
      },
    ],
    skirt: '#8a6a3c',
    floor: '#7a5a42',
  });
  /* pipes along the ceiling */
  for (const [y, c] of [[5, '#b87a3a']]) {
    const [a, b, d, e] = tones(c);
    p.rect(0, y - 1, W, 1, INK);
    p.rect(0, y, W, 5, b);
    p.rect(0, y + 1, W, 1, e);
    p.rect(0, y, W, 1, d);
    p.rect(0, y + 4, W, 1, a);
    p.rect(0, y + 5, W, 1, INK);
    for (let x = 20 + y * 2; x < W; x += 48) p.block(x, y - 1, 4, 7, c);
  }
  const hole = (cx, cy, r, seed) => {
    p.part(t => (t.ell(cx, cy, r, r, '#b88a3c'), t.ell(cx - 0.6, cy - 0.6, r - 1, r - 1, '#e0b65c')));
    p.ell(cx, cy, r - 3, r - 3, INK);
    for (let y = -r; y <= r; y++)
      for (let x = -r; x <= r; x++)
        if (x * x + y * y < (r - 4) ** 2) p.put(cx + x, cy + y, y < -r / 3 ? '#4fb0d0' : y < r / 4 ? '#3892bc' : '#2873a0');
    const fx = cx - 4 + (seed % 3) * 2,
      fy = cy + (seed % 2 ? 2 : -2);
    p.art(fx, fy, ['.ff.f', 'fkfff', '.ff.f'], { f: seed % 2 ? '#ffb23e' : '#ff8fa0', k: '#17131c' });
    p.line(
      [
        [cx - r / 2, cy - r / 3],
        [cx - r / 5, cy - r / 1.7],
      ],
      '#d8f6ff',
    );
    p.rect(cx + r / 3, cy - 3, 1, 1, '#d8f6ff');
    p.rect(cx + r / 3 - 1, cy + 2, 1, 1, '#d8f6ff');
    p.glow(cx, cy, r * 2.6, r * 2.6, '#6fd8ff', 0.3);
  };
  hole(58, 34, 16, 1);
  /* the wheel */
  p.wood(107, 54, 6, 28, '#6b4228');
  p.part(t => {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.2;
      for (let q = 3; q < 19; q++)
        (t.put(110 + Math.cos(a) * q, 42 + Math.sin(a) * q, '#c08a4c'),
          t.put(111 + Math.cos(a) * q, 42 + Math.sin(a) * q, '#94622f'));
    }
    for (let a = 0; a < 6.3; a += 0.04)
      for (const [r, c] of [
        [11, '#dba868'],
        [12, '#b07a40'],
        [13, '#855328'],
      ])
        t.put(110 + Math.cos(a) * r, 42 + Math.sin(a) * r, c);
    t.ell(110.5, 42, 3, 3, '#e8c05a');
  });
  p.put(109, 41, '#fff6c8');
  /* a chest: what you lost is in it, or in him */
  under(p, 4, 84, 36);
  p.wood(5, 68, 34, 15, '#8a5230', 6);
  p.part(t => {
    t.rect(6, 60, 32, 7, '#33201a');
    t.ell(22, 60, 17, 7, '#9a6038');
    t.rect(5, 60, 34, 1, '#6b3d22');
    t.ell(20, 57, 10, 2, '#bd8050');
  });
  p.rect(6, 62, 32, 6, '#2a1a18');
  for (let i = 0; i < 9; i++) {
    const x = 8 + i * 3.4;
    p.part(t => t.rect(x, 65 - hash(i) * 4, 2, 2, i % 4 === 2 ? '#7fe0d0' : '#ffd45e'), '#8a5c14');
  }
  for (const x of [8, 33]) p.rect(x, 68, 3, 15, '#c99b3e');
  p.block(19, 68, 6, 6, '#e8c05a');
  p.rect(21, 70, 2, 3, INK);
  dim(p, 0.42);
  p.glow(56, 92, 60, 14, '#6fd8ff', 0.22);
}

/* ---- Brick: he is still building it ---- */
function brick(p) {
  shell(p, {
    wall: [
      '#e2c69a',
      q => {
        /* the plaster only got this far */
        const c = ['#b85c40', '#c0654a', '#b85c40', '#b2563c'];
        for (let r = 0; r < 14; r++)
          for (let i = -1; i < 14; i++) {
            const x = i * 11 + (r % 2) * 5,
              y = r * 6,
              edge = 30 - r * 3.4 + hash(r) * 7;
            if (x > edge) continue;
            const k = c[Math.floor(hash(r * 7 + i * 3) * 4)];
            q.rect(x - 1, y - 1, 12, 7, '#8f7a68');
            q.rect(x, y, 10, 5, k);
          }
      },
    ],
    skirt: '#9a6a48',
    floor: '#a8896a',
    stone: true,
  });
  beam(p, '#8a5a3a');
  /* the plan */
  p.part(t => t.rect(46, 15, 36, 25, '#2f63a0'));
  p.line(
    [
      [56, 36],
      [56, 25],
      [64, 19],
      [72, 25],
      [72, 36],
      [56, 36],
    ],
    '#e6f2ff',
  );
  p.line(
    [
      [62, 36],
      [62, 30],
      [66, 30],
      [66, 36],
    ],
    '#e6f2ff',
  );
  /* the oven */
  under(p, 86, 82, 44);
  p.part(t => {
    t.ell(108, 62, 20, 23, '#b85c3e');
    t.rect(88, 62, 41, 20, '#b85c3e');
  });
  for (let y = 48; y < 82; y += 8)
    for (let x = 86; x < 130; x++) {
      const inside = ((x - 108) / 20) ** 2 + (Math.min(0, y - 62) / 23) ** 2 < 0.96;
      if (inside) {
        p.put(x, y, '#9c4c36');
      }
    }
  p.block(103, 27, 11, 13, '#9a4a34');
  p.part(t => {
    t.ell(108, 68, 11, 10, '#22100f');
    t.rect(97, 68, 23, 13, '#22100f');
  }, '#6a6070');
  p.glow(108, 80, 17, 20, '#ff7a2a', 1);
  for (let i = 0; i < 7; i++)
    for (let j = 0; j < 5 + hash(i) * 6 - Math.abs(i - 3); j++)
      p.rect(100 + i * 2.5, 79 - j, 2, 1, j < 3 ? '#fff0b0' : j < 5 ? '#ffb43a' : '#f0601c');
  p.block(94, 80, 29, 3, '#6a6070');
  p.glow(108, 84, 54, 34, '#ffa050', 0.42);
  under(p, 5, 84, 32);
  for (let r = 0; r < 5; r++)
    for (let i = 0; i < 4 - (r > 2 ? r - 2 : 0); i++)
      p.block(6 + i * 8 + (r % 2) * 3 - (r % 2 ? 1 : 0), 79 - r * 5, 7, 4, ['#c4633f', '#b4553a', '#d57a55'][(r + i) % 3]);
  p.part(
    t => (
      t.poly(
        [
          [28, 57],
          [36, 60],
          [29, 62],
        ],
        '#b8c2cc',
      ),
      t.rect(24, 58, 4, 2, '#8a5a3a')
    ),
  );
  lamp(p, 64, 5, '#4d6a72');
  dim(p, 0.36);
}

/* ---- Nimbo: where the cloud really is ---- */
function nimbo(p) {
  shell(p, {
    wall: [
      '#574f96',
      q => {
        for (const [x, y] of [
          [42, 58],
          [96, 14],
          [112, 22],
        ])
          (q.ell(x, y, 7, 3, '#625aa4'), q.ell(x + 5, y - 2, 5, 3, '#625aa4'));
      },
    ],
    skirt: '#3f3a72',
    floor: '#6a5f8a',
    stone: true,
  });
  beam(p, '#3f3a72');
  pane(p, 48, 15, 38, 33, '#d8d4f0', t => {
    sky(t, ['#5a4a94', '#a8608c', '#e8886a', '#fbc27c']);
    t.ell(22, 21, 6, 6, '#fff0b8');
    for (let i = 0; i < 8; i++) {
      const h = 5 + hash(i + 2) * 9;
      t.rect(i * 5, t.h - h, 5, h, '#3f3266');
      for (let j = 0; j < h - 2; j += 4)
        if (hash(i * 5 + j) > 0.6) t.rect(i * 5 + 1 + (j % 2) * 2, t.h - h + 1 + j, 1, 1, '#ffd98a');
    }
    t.ell(8, 7, 5, 2, '#d69ab0');
    t.ell(12, 6, 4, 2, '#e8b0bc');
  });
  p.glow(67, 34, 48, 44, '#ffb088', 0.34);
  /* racks */
  under(p, 4, 82, 36);
  for (const [x, seed] of [
    [5, 1],
    [23, 40],
  ]) {
    p.block(x, 26, 16, 56, '#3a4058');
    for (let r = 0; r < 5; r++) {
      const y = 30 + r * 10;
      p.rect(x + 2, y, 12, 7, '#1c2032');
      for (let i = 0; i < 2; i++) {
        const c = ['#5df08a', '#5df08a', '#5bc8ff', '#ffc04d', '#ff6a7a'][Math.floor(hash(seed + r * 3 + i) * 5)];
        p.rect(x + 7 + i * 3, y + 3, 2, 2, c);
      }
    }
    p.glow(x + 11, 54, 18, 34, '#5de0c0', 0.22);
  }
  /* the old machine */
  under(p, 90, 81, 40);
  p.wood(93, 64, 4, 18, '#7a5f8a');
  p.wood(124, 64, 4, 18, '#7a5f8a');
  p.wood(89, 60, 42, 4, '#9a7cab');
  p.block(96, 34, 30, 26, '#d8cfb8');
  p.block(99, 37, 24, 17, '#8f866f');
  p.rect(100, 38, 22, 15, '#132a4a');
  p.art(104, 41, ['.w....w.', '.w....w.', '........', 'w......w', '.wwwwww.'], { w: '#9fe8ff' });
  p.rect(118, 56, 4, 2, '#6fe06a');
  p.rect(99, 56, 9, 2, '#a89d84');
  p.glow(111, 46, 34, 30, '#6fc0ff', 0.36);
  /* umbrellas for guests: it does rain in here */
  under(p, 46, 83, 12);
  for (const [x, c, l] of [[51, '#e8586a', 0]]) {
    p.part(t => {
      for (let j = 0; j < 17; j++)
        t.rect(x + (l * (16 - j)) / 8 - (j < 12 ? 1 : 0), 57 + j, j < 12 ? 3 : 1, 1, j % 5 ? c : tones(c)[2]);
    });
    p.line(
      [
        [x + l * 2, 56],
        [x + l * 2, 53],
        [x + l * 2 + 2, 53],
      ],
      '#8a5a3a',
    );
  }
  p.part(
    t => (
      t.rect(45, 70, 13, 13, '#b8784a'),
      t.rect(45, 70, 2, 13, '#dca06a'),
      t.rect(56, 70, 2, 13, '#7a4a2c'),
      t.rect(45, 73, 13, 1, '#7a4a2c')
    ),
  );
  dim(p, 0.42);
}

/* ---- Nook: a house in a house, and very tidy ---- */
function nook(p) {
  shell(p, {
    wall: [
      '#c9c0aa',
      q => {
        for (let x = 0; x < W; x += 24) q.rect(x, 0, 12, 52, '#d1c9b4');
        q.rect(0, 52, W, 30, '#6d7f7a');
        q.rect(0, 52, W, 2, '#93a69c');
        q.rect(0, 54, W, 1, '#4b5b58');
      },
    ],
    skirt: '#8b9d94',
    floor: '#9a7a5a',
  });
  beam(p, '#6d5a48');
  /* family */
  const kin = [
    [52, 16, '#d9785a', '#f2e2be'],
    [72, 16, '#5f8fb0', '#e8d0a8'],
  ];
  for (const [x, y, roof, wall] of kin)
    frame(p, x, y, 14, 14, '#a8804e', t => {
      t.rect(0, 0, 10, 10, '#a9cbd0');
      t.rect(0, 8, 10, 2, '#7fae72');
      t.poly(
        [
          [1, 4],
          [5, 1],
          [8, 4],
        ],
        roof,
      );
      t.rect(2, 4, 6, 5, wall);
      t.rect(4, 6, 2, 3, '#5b4030');
    });
  /* grandfather clock */
  under(p, 9, 82, 20);
  p.wood(12, 24, 14, 58, '#7a4a2e');
  p.wood(9, 20, 20, 5, '#8f5a38');
  p.wood(9, 76, 20, 6, '#8f5a38');
  p.part(t => t.ell(18.5, 33, 5.5, 5.5, '#f8efd8'));
  p.line(
    [
      [18, 33],
      [18, 30],
    ],
    INK,
  );
  p.line(
    [
      [18, 33],
      [21, 34],
    ],
    INK,
  );
  p.rect(15, 43, 8, 28, '#2a1a18');
  p.rect(18, 43, 1, 18, '#c99b3e');
  p.part(t => t.ell(18.5, 63, 2.5, 2.5, '#ffd45e'), '#6b4a18');
  p.rect(15, 43, 1, 28, '#6a5148');
  /* armchair */
  under(p, 32, 84, 28);
  p.part(t => {
    const [a, b, c] = tones('#b85a4a');
    t.rect(36, 56, 20, 24, b);
    t.ell(46, 57, 10, 5, b);
    t.rect(37, 54, 3, 18, c);
    t.rect(53, 57, 3, 22, a);
  });
  p.part(
    t => (
      t.rect(32, 68, 6, 14, '#c86a56'),
      t.rect(32, 68, 6, 2, '#e08a70'),
      t.rect(54, 68, 6, 14, '#a84f42'),
      t.rect(54, 68, 6, 2, '#d07a64')
    ),
  );
  p.part(t => (t.rect(38, 71, 16, 5, '#d67a64'), t.rect(38, 71, 16, 1, '#f0a088'), t.rect(38, 76, 16, 6, '#94443a')));
  p.part(t => t.rect(42, 63, 8, 6, '#e8c05a'));
  /* the terminal on its table, and a floor lamp */
  under(p, 88, 82, 28);
  p.wood(90, 66, 3, 16, '#8a5c38');
  p.wood(110, 66, 3, 16, '#8a5c38');
  p.wood(87, 62, 29, 4, '#a87148');
  p.block(90, 41, 23, 21, '#53565e');
  p.rect(92, 43, 19, 14, '#0d1a14');
  for (const [y, w, c] of [
    [46, 9, '#6fe08a'],
    [49, 13, '#4aa868'],
    [52, 5, '#6fe08a'],
  ])
    p.rect(94, y, w, 1, c);
  p.rect(108, 59, 2, 1, '#6fe08a');
  p.glow(101, 50, 28, 24, '#6fe08a', 0.32);
  p.rect(125, 38, 2, 42, '#3a3038');
  p.rect(125, 38, 1, 42, '#7a6a68');
  p.block(120, 80, 12, 3, '#4a3f46');
  p.part(t => {
    for (let j = 0; j < 12; j++) {
      const half = 4 + j * 0.45;
      t.rect(126 - half, 26 + j, half * 2, 1, '#f6dca0');
      t.rect(126 - half, 26 + j, 2, 1, '#fff6d8');
      t.rect(126 + half - 2, 26 + j, 2, 1, '#cfa765');
    }
  });
  p.glow(126, 40, 46, 46, '#ffd68a', 0.55);
  rug(p, 72, 56, '#5a7a86', '#e8d6a8');
  dim(p, 0.36);
}

export const ROOMS = { cobble, rollo, bruno, gus, moby, brick, nimbo, nook };
export function room(id) {
  const p = new Picture(W, H);
  ROOMS[id](p);
  return p;
}

/* ---- in the cellar: a workshop, with somebody half finished on the easel ---- */
export function workshop() {
  const p = new Picture(W, H);
  shell(p, {
    wall: [
      '#5d4a48',
      q => {
        for (const [x, y, w] of [
          [52, 18, 15],
          [4, 8, 20],
          [56, 48, 18],
          [54, 68, 12],
          [20, 70, 16],
        ])
          (q.rect(x, y, w, 7, '#6a5552'), q.rect(x, y + 7, w, 1, '#4a3a3b'));
      },
    ],
    skirt: '#4a3a3a',
    floor: '#8a6a50',
  });
  beam(p, '#6b4630');
  /* tools on a board */
  p.wood(7, 17, 40, 24, '#a87b4c', 8);
  for (const [x, c, w] of [
    [12, '#d6453d', 3],
    [19, '#5b9dff', 2],
    [26, '#7fd858', 3],
    [33, '#ffd45e', 2],
  ]) {
    p.part(
      t => (
        t.rect(x, 26, w, 10, '#e2c69a'),
        t.rect(x, 26, 1, 10, '#fff0cf'),
        t.rect(x, 21, w, 5, '#b8c2cc'),
        t.rect(x, 19, w, 3, c)
      ),
    );
  }
  p.part(
    t => (
      t.line(
        [
          [39, 21],
          [39, 35],
          [44, 35],
          [39, 21],
        ],
        '#ffd45e',
      ),
      t.line(
        [
          [40, 26],
          [40, 34],
        ],
        '#ffd45e',
      )
    ),
  );
  /* pots of paint */
  board(p, 7, 52, 40, '#7a5236');
  ['#7fd858', '#ff8fb0', '#5b9dff', '#ffc04d', '#d79aff'].forEach((c, i) => {
    p.block(9 + i * 8, 45, 5, 7, '#b8c2cc');
    p.rect(9 + i * 8, 47, 5, 3, c);
    p.rect(9 + i * 8, 44, 5, 1, c);
    if (i % 2) p.rect(10 + i * 8, 48, 1, 4, c);
  });
  /* the desk with the plans */
  under(p, 5, 82, 46);
  p.wood(8, 66, 4, 16, '#8a5c38');
  p.wood(43, 66, 4, 16, '#8a5c38');
  p.wood(4, 62, 47, 4, '#b07a4a');
  p.part(t => (t.rect(10, 60, 20, 2, '#fff6dc'), t.rect(32, 57, 3, 5, '#5b9dff'), t.rect(36, 59, 8, 3, '#e8586a')));
  /* the easel */
  under(p, 84, 84, 44);
  p.part(
    t => (
      t.line(
        [
          [94, 28],
          [86, 84],
        ],
        '#a8713f',
      ),
      t.line(
        [
          [95, 28],
          [87, 84],
        ],
        '#8a5630',
      ),
      t.line(
        [
          [119, 28],
          [127, 84],
        ],
        '#a8713f',
      ),
      t.line(
        [
          [118, 28],
          [126, 84],
        ],
        '#8a5630',
      ),
      t.rect(105, 14, 3, 12, '#a8713f')
    ),
  );
  p.block(84, 20, 45, 44, '#fbf4e2');
  for (let i = 1; i < 9; i++) (p.rect(84 + i * 5, 21, 1, 42, '#e2d6bc'), p.rect(85, 20 + i * 5, 43, 1, '#e2d6bc'));
  const art = ['..kkkk..', '.krrrrk.', 'krwrrwrk', 'krrrrrrk', '.kkkkkk.', '..kcck..', '..k..k..'],
    pal = { k: '#3a2630', r: '#e8586a', w: '#ffffff', c: '#ffe2c0' };
  art.forEach((r, j) =>
    [...r].forEach((k, i) => pal[k] && (j < 5 || i < 4) && p.rect(85 + i * 5 + (i ? 0 : 0), 26 + j * 5, 4, 4, pal[k])),
  );
  p.wood(80, 64, 53, 4, '#8a5c38');
  p.part(t => (t.rect(90, 61, 9, 2, '#e2c69a'), t.rect(99, 61, 3, 2, '#e8586a')));
  lamp(p, 66, 12, '#c0563a');
  dim(p, 0.5);
  return p;
}
