/* What the emojis are drawn with: shapes, eyes, mouths and props, all as SVG text on a square of about 128.
   Everything is drawn twice: once white and thicker, which is the sticker's rim, and once as it is. */
let RIM = false,
  count = 0;
const BORDER = 13,
  INK = '#17131f',
  NONE = { s: null };
const attrs = (f, o) => {
  const line = o.s === null ? 0 : (o.w ?? 5);
  if (RIM)
    return `fill="${f === 'none' ? 'none' : '#fff'}" stroke="#fff" stroke-width="${(line + BORDER / (o.k || 1)).toFixed(2)}" stroke-linejoin="round" stroke-linecap="round"`;
  return `fill="${f}" ${line ? `stroke="${o.s || INK}" stroke-width="${line}" stroke-linejoin="round" stroke-linecap="round"` : ''}`;
};
const path = (d, f = 'none', o = {}) => `<path d="${d}" ${attrs(f, o)}/>`;
const oval = (x, y, rx, ry, f, o = {}) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${attrs(f, o)}/>`;
const group = (t, s) => `<g transform="${t}">${s}</g>`;
/* only what is inside d shows of inner */
const within = (d, inner) =>
  RIM ? '' : `<clipPath id="c${++count}"><path d="${d}"/></clipPath><g clip-path="url(#c${count})">${inner}</g>`;
/* a shape, what is painted on it, then its line */
const solid = (d, f, inner, o = {}) => (RIM ? path(d, f, o) : path(d, f, NONE) + within(d, inner) + path(d, 'none', o));
/* a tube: a line of a colour with ink on both sides */
const tube = (d, c, w, o = {}) => path(d, 'none', { s: o.ink, w: w + 10 }) + (RIM ? '' : path(d, 'none', { s: c, w }));
const only = s => (RIM ? '' : s); // details inside something that has its rim already

const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) =>
  '#' +
  hex(a)
    .map((v, i) =>
      Math.round(v + (hex(b)[i] - v) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');

/* ---- eyes. kind: look (px, py: where to, size: of the pupil, lid: how far it is down, tilt: of the lid, below zero is angry, low: from below),
   wet, happy, closed, squeeze, heart ---- */
const HEART = 'M0 17 C-26 0 -20 -18 -8 -17 C-3 -17 0 -13 0 -9 C0 -13 3 -17 8 -17 C20 -18 26 0 0 17Z';
function eye(m, st, x, y, r, side, k) {
  if (m.eye) return m.eye(st, x, y, r, side, k); // square ones, or lights on a screen
  const ink = m.ink,
    skin = m.skins(st)[1],
    ball = `M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const shut = ['happy', 'closed', 'squeeze'].includes(k.kind),
    a = r * 0.95;
  let s = m.turrets ? oval(x, y, r + 4, r + 4, m.skins(st)[1], { s: ink }) : '';
  if (shut) {
    const w = Math.max(6, r * 0.42);
    if (k.kind === 'happy')
      s += path(
        `M${x - a} ${y + r * 0.35} C${x - a * 0.6} ${y - r * 0.75} ${x + a * 0.6} ${y - r * 0.75} ${x + a} ${y + r * 0.35}`,
        'none',
        { s: ink, w },
      );
    if (k.kind === 'closed')
      s += path(
        `M${x - a} ${y - r * 0.1} C${x - a * 0.6} ${y + r * 0.7} ${x + a * 0.6} ${y + r * 0.7} ${x + a} ${y - r * 0.1}`,
        'none',
        { s: ink, w },
      );
    if (k.kind === 'squeeze')
      s += path(`M${x + side * a} ${y - r * 0.65} L${x - side * a * 0.8} ${y} L${x + side * a} ${y + r * 0.65}`, 'none', {
        s: ink,
        w,
      });
    return s;
  }
  if (k.kind === 'heart')
    return (
      s +
      group(
        `translate(${x} ${y + r * 0.1}) scale(${r / 14}) rotate(${side * 8})`,
        path(HEART, '#ff3558', { s: ink, w: (5 * 14) / r, k: r / 14 }) +
          only(path('M-11 -10 C-9 -13 -6 -13 -5 -12', 'none', { s: '#ffb3c0', w: 4 })),
      )
    );
  s += path(ball, '#fff', { s: ink });
  if (k.kind === 'wet')
    return (
      s +
      only(
        oval(x, y + r * 0.06, r * 0.78, r * 0.8, '#1b1430', NONE) +
          oval(x, y + r * 0.45, r * 0.5, r * 0.3, m.iris || '#4d7fd6', NONE) +
          oval(x - r * 0.28, y - r * 0.3, r * 0.3, r * 0.3, '#fff', NONE) +
          oval(x + r * 0.32, y + r * 0.25, r * 0.15, r * 0.15, '#fff', NONE),
      )
    );
  const size = r * 0.5 * (k.size ?? 1),
    px = x + (k.px || 0) * r * 0.45,
    py = y + (k.py || 0) * r * 0.45;
  let inside =
    (m.iris && size > r * 0.3
      ? oval(px, py, size * 1.25, size * 1.35, m.iris, NONE) + oval(px, py, size * 0.7, size * 0.9, '#1b1430', NONE)
      : oval(px, py, size, size * 1.1, '#1b1430', NONE)) +
    (size > r * 0.3 ? oval(px - size * 0.35, py - size * 0.4, size * 0.34, size * 0.34, '#fff', NONE) : '');
  const lid = (h, up, turn) =>
    group(
      `rotate(${turn} ${x} ${y})`,
      path(
        up
          ? `M${x - 2 * r} ${y - 3 * r} H${x + 2 * r} V${y - r + h * 2 * r} H${x - 2 * r}Z`
          : `M${x - 2 * r} ${y + 3 * r} H${x + 2 * r} V${y + r - h * 2 * r} H${x - 2 * r}Z`,
        skin,
        { s: ink, w: 5 },
      ),
    );
  if (k.lid) inside += lid(k.lid, true, side * (k.tilt || 0));
  if (k.low) inside += lid(k.low, false, 0);
  return s + within(ball, inside) + only(path(ball, 'none', { s: ink }));
}
const brow = (m, x, y, r, side, up, tilt, w = 6) =>
  group(
    `rotate(${side * tilt} ${x} ${y - r - up})`,
    path(
      `M${x - r * 0.8} ${y - r - up + 2} C${x - r * 0.3} ${y - r - up - 2} ${x + r * 0.3} ${y - r - up - 2} ${x + r * 0.8} ${y - r - up + 2}`,
      'none',
      { s: m.ink, w },
    ),
  );

