/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
/* The still pictures of the panel: the landscape on the stage (the one of plugin/src/stage.js), words in pixel letters, coins */
import { LETTERS } from './letters.js';

const DOT = 3, // one drawn pixel of the landscape
  LOW = 9; // how high the ground is, in those
export const GROUND = LOW * DOT;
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
const svg = (w, h, W, H, body, more = '') =>
  `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${W} ${H}' shape-rendering='crispEdges'${more}>${body}</svg>`;

/* width and height in px. By day or by night, as it is outside: a mod isn't told whether Claude is light or dark */
export function landscape(width, height, date, { bare } = {}) {
  const w = Math.ceil(width / DOT),
    hi = Math.ceil(height / DOT),
    dark = date.getHours() < 7 || date.getHours() >= 18,
    c = (dark ? NIGHT : LAND)[seasonOf(date)],
    base = hi - LOW,
    paths = [];
  const box = (colour, a, b, wide, tall) => {
    const d = `M${Math.round(a)} ${Math.round(b)}h${wide}v${tall}h-${wide}z`,
      last = paths[paths.length - 1];
    if (last?.[0] === colour) last[1] += d;
    else paths.push([colour, d]);
  };
  const sky = dark ? ['#1d1a3a', '#251f49', '#2f2858', '#3b3263'] : ['#8ec5ec', '#a3d0ef', '#b9dcf3', '#cfe8f7'];
  sky.forEach((s, i) => box(s, 0, (base * i) / sky.length, w, hi));
  if (dark) {
    /* strewn about, but the same every time */
    const some = n => (Math.imul(n + 1, 2654435761) >>> 0) / 2 ** 32;
    for (const far of [true, false])
      for (let i = 0; i < w / 5; i++)
        if (!!(i % 5) === far)
          box(far ? '#8d86c9' : '#ffffff', Math.floor(some(i * 7) * w), Math.floor(some(i * 13 + 5) * base * 0.62), 1, 1);
    const mx = Math.round(w * 0.7),
      my = Math.min(19, Math.round(base * 0.34));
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
    let d = `M0 ${hi}`,
      was = null;
    for (let i = 0; i < w; i++) {
      const y = Math.round(base - up - high * (0.5 + 0.5 * Math.sin((i + off) / long)) - 2 * Math.sin((i + off) / 5));
      if (y !== was) d += `${i ? `H${i}` : ''}V${y}`;
      was = y;
    }
    d += `H${w}`;
    paths.push([colour, `${d}V${hi}z`]);
  };
  hill(c.far, 9, 8, 17, 4);
  hill(c.near, 2, 7, 11, 60);
  /* words written lower down would lie over the trees */
  const trees = bare
    ? []
    : [
        [14, 8],
        [24, 11],
        [w - 16, 9],
      ];
  for (const [a, b] of trees) for (let i = 0; i < 9; i++) box(c.tree, a - (i >> 1), base - b + i, 1 + 2 * (i >> 1), 1);
  for (const [a, b] of trees) {
    box(c.cap, a - 1, base - b + 2, 3, 1);
    box(c.cap, a - 3, base - b + 6, 7, 1);
  }
  box(c.top, 0, base, w, LOW);
  box(c.low, 0, base + 5, w, LOW);
  for (let i = 0; i < w / 5; i++)
    box(c.dots, (i * 29) % w, base + 2 + (i % (LOW - 3)), c.dots === LAND.winter.dots || c.dots === NIGHT.winter.dots ? 2 : 1, 1);
  return svg(
    width,
    height,
    w,
    hi,
    paths.map(([f, d]) => `<path fill='${f}' d='${d}'/>`).join(''),
    " preserveAspectRatio='xMidYMid slice'",
  );
}

/* ---- words ---- */
const known = ch => LETTERS[ch] || LETTERS['?'];
const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
export const wideOf = text => [...plain(text)].reduce((n, ch) => n + known(ch)[0], 0);
/* k: how large a drawn pixel is. A dark edge keeps them readable on snow and on sky */
const written = (text, x, y, k, fill, shade = true) => {
  let at = 0,
    d = '';
  for (const ch of plain(text)) {
    const [wide, shape] = known(ch);
    if (shape) d += `<path transform='translate(${at} 0)' d='${shape}'/>`;
    at += wide;
  }
  const put = (dx, dy, f) => `<g fill='${f}' transform='translate(${x + dx} ${y + dy}) scale(${k})'>${d}</g>`;
  return (shade ? put(k, k, '#14122b') : '') + put(0, 0, fill);
};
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
const coin = Object.keys(INK)
  .map(
    i =>
      `<path fill='${INK[i]}' d='${COIN.map((row, y) => [...row].map((c, x) => (c === i ? `M${x} ${y}h1v1h-1z` : '')).join('')).join('')}'/>`,
  )
  .join('');
export const coinPicture = { source: svg(16, 16, 9, 9, coin), width: 16, height: 16 };

/* who is on the stage, and how far along */
export function plate(name, level, part) {
  const w = Math.max(132, Math.ceil(wideOf(name) * 3) + 6),
    h = 78;
  return {
    source: svg(
      w,
      h,
      w,
      h,
      written(name, 0, 30, 3, '#ffffff') +
        `<path fill='#14122b' fill-opacity='.55' d='M0 40h122v9h-122z'/><path fill='#ffb84d' d='M2 42h${Math.max(2, Math.round(118 * part))}v5h-${Math.max(2, Math.round(118 * part))}z'/>` +
        written(`Level ${level}`, 0, 72, 2, '#ffffff'),
    ),
    width: w,
    height: h,
  };
}
export function purse(n) {
  const text = String(n),
    w = 40 + Math.ceil(wideOf(text) * 2),
    h = 32;
  return {
    source: svg(
      w,
      h,
      w,
      h,
      `<rect width='${w}' height='${h}' rx='6' fill='#14122b' fill-opacity='.55'/><g transform='translate(9 7) scale(2)'>${coin}</g>${written(text, 33, 26, 2, '#ffffff')}`,
    ),
    width: w,
    height: h,
  };
}
export const title = (text, k = 3) => {
  const w = Math.ceil(wideOf(text) * k) + k,
    h = 13 * k;
  return { source: svg(w, h, w, h, written(text, 0, 10 * k, k, '#ffffff')), width: w, height: h };
};
/* the same on paper: dark, and without a shade */
export const ink = (text, k = 2) => {
  const w = Math.ceil(wideOf(text) * k),
    h = 13 * k;
  return { source: svg(w, h, w, h, written(text, 0, 10 * k, k, '#33202c', false)), width: w, height: h };
};
export const line = (width, height, colour) => ({
  source: svg(width, height, width, height, `<path fill='${colour}' d='M0 0h${width}v${height}h-${width}z'/>`),
  width,
  height,
});
export const bar = (width, part) => ({
  source: svg(
    width,
    6,
    width,
    6,
    `<path fill='#88888855' d='M0 0h${width}v6h-${width}z'/><path fill='#6ea0ff' d='M0 0h${Math.round(width * part)}v6h-${Math.round(width * part)}z'/>`,
  ),
  width,
  height: 6,
});
