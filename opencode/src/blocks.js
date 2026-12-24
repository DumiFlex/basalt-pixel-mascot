/* Pictures in a terminal. A cell is about twice as high as wide, so it holds two pixels: half a block in one colour on the
   other colour. Small ones have a cell for 2 by 4 pixels, drawn as four quarters in the two colours that come closest.
   Everything is painted on one sheet first. */
const QUARTERS = ' ▘▝▀▖▌▞▛▗▚▐▜▄▙▟█';
const far = (a, b) =>
  ((a & 255) - (b & 255)) ** 2 + (((a >>> 8) & 255) - ((b >>> 8) & 255)) ** 2 + (((a >>> 16) & 255) - ((b >>> 16) & 255)) ** 2;
/* eight pixels, 0 being nothing, as [character, colour, the one under it]; `behind` is the colour nothing has */
export function quarters(l, behind) {
  const all = [...new Set(l)];
  if (all.length === 1) return l[0] ? ['█', l[0], 0] : null;
  let best = null;
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++) {
      let off = 0,
        bits = 0;
      const [a, b] = all[i] ? [all[i], all[j]] : [all[j], all[i]];
      for (let q = 0; q < 4; q++) {
        const at = (q >> 1) * 4 + (q & 1),
          [u, v] = [l[at] || behind, l[at + 2] || behind],
          x = far(u, a) + far(v, a),
          y = far(u, b || behind) + far(v, b || behind);
        if (x < y || (x === y && l[at] === a)) bits |= 1 << q;
        off += Math.min(x, y);
      }
      if (!best || off < best.off) best = { off, bits, a, b };
    }
  return best.bits || best.b ? [QUARTERS[best.bits], best.a, best.b] : null;
}

