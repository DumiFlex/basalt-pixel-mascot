/* Opens a mascot file without a browser, for the tests and the icons. PNG with 8 bits a channel is all it reads. */
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { open } from '../player/open.js';

export function png(bytes) {
  const b = Buffer.from(bytes),
    parts = [];
  let w,
    h,
    kind,
    pal,
    clear = Buffer.alloc(0);
  for (let i = 8; i < b.length;) {
    const n = b.readUInt32BE(i),
      t = b.toString('latin1', i + 4, i + 8),
      d = b.subarray(i + 8, i + 8 + n);
    if (t === 'IHDR') {
      [w, h, kind] = [d.readUInt32BE(0), d.readUInt32BE(4), d[9]];
      if (d[8] !== 8 || d[12]) throw new Error('only plain PNG with 8 bits');
    } else if (t === 'PLTE') pal = d;
    else if (t === 'tRNS') clear = d;
    else if (t === 'IDAT') parts.push(d);
    i += n + 12;
  }
  const s = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[kind],
    raw = inflateSync(Buffer.concat(parts)),
    row = w * s,
    px = Buffer.alloc(row * h),
    data = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < row; x++) {
      const a = x < s ? 0 : px[y * row + x - s],
        u = y ? px[(y - 1) * row + x] : 0,
        c = x < s || !y ? 0 : px[(y - 1) * row + x - s],
        p = a + u - c,
        [pa, pu, pc] = [Math.abs(p - a), Math.abs(p - u), Math.abs(p - c)],
        add = [0, a, u, (a + u) >> 1, pa <= pu && pa <= pc ? a : pu <= pc ? u : c][raw[y * (row + 1)]];
      px[y * row + x] = raw[y * (row + 1) + 1 + x] + add;
    }
  for (let i = 0; i < w * h; i++) {
    const q = px.subarray(i * s, i * s + s),
      c =
        kind === 3
          ? [pal[q[0] * 3], pal[q[0] * 3 + 1], pal[q[0] * 3 + 2], clear[q[0]] ?? 255]
          : s < 3
            ? [q[0], q[0], q[0], q[1] ?? 255]
            : [q[0], q[1], q[2], q[3] ?? 255];
    data.set(c, i * 4);
  }
  return { width: w, height: h, data };
}
export const decode = async bytes => png(bytes);
/* what is in the starter, and in site/morel.mascot */
export const STARTER = ['mascot.json', 'morel.png', 'bee.png', 'bits.png'];
export const starter = () =>
  open(
    STARTER.map(name => ({
      name,
      bytes: new Uint8Array(readFileSync(new URL(`../starter/${name}`, import.meta.url))),
    })),
    { decode },
  );
