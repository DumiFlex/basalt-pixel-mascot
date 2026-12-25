/* Pictures in a terminal. A cell is about twice as high as wide, so it holds two pixels: half a block in one colour on the
   other colour. Small ones have a cell for 2 by 4 pixels, drawn in the two colours that come closest: as four quarters, or as
   all eight where the font has them (Unicode 16's octants). In a terminal that shows pictures (pixels.js) a cell has as many
   as fit, and only the words are drawn here.
   Everything is painted on one sheet first. */
const QUARTERS = ' ▘▝▀▖▌▞▛▗▚▐▜▄▙▟█';
/* one bit for each of the eight, row by row. The octants come in that order, without those that were there before */
const OCTANTS = (() => {
  const old = {
    1: 0x1cea8,
    2: 0x1ceab,
    3: 0x1fb82,
    20: 0x1fbe6,
    40: 0x1fbe7,
    63: 0x1fb85,
    64: 0x1cea3,
    128: 0x1cea0,
    192: 0x2582,
  };
  old[252] = 0x2586;
  [...QUARTERS].forEach((c, q) => {
    let bits = 0;
    for (let i = 0; i < 8; i++) if (q & (1 << ((i >> 2) * 2 + (i & 1)))) bits |= 1 << i;
    old[bits] = c.codePointAt(0);
  });
  let next = 0x1cd00;
  return Array.from({ length: 256 }, (_, i) => String.fromCodePoint(old[i] || next++));
})();
const far = (a, b) =>
  ((a & 255) - (b & 255)) ** 2 + (((a >>> 8) & 255) - ((b >>> 8) & 255)) ** 2 + (((a >>> 16) & 255) - ((b >>> 16) & 255)) ** 2;
/* eight pixels, 0 being nothing, as [character, colour, the one under it]; `behind` is the colour nothing has.
   fine: all eight by themselves instead of four quarters */
export function quarters(l, behind, fine) {
  const all = [...new Set(l)];
  if (all.length === 1) return l[0] ? ['█', l[0], 0] : null;
  const parts = fine ? l.map((_, i) => [i]) : [0, 1, 4, 5].map(i => [i, i + 2]);
  let best = null;
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++) {
      let off = 0,
        bits = 0;
      const [a, b] = all[i] ? [all[i], all[j]] : [all[j], all[i]];
      parts.forEach((part, q) => {
        let x = 0,
          y = 0;
        for (const p of part) {
          x += far(l[p] || behind, a);
          y += far(l[p] || behind, b || behind);
        }
        if (x < y || (x === y && l[part[0]] === a)) bits |= 1 << q;
        off += Math.min(x, y);
      });
      if (!best || off < best.off) best = { off, bits, a, b };
    }
  return best.bits || best.b ? [(fine ? OCTANTS : QUARTERS)[best.bits], best.a, best.b] : null;
}

