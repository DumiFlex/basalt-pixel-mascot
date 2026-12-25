/* The twenty moods every mascot has. Each has its own pose and outline, so it can be told apart when it is tiny. */
const {
  path,
  oval,
  group,
  solid,
  only,
  tube,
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
  hand,
  arm,
} = require('./kit');

/* The head with a face on it. eyes: one for both or [left, right]; brows: [up, tilt] or one per eye; pose: turned, wide, high */
function face(m, st) {
  const [a, b] = Array.isArray(st.eyes) ? st.eyes : [st.eyes, st.eyes],
    big = st.big || 1;
  let s = m.head(st);
  if (st.blush)
    s += only(
      m.eyes
        .map(([x, y, r], i) =>
          oval(x + (i ? 1 : -1) * r * 0.5 + (m.cheek?.[0] || 0), y + r + 9 + (m.cheek?.[1] || 0), r * 0.55, r * 0.3, m.blush, {
            s: null,
          }),
        )
        .join(''),
    );
  if (a) s += m.eyes.map(([x, y, r], i) => eye(m, st, x, y, r * big, i ? 1 : -1, i ? b : a)).join('');
  if (st.brows && m.brows !== false)
    s += m.eyes
      .map(([x, y, r], i) => {
        const k = Array.isArray(st.brows[0]) ? st.brows[i] : st.brows;
        return k ? brow(m, x, y, r * big, i ? 1 : -1, k[0], k[1]) : '';
      })
      .join('');
  if (st.mouth) s += m.say ? m.say(st) : mouth(m, st.mouth, m.mouth[0], m.mouth[1], m.mouth[2] * (st.loud || 1), st.askew || 0);
  return s;
}
const posed = (s, turn = 0, wide = 1, high = 1, x = 0, y = 0) =>
  group(`translate(${x} ${y}) rotate(${turn} 64 72) translate(64 100) scale(${wide} ${high}) translate(-64 -100)`, s);
const look = (px, py, more) => ({ kind: 'look', px, py, ...more });
const at = (m, i) => m.eyes[i];

const shades = m => {
  const [[a, b, r], [c, d, q]] = m.eyes,
    k = Math.max(r, 15),
    l = Math.max(q, 15),
    y = (b + d) / 2 - 8,
    tip = c + l + 8;
  const lens = (x, w) =>
    `M${x - w * 1.1} ${y - 5} H${x + w * 1.1} L${x + w * 0.95} ${y + w * 0.75} C${x + w * 0.5} ${y + w * 1.25} ${x - w * 0.5} ${y + w * 1.25} ${x - w * 0.95} ${y + w * 0.75}Z`;
  return (
    path(`M${a - k * 1.2} ${y - 3} H${tip}`, 'none', { s: '#0c0a14', w: 9 }) +
    path(lens(a, k), '#0c0a14', { s: '#0c0a14' }) +
    path(lens(c, l), '#0c0a14', { s: '#0c0a14' }) +
    only(
      [
        [a, k],
        [c, l],
      ]
        .map(([x, w]) =>
          path(
            `M${x - w * 0.6} ${y + 3} L${x + w * 0.05} ${y + w * 0.72} M${x} ${y + 3} L${x + w * 0.5} ${y + w * 0.55}`,
            'none',
            { s: '#fff', w: w * 0.24 },
          ),
        )
        .join(''),
    )
  );
};

