/* The still pictures of the panel's stage: the landscape (the one of plugin/src/stage.js), words in pixel letters, a coin.
   Each gives { w, h, px } in drawn pixels. */
import { LETTERS } from './letters.js';
import { ink } from './page.js';

const LOW = 9; // how high the ground is
const LAND = {
  winter: { far: '#a5d0e4', near: '#7fb8a4', tree: '#3f7f63', cap: '#ffffff', top: '#ffffff', low: '#dcebf5', dots: '#c5dcec' },
  spring: { far: '#a9d6cf', near: '#86c48a', tree: '#4d9a5c', cap: '#f6b9cf', top: '#a4d67a', low: '#8cc466', dots: '#fdf0f5' },
  summer: { far: '#9fd0c9', near: '#6fb36f', tree: '#3c8a4c', cap: '#5aa85c', top: '#93cb62', low: '#7bb851', dots: '#ffe27a' },
  autumn: { far: '#d9c3a8', near: '#c99a5e', tree: '#b4602f', cap: '#e08a3a', top: '#d8b36a', low: '#c79c54', dots: '#b4602f' },
};
const NIGHT = {
  winter: { far: '#2e2856', near: '#251f47', tree: '#173336', cap: '#e4e8ff', top: '#c9d0f2', low: '#aab3df', dots: '#e4e8ff' },
  spring: { far: '#2e2856', near: '#24303f', tree: '#1d4038', cap: '#8d6a94', top: '#3f6a4c', low: '#345a42', dots: '#b9a3cc' },
  summer: { far: '#2e2856', near: '#213245', tree: '#173a34', cap: '#255244', top: '#386447', low: '#2e553d', dots: '#d9cf7a' },
  autumn: { far: '#35284f', near: '#3b2a3f', tree: '#58301f', cap: '#8a5230', top: '#6b5237', low: '#5a442f', dots: '#a5683a' },
};
const seasonOf = d =>
  ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'winter'][
    d.getMonth()
  ];

const sheet = (w, h) => {
  const px = new Uint32Array(w * h);
  return {
    box(colour, x, y, wide, tall) {
      [x, y] = [Math.round(x), Math.round(y)];
      const v = ink(colour);
      for (let j = Math.max(0, y); j < Math.min(h, y + tall); j++)
        px.fill(v, j * w + Math.max(0, x), j * w + Math.max(0, Math.min(w, x + wide)));
    },
    get done() {
      return { w, h, px };
    },
  };
};
export function landscape(w, h, dark, date) {
  const c = (dark ? NIGHT : LAND)[seasonOf(date)],
    base = h - LOW,
    s = sheet(w, h),
    { box } = s;
  const sky = dark ? ['#1d1a3a', '#251f49', '#2f2858', '#3b3263'] : ['#8ec5ec', '#a3d0ef', '#b9dcf3', '#cfe8f7'];
  sky.forEach((x, i) => box(x, 0, (base * i) / sky.length, w, h));
  if (dark) {
    /* strewn about, but the same every time */
    const some = n => {
      n = Math.imul((n + 1) ^ 0x5bd1e995, 2654435761);
      n = Math.imul(n ^ (n >>> 15), 0x85ebca6b);
      return ((n ^ (n >>> 13)) >>> 0) / 2 ** 32;
    };
    for (const far of [true, false])
      for (let i = 0; i < w / 5; i++)
        if (!!(i % 5) === far)
          box(far ? '#8d86c9' : '#ffffff', Math.floor(some(i * 7) * w), Math.floor(some(i * 13 + 5) * base * 0.62), 1, 1);
    const mx = Math.round(w * 0.7),
      my = Math.min(24, Math.round(base * 0.42));
    for (let j = -5; j <= 5; j++)
      for (let i = -5; i <= 5; i++)
        if (i * i + j * j < 30 && (i - 3) ** 2 + (j + 2) ** 2 > 20) box('#ffe9b0', mx + i, my + j, 1, 1);
  } else
    for (const [a, b] of [
      [0.39, 12],
      [0.1, 27],
      [0.8, 24],
    ]) {
      box('#ffffff', w * a, b, 16, 4);
      box('#ffffff', w * a + 4, b - 3, 8, 3);
    }
  const hill = (colour, up, high, long, off) => {
    for (let i = 0; i < w; i++) {
      const y = Math.round(base - up - high * (0.5 + 0.5 * Math.sin((i + off) / long)) - 2 * Math.sin((i + off) / 5));
      box(colour, i, y, 1, h);
    }
  };
  hill(c.far, 9, 8, 17, 4);
  hill(c.near, 2, 7, 11, 60);
  const trees = [
    [14, 8],
    [24, 11],
    [w - 16, 9],
  ];
  for (const [a, b] of trees) {
    for (let i = 0; i < 9; i++) box(c.tree, a - (i >> 1), base - b + i, 1 + 2 * (i >> 1), 1);
    box(c.cap, a - 1, base - b + 2, 3, 1);
    box(c.cap, a - 3, base - b + 6, 7, 1);
  }
  box(c.top, 0, base, w, LOW);
  box(c.low, 0, base + 5, w, LOW);
  const long = c.dots === LAND.winter.dots || c.dots === NIGHT.winter.dots ? 2 : 1;
  for (let i = 0; i < w / 5; i++) box(c.dots, (i * 29) % w, base + 2 + (i % (LOW - 3)), long, 1);
  return s.done;
}

