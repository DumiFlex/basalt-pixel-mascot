/* A drawn picture as a PNG, every pixel k by k and mirrored if need be. The app blurs what it makes larger itself, and its
   plugins are too slow to paint, but it takes a PNG straight from the server. */
import { crc32, deflateSync } from 'node:zlib';
import { ink } from './page.js';

const SIGN = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const chunk = (kind, data) => {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(kind, 4, 'latin1');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)) >>> 0, 8 + data.length);
  return out;
};
/* px: w times so many colours, as numbers (red in the lowest byte) or as names */
export function png(px, w, k = 1, flip = false) {
  const h = px.length / w,
    colours = new Map(),
    at = new Uint32Array(px.length);
  for (let i = 0; i < px.length; i++) {
    const v = px[i],
      full = (typeof v === 'number' ? v : v ? ink(v) : 0) >>> 0,
      c = full >>> 24 ? full : 0;
    let n = colours.get(c);
    if (n === undefined) colours.set(c, (n = colours.size));
    at[i] = n;
  }
  /* few colours, as nearly always: a byte for each pixel. Else four */
  const few = colours.size <= 256,
    each = few ? 1 : 4,
    line = 1 + w * k * each,
    raw = Buffer.alloc(line * h * k),
    list = [...colours.keys()];
  for (let y = 0; y < h; y++) {
    const top = y * k * line;
    for (let x = 0; x < w; x++) {
      const n = at[y * w + (flip ? w - 1 - x : x)],
        from = top + 1 + x * k * each;
      if (few) raw.fill(n, from, from + k);
      else for (let i = 0; i < k; i++) raw.writeUInt32LE(list[n], from + i * 4);
    }
    /* the same line again: nothing but noughts, told as "like the one above" */
    for (let i = 1; i < k; i++) raw[top + i * line] = 2;
  }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(w * k, 0);
  head.writeUInt32BE(h * k, 4);
  head.set([8, few ? 3 : 6], 8);
  return Buffer.concat([
    SIGN,
    chunk('IHDR', head),
    ...(few
      ? [
          chunk('PLTE', Buffer.from(list.flatMap(c => [c & 255, (c >> 8) & 255, (c >> 16) & 255]))),
          chunk('tRNS', Buffer.from(list.map(c => c >>> 24))),
        ]
      : []),
    chunk('IDAT', deflateSync(raw, { level: 3 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
