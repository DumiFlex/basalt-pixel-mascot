/* Nook, a house with somebody in it. The face is the fellow's, so everything he feels happens in the window. */
const { path, group, solid, only, NONE, mix, mouth } = require('./kit');
const { face, posed } = require('./moods');
const GREY = ['#46454d', '#66656e', '#8b8a94'],
  WALL = ['#cfc8c0', '#f3efe9', '#ffffff'],
  SIDE = '#8f8a86',
  DARK = '#1f1d26',
  WOOD = ['#a8842f', '#f2c46d'];
const HEART = 'M0 17 C-26 0 -20 -18 -8 -17 C-3 -17 0 -13 0 -9 C0 -13 3 -17 8 -17 C20 -18 26 0 0 17Z';
const slab = (x, y, w, h) =>
  `M${x - w + 3} ${y - h} H${x + w - 3} Q${x + w} ${y - h} ${x + w} ${y - h + 3} V${y + h - 3} Q${x + w} ${y + h} ${x + w - 3} ${y + h} H${x - w + 3} Q${x - w} ${y + h} ${x - w} ${y + h - 3} V${y - h + 3} Q${x - w} ${y - h} ${x - w + 3} ${y - h}Z`;
const walls = ink =>
  solid('M106 20 L122 8 V108 L106 120Z', SIDE, '', { s: ink }) +
  solid('M4 20 L20 8 H122 L106 20Z', WALL[0], '', { s: ink }) +
  solid('M4 20 H106 V120 H4Z', WALL[1], path('M4 108 H106 V120 H4Z M96 20 H106 V120 H96Z', WALL[0], NONE), { s: ink });
const HOLE = 'M14 31 H96 V106 H14Z',
  hands = (c, ink) => [30, 80].map(x => solid(slab(x, 105, 11, 6), c, '', { s: ink })).join('');
const m = (module.exports = {
  ink: '#1c1a22',
  blush: '#ff7fa0',
  cheek: [0, -3],
  brows: false,
  heat: 0.5,
  skins: st => (st.heat ? GREY.map(c => mix(c, '#c23a34', st.heat)) : GREY),
  eyes: [
    [38, 62, 12],
    [72, 62, 12],
  ],
  mouth: [55, 85, 0.6],
  bubble: [54, 96],
  nose: [55, 74, 9],
  brain: [60, 16],
  wig: [
    [-2, 50, 15],
    [2, 28, 16],
    [20, 10, 16],
    [106, 6, 16],
    [124, 26, 16],
    [128, 50, 15],
  ],
  say: st =>
    only(
      mouth(
        { ink: st.heat ? '#ffe3dc' : '#16141b', inside: { inside: '#16141b', tongue: '#ff8fb1' } },
        st.mouth,
        m.mouth[0],
        m.mouth[1],
        m.mouth[2] * Math.min(1.1, st.loud || 1),
      ),
    ),
  eye(st, x, y, r, side, k) {
    const line = d => only(path(d, 'none', { s: '#ffffff', w: 6.5 }));
    if (k.kind === 'happy') return line(`M${x - r * 0.9} ${y + r * 0.4} L${x} ${y - r * 0.5} L${x + r * 0.9} ${y + r * 0.4}`);
    if (k.kind === 'closed') return line(`M${x - r * 0.9} ${y + 2} H${x + r * 0.9}`);
    if (k.kind === 'squeeze')
      return line(`M${x + side * r * 0.8} ${y - r * 0.7} L${x - side * r * 0.7} ${y} L${x + side * r * 0.8} ${y + r * 0.7}`);
    if (k.kind === 'heart') return only(group(`translate(${x} ${y + 1}) scale(${r / 17})`, path(HEART, '#ff6f9f', NONE)));
    const small = (k.size ?? 1) < 0.7,
      w = r * 0.95,
      h = r * (small ? 1.2 : 1.05),
      a = x + (k.px || 0) * 5,
      b = y + (k.py || 0) * 5;
    let s =
      path(slab(x, y, w, h), '#ffffff', NONE) +
      path(slab(a, b, w * (small ? 0.3 : 0.45), h * (small ? 0.3 : 0.5)), '#16141b', NONE);
    if (k.kind === 'wet') s += path(slab(x, y + h * 0.65, w, h * 0.35), '#6fc4f5', NONE);
    if (k.lid)
      s += group(
        `rotate(${side * (k.tilt || 0) * 1.1} ${x} ${y})`,
        path(`M${x - w - 2} ${y - h - 2} H${x + w + 2} V${y - h + k.lid * 2 * h} H${x - w - 2}Z`, m.skins(st)[1], NONE),
      );
    return only(s);
  },
  head(st) {
    const c = m.skins(st);
    return (
      walls(m.ink) +
      path(HOLE, DARK, { s: m.ink }) +
      solid(
        'M22 106 V44 Q22 38 28 38 H82 Q88 38 88 44 V106Z',
        c[1],
        path('M22 96 H88 V106 H22Z', c[0], NONE) + path('M29 45 H60', 'none', { s: c[2], w: 4 }),
        { s: m.ink },
      ) +
      hands(c[1], m.ink)
    );
  },
  own: {
    /* the blinds are down, and it is quite obvious that he is in */
    home: () =>
      walls(m.ink) +
      path(HOLE, DARK, { s: m.ink }) +
      only(
        [0, 1, 2, 3, 4, 5, 6].map(i => path(`M16 ${33 + i * 10.2} H94 V${41 + i * 10.2} H16Z`, i === 2 ? DARK : WOOD[1], NONE) + (i === 2 ? '' : path(`M16 ${39.4 + i * 10.2} H94 V${41.6 + i * 10.2} H16Z`, WOOD[0], NONE))).join('') + // prettier-ignore
          [38, 72].map(x => path(slab(x, 57.5, 9, 4.6), '#ffffff', NONE) + path(slab(x + 4, 57.5, 3.4, 4.6), '#16141b', NONE)).join(''),
      ) +
      group('rotate(-6 58 86)', solid('M26 74 H92 V98 H26Z', '#fffdf5', path('M34 82 H84 M34 90 H70', 'none', { s: '#d5343f', w: 4.5 }), { s: m.ink })), // prettier-ignore
    /* off he goes, with a suitcase */
    move: () =>
      [
        [2, 40, 20],
        [-4, 62, 18],
        [2, 84, 14],
      ]
        .map(([x, y, w]) => path(`M${x} ${y} H${x + w}`, 'none', { s: '#9fd3f2', w: 6 }))
        .join('') +
      solid('M50 98 L38 122 H56 L64 100Z M86 98 L100 112 L88 122 L74 104Z', GREY[1], '', { s: m.ink }) +
      posed(face(m, { eyes: { kind: 'look', px: 0.8, py: 0 }, mouth: 'grin' }), 8, 0.68, 0.68, 12, -8) +
      solid('M100 82 H128 V108 H100Z', '#b8763f', path('M100 92 H128 V96 H100Z', '#7a4a2a', NONE), { s: m.ink }) +
      only(path('M108 82 V75 H120 V82', 'none', { s: m.ink, w: 4.5 })),
  },
});