/* ---- mouths, round (0, 0) and about 60 wide ---- */
const IN = '#5c1030',
  TONGUE = '#ff6f94';
const MOUTHS = {
  smile: o => path('M-17 -4 C-9 8 9 8 17 -4', 'none', o),
  flat: o => path('M-14 0 H14', 'none', o),
  small: o => path('M-7 0 H7', 'none', o),
  smirk: o => path('M-18 4 C-6 9 9 6 18 -7 M12 -11 L23 -4', 'none', o),
  frown: o => path('M-15 6 C-8 -6 8 -6 15 6', 'none', o),
  doubt: o => path('M-17 5 C-10 -5 -4 -5 1 0 C6 5 12 3 17 -5', 'none', o),
  wobble: o => path('M-20 5 C-16 -5 -11 -5 -8 1 C-5 6 -2 6 1 0 C4 -6 8 -5 11 1 C13 5 17 5 20 0', 'none', o),
  o: (o, c) => oval(0, 0, 8, 9, c.inside, o),
  pog: (o, c) =>
    solid(
      'M-22 0 A22 27 0 1 1 22 0 A22 27 0 1 1 -22 0Z',
      c.inside,
      oval(0, 24, 17, 14, c.tongue, NONE) + path('M0 14 V26', 'none', { s: '#00000033', w: 3 }),
      o,
    ),
  open: (o, c) =>
    solid('M-22 -9 C-8 -13 8 -13 22 -9 C22 9 11 18 0 18 C-11 18 -22 9 -22 -9Z', c.inside, oval(0, 17, 13, 9, c.tongue, NONE), o),
  grin: (o, c) =>
    solid(
      'M-35 -14 C-14 -19 14 -19 35 -14 C34 11 19 24 0 24 C-19 24 -34 11 -35 -14Z',
      c.inside,
      path('M-40 -24 H40 V-7 C16 -12 -16 -12 -40 -7Z', '#fff', { s: null }) +
        oval(0, 22, 19, 11, c.tongue, NONE) +
        (c.hot ? oval(0, 24, 10, 6, '#ffd45a', NONE) : ''),
      o,
    ),
  wail: (o, c) =>
    solid(
      'M-27 0 C-28 -21 -14 -13 0 -19 C14 -13 28 -21 27 0 C29 22 16 24 0 23 C-16 24 -29 22 -27 0Z',
      c.inside,
      oval(0, 23, 19, 13, c.tongue, NONE),
      o,
    ),
  grit: o =>
    solid(
      'M-31 -6 C-30 -15 -10 -14 0 -14 C10 -14 30 -15 31 -6 C32 4 31 13 24 14 C10 12 -10 12 -24 14 C-31 13 -32 4 -31 -6Z',
      '#fff',
      path('M-34 0 H34 M-19 -16 V16 M-6 -16 V16 M7 -16 V16 M20 -16 V16', 'none', { s: '#6a5f7d', w: 3.5 }),
      o,
    ),
};
const mouth = (m, kind, x, y, k = 1, turn = 0) =>
  group(
    `translate(${x} ${y}) rotate(${turn}) scale(${k})`,
    MOUTHS[kind]({ s: m.ink, w: 6 / k, k }, { inside: IN, tongue: TONGUE, ...m.inside }),
  );

