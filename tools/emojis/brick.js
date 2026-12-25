/* Brick, a block of clay. Square eyes, and a mouth only when there is no way around it. */
const { path, group, solid, only, NONE, mix, mouth } = require('./kit');
const { face, posed, look } = require('./moods');
const SKIN = ['#b4553a', '#d97757', '#f2a283'],
  LOUD = ['grin', 'open', 'pog', 'wail', 'grit', 'o'];
const HEART = 'M0 17 C-26 0 -20 -18 -8 -17 C-3 -17 0 -13 0 -9 C0 -13 3 -17 8 -17 C20 -18 26 0 0 17Z';
const box = (x, y, w, h, q = 3) =>
  `M${x - w + q} ${y - h} H${x + w - q} L${x + w} ${y - h + q} V${y + h - q} L${x + w - q} ${y + h} H${x - w + q} L${x - w} ${y + h - q} V${y - h + q}Z`;
const claw = (st, x, y, s, turn, flip) => {
  const c = m.skins(st);
  return group(
    `translate(${x} ${y}) rotate(${turn}) scale(${s * flip} ${s})`,
    solid(
      'M-12 22 L-16 2 L-14 -18 L-4 -26 L0 -6 L6 -8 L12 -24 L20 -12 L18 6 L10 22Z',
      c[1],
      path('M-20 14 L20 2 V30 H-20Z', c[0], NONE),
      { s: m.ink, w: 5 / s, k: s },
    ),
  );
};
const m = (module.exports = {
  ink: '#33160f',
  blush: '#ff9c86',
  cheek: [0, 4],
  heat: 0.6,
  skins: st => (st.heat ? SKIN.map(c => mix(c, '#ff1f1f', st.heat)) : SKIN),
  eyes: [
    [36, 64, 15],
    [92, 64, 15],
  ],
  mouth: [64, 88, 0.72],
  bubble: [58, 98],
  nose: [64, 76, 12],
  brain: [64, 28],
  say: st => (LOUD.includes(st.mouth) ? mouth(m, st.mouth, m.mouth[0], m.mouth[1], m.mouth[2] * (st.loud || 1)) : ''),
  wig: [
    [-2, 58, 15],
    [2, 36, 16],
    [20, 20, 16],
    [108, 20, 16],
    [126, 36, 16],
    [130, 58, 15],
  ],
  eye(st, x, y, r, side, k) {
    const ink = m.ink,
      w = r * 0.62,
      h = r * 0.98,
      skin = m.skins(st)[1];
    if (k.kind === 'happy')
      return path(`M${x - r * 0.85} ${y + r * 0.4} L${x} ${y - r * 0.5} L${x + r * 0.85} ${y + r * 0.4}`, 'none', {
        s: ink,
        w: 8,
      });
    if (k.kind === 'closed') return path(`M${x - r * 0.85} ${y + 3} H${x + r * 0.85}`, 'none', { s: ink, w: 8 });
    if (k.kind === 'squeeze')
      return path(
        `M${x + side * r * 0.8} ${y - r * 0.7} L${x - side * r * 0.7} ${y} L${x + side * r * 0.8} ${y + r * 0.7}`,
        'none',
        { s: ink, w: 8 },
      );
    if (k.kind === 'heart')
      return group(
        `translate(${x} ${y + 2}) scale(${r / 14})`,
        path(HEART, '#ff3558', { s: ink, w: 70 / r, k: r / 14 }) +
          only(path('M-11 -10 C-9 -13 -6 -13 -5 -12', 'none', { s: '#ffb3c0', w: 4 })),
      );
    if (k.kind === 'wet')
      return (
        path(box(x, y, r * 0.85, r), ink, { s: ink }) +
        only(
          path(box(x - 3, y - r * 0.42, r * 0.36, r * 0.36), '#fff', NONE) +
            path(box(x, y + r * 0.72, r * 0.8, r * 0.26, 1), '#6cc8ff', NONE) +
            path(box(x + r * 0.4, y + r * 0.2, 2.5, 2.5, 0), '#fff', NONE),
        )
      );
    const wide = (k.size ?? 1) < 0.7,
      dx = (k.px || 0) * r * 0.42,
      dy = (k.py || 0) * r * 0.3;
    let s = wide
      ? path(box(x, y, r * 0.95, r * 1.1), '#fff', { s: ink }) + only(path(box(x + dx, y + dy, r * 0.3, r * 0.42, 1), ink, NONE))
      : path(box(x + dx, y + dy, w, h), ink, { s: ink }) +
        only(path(box(x + dx - w * 0.3, y + dy - h * 0.5, w * 0.42, h * 0.3, 0), '#fff', NONE));
    const lid = (at, turn) =>
      group(
        `rotate(${turn} ${x} ${y})`,
        path(`M${x - r * 1.2} ${at - r * 1.1} H${x + r * 1.2} V${at} H${x - r * 1.2}Z`, skin, NONE) +
          path(`M${x - r * 1.15} ${at} H${x + r * 1.15}`, 'none', { s: ink, w: 6 }),
      );
    if (k.lid) s += only(lid(y - h + k.lid * 2 * h, side * (k.tilt || 0)));
    return s;
  },
  head(st) {
    const c = m.skins(st),
      legs = [22, 44, 84, 106]
        .map(x =>
          solid(box(x, 112, 8, 13, 2), c[1], path(`M${x - 10} 118 H${x + 10} V130 H${x - 10}Z`, c[0], NONE), { s: m.ink }),
        )
        .join('');
    return (
      legs +
      solid(
        'M10 28 H118 L125 35 V100 L118 107 H10 L3 100 V35Z',
        c[1],
        path('M0 97 H115 V28 H130 V110 H0Z', c[0], NONE) + path('M10 36 H112', 'none', { s: c[2], w: 6 }),
        { s: m.ink },
      )
    );
  },
  own: {
    snap() {
      return (
        posed(face(m, { eyes: { kind: 'happy' } }), 0, 0.92, 0.92, 0, 10) +
        claw({}, 2, 22, 1.25, -14, 1) +
        claw({}, 126, 22, 1.25, 14, -1) +
        only('') +
        path('M-14 -22 L-20 -32 M4 -24 V-36 M142 -22 L148 -32 M124 -24 V-36', 'none', { s: '#ffd45e', w: 6 })
      );
    },
    wall() {
      const row = (y, off) =>
        [0, 1, 2, 3]
          .map(i =>
            solid(
              box(6 + off + i * 38, y, 18, 10, 2),
              '#a8a3b5',
              path(`M${-14 + off + i * 38} ${y + 4} h40 v9 h-40Z`, '#847e94', NONE),
              { w: 4 },
            ),
          )
          .join('');
      return (
        row(-2, 0) +
        row(18, -19) +
        row(38, 0) +
        row(58, -19) +
        row(78, 0) +
        row(98, -19) +
        posed(face(m, { eyes: look(0, 0, { lid: 0.3 }) }), 0, 0.78, 0.78, 0, 18)
      );
    },
  },
});
