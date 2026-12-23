/* The coin: as pixels for paint(), and as an address for an image. */
const ROWS = [
    '..kkkkk..',
    '.khhhyyk.',
    'khyyyyydk',
    'khydydydk',
    'khyyyyydk',
    'kyydddydk',
    'kyyyyyydk',
    '.kyyyddk.',
    '..kkkkk..',
  ],
  INK = { k: '#6d3f17', h: '#fff1a8', y: '#ffd34d', d: '#d99526' };
const N = ROWS.length;
export const COIN = { w: N, h: N, px: [...ROWS.join('')].map(c => INK[c] || null) };
/* one row more all round, so it sits well in a line of text */
export const coinIcon = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="-1 -1 ${N + 2} ${N + 2}" shape-rendering="crispEdges">${COIN.px
    .map((c, i) => (c ? `<path fill="${c}" d="M${i % N} ${Math.floor(i / N)}h1v1h-1z"/>` : ''))
    .join('')}</svg>`,
)}`;
