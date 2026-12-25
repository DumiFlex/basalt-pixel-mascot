/* Draws the page of page.js with what a mod has: coloured boxes and text, measured in character cells.
   Every picture becomes a few hundred rectangles of one colour, placed to a fraction of a cell. */
import { ONE, dots, layer, times } from './page.js';

const hex = n => n.toString(16).padStart(2, '0');
export const css = (v, k = 1) => {
  const a = Math.round((v >>> 24) * k);
  return '#' + hex(v & 255) + hex((v >>> 8) & 255) + hex((v >>> 16) & 255) + (a < 255 ? hex(a) : '');
};

/* ---- a picture as rectangles ----
   The colour with the most pixels goes first and may run on under those that come after it, so a face with two eyes in it
   is one rectangle and not nine. */
export function mesh(px, W, H) {
  const sizes = new Map();
  for (const v of px) if (v >>> 24) sizes.set(v, (sizes.get(v) || 0) + 1);
  const solid = v => v >>> 24 === 255,
    order = [...sizes].sort((a, b) => solid(b[0]) - solid(a[0]) || b[1] - a[1]).map(x => x[0]),
    rank = new Map(order.map((v, i) => [v, i])),
    ranks = new Int32Array(W * H);
  for (let i = 0; i < ranks.length; i++) ranks[i] = px[i] >>> 24 ? rank.get(px[i]) : -1;
  const where = order.map(() => []);
  for (let i = 0; i < ranks.length; i++) if (ranks[i] >= 0) where[ranks[i]].push(i);
  const done = new Uint8Array(W * H),
    out = [];
  order.forEach((v, r) => {
    const whole = solid(v),
      ok = i => ranks[i] === r || (whole && ranks[i] > r && solid(px[i]));
    for (const i of where[r]) {
      if (done[i]) continue;
      let x0 = i % W,
        y0 = (i / W) | 0,
        x1 = x0 + 1,
        y1 = y0 + 1;
      const col = (x, a, b) => {
          for (let y = a; y < b; y++) if (!ok(y * W + x) || (!whole && done[y * W + x])) return false;
          return true;
        },
        line = (y, a, b) => {
          for (let x = a; x < b; x++) if (!ok(y * W + x) || (!whole && done[y * W + x])) return false;
          return true;
        };
      for (let more = true; more;) {
        more = false;
        if (x1 < W && col(x1, y0, y1)) (x1++, (more = true));
        if (y1 < H && line(y1, x0, x1)) (y1++, (more = true));
        if (x0 > 0 && col(x0 - 1, y0, y1)) (x0--, (more = true));
        if (y0 > 0 && line(y0 - 1, x0, x1)) (y0--, (more = true));
      }
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (ranks[y * W + x] === r) done[y * W + x] = 1;
      out.push([x0, y0, x1, y1, v]);
    }
  });
  return out;
}
const sum = (px, w) => {
  let a = 2166136261 ^ w;
  for (let i = 0; i < px.length; i++) if (px[i]) a = Math.imul(a ^ px[i] ^ Math.imul(i, 2654435761), 16777619);
  return a >>> 0;
};
const MOST = 500,
  meshes = new Map();
/* the same drawing comes round every few seconds, so its rectangles are kept */
function meshOf(c) {
  if (c.meshed === c.turn) return c.mesh;
  const key = `${c.width}x${c.height}:${sum(c.px, c.width)}`;
  let m = meshes.get(key);
  if (m) meshes.delete(key);
  else m = mesh(c.px, c.width, c.height);
  meshes.set(key, m);
  if (meshes.size > MOST) meshes.delete(meshes.keys().next().value);
  c.meshed = c.turn;
  return (c.mesh = m);
}