/* ---- props ---- */
const drop = (x, y, s = 1, turn = 0) =>
  group(
    `translate(${x} ${y}) rotate(${turn}) scale(${s})`,
    path('M0 -15 C5 -5 10 0 10 7 A10 10 0 0 1 -10 7 C-10 0 -5 -5 0 -15Z', '#58b7ff', { w: 4.5, k: s }) +
      only(oval(-3.5, 7, 2.6, 4, '#e6f6ff', NONE)),
  );
/* a fountain of tears out of an eye */
const jet = (x, y, side, h = 58, reach = 40) => {
  const d = `M${x} ${y} C${x + side * reach * 0.4} ${y - 8} ${x + side * reach} ${y} ${x + side * reach} ${y + h}`;
  return (
    tube(d, '#5bbcff', 14) +
    only(
      path(
        `M${x + side * 6} ${y} C${x + side * reach * 0.45} ${y - 5} ${x + side * reach * 0.85} ${y + 8} ${x + side * (reach - 3)} ${y + h - 14}`,
        'none',
        { s: '#dcf4ff', w: 4 },
      ),
    )
  );
};
const mug = (x, y, s = 1, turn = 0, c = '#ffffff') =>
  group(
    `translate(${x} ${y}) rotate(${turn}) scale(${s})`,
    path('M15 -8 C33 -12 33 14 14 10', 'none', { w: 13, k: s }) +
      only(path('M15 -8 C33 -12 33 14 14 10', 'none', { s: c, w: 5 })) +
      solid('M-18 -17 H18 L16 17 C15 21 -15 21 -16 17Z', c, path('M8 -20 V30 H30 V-20Z', '#00000022', NONE)) +
      solid('M-18 -17 C-18 -23 18 -23 18 -17 C18 -11 -18 -11 -18 -17Z', '#7b4326', ''),
  );