/* ---- words ---- */
const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
  known = ch => LETTERS[ch] || LETTERS['?'];
const HIGH = 10,
  UNDER = 3;
/* a letter's shape is made of straight lines: a dot is in it when an odd number of them lies to its left */
const cells = new Map();
const cellsOf = ch => {
  if (cells.has(ch)) return cells.get(ch);
  const [wide, path] = known(ch),
    lines = [],
    out = [];
  let [x, y, x0, y0] = [0, 0, 0, 0];
  for (const [, k, args] of path.matchAll(/([MHVz])([^MHVz]*)/g)) {
    const v = args.trim().split(/[ ,]+/).map(Number);
    if (k === 'M') [x, y, x0, y0] = [v[0], v[1], v[0], v[1]];
    else if (k === 'H') x = v[0];
    else {
      const to = k === 'V' ? v[0] : y0;
      if (to !== y) lines.push([x, Math.min(y, to), Math.max(y, to)]);
      y = to;
      if (k === 'z') x = x0;
    }
  }
  for (let j = -HIGH - 2; j < UNDER; j++)
    for (let i = -1; i <= wide; i++) if (lines.filter(([a, b, c]) => a <= i && b <= j && c > j).length % 2) out.push([i, j]);
  cells.set(ch, { wide, out });
  return cells.get(ch);
};
/* edge: a dark one keeps them readable on snow and on sky */
export function written(text, colour, edge) {
  const l = [...plain(text)].map(cellsOf),
    w = l.reduce((n, c) => n + c.wide, 1),
    s = sheet(w, HIGH + UNDER + 3);
  for (const [d, c] of edge
    ? [
        [1, edge],
        [0, colour],
      ]
    : [[0, colour]]) {
    let at = 0;
    for (const { wide, out } of l) {
      for (const [x, y] of out) s.box(c, at + x + d, y + HIGH + 2 + d, 1, 1);
      at += wide;
    }
  }
  return s.done;
}
const COIN = [
    '..kkkkk..',
    '.khhhyyk.',
    'khyyyyydk',
    'khydydydk',
    'khyyyyydk',
    'kyydddydk',
    'kyyyyyydk',
    '.kyyyddk.',
    '..kkkkk..',
  ],
  INK = { k: '#6d3f17', h: '#fff1a8', y: '#ffd34d', d: '#d99526' };
export const coin = () => {
  const s = sheet(9, 9);
  COIN.forEach((row, y) => [...row].forEach((c, x) => INK[c] && s.box(INK[c], x, y, 1, 1)));
  return s.done;
};
