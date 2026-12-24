/* What real pictures in a terminal (pixels.js) are cut and put together with */

/* The cells that hold something of a painted sheet { w, h, px }: [x, y, w, h] in cells. k: how large a pixel is shown,
   cell: how large a cell is, top: how far down the sheet starts */
export function held({ w, h, px }, k, [cw, ch], top = 0) {
  const cols = Math.ceil((w * k) / cw),
    rows = Math.ceil((h * k + top) / ch),
    used = new Uint8Array(cols * rows),
    out = [];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (!px[y * w + x]) continue;
      const [x0, y0] = [Math.floor((x * k) / cw), Math.floor((y * k + top) / ch)],
        x1 = Math.min(cols - 1, Math.ceil(((x + 1) * k) / cw) - 1),
        y1 = Math.min(rows - 1, Math.ceil(((y + 1) * k + top) / ch) - 1);
      for (let j = Math.max(0, y0); j <= y1; j++) for (let i = x0; i <= x1; i++) used[j * cols + i] = 1;
    }
  let open = [];
  for (let y = 0; y < rows; y++) {
    const row = [];
    for (let x = 0; x < cols; x++) {
      if (!used[y * cols + x]) continue;
      let e = x;
      /* a single free cell in between would only show half a word */
      while (e < cols && (used[y * cols + e] || (e + 1 < cols && used[y * cols + e + 1]))) e++;
      const above = open.find(q => q[0] === x && q[2] === e - x);
      if (above) above[3]++;
      const q = above || [x, y, e - x, 1];
      if (!above) out.push(q);
      row.push(q);
      x = e;
    }
    open = row;
  }
  return out;
}

/* paints { w, h, px } on { w, h, px }, k times as large; half steps are mixed out of what they touch */
export function stamp(on, { w, h, px }, x0, y0, k, ink = v => v) {
  [x0, y0] = [Math.round(x0), Math.round(y0)];
  const wide = Math.round(w * k),
    high = Math.round(h * k),
    even = Number.isInteger(k);
  const at = (x, y) => {
    const v = px[Math.min(h - 1, Math.floor(y / k)) * w + Math.min(w - 1, Math.floor(x / k))];
    return v ? (typeof v === 'number' ? v : ink(v)) : 0;
  };
  for (let y = Math.max(0, -y0); y < high && y + y0 < on.h; y++)
    for (let x = Math.max(0, -x0); x < wide && x + x0 < on.w; x++) {
      const i = (y + y0) * on.w + x + x0;
      if (even) {
        const v = at(x, y);
        if (v >>> 24 >= 128) on.px[i] = (v | 0xff000000) >>> 0;
        continue;
      }
      const under = on.px[i],
        sum = [0, 0, 0];
      let seen = 0;
      for (const [a, b] of [
        [0.25, 0.25],
        [0.75, 0.25],
        [0.25, 0.75],
        [0.75, 0.75],
      ]) {
        const v = at(x + a, y + b),
          full = v >>> 24 >= 128,
          c = full ? v : under;
        if (full) seen++;
        for (let j = 0; j < 3; j++) sum[j] += (c >>> (8 * j)) & 255;
      }
      if (seen) on.px[i] = ((255 << 24) | ((sum[2] >> 2) << 16) | ((sum[1] >> 2) << 8) | (sum[0] >> 2)) >>> 0;
    }
}