const steam = (x, y, s = 1) =>
  group(
    `translate(${x} ${y}) scale(${s})`,
    ['M-8 0 C-14 -8 -2 -12 -8 -22', 'M8 0 C2 -8 14 -12 8 -22'].map(d => path(d, 'none', { s: '#c9d6ea', w: 5, k: s })).join(''),
  );
const flame = (x, y, s, sy = s) =>
  group(
    `translate(${x} ${y}) scale(${s} ${sy})`,
    path('M-20 0 C-28 -22 -12 -30 -14 -48 C-2 -42 0 -34 2 -28 C6 -36 6 -46 4 -58 C22 -44 28 -18 20 0Z', '#f0441f', {
      w: 5 / s,
      k: s,
    }) +
      only(
        path('M-12 0 C-18 -16 -6 -20 -7 -32 C2 -26 2 -20 4 -16 C8 -22 9 -28 9 -34 C18 -22 18 -8 12 0Z', '#ff9a2b', NONE) +
          path('M-6 0 C-9 -9 0 -12 1 -19 C8 -12 9 -5 6 0Z', '#ffe066', NONE),
      ),
  );
const letterZ = (x, y, s, turn = 0) =>
  group(
    `translate(${x} ${y}) rotate(${turn}) scale(${s})`,
    path('M-8 -9 H8 L-8 9 H8', 'none', { w: 14, k: s }) + only(path('M-8 -9 H8 L-8 9 H8', 'none', { s: '#fff', w: 6 })),
  );
const vein = (x, y, s = 1) =>
  group(
    `translate(${x} ${y}) scale(${s})`,
    ['M-4 -13 C-4 -5 -5 -4 -13 -4', 'M4 -13 C4 -5 5 -4 13 -4', 'M-4 13 C-4 5 -5 4 -13 4', 'M4 13 C4 5 5 4 13 4']
      .map(d => path(d, 'none', { w: 12, k: s }))
      .join('') +
      only(
        ['M-4 -13 C-4 -5 -5 -4 -13 -4', 'M4 -13 C4 -5 5 -4 13 -4', 'M-4 13 C-4 5 -5 4 -13 4', 'M4 13 C4 5 5 4 13 4']
          .map(d => path(d, 'none', { s: '#ff2540', w: 6 }))
          .join(''),
      ),
  );
const puff = (x, y, s, flip = 1) =>
  group(
    `translate(${x} ${y}) scale(${s * flip} ${s})`,
    solid(
      'M-14 6 C-24 4 -22 -10 -12 -9 C-10 -20 8 -20 10 -10 C22 -12 24 4 13 7 C8 14 -8 14 -14 6Z',
      '#eef2fa',
      path('M-20 4 C-6 12 8 8 24 0 V20 H-20Z', '#c3cde2', NONE),
      { w: 5 / s, k: s },
    ),
  );
const heart = (x, y, s, turn = 0) =>
  group(
    `translate(${x} ${y}) rotate(${turn}) scale(${s})`,
    path(HEART, '#ff4a6a', { w: 5 / s, k: s }) + only(path('M-11 -10 C-9 -13 -6 -13 -5 -12', 'none', { s: '#ffc2cd', w: 4 })),
  );
const spark = (x, y, s) =>
  group(
    `translate(${x} ${y}) scale(${s})`,
    path('M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z', '#ffe066', { w: 4.5 / s, k: s }),
  );
const yuzu = (x, y, s = 1) =>
  group(
    `translate(${x} ${y}) scale(${s})`,
    solid(
      'M-17 0 A17 15 0 1 1 17 0 A17 15 0 1 1 -17 0Z',
      '#ffb52e',
      path('M-10 14 C6 12 14 2 14 -12 L24 -10 V24 H-10Z', '#e08a1e', NONE) +
        path('M-10 -4 C-9 -8 -6 -10 -3 -11', 'none', { s: '#ffe3a0', w: 4 }),
      { w: 5 / s, k: s },
    ) + path('M1 -14 C4 -26 18 -26 22 -20 C16 -12 8 -11 1 -14Z', '#4db85a', { w: 4.5 / s, k: s }),
  );

