/* Rollo, a chameleon. His eyes stand on turrets and go where they like. */
const { path, oval, solid, only, NONE, mix, eye, sticker } = require('./kit');
const { face, posed, look } = require('./moods');
const SKIN = ['#4c9c48', '#7ed957', '#c3f2a6'];
const HEAD =
  'M22 68 C22 44 36 38 42 30 C48 14 60 2 78 0 C84 8 90 14 92 24 C98 30 106 36 110 44 C122 58 122 88 106 108 C94 126 42 126 26 110 C12 94 14 76 22 68Z';
const m = (module.exports = {
  ink: '#2b2160',
  turrets: true,
  blush: '#ff8fb1',
  cheek: [0, 1],
  heat: 0.85,
  skins: st =>
    st.rainbow ? ['#ffffff00', 'url(#rainbow)', '#ffffff66'] : st.heat ? SKIN.map(c => mix(c, '#ff3a24', st.heat)) : SKIN,
  eyes: [
    [33, 52, 23],
    [98, 54, 20],
  ],
  mouth: [64, 97, 0.95],
  bubble: [44, 112],
  nose: [66, 72, 12],
  brain: [66, 18],
  wig: [
    [6, 30, 15],
    [22, 14, 15],
    [44, 4, 14],
    [94, 8, 15],
    [114, 20, 15],
    [124, 38, 14],
  ],
  head(st) {
    const c = m.skins(st);
    return solid(
      HEAD,
      c[1],
      path('M120 40 C124 90 100 112 24 108 L20 134 L134 134 L134 40Z', c[0], NONE) +
        path('M53 28 C57 16 64 9 74 7', 'none', { s: c[2], w: 5 }) +
        (st.rainbow ? '' : path('M70 18 V31 M80 22 V34', 'none', { s: c[0], w: 4 })),
      { s: m.ink },
    );
  },
  own: {
    hide: {
      raw: () =>
        `<g opacity=".3">${path(HEAD, SKIN[1], { s: SKIN[0], w: 4 })}</g>` +
        sticker(() => m.eyes.map(([x, y, r], i) => eye(m, {}, x, y, r, i ? 1 : -1, look(1, 0.2, { lid: 0.3 }))).join('')),
    },
    vibe: () =>
      `<linearGradient id="rainbow" gradientUnits="userSpaceOnUse" x1="14" y1="20" x2="116" y2="110">${['#ff5d73', '#ff9d3c', '#ffd84a', '#4fdc8a', '#4db8ff', '#a77bff'].map((c, i) => `<stop offset="${i / 5}" stop-color="${c}"/>`).join('')}</linearGradient>` +
      posed(face(m, { eyes: { kind: 'happy' }, mouth: 'grin', rainbow: true }), 10, 1.02, 1) +
      only(''),
  },
});
