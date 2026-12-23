/* The pictures of the achievements, 24 by 24 pixels each with a tile behind it. Show them at 24 or 48 px.
     icon(packId, achievementId, got)   an address for an image; got === false gives the grey one for not yet earned
     badge(packId, achievementId, got)  the same as { w, h, px }, for paint()
     hasIcon(packId, achievementId)     whether it has a picture (without one, icon() gives a question mark)
   The drawings are in tools/badges.mjs, which writes icon-data.js. */
import { COLOURS, GOLD, ICONS, TILES } from './icon-data.js';

const LATER = ['#5c6173', '#787d8f', '#424656'],
  LATER_GOLD = ['#969bac', '#b4b9c8', '#6e7384'];
const N = 24;
const own = (o, k) => (o && Object.hasOwn(o, k) ? o[k] : undefined);
const find = (pack, id) => own(own(ICONS, pack), id) || own(ICONS.shared, id);
export const hasIcon = (pack, id) => !!find(pack, id);

const grey = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)),
    l = 0.16 + ((r * 0.3 + g * 0.59 + b * 0.11) / 255) * 0.62;
  return (
    '#' +
    [235, 240, 255]
      .map(v =>
        Math.round(l * v)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
};
export function badge(pack, id, got = true) {
  let runs = find(pack, id) || ICONS.unknown.unknown;
  const gold = runs[0] === '*',
    px = [],
    tile = got ? own(TILES, own(own(ICONS, pack), id) ? pack : 'shared') || TILES.shared : LATER,
    rim = got ? GOLD : LATER_GOLD;
  if (gold) runs = runs.slice(1);
  for (const [, n, c] of runs.matchAll(/(\d*)(\D)/g)) for (let i = 0; i < (+n || 1); i++) px.push(c);
  const at = (x, y) => {
    const c = px[y * N + x] || '.',
      corner = Math.min(x, N - 1 - x) + Math.min(y, N - 1 - y);
    if (corner < 2) return '';
    if (c !== '.') return got ? COLOURS[c] : grey(COLOURS[c]);
    if (x && y && x < N - 1 && y < N - 1 && corner > 2) return tile[0];
    if (gold) return x + y < 14 ? rim[1] : x + y < 30 ? rim[0] : rim[2];
    return x + y < N - 1 ? tile[1] : tile[2];
  };
  return { w: N, h: N, px: Array.from({ length: N * N }, (_, i) => at(i % N, (i / N) | 0)) };
}
function draw(pack, id, got) {
  const { px } = badge(pack, id, got),
    paths = new Map();
  for (let y = 0; y < N; y++)
    for (let x = 0, w; x < N; x += w) {
      const c = px[y * N + x];
      for (w = 1; x + w < N && px[y * N + x + w] === c;) w++;
      if (c) paths.set(c, `${paths.get(c) || ''}M${x} ${y}h${w}v1h-${w}z`);
    }
  const body = [...paths].map(([c, d]) => `<path fill="${c}" d="${d}"/>`).join('');
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges">${body}</svg>`)}`;
}
const made = new Map();
export function icon(pack, id, got = true) {
  const key = `${pack}:${id}:${got ? 1 : 0}`;
  if (!made.has(key)) made.set(key, draw(pack, id, !!got));
  return made.get(key);
}