export function createSheet({ straight, turned, ink }) {
  let W = 0,
    H = 0,
    CW = 1, // pixels in a cell
    CH = 2,
    K = 1, // how large a pixel is painted, so that things can move by less than one
    [top, low] = [0, 0], // the rows that hold something
    px = new Uint32Array(0),
    words = [];
  const dot = (x, y, v, o = 1) => {
    if ((v >>> 24) * o < 128) return;
    const [x0, x1] = [Math.max(0, Math.round(x * K)), Math.min(W, Math.round((x + 1) * K))],
      [y0, y1] = [Math.max(0, Math.round(y * K)), Math.min(H, Math.round((y + 1) * K))];
    if (x0 >= x1 || y0 >= y1) return;
    [top, low] = [Math.min(top, y0), Math.max(low, y1)];
    v = (v | 0xff000000) >>> 0;
    if (x1 - x0 === 1) for (let j = y0; j < y1; j++) px[j * W + x0] = v;
    else for (let j = y0; j < y1; j++) px.fill(v, j * W + x0, j * W + x1);
  };
  const at = v => Math.round(v * K) / K;
  const picture = ({ m, e, w, h, cut, o }) => {
    if (!straight(m)) {
      const p = turned(e, m);
      p?.px.forEach(
        (v, i) => v && dot(at(p.x) + Math.round((i % p.w) * p.cell), at(p.y) + Math.round(((i / p.w) | 0) * p.cell), v, o),
      );
      return;
    }
    const c = cut?.map((v, i) => v / (i % 2 ? h / e.height : w / e.width)),
      wide = Math.round(Math.abs(m[0]) * e.width),
      tall = Math.round(Math.abs(m[3]) * e.height),
      [x0, y0] = [at(m[4]), at(m[5])];
    for (let y = 0; y < tall; y++)
      for (let x = 0; x < wide; x++) {
        const a = Math.floor(((x + 0.5) * e.width) / wide),
          b = Math.floor(((y + 0.5) * e.height) / tall),
          v = e.px[b * e.width + a];
        if (v && (!c || (a >= c[0] && b >= c[1] && a < c[2] && b < c[3])))
          dot(m[0] < 0 ? x0 - x - 1 : x0 + x, m[3] < 0 ? y0 - y - 1 : y0 + y, v, o);
      }
  };
  /* the round button with the three dots. An odd number of pixels, so there is one in the middle */
  const button = ({ x, y, size }) => {
    const n = Math.max(9, Math.round((size - 1) / 2) * 2 + 1),
      c = (n - 1) / 2,
      [x0, y0] = [Math.round(x + (size - n) / 2), Math.round(y + (size - n) / 2)],
      [wide, away] = n < 17 ? [0, 2] : [1, 4], // a dot is one pixel, or three, and so far from the next
      dotted = (i, j) => Math.abs(j - c) <= wide && [-away, 0, away].some(m => Math.abs(i - c - m) <= wide);
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const far = Math.hypot(i - c, j - c);
        if (far < n / 2 + 0.2) dot(x0 + i, y0 + j, far > n / 2 - 0.9 || dotted(i, j) ? INK : PAPER);
      }
  };
  const sheet = {
    /* w cells wide and h cells high, and empty. size: how many pixels a cell has across and down, k: how large each is painted */
    clear(w, h, size, k = 1) {
      [CW, CH] = size;
      K = k;
      const [a, b] = [Math.floor(w * CW * K), Math.floor(h * CH * K)];
      if (a !== W || b !== H) px = new Uint32Array((W = a) * (H = b));
      else px.fill(0, top * W, low * W);
      [top, low] = [H, 0];
      words = [];
    },
    /* a picture of the panel, as it is */
    stamp({ w, px: l }, x0, y0) {
      l.forEach((v, i) => v && dot(x0 + (i % w), y0 + ((i / w) | 0), typeof v === 'number' ? v : ink(v)));
    },
    /* what scene() in view.js gives. round: the three dots are painted too, instead of written */
    scene(list, round) {
      for (const q of list) {
        if (q.kind === 'picture') picture(q);
        else if (q.kind === 'box') {
          const v = ink(q.color),
            n = Math.max(1, Math.ceil(q.w)),
            k = Math.max(1, Math.round(q.h));
          for (let i = 0; i < n; i++)
            for (let j = 0; j < k; j++)
              dot(at(q.m[4]) + Math.round(q.m[0] * i + q.m[2] * j), at(q.m[5]) + Math.round(q.m[1] * i + q.m[3] * j), v, q.o);
        } else if (q.kind === 'dots' && round) button(q);
        else if (q.kind !== 'shade') words.push(q);
      }
    },
    /* cell(x, y, char, colour, the one under it or 0), text(x, y, text, colour, the one under it or 0, bold) */
    show(cell, text, behind, fine) {
      if (CW > 1)
        for (let y = 0; y < H; y += 4)
          for (let x = 0; x < W; x += 2) {
            const l = [];
            for (let i = 0; i < 8; i++) l.push(px[(y + (i >> 1)) * W + x + (i & 1)]);
            const c = quarters(l, behind, fine);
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
      sheet.words(text);
    },
    words(text) {
      for (const q of words) {
        const y = Math.round(q.y / CH);
        let x = Math.round(q.x / CW);
        if (q.kind === 'say') {
          const wide = Math.max(...q.lines.map(l => l.length));
          x = Math.max(0, Math.min(W / CW - wide - 2, x));
          q.lines.forEach((l, i) => text(x, y + i, ` ${l.padEnd(wide)} `, INK, PAPER, !!q.press));
        } else if (q.kind === 'word') text(x, y, q.text, ink(q.color), 0, true);
        else text(...sheet.dots(q), ' ··· ', INK, PAPER, true);
      }
    },
    /* the five cells of the three dots, each in the middle of its own, where their round button ends at the bottom */
    dots: ({ x, y, size }) => [Math.round((x + size / 2) / CW - 2.5), Math.floor((y + size - 1) / CH)],
    get painted() {
      return { w: W, h: H, px, rows: [Math.min(top, low), low] };
    },
    /* to see whether anything changed */
    sum() {
      let a = 2166136261;
      for (let i = top * W; i < low * W; i++) if (px[i]) a = Math.imul(a ^ px[i] ^ Math.imul(i, 2654435761), 16777619);
      return `${a} ${words.map(q => [Math.round(q.x / CW), Math.round(q.y / CH), q.lines || q.text || ''])}`;
    },
  };
  const INK = ink('#2a2145'),
    PAPER = ink('#fffaf0');
  return sheet;
}