/* ---- what there is to draw, back to front ---- */
const colourOf = text => {
  const m = /#[0-9a-f]{3,8}\b/i.exec(text || '');
  if (!m) return null;
  const h = m[0].length < 6 ? '#' + [...m[0].slice(1)].map(x => x + x).join('') : m[0];
  return h;
};
function inset(text, w, h) {
  const v = /inset\(([^)]*)\)/.exec(text || '');
  if (!v) return null;
  const n = v[1].trim().split(/\s+/).map(parseFloat),
    [t, r = t, b = t, l = r] = n;
  return [l, t, w - r, h - b];
}
export function scene(t) {
  const out = [];
  const go = (e, m, o, z) => {
    const s = e.style;
    if (s.visibility === 'hidden' || s.display === 'none') return;
    const k = o * e.opacity(t) * (e.names.has('pxm-art') && e.parentElement.names.has('pxm-yield') ? 0.3 : 1),
      M = times(m, e.matrix());
    if (k < 0.02) return;
    if (e.names.has('pxm-more')) {
      if (e.parentElement.names.has('pxm-near')) out.push({ kind: 'dots', x: M[4] + 4, y: M[5] + 4, size: dots(e), z });
      return;
    }
    if (e.names.has('pxm-hit')) return;
    const w = e.offsetWidth,
      h = e.offsetHeight;
    if (e.names.has('pxm-say'))
      out.push({
        kind: 'say',
        x: M[4],
        y: M[5],
        w,
        h,
        lines: e.said,
        tail: e.names.has('pxm-tail') ? parseFloat(s['--at']) || 0 : 0,
        o: k,
        press: e.tagName === 'BUTTON',
        tag: e.names.has('pxm-tag'), // what lies there: its name, and below what a click does
        z,
      });
    else if (e.px) {
      if (w && e.width)
        out.push({
          kind: 'picture',
          e,
          m: times(M, [w / e.width, 0, 0, h / e.height, 0, 0]),
          cut: inset(s.clipPath, w, h),
          w,
          h,
          o: k,
          z,
        });
    } else if (e._text)
      out.push({ kind: 'word', x: M[4], y: M[5], text: e._text, color: colourOf(s.color) || '#ffffff', o: k, z });
    else if (e.names.has('pxm-shade')) out.push({ kind: 'shade', o: k, z });
    else {
      const c = colourOf(s.background);
      if (c && w && h && !/gradient/.test(s.background)) out.push({ kind: 'box', m: M, w, h, color: c, o: k, z });
    }
    for (const q of e.kids) go(q, M, k, z);
  };
  const base = layer.motion?.now?.m || ONE;
  layer.kids
    .map((e, i) => ({ e, i, z: e.level }))
    .sort((a, b) => a.z - b.z || a.i - b.i)
    .forEach(({ e, z }) => go(e, base, 1, z));
  return out;
}

const straight = m => Math.abs(m[1]) < 1e-3 && Math.abs(m[2]) < 1e-3;
/* A picture that is turned is painted anew, straight, in dots of the size it has anyway: turned pixel art as in an old game */
function turned(e, m) {
  const cell = Math.max(0.5, Math.hypot(m[0], m[1])),
    { width: W, height: H, px } = e,
    xs = [0, W * m[0], H * m[2], W * m[0] + H * m[2]],
    ys = [0, W * m[1], H * m[3], W * m[1] + H * m[3]],
    x0 = Math.floor(Math.min(...xs) / cell),
    y0 = Math.floor(Math.min(...ys) / cell),
    w = Math.ceil(Math.max(...xs) / cell) - x0,
    h = Math.ceil(Math.max(...ys) / cell) - y0,
    d = m[0] * m[3] - m[1] * m[2];
  if (!d || w * h > 60000) return null;
  const out = new Uint32Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const X = (x + x0 + 0.5) * cell,
        Y = (y + y0 + 0.5) * cell,
        a = Math.floor((m[3] * X - m[2] * Y) / d),
        b = Math.floor((m[0] * Y - m[1] * X) / d);
      if (a >= 0 && b >= 0 && a < W && b < H) out[y * w + x] = px[b * W + a];
    }
  return { px: out, w, h, cell, x: m[4] + x0 * cell, y: m[5] + y0 * cell };
}

const r3 = v => Math.round(v * 1000) / 1000;
/* what a list looks like: when this stays the same, nothing has to be drawn again */
export const looks = (list, fine = 8) => {
  let out = '';
  for (const q of list) {
    out += q.kind[0] + q.z + (q.o < 1 ? ~~(q.o * 50) : '');
    if (q.m) q.m.forEach((v, i) => (out += ',' + ~~(v * (i < 4 ? 8 : fine))));
    else out += ',' + ~~(q.x * fine) + ',' + ~~(q.y * fine);
    if (q.e) out += '#' + q.e.n + '.' + q.e.turn + (q.cut || '');
    else out += q.text || q.lines || q.w || '';
  }
  return out;
};
/* How many characters one box takes when it is handed over, with some room to spare */
const BOX = 150,
  PAPER = '#fffaf0',
  INK = '#2a2145',
  SOFT = '#645b80';
