// Draws plugin/icon.svg from a mascot: node tools/icon.js cobble idle plugin/icon.svg
const fs = require('fs'),
  path = require('path'),
  load = require('./load.js');
const m = load(process.argv[2] || 'cobble'),
  id = process.argv[3] || m.ids[0],
  px = m.draw(id, 0, {}),
  W = m.W;
const at = px.map((c, i) => [i % W, (i / W) | 0, c]).filter(p => p[2] && p[2].length < 9),
  xs = at.map(p => p[0]),
  ys = at.map(p => p[1]);
const x0 = Math.min(...xs),
  y0 = Math.min(...ys),
  w = Math.max(...xs) - x0 + 1,
  h = Math.max(...ys) - y0 + 1,
  s = Math.max(w, h) + 4,
  dx = ((s - w) >> 1) - x0,
  dy = ((s - h) >> 1) - y0;
let out = '';
for (let y = y0; y < y0 + h; y++)
  for (let x = x0; x < x0 + w;) {
    const c = px[y * W + x];
    let n = 1;
    while (x + n < x0 + w && px[y * W + x + n] === c) n++;
    if (c && c.length < 9) out += `<path fill="${c}" d="M${x + dx} ${y + dy}h${n}v1h-${n}z"/>`;
    x += n;
  }
fs.writeFileSync(
  path.join(__dirname, '..', process.argv[4] || 'plugin/icon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}" shape-rendering="crispEdges">${out}</svg>\n`,
);
