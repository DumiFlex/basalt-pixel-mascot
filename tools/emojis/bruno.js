/* Bruno, a capybara, with his bird. */
const { path, oval, group, solid, only, NONE, mix, steam, yuzu } = require('./kit');
const { face, posed, look } = require('./moods');
const SKIN = ['#9c5e3a', '#c98850', '#ecc08a'],
  NOSE = ['#4e2a28', '#6d4038', '#936050'];
const bird = () =>
  path('M74 12 C82 6 90 2 94 2 C96 10 90 20 84 22Z', '#e09a2b', { w: 4.5 }) +
  oval(66, 13, 15, 12, '#ffd04f', { w: 4.5 }) +
  path('M52 10 L40 15 L52 18Z', '#ff7a3a', { w: 4 }) +
  only(oval(59, 10, 2.6, 3.2, '#17131f', NONE) + path('M68 14 C74 18 78 14 79 10', 'none', { w: 3.5 }));
const m = (module.exports = {
  ink: '#17131f',
  blush: '#f0906a',
  cheek: [6, 0],
  skins: st => (st.heat ? SKIN.map(c => mix(c, '#ff2a1e', st.heat)) : SKIN),
  eyes: [
    [62, 44, 12],
    [100, 50, 14.5],
  ],
  mouth: [44, 109, 0.72],
  bubble: [6, 100],
  nose: [24, 66, 14],
  brain: [76, 28],
  spray: [44, 24],
  wig: [
    [26, 34, 14],
    [122, 72, 16],
    [128, 48, 16],
    [118, 26, 16],
    [98, 14, 15],
    [42, 22, 14],
  ],
  head(st) {
    const c = m.skins(st),
      n = st.heat ? NOSE.map(x => mix(x, '#c01818', 0.5)) : NOSE;
    return (
      oval(108, 30, 12, 12, c[0], {}) +
      only(oval(108, 31, 5, 5, NOSE[1], NONE)) +
      solid(
        'M16 112 C4 102 2 82 6 66 C10 50 24 44 40 38 C54 24 82 18 102 28 C126 38 129 70 128 98 C127 120 118 130 96 130 L44 130 C30 130 22 122 16 112Z',
        c[1],
        path('M128 40 C126 92 102 116 30 117 L30 136 L138 136 L138 40Z', c[0], NONE) +
          path('M44 40 C58 28 82 24 98 31', 'none', { s: c[2], w: 5 }),
      ) +
      solid(
        'M8 66 C12 52 42 48 54 58 C64 70 62 88 50 93 C34 98 12 95 7 86 C5 80 6 72 8 66Z',
        n[1],
        path('M0 86 C20 95 50 91 62 68 L70 110 L0 110Z', n[0], NONE) +
          path('M16 61 C26 56 38 56 46 60', 'none', { s: n[2], w: 4 }),
        { w: 4.5 },
      ) +
      only(oval(18, 72, 4, 5, m.ink, NONE) + oval(40, 71, 4.5, 5.5, m.ink, NONE)) +
      (st.bare ? '' : bird())
    );
  },
  own: {
    yuzu: () =>
      posed(face(m, { eyes: look(-0.2, 0.3, { lid: 0.52 }), mouth: 'flat', loud: 1.1, bare: true }), 0, 1.06, 0.94) +
      yuzu(72, 14, 1.25),
    spa() {
      const w =
        'M-14 116 C-2 106 10 122 24 114 C38 106 50 122 64 114 C78 106 90 122 104 114 C118 106 130 120 142 112 V132 C142 144 -14 144 -14 132Z';
      return (
        posed(face(m, { eyes: { kind: 'closed' }, mouth: 'smile', blush: true, bare: true }), 0, 1, 1, 0, -4) +
        solid(
          'M50 16 C48 6 52 2 60 2 H94 C102 2 106 8 104 18 C100 26 54 24 50 16Z',
          '#ffffff',
          path('M46 12 H110', 'none', { s: '#ff7d8e', w: 5 }),
        ) +
        solid(
          w,
          '#4aa9f0',
          path('M-14 122 C-2 112 10 128 24 120 C38 112 50 128 64 120 C78 112 90 128 104 120 C118 112 130 126 142 118', 'none', {
            s: '#c9edff',
            w: 5,
          }),
        ) +
        yuzu(4, 114, 0.95) +
        yuzu(118, 114, 0.8) +
        steam(24, 26, 1.1) +
        steam(136, 30, 1.1)
      );
    },
  },
});
