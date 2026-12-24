const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* The place an eye has to move in, round the spot (x, y) of a picture { w, h, px }: the white of the eye when there is one,
   else a rim round the dot. [left, top, width, height] */
export function eyeAt({ w, h, px }, x, y) {
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)),
    alike = (a, b) => a === b || (!!a && !!b && rgb(a).reduce((n, v, i) => n + Math.abs(v - rgb(b)[i]), 0) < 48),
    all = px.flatMap((c, i) => (c ? [[i % w, (i / w) | 0]] : [])),
    size = l => {
      const [xs, ys] = [l.map(p => p[0]), l.map(p => p[1])],
        [a, b] = [Math.min(...xs), Math.min(...ys)];
      return [a, b, Math.max(...xs) - a + 1, Math.max(...ys) - b + 1];
    },
    light = ([[a, b]]) => rgb(px[b * w + a]).reduce((n, v) => n + v, 0),
    near = ([a, b]) =>
      [
        [a + 1, b],
        [a - 1, b],
        [a, b + 1],
        [a, b - 1],
      ].filter(([c, d]) => c >= 0 && d >= 0 && c < w && d < h);
  const [, , bw, bh] = all.length ? size(all) : [0, 0, w, h],
    small = l => l && size(l)[2] <= Math.max(3, bw * 0.4) && size(l)[3] <= Math.max(3, bh * 0.45);
  /* everything of one colour that hangs together, and what is round it */
  const patch = (a, b) => {
    const c = px[b * w + a];
    if (!c) return null;
    const seen = new Set([b * w + a]),
      l = [[a, b]],
      rim = [];
    for (const p of l)
      for (const [d, e] of near(p)) {
        const i = e * w + d;
        if (seen.has(i)) continue;
        if (!alike(px[i], c)) {
          rim.push([d, e]);
          continue;
        }
        seen.add(i);
        l.push([d, e]);
      }
    l.rim = rim;
    return l;
  };
  /* you may be a little beside it */
  const spots = [];
  for (let d = -3; d <= 3; d++) for (let e = -3; e <= 3; e++) spots.push([x + d, y + e, d * d + e * e]);
  const eye = spots
    .filter(([a, b]) => a >= 0 && b >= 0 && a < w && b < h)
    .sort((a, b) => a[2] - b[2])
    .map(([a, b]) => patch(a, b))
    .find(small);
  let box, rim;
  if (eye) {
    box = size(eye);
    /* a dot with something small round it: that is the white of the eye */
    const round = eye.rim
        .map(p => patch(...p))
        .filter(l => small(l) && size(l)[2] <= Math.max(5, bw * 0.25) && size(l)[3] <= Math.max(6, bh * 0.32)),
      white = round.sort((a, b) => b.length - a.length)[0],
      [l, t, bwide, high] = box,
      within = p => p[0] >= l && p[1] >= t && p[0] < l + bwide && p[1] < t + high;
    if (white && white.length > eye.length) box = size([...white, ...eye]);
    /* with a glint in it, it is still the dot */
    else if (!round.some(p => p.every(within) && light(p) < light(eye))) rim = 1;
  } else {
    const n = Math.max(3, Math.round(bw / 7));
    box = [x - (n >> 1), y - (n >> 1), n, n];
  }
  if (rim) box = [box[0] - 1, box[1] - 1, box[2] + 2, box[3] + 2];
  const [l, t] = [clamp(box[0], 0, w - 1), clamp(box[1], 0, h - 1)];
  return [l, t, Math.min(w, box[0] + box[2]) - l, Math.min(h, box[1] + box[3]) - t];
}
