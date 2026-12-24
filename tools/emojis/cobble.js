/* Cobble, a wizard's hat and a rock with fire inside. Drawn after the Basalt mascot, with its author's permission. */
const { path, oval, group, solid, only, NONE, mix, spark } = require('./kit');
const { face, posed, look } = require('./moods');
const SKIN = ['#50515f', '#7b7e90', '#a5a8b8'],
  HAT = ['#b23e19', '#e25a24', '#ff935a'];
const hat = () =>
  solid(
    'M26 42 C30 20 48 4 72 2 C94 0 112 8 116 26 C108 24 102 22 96 24 C100 30 102 38 104 44Z',
    HAT[1],
    path('M84 0 C86 20 90 34 88 50 L124 50 L124 0Z', HAT[0], NONE) +
      path('M38 28 C44 16 56 9 68 7', 'none', { s: HAT[2], w: 5 }) +
      path('M20 34 C50 40 80 40 110 34 V50 H20Z', '#54180f', NONE) +
      path('M40 40.5 H46 M58 42 H64 M76 41.5 H82', 'none', { s: '#ffe293', w: 4 }),
  ) + path('M4 46 C26 38 102 38 124 46 C128 52 120 56 108 56 C80 52 48 52 20 56 C6 56 0 52 4 46Z', HAT[1], {});
const m = (module.exports = {
  ink: '#17131c',
  blush: '#ff9a62',
  iris: '#ff8a2e',
  brows: false,
  inside: { inside: '#5a1010', tongue: '#ff8a3a', hot: true },
  skins: st => (st.stone ? ['#6d7466', '#a3ab96', '#cdd3bf'] : st.heat ? SKIN.map(c => mix(c, '#ff2a1e', st.heat)) : SKIN),
  eyes: [
    [39, 74, 14],
    [89, 74, 14],
  ],
  mouth: [64, 102, 0.84],
  bubble: [42, 108],
  nose: [64, 86, 11],
  brain: [64, 50],
  heat: 0.6,
  wig: [
    [4, 104, 14],
    [-1, 84, 15],
    [2, 64, 14],
    [124, 104, 14],
    [129, 84, 15],
    [126, 64, 14],
  ],
  onBrain: () => group('translate(-2 -44) rotate(-10) scale(.42) translate(-64 -50)', hat()),
  head(st) {
    const c = m.skins(st);
    return (
      solid(
        'M12 74 C12 54 28 44 64 44 C100 44 116 56 117 80 C117 108 104 124 64 124 C24 124 12 106 12 74Z',
        c[1],
        path('M112 50 C116 96 92 112 20 112 L20 134 L134 134 L134 50Z', c[0], NONE) +
          path('M12 92 L22 97 L20 106 L31 113 M117 82 L107 89 L111 99 L101 108', 'none', { s: '#ff7d26', w: 5 }),
      ) + (st.bare ? '' : hat())
    );
  },
  own: {
    moai: () =>
      posed(
        solid(
          'M26 50 H104 L108 100 C108 128 92 136 64 136 C38 136 22 128 22 100Z',
          '#a3ab96',
          path('M104 40 C106 100 90 124 26 124 V142 H116 V40Z', '#747b6c', NONE),
        ) +
          only(
            path('M30 66 H54 V74 H32Z M76 66 H98 V74 H76Z', '#3f453b', { s: '#3f453b' }) +
              path('M42 118 H88', 'none', { s: '#3f453b', w: 8 }),
          ) +
          solid('M56 62 H74 L82 100 C76 106 54 106 48 100Z', '#b7bea9', path('M70 60 L76 110 H90 V60Z', '#7f8776', NONE), {
            w: 4.5,
          }) +
          hat(),
        0,
      ),
    nope: () =>
      path('M0 138 V34', 'none', { w: 19 }) +
      only(path('M0 138 V34', 'none', { s: '#8a5830', w: 9 })) +
      oval(0, 20, 18, 18, '#ffb347', {}) +
      only(oval(-1, 18, 11, 11, '#fff3c0', NONE)) +
      posed(face(m, { eyes: look(-0.2, 0.3, { size: 0.9, lid: 0.36, tilt: -20 }), mouth: 'wail', loud: 1.05 }), -4, 1, 1, 14, 0) +
      spark(26, 0, 0.7) +
      spark(-24, 2, 0.7) +
      require('./kit').hand(m, {}, 'fist', 2, 96, 1.1),
  },
});
