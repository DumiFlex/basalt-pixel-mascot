/* Finds things that come out of nowhere, or go there: whatever is bigger than a spark and turns up away from the mascot,
   from anything that was there before and from the edge of the picture. Speech bubbles may do that, and so may scenery that rises through the floor like on a
   stage: that has its full width right away. */
const BIG = 34, // pixels: smaller ones are sparks, dust, notes and drops
  FAR = 5; // so far from everything else is nowhere
const pale = c => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  return r > 235 && g > 230 && b > 205;
};
/* the loose pieces of a picture, the mascot (the biggest) first */
const pieces = (d, W, H) => {
  const seen = new Uint8Array(W * H),
    out = [];
  for (let s = 0; s < d.length; s++) {
    if (!d[s] || d[s].length > 7 || seen[s]) continue;
    const q = [s];
    seen[s] = 1;
    for (let h = 0; h < q.length; h++) {
      const x = q[h] % W,
        y = (q[h] / W) | 0;
      for (let v = Math.max(0, y - 1); v <= Math.min(H - 1, y + 1); v++)
        for (let u = Math.max(0, x - 1); u <= Math.min(W - 1, x + 1); u++) {
          const i = v * W + u;
          if (d[i] && d[i].length < 8 && !seen[i]) {
            seen[i] = 1;
            q.push(i);
          }
        }
    }
    out.push(q);
  }
  return out.sort((a, b) => b.length - a.length);
};
/* Goes through the pictures once. Each piece carries on what it was in the picture before; `loose` says where one began */
const births = (F, W, H) => {
  let was = [];
  const found = [];
  F.forEach((d, f) => {
    const now = pieces(d, W, H).map((q, n) => ({ q, n, from: null }));
    const owner = new Int32Array(W * H).fill(-1);
    was.forEach((p, i) => p.q.forEach(k => (owner[k] = i)));
    for (const p of now) {
      if (!p.n) continue; // the mascot
      let who = -1,
        edge = false;
      for (const k of p.q) {
        const x = k % W,
          y = (k / W) | 0;
        if (x < 3 || y < 3 || x > W - 4) edge = true;
        for (let v = Math.max(0, y - FAR); v <= Math.min(H - 1, y + FAR); v++)
          for (let u = Math.max(0, x - FAR); u <= Math.min(W - 1, x + FAR); u++) {
            const o = owner[v * W + u];
            if (o >= 0 && (who < 0 || (was[who].air && !was[o].air))) who = o;
          }
      }
      const old = was[who];
      const wide = Math.max(...p.q.map(k => k % W)) - Math.min(...p.q.map(k => k % W));
      p.air = old ? old.air : edge ? null : { f, most: 0, paper: false, first: 0, wide: 0, low: Math.max(...p.q) / W > H - 26 };
      if (p.air) {
        if (f - p.air.f < 3) p.air.first = Math.max(p.air.first, wide);
        p.air.wide = Math.max(p.air.wide, wide);
      }
      if (p.air && p.q.length > p.air.most) {
        const ink = p.q.filter(k => pale(d[k])).length;
        p.air.most = p.q.length;
        p.air.paper = ink > p.q.length * 0.38;
        if (!found.includes(p.air)) found.push(p.air);
      }
    }
    was = now;
  });
  return found.filter(p => p.most >= BIG && !p.paper && !(p.low && p.first > p.wide * 0.65)).map(p => [p.f, p.most]);
};
module.exports = (F, W, H) => {
  const n = F.length - 1;
  return { comes: births(F, W, H), goes: births([...F].reverse(), W, H).map(([f, k]) => [n - f, k]) };
};
module.exports.loose = pieces;