const MOODS = {
  pog: m =>
    posed(face(m, { eyes: look(0, 0, { size: 0.5 }), big: 1.18, brows: [6, 12], mouth: 'pog', loud: 1.12 }), -3, 0.95, 1.08),
  lul: m =>
    posed(face(m, { eyes: { kind: 'squeeze' }, mouth: 'grin' }), -10, 1.04, 0.97) +
    drop(4, 88, 1.25, 28) +
    drop(123, 74, 1.25, -28),
  love: m =>
    posed(face(m, { eyes: { kind: 'heart' }, big: 1.3, mouth: 'open', blush: true }), 8) +
    heart(8, 18, 0.75, -18) +
    heart(124, 104, 0.6, 16),
  cool: m => posed(face(m, { mouth: 'smirk' }) + shades(m), -7) + spark(118, 24, 1),
  ok: m =>
    posed(
      face(m, {
        eyes: [{ kind: 'closed' }, look(0, 0, { size: 1.3 })],
        brows: [null, [5, -8]],
        mouth: 'grin',
        loud: 0.8,
        blush: true,
      }),
      7,
    ) + hand(m, {}, 'thumb', 116, 108, 1.35, 8),
  think: m =>
    posed(
      face(m, {
        eyes: [look(0.2, -0.1, { lid: 0.42, tilt: -4 }), look(0.5, -1, { size: 0.95 })],
        brows: [null, [7, -14]],
        mouth: 'doubt',
        loud: 0.9,
      }),
      6,
    ) + hand(m, {}, 'chin', 34, 122, 1.1, -6),
  sus: m =>
    posed(
      face(m, { eyes: [look(1, 0.3, { lid: 0.48, low: 0.2 }), look(1, 0.3, { lid: 0.36, low: 0.16 })], mouth: 'small', loud: 1 }),
      0,
      1.1,
      0.92,
    ),
  stonks(m) {
    const d = 'M-2 132 L36 112 L62 130 L122 66',
      tip = 'M104 54 L142 42 L134 82Z';
    return (
      posed(
        face(m, {
          eyes: look(0.7, -0.2, { lid: 0.38 }),
          brows: [
            [4, 0],
            [8, -10],
          ],
          mouth: 'smirk',
        }),
        -5,
        1,
        1,
        -4,
        -8,
      ) +
      path(d, 'none', { w: 20 }) +
      path(tip, '#ff8a24', { w: 6 }) +
      only(path(d, 'none', { s: '#ff8a24', w: 10 }) + path(tip, '#ff8a24', { s: null }))
    );
  },
  bigbrain(m) {
    const [x, y] = m.brain,
      d =
        'M-50 6 C-64 -4 -58 -24 -44 -26 C-44 -44 -22 -50 -12 -42 C-4 -54 20 -52 24 -42 C40 -48 54 -34 48 -22 C64 -18 62 4 48 8 C40 20 20 16 12 12 C2 20 -14 20 -20 12 C-30 18 -44 16 -50 6Z';
    return (
      posed(
        face(m, {
          eyes: look(0, 0.2, { lid: 0.45 }),
          brows: [
            [4, -8],
            [4, -8],
          ],
          mouth: 'smirk',
          bare: true,
        }),
        0,
        0.92,
        0.84,
        0,
        14,
      ) +
      group(
        `translate(${x} ${y})`,
        solid(
          d,
          '#ff9dbb',
          path('M-60 8 C-20 14 30 8 62 -14 V30 H-60Z', '#e8709a', { s: null }) +
            path(
              'M-2 -46 C-6 -30 6 -22 0 14 M-42 -24 C-30 -28 -22 -20 -26 -10 M-48 0 C-36 -6 -28 0 -26 6 M20 -40 C14 -30 24 -24 32 -28 M46 -20 C36 -18 30 -10 34 -2 M14 -8 C20 -12 24 -4 18 4 M-18 -36 C-20 -28 -14 -22 -10 -22',
              'none',
              { s: '#b83d6e', w: 4.5 },
            ),
        ) + (m.onBrain ? m.onBrain() : ''),
      ) +
      spark(4, 18, 0.9) +
      spark(126, 14, 1.1)
    );
  },
  popcorn(m) {
    const pop = (x, y, s = 1) =>
        group(
          `translate(${x} ${y}) scale(${s})`,
          solid(
            'M-9 3 C-14 -3 -8 -10 -3 -8 C0 -14 9 -11 8 -5 C14 -3 12 7 5 6 C2 11 -7 10 -9 3Z',
            '#fff3c4',
            path('M-10 6 C0 4 6 2 10 -6 L16 12 H-10Z', '#f2c14a', { s: null }),
            { w: 4.5 / s, k: s },
          ),
        ),
      b = 'M-31 -14 H31 L23 34 C22 38 -22 38 -23 34Z';
    return (
      posed(
        face(m, { eyes: look(0.5, 0.9, { size: 1.25 }), big: 1.06, brows: [5, 8], mouth: 'open', loud: 1 }),
        -4,
        1,
        1,
        -6,
        -6,
      ) +
      group(
        'translate(94 118) rotate(7)',
        pop(-20, -20, 1.2) +
          pop(20, -20, 1.2) +
          pop(-1, -26, 1.35) +
          pop(-11, -14, 1.1) +
          pop(12, -13, 1.1) +
          solid(
            b,
            '#fff',
            path('M-31 -20 H-19 L-14 40 H-26Z M-7 -20 H6 L5 40 H-5Z M19 -20 H32 L26 40 H14Z', '#ea3347', { s: null }),
          ),
      ) +
      pop(126, 70, 1.15) +
      pop(108, 52, 0.8) +
      hand(m, {}, 'fist', 68, 132, 0.95) +
      hand(m, {}, 'fist', 122, 130, 0.95)
    );
  },
  sip: m =>
    posed(
      face(m, {
        eyes: [look(1, 0.2, { lid: 0.5 }), look(1, 0.2, { lid: 0.5 })],
        brows: [
          [4, 0],
          [9, -12],
        ],
      }),
      4,
    ) +
    mug(m.mouth[0], m.mouth[1] + 9, 1.25) +
    hand(m, {}, 'fist', m.mouth[0] + 35, m.mouth[1] + 14, 1) +
    (m.mouth[0] < 50 ? steam(m.mouth[0] - 38, m.mouth[1] + 2, 1.1) : ''),
  comfy(m) {
    const c = ['#5a49a3', '#8a74de', '#b7a6f7'],
      stars = [
        [2, 62],
        [18, 18],
        [58, -9],
        [104, 8],
        [127, 52],
        [14, 126],
        [52, 134],
        [92, 132],
        [122, 112],
      ];
    const back = 'M-6 134 C-16 74 2 -16 64 -18 C126 -16 144 74 134 134Z',
      front = 'M-8 104 C10 98 26 112 64 114 C102 112 118 98 136 104 C142 128 138 146 126 146 H2 C-10 146 -14 128 -8 104Z';
    const dots = (l, d) =>
      only(
        l
          .map(([x, y]) =>
            group(
              `translate(${x} ${y}) scale(.42)`,
              path('M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z', '#ffe066', { s: null }),
            ),
          )
          .join(''),
      );
    return (
      solid(back, c[1], path('M64 -30 C140 -20 150 80 120 140 H150 V-30Z', c[0], { s: null })) +
      dots(stars.slice(0, 5)) +
      posed(face(m, { eyes: { kind: 'closed' }, mouth: 'smile', loud: 0.9, blush: true }), 0, 0.93, 0.93, 0, 8) +
      solid(
        front,
        c[1],
        path('M-10 134 C40 146 100 140 140 112 V150 H-10Z', c[0], { s: null }) +
          path('M-8 108 C10 102 26 116 64 118 C102 116 118 102 136 108', 'none', { s: c[2], w: 6 }),
      ) +
      dots(stars.slice(5))
    );
  },
  sleep: m =>
    posed(face(m, { eyes: { kind: 'closed' }, mouth: 'o', loud: 1.1 }), 12, 1.05, 0.92, 0, 4) +
    group(
      `translate(${m.bubble[0]} ${m.bubble[1]})`,
      oval(0, 0, 15, 15, '#bfe6ff', {}) + only(path('M-7 -4 C-6 -8 -3 -9 0 -9', 'none', { s: '#fff', w: 4 })),
    ) +
    letterZ(108, 14, 1.35, 8) +
    letterZ(88, -6, 0.85, -6),
  sad: m =>
    posed(face(m, { eyes: { kind: 'wet' }, big: 1.15, brows: [4, 20], mouth: 'frown', loud: 0.85 }), 7, 1.03, 0.95) +
    drop(at(m, 0)[0] - 12, at(m, 0)[1] + 34, 1.3),
  cry: m =>
    posed(face(m, { eyes: { kind: 'closed' }, brows: [2, 24], mouth: 'wail', loud: 1.1 }), 0, 1.06, 0.94) +
    jet(at(m, 0)[0] - 4, at(m, 0)[1] + 6, -1, 126 - at(m, 0)[1], m.spray?.[0] || 34) +
    jet(at(m, 1)[0] + 4, at(m, 1)[1] + 6, 1, 126 - at(m, 1)[1], m.spray?.[1] || 34),
  salute(m) {
    const [x, y, r] = at(m, 1);
    return (
      posed(face(m, { eyes: [{ kind: 'wet' }, { kind: 'wet' }], brows: [[4, -10], null], mouth: 'wobble', loud: 0.8 }), -4) +
      drop(at(m, 0)[0] - 8, at(m, 0)[1] + 32, 1.1) +
      arm(m, {}, `M126 132 L136 ${y + 34} L${x + 24} ${y - r + 4}`, 20) +
      hand(m, {}, 'flat', x + 8, y - r - 2, 1.05, 18)
    );
  },
  facepalm(m) {
    const [[a, b], [c, d]] = m.eyes,
      x = (a + c) / 2,
      y = (b + d) / 2;
    return (
      posed(face(m, { eyes: { kind: 'closed' }, mouth: 'grit', loud: 0.7 }), 9, 1, 0.97) +
      arm(m, {}, `M122 138 L${x + 20} ${y + 16}`, 24) +
      hand(m, {}, 'palm', x + 4, y + 4, 1.35, -14)
    );
  },
  rage: m =>
    puff(12, 22, 1) +
    puff(118, 18, 1, -1) +
    posed(
      face(m, {
        eyes: look(0, 0.3, { size: 0.55, lid: 0.34, tilt: -24 }),
        big: 1.08,
        brows: [0, -24],
        mouth: 'grit',
        loud: 1.12,
        heat: m.heat || 0.72,
      }),
      -3,
      1.06,
      0.96,
    ) +
    vein(108, 34, 1.15),
  clown(m) {
    const c = [
        ['#d42f2f', '#ff5545'],
        ['#2b86d4', '#54bfff'],
        ['#dc9c18', '#ffd23f'],
      ],
      [x, y, r] = m.nose;
    const curl = ([a, b, q], i) =>
      solid(
        `M${a - q} ${b} a${q} ${q} 0 1 0 ${2 * q} 0 a${q} ${q} 0 1 0 ${-2 * q} 0Z`,
        c[i % 3][1],
        path(
          `M${a - q} ${b + q * 0.5} C${a} ${b + q} ${a + q * 0.6} ${b + q * 0.3} ${a + q * 0.7} ${b - q} H${a + q * 2} V${b + q * 2} H${a - q}Z`,
          c[i % 3][0],
          { s: null },
        ),
      );
    return (
      m.wig.map(curl).join('') +
      posed(face(m, { eyes: [look(-0.6, -0.3), look(0.6, 0.3)], big: 1.05, mouth: 'grin', loud: 0.85, blush: true }), 0) +
      (m.wigFront || []).map(curl).join('') +
      only(
        m.eyes
          .map(([a, b, q]) => path(`M${a - 5} ${b - q - 5} L${a} ${b - q - 17} L${a + 5} ${b - q - 5}Z`, '#3d7bff', { s: null }))
          .join(''),
      ) +
      oval(x, y, r, r, '#f0283f', {}) +
      only(oval(x - r * 0.35, y - r * 0.35, r * 0.25, r * 0.25, '#ffc2cd', { s: null }))
    );
  },
  fine: m =>
    flame(8, 116, 1.25, 1.7) +
    flame(118, 112, 1.25, 1.9) +
    flame(46, 60, 1, 1.35) +
    flame(88, 56, 1, 1.3) +
    posed(face(m, { eyes: look(0, 0, { size: 1.05 }), mouth: 'smile', loud: 1.1 }), 0, 0.95, 0.95) +
    drop(at(m, 1)[0] + at(m, 1)[2] + 4, at(m, 1)[1] - at(m, 1)[2] + 2, 0.8) +
    flame(20, 136, 0.95) +
    flame(52, 138, 0.65) +
    mug(104, 116, 1.25),
};
module.exports = { MOODS, face, posed, look };
