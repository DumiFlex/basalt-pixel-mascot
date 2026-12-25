/* What there is to be seen on the page of page.js, from the back to the front, for whoever draws it: wire.js for the app,
   terminal.js for the terminal. */
import { ONE, dots, layer, times } from './page.js';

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
      out.push({ kind: 'say', x: M[4], y: M[5], w, h, lines: e.said, o: k, press: e.tagName === 'BUTTON', z });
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
    .forEach(({ e, z }) => {
      const from = out.length;
      go(e, base, 1, z);
      for (let i = from; i < out.length; i++) out[i].root = e;
    });
  return out;
}

/* What tells one such scene from another without painting it. steps: how finely things are placed */
const known = new WeakMap();
let count = 0;
const name = e => {
  if (e.px !== e.whole) return ++count; // still being painted on
  if (!known.has(e.px)) known.set(e.px, ++count);
  return known.get(e.px);
};
export const sign = (list, steps = 1) =>
  list
    .map(q => {
      const m = q.m || [1, 0, 0, 1, q.x, q.y],
        [x, y] = [Math.round(m[4] * steps), Math.round(m[5] * steps)];
      return `${q.kind} ${q.e ? name(q.e) : ''} ${x} ${y} ${m.slice(0, 4).map(v => v.toFixed(3))} ${q.cut?.map(Math.round) || ''} ${q.w || 0} ${q.h || 0} ${q.size || ''} ${(q.o ?? 1).toFixed(2)} ${q.color || ''} ${q.lines || q.text || ''}`;
    })
    .join('|');

export const straight = m => Math.abs(m[1]) < 1e-3 && Math.abs(m[2]) < 1e-3;
/* A picture that is turned is painted anew, straight, in dots of the size it has anyway: turned pixel art as in an old game */
export function turned(e, m) {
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