export function createSheet({ straight, turned, ink }) {
  let W = 0,
    H = 0,
    CW = 1, // pixels in a cell
    CH = 2,
    px = new Uint32Array(0),
    words = [];
  const dot = (x, y, v, o = 1) => {
    if (x >= 0 && y >= 0 && x < W && y < H && (v >>> 24) * o >= 128) px[y * W + x] = (v | 0xff000000) >>> 0;
  };
  const picture = ({ m, e, w, h, cut, o }) => {
    if (!straight(m)) {
      const p = turned(e, m);
      p?.px.forEach((v, i) => v && dot(Math.round(p.x + (i % p.w) * p.cell), Math.round(p.y + ((i / p.w) | 0) * p.cell), v, o));
      return;
    }
    const c = cut?.map((v, i) => v / (i % 2 ? h / e.height : w / e.width)),
      wide = Math.round(Math.abs(m[0]) * e.width),
      tall = Math.round(Math.abs(m[3]) * e.height),
      [x0, y0] = [Math.round(m[4]), Math.round(m[5])];
    for (let y = 0; y < tall; y++)
      for (let x = 0; x < wide; x++) {
        const a = Math.floor(((x + 0.5) * e.width) / wide),
          b = Math.floor(((y + 0.5) * e.height) / tall),
          v = e.px[b * e.width + a];
        if (v && (!c || (a >= c[0] && b >= c[1] && a < c[2] && b < c[3])))
          dot(m[0] < 0 ? x0 - x - 1 : x0 + x, m[3] < 0 ? y0 - y - 1 : y0 + y, v, o);
      }
  };
  const sheet = {
    /* w cells wide and h cells high, and empty */
    clear(w, h, small, cell) {
      if (cell) {
        [CW, CH] = cell;
        const a = Math.floor(w * CW),
          b = Math.floor(h * CH);
        if (a !== W || b !== H) px = new Uint32Array((W = a) * (H = b));
        else px.fill(0);
        words = [];
        return;
      }
      [CW, CH] = small ? [2, 4] : [1, 2];
      if (w * CW !== W || h * CH !== H) px = new Uint32Array((W = w * CW) * (H = h * CH));
      else px.fill(0);
      words = [];
    },
    /* a picture of the panel, as it is */
    stamp({ w, px: l }, x0, y0) {
      l.forEach((v, i) => v && dot(x0 + (i % w), y0 + ((i / w) | 0), typeof v === 'number' ? v : ink(v)));
    },
    /* what scene() in view.js gives */
    scene(list) {
      for (const q of list) {
        if (q.kind === 'picture') picture(q);
        else if (q.kind === 'box') {
          const v = ink(q.color),
            n = Math.max(1, Math.ceil(q.w)),
            k = Math.max(1, Math.round(q.h));
          for (let i = 0; i < n; i++)
            for (let j = 0; j < k; j++)
              dot(Math.round(q.m[4] + q.m[0] * i + q.m[2] * j), Math.round(q.m[5] + q.m[1] * i + q.m[3] * j), v, q.o);
        } else if (q.kind !== 'shade') words.push(q);
      }
    },
    /* what is painted, in pieces with room between them: x and y in cells from the lower left, rows, and the pixels k by k */
    pieces(k, rows) {
      const cols = Math.ceil(W / CW),
        used = Array(cols).fill(0),
        tops = Array(cols).fill(H),
        out = [];
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++)
          if (px[y * W + x]) {
            const c = Math.min(cols - 1, Math.floor(x / CW));
            used[c] = 1;
            if (y < tops[c]) tops[c] = y;
          }
      for (let c = 0; c < cols; c++) {
        if (!used[c]) continue;
        let e = c,
          top = H;
        while (e < cols && used[e]) top = Math.min(top, tops[e++]);
        const row = Math.max(0, rows - Math.ceil((H - top) / CH)),
          wide = Math.round((e - c) * CW * k),
          high = Math.round((rows - row) * CH * k),
          x0 = c * CW * k,
          y0 = H * k - high,
          rgba = new Uint32Array(wide * high);
        let sum = 2166136261;
        for (let y = 0; y < high; y++) {
          const sy = Math.floor((y0 + y) / k);
          if (sy < 0) continue;
          for (let x = 0; x < wide; x++) {
            const sx = Math.floor((x0 + x) / k),
              v = sx < W ? px[sy * W + sx] : 0;
            if (v) {
              rgba[y * wide + x] = v;
              sum = Math.imul(sum ^ v ^ Math.imul(y * wide + x, 2654435761), 16777619);
            }
          }
        }
        out.push({ x: c, y: row, w: e - c, h: rows - row, wide, high, sum, rgba });
        c = e;
      }
      return out;
    },
    words: (cell, text) => sheet.show(cell, text, 0, true),
    /* cell(x, y, char, colour, the one under it or 0), text(x, y, text, colour, the one under it or 0, bold) */
    show(cell, text, behind, only) {
      if (only);
      else if (CW > 1)
        for (let y = 0; y < H; y += 4)
          for (let x = 0; x < W; x += 2) {
            const l = [];
            for (let i = 0; i < 8; i++) l.push(px[(y + (i >> 1)) * W + x + (i & 1)]);
            const c = quarters(l, behind);
            if (c) cell(x >> 1, y >> 2, ...c);
          }
      else
        for (let y = 0; y < H; y += 2)
          for (let x = 0; x < W; x++) {
            const a = px[y * W + x],
              b = px[(y + 1) * W + x];
            if (a) cell(x, y >> 1, '▀', a, b);
            else if (b) cell(x, y >> 1, '▄', b, 0);
          }
      for (const q of words) {
        const y = Math.round(q.y / CH);
        let x = Math.round(q.x / CW);
        if (q.kind === 'say') {
          const wide = Math.max(...q.lines.map(l => l.length));
          x = Math.max(0, Math.min(W / CW - wide - 2, x));
          q.lines.forEach((l, i) => text(x, y + i, ` ${l.padEnd(wide)} `, INK, PAPER, !!q.press));
        } else if (q.kind === 'word') text(x, y, q.text, ink(q.color), 0, true);
        else text(...sheet.dots(q), ' ⋯ ', INK, PAPER, true);
      }
    },
    /* the three cells of the three dots, where their round button ends at the bottom */
    dots: ({ x, y, size }) => [Math.round((x + size / 2) / CW - 1.5), Math.floor((y + size - 1) / CH)],
    /* to see whether anything changed */
    sum() {
      let a = 2166136261;
      for (let i = 0; i < px.length; i++) if (px[i]) a = Math.imul(a ^ px[i] ^ Math.imul(i, 2654435761), 16777619);
      return `${a} ${words.map(q => [Math.round(q.x / CW), Math.round(q.y / CH), q.lines || q.text || ''])}`;
    },
  };
  const INK = ink('#2a2145'),
    PAPER = ink('#fffaf0');
  return sheet;
}
