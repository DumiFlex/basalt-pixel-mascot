/* Nimbo, a cloud with a screen. His face is made of light, so it is drawn on the glass. */
const { path, oval, group, solid, only, NONE, mix, mouth, drop, letterZ } = require('./kit');
const { face, posed } = require('./moods');
const SKIN = ['#5566cf', '#8196f3', '#c3d0ff'],
  LIGHT = '#8ff0ff',
  GLASS = '#1b2150';
const HEART = 'M0 17 C-26 0 -20 -18 -8 -17 C-3 -17 0 -13 0 -9 C0 -13 3 -17 8 -17 C20 -18 26 0 0 17Z';
const slab = (x, y, w, h) =>
  `M${x - w + 3} ${y - h} H${x + w - 3} Q${x + w} ${y - h} ${x + w} ${y - h + 3} V${y + h - 3} Q${x + w} ${y + h} ${x + w - 3} ${y + h} H${x - w + 3} Q${x - w} ${y + h} ${x - w} ${y + h - 3} V${y - h + 3} Q${x - w} ${y - h} ${x - w + 3} ${y - h}Z`;
const CLOUD =
  'M20 112 C2 110 -4 90 6 78 C-6 62 4 42 22 42 C24 22 44 12 58 20 C70 4 98 10 102 30 C120 30 132 48 122 66 C136 78 130 106 110 112 C92 122 38 122 20 112Z';
const m = (module.exports = {
  ink: '#1c2152',
  blush: '#ff7fb0',
  cheek: [0, -2],
  brows: false,
  heat: 0.5,
  skins: st => (st.heat ? SKIN.map(c => mix(c, '#3a2458', st.heat)) : SKIN),
  eyes: [
    [39, 60, 12],
    [89, 60, 12],
  ],
  mouth: [64, 84, 0.62],
  bubble: [54, 96],
  nose: [64, 72, 10],
  brain: [62, 18],
  wig: [
    [-4, 62, 15],
    [2, 40, 16],
    [20, 22, 16],
    [106, 18, 16],
    [126, 36, 16],
    [132, 60, 15],
  ],
  say: st =>
    only(
      mouth(
        { ink: st.heat ? '#ff8a7a' : LIGHT, inside: { inside: '#0d3a63', tongue: '#ff8fb1' } },
        st.mouth,
        m.mouth[0],
        m.mouth[1],
        m.mouth[2] * Math.min(1.1, st.loud || 1),
      ),
    ),
  eye(st, x, y, r, side, k) {
    const c = st.heat ? '#ff8a7a' : LIGHT,
      line = d => only(path(d, 'none', { s: c, w: 6.5 }));
    if (k.kind === 'happy') return line(`M${x - r * 0.9} ${y + r * 0.4} L${x} ${y - r * 0.5} L${x + r * 0.9} ${y + r * 0.4}`);
    if (k.kind === 'closed') return line(`M${x - r * 0.9} ${y + 2} H${x + r * 0.9}`);
    if (k.kind === 'squeeze')
      return line(`M${x + side * r * 0.8} ${y - r * 0.7} L${x - side * r * 0.7} ${y} L${x + side * r * 0.8} ${y + r * 0.7}`);
    if (k.kind === 'heart') return only(group(`translate(${x} ${y + 1}) scale(${r / 17})`, path(HEART, '#ff6f9f', NONE)));
    const big = (k.size ?? 1) < 0.7 ? 1.25 : 1,
      w = r * 0.62 * big,
      h = r * 0.95 * big,
      a = x + (k.px || 0) * 5,
      b = y + (k.py || 0) * 4;
    let s = path(slab(a, b, w, h), c, NONE);
    if (big > 1) s += path(slab(a, b, w * 0.42, h * 0.5), GLASS, NONE);
    if (k.kind === 'wet')
      s += path(slab(a, b + h * 0.55, w, h * 0.45), '#4aa8f0', NONE) + path(slab(a - 2, b - h * 0.4, 3, 3), '#ffffff', NONE);
    if (k.lid)
      s += group(
        `rotate(${side * (k.tilt || 0) * 1.1} ${a} ${b})`,
        path(`M${a - w - 2} ${b - h - 1.5} H${a + w + 2} V${b - h + k.lid * 2 * h} H${a - w - 2}Z`, GLASS, NONE),
      );
    return only(s);
  },
  head(st) {
    const c = m.skins(st);
    return (
      solid(
        CLOUD,
        c[1],
        path('M-6 92 C30 112 100 108 134 76 V134 H-6Z', c[0], NONE) +
          path('M14 60 C14 52 20 49 27 49 M36 30 C42 24 50 23 56 26 M80 19 C88 17 95 22 97 30', 'none', { s: c[2], w: 5 }),
        { s: m.ink },
      ) +
      path('M34 42 H94 Q105 42 105 53 V88 Q105 99 94 99 H34 Q23 99 23 88 V53 Q23 42 34 42Z', GLASS, { s: m.ink }) +
      only(path('M31 52 Q32 49 36 49', 'none', { s: '#5a66b0', w: 3.5 }))
    );
  },
  own: {
    rain: () =>
      [
        [20, 122],
        [46, 136],
        [72, 124],
        [98, 137],
        [116, 120],
      ]
        .map(([x, y]) => drop(x, y, 0.95))
        .join('') +
      posed(
        face(
          { ...m, skins: () => ['#454f7d', '#6672a8', '#98a5d6'], head: () => m.head.call(m, { heat: 0.45 }) },
          { eyes: { kind: 'look', px: 0, py: 0.3, lid: 0.4, tilt: 14 }, mouth: 'frown' },
        ),
        0,
        1,
        1,
        0,
        -18,
      ),
    crash: () =>
      posed(
        m.head({}) +
          only(
            path('M34 45 H94 Q102 45 102 53 V88 Q102 96 94 96 H34 Q26 96 26 88 V53 Q26 45 34 45Z', '#2f6df0', NONE) +
              path('M46 58 V60 M46 78 V80 M66 54 C56 62 56 78 66 86', 'none', { s: '#fff', w: 8 }) +
              path('M78 60 H94 M78 70 H90 M78 80 H94', 'none', { s: '#b9d2ff', w: 4.5 }),
          ),
        8,
      ),
  },
});
