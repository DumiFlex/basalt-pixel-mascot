/* Gus, a goose. His beak is his mouth. */
const { path, oval, group, solid, only, NONE, mix } = require('./kit');
const { face, posed, look } = require('./moods');
const SKIN = ['#c3cbe4', '#ffffff', '#ffffff'];
const UP = 'M68 28 C48 24 26 16 7 8 C2 22 8 34 22 40 C38 47 54 50 70 52Z',
  LOW = 'M72 62 C52 74 32 88 15 106 C30 118 50 112 62 100 C72 90 78 78 80 66Z';
const beak = ['#d9641c', '#ff9a34', '#ffd08a'];
const m = (module.exports = {
  ink: '#17131f',
  blush: '#ffb3c4',
  cheek: [0, 2],
  heat: 0.6,
  skins: st => (st.heat ? SKIN.map(c => mix(c, '#ff3b30', st.heat)) : SKIN),
  hand: ['#c3cbe4', '#ffffff'],
  eyes: [
    [60, 36, 13],
    [94, 42, 16],
  ],
  mouth: [36, 66, 1],
  bubble: [22, 90],
  nose: [14, 58, 12],
  brain: [78, 27],
  spray: [46, 28],
  wig: [
    [116, 66, 15],
    [122, 44, 16],
    [112, 22, 16],
    [94, 8, 15],
    [40, 22, 13],
    [54, 8, 14],
  ],
  head(st) {
    const c = m.skins(st);
    return solid(
      'M58 122 C62 106 58 96 50 84 C38 66 40 30 66 17 C94 4 121 22 119 54 C118 78 113 98 124 122Z',
      c[1],
      path('M126 20 C132 60 102 90 106 134 L140 134 L140 20Z', c[0], NONE) +
        path('M54 80 C64 96 78 98 90 90 C78 112 68 104 60 102Z', mix(c[0], c[1], 0.55), NONE),
    );
  },
  say(st) {
    const k = { pog: 1, wail: 0.85, grin: 0.72, open: 0.55, grit: 0.42, o: 0.3 }[st.mouth],
      o = {};
    if (k) {
      const wide = `translate(0 56) scale(1 ${k}) translate(0 -53)`,
        inside = 'M64 40 C42 44 26 40 14 32 C24 58 22 84 18 104 C42 100 66 88 74 66Z';
      const teeth =
        st.mouth === 'grit'
          ? path('M10 30 L70 48 L74 70 L18 104Z', '#fff', NONE) +
            path('M28 30 V110 M40 30 V110 M52 30 V110 M8 68 H72', 'none', { s: '#6a5f7d', w: 4 })
          : path('M64 72 C48 64 34 72 25 92 C38 98 58 88 66 78Z', '#ff6f86', NONE);
      return group(
        wide,
        solid(inside, '#6d1024', teeth) +
          solid(LOW, beak[1], path('M22 116 C46 112 68 96 82 64 L92 110Z', beak[0], NONE)) +
          solid(
            UP,
            beak[1],
            path('M0 22 C22 40 42 46 72 47 L72 62 L0 62Z', beak[0], NONE) +
              path('M12 13 C26 21 42 26 62 31', 'none', { s: beak[2], w: 4 }),
          ),
      );
    }
    const turn = { frown: -14, wobble: -10, small: -4, smile: 5, smirk: 6 }[st.mouth] || 0;
    const line =
      {
        smile: 'M22 68 C46 74 68 72 80 56',
        smirk: 'M22 68 C46 74 70 70 84 52',
        frown: 'M20 68 C44 62 64 66 76 82',
        wobble: 'M20 68 C30 62 38 74 48 68 C56 62 64 72 74 70',
        doubt: 'M20 70 C36 62 50 76 76 62',
      }[st.mouth] || 'M20 68 C44 70 60 70 74 68';
    return group(
      `rotate(${turn} 74 60)`,
      solid(
        'M72 42 C52 40 28 46 8 60 C2 66 8 74 20 76 C36 86 60 88 76 80 C82 66 80 52 72 42Z',
        beak[1],
        path(`${line} L84 96 H8Z`, beak[0], NONE) + path('M22 58 C36 51 50 48 62 48', 'none', { s: beak[2], w: 4 }),
      ) + only(path(line, 'none', o) + oval(44, 57, 3, 2.2, '#8a3a10', NONE)),
    );
  },
  own: {
    honk: () =>
      posed(face(m, { eyes: look(-0.5, 0.3, { size: 0.7, lid: 0.38, tilt: -22 }), mouth: 'pog', loud: 1 }), 6, 1.05, 1) +
      ['M-14 34 L-30 26', 'M-16 58 L-34 58', 'M-14 82 L-30 90']
        .map(d => path(d, 'none', { w: 15 }) + only(path(d, 'none', { s: '#ff4d3a', w: 7 })))
        .join(''),
    knife() {
      const blade = 'M6 66 C-14 50 -26 22 -26 -8 C-10 -2 14 22 26 58Z';
      return (
        posed(
          face(m, {
            eyes: [look(-0.4, 0.2, { size: 0.75, lid: 0.42, tilt: -22 }), look(-0.6, 0.2, { size: 0.75, lid: 0.36, tilt: -22 })],
          }),
          -4,
        ) +
        group(
          'translate(-2 4)',
          solid(blade, '#e6ecf6', path('M6 66 C-12 46 -22 20 -26 -8 L-40 0 L0 80Z', '#9fabc4', NONE)) +
            path('M10 58 L30 50 L52 96 C50 106 38 110 32 104Z', '#7a4a2c', {}) +
            only(oval(28, 72, 3, 3, '#e6ecf6', NONE) + oval(36, 90, 3, 3, '#e6ecf6', NONE)),
        ) +
        m.say({ mouth: 'smirk' })
      );
    },
  },
});
