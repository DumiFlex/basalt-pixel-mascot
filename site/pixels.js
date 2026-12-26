/* A small set of brushes for the pictures of the house: one whole pixel at a time, in the manner of the mascots. */
const INK = '#17131c',
  rgb = new Map(),
  parse = c => {
    let v = rgb.get(c);
    if (!v) rgb.set(c, (v = [1, 3, 5, 7].map(i => (i < c.length ? parseInt(c.slice(i, i + 2), 16) : 255))));
    return v;
  };
export { INK };
export const hash = n => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};
export const mix = (a, b, t) => {
  const p = parse(a),
    q = parse(b);
  return (
    '#' +
    [0, 1, 2]
      .map(i =>
        Math.round(p[i] + (q[i] - p[i]) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  );
};
/* a colour as four steps: in the dark, itself, in the light, where it shines */
export const tones = c => [mix(c, '#1a1030', 0.42), c, mix(c, '#fff0cf', 0.28), mix(c, '#fff6e0', 0.58)];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
/* v in even steps. Only close to the next one do they mix, in a pattern */
const step = (v, x, y, n) => Math.floor(v * n + 0.5 + (BAYER[(y % 4) * 4 + (x % 4)] / 16 - 0.5) * 0.45) / n;

export class Picture {
  constructor(w, h) {
    this.w = w = Math.ceil(w);
    this.h = h = Math.ceil(h);
    this.data = new Uint8ClampedArray(w * h * 4);
  }
  /* colours are #rrggbb, or #rrggbbaa to let through what is behind */
  put(x, y, c) {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const [r, g, b, a] = parse(c),
      i = (y * this.w + x) * 4,
      d = this.data;
    if (a === 255 || !d[i + 3]) d.set([r, g, b, a], i);
    else {
      const t = a / 255;
      d[i] += (r - d[i]) * t;
      d[i + 1] += (g - d[i + 1]) * t;
      d[i + 2] += (b - d[i + 2]) * t;
      d[i + 3] = Math.max(d[i + 3], a);
    }
  }
  rect(x, y, w, h, c) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.put(Math.round(x) + i, Math.round(y) + j, c);
  }
  ell(cx, cy, rx, ry, c) {
    for (let y = Math.ceil(cy - ry); y <= cy + ry; y++)
      for (let x = Math.ceil(cx - rx); x <= cx + rx; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) this.put(x, y, c);
  }
  line(pts, c) {
    for (let i = 1; i < pts.length; i++) {
      const [x, y] = pts[i - 1],
        [u, v] = pts[i],
        n = Math.max(Math.abs(u - x), Math.abs(v - y), 1);
      for (let k = 0; k <= n; k++) this.put(x + ((u - x) * k) / n, y + ((v - y) * k) / n, c);
    }
  }
  poly(pts, c) {
    const ys = pts.map(p => p[1]);
    for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
      const cut = [];
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [a, b] = pts[i],
          [d, e] = pts[j];
        if (b > y !== e > y) cut.push(a + ((y - b) * (d - a)) / (e - b));
      }
      cut.sort((p, q) => p - q);
      for (let i = 0; i + 1 < cut.length; i += 2) for (let x = Math.ceil(cut[i]); x <= cut[i + 1]; x++) this.put(x, y, c);
    }
    this.line([...pts, pts[0]], c);
  }
  /* rows of letters, a colour for each */
  art(x, y, rows, pal) {
    rows.forEach((r, j) => [...r].forEach((k, i) => pal[k] && this.put(x + i, y + j, pal[k])));
  }
  /* what fn draws gets a line of ink round it, like the mascots have */
  part(fn, ink = INK) {
    const t = new Picture(this.w, this.h),
      { w, h } = this;
    fn(t);
    const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && t.data[(y * w + x) * 4 + 3];
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (t.data[i + 3]) this.data.set(t.data.subarray(i, i + 4), i);
        else if (on(x - 1, y) || on(x + 1, y) || on(x, y - 1) || on(x, y + 1)) this.put(x, y, ink);
      }
  }
  /* a solid block, light from the upper left */
  block(x, y, w, h, c, ink) {
    const [a, b, d, e] = tones(c);
    this.part(t => {
      t.rect(x, y, w, h, b);
      t.rect(x, y, w, 1, e);
      t.rect(x, y + 1, 1, h - 1, d);
      t.rect(x + w - 1, y + 1, 1, h - 1, a);
      t.rect(x, y + h - 1, w, 1, a);
    }, ink);
  }
  /* the same in wood, with its grain; planks: how high each one is */
  wood(x, y, w, h, c, planks = 0) {
    this.block(x, y, w, h, c);
    const [a, , d] = tones(c);
    for (let j = 1; j < h - 1; j++) {
      if (planks && j % planks === 0) this.rect(x, y + j, w, 1, a);
      else if (hash(x * 3 + y + j * 7) > 0.45) {
        const at = hash(x + j * 13 + y) * w,
          long = 2 + hash(x + j * 5) * w * 0.35;
        for (let i = 0; i < long; i++)
          if (at + i > 1 && at + i < w - 2) this.put(x + at + i, y + j, j % 2 ? mix(c, a, 0.4) : mix(c, d, 0.5));
      }
    }
  }
  /* light falls off in even steps, with a pattern between them, so it stays pixel art */
  glow(cx, cy, rx, ry, c, strong = 0.5, steps = 5) {
    const [r, g, b] = parse(c),
      d = this.data;
    for (let y = Math.max(0, Math.ceil(cy - ry)); y <= Math.min(this.h - 1, cy + ry); y++)
      for (let x = Math.max(0, Math.ceil(cx - rx)); x <= Math.min(this.w - 1, cx + rx); x++) {
        const far = Math.hypot((x - cx) / rx, (y - cy) / ry),
          i = (y * this.w + x) * 4;
        if (far >= 1 || !d[i + 3]) continue;
        /* outlines stay dark, or they would turn to fog */
        const t = step(1 - far, x, y, steps) * strong * Math.min(1, Math.max(0, (d[i] + d[i + 1] + d[i + 2] - 84) / 90));
        d[i] += (255 - (255 - d[i]) * (1 - r / 255) - d[i]) * t;
        d[i + 1] += (255 - (255 - d[i + 1]) * (1 - g / 255) - d[i + 1]) * t;
        d[i + 2] += (255 - (255 - d[i + 2]) * (1 - b / 255) - d[i + 2]) * t;
      }
  }
  /* darker towards an edge, in the same steps. at: how dark (0 to 1) it is at a point */
  shade(at, c = '#160c22') {
    const [r, g, b] = parse(c),
      d = this.data;
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        const i = (y * this.w + x) * 4,
          t = step(at(x, y), x, y, 8);
        if (t <= 0 || !d[i + 3]) continue;
        d[i] += (r - d[i]) * t;
        d[i + 1] += (g - d[i + 1]) * t;
        d[i + 2] += (b - d[i + 2]) * t;
      }
  }
  /* another picture on this one */
  paste(p, x, y) {
    for (let j = 0; j < p.h; j++)
      for (let i = 0; i < p.w; i++) {
        const k = (j * p.w + i) * 4;
        if (p.data[k + 3] && x + i >= 0 && x + i < this.w && y + j >= 0 && y + j < this.h)
          this.data.set(p.data.subarray(k, k + 4), ((y + j) * this.w + x + i) * 4);
      }
  }
  onto(canvas) {
    canvas.width = this.w;
    canvas.height = this.h;
    canvas.getContext('2d').putImageData(new ImageData(this.data, this.w, this.h), 0, 0);
    return canvas;
  }
}