/* ---- hands, in the mascot's colour. (0, 0) is the middle of the palm ---- */
const HANDS = {
  thumb: (c, o) =>
    solid(
      'M-15 -2 C-10 -8 -6 -16 -6 -26 C-5 -35 8 -34 8 -24 C8 -18 7 -13 6 -9 H17 C25 -9 25 0 21 1 C25 3 24 10 20 11 C23 14 20 20 15 20 H-4 C-10 20 -13 18 -16 16Z',
      c[1],
      path('M-20 14 C0 18 14 12 26 0 V30 H-20Z', c[0], NONE),
      o,
    ) + only(path('M9 1 H20 M9 11 H19', 'none', { s: o.s, w: 4 })),
  flat: (c, o) =>
    solid(
      'M20 13 C8 15 -10 11 -30 1 C-38 -4 -34 -13 -25 -11 C-12 -9 0 -9 10 -10 C22 -11 28 6 20 13Z',
      c[1],
      path('M-34 0 C-10 12 10 10 26 -2 V22 H-34Z', c[0], NONE),
      o,
    ) + only(path('M-24 -4 C-14 -1 -4 1 6 1', 'none', { s: o.s, w: 3.5 })),
  chin: (c, o) =>
    solid(
      'M-22 18 C-30 6 -26 -10 -20 -26 C-17 -34 -7 -31 -8 -22 C-9 -15 -10 -12 -9 -9 C2 -11 16 -12 24 -11 C33 -10 32 0 24 1 L13 2 C20 6 18 14 12 15 C10 22 0 24 -8 24 C-14 24 -19 22 -22 18Z',
      c[1],
      path('M-26 12 C-6 20 8 14 20 4 V30 H-26Z', c[0], NONE),
      o,
    ) + only(path('M-2 3 H12 M-1 14 H10', 'none', { s: o.s, w: 4 })),
  palm: (c, o) =>
    solid(
      'M-20 8 C-26 -4 -26 -18 -21 -20 C-15 -22 -13 -15 -12 -9 C-13 -20 -13 -31 -7 -32 C0 -33 0 -22 0 -13 C1 -22 3 -32 9 -31 C15 -30 13 -18 11 -10 C14 -17 18 -23 23 -20 C28 -16 22 -4 19 8 C16 22 -12 24 -20 8Z',
      c[1],
      path('M-22 4 C-6 18 12 12 24 -6 V30 H-22Z', c[0], NONE),
      o,
    ),
  fist: (c, o) =>
    solid(
      'M-15 0 C-16 -12 -6 -16 3 -15 C14 -14 18 -6 17 3 C16 13 6 16 -3 15 C-11 14 -15 9 -15 0Z',
      c[1],
      path('M-16 4 C0 12 10 6 18 -6 V20 H-16Z', c[0], NONE),
      o,
    ),
};
const hand = (m, st, kind, x, y, s = 1, turn = 0, flip = 1) =>
  group(
    `translate(${x} ${y}) rotate(${turn}) scale(${s * flip} ${s})`,
    HANDS[kind](m.hand || m.skins(st), { s: m.ink, w: 5 / s, k: s }),
  );
const arm = (m, st, d, w = 13) => tube(d, (m.hand || m.skins(st))[1], w, { ink: m.ink });

/* both passes, moved as one */
const sticker = draw => {
  count = 0;
  RIM = true;
  const rim = draw();
  RIM = false;
  return rim + draw();
};
module.exports = {
  INK,
  NONE,
  path,
  oval,
  group,
  solid,
  within,
  only,
  tube,
  mix,
  eye,
  brow,
  mouth,
  drop,
  jet,
  mug,
  steam,
  flame,
  letterZ,
  vein,
  puff,
  heart,
  spark,
  yuzu,
  hand,
  arm,
  sticker,
};