/* cell: how large a character cell is, in px. Gives back what is to be drawn, from the back to the front, each with its size */
export function desktop(els, cell, list) {
  const { Box, Text } = els,
    out = [];
  const box = (x, y, w, h, backgroundColor, children) => {
    const props = {
      position: 'absolute',
      left: r3(x / cell.w),
      top: r3(y / cell.h),
      width: r3(w / cell.w),
      height: r3(h / cell.h),
    };
    if (backgroundColor) props.backgroundColor = backgroundColor;
    if (children) props.children = children;
    return Box(props);
  };
  const put = (what, size = 1) => out.push({ what, size: size * BOX });
  for (const q of list) {
    if (q.kind === 'picture') {
      let { m } = q,
        rects,
        x = m[4],
        y = m[5],
        sx = m[0],
        sy = m[3];
      if (straight(m)) rects = meshOf(q.e);
      else {
        const p = turned(q.e, m);
        if (!p) continue;
        rects = mesh(p.px, p.w, p.h);
        ({ x, y } = p);
        sx = sy = p.cell;
      }
      const cut = q.cut && straight(m) ? q.cut.map((v, i) => v / (i % 2 ? q.h / q.e.height : q.w / q.e.width)) : null,
        key = `${sx} ${sy} ${q.o} ${cut} ${cell.w} ${cell.h}`;
      let kids = rects.key === key ? rects.kids : null;
      if (!kids) {
        kids = [];
        const seam = Math.min(Math.abs(sx), Math.abs(sy)) * 0.06; // so that nothing shines through between two of them
        for (let [a, b, c, d, v] of rects) {
          if (cut) {
            a = Math.max(a, cut[0]);
            b = Math.max(b, cut[1]);
            c = Math.min(c, cut[2]);
            d = Math.min(d, cut[3]);
            if (a >= c || b >= d) continue;
          }
          const s = v >>> 24 === 255 && q.o === 1 ? seam : 0;
          kids.push(
            box(
              sx < 0 ? c * sx : a * sx,
              sy < 0 ? d * sy : b * sy,
              (c - a) * Math.abs(sx) + s,
              (d - b) * Math.abs(sy) + s,
              css(v, q.o),
            ),
          );
        }
        rects.key = key;
        rects.kids = kids;
      }
      if (kids.length) put(box(x, y, 0.001, 0.001, null, kids), kids.length + 1);
    } else if (q.kind === 'box') {
      const { m, w, h } = q;
      if (straight(m))
        put(box(m[4] + Math.min(0, m[0] * w), m[5] + Math.min(0, m[3] * h), Math.abs(m[0] * w), Math.abs(m[3] * h), q.color));
      else {
        /* a line at an angle: a row of dots as thick as it is */
        const thick = Math.max(1, h * Math.hypot(m[2], m[3])),
          n = Math.min(160, Math.ceil((w * Math.hypot(m[0], m[1])) / thick));
        for (let i = 0; i < n; i++) {
          const p = ((i + 0.5) / n) * w;
          put(
            box(
              m[4] + m[0] * p + (m[2] * h) / 2 - thick / 2,
              m[5] + m[1] * p + (m[3] * h) / 2 - thick / 2,
              thick,
              thick,
              q.color,
            ),
          );
        }
      }
    } else if (q.kind === 'say') {
      /* Text here comes in the code font, one letter to a cell. A border takes a pixel or two of the inside, and a line
         that is that much too long would be broken, so the lines get their room and are never broken here */
      const kids = [
        Box({
          position: 'absolute',
          left: 0,
          top: 0,
          width: r3(q.w / cell.w),
          height: r3((q.h + 8) / cell.h),
          padding: 0, // a Box with a border and no padding of its own gets one from the app, and grows
          borderStyle: 'round',
          borderColor: PAPER,
          backgroundColor: PAPER,
        }),
        ...q.lines.map((l, n) =>
          Box({
            position: 'absolute',
            left: 1,
            top: r3(n + 4 / cell.h),
            width: l.length + 1,
            height: 1,
            children: [Text({ color: q.tag && n ? SOFT : INK, bold: !!q.press || (q.tag && !n), wrap: 'clip', children: [l] })],
          }),
        ),
      ];
      /* the tip that says whose words these are: three steps, as pixels are */
      if (q.tail) for (let n = 0; n < 3; n++) kids.push(box(q.tail - 5 + n * 2, q.h + 8 + n * 2, 10 - n * 4, 2.2, PAPER));
      put(box(q.x, q.y - 8, q.w, q.h + 8, null, kids), 6 + 2 * q.lines.length);
    } else if (q.kind === 'word')
      put(
        box(q.x, q.y, (q.text.length + 1) * cell.w, cell.h, null, [Text({ color: q.color, bold: true, children: [q.text] })]),
        2,
      );
    else if (q.kind === 'dots') {
      /* a plate with three dots on it, drawn and not written, so it is the same size in every font */
      /* odd sizes, so there is a middle pixel, and a dot with as much to its left as to its right */
      const odd = n => Math.floor(n / 2) * 2 + 1,
        size = odd(q.size),
        d = odd(size / 7),
        mid = (size - d) / 2,
        kids = [
          Box({
            width: r3(size / cell.w),
            height: r3(size / cell.h),
            padding: 0,
            borderStyle: 'round',
            borderColor: '#b9b2a6',
            backgroundColor: PAPER,
          }),
          ...[-1, 0, 1].map(n => box(mid + n * d * 2, mid, d, d, INK)),
        ];
      put(box(Math.round(q.x), Math.round(q.y), size, size, null, kids), 5);
    }
  }
  return out;
}

/* One drawing may only be so large, so what there is goes into several that lie over each other, in the same order */
export function deal(pieces, sheets, most = 92000) {
  const out = Array.from({ length: sheets }, () => []);
  let i = 0,
    used = 0;
  for (const { what, size } of pieces) {
    if (used + size > most) {
      if (i === sheets - 1) continue; // too much going on: this one is left out for a moment
      i++;
      used = 0;
    }
    if (size > most) continue;
    out[i].push(what);
    used += size;
  }
  return out;
}
