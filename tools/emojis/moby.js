/* Moby, a small whale. Everything fits in him. */
const { path, group, solid, only, NONE, mix, drop, eye } = require('./kit');
const { face, posed } = require('./moods');
const SKIN = ['#3949cf', '#5873ff', '#a9b9ff'];
const m = (module.exports = {
  ink: '#111b4a',
  blush: '#ff9ac0',
  cheek: [0, 0],
  skins: st => (st.heat ? SKIN.map(c => mix(c, '#ff2a3a', st.heat)) : SKIN),
  eyes: [
    [36, 60, 16],
    [90, 60, 16],
  ],
  mouth: [63, 98, 0.86],
  bubble: [40, 106],
  nose: [63, 74, 12],
  brain: [60, 30],
  wig: [
    [0, 58, 15],
    [8, 36, 16],
    [26, 20, 16],
    [48, 12, 14],
    [96, 26, 15],
    [116, 42, 15],
    [126, 62, 14],
  ],
  head(st) {
    const c = m.skins(st);
    return (
      path('M88 34 C98 28 98 20 92 14 C98 4 108 6 111 14 C118 6 128 12 126 22 C120 30 112 32 112 48Z', c[1], { s: m.ink }) +
      solid(
        'M8 86 C4 46 32 22 62 22 C98 22 124 50 121 88 C120 114 104 123 64 123 C24 123 10 112 8 86Z',
        c[1],
        path('M112 40 C120 70 100 90 60 90 L130 130 L140 40Z', c[0], NONE) +
          path('M0 88 C30 76 96 76 130 88 V134 H0Z', '#ffffff', NONE) +
          path('M0 112 C30 124 100 124 130 108 V134 H0Z', '#b4dcfb', NONE) +
          path('M28 38 C38 30 50 27 60 27', 'none', { s: c[2], w: 5 }),
        { s: m.ink },
      )
    );
  },
  own: {
    spout() {
      const w = 'M58 34 V4 M58 6 C56 -14 34 -14 30 4 M58 6 C60 -14 82 -14 86 4';
      return (
        path(w, 'none', { s: m.ink, w: 23 }) +
        only(
          path(w, 'none', { s: '#6cc8ff', w: 13 }) + path('M55 30 V4 M54 0 C50 -10 40 -9 36 -2', 'none', { s: '#e2f6ff', w: 4 }),
        ) +
        posed(face(m, { eyes: { kind: 'happy' }, mouth: 'grin', loud: 0.95, blush: true }), 0) +
        drop(14, 12, 0.9) +
        drop(104, 8, 0.8)
      );
    },
    gulp() {
      const hole = 'M10 90 C8 66 34 62 64 62 C94 62 120 66 118 90 C116 116 92 124 64 124 C36 124 12 116 10 90Z';
      return posed(
        m.head({}) +
          eye(m, {}, 40, 46, 13, -1, { kind: 'happy' }) +
          eye(m, {}, 86, 46, 13, 1, { kind: 'happy' }) +
          solid(hole, '#5c1030', path('M24 128 C20 104 50 98 64 104 C78 98 108 104 104 128Z', '#ff6f94', NONE), { s: m.ink }) +
          group(
            'translate(62 88) rotate(-8)',
            path('M16 0 L34 -14 V14Z', '#e08a1e', { w: 4.5 }) +
              solid(
                'M-28 0 C-18 -20 10 -18 20 0 C10 18 -18 20 -28 0Z',
                '#ffb52e',
                path('M-30 4 C-10 14 10 10 24 -4 V24 H-30Z', '#e08a1e', NONE),
                { w: 4.5 },
              ) +
              only(path('M-15 -4 V-3', 'none', { w: 7 })),
          ),
        0,
        1.02,
        1,
      );
    },
  },
});
