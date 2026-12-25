/* Finds a thing that turns into another one from one picture to the next: a long scroll that lands as a square, a cup that is bigger once
   he holds it. Growing, opening and rolling out are fine, because they take their time. */
const NEAR = 5, // how far a thing may move between two pictures
  LEAST = 16, // pixels: smaller ones are sparks, notes and drops
  STEP = 3; // so much wider or higher at once is a jump
const { loose } = require('./air.js');
const box = (q, W) => {
  let [a, b, c, e] = [1e9, 1e9, -1, -1];
  for (const k of q) {
    const x = k % W,
      y = (k / W) | 0;
    if (x < a) a = x;
    if (x > c) c = x;
    if (y < b) b = y;
    if (y > e) e = y;
  }
  return { x: a, y: b, w: c - a + 1, h: e - b + 1, X: c, Y: e, n: q.length };
};
const near = (a, b) => a.x - NEAR <= b.X && b.x - NEAR <= a.X && a.y - NEAR <= b.Y && b.y - NEAR <= a.Y;
/* the thing in `B` that `p` has become: the one most like it nearby */
const next = (p, B) => {
  let best = null,
    least = 1e9;
  for (const q of B) {
    if (!near(p, q)) continue;
    const d = Math.abs(p.w - q.w) + Math.abs(p.h - q.h) + (Math.abs(p.x - q.x) + Math.abs(p.y - q.y)) / 4;
    if (d < least) [best, least] = [q, d];
  }
  return best;
};
/* The pictures (each the things of one frame, drawn alone) to [[frame, from, to]], where a thing jumps to another size */
module.exports = (F, W, H) => {
  const all = F.map(ls => ls.flatMap(l => loose(l, W, H).filter(q => q.length >= LEAST).map(q => box(q, W)))),
    out = [];
  for (let f = 1; f < F.length; f++)
    for (const p of all[f - 1]) {
      const q = next(p, all[f]);
      if (!q) continue;
      const w = q.w - p.w,
        h = q.h - p.h;
      if (Math.max(Math.abs(w), Math.abs(h)) < STEP) continue;
      const before = f > 1 && next(p, all[f - 2]),
        after = f + 1 < F.length && next(q, all[f + 1]);
      // on its way: it was changing the same way just before, or goes on doing it
      const goes = (d, k, a, b) => a && b && Math.sign(b[k] - a[k]) === Math.sign(d) && Math.abs(b[k] - a[k]) >= Math.abs(d) / 3;
      if (Math.abs(w) >= STEP && (goes(w, 'w', before, p) || goes(w, 'w', q, after))) continue;
      if (Math.abs(w) < STEP && (goes(h, 'h', before, p) || goes(h, 'h', q, after))) continue;
      out.push([f, p.w + 'x' + p.h, q.w + 'x' + q.h, q.x + ',' + q.y]);
    }
  return out;
};
