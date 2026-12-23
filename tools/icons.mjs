/* The little pictures in the menu of the pages, straight from the drawings, so they never fall behind them:
   node tools/icons.mjs writes site/<id>.svg for every mascot. */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { packs } from '../dist/pixel-mascots.mjs';
import { starter } from './starter.mjs';

for (const p of [...packs, (await starter()).pack]) {
  const px = p.draw(p.states.idle[0], 0, { ...p.dress(p.wear[0].id, p.colours[0].id), shadow: false }),
    on = px.flatMap((c, i) => (c ? [[i % p.W, Math.floor(i / p.W)]] : [])),
    xs = on.map(q => q[0]),
    ys = on.map(q => q[1]),
    [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)],
    size = Math.max(x1 - x0, y1 - y0) + 3,
    left = x0 - Math.floor((size - (x1 - x0 + 1)) / 2),
    top = y0 - Math.floor((size - (y1 - y0 + 1)) / 2);
  let paths = '';
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1;) {
      const c = px[y * p.W + x];
      let end = x + 1;
      if (c) {
        while (end <= x1 && px[y * p.W + end] === c) end++;
        paths += `<path fill="${c}" d="M${x - left} ${y - top}h${end - x}v1h${x - end}z"/>`;
      }
      x = end;
    }
  writeFileSync(
    fileURLToPath(new URL(`../site/${p.id}.svg`, import.meta.url)),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges">${paths}</svg>\n`,
  );
}
