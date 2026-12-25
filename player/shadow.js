/* The shadow behind whoever tells the story by the fire. It is drawn anew at every size on the same pixels as everybody
   else, never a picture blown up, and it has a face of its own once it is large enough to need none of his. */
const INK = '#05030c',
  EYES = '#ff5a2e',
  HOT = '#ffc15a';

/* The outline of somebody at one frame: only the largest piece of it, without the drops, sparks and words around. It stands
   on its lowest row; `foot` is the column of its feet */
export function outline(pack, id, f, dress) {
  const { W, H } = pack,
    px = pack.draw(id, f, { ...dress, shadow: false }),
    seen = new Uint8Array(W * H);
  let best = [];
  for (let i = 0; i < W * H; i++) {
    if (!px[i] || seen[i]) continue;
    const piece = [i];
    seen[i] = 1;
    for (let n = 0; n < piece.length; n++) {
      const x = piece[n] % W,
        y = (piece[n] - x) / W;
      for (const [a, b] of [
        [x - 1, y],
        [x + 1, y],
        [x, y - 1],
        [x, y + 1],
      ]) {
        const j = b * W + a;
        if (a < 0 || b < 0 || a >= W || b >= H || !px[j] || seen[j]) continue;
        seen[j] = 1;
        piece.push(j);
      }
    }
    if (piece.length > best.length) best = piece;
  }
  const xs = best.map(i => i % W),
    ys = best.map(i => Math.floor(i / W)),
    x0 = Math.min(...xs),
    y0 = Math.min(...ys),
    w = Math.max(...xs) - x0 + 1,
    h = Math.max(...ys) - y0 + 1,
    on = new Uint8Array(w * h);
  best.forEach((_, n) => (on[(ys[n] - y0) * w + xs[n] - x0] = 1));
  /* A gap under an arm would be a square of light in the middle of it: whatever can't be reached from outside is filled */
  const out = new Set(),
    todo = [];
  const open = (x, y) => {
    const i = y * w + x;
    if (x < 0 || y < 0 || x >= w || y >= h || on[i] || out.has(i)) return;
    out.add(i);
    todo.push([x, y]);
  };
  for (let x = 0; x < w; x++) (open(x, 0), open(x, h - 1));
  for (let y = 0; y < h; y++) (open(0, y), open(w - 1, y));
  for (const [x, y] of todo) (open(x - 1, y), open(x + 1, y), open(x, y - 1), open(x, y + 1));
  for (let i = 0; i < w * h; i++) if (!out.has(i)) on[i] = 1;
  return { w, h, on, foot: pack.feet.x - x0 };
}

/* The face, from the middle of its feet: x to the right and y up, as large as he is himself. It is high up, or he would sit
   in front of the grin. open: 0 to 1 */
const face = (x, y, open) => {
  const side = Math.abs(x),
    eye = side - 5.6, // slanted: high outside, low towards the middle
    v = y - 27;
  if (Math.abs(eye) < 3 && v > -1.7 * open && v < (0.7 + 0.5 * eye) * open) return Math.abs(eye) < 0.9 && v < 0 ? HOT : EYES;
  const m = y - (16.5 + 0.05 * side * side); // a grin, all teeth
  return side < 9 && Math.abs(m + 0.9 * (Math.abs((side % 3) - 1.5) - 0.75)) < 0.75 * open * (1 - (side / 9) ** 3) ? EYES : null;
};

/* A picture that has room for it up to `max` times his size, its feet in the middle of the lowest row. lean: how many pixels
   its head may be off to a side */
export function room({ w, h, foot }, max, lean) {
  const half = Math.ceil(Math.max(foot, w - foot) * max + Math.abs(lean)) + 3;
  return { w: half * 2, h: Math.ceil(h * max) };
}
/* size: how many times as large as he is. lean: how far its head is off to a side, in pixels. open: how far it has opened
   its eyes */
export function cast(shape, { w, h }, { size, lean = 0, open = 0 }) {
  const px = new Array(w * h).fill(null),
    tall = Math.min(h, Math.round(shape.h * size));
  for (let up = 0; up < tall; up++) {
    const y = (up + 0.5) / size,
      row = shape.h - 1 - Math.min(shape.h - 1, Math.floor(y)),
      off = w / 2 + Math.round(lean * (up / h));
    for (let x = 0; x < w; x++) {
      const at = (x + 0.5 - off) / size,
        col = Math.floor(at + shape.foot);
      if (col < 0 || col >= shape.w || !shape.on[row * shape.w + col]) continue;
      px[(h - 1 - up) * w + x] = (open > 0 && face(at, y, open)) || INK;
    }
  }
  return px;
}
