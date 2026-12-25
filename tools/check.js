/* Looks for trouble in every animation of a mascot, frame by frame.
     node tools/check.js cobble            all of them
     node tools/check.js cobble hello,wave only these
   jump    more of the picture changes in one frame than usual
   in/out  that many pixels appear or vanish away from anything that was there
   seam    a loop whose last frame does not meet its first
   air     something as big as a prop comes out of nowhere (or goes there), see air.js
   edge    drawn up against the side of the canvas, so probably cut off */
const [name = 'cobble', only] = process.argv.slice(2),
  m = require('./load')(name),
  { W, H } = m,
  air = require('./air');
const solid = c => c && c.length < 9;
const near = (d, i, r) => {
  const x = i % W,
    y = (i / W) | 0;
  for (let v = Math.max(0, y - r); v <= Math.min(H - 1, y + r); v++)
    for (let u = Math.max(0, x - r); u <= Math.min(W - 1, x + r); u++) if (d[v * W + u]) return true;
  return false;
};
const fresh = (a, b, r = 4) => b.reduce((n, c, i) => n + (solid(c) && !near(a, i, r) ? 1 : 0), 0);
const changed = (a, b) => a.reduce((n, c, i) => n + (!c !== !b[i] ? 1 : 0), 0);

let bad = 0;
for (const id of only ? only.split(',') : m.ids) {
  const once = m.once(id),
    F = Array.from({ length: m.total(id) }, (_, f) => m.draw(id, f)),
    notes = [];
  const steps = F.slice(1).map((d, i) => changed(F[i], d)),
    usual = [...steps].sort((x, y) => x - y)[steps.length >> 1];
  const list = (label, l) => {
    if (l.length) notes.push(label + ' ' + l.map(([f, n]) => `${f}:${n}`).join(' '));
  };
  list(
    'jump',
    steps.map((n, i) => [i + 1, n]).filter(([, n]) => n > Math.max(250, usual * 4)),
  );
  list(
    'in',
    F.slice(1)
      .map((d, i) => [i + 1, fresh(F[i], d)])
      .filter(([, n]) => n > 20),
  );
  list(
    'out',
    F.slice(1)
      .map((d, i) => [i + 1, fresh(d, F[i])])
      .filter(([, n]) => n > 20),
  );
  const { comes, goes } = air(F, W, H);
  list('air in', comes);
  list('air out', goes);
  if (!once && !m.props(id)) {
    const n = changed(F[F.length - 1], F[0]);
    if (n > Math.max(100, usual * 3)) notes.push('seam ' + n);
  }
  const edge = F.flatMap((d, f) => (d.some((c, i) => solid(c) && (i % W === 0 || i % W === W - 1 || i < W)) ? [f] : []));
  if (edge.length) notes.push(`edge ${edge[0]}-${edge[edge.length - 1]}`);
  if (notes.length) {
    bad++;
    console.log(id.padEnd(12) + notes.join(' | '));
  }
}
console.log(`${bad} worth a look. Quick moves show up here too, so judge them with tools/sheet.py.`);
