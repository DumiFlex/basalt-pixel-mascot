/* Rollo the chameleon, wrapped in his own scope. One object: PIXEL_MASCOTS.rollo (or require()).
   draw(id, frame, opts) gives W * H colours, null = clear. Colours are #rgb, #rrggbb or #rrggbbaa.
   frame runs from 0 to total(id) - 1 and includes taking things out and putting them away.
   opts: hat (santa, beanie, party, straw, top, crown or prop), flip: true when the page shows him mirrored (letters stay readable), lights (Christmas), item (what he holds: see items), tint (another colour), lx / ly (where his eyes look, -2 to 2), cap,
   cut: when you break an animation off, jump to its putting-away part (total - outro) and pass the loop frame he was at
   (frame - intro, 0 to 47), so he puts the thing away as it is right then instead of jumping to the last frame,
   from / src / mix: the last result's .P and .src plus 0..1, to ease out of the pose before.
   item(id, frame) gives { w, h, px }: one of the items on its own.
   who: what jumps out of the hat in egg-hat (rabbit, tentacle or snake).
   A little one is the same drawing with a tint, shown at half the size: see little. */
(root => {
/* Rollo, the Wildcard Pipeline chameleon. Drawn on a 68 x 52 grid, feet on row 48.
   draw(anim, frame, {hat, lx, ly}) returns W*H colours (null = clear).
   Every state is a 48-frame loop at 12 frames a second. */
const W = 68, H = 52, LOOP = 48, FPS = 12;
const INK = '#1d1638', CREAM = '#fbf5ea', PINK = '#ff8fb1', GOLD = '#ffc94d';
const VIO = '#a970ff', IND = '#6366f1', TEAL = '#33d6c6';
const KINDS = ['#a78bfa', '#22d3ee', '#34d399', '#fbbf24', '#f472b6'];
const layer = () => new Array(W * H).fill(null);
const get = (l, x, y) => x < 0 || y < 0 || x >= W || y >= H ? null : l[y * W + x];
const put = (l, x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) l[y * W + x] = c; };
const rect = (l, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(l, x + i, y + j, c); };
/* the pixels from a to b that are on the grid: a shape only looks at its own box */
const from = v => Math.max(0, Math.floor(v)), till = (v, max) => Math.min(max - 1, Math.ceil(v));
const ell = (l, cx, cy, rx, ry, c) => { const p = Math.abs(rx), q = Math.abs(ry), x1 = till(cx + p, W), y1 = till(cy + q, H); for (let y = from(cy - q); y <= y1; y++) for (let x = from(cx - p); x <= x1; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 && !(q > 5 && (x === cx - p || x === cx + p)) && !(p > 5 && (y === cy - q || y === cy + q))) put(l, x, y, c); };   // big circles without the lone pixel at each pole
const poly = (l, pts, c) => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = from(Math.min(...xs)), x1 = till(Math.max(...xs), W), y1 = till(Math.max(...ys), H); for (let y = from(Math.min(...ys)); y <= y1; y++) for (let x = x0; x <= x1; x++) { let on = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [d, e] = pts[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) on = !on; } if (on) put(l, x, y, c); } };
const line = (l, x0, y0, x1, y1, c, t = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) rect(l, Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t, t, c); };
const art = (l, x, y, rows, pal) => rows.forEach((r, j) => [...r].forEach((k, i) => { if (pal[k]) put(l, x + i, y + j, pal[k]); }));
const hex = h => { const c = h.length === 4 ? '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3] : h; return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); };
const mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const EDGE = '#352a6b';
const TAU = Math.PI * 2, wave = (f, n = 1, o = 0) => Math.sin(TAU * (f * n / LOOP + o));

/* Lay a part on the picture: light on its top edge, shade on its lower one,
   an ink line round it. shear leans it, sx squeezes it round cx. */
function stamp(dst, src, o = {}) {
  let s = src;
  if (o.dx || o.dy || o.shear || (o.sx ?? 1) !== 1) {
    s = layer(); const cx = o.cx ?? 28, g = o.ground ?? 43;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const yy = y - Math.round(o.dy || 0), xx = x - Math.round(o.dx || 0) - Math.round((g - y) * (o.shear || 0));
      const v = get(src, Math.round(cx + (xx - cx) / (o.sx ?? 1)), yy); if (v) put(s, x, y, v);
    }
  }
  const out = s.slice();
  if (o.shade !== false) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = get(s, x, y); if (!c) continue;
    if (!get(s, x, y + 1) || (!get(s, x, y + 2) && !(o.thin && o.thin[y * W + x])) || (!get(s, x + 1, y) && !(o.thin && o.thin[y * W + x]))) out[y * W + x] = mix(c, '#2a1f66', .3);
    else if (!get(s, x, y - 1) || !get(s, x - 1, y - 1)) out[y * W + x] = mix(c, '#ffffff', .42);
  }
  if (o.ink !== false) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++)
    if (!get(s, x, y) && (get(s, x - 1, y) || get(s, x + 1, y) || get(s, x, y - 1) || get(s, x, y + 1))) put(dst, x, y, o.ink || EDGE);
  for (let i = 0; i < out.length; i++) if (out[i]) dst[i] = out[i];
}
const shadow = (d, cx, w) => { for (let x = Math.round(cx - w); x <= cx + w; x++) { if (!get(d, x, 45)) put(d, x, 45, '#00000055'); if (Math.abs(x - cx) < w - 2 && !get(d, x, 46)) put(d, x, 46, '#00000055'); } };

function eyes(d, xl, xr, y, mode, look = 0, ink = INK) {
  for (const x of [xl, xr]) {
    if (mode === 'open') { rect(d, x + look, y, 2, 4, ink); put(d, x + look, y, '#fff'); }
    else if (mode === 'angry') { rect(a, cx - 2 + Math.round(lx), cy, 3, 3, INK); put(a, cx - 2 + Math.round(lx), cy, '#fff'); for (let j = -5; j < 4; j++) for (let i = -5; i <= 5; i++) { const m = -1.9 - i * .55; if (get(e, cx + i, cy + j) && j < m) put(a, cx + i, cy + j, j > m - 1.1 ? INK : mix(col, '#2a1f66', .12)); } }
  else if (mode === 'mask' || mode === 'maskR') { for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (Math.hypot(i, j) <= r + .3) put(a, cx + i, cy + j, Math.hypot(i + .5, j + .4) > r - 1.3 || j < -1 - (mode === 'maskR' ? -i : i) * .5 ? INK : '#ffffff'); }
  else if (mode === 'wide') { rect(d, x - 1, y - 1, 4, 5, '#fff'); rect(d, x + look, y, 2, 3, ink); }
    else if (mode === 'shut') { rect(d, x - 1, y + 2, 4, 1, ink); }
    else if (mode === 'sleep') { put(d, x - 1, y + 2, ink); rect(d, x, y + 3, 2, 1, ink); put(d, x + 2, y + 2, ink); }
    else if (mode === 'happy') { put(d, x - 1, y + 2, ink); rect(d, x, y + 1, 2, 1, ink); put(d, x + 2, y + 2, ink); put(d, x - 1, y + 3, ink); put(d, x + 2, y + 3, ink); }
    else if (mode === 'cross') { for (const [i, j] of [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]]) put(d, x - 1 + i, y + j, ink); }
  }
}
const blink = f => f % 48 === 30 || f % 48 === 31 || f % 48 === 35 ? 'shut' : 'open';
const MODE = { idle: blink, think: blink, work: blink, done: () => 'happy', stuck: () => 'cross', sleep: () => 'sleep' };

/* props */
const star = (d, x, y, r, c) => { x = Math.round(x); y = Math.round(y); for (let i = -r; i <= r; i++) { put(d, x + i, y, c); put(d, x, y + i, c); } if (r > 1) for (const i of [-1, 1]) for (const j of [-1, 1]) put(d, x + i, y + j, c); if (r > 2) put(d, x, y, '#fff'); };
const mini = (d, x, y, c, back) => { x = Math.round(x); y = Math.round(y); const l = layer(); rect(l, x, y, 5, 7, back ? c : CREAM); stamp(d, l, { shade: false }); if (back) { rect(d, x + 1, y + 1, 3, 5, mix(c, '#ffffff', .35)); put(d, x + 2, y + 3, c); } else { put(d, x + 2, y + 2, c); rect(d, x + 1, y + 3, 3, 1, c); put(d, x + 2, y + 4, c); } };
function zzz(d, f, x, y) { const z = ['###', '..#', '.#.', '#..', '###']; for (const o of [0, 24]) { const k = (f + o) % 48; if (k > 40) continue; art(d, x + Math.round(k / 6 + wave(k, 2) * 1), y - Math.round(k / 4), glyph(k > 18 ? ['####', '..#.', '.#..', '####'] : z), { '#': k > 32 ? '#6c6799' : '#cfc8ff' }); } }
const confetti = (d, f, cx, cy) => { const k = f % 24; for (let i = 0; i < 16; i++) { const a = i * 2.4, v = 9 + (i * 7) % 8, t = k / 24; const x = cx + Math.cos(a) * v * Math.sqrt(t) * 1.5, y = cy - 8 * Math.sqrt(t) + Math.sin(a) * v * .7 * Math.sqrt(t) + 20 * t * t; if (t < .92) for (let j = 0; j <= i % 2; j++) if (!get(d, Math.round(x) + j, Math.round(y))) put(d, x + j, y, KINDS[i % 5]); } };
const puff = (d, f, x, y) => { const k = f % 24; if (k < 16) for (const [a, b] of [[0, 0], [4, 1], [-4, 1]]) { const r = k / 8; rect(d, x + a, y + b - k / 2.5, 2 - (r > 1.4 ? 1 : 0), 2 - (r > 1.4 ? 1 : 0), '#9a94c4'); } };
const sweat = (d, f, x, y) => { const k = f % 24; if (k < 18) { put(d, x, y + k / 5, '#7fdcff'); rect(d, x - 1, y + 1 + k / 5, 2, 2, '#7fdcff'); put(d, x - 1, y + 1 + k / 5, '#fff'); } };
function santa(d, cx, y, w, o = {}) {
  const cone = layer(), h = w * (o.tall || .62), s = o.sway || 0;
  poly(cone, [[cx - w / 2 + 1, y], [cx - w / 5, y - h * .8], [cx + w / 6, y - h], [cx + w / 2 + 1, y - h * .62 + s], [cx + w / 2 + 3, y - h * .3 + s], [cx + w / 3, y - h * .5], [cx + w / 2 - 1, y]], '#e8374a');
  stamp(d, cone);
  const pom = layer(); ell(pom, Math.round(cx + w / 2 + 2), Math.round(y - h * .12 + s), 2.1, 2.1, '#ffffff'); stamp(d, pom);
  const brim = layer(); rect(brim, Math.round(cx - w / 2), Math.round(y - 1), Math.round(w) + 1, 2, '#ffffff'); rect(brim, Math.round(cx - w / 2), Math.round(y + 1), Math.round(w) + 1, 1, '#c9cbe6'); stamp(d, brim, { shade: false });
}

let GREEN = '#7ed957', SUIT = null; const GREY = '#a7a3b8', PAPER = '#fffaf0', FLOOR = 48;
/* The marimba stands in front of him. i is the stroke, k how far he is to the next one; every other one is his tongue */
const BAR = [14, 5, 20, 9, 11, 6, 17, 12, 22, 4];
const marimba = (d, P, i, k) => { const X = 2, hit = k < .3, on = Math.floor((BAR[i] - 5 - X) / 4), L = (a, b, t) => a + (b - a) * t;
  let l = layer(); rect(l, X, 44, 2, 5, '#7a4526'); rect(l, X + 21, 44, 2, 5, '#7a4526'); poly(l, [[X + 2, 44], [X + 20, 44], [X + 20, 45], [X + 2, 48]], '#e8b84a'); stamp(d, l, { shade: false }); for (let n = 1; n < 6; n++) rect(d, X + n * 4 - 1, 45, 1, 3 - n / 3, '#8a6420');
  l = layer(); for (let n = 0; n < 6; n++) { rect(l, X + n * 4, 40, 3, 4, hit && n === on ? '#ffffff' : KINDS[n % 5]); rect(l, X + n * 4, 40, 3, 1, mix(KINDS[n % 5], '#ffffff', .6)); rect(l, X + n * 4 + 3, 40, n < 5 ? 1 : 0, 4, '#1d1638'); } stamp(d, l, { shade: false });
  const [x, y] = (P.paw || [13, 35]).map(Math.round), own = !(i % 2) && hit, my = own ? 37 : y - 3; l = layer(); line(l, x, y + 1, x - 5, my, '#f0cf9a'); rect(l, x - 7, my - 1, 3, 3, '#ff8a3d'); put(l, x - 7, my - 1, '#ffd0a0'); stamp(d, l, { shade: false });
  if (i % 2) { const t = Math.max(0, 1 - Math.abs(k - .2) * 1.5); if (t > .15) { const e = [L(11, BAR[i], t), L(33, 38, t)]; line(d, 12, 33, e[0], e[1], '#ff6b8f', 1); rect(d, Math.round(e[0]) - 1, Math.round(e[1]) - 1, 3, 2, '#ff6b8f'); put(d, Math.round(e[0]) - 1, Math.round(e[1]) - 1, '#ffd0da'); } } };
/* when the marimba is struck in every bar (24 frames), and how far it is to the next one */
const STRUCK = [0, 3, 4.5, 7.5, 9, 12, 15, 16.5, 19.5, 21, 24], mallet = f => { const b = f % 24, i = STRUCK.findLastIndex(n => b >= n); return [i, (b - STRUCK[i]) / (STRUCK[i + 1] - STRUCK[i])]; };
const kind = i => KINDS[((Math.floor(i) % 5) + 5) % 5];
const arc = p => Math.sin(Math.PI * Math.max(0, Math.min(1, p)));          // 0 → 1 → 0
const ramp = (f, a, b) => Math.max(0, Math.min(1, (f - a) / (b - a)));      // 0 → 1
const hash = (x, y) => { const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return v - Math.floor(v); };
const bands = f => (x, y) => kind((x * .8 + y * .5 - f * 50 / 48 + 500) / 10);
/* what he is covered in: his own colour, or the costume he wears */
const SKIN = (x, y) => SUIT ? SUIT.fill(x, y, AT) : GREEN;
let AT = { k: 'body', x: 0, y: 0 }; // the part that is being painted and where it is, for costumes that are not the same all over. tail: the pixels of the tail in it
const part = (k, x = 0, y = 0, tail) => { AT = { k, x: Math.round(x), y: Math.round(y), tail }; };
const bare = () => !SUIT || SUIT.bare; // his own belly shows
const tinge = (c, k) => k >= 1 ? c : (x, y) => mix(SKIN(x, y), c(x, y), Math.max(0, k));
const block = (d, x, y, w, h, c) => { const l = layer(); rect(l, Math.round(x), Math.round(y), w, h, c); stamp(d, l); };
const flat = (d, x, y, w, h, c) => { const l = layer(); rect(l, Math.round(x), Math.round(y), w, h, c); stamp(d, l, { shade: false }); };
/* a heart grows out of nothing and shrinks away again: age counts up, left counts down */
let BACK = false; // the page shows him mirrored, so letters are drawn mirrored too and read the right way round
const glyph = rows => BACK ? rows.map(r => [...r].reverse().join('')) : rows;
const word = (d, a, b, draw) => { const l = layer(); draw(l); l.forEach((c, i) => { if (c) put(d, BACK ? a + b - i % W : i % W, Math.floor(i / W), c); }); }; // a word stands between a and b
let UP = false; // drawn for the roof: small signs are flipped so that they read the right way up
const upright = rows => UP ? [...rows].reverse() : rows;
const heart = (d, x, y, age = 9, left = 9) => { x = Math.round(x); y = Math.round(y); const n = Math.min(age, left); if (n <= 0) return; art(d, x, y, upright(n < 2 ? ['.....', '.....', '..#..', '.....', '.....'] : n < 3 ? ['.....', '.#.#.', '.###.', '..#..', '.....'] : ['.#.#.', '#####', '#####', '.###.', '..#..']), { '#': '#ff6b9d' }); if (n >= 3) put(d, x + 1, y + (UP ? 3 : 1), '#ffd0e0'); };
/* a small round thing that stays round at every size */
const circ = (l, x, y, r, c) => { x = Math.round(x); y = Math.round(y); for (let j = -Math.ceil(r); j <= r + 1; j++) for (let i = -Math.ceil(r); i <= r + 1; i++) if (i * i + j * j <= r * r + r * .9) put(l, x + i, y + j, c); };
/* a speech bubble opens first, then what is in it; k goes 0 to 1 and back. It opens from the side he is on. */
let ROOM = null; // how far the page goes to each side of his feet and up, in pixels of the drawing
/* how far something w wide has to move so that the edge of the page doesn't cut off what it says */
const aside = (x, w) => { if (!ROOM) return 0; const lo = 34 - ROOM[0] + 2, hi = 34 + ROOM[1] - w - 2; return Math.max(lo, Math.min(x, Math.max(lo, hi))) - x; };
const lower = y => ROOM ? Math.max(y, FLOOR - ROOM[2] + 2) - y : 0;
const shifted = (d, dx, dy, draw) => { if (!dx && !dy) return draw(d); const l = layer(); draw(l); slide(d, l, dx, dy); };
const balloon = (d0, k, x, y, w, h, c, inside, ax = .8, ay = 1) => shifted(d0, aside(x, w), lower(y), d => { const b = ease(ramp(k, 0, .55)); if (b <= 0) return; const u = Math.max(3, Math.round(w * b)), v = Math.max(3, Math.round(h * b)); bubble(d, Math.round(x + (w - u) * ax), Math.round(y + (h - v) * ay), u, v, c); const i = ramp(k, .55, 1); if (i > 0) { const l = layer(); inside(l); l.forEach((q, n) => { if (q && Math.hypot(n % W - x - w / 2, Math.floor(n / W) - y - h / 2) < i * w * .7) d[n] = q; }); } });
const bubble = (d, x, y, w, h, c = PAPER) => { const l = layer(); rect(l, x + 1, y, w - 2, h, c); rect(l, x, y + 1, w, h - 2, c); stamp(d, l, { shade: false }); };

/* ---- the body ---- */
function eye(a, cx, cy, mode, lx, ly, col, r = 4.3) {
  const e = layer(); ell(e, cx, cy, r, r, mode === 'shut' || mode === 'sleep' || mode === 'happy' ? mix(col, '#ffffff', .12) : PAPER); stamp(a, e);
  cx = Math.round(cx); cy = Math.round(cy);
  if (mode === 'open' || mode === 'half') { const q = v => Math.max(-2, Math.min(2, Math.round(v * 1.6))), x = cx - 1 + q(lx), y = cy - 1 + q(ly); rect(a, x, y, 3, 3, INK); put(a, x, y, '#fff'); if (mode === 'half') { for (let j = -4; j < 0; j++) for (let i = -4; i <= 4; i++) if (get(e, cx + i, cy + j)) put(a, cx + i, cy + j, mix(col, '#2a1f66', j === -1 ? .5 : .1)); } }
  else if (mode === 'angry') { rect(a, cx - 2 + Math.round(lx), cy, 3, 3, INK); put(a, cx - 2 + Math.round(lx), cy, '#fff'); for (let j = -5; j < 4; j++) for (let i = -5; i <= 5; i++) { const m = -1.9 - i * .55; if (get(e, cx + i, cy + j) && j < m) put(a, cx + i, cy + j, j > m - 1.1 ? INK : mix(col, '#2a1f66', .12)); } }
  else if (mode === 'mask' || mode === 'maskR') { for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (Math.hypot(i, j) <= r + .3) put(a, cx + i, cy + j, Math.hypot(i + .5, j + .4) > r - 1.3 || j < -1 - (mode === 'maskR' ? -i : i) * .5 ? INK : '#ffffff'); }
  else if (mode === 'wide') { rect(a, cx - 1 + Math.round(lx), cy - 1, 2, 3, INK); put(a, cx - 1 + Math.round(lx), cy - 1, '#fff'); }
  else if (mode === 'happy') for (const [i, j] of [[-3, 1], [-2, 0], [-1, -1], [0, -1], [1, -1], [2, 0], [3, 1]]) put(a, cx + i, cy + j, INK);
  else if (mode === 'cross') for (let i = -2; i <= 2; i++) { put(a, cx + i, cy + i, INK); put(a, cx + i, cy - i, INK); }
  else if (mode === 'love') { for (const [i, j] of [[-2, -1], [-1, -2], [0, -1], [1, -2], [2, -1], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2], [-1, -1], [1, -1]]) put(a, cx + i, cy + j, '#ff4f86'); }
  else if (mode === 'shut') rect(a, cx - 3, cy + 1, 7, 1, INK);
  else for (const [i, j] of [[-3, 0], [-2, 1], [-1, 2], [0, 2], [1, 2], [2, 1], [3, 0]]) put(a, cx + i, cy + j, INK);
}
const disc = (l, x, y, w) => { const r = w / 2; for (let j = Math.floor(y - r); j <= y + r; j++) for (let i = Math.floor(x - r); i <= x + r; i++) if ((i + .5 - x) ** 2 + (j + .5 - y) ** 2 <= r * r + .15) put(l, i, j, 1); };
// the tail grows out of the body at (sx, sy), runs back and rolls up round (cx, cy)
function tail(l, P, sx, sy, cx, cy, r = 7.4, w0 = 5, w1 = 2.6) {
  const u = P.uncurl || 0, c = Math.round((P.curl || 0) * 3) / 3, pts = [], bez = (q, n) => { for (let i = 0; i <= n; i++) { const t = i / n, v = 1 - t; pts.push([0, 1].map(k => v ** 3 * q[0][k] + 3 * v * v * t * q[1][k] + 3 * v * t * t * q[2][k] + t ** 3 * q[3][k])); } };
  if (P.hang) { const s = P.swing || 0; bez([[sx, sy], [sx + 7, sy + 3], [sx + 13, sy - 2], [sx + 11 + s * .3, sy - 11]], 60); bez([[sx + 11 + s * .3, sy - 11], [sx + 9.5 + s * .6, sy - 18], [sx + 10 + s, sy - 24], [sx + 13 + s, sy - 24]], 60); bez([[sx + 13 + s, sy - 24], [sx + 17 + s, sy - 24], [sx + 17 + s, sy - 19], [sx + 13.5 + s, sy - 20]], 48); }
  else if (P.tail === 'sweep') { const s = Math.round(P.swish || 0); bez([[sx, sy], [sx + 5, sy + 5], [sx + 8, 45], [sx + 13 + s, 45]], 60); bez([[sx + 13 + s, 45], [sx + 17 + s, 45], [sx + 19 + s, 43], [sx + 18 + s, 41]], 20); }
    else {
    bez([[sx, sy], [sx + 5, sy + 1.5], [cx - 4, cy + r + .3], [cx, cy + r]], 50);
    const turn = Math.PI * (2.15 + c * .32 - u * 1.25), k = (r - 1.7) / (Math.PI * 2.3) * (1 - u * .7);
    for (let i = 0; i <= 120; i++) { const g = turn * i / 120; pts.push([cx + Math.cos(Math.PI / 2 - g) * (r - k * g), cy + Math.sin(Math.PI / 2 - g) * (r - k * g)]); }
  }
  if (P.tailTo) { const [tx, ty, k, how] = P.tailTo, n = pts.length - 1, q = how === 'case' ? [[sx, sy], [sx + 8, sy - 1], [tx + Math.max(-1, (58 - tx) * .7), ty - 13], [tx, ty]] : how === 'rope' ? [[sx, sy], [sx + 7, sy + 1], [tx - 8, ty - 2 + (P.swing || 0)], [tx, ty]] : [[sx, sy], [sx + 17, sy + 3], [sx + 13, Math.min(ty - 7, sy - 12)], [tx, ty]]; pts.forEach((p, i) => { const t = i / n, v = 1 - t; for (const j of [0, 1]) p[j] += (v ** 3 * q[0][j] + 3 * v * v * t * q[1][j] + 3 * v * t * t * q[2][j] + t ** 3 * q[3][j] - p[j]) * k; }); }
  pts.forEach(([x, y], i) => disc(l, x, y, w0 + (w1 - w0) * Math.min(1, 1.35 * i / (pts.length - 1)))); return pts;
}
/* fairy lights along the tail, for Christmas */
function lights(a, pts, f) { // a wire along the outside, a bulb every few pixels
  let len = 3, n = 0; for (let i = 30; i < pts.length * .8; i++) { const [x, y] = pts[i], [u, v] = pts[i - 1], m = Math.hypot(x - u, y - v) || 1, q = 3.1 - i / pts.length * 1.2, ox = x - (y - v) / m * -q * -1, oy = y + (x - u) / m * q; len += m;
    if (len > 6.5 && n < 6) { len = 0; const c = kind(n), on = (n + Math.floor(f / 8)) % 3 !== 0; flat(a, Math.round(ox - .5), Math.round(oy - .5), 2, 2, on ? mix(c, '#ffffff', .15) : mix(c, '#1d1638', .5)); if (on) put(a, Math.round(ox - .5), Math.round(oy - .5), '#fff'); n++; } } }
/* the far front arm in one piece. It bends at the elbow when the hand goes up, so it comes out under his chin and never through his head */
const armS = (P, sh = SHORT, ox = 0, oy = 0) => {
  const l = layer(), [x, y] = P.paw.map(Math.round), sy = 38 + sh, b = x < 24 ? Math.max(0, Math.min(1, (39 - y) / 4)) : 0, m = [(31 + x + 2) / 2, (sy + y + 1) / 2], e = [m[0] + (Math.min(24, x + 9) - m[0]) * b, m[1] + (42 - m[1]) * b];
  line(l, 31 + ox, sy + oy, Math.round(e[0]) + ox, Math.round(e[1]) + oy, 1, 3); line(l, Math.round(e[0]) + ox, Math.round(e[1]) + oy, x + 1 + ox, y + 1 + oy, 1, 3); rect(l, x + ox, y + oy, 5, 4, 2); return l;
};
const paintArm = (l, fill) => { l.forEach((v, i) => { if (v) { const c = fill(i % W, Math.floor(i / W)); l[i] = v === 1 ? mix(c, '#2a1f66', .2) : c; } }); return l; }; // the hand a shade lighter than the arm
const SHORT = 3; // how far the body sits down on its legs
function side(a, P, f, o) {
  const fill = P.fill || SKIN, paint = (l, m = 0) => { l.forEach((v, i) => { if (v === 1) { const c = fill(i % W, Math.floor(i / W)); l[i] = m ? mix(c, '#2a1f66', m) : c; } }); return l; };
  const br = P.br || 0, hx = 26 + (P.hx || 0), low = P.low || 0, sh = Math.max(0, SHORT - low * .6), hy = 28 + sh + (P.hy || 0) + br, bob = P.bob || 0, fat = P.fat || 0, dn = low + bob + sh;
  const leg = (x, i, far) => {
    part('leg', x, sh); const l = layer(); let up = 0, dx = 0;
    if (P.walk !== undefined) { const p = (P.walk / 8 + i * .5) % 1; dx = Math.round(p < .5 ? -3.5 + 14 * p : 3.5 - 14 * (p - .5)); up = p < .5 ? 0 : p < .62 || p > .9 ? 1 : 2; }
    if (P.paddle) { dx = Math.round(2 * wave(f, 4, i * .27)); up = i ? 1 : 0; }
    if (!i && !far && P.tap) up += P.tap;
    if (low > 2.4) rect(l, x - 2, 45, 7, 3, 1); else { line(l, x, 38 + sh + Math.min(bob, 1), x + dx * .6, Math.max(38 + sh, 42 - up), 1, 4); rect(l, x - 2 + dx, 45 - up, 7, 3, 1); }
    stamp(a, paint(l, far ? .3 : 0)); if (low <= 2.4) { put(a, x + 1 + dx, 47 - up, EDGE); if (SUIT?.leg) SUIT.leg(a, x, x + dx, 38 + sh, 45 - up); }
  };
  leg(45, 0, true); if (!P.paw) leg(34, 1, true); else stamp(a, paintArm(armS(P, sh), fill));
  if (SUIT?.back && !P.onBack) SUIT.back(a, 40, 28 + dn, f, false);
  const pre = a.slice();
  const b = layer(); ell(b, 38, 35 + dn, 10.4 + fat * .7, 6.8 + fat - low * .2, 1); poly(b, [[hx + 2, hy], [35, 27.5 + dn], [41, 30 + dn], [39, 40 + dn], [29, 39 + dn]], 1);
  for (const [x, y] of [[39, 27], [43, 28], [46, 31]]) rect(b, x, y + dn - Math.round(fat), 2, 3, 1);
  const tl = layer(), pts = tail(tl, P, 44, 35 + dn, 56, 30 + dn + (P.ty || 0)); P.tip = pts.at(-1); tl.forEach((v, i) => { if (v) b[i] = 1; }); part('body', 0, dn, tl); stamp(a, paint(b), { thin: tl }); SUIT?.over?.(a, 0, dn, pts, false, f); if (o.lights) lights(a, pts, f);
  for (const [x, y] of [[38, 31], [42, 31], [45, 35], [39, 35]]) if (!SUIT?.smooth) rect(a, x, y + dn, 2, 2, mix(fill(x, y), '#2a1f66', .26));
  if (bare()) for (let x = 32; x < 44; x++) { put(a, x, 39 + dn, mix(fill(x, 39), '#fff3c4', .85)); if (x > 32 && x < 43) put(a, x, 40 + dn, mix(fill(x, 40), '#fff3c4', .85)); }
  leg(30, 0, false); leg(41, 1, false); const over = () => { P.over = a.map((c, i) => c !== pre[i]); }, neck = NECKS[o.neck];
  if (neck) neckOn(a, neck[P.turn ? 'f' : 's'], hx + (P.turn ? 1 + 4 * P.turn : 0), hy + (P.turn ? 1 : 0), P, f);
  if (P.turn) { frontHead(a, P, f, o, Math.round(hx + 1 + 4 * P.turn), Math.round(hy + 1), fill, paint, 6 + 2 * P.turn); over(); return; }
  part('head', hx, hy); const flatTop = ((P.helmet || P.cap || P.phones) && P.worn) || (o.hat && !P.xmas && !P.antlers && !P.onBack) || (P.xmas && P.worn), h = layer();
  poly(h, (flatTop ? [[-4, -4], [4, -7], [9, -5], [11, -1], [9.5, 3], [6, 5.6], [0, 5]] : [[-4, -3], [1, -7], [7, -12], [9, -11], [10, -6], [11, -1], [9.5, 3], [6, 5.6], [0, 5]]).map(([x, y]) => [hx + x, hy + y]), 1);
  ell(h, hx, hy, 8.6, 6.4, 1); stamp(a, paint(h)); SUIT?.face?.(a, h, hx, hy, 7.6);
  eye(a, hx, hy - 1, look(P.eye), P.lx, P.ly, SUIT?.skin ? GREEN : fill(hx, hy - 1));
  if (hushed(P.mouth)); else if (P.mouth === 'smile') rect(a, Math.round(hx - 7), Math.round(hy + 4), 9, 1, INK); else { if (P.mouth === 'yawn') { const j = layer(); ell(j, hx - 3, hy + 6.5, 5.6, 3.2, 1); stamp(a, paint(j)); rect(a, Math.round(hx - 7), Math.round(hy + 3), 8, 4, INK); rect(a, Math.round(hx - 5), Math.round(hy + 5), 5, 2, '#e8507a'); } else mouth(a, hx - 4, hy + 4, P.mouth); }
  if (P.blush !== false && !SUIT?.mask) { rect(a, Math.round(hx + 4), Math.round(hy + 3), 3, 1, PINK); if (P.blush === 2) rect(a, Math.round(hx + 5), Math.round(hy + 2), 2, 1, PINK); }
  specs(a, o, [[hx, hy - 1]], hx + 10);
  over();
  P.head = [hx, hy];
}
function mouth(a, x, y, m) {
  x = Math.round(x); y = Math.round(y); const p = (i, j, c = INK) => put(a, x + i, y + j, c);
  if (m === 'none') return;
  if (m === 'grit') { rect(a, x - 3, y - 1, 7, 3, INK); for (let i = -2; i < 3; i += 1) if (i % 2 === 0) rect(a, x + i, y, 1, 1, '#fff'); else rect(a, x + i, y, 1, 1, '#cfd3ea'); return; }
  if (m === 'flat') for (let i = -2; i < 3; i++) p(i, 0);
  else if (m === 'dot') { p(-1, 0); p(0, 0); }
  else if (m === 'sad') { p(-3, 1); for (let i = -2; i < 3; i++) p(i, 0); p(3, 1); }
  else if (m === 'open') { rect(a, x - 2, y - 1, 4, 3, INK); rect(a, x - 1, y, 2, 1, '#e8507a'); }
  else if (m === 'yawn') { rect(a, x - 3, y - 1, 6, 5, INK); rect(a, x - 2, y + 1, 4, 2, '#e8507a'); }
  else if (m === 'grin') { for (let i = -3; i < 5; i++) p(i, -1); for (let i = -2; i < 4; i++) p(i, 0, '#e8507a'); for (let i = -1; i < 3; i++) p(i, 1); }
  else if (m === 'blep') { for (let i = -3; i < 3; i++) p(i, 0); p(3, -1); p(-1, 1, '#ff6b8f'); p(0, 1, '#ff6b8f'); p(-1, 2, '#ff6b8f'); p(0, 2, '#ff6b8f'); }
  else { for (let i = -3; i < 3; i++) p(i, 0); p(3, -1); }
}
function front(a, P, f, o) { // facing you: both turret eyes, each going its own way
  const fill = P.fill || SKIN, paint = l => { l.forEach((v, i) => { if (v === 1) l[i] = fill(i % W, Math.floor(i / W)); }); return l; };
  const br = P.br || 0, hy = 31 + (P.hy || 0) + br, hx = 32 + (P.hx || 0);
  if (!P.headOnly) {
    if (!P.notail) { const t = layer(), pts = tail(t, P, 36, 42, 46.5, 37, 6, 4.4, 2.4); part('body', 0, 0, t); stamp(a, paint(t), { thin: t }); SUIT?.over?.(a, 0, 0, pts, 'tail', f); if (o.lights) lights(a, pts, f); }
    if (SUIT?.back) SUIT.back(a, 32, 38, f, true);
    P.pre = a.slice(); if (P.pawR && P.back) armF(a, 1, P.pawR, paint);
    const b = layer(); part('belly'); ell(b, 32, 41, 8, 6, 1); stamp(a, paint(b)); SUIT?.over?.(a, 0, 0, null, 'belly'); const y = layer(); if (bare()) { ell(y, 32, 42.5, 4.4, 4.2, mix(fill(32, 43), '#fff3c4', .75)); stamp(a, y, { ink: false, shade: false }); }
    part('leg'); const l = layer(); rect(l, 24, 46, 6, 2, 1); rect(l, 35, 46, 6, 2, 1); stamp(a, paint(l)); if (NECKS[o.neck]) neckOn(a, NECKS[o.neck].f, hx, hy, P, f);
  }
  frontHead(a, P, f, o, hx, hy, fill, paint); if (P.pre) P.over = a.map((c, i) => c !== P.pre[i] && !(P.armPix?.[i])); P.pre = undefined;
}
const armF = (a, s, [x, y], paint) => { const l = layer(); line(l, 32 + s * 6 - 1, 40, x + 1, y + 1, 1, 3); rect(l, Math.round(x), Math.round(y), 4, 4, 1); stamp(a, paint(l)); return l; };
const restF = s => [32 + s * 9 - 2, 44], raised = (s, r) => lerp(restF(s), [32 + s * (13 + 2 * r) - 2, 37 - r * 3], Math.min(1, Math.max(0, r) / .6));
function frontHead(a, P, f, o, hx, hy, fill, paint, gap = 9) {
  part('head', hx, hy);
  const h = layer(); if (!o.hat) poly(h, [[hx - 7, hy - 4], [hx - 4, hy - 10], [hx - 1, hy - 14], [hx + 2, hy - 14], [hx + 5, hy - 10], [hx + 8, hy - 4]], 1); ell(h, hx, hy, gap + 2, 7.4, 1); stamp(a, paint(h)); SUIT?.face?.(a, h, hx, hy - 2, gap + 6);
  if (!o.hat) line(a, hx, hy - 11, hx, hy - 7, mix(fill(hx, hy - 9), '#ffffff', .4));
  for (const s of [-1, 1]) { const e = look(P.eyes ? P.eyes[(s + 1) / 2] : P.eye); eye(a, hx + s * gap, hy - 3, e === 'mask' && s > 0 ? 'maskR' : e, P.l2 && s > 0 ? P.l2[0] : P.lx, P.l2 && s > 0 ? P.l2[1] : P.ly, SUIT?.skin ? GREEN : fill(hx + s * 9, hy - 3), 4.4); }
  if (!SUIT?.mask) { put(a, hx - 2, hy, mix(fill(hx, hy), INK, .5)); put(a, hx + 2, hy, mix(fill(hx, hy), INK, .5)); }
  if (hushed(P.mouth)); else if (P.mouth === 'smile' || P.mouth === 'grin') rect(a, hx - 2, hy + 4, 5, 1, INK); else mouth(a, hx, hy + 4, P.mouth);
  if (!SUIT?.mask) for (const s of [-1, 1]) rect(a, hx + s * 6 - (s < 0 ? 1 : 0), Math.round(hy + 3), 2, 1, PINK);
  specs(a, o, [[hx - gap, hy - 3], [hx + gap, hy - 3]]); part('arm');
  for (const s of [-1, 1]) {
    const r = s < 0 ? P.armL : P.armR, own = s < 0 ? P.pawL : P.pawR;
    if (P.paws) { const l = layer(); rect(l, hx + (s < 0 ? -9 : 6), P.paws, 4, 4, 1); stamp(a, paint(l)); continue; }
    if (own) { if (!P.late && !(s > 0 && P.back)) armF(a, s, own, paint); continue; }
    if (r !== undefined && r > .04) { armF(a, s, raised(s, r), paint); continue; }
    if (P.headOnly) continue;
    part('sleeve'); const l = layer(), x = 32 + s * 9; line(l, 32 + s * 6, 39, x, 43, 1, 3); rect(l, x - 2, 44, 5, 4, 1); stamp(a, paint(l)); put(a, x, 47, EDGE);
  }
  P.head = [hx, hy];
}

/* ---- things he uses ---- */
/* a thing that comes up from behind the edge he stands on: n rows of it are still below */
const fromBelow = (d, n, fn) => { const l = layer(), o = Math.round(n) * W; fn(l); for (let i = 0; i < 49 * W; i++) if (l[i] && i + o < 49 * W) d[i + o] = l[i]; };
const sheet = (d, x, y, w = 7, h = 8, n = 3) => { flat(d, x, y, w, h, PAPER); for (let i = 0; i < n; i++) rect(d, Math.round(x) + 1, Math.round(y) + 1 + i * 2, w - 2 - (i === n - 1 ? 2 : 0), 1, '#8b86a8'); };
const fly = (d, x, y, f) => { rect(d, x, y, 2, 2, '#8f86d8'); put(d, x - 1, Math.round(y) - 1 + f % 2, '#e6f4ff'); put(d, x + 2, Math.round(y) - 1 + f % 2, '#e6f4ff'); };
const tongue = (d, x, y, n) => { x = Math.round(x); y = Math.round(y); rect(d, x - n, y, n, 1, '#ff6b8f'); rect(d, x - n - 1, y - 1, 3, 3, '#ff6b8f'); put(d, x - n - 1, y - 1, '#ffc2d2'); };
const pop = (f, a, b, n = 3) => Math.min(1, (f - a) / n, (b - f) / n); // 0 to 1 at the start, back to 0 at the end
const bang = (d, x, y, k) => art(d, x, y + Math.round(6 * (1 - k) * .5), ['##', '##', '##', '##', '..', '##'].slice(0, Math.max(0, Math.round(6 * k))), { '#': GOLD });
const mark = (d, x, y, ch, c = GOLD) => art(d, x, y, ch === '!' ? ['##', '##', '##', '##', '..', '##'] : glyph(['.###.', '#...#', '...#.', '..#..', '.....', '..#..']), { '#': c });
const wildcard = (d, x, y, c) => { x = Math.round(x); y = Math.round(y); flat(d, x, y, 7, 9, PAPER); star(d, x + 3, y + 4, 2, c); };
/* a coffee cup standing on (x, y), tipped by a: worked out per pixel, so it turns without stretching */
const cup = (d, x, y, a) => { const l = layer(), t = layer(), c = Math.cos(a), s = Math.sin(a), hole = []; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const p = i + .5 - x, q = j + .5 - y, u = p * c + q * s, v = p * s - q * c, h = Math.hypot(u + 4.3, v - 5); if (v > 0 && v < 10 && Math.abs(u) < (v < 1 ? 2.6 : 3.6)) put(l, i, j, v > 9 ? (Math.abs(u) < 2.6 ? '#6b3f26' : '#ffe9dc') : v > 8 ? '#ffe9dc' : '#ff8a5c'); else if (u <= -3.6 && h < 3.5) { if (h > 2.1) put(l, i, j, '#ff8a5c'); else hole.push([i, j]); } } stamp(t, l); for (const [i, j] of hole) t[j * W + i] = null; t.forEach((v, i) => { if (v) d[i] = v; }); };
/* the coin is the same with every mascot */
const COIN = ['..kkkkk..', '.khhhyyk.', 'khyyyyydk', 'khydydydk', 'khyyyyydk', 'kyydddydk', 'kyyyyyydk', '.kyyyddk.', '..kkkkk..'], COINS = { k: '#6d3f17', h: '#fff1a8', y: '#ffd34d', d: '#d99526' };
const ITEMS = {
  fish: (d, x, y, f) => { const w = f % 6 < 3 ? 0 : 1, l = layer(); ell(l, x - 2, y - 4, 4.6, 3, '#22d3ee'); poly(l, [[x + 6, y - 7 + w], [x + 1, y - 4], [x + 6, y + w]], '#22d3ee'); stamp(d, l); put(d, x - 5, y - 5, INK); },
  chilli: (d, x, y) => { const l = layer(); poly(l, [[x - 5, y], [x - 1, y - 5], [x + 3, y - 6], [x + 5, y - 3], [x, y]], '#f0503c'); stamp(d, l); rect(d, x + 3, y - 8, 2, 3, '#3f9a3a'); },
  balloon: (d, x, y) => { const l = layer(); ell(l, x, y - 11, 5, 6, '#f472b6'); stamp(d, l); rect(d, x - 2, y - 14, 2, 2, '#fff'); line(d, x, y - 4, x, y, '#e6e2ff'); },
  globe: (d, x, y, f) => { flat(d, x - 4, y - 2, 9, 3, '#c98a3a'); const l = layer(); ell(l, x, y - 7, 5, 5, '#9fdcf0'); stamp(d, l); poly(d, [[x - 2, y - 4], [x + .5, y - 9], [x + 3, y - 4]], '#2f9e6e'); for (const i of [0, 1, 2]) put(d, x - 3 + i * 3, y - 10 + (f / 3 + i * 2) % 6, '#fff'); },
  paint: (d, x, y) => { flat(d, x - 4, y - 6, 8, 7, '#cfd3ea'); rect(d, x - 4, y - 6, 8, 2, '#a78bfa'); rect(d, x - 2, y - 4, 2, 3, '#a78bfa'); },
  radio: (d, x, y, f) => { block(d, x - 6, y - 7, 12, 8, '#7c5cff'); rect(d, x - 5, y - 5, 4, 4, '#2b2250'); rect(d, x + 1, y - 5, 4, 1, GOLD); put(d, x + 1, y - 2, '#fff'); put(d, x + 3, y - 2, '#fff'); line(d, x + 3, y - 8, x + 5, y - 12, '#cfd3ea'); },
  apple: (d, x, y) => { const l = layer(); ell(l, x - 1.6, y - 3.5, 3, 3.6, '#f5514a'); ell(l, x + 1.6, y - 3.5, 3, 3.6, '#f5514a'); stamp(d, l); rect(d, x, y - 9, 1, 3, '#7a4a2a'); rect(d, x + 1, y - 9, 3, 1, '#7ed957'); put(d, x - 3, y - 5, '#ffd0c8'); },
  cookie: (d, x, y) => { const l = layer(); ell(l, x, y - 4, 4.7, 4.7, '#dba45c'); stamp(d, l); for (const [i, j] of [[-2, -6], [1, -7], [2, -4], [-3, -3], [0, -2]]) rect(d, x + i, y + j, i ? 2 : 1, 1, '#5a3420'); },
  berry: (d, x, y) => { const l = layer(); poly(l, [[x - 4, y - 7], [x + 5, y - 7], [x + 5, y - 4], [x + 1, y + 1], [x - 1, y + 1], [x - 4, y - 4]], '#ff4f6d'); stamp(d, l); rect(d, x - 3, y - 8, 7, 1, '#3f9a3a'); rect(d, x - 1, y - 9, 3, 1, '#7ed957'); for (const [i, j] of [[-2, -5], [1, -5], [3, -4], [0, -2]]) put(d, x + i, y + j, '#ffe39a'); },
  dice: (d, x, y) => { block(d, x - 4, y - 7, 8, 8, PAPER); for (const [i, j] of [[-3, -6], [1, -6], [-1, -4], [-3, -2], [1, -2]]) rect(d, x + i, y + j, 2, 2, VIO); }, // what he can bring back from a walk
  card: (d, x, y) => wildcard(d, x - 3, y - 8, VIO), leaf: (d, x, y) => { const l = layer(); ell(l, x, y - 3, 4, 2.6, '#7ed957'); stamp(d, l); line(d, x - 3, y - 3, x + 3, y - 3, '#3f9a3a'); },
  mug: (d, x, y, f) => { cup(d, x, y + 1, 0); const s = Math.floor(f / 6) % 2; for (const [i, k] of [[-1, 0], [2, 1]]) { put(d, x + i + (s ^ k), y - 11, '#e6e2ff'); put(d, x + i + (s ^ k ? 0 : 1), y - 12, '#b9b2e6'); } },
  gift: (d, x, y) => { block(d, x - 4, y - 7, 8, 8, '#e8374a'); rect(d, x - 1, y - 7, 2, 8, GOLD); rect(d, x - 4, y - 5, 8, 1, GOLD); put(d, x - 2, y - 9, GOLD); put(d, x + 1, y - 9, GOLD); put(d, x - 1, y - 8, GOLD); put(d, x, y - 8, GOLD); },
  star: (d, x, y) => { const l = layer(); star(l, x, y - 4, 4, GOLD); stamp(d, l, { shade: false }); }, shroom: (d, x, y) => { flat(d, x - 1, y - 3, 3, 4, PAPER); const l = layer(); ell(l, x, y - 5, 5, 3.4, '#f05a6e'); stamp(d, l); put(d, x - 2, y - 6, '#fff'); rect(d, x + 1, y - 7, 2, 1, '#fff'); put(d, x, y - 4, '#fff'); },
  coin: (d, x, y) => { const l = layer(); art(l, Math.round(x) - 4, Math.round(y) - 8, COIN, COINS); l.forEach((c, i) => { if (c) d[i] = c; }); },
};
/* a thing always stands on whole pixels, or it would change its outline on the way */
for (const k in ITEMS) { const fn = ITEMS[k]; ITEMS[k] = (d, x, y, ...a) => fn(d, Math.round(x), Math.round(y), ...a); }
const lips = {}; // how far each thing sticks out to the right of where it stands, and how high its middle is
/* a thing between his lips: its near edge is in his mouth. A balloon hangs on its string, and what has a stick lies across, held at its end */
const STICKS = ['umbrella', 'pinwheel', 'marsh'];
const inMouth = (d, id, P, f) => {
  const [r, m] = lips[id] ??= (() => { const l = layer(); ITEMS[id](l, 34, 40, 0); let x = 0, a = H, b = 0; l.forEach((c, i) => { if (c) { x = Math.max(x, i % W); a = Math.min(a, Math.floor(i / W)); b = Math.max(b, Math.floor(i / W)); } }); return [x - 34, 40 - Math.round((a + b) / 2)]; })();
  const x = P.head[0] - 7, y = P.head[1] + 4, last = id.split(' ').pop(); if (last === 'balloon') { ITEMS[id](d, x - 1, y, f); return [x - 1, y]; }
  if (STICKS.includes(last)) { const l = layer(), n = 40; ITEMS[id](l, 34, n, 0); l.forEach((c, i) => { if (c) put(d, x + 1 - (n - Math.floor(i / W)), y + 34 - i % W, c); }); return [x - 9, y + 5]; }
  const at = [x + (last === 'weight' ? 5 : 1) - r, y + m + (last === 'leaf' ? 0 : 1)]; ITEMS[id](d, ...at, f); return at;
};
const wet = (d, q) => { const l = layer(); stamp(l, q); l.forEach((c, i) => { if (c && i < 46 * W) d[i] = c; }); };
const pond = (d, f) => { for (let x = 0; x < 14; x++) if (!get(d, x, 45)) put(d, x, 45 + ((x + Math.floor(f / 4)) % 4 < 2 ? 0 : 1), '#5ec8ff'); rect(d, 0, 46, 14, 2, '#3a7bd5'); };
const PEN = f => { const k = f / 48 * 40; return [Math.round(7 + (k % 10) * .85), 34 + Math.min(3, Math.floor(k / 10)) * 3]; };
const ease = t => t * t * (3 - 2 * t);
const HATBOX = (d, f, P, o, dx = 0) => { const l = layer(); rect(l, 4 + dx, 37, 11, 10, '#3b3470'); stamp(d, l); const b = layer(); rect(b, 1 + dx, 36, 17, 2, '#4a4386'); stamp(d, b, { shade: false }); rect(d, 4 + dx, 39, 11, 2, '#e8374a'); rect(d, 4 + dx, 36, 11, 1, INK); };
const WANDP = (d, f) => { const [x, y] = WAND(f), l = layer(); line(l, x + 2, y + 1, x - 5, y - 6, INK, 2); stamp(d, l, { shade: false }); rect(d, x - 6, y - 7, 2, 2, '#fff'); if (f > 8 && f < 40) for (let i = 0; i < 4; i++) { const k = (f + i * 4) % 16; if (k < 12) star(d, x - 7 - k * .4 + Math.sin(i * 2 + k) * 3, y - 4 + k, k < 6 ? 1 : 0, kind(i)); } };
const HIT = k => k < 5 ? ease(k / 4) : k < 7 ? 1 : k < 9 ? 0 : 0;
const BRUSH = f => [16 + Math.round(1.5 * wave(f, 5)), 33 + Math.round(4 * wave(f, 3))];
const WAND = f => [15 + Math.round(2 * wave(f, 4)), 27 + Math.round(2 * wave(f, 4, .25))];
const REST = [31, 44]; // the far front paw, standing
const lerp = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
/* a hammer: grip, angle, length. The head sits square and centred on the end of the handle */
function hammer(d, x, y, a, len) { const l = layer(), c = Math.cos(a), s = Math.sin(a); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const p = i - x, r = j - y, u = p * c + r * s, v = -p * s + r * c; if (u > len - 2.6 && u < len + 2.6 && Math.abs(v) < 5.1) put(l, i, j, Math.abs(v) > 3.6 ? '#eef0ff' : '#b4b9d8'); else if (u > -3.5 && u <= len - 2.6 && Math.abs(v) < 1.1) put(l, i, j, '#c98a3a'); } stamp(d, l); }
const HAM = f => { const r = HIT(f % 12); return { x: 19 - 4 * r, y: 35 - 3 * r, a: Math.PI + r * 1.2 }; };
/* one block after another comes out from behind him, then he pushes the stack along */
const BLK = f => { const i = Math.floor(f / 12), p = f % 12; if (f >= 36) { const k = ramp(f, 38, 46) ** 1.6; return { n: 3, push: -30 * k, paw: f < 38 ? lerp(REST, [12, 38], ramp(f, 35, 38)) : lerp([12, 38], REST, k) }; } const e = ease(ramp(p, 3, 10)), at = [2 + 26 * (1 - e), 41 - i * 7 * ease(ramp(p, 3, 8))]; return { n: i, at, paw: p < 3 ? lerp(REST, [38, 42], p / 3) : p < 11 ? [at[0] + 8, at[1] + 1] : lerp([10, at[1] + 1], REST, .6) }; };
const STACK = (d, f, P, o) => { const b = BLK(f), away = 34 * ramp(1 - (o.t ?? 1), 0, .7) ** 1.6, l = layer(), one = (x, y, i) => { block(l, x, y, 10, 6, KINDS[[4, 1, 3][i]]); rect(l, Math.round(x) + 2, Math.round(y) + 2, 6, 1, '#ffffff'); }; for (let i = 0; i < b.n; i++) one(2 - (b.push || 0) + away, 41 - i * 7, i); if (b.at && f % 12 > 2) one(b.at[0] + away, b.at[1], b.n); behind(l, P).forEach((c, i) => { if (c) d[i] = c; }); };
const behind = (l, P, edge = 27) => { l.forEach((c, i) => { if (c && (i % W >= edge || P.over?.[i])) l[i] = null; }); return l; };
const rot = (l, cx, cy, a) => { const o = layer(), c = Math.cos(a), s = Math.sin(a); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const p = x - cx, r = y - cy, v = get(l, Math.round(cx + p * c + r * s), Math.round(cy - p * s + r * c)); if (v) o[y * W + x] = v; } return o; };
/* eating: three bites, each one is lifted, bitten and chewed, then he swallows */
const BITE = f => { const n = Math.floor(f / 13), c = f % 13; if (f > 38) return { n: 3, c: 0, up: 0, done: f - 38 }; return { n: n + (c > 4 ? 1 : 0), c, up: c < 5 ? ease(c / 4) : 1 - ease(ramp(c, 5, 9)), bite: c > 1 && c < 5, chew: c > 5 || (c < 2 && n > 0) }; };
const eatAt = f => { const b = BITE(f); return [13 + 2 * b.up, 42 - 3 * b.up]; };
const CRUMB = { leaf: '#7ed957', chilli: '#f0503c', shroom: '#f05a6e', apple: '#f5514a', cookie: '#c98a3a', berry: '#ff5a7a' };
const CUPAT = u => lerp([10, 42], [9.2, 36.4], u); // where the cup stands: in front of him, or up at his mouth
const SIP = f => { const c = f % 16; return c < 4 ? ease(c / 4) : c < 9 ? 1 : 1 - ease(ramp(c, 9, 13)); };
const eatPose = f => { const b = BITE(f), [x, y] = eatAt(f), e = b.done || 0; return { hx: b.done ? 0 : -Math.round(b.up), hy: e ? (e < 4 ? -2 : e < 6 ? 1 : 0) : b.chew && f % 4 < 2 ? 1 : 0, lx: -1.2, ly: b.up > .3 ? .6 : .8, paw: e > 1 ? undefined : b.n > 2 ? lerp([x - 2, y - 1], REST, ease(ramp(f, 31, 38))) : [x - 2, y - 1], mouth: b.bite ? 'yawn' : e ? (e < 4 ? 'dot' : 'blep') : b.chew ? (f % 4 < 2 ? 'dot' : 'flat') : 'smile', eye: e > 3 || (b.chew && b.c > 6) ? 'happy' : 'open', blush: b.chew ? 2 : 1, fat: e > 3 ? 1 : 0 }; };
const food = (d, x, y, item, n, f = 0) => { if (n > 2) return; const l = layer(); ITEMS[item](l, Math.round(x), Math.round(y), f); let x1 = 0; l.forEach((c, i) => { if (c) x1 = Math.max(x1, i % W); }); for (let i = 0; i < n; i++) for (const j of [-1.5, -6]) for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) if (u > x1 - 3.4 * i || Math.hypot(u - (x1 + .5 - 3.6 * i), v - (y + j)) < 3.4) l[v * W + u] = null; l.forEach((c, i) => { if (c) d[i] = c; }); };
/* he has just picked it up: from there it goes to where he eats or drinks it in one move */
const fresh = o => (o.item && o.src?.item === o.item && /^(take|hold)$/.test(o.src.id) && o.from && o.mix < 1 ? 1 - o.mix : 0);
const eatProp = item => (d, f, P, o) => { const it = o.item && CRUMB[o.item] ? o.item : item, b = BITE(f), h = fresh(o), [x, y] = lerp(eatAt(f), [12, 36], h); food(d, x, y, it, b.n, f); if (b.c > 4 && b.c < 12) for (let i = 0; i < 4; i++) { const k = b.c - 4; put(d, 17 - i * 1.6 - k * .3 * i, Math.min(47, 38 + k * (1 + i * .35)), CRUMB[it]); } };
const hop = f => arc((f % 12) / 12);
const squash = p => p < .12 || p > .9 ? .92 : 1;

/* ---- the animations: pose(f) moves the body, prop(d, f, P) draws what is around it ----
   group: the state it belongs to. once: plays one time, then he goes back to waiting. */
/* how far he is down behind the edge he holds on to */
const SUNK = f => 33 - 20 * ease(ramp(f, 80, 94)) + 20 * ease(ramp(f, 210, 226));
/* where an eye looks: it stays there until it turns to the next */
const glance = (f, l) => { let v = l[0][1]; for (const [t, x] of l) v += (x - v) * ease(ramp(f, t, t + 5)); return v; };
/* only the end of his tail, up over the edge like a periscope. It turns left and right */
const SCOPE = (d, k, turn) => { const l = layer(), y = 27 + 26 * (1 - k); for (let i = 0; i <= 30; i++) disc(l, 53 - 2 * Math.sin(i / 30 * Math.PI), y + 28 - i * 28 / 30, 4.6 - i / 30); for (let i = 0; i <= 90; i++) { const g = i / 90 * TAU * 1.05, r = 5 - i / 90 * 3.4; disc(l, 53 + (turn < 0 ? 1 : -1) * (Math.max(.35, Math.abs(turn)) * (r * Math.cos(g) - 5)), y - r * Math.sin(g), 3.6 - i / 90 * 1.2); } l.forEach((v, i) => { if (v) l[i] = i < FLOOR * W ? SKIN(i % W, Math.floor(i / W)) : null; }); const q = layer(); stamp(q, l); q.forEach((c, i) => { if (c && i < FLOOR * W) d[i] = c; }); };
/* everything that much lower, cut off at the edge */
const peeping = (d, P, a, f, o) => { const l = layer(), k = Math.round(P.sunk) * W; a.edge?.(l, f, P, o); for (let i = 0; i + k < FLOOR * W; i++) if (d[i]) l[i + k] = d[i]; l.forEach((c, i) => { d[i] = c; }); };
const A = {
  // waiting
  'idle-calm': { group: 'idle', name: 'Calm', pose: f => ({ lx: f < 16 ? -1 : f < 26 ? 1 : -1, ly: f > 15 && f < 26 ? -1 : 0, curl: .15 * wave(f), track: true }) },
  'idle-sway': { group: 'idle', name: 'Swaying', pose: f => ({ hx: Math.round(1.4 * wave(f)), ty: Math.round(wave(f, 1, .25)), curl: .5 * wave(f, 1, .3), eye: f > 38 && f < 45 ? 'half' : undefined, lx: Math.round(-1.3 * wave(f)), track: true }) },
  stare: { group: 'idle', name: 'Stares at you', pose: f => ({ front: true, eye: f % 48 > 43 ? 'shut' : 'open', lx: 0, ly: 0, l2: [0, 0], curl: .15 * wave(f) }) },
  'idle-front': { group: 'idle', name: 'Facing you', pose: f => ({ front: true, lx: f < 14 ? 1 : f < 28 ? -1 : 0, ly: f < 14 ? 0 : -1, l2: f < 20 ? [-1, 0] : f < 34 ? [1, 1] : [0, -1], curl: .2 * wave(f), track: true }) },
  // small moments while waiting
  look: { group: 'moment', name: 'Looks around', once: 1, pose: f => ({ hy: -Math.round(2 * ramp(f, 4, 9) * (1 - ramp(f, 38, 43))), lx: 1.6 * Math.cos(TAU * f / 24), ly: 1.6 * Math.sin(TAU * f / 24), eye: 'open' }) },
  snack: { group: 'moment', name: 'Catches a fly', once: 1, pose: f => ({ lx: f < 24 ? -1.4 : -1, ly: f < 24 ? -1 + .8 * wave(f, 2) : 0, eye: f > 28 && f < 44 ? 'happy' : 'open', mouth: f > 19 && f < 27 ? 'open' : f > 27 && f < 40 && f % 6 < 3 ? 'dot' : 'smile' }), prop: (d, f, P) => { const at = f => { const t = Math.min(f, 23) / 23; return [-6 + 13 * Math.sin(t * 1.5) + 2 * Math.sin(t * 9), 6 + 14 * t + 4 * Math.sin(t * 11)]; }, m = [P.head[0] - 7, P.head[1] + 4], hit = at(23), k = f < 20 ? 0 : f < 24 ? (f - 19) / 4 : Math.max(0, 1 - (f - 23) / 4), e = [m[0] + (hit[0] - m[0]) * k, m[1] + (hit[1] - m[1]) * k]; if (k > 0) { line(d, m[0], m[1], e[0], e[1], '#ff6b8f', 1); rect(d, Math.round(e[0]) - 1, Math.round(e[1]) - 1, 3, 3, '#ff6b8f'); } if (f < 24) fly(d, ...at(f).map(Math.round), f); else if (k > 0) fly(d, Math.round(e[0]), Math.round(e[1]), f); if (f > 31) heart(d, 10, 22 - (f - 32) / 4, f - 31, 48 - f); } },
  yawn: { group: 'moment', name: 'Yawns', once: 1, pose: f => ({ hy: -Math.round(3 * arc(ramp(f, 6, 38))), eye: f > 9 && f < 36 ? 'shut' : 'half', mouth: f > 11 && f < 33 ? 'yawn' : 'smile', uncurl: .5 * arc(ramp(f, 8, 38)) }) },
  sneeze: { group: 'moment', name: 'Sneezes a new colour', once: 1, pose: f => ({ hy: f < 16 ? -Math.round(f / 5) : f < 20 ? 3 : 0, eye: f > 6 && f < 24 ? 'shut' : 'open', mouth: f > 8 && f < 16 ? 'yawn' : f < 22 && f >= 16 ? 'open' : 'smile', dx: f >= 16 && f < 22 ? 2 : 0, fill: x => f < 17 ? GREEN : f < 34 ? '#f472b6' : x < (f - 34) * 6 ? GREEN : '#f472b6' }), prop: (d, f, P) => { if (f >= 16 && f < 28) for (let i = 0; i < 9; i++) { const t = (f - 15) / 12; put(d, P.head[0] - 9 - t * (5 + i * 1.6), P.head[1] + 3 + ((i * 5) % 9 - 4) * t * 1.8, kind(i)); } } },
  tailchase: { group: 'moment', name: 'Tail thump', once: 1, pose: f => ({ ty: -Math.round(3 * arc((f % 12) / 12)), lx: 1.5, hx: 1, eye: 'open', curl: -.3 * arc((f % 12) / 12) }), prop: (d, f) => { const k = f % 12; if (k < 4) { rect(d, 57 + k, 46 - k, 2, 1, '#9a94c4'); rect(d, 44 - k, 47 - k, 2, 1, '#9a94c4'); } } },
  // thinking
  'think-slots': { group: 'think', name: 'Slot bubble', pop: 9, pose: f => ({ lx: -1, ly: -1.4, mouth: 'flat', curl: .3 * wave(f, 2), fill: bands(f) }), prop: (d, f, P, o) => { const t = o.t ?? 1; if (t > .08) flat(d, 17, 17, 2, 2, PAPER); balloon(d, ramp(t, .15, 1), 2, 3, 21, 10, PAPER, l => { for (let i = 0; i < 3; i++) { const stop = f > 24 + i * 6, y = 6 + (stop ? 0 : f % 2); rect(l, 5 + i * 6, y, 4, 4, kind(stop ? i * 2 + 1 : f / 2 + i * 2)); put(l, 5 + i * 6, y, '#fff'); } }); } },
  'think-colours': { group: 'think', name: 'Colour ripple', pose: f => ({ eye: 'open', lx: 1.6 * Math.cos(TAU * f / 24), ly: 1.6 * Math.sin(TAU * f / 24), mouth: 'flat', fill: (x, y) => kind((Math.hypot(x - 26, y - 28) - f * 50 / 48 + 500) / 10) }), prop: (d, f) => { for (let i = 0; i < 3; i++) { const y = 12 - Math.round(3 * Math.max(0, Math.sin(TAU * (f / 16 - i * .16)))); flat(d, 10 + i * 6, y, 3, 3, PAPER); } } },
  'think-eyes': { group: 'think', name: 'Eyes going round', pop: 1, pose: f => ({ front: true, eye: 'open', lx: 1.7 * Math.cos(TAU * f / 24), ly: 1.7 * Math.sin(TAU * f / 24), l2: [-1.7 * Math.cos(TAU * f / 24), 1.7 * Math.sin(TAU * f / 24)], hx: Math.round(wave(f)), mouth: 'flat', armL: f % 12 < 6 ? 0 : .3 }), prop: (d, f) => mark(d, 47, 8 - Math.round(1.5 * wave(f, 2)), '?', kind(f / 9.6)) },
  // working
  'work-catch': { group: 'work', name: 'Catching picks', pose: f => { const n = Math.floor(f / 12), p = 14 + (f % 12 - 6) * 12, o = [1, 3, 4, 2]; return { lx: -1.2, ly: f % 12 < 4 ? 1 : 0, tap: f % 6 < 3 ? 1 : 0, mouth: f % 12 > 3 && f % 12 < 9 ? 'open' : 'smile', fill: x => KINDS[o[(n + (x < p ? 0 : 3)) % 4]] }; }, prop: (d, f, P) => { const k = f % 12, c = KINDS[[1, 3, 4, 2][Math.floor(f / 12)]], m = [P.head[0] - 7, P.head[1] + 4], up = [49, 42, 36, 32, 30, 30, 31][k]; const r = k < 5 ? 0 : k < 7 ? (k - 4) / 2 : Math.max(0, 1 - (k - 6) / 3), e = [m[0] + (6 - m[0]) * r, m[1] + (32 - m[1]) * r]; if (r > 0) { line(d, m[0], m[1], e[0], e[1], '#ff6b8f'); rect(d, Math.round(e[0]) - 1, Math.round(e[1]) - 1, 3, 3, '#ff6b8f'); } if (k < 7) block(d, 3, up, 5, 5, c); else if (r > 0) block(d, e[0] - 3, e[1] - 2, 5, 5, c); } },
  'work-laptop': { group: 'work', name: 'At a laptop', stash: 1, loose: 1, setup: 12, grip: [() => [18, 41]], setupPaw: k => { const a = Math.PI / 2 * ease(k) * .95; return [6 + 13 * Math.cos(a), 41 - 13 * Math.sin(a)]; }, pose: f => ({ hx: 1, lx: -1, ly: 1, hy: f % 24 < 12 ? 0 : 1, paw: [13 + (f % 8 < 4 ? 0 : 4), f % 4 < 2 ? 43 : 41], curl: .2 * wave(f, 2) }), prop: (d, f, P, o) => { const k = ease(o.open ?? 1), a = Math.PI / 2 * k * 1.04, l = layer(); line(l, 7, 43, 7 + 13 * Math.cos(a), 43 - 13 * Math.sin(a), '#4a4080', 2); stamp(d, l, { shade: false }); flat(d, 7, 45, 16, 3, '#6a5fb0'); if (k < 1) return; rect(d, 9, 31, 1, 12, '#8fe3ff'); for (let i = 0; i < 4; i++) if ((f + i * 3) % 12 < 9) rect(d, 11 + i * 3, 46, 2, 1, i === Math.floor(f / 2) % 4 ? '#fff' : '#b9b2e6'); }, after: (d, f, P, o) => { if ((o.t ?? 1) < 1) return; for (const q of [0, 16, 32]) { const k = (f + q) % 48; if (k < 30) { const s = q === 16 ? ['.#', '#.', '#.', '.#'] : q ? ['###', '...', '##.'] : ['#.', '.#', '.#', '#.']; art(d, 5 + q / 5, 27 - Math.round(k / 1.7), s, { '#': kind(q / 16 + 1) }); } } } },
  'work-pencil': { group: 'work', name: 'Writing it down', stash: 1, pose: f => { const [x, y] = PEN(f); return { glasses: true, hx: 3, lx: -1 + (x - 7) / 14, ly: 1.4, paw: [x + 2, Math.min(43, y - 3)], mouth: 'blep' }; }, parts: [(d, f) => { flat(d, 5, 31, 14, 17, PAPER); const k = f / 48 * 40; for (let i = 0; i < 4; i++) rect(d, 7, 34 + i * 3, Math.round(Math.max(0, Math.min(9, (k - i * 10) * .9))), 1, [IND, '#8b86a8', '#f472b6', '#8b86a8'][i]); }, (d, f) => { const [x, y] = PEN(f), l = layer(); line(l, x + 1, y - 1, x + 5, y - 7, GOLD, 2); stamp(d, l, { shade: false }); rect(d, x, y - 1, 2, 2, INK); rect(d, x + 5, y - 8, 2, 2, '#ff8fb1'); }] },
  // searching
  'search-glass': { group: 'search', name: 'Magnifier', stash: 1, pose: f => ({ lx: -1 + .5 * wave(f), ly: 1.4, hy: 1, paw: [19 + Math.round(3 * wave(f)), 41 - Math.round(1.6 * arc(f % 24 / 24))], mouth: 'flat' }), prop: (d, f) => { const x = 10 + Math.round(3 * wave(f)), y = 35 - Math.round(1.6 * arc(f % 24 / 24)), l = layer(); ell(l, x, y, 5, 5, GOLD); line(l, x + 4, y + 4, x + 11, y + 8, '#c98a3a', 2); stamp(d, l, { shade: false }); ell(d, x, y, 3.5, 3.5, '#c9f1ff'); rect(d, x - 2, y - 1, 3, 1, '#7b9fc9'); rect(d, x - 1, y + 1, 3, 1, '#7b9fc9'); put(d, x - 1, y - 3, '#fff'); } },
  'search-book': { group: 'search', name: 'Flicking through a book', stash: 1, loose: 1, setup: 12, grip: [() => [17, 40]], setupPaw: k => k < .5 ? [8 + 9 * Math.cos(Math.PI * ease(k)), 40 - 4 * arc(k)] : [8 + 9 * ease((k - .5) * 2), 36 + 5 * ease((k - .5) * 2)], pose: f => { const k = f % 12; return { glasses: true, hx: 2, lx: -1 + (k < 6 ? 0 : 1), ly: 1.4, hy: 1, mouth: 'flat', paw: k < 7 ? [17 - 8 * ease(k / 6 > 1 ? 1 : k / 6), 41 - 5 * arc(k / 7)] : [9 + 8 * ease((k - 6) / 5), 41] }; }, prop: (d, f, P, o) => { // it comes out closed, he folds the cover over to the left
    const u = o.open ?? 1, text = x => { for (const y of [38, 40, 42]) rect(d, x, y, y === 42 ? 3 : 5, 1, '#8b86a8'); }, page = (x, p, c, y = 47) => { const l = layer(), t = 3 * (1 - Math.abs(p)); poly(l, [[11, 36], [11 + x * p, 36 - t], [11 + x * p, y - t], [11, y]], c); stamp(d, l, { shade: false }); };
    if (u < 1) { const q = Math.cos(Math.PI * ease(u)); flat(d, 11, 38, 10, 10, '#7c5cff'); flat(d, 11, 36, 9, 10, PAPER); text(13); page(10, Math.abs(q) < .12 ? .12 : q, '#7c5cff'); if (q < -.12) page(9, q, PAPER, 45); if (q < -.85) text(4); if (q > .7) star(d, 16, 41, 1, GOLD); return; }
    flat(d, 1, 38, 20, 10, '#7c5cff'); flat(d, 2, 36, 9, 10, PAPER); text(4); flat(d, 11, 36, 9, 10, PAPER); text(13);
    const k = f % 12; if (k > 0 && k < 7) page(9, Math.cos(Math.PI * ease(k / 6)) || .1, '#efe6d2'); } },
  // building packs
  'build-blocks': { group: 'build', name: 'Stacking blocks', stash: 1, live: 1, pose: f => { const b = BLK(f); return { helmet: true, lx: f < 36 && f % 12 < 3 ? 1.3 : -1.2, ly: f % 12 < 3 ? .8 : .8 - b.n * .5, paw: b.paw }; }, prop: STACK, under: (d, f, P, o) => { if ((o.t ?? 1) < 1) STACK(d, f, P, o); }, away: (f, t) => { const b = BLK(f), k = ramp(1 - t, 0, .7); return k < 1 && (b.n || b.at) && !(f > 40) && f ? [12 + 34 * k ** 1.6, 38] : undefined; } },
  'build-hammer': { group: 'build', name: 'Hammering', stash: 1, pose: f => { const k = f % 12, h = HAM(f); return { helmet: true, hx: 3, lx: -1, ly: 1, paw: [Math.round(h.x) - 2, Math.round(h.y) - 2], hy: k === 7 || k === 8 ? 1 : 0 }; }, parts: [(d, f) => { block(d, 1, 41, 14, 7, kind(Math.floor(f / 12) + 1)); star(d, 8, 44, 1, '#fff'); }, (d, f) => { const k = f % 12, h = HAM(f); hammer(d, h.x, h.y, h.a, 11); if (k === 7 || k === 8) for (const [i, j] of [[-1, -2], [16, -3], [2, -5], [14, -6]]) put(d, i, 40 + j, GOLD); }] },
  // long jobs
  'long-music': { group: 'long', name: 'Headphones', stash: 1, pose: f => ({ phones: true, eye: 'shut', hy: f % 12 < 6 ? 0 : 1, tap: f % 12 < 6 ? 2 : 0, curl: f % 12 < 6 ? .4 : -.3 }), after: (d, f, P, o) => { if ((o.t ?? 1) < 1) return; for (const q of [0, 24]) { const k = (f + q) % 48; if (k > 2 && k < 40) art(d, 9 + Math.round(k / 6 + wave(k, 3)), 26 - Math.round(k / 2.4), upright(q ? ['.##', '.#.', '.#.', '##.', '##.'] : ['.###', '.#.#', '.#.#', '####', '#.#.']), { '#': kind(q / 24 + 1) }); } } },
  'long-coffee': { group: 'long', name: 'Coffee break', stash: 1, pose: f => { const sip = f > 14 && f < 30; return { front: true, eye: sip ? 'shut' : 'half', lx: 0, ly: 1, mouth: 'flat', hold: 38 - Math.round(5 * ease(ramp(f, 11, 15)) * (1 - ease(ramp(f, 29, 33)))), br: 0 }; }, prop: (d, f, P) => { const y = P.hold, l = layer(); rect(l, 26, y, 11, 9, '#ff8a5c'); rect(l, 37, y + 1, 3, 1, '#ff8a5c'); rect(l, 39, y + 2, 1, 4, '#ff8a5c'); rect(l, 37, y + 6, 3, 1, '#ff8a5c'); stamp(d, l); rect(d, 27, y, 9, 2, '#5a3420'); rect(d, 28, y, 4, 1, '#8a5a3a'); art(d, 29, y + 4, ['.#.#.', '#####', '.###.', '..#..'], { '#': '#fff3e4' }); } },
  // shortening a long chat
  'tidy-eat': { group: 'tidy', name: 'Eats old notes', pose: f => ({ lx: -1.2, ly: f < 14 ? 1 : 0, mouth: f > 4 && f < 15 ? 'open' : f > 15 && f < 34 ? (f % 6 < 3 ? 'dot' : 'flat') : 'smile', blush: f > 15 && f < 34 ? 2 : 1, eye: f > 33 && f < 42 ? 'happy' : 'open', fat: f > 34 && f < 42 ? 1 : 0, hy: f > 15 && f < 34 && f % 6 < 3 ? 1 : 0 }), prop: (d, f, P) => { const m = [P.head[0] - 8, P.head[1] + 4], reach = f < 5 ? 0 : f < 8 ? (f - 4) / 3 : f < 14 ? 1 - (f - 7) / 6 : 0, x = m[0] - 9 * reach, up = f < 5 ? (4 - f) * 3 : 0; if (f < 14) { const t = f < 8 ? 0 : (f - 7) / 6, w = Math.round(8 - 5 * t), h = Math.round(10 - 6 * t), px = f < 8 ? 1 : 1 + (m[0] - 5) * t, py = f < 8 ? m[1] - 5 + up : m[1] - h / 2; sheet(d, px, py, w, h, t > .5 ? 1 : 3); } if (reach > 0) { rect(d, x, m[1], Math.round(m[0] - x), 1, '#ff6b8f'); rect(d, x - 1, m[1] - 1, 3, 3, '#ff6b8f'); } if (f > 15 && f < 34) for (const i of [0, 1, 2]) { const k = (f + i * 4) % 12; put(d, m[0] - 1 - i - k / 5, m[1] + 2 + k, PAPER); } for (let y = 48; y < H; y++) for (let q = 0; q < 16; q++) put(d, q, y, null); } },
  'tidy-sweep': { group: 'tidy', name: 'Sweeps with his tail', pose: f => ({ tail: 'sweep', swish: 3 * wave(f, 3), lx: 1.4, ly: .6, hx: 1, tap: 0 }), prop: (d, f) => { for (let i = 0; i < 6; i++) { const p = (f / 48 + i / 6) % 1, x = 50 + p * 14, y = 46 - Math.abs(Math.sin(p * 14)) * 3; if (p > .06 && p < .94) rect(d, x, y, p > .8 || p < .15 ? 1 : 2, 1, i % 2 ? PAPER : '#9a94c4'); } } },
  // needs you
  'wait-hop': { group: 'wait', name: 'Hops with a "!"', pop: 8, pose: f => ({ dy: f < 24 ? -4 * hop(f) : 0, lx: 0, ly: -1, curl: .3 * wave(f, 2) }), prop: (d, f, P, o) => { const t = o.t ?? 1, y = 3 - Math.round(f < 24 ? 2 * hop(f) : 0); balloon(d, t, 5, y, 12, 12, GOLD, l => mark(l, 10, y + 3, '!', INK)); if (t > .4) { const l = layer(); poly(l, [[12, y + 11], [17, y + 10], [18, y + 16]], GOLD); shifted(d, aside(5, 12), lower(y), q => stamp(q, l, { shade: false, ink: false })); } } },
  'wait-sign': { group: 'wait', name: 'Holds up a sign', stash: 1, hide: [-16, 28], pose: f => ({ front: true, pawR: [45 + Math.round(wave(f, 4) * .8), 31], eye: 'open', lx: 0, ly: 0, hx: -2 }), prop: (d, f) => { const s = Math.round(wave(f, 4) * .8), u = s + aside(37, 21), l = layer(); line(l, 46 + s, 38, 47 + u, 18, '#c98a3a', 2); stamp(d, l); bubble(d, 39 + u, 4, 17, 14); mark(d, 45 + u, 8, '?', '#6366f1'); } },
  'wait-wave': { group: 'wait', name: 'Waves at you', pose: f => ({ front: true, armL: 1.5 + .5 * wave(f, 6), eye: f > 24 && f < 32 ? 'happy' : 'open', lx: 0, ly: 0, mouth: 'grin', br: f % 12 < 6 ? 0 : 1 }) },
  // done
  sing: { group: 'done', name: 'Sings along', pose: f => ({ hy: -1 - (f % 12 < 7 ? 1 : 0), hx: Math.round(wave(f)), eye: 'happy', mouth: f % 12 < 7 ? 'yawn' : 'dot', curl: .4 * wave(f, 2), blush: 2 }) },
  'done-party': { group: 'done', name: 'Confetti', once: 1, pose: f => ({ dy: f < 36 ? -7 * hop(f) : 0, eye: 'happy', mouth: 'grin', curl: .6 * wave(f, 4), fill: tinge(bands(f * 2), pop(f + 1, 0, 48, 6)) }), after: (d, f) => confetti(d, f, 32, 14) },
  'done-flip': { group: 'done', name: 'Somersault', once: 1, pose: f => f < 6 ? { hy: 1, bob: 1, eye: 'open' } : f < 24 ? { ball: Math.floor((f - 6) / 2), dy: -16 * arc((f - 6) / 18) } : f < 27 ? { hy: 2, bob: 1, eye: 'shut' } : { eye: 'happy', dy: f < 36 ? -3 * arc((f - 27) / 9) : 0 }, after: (d, f) => { if (f > 23 && f < 30) for (const x of [22, 50]) rect(d, x + (x > 30 ? 1 : -1) * (f - 23), 46 - (f - 23) / 3, 2, 1, '#9a94c4'); } },
  'done-cheer': { group: 'done', name: 'Cheers', once: 1, pose: f => { const up = ease(ramp(f, 2, 7)) * (1 - ease(ramp(f, 36, 42))); return { front: true, armL: 1.7 * up + (f > 7 && f < 36 ? .3 * wave(f, 8) : 0), armR: 1.7 * up + (f > 7 && f < 36 ? .3 * wave(f, 8, .5) : 0), dy: f > 7 && f < 31 ? -5 * hop(f - 7) : 0, eye: f > 6 && f < 38 ? 'happy' : 'open', lx: 0, ly: 0, curl: .4 * wave(f, 3) }; } },
  'done-card': { group: 'done', name: 'Shows a finished card', once: 1, stash: 1, pose: f => ({ front: true, hold: 36, eye: f > 12 && f < 36 ? 'happy' : 'open', lx: 0, ly: 0, dy: f > 5 && f < 15 ? -3 * arc((f - 5) / 10) : 0 }), prop: (d, f, P) => { const y = P.hold + Math.round(P.dy || 0); flat(d, 25, y, 14, 11, PAPER); rect(d, 25, y, 14, 2, '#34d399'); for (const [i, j] of [[0, 2], [1, 3], [2, 4], [3, 3], [4, 2], [5, 1], [6, 0]]) rect(d, 28 + i, y + 3 + j, 1, 2, '#1f9d6b'); } },
  // stuck
  'stuck-dizzy': { group: 'stuck', name: 'Dizzy', pose: f => ({ eye: 'cross', mouth: 'sad', blush: false, hy: 2, uncurl: .35, dx: f < 10 ? (f % 4 < 2 ? 1 : -1) : 0, fill: () => GREY }), prop: (d, f, P) => { for (let i = 0; i < 3; i++) { const a = TAU * (f / 24 + i / 3); star(d, P.head[0] + 4 + Math.cos(a) * 11, P.head[1] - 13 + Math.sin(a) * 3, 1, GOLD); } } },
  'stuck-faint': { group: 'stuck', name: 'Faints', pose: f => f < 10 ? { eye: 'wide', mouth: 'open', fill: () => GREY, blush: false } : f < 15 ? { ball: Math.floor((f - 10) / 1.7), air: true, dy: f < 12 ? -3 : 1, fill: () => GREY } : f > 41 && f < 45 ? { ball: 45 - f, air: true, dy: 0, fill: () => GREY } : f > 44 ? { eye: 'half', mouth: 'flat', fill: () => GREY, blush: false } : { flipV: true, onBack: true, dy: 0, hy: 9, eye: 'cross', mouth: 'flat', fill: () => GREY, blush: false, uncurl: .3, paddle: f > 24 && f < 36 }, prop: (d, f) => { if (f > 15) puff(d, f - 16, 26, 40); } },
  'stuck-shrug': { group: 'stuck', name: 'Shrugs', pose: f => { const up = f > 7 && f < 27, r = 1.1 * ease(ramp(f, 6, 11)) * (1 - ease(ramp(f, 25, 30))); return { front: true, armL: r, armR: r, hy: up ? 1 : 0, eye: up ? 'half' : 'open', lx: f < 24 ? -1 : 1, ly: up ? .7 : 0, mouth: up ? 'sad' : 'flat', fill: () => GREY }; } },
  // asleep
  'sleep-flat': { group: 'sleep', name: 'Flat out', pose: f => ({ low: 5, hy: 9, eye: 'sleep', mouth: 'dot', br: wave(f) > 0 ? 1 : 0, bob: wave(f) > 0 ? 1 : 0, fill: () => mix(GREEN, '#8d93a8', .5) }), prop: (d, f, P) => { zzz(d, f, 44, 14); const r = Math.round(1.6 + 1.4 * wave(f)), x = P.head[0] - 11 - r, y = P.head[1] + 3, l = layer(); circ(l, x, y, r, 1); for (let j = -5; j < 6; j++) for (let i = -5; i < 6; i++) if (get(l, x + i, y + j) && !(get(l, x + i - 1, y + j) && get(l, x + i + 1, y + j) && get(l, x + i, y + j - 1) && get(l, x + i, y + j + 1))) put(d, x + i, y + j, '#9fdcf0'); if (r > 1) put(d, x - 1, y - 1, '#e6f8ff'); } },
  'sleep-cap': { group: 'sleep', name: 'Nightcap', stash: 1, live: 1, pose: f => ({ low: 5, hy: 9, eye: 'sleep', cap: true, mouth: f % 48 < 24 ? 'dot' : 'open', br: wave(f) > 0 ? 1 : 0, fill: () => mix(GREEN, '#8d93a8', .5) }), prop: (d, f) => zzz(d, f, 12, 22) },
  // waking up
  'wake-jump': { group: 'wake', name: 'Jumps up', once: 1, pose: f => f < 12 ? { eye: 'wide', mouth: 'open', dy: -9 * arc((f + 1) / 13), uncurl: .8 } : f < 24 ? { dx: f % 4 < 2 ? 1 : -1, eye: 'shut' } : { lx: f < 36 ? 1 : -1 }, prop: (d, f) => { bang(d, 12, 8, pop(f + 1, 0, 18)); } },
  'wake-stretch': { group: 'wake', name: 'Slow stretch', once: 1, pose: f => f < 24 ? { hy: 3, hx: -3, eye: f < 4 ? 'half' : 'shut', mouth: 'yawn', uncurl: arc((f + 2) / 26), dx: 1 } : { eye: f < 36 ? 'half' : 'open', dx: f < 32 ? (f % 4 < 2 ? 1 : -1) : 0 } },
  // a tap
  'tap-hearts': { group: 'tap', name: 'Hearts', once: 1, pose: f => ({ dy: f < 12 ? -3 * hop(f) : 0, eye: f < 40 ? 'happy' : 'open', blush: 2, curl: .4 * wave(f, 3) }), after: (d, f) => { for (const [i, t] of [[0, 2], [1, 8], [2, 15]]) { const k = f - t; heart(d, 9 + i * 8 + wave(k, 2), 20 - i * 2 - k / 2, k, 31 - k); } } },
  'tap-nuzzle': { group: 'tap', name: 'Nuzzles you', once: 1, pose: f => ({ hx: -Math.round(3 * arc(ramp(f, 2, 40)) * (f % 12 < 6 ? 1 : .6)), eye: f > 3 && f < 40 ? 'sleep' : 'open', blush: 2, curl: f % 12 < 6 ? .5 : 0 }), after: (d, f) => { const k = f - 16; heart(d, 9, 26 - k / 2, k, 27 - k); } },
  'tap-blep': { group: 'tap', name: 'Boop and blep', once: 1, pose: f => ({ eye: f < 5 ? 'shut' : f < 34 ? 'open' : undefined, hx: f < 5 ? 2 : 0, lx: 0, ly: 0, mouth: f < 5 ? 'dot' : f < 38 ? 'blep' : 'smile', blush: 2, fill: x => f < 2 || f > 31 ? GREEN : x < 18 + 32 * Math.min(ease(ramp(f, 1, 9)), 1 - ease(ramp(f, 22, 31))) ? '#fbbf24' : GREEN }), prop: (d, f, P) => { if (f < 7) for (const [i, j] of [[-5, -4], [-7, 0], [-5, 4]]) line(d, P.head[0] - 8 + i, P.head[1] + 1 + j, P.head[0] - 9 + i * 1.3, P.head[1] + 1 + j * 1.3, GOLD); } },
  // many taps
  'tickle-giggle': { group: 'tickle', name: 'Giggles', once: 1, pose: f => ({ eye: 'happy', mouth: f % 6 < 3 ? 'grin' : 'smile', dx: f % 4 < 2 ? 1 : 0, bob: f % 6 < 3 ? 1 : 0, tap: f % 6 < 3 ? 2 : 0, curl: .6 * wave(f, 6), fill: tinge((x, y) => kind((y + f) / 5), pop(f + 1, 0, 48, 6)) }), after: (d, f) => { for (const q of [0, 16, 32]) { const k = (f + q) % 48; heart(d, 8 + q / 3 + 2 * wave(k, 2), 20 - k / 2.4, k + 1, 35 - k); } } },
  'tickle-roll': { group: 'tickle', name: 'Rolls over laughing', once: 1, pose: f => f < 6 || f > 44 ? { eye: 'happy', mouth: 'grin' } : f < 10 || f > 40 ? { ball: Math.floor(f / 1.4), air: true, dy: 1 } : { flipV: true, onBack: true, hy: 9, paddle: true, eye: 'happy', mouth: 'grin', dx: f % 6 < 3 ? 1 : -1, curl: .5 * wave(f, 5) }, after: (d, f) => { if (f > 8 && f < 42) { const a = f % 12 < 6; word(d, a ? 8 : 46, a ? 14 : 52, l => { art(l, a ? 8 : 46, a ? 18 : 15, ['#.#', '###', '#.#'], { '#': GOLD }); art(l, a ? 12 : 50, a ? 18 : 15, ['.#.', '#.#', '###'], { '#': GOLD }); }); } } },
  // picked up
  shaken: { group: 'drag', name: 'Gets shaken', len: 24, about: 'Hold him and shake', pose: f => { const w = Math.sin(TAU * f / 6); return { air: true, dy: -5, paddle: true, eye: 'wide', lx: 1.4 * w, l2: -1.4 * w, ly: Math.cos(TAU * f / 6), mouth: f % 6 < 4 ? 'open' : 'flat', hx: Math.round(2 * w), hy: Math.round(Math.abs(w)), uncurl: .5 + .4 * w, ty: Math.round(-2 * w) }; },
    prop: (d, f, P) => { const k = f % 6 < 3 ? 0 : 1; for (const [x, y, s] of [[P.head[0] - 14, P.head[1] - 6, -1], [P.head[0] + 15, P.head[1] - 13, 1]]) for (let j = 0; j < 7; j++) put(d, x + s * (k + (j - 3) ** 2 * -.25), y + j, '#cfc8ff'); } },
  woozy: { group: 'stuck', name: 'Sees stars', once: 1, len: 28, about: 'After being shaken', pose: f => { const k = 1 - ease(ramp(f, 19, 25)), w = Math.sin(TAU * f / 12); return { hx: Math.round(3 * w * k), hy: Math.round(2 * k + Math.abs(w) * k), dx: Math.round(Math.sin(TAU * f / 12 - .9) * k), low: 2 * k, uncurl: .35 * k, eye: f < 20 ? 'cross' : f < 23 ? 'shut' : f < 25 ? 'half' : 'open', lx: 0, mouth: f < 22 ? 'sad' : 'flat', blush: false }; },
    prop: (d, f, P) => { const k = ease(ramp(f, 0, 4)) * (1 - ease(ramp(f, 18, 23))); if (k > .1) for (let i = 0; i < 3; i++) { const g = TAU * (f / 14 + i / 3); star(d, P.head[0] + 4 + Math.cos(g) * 11 * k, P.head[1] - 13 + Math.sin(g) * 3 * k, k > .6 ? 1 : 0, GOLD); } } },
  'drag-paddle': { group: 'drag', name: 'Paddles in the air', pose: f => ({ air: true, dy: -5, paddle: true, eye: 'wide', lx: f % 24 < 12 ? -1 : 1, mouth: 'open', uncurl: .7 + .2 * wave(f, 2), fill: () => '#fbbf24' }), prop: (d, f, P) => sweat(d, f, P.head[0] - 13, P.head[1] - 12) },
  // moving about
  walk: { group: 'move', name: 'Walks', pose: f => ({ walk: f, bob: f % 4 < 2 ? 0 : 1, lx: -1, curl: .2 * wave(f, 4) }) },
  sneak: { group: 'move', name: 'Tiptoes', pose: f => ({ walk: f / 2, hy: 2, hx: -2, lx: f % 24 < 12 ? -1.5 : 1.5, mouth: 'flat', low: 0 }) },
  peek: { group: 'move', name: 'Peeks over the edge', len: 240, about: 'Quiet hours: first the tail, then the eyes, and then only the eyes', pose: f => { const k = SUNK(f), n = f < 96 || f > 206 ? -1 : f; return { front: true, air: true, sunk: k, headOnly: k > 13, notail: true, paws: k > 6 ? 45 - Math.round(k) : undefined, fade: ease(ramp(f, 134, 146)) * (1 - ease(ramp(f, 184, 196))), eye: f > 122 && f < 134 ? 'wide' : f % 60 === 50 || f % 60 === 51 ? 'shut' : 'open', mouth: 'dot', ly: 0, ...(n < 0 ? { lx: 0, l2: [0, 0] } : { lx: glance(n, [[96, 0], [100, -1.6], [118, 0], [150, 1.6], [166, -1.6], [180, 0]]), l2: [glance(n, [[96, 0], [104, 1.6], [118, 0], [154, -1.6], [170, 1.6], [180, 0]]), 0] }) }; }, edge: (d, f) => { const k = ease(ramp(f, 10, 22)) * (1 - ease(ramp(f, 76, 88))); if (k > .02) SCOPE(d, k, 1.7 * wave(ramp(f, 24, 74) * 48, 1)); } },
  hang: { group: 'roof', name: 'Hangs from the roof', pose: f => ({ air: true, hang: true, eye: f > 30 && f < 40 ? 'happy' : 'open', lx: 1.4 * wave(f), ly: 0, curl: .5 * wave(f), track: true }) },
  'hang-walk': { group: 'roof', name: 'Walks on the roof', pose: f => ({ air: true, hang: true, walk: f, lx: -1, bob: f % 4 < 2 ? 0 : 1 }) },
  'hang-tap': { group: 'roof', name: 'Tapped up there', once: 1, pose: f => ({ air: true, hang: true, eye: f < 38 ? 'happy' : 'open', blush: 2, hy: f % 12 < 6 ? 0 : 1, curl: f % 12 < 6 ? .4 : -.2 }), after: (d, f) => { for (const [i, t] of [[0, 1], [1, 7], [2, 14]]) { const k = f - t; heart(d, 2 + i * 7, 45 - i - k / 2.4, k, 31 - k); } } },
  'hang-sleep': { group: 'roof', name: 'Sleeps like a bat', pose: f => ({ air: true, hang: true, eye: 'sleep', mouth: 'dot', br: wave(f) > 0 ? 1 : 0, fill: () => mix(GREEN, '#8d93a8', .5) }), prop: (d, f) => zzz(d, f, 5, 30) },
  ball: { group: 'roof', name: 'Curls up and drops', pose: f => ({ air: true, ball: Math.floor(f / 2) }) },
  float: { group: 'move', name: 'Floats up on a balloon', pose: f => ({ air: true, paddle: f % 24 < 12, eye: 'wide', lx: 0, ly: 1.2, uncurl: .3, hy: -1 }), prop: (d, f, P) => { const x = 40 + Math.round(wave(f)), l = layer(); ell(l, x, 7, 5, 6, '#f472b6'); stamp(d, l); rect(d, x - 2, 4, 2, 2, '#fff'); }, under: (d, f) => line(d, 40 + Math.round(wave(f)), 14, 40, 30, '#e6e2ff') },
  jump: { group: 'move', name: 'Jumps', pose: f => ({ air: true, paddle: true, eye: 'wide', lx: -1, mouth: 'open', uncurl: .5 }) },
  // switched off
  'off-hide': { group: 'off', name: 'Camouflage', once: 1, pose: f => ({ fade: ramp(f, 4, 32), lid: f > 43 ? 3 : f > 41 ? 2 : f > 39 ? 1 : 0, eye: 'open', lx: f < 34 ? 0 : -1 }) },
  'off-bindle': { group: 'off', name: 'Packs a suitcase', stash: 'back', pose: f => ({ walk: f, bob: 0, lx: -1, tailTo: [60, 36, 1, 'case'] }), prop: (d, f) => { for (const x of [56, 63]) rect(d, x, 38, 1, 4, '#cfd3ea'); rect(d, 56, 37, 8, 1, '#cfd3ea'); const l = layer(); rect(l, 52, 40, 15, 7, '#e8507a'); stamp(d, l); rect(d, 55, 40, 1, 7, '#a93458'); rect(d, 63, 40, 1, 7, '#a93458'); rect(d, 58, 42, 3, 3, GOLD); rect(d, 53, 47, 2, 1, INK); rect(d, 64, 47, 2, 1, INK); if (f % 8 > 3) put(d, 66, 46, '#8f8bb8'); } },
  // ideas of mine
  hello: { group: 'extra', name: 'Says hello', shut: 1, about: 'The first time you open the assistant each day', once: 1, pose: f => ({ front: true, armL: f > 5 && f < 42 ? 1.7 + .5 * wave(f, 6) : undefined, eye: f > 20 && f < 34 ? 'happy' : 'open', lx: 0, ly: 0, mouth: 'grin' }), after: (d, f, P, o) => { balloon(d, Math.min(pop(f, 4, 47, 6), o.t ?? 1), 42, 4, 17, 11, PAPER, q => word(q, 42, 58, l => { art(l, 46, 7, ['#.#.#', '#.#..', '###.#', '#.#.#', '#.#.#'], { '#': '#6366f1' }); rect(l, 53, 7, 1, 3, '#6366f1'); put(l, 53, 11, '#6366f1'); }), .1); } },
  fishing: { scene: pond, group: 'extra', name: 'Goes fishing', about: 'Waiting for a slow local model to load', stash: 1, pose: f => ({ lx: -1.2, ly: 1, arm: .5, eye: f % 24 > 16 ? 'half' : 'open' }), prop: (d, f, P, o) => { const tug = false, l = layer(); line(l, 21, 40, 6, 22 + (tug ? 3 : 0), '#c98a3a', 1); stamp(d, l); const y = 42 + Math.round(wave(f, 2) * .6); line(d, 6, 22 + (tug ? 3 : 0), 6, y, '#e6e2ff'); rect(d, 5, y, 3, 2, '#e8374a'); rect(d, 5, y + 2, 3, 1, '#fff');  } },
  'fish-catch': { scene: pond, group: 'extra', name: 'A bite!', about: 'The model is ready', once: 1, stash: 'held', pose: f => ({ lx: -1.2, ly: f < 16 ? 1 : -1, arm: f < 16 ? .5 : 1, hy: f > 4 && f < 16 ? 1 : 0, dx: f > 4 && f < 16 && f % 4 < 2 ? 1 : 0, eye: f < 18 ? 'wide' : 'happy', mouth: f < 18 ? 'open' : 'smile' }), prop: (d, f) => { const up = ramp(f, 14, 20), l = layer(); line(l, 21, 40 - up * 3, 6, Math.round(25 - up * 8), '#c98a3a', 1); stamp(d, l); const y = Math.round(43 - up * 15); line(d, 6, Math.round(25 - up * 8), 6, y, '#e6e2ff'); if (up > 0) { const w = f % 6 < 3 ? 1 : 0, q = layer(); ell(q, 6, y + 5, 3, 4.6, '#22d3ee'); poly(q, [[3, y + 13], [6, y + 8], [10, y + 13]], '#22d3ee'); wet(d, q); if (y < 42) put(d, 5 + w, y + 3, INK); }  if (f > 13 && f < 22) for (const i of [-1, 1]) put(d, 6 + i * (f - 12) * .6, 44 - arc((f - 13) / 9) * 7, '#c9f1ff'); } },
  'fish-boot': { scene: pond, group: 'extra', name: 'Catches an old boot', about: 'The model failed to load', once: 1, stash: 'held', pose: f => ({ lx: -1.2, ly: 1, arm: f < 16 ? .5 : 1, eye: f < 18 ? 'wide' : 'half', mouth: f < 18 ? 'open' : 'sad' }), prop: (d, f) => { const up = ramp(f, 14, 20), l = layer(); line(l, 21, 40 - up * 3, 6, Math.round(25 - up * 8), '#c98a3a', 1); stamp(d, l); const y = Math.round(43 - up * 15); line(d, 6, Math.round(25 - up * 8), 6, y, '#e6e2ff'); if (up > 0) { const q = layer(); rect(q, 4, y + 1, 5, 7, '#8a5a3a'); rect(q, 1, y + 6, 8, 4, '#8a5a3a'); wet(d, q); if (y < 35) rect(d, 1, y + 10, 8, 1, '#3a2a22'); if (f % 12 < 6) put(d, 3, y + 12 + (f % 12) / 2, '#7fdcff'); }  } },
  'fish-huff': { scene: pond, group: 'extra', name: 'Nothing bites, he is furious', about: 'It takes far too long', once: 1, stash: 'held', pose: f => { const m = f > 11; return { lx: -.6, ly: m ? 0 : 1, paw: m && f < 40 ? [18, 38 + (f % 4 < 2 ? -3 : 0)] : [19, 39], eye: m ? 'angry' : 'half', mouth: m ? 'grit' : 'flat', tap: m ? (f % 6 < 3 ? 3 : 0) : f % 8 < 4 ? 2 : 0, dx: m && f < 40 && f % 4 < 2 ? 1 : 0, fat: m && f < 40 ? 1 : 0, uncurl: m ? .3 + .3 * wave(f, 6) : 0, blush: false, fill: (x, y) => mix(GREEN, '#ff4a3d', Math.min(1, Math.max(0, (f * 2.4 - (47 - y)) / 14))) }; }, prop: (d, f, P) => { const m = f > 11 && f < 40 && f % 4 < 2 ? -3 : 0, l = layer(); line(l, 21, 40 + m, 6, 22 + m, '#c98a3a', 1); stamp(d, l); line(d, 6, 22 + m, 6, 42 + m, '#e6e2ff'); rect(d, 5, 42 + m, 3, 2, '#e8374a'); rect(d, 5, 44 + m, 3, 1, '#fff'); }, after: (d, f, P, o) => { if ((o.t ?? 1) < 1) return; if (f > 13) for (const [s, q] of [[-1, 0], [1, 5]]) { const k = (f + q) % 10, x = P.head[0] + (s < 0 ? -5 : 13) + s * k * .5, y = P.head[1] - 11 - k; circ(d, x, y, [1, 1, 2, 2, 2, 2, 1, 1, 1, 0][k], k < 5 ? '#fff' : '#b9b2e6'); } if (f > 15 && f % 12 < 9) art(d, 50, 18, ['.#.#.', '##.##', '.....', '##.##', '.#.#.'], { '#': '#ff4a3d' }); } },
  gum: { group: 'extra', name: 'Blows bubble gum', about: 'Bored during a long job', once: 1, pose: f => ({ lx: -1, ly: 0, mouth: f < 34 ? 'dot' : f < 40 ? 'open' : 'smile', eye: f > 28 && f < 34 ? 'wide' : f > 33 && f < 40 ? 'shut' : 'open' }), prop: (d, f, P) => { const x = P.head[0] - 8, y = P.head[1] + 4; if (f > 3 && f < 34) { const r = Math.round(1.2 + (f - 4) * .19), l = layer(); circ(l, x - r, y, r, '#ff8fc4'); stamp(d, l); if (r > 3) rect(d, x - r * 1.5, y - r * .5, 2, 2, '#fff'); } else if (f > 33 && f < 40) for (let i = 0; i < 8; i++) { const a = TAU * i / 8, q = 6 + (f - 33) * 1.3; rect(d, x - 7 + Math.cos(a) * q, y + Math.sin(a) * q, 2, 2, '#ff8fc4'); } } },
  chilli: { group: 'extra', name: 'Eats a chilli', about: 'You give him the chilli he found', once: 1, pose: f => ({ lx: -1.2, eye: f < 10 ? 'open' : 'wide', mouth: f < 8 ? 'dot' : 'open', dx: f > 9 && f < 18 && f % 4 < 2 ? 1 : 0, fill: (x, y) => y > 48 - (f - 4) * 3 ? mix('#f0503c', GREEN, ramp(f, 40, 47)) : GREEN }), after: (d, f, P) => { if (f > 17 && f < 42) for (let i = 0; i < 22; i++) { const p = ((f * 1.7 + i * 5) % 22) / 22 * Math.max(0, pop(f, 17, 43, 4)), x = P.head[0] - 9 - p * 17, y = P.head[1] + 4 + (hash(i, 3) - .5) * 9 * p; rect(d, x, y, p < .6 ? 2 : 1, p < .6 ? 2 : 1, p < .25 ? '#fff3a0' : p < .55 ? GOLD : p < .8 ? '#ff8a3c' : '#e8374a'); } } },
  eat: { group: 'eat', name: 'Eats an apple', about: 'Or anything else you give him', once: 1, stash: 'in', pose: eatPose, prop: eatProp('apple') },
  'eat-cookie': { group: 'eat', name: 'Eats a cookie', about: 'Crumbs everywhere', once: 1, stash: 'in', pose: eatPose, prop: eatProp('cookie') },
  'eat-berry': { group: 'eat', name: 'Eats a strawberry', once: 1, stash: 'in', pose: eatPose, prop: eatProp('berry') },
  hungry: { group: 'care', name: 'Hungry', about: 'It is time to feed him', pop: 14, pose: f => { const r = f % 24 > 13 && f % 24 < 21; return { eye: r ? 'half' : 'open', lx: r ? 1 : -.4, ly: r ? 1.4 : -.6, mouth: r ? 'sad' : 'flat', dx: r && f % 4 < 2 ? 1 : 0, hy: 2, curl: -.2, blush: false }; }, prop: (d, f, P, o) => { const t = o.t ?? 1, b = ease(ramp(t, .2, .6)), i = t < .6 ? 0 : t < .75 ? 1 : t < .9 ? 2 : 3; if (t > .08) flat(d, 17, 17, 2, 2, PAPER); shifted(d, aside(2, 15), lower(3), d => { if (b > 0) { const w = Math.max(3, Math.round(15 * b)), h = Math.max(3, Math.round(13 * b)); bubble(d, Math.round(2 + (15 - w) * .8), Math.round(3 + 13 - h), w, h); } if (i) { const l = layer(); ITEMS[o.item || 'apple'](l, 9, 14, f); l.forEach((c, n) => { if (c && Math.hypot(n % W - 9, Math.floor(n / W) - 10) < i * 2.6) d[n] = c; }); } }); }, after: (d, f) => { const k = f % 24 - 13; if (k > 0 && k < 8) for (const s of [0, 1]) for (let i = 0; i < 5; i++) put(d, 35 + i * 2 + s * 2 - 2, 45 + (i % 2) + s * 2 - 1 + (k % 4 < 2 ? 0 : 1), GOLD); } },
  full: { group: 'care', name: 'Full and happy', once: 1, about: 'He has had enough', pose: f => ({ fat: 3, low: 2, hy: 2, eye: f > 21 && f < 27 ? 'wide' : 'happy', mouth: f > 21 && f < 27 ? 'open' : 'smile', blush: 2, bob: f % 16 < 8 ? 0 : 1, curl: .3 * wave(f) }), prop: (d, f, P) => { const k = f - 22, x = P.head[0] - 11 - Math.min(k, 16) * .5, y = P.head[1] + 2 - Math.min(k, 16) * .9; if (k > 0 && k < 16) { const l = layer(); circ(l, x, y, k < 4 ? 1 : k < 10 ? 2 : 3, '#c9f1ff'); stamp(d, l, { shade: false }); if (k > 9) put(d, x - 1, y - 1, '#fff'); } else if (k > 15 && k < 20) for (let i = 0; i < 6; i++) { const g = TAU * i / 6, q = 2 + (k - 15) * 1.2; put(d, x + Math.cos(g) * q, y + Math.sin(g) * q, k < 18 ? '#c9f1ff' : '#7d9fc4'); } } },
  'play-ball': { group: 'care', name: 'Plays with a ball', stash: 1, loose: 1, grip: [() => [13, 42]], about: 'You play with him', pose: f => { const k = f % 12; return { hy: k < 2 ? 3 : k < 4 ? -2 : k > 9 ? 1 : 0, lx: -.8, ly: f < 4 ? 1 : -1.5 + 2 * Math.abs(k - 6) / 6, eye: 'open', mouth: k > 9 || k < 3 ? 'smile' : 'open', curl: .4 * wave(f, 4), tap: k < 3 ? 1 : 0 }; }, prop: (d, f, P, o) => { const fall = 1 - ease(ramp(1 - (o.t ?? 1), 0, .3)), up = fall * (f < 6 ? ease(f / 6) : f > 41 ? 1 - ease((f - 41) / 6) : 1), k = f % 12 / 12, y = 43 - up * (21 + 16 * 4 * k * (1 - k) * (f < 6 || f > 41 ? .4 : 1)), x = 9 + 7 * up, l = layer(); circ(l, x, y, 4, '#f472b6'); stamp(d, l); const a = Math.floor(f / 2) % 4, s = [[0, -2], [2, 0], [0, 2], [-2, 0]][a]; rect(d, Math.round(x + s[0]) - 1, Math.round(y + s[1]) - 1, 2, 2, '#fff'); } },
  grow: { group: 'care', name: 'Grows a little', once: 1, about: 'Scale him up while he glows', pose: f => ({ eye: f < 10 ? 'wide' : f < 32 ? 'shut' : 'happy', mouth: f < 10 ? 'open' : f < 32 ? 'flat' : 'smile', dx: f > 5 && f < 26 && f % 4 < 2 ? 1 : 0, fat: f > 14 && f < 32 ? (f % 6 < 3 ? 2 : 0) : 0, hy: f > 31 && f < 38 ? -2 : 0, dy: f > 31 && f < 42 ? -4 * arc((f - 31) / 11) : 0, fill: () => mix(GREEN, '#ffffff', f > 5 && f < 34 ? .25 + .55 * Math.abs(wave(f, 4)) * ramp(f, 5, 12) * (1 - ramp(f, 30, 34)) : 0) }), after: (d, f) => { if (f > 28) for (let i = 0; i < 8; i++) { const k = (f - 28) / 18, a = TAU * i / 8; if (k < .9) star(d, 34 + Math.cos(a) * (14 + 18 * k), 32 + Math.sin(a) * (8 + 14 * k), k < .5 ? 1 : 0, i % 2 ? GOLD : '#fff'); } } },
  quiet: { group: 'care', name: 'Keeps quiet', about: 'Quiet mode: he stays put and hardly moves', pose: f => ({ low: 5, hy: 7, eye: f > 26 && f < 34 ? 'shut' : 'half', lx: -.6, ly: .4, mouth: 'smile', br: wave(f) > 0 ? 1 : 0, track: true }) },
  sip: { group: 'eat', name: 'Sips his coffee', about: 'You give him the coffee he found', once: 1, stash: 1, pose: f => { const u = SIP(f), [x, y] = CUPAT(u); return { lx: -1.2, ly: .6, hy: -Math.round(2 * u) - (u > .9 && f % 4 < 2 ? 1 : 0), paw: [x + 2 - 2 * u, y - 2 + u], eye: u > .6 ? 'shut' : f % 16 > 12 ? 'happy' : 'open', mouth: u > .3 ? 'open' : 'smile', blush: u < .6 && f > 16 ? 2 : 1 }; }, prop: (d, f, P, o) => { const u = SIP(f), [x, y] = lerp(CUPAT(u), [12, 37], fresh(o)); if (u < .1) return ITEMS.mug(d, Math.round(x), Math.round(y) - 1, f); const l = layer(); cup(l, x, y, .95 * u); l.forEach((c, i) => { if (c && !(u > .5 && P.over?.[i] && Math.floor(i / W) < P.head[1] + 3)) d[i] = c; }); }, after: (d, f, P, o) => { if ((o.t ?? 1) === 1 && f > 43) for (const i of [0, 1, 2]) put(d, 13 - (f - 43) * 1.5 - i, 33 - i % 2, '#e6e2ff'); } },
  take: { group: 'part', name: 'Picks it up', once: 1, len: 17, keep: 1, pose: f => { const k = ease(ramp(f, 6, 13)), p = f < 6 ? lerp(REST, [8, 44], ease(f / 5)) : lerp([8, 44], [10, 36], k); return { lx: -1.2, ly: f < 10 ? 1.4 : .4, hy: f < 9 ? 2 : 0, paw: p }; }, prop: (d, f, P, o) => { const k = ease(ramp(f, 6, 13)); ITEMS[o.item || 'gift'](d, Math.round(9 + 3 * k), Math.round(47 - 11 * k), f); } },
  /* a mallet in his hand and one at the end of his tongue: a bar of music is 24 frames */
  marimba: { group: 'part', name: 'Plays the marimba', len: 96, loose: 1, pose: f => { const [i, k] = f < 90 ? mallet(f) : [0, .5], up = arc(k); return { hy: k < .25 ? 2 : 0, hx: 1, lx: -1, ly: 1, eye: f > 71 ? 'happy' : 'open', paw: [BAR[i & ~1], 37 - (i % 2 ? 3 : 4 * up)], curl: f % 12 < 6 ? .4 : -.3, tap: f % 12 < 6 ? 2 : 0, fill: bands(f) }; }, prop: (d, f, P) => marimba(d, P, ...(f < 90 ? mallet(f) : [0, .5])) },
  'marimba-wait': { group: 'part', name: 'Waits with the marimba', loose: 1, pose: f => ({ hx: 1, lx: f > 14 && f < 34 ? 1 : -1, ly: 0, eye: 'open', paw: [13, 35 + (f % 12 < 3 ? 1 : 0)], curl: .2 * wave(f, 1), tap: f % 12 < 3 ? 2 : 0 }), prop: (d, f, P) => marimba(d, P, 0, .5) },
  groove: { group: 'part', name: 'Moves to the music', pose: f => ({ hy: f % 12 < 6 ? 0 : 2, hx: Math.round(1.6 * wave(f, 2)), tap: f % 12 < 6 ? 2 : 0, eye: 'happy', curl: f % 12 < 6 ? .4 : -.3, fill: bands(f) }) },
  snowman: { group: 'extra', name: 'Builds a snowman', stash: 'melt', about: 'Christmas', once: 1, pose: f => ({ lx: -1.2, ly: .6, hx: 2, paw: f < 30 ? lerp(REST, [15 + Math.round(1.5 * wave(f, 6)), 43 - Math.round(ramp(f, 8, 26) * 13)], ramp(f, 0, 5) * (1 - .5 * ramp(f, 27, 29))) : undefined, tailTo: f > 28 && f < 42 ? [Math.max(30, 48 - 38 * ramp(f, 33, 40)), 16 - 10 * arc(ramp(f, 33, 40)), ease(ramp(f, 28, 32)) * (1 - ease(ramp(f, 36, 41)))] : undefined, eye: f > 36 ? 'happy' : 'open' }), prop: (d, f) => { const g = (a, b) => ramp(f, a, b), b = (x, y, r) => { if (r < 1) return; const l = layer(); ell(l, x, y, r, r, '#f3f6ff'); stamp(d, l); }; b(8, 48 - 6 * g(0, 10), 6 * g(0, 10)); b(8, 40 - 4.4 * g(10, 20), 4.4 * g(10, 20)); b(8, 33 - 3.4 * g(20, 28), 3.4 * g(20, 28)); if (f > 29) { put(d, 7, 29, INK); put(d, 10, 29, INK); rect(d, 8, 30, 4, 1, '#ff8a3c'); put(d, 8, 35, INK); put(d, 8, 38, INK); } if (f > 31) { const q = ramp(f, 33, 40), x = 4 + Math.round(38 * (1 - q)), y = Math.round(28 - 8 * (1 - q) - 14 * arc(q)); flat(d, x + 2, y - 5, 5, 5, '#4a4080'); flat(d, x, y, 9, 1, '#4a4080'); rect(d, x + 2, y - 1, 5, 1, '#e8374a'); } for (let y = 48; y < H; y++) for (let x = 0; x < 16; x++) put(d, x, y, null); } },
  dice: { group: 'extra', stash: 1, name: 'Rolls the dice', about: 'You press Reroll or Try again', once: 1, pose: f => ({ lx: -1, ly: f < 20 ? 1 : 0, eye: f > 32 ? 'happy' : 'open', arm: f < 8 ? .3 + f * .1 : undefined, fill: x => f > 28 && x < 14 + (f - 28) * 7 && !(f > 38 && x < 14 + (f - 38) * 7) ? KINDS[1] : GREEN }), prop: (d, f, P, o) => { const p = Math.min(1, f / 26), h = fresh(o), [x, y] = lerp([18 - 12 * p, 40 - 14 * Math.abs(Math.sin(Math.PI * p * 2)) * (1 - p * .6)], [11, 29], h), n = !h && f < 26 ? Math.floor(f / 3) % 4 : 3; block(d, x - 3, y, 8, 8, PAPER); const q = [[[3, 3]], [[1, 1], [5, 5]], [[1, 1], [3, 3], [5, 5]], [[1, 1], [5, 1], [3, 3], [1, 5], [5, 5]]][n]; for (const [i, j] of q) rect(d, Math.round(x - 3) + i, Math.round(y) + j, 2, 2, n === 3 ? VIO : INK); } },
  hold: { group: 'part', name: 'Holds something', stash: 1, pose: () => ({ lx: -1, ly: .4, paw: [10, 36] }), prop: (d, f, P, o) => o.bites ? food(d, 12, 36, o.item, o.bites, f) : ITEMS[o.item || 'gift'](d, 12, 36, f) },
  fright: { group: 'part', once: 1, name: 'Gets a fright', pose: f => f < 14 ? { eye: 'wide', mouth: 'open', dy: -11 * arc(f / 14), uncurl: .9, paddle: true, fill: () => mix(GREEN, '#ffffff', .45) } : f < 34 ? { eye: 'wide', mouth: 'open', dx: f % 4 < 2 ? 1 : -1, uncurl: .5, lx: -1, fill: () => mix(GREEN, '#ffffff', .45 * (1 - ramp(f, 18, 34))) } : { eye: 'half', mouth: 'flat', lx: -1 }, prop: (d, f) => { if (f < 22) mark(d, 12, 8, '!'); } },
  'hat-on': { group: 'part', name: 'Puts the Santa hat on', stash: 1, pose: () => ({ xmas: true }) },
  'cap-off': { group: 'part', name: 'Takes the nightcap off', stash: 1, pose: () => ({ cap: true, eye: 'half', mouth: 'flat' }) },
  carry: { group: 'extra', name: 'Brings you something', about: 'After a walk off the screen', pose: f => ({ walk: f, bob: f % 4 < 2 ? 0 : 1, lx: -1, hy: -1 }), prop: (d, f, P, o) => { inMouth(d, o.item || Object.keys(ITEMS)[Math.floor(f / 8) % 6], P, f); } },
  coin: { group: 'extra', name: 'Finds a coin', about: 'Stuck in the ground, but not for long', once: 1, keep: 1, len: 44, pose: f => { const see = ease(ramp(f, 2, 6)), pull = ease(ramp(f, 11, 19)) * (1 - ramp(f, 20, 23)), down = ease(ramp(f, 32, 36)) * (1 - ease(ramp(f, 38, 42)));
    return { lx: -1.4, ly: f < 24 || f > 36 ? 1.2 : .6, hy: Math.round(2 * see * (1 - ramp(f, 11, 14)) - 2 * pull + 8 * down - (f > 21 && f < 25 ? 2 : 0)), hx: Math.round(2 * pull - 3 * down), low: 3 * down + 1.5 * pull, dx: f > 11 && f < 20 ? (f % 4 < 2 ? 1 : 0) + Math.round(pull) : 0, uncurl: .6 * pull, eye: f > 3 && f < 9 ? 'wide' : f > 11 && f < 20 ? 'angry' : f > 25 && f < 28 || f > 29 && f < 32 || f > 40 ? 'shut' : f > 38 ? 'happy' : 'open', mouth: f > 6 && f < 24 ? 'open' : f > 23 && f < 37 ? 'none' : 'smile', blush: f > 38 ? 2 : 1 }; },
    prop: (d, f, P) => { const m = [P.head[0] - 7, P.head[1] + 4], rest = [4, 46], tug = ramp(f, 11, 19), out = [4 + (f > 11 && f < 20 && f % 4 < 2 ? 1 : 0), f < 11 ? 57 - 3 * ease(ramp(f, 0, 4)) : 54 - Math.round(5 * tug * tug)], lips = [m[0] - 3, m[1] + 4];
      let c = out; if (f > 19) { const k = ease(ramp(f, 19, 24)); c = [out[0] + (lips[0] - out[0]) * k, 49 + (lips[1] - 49) * k - 9 * arc(k)]; } if (f > 24) c = lips; if (f > 32) c = f > 36 ? rest : lerp(lips, rest, ease(ramp(f, 32, 36)));
      const l = layer(); ITEMS.coin(l, c[0], c[1]); l.forEach((v, i) => { if (v && i < FLOOR * W) d[i] = v; });
      if (f > 6 && f < 24) { const n = ease(ramp(f, 6, 9)), to = [c[0] + 1, Math.min(45, c[1] - 7)], x = m[0] + (to[0] - m[0]) * n, y = m[1] + (to[1] - m[1]) * n; line(d, m[0], m[1], x, y, '#ff6b8f'); rect(d, Math.round(x) - 1, Math.round(y) - 1, 3, 3, '#ff6b8f'); put(d, x - 1, y - 1, '#ffc2d2'); }
      if (f > 2 && f < 8) star(d, 7, 43, f < 4 || f > 6 ? 0 : 1, '#fff8d8'); if (f > 12 && f < 21 && f % 3) for (const i of [-1, 1]) put(d, 4 + i * (6 + f % 3), 46 - f % 3, '#9a94c4'); if (f > 18 && f < 24) for (const i of [-1, 0, 1]) put(d, 4 + i * (f - 17) * 1.6, 46 - (f - 18) * (i ? 1.4 : 2.4), '#cfc8ff');
      if (f === 27 || f === 28 || f === 31) star(d, c[0] - 5, c[1] - 7, f === 28 ? 2 : 1, '#ffffff'); if (f > 37 && f < 43) star(d, 8, 38, f < 39 || f > 41 ? 0 : 1, '#fff1a8'); } },
  give: { group: 'extra', name: 'Puts it down for you', about: 'You can tap it to take it', once: 1, pose: f => ({ hy: Math.round(-1 + 9 * ease(ramp(f, 1, 8)) * (1 - ease(ramp(f, 10, 15)))), hx: -Math.round(3 * ease(ramp(f, 1, 8)) * (1 - ease(ramp(f, 10, 15)))), low: 3 * ease(ramp(f, 1, 8)) * (1 - ease(ramp(f, 10, 15))), eye: f > 12 && f < 40 ? 'happy' : 'open', dy: f > 14 && f < 26 ? -3 * arc((f - 14) / 12) : 0 }), prop: (d, f, P, o) => { { const id = o.item || 'gift', k = ease(ramp(f, 6, 10)); if (k < 1) { const l = layer(), [x, y] = inMouth(l, id, P, f); if (k > 0) ITEMS[id](d, Math.round(x + (11 - x) * k), Math.round(Math.min(47, y + (47 - y) * k)), f); else l.forEach((c, i) => { if (c) d[i] = c; }); } else ITEMS[id](d, 11, 47, f); } if (f > 14 && f < 34) for (const [i, j] of [[-7, -8], [0, -14], [7, -9]]) star(d, 11 + i, 47 + j - 2, f < 17 || f > 31 ? 0 : 1, '#fff'); } },
  art: { group: 'extra', name: 'Paints', stash: 1, about: 'A picture is attached to your message', pose: f => ({ paw: BRUSH(f), hx: 3, lx: -1, ly: 0, mouth: 'blep', fill: x => x < 24 ? kind(f / 9.6) : GREEN }), parts: [(d, f, P, o) => { const l = layer(); line(l, 4, 47, 9, 20, '#c98a3a', 1); line(l, 17, 47, 12, 20, '#c98a3a', 1); stamp(d, l); flat(d, 2, 22, 16, 15, PAPER); const k = f / 48; if (k > .1) rect(d, 3, 32, Math.round(14 * Math.min(1, k * 4)), 4, '#34d399'); if (k > .35) ell(d, 13, 26, 2, 2, GOLD); if (k > .55) poly(d, [[4, 33], [8, 25], [12, 33]], '#a78bfa'); if (k > .8) star(d, 6, 25, 1, '#f472b6'); if (o?.item) ITEMS[o.item](d, 21, 47, f); }, (d, f) => { const [x, y] = BRUSH(f), l = layer(); line(l, x + 2, y + 1, x - 6, y - 2, '#c98a3a', 1); stamp(d, l, { shade: false }); rect(d, x - 8, y - 4, 3, 3, kind(f / 9.6)); }] },
};

/* he takes a prop from behind his back: it travels hidden behind the body, comes out with his paw on it and swings into place */
function slide(dst, src, dx, dy) { dx = Math.round(dx); dy = Math.round(dy); let x0 = W, x1 = 0, y0 = H, y1 = 0; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = src[y * W + x], v = y + dy, u = x + dx; if (c) { x0 = Math.min(x0, u); x1 = Math.max(x1, u); y0 = Math.min(y0, v); y1 = Math.max(y1, v); if (v >= 0 && u >= 0 && u < W && v < FLOOR) dst[v * W + u] = c; } } return [x0, x1, y0, y1]; }
const reach = (d, x0, y0, x1, y1, c) => { const l = layer(); line(l, x0, y0, x1, y1, c, 3); rect(l, Math.round(x1) - 1, Math.round(y1) - 1, 5, 5, c); stamp(d, l); };
function ballOf(a, turn, fill) {
  const l = layer(), cx = 36, cy = 37, r = ((turn % 4) + 4) % 4; ell(l, cx, cy, 9.7, 9.7, 1);
  const c = [[7, -8], [8, 7], [-7, 8], [-8, -7]][r]; ell(l, cx + c[0], cy + c[1], 2.6, 2.6, 1); l.forEach((v, i) => { if (v) l[i] = fill(i % W, Math.floor(i / W)); }); stamp(a, l);
  for (let i = 0; i <= 60; i++) { const g = i / 60 * TAU * 1.35 + r * Math.PI / 2, q = 7.4 - i / 60 * 5.6; put(a, cx + Math.cos(g) * q, cy + Math.sin(g) * q, mix(fill(cx, cy), '#2a1f66', .5)); }
}
/* He rolls up instead of turning into a ball: what sticks out is pulled in round the middle and swings along, the ball closes over it. k: 0 is him, 1 is the ball. */
function curlUp(a, k, turn, fill, way = 1) {
  const cx = 36, cy = 37, src = a.slice(), l = layer(), keep = 1 - .8 * k, R0 = 9.7; a.fill(null);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = x - cx, v = y - cy, r = Math.hypot(u, v), q = r <= R0 ? r : R0 + (r - R0) / keep, g = Math.atan2(v, u) + way * k * 1.5 * Math.min(1, Math.max(0, q - 5) / 14), c = get(src, Math.round(cx + Math.cos(g) * q), Math.round(cy + Math.sin(g) * q));
    if (c && c.length < 9) l[y * W + x] = c;
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = get(l, x, y); if (c) put(a, x, y, c); else if ([[-1, 0], [1, 0], [0, -1], [0, 1]].some(([i, j]) => { const n = get(l, x + i, y + j); return n && n !== EDGE; })) put(a, x, y, EDGE); }
  if (k > .4) { const b = layer(), rr = 13 * (k - .4) / .6 + 3; ballOf(b, turn, fill); b.forEach((c, i) => { if (c && Math.hypot(i % W - cx, Math.floor(i / W) - cy) < rr) a[i] = c; }); }
}
function hatSide(a, x, y, sway) { // the tip flops back and hangs behind the head
  const l = layer(); poly(l, [[x - 4, y - 6], [x - 1, y - 10], [x + 3, y - 13], [x + 8, y - 14.5], [x + 13, y - 12.5], [x + 16, y - 8], [x + 17, y - 3 + sway], [x + 14, y - 3 + sway], [x + 12.5, y - 7], [x + 11, y - 4]], '#e8374a'); stamp(a, l);
  const p = layer(); ell(p, x + 16, y - 1 + sway, 2.4, 2.4, '#ffffff'); stamp(a, p);
  const b = layer(); line(b, x - 5, y - 8, x + 10, y - 6, '#ffffff', 3); stamp(a, b, { thin: b });
}
function hatFront(a, x, y, sway) {
  const l = layer(); poly(l, [[x - 6, y - 7], [x - 4, y - 13], [x, y - 17], [x + 5, y - 17.5], [x + 10, y - 16], [x + 13, y - 12 + sway], [x + 10, y - 11 + sway], [x + 7, y - 12], [x + 7, y - 7]], '#e8374a'); stamp(a, l);
  const p = layer(); ell(p, x + 12, y - 11 + sway, 2.4, 2.4, '#ffffff'); stamp(a, p); const b = layer(); rect(b, x - 6, y - 8, 13, 3, '#ffffff'); stamp(a, b, { thin: b });
}
/* the other hats: s = from the side (the head points left), f = from the front. x, y is the middle of his eye, w sways */
const HATS = {
  santa: { s: hatSide, f: hatFront },
  beanie: { s: (a, x, y, w) => knit(a, [[-4, -7], [-3, -12], [1, -15], [6, -15], [10, -12], [11, -6]], [-5, -8, 11, -6], [4, -18], x, y, w), f: (a, x, y, w) => knit(a, [[-6, -7], [-6, -12], [-3, -15], [3, -15], [6, -12], [6, -7]], [-7, -8, 6, -8], [0, -18], x, y, w) },
  party: { s: (a, x, y, w) => cone(a, [[-3, -7], [6, -19], [10, -6]], [6, -20], x, y, w), f: (a, x, y, w) => cone(a, [[-6, -7], [0, -20], [6, -7]], [0, -21], x, y, w) },
  straw: { s: (a, x, y) => { brimmed(a, x, y, [[-1, -8], [0, -13], [4, -15], [8, -13], [9, -7]], [-9, -7, 16, -5], '#f2cf6b', '#e8507a'); }, f: (a, x, y) => { brimmed(a, x, y, [[-5, -8], [-4, -13], [0, -15], [4, -13], [5, -8]], [-12, -7, 12, -7], '#f2cf6b', '#e8507a'); } },
  top: { s: (a, x, y) => { brimmed(a, x, y, [[-2, -8], [-2, -18], [9, -17], [9, -6]], [-6, -8, 13, -6], '#4a4470', '#fbbf24'); }, f: (a, x, y) => { brimmed(a, x, y, [[-5, -8], [-5, -18], [5, -18], [5, -8]], [-9, -8, 9, -8], '#4a4470', '#fbbf24'); } },
  postcap: { s: (a, x, y) => postcap(a, [[-4, -8], [-6, -12], [-2, -16], [8, -16], [13, -12], [10, -7]], [-4, -8, 10, -7], [[-9, -7], [-3, -9], [3, -8], [2, -7]], 3, x, y), f: (a, x, y) => postcap(a, [[-6, -8], [-9, -12], [-6, -16], [6, -16], [9, -12], [6, -8]], [-6, -8, 6, -8], [[-6, -6], [-5, -7], [5, -7], [6, -6]], 0, x, y) },
  crown: { s: (a, x, y) => crown(a, [[-4, -6], [-5, -13], [-1, -10], [2, -15], [5, -10], [9, -13], [9, -5]], [[-5, -14], [2, -16], [9, -14]], [2, -8], x, y), f: (a, x, y) => crown(a, [[-6, -7], [-7, -14], [-3, -11], [0, -16], [3, -11], [7, -14], [6, -7]], [[-7, -15], [0, -17], [7, -15]], [0, -9], x, y) },
  band: { s: (a, x, y, w, f) => headband(a, x, y, [-5, -8, 8, -6], [9, -5], f), f: (a, x, y, w, f) => headband(a, x, y, [-7, -7, 7, -7], [5, -11], f), sink: 4 }, // these two belong to costumes
  feelers: { s: (a, x, y, w, f) => feelers(a, [[x + 1, y - 7, x - 3, y - 14], [x + 5, y - 7, x + 5, y - 15]], f), f: (a, x, y, w, f) => feelers(a, [[x - 3, y - 7, x - 6, y - 14], [x + 3, y - 7, x + 6, y - 14]], f), sink: 3 },
  bugs: { s: (a, x, y, w, f) => feelers(a, [[x + 1, y - 7, x - 3, y - 14], [x + 5, y - 7, x + 5, y - 15]], f, '#e8374a'), f: (a, x, y, w, f) => feelers(a, [[x - 3, y - 7, x - 6, y - 14], [x + 3, y - 7, x + 6, y - 14]], f, '#e8374a'), sink: 3 },
  hearts: { s: (a, x, y, w, f) => bopper(a, [[x + 1, y - 7, x - 3, y - 15], [x + 5, y - 7, x + 7, y - 15]], [x - 4, y - 7, x + 9, y - 5], f), f: (a, x, y, w, f) => bopper(a, [[x - 4, y - 7, x - 7, y - 15], [x + 4, y - 7, x + 7, y - 15]], [x - 7, y - 7, x + 7, y - 7], f) },
  bunny: { s: (a, x, y, w, f) => bunny(a, x + 1, x + 6, y, [x - 4, y - 7, x + 9, y - 5], w), f: (a, x, y, w, f) => bunny(a, x - 4, x + 4, y, [x - 7, y - 7, x + 7, y - 7], w) },
  toadstool: { s: (a, x, y) => toadstool(a, x + 3, y - 5, -.12), f: (a, x, y) => toadstool(a, x, y - 5, 0) },
  witch: { s: (a, x, y, w) => witch(a, [[-3, -8], [0, -14], [4, -19], [10, -22], [15, -20 + w], [14, -17 + w], [10, -17], [9, -12], [10, -6]], [-9, -8, 16, -5], x, y), f: (a, x, y, w) => witch(a, [[-6, -8], [-4, -14], [-1, -20], [4, -23], [9, -21 + w], [8, -18 + w], [4, -18], [5, -13], [6, -8]], [-13, -7, 13, -7], x, y) },
  wreath: { s: (a, x, y) => wreath(a, [x - 4, y - 9, x + 10, y - 6]), f: (a, x, y) => wreath(a, [x - 7, y - 9, x + 7, y - 9]) },
  // these four belong to costumes
  rocket: { s: (a, x, y, w, f) => rocket(a, x + 3, y - 6, f), f: (a, x, y, w, f) => rocket(a, x, y - 6, f) },
  shell: { s: (a, x, y) => shell(a, x + 3, y - 4, .14), f: (a, x, y) => shell(a, x, y - 5, 0) },
  acorn: { s: (a, x, y) => acorn(a, x + 3, y - 5, .14), f: (a, x, y) => acorn(a, x, y - 5, 0) },
  antlers: { s: (a, x, y, w, f) => antlers(a, [[x + 1, y - 6, -1], [x + 6, y - 5, 1]], f), f: (a, x, y, w, f) => antlers(a, [[x - 4, y - 6, -1], [x + 4, y - 6, 1]], f) },
  prop: { s: (a, x, y, w, f) => propeller(a, x + 3, y, 7, -4, 3, f), f: (a, x, y, w, f) => propeller(a, x, y, 6.5, 0, 0, f) },
};
/* round his neck, under his head: s from the side, f from the front. x, y is the middle of his head; loose ends don't hang up on the roof */
const NECKS = {
  bow: { s: (a, x, y, f, up) => { strap(a, x, y, '#b3243c', 2); ribbon(a, x + 3, Math.min(y + (up ? 7 : 9), FLOOR - 6), up); }, f: (a, x, y, f, up) => ribbon(a, x, Math.min(y + (up ? 7 : 9), FLOOR - 6), up) },
  scarf: {
    s: (a, x, y, f, up) => { if (!up) { const l = layer(), w = Math.round(wave(f)); poly(l, [[x + 5, y + 7], [x + 10, y + 6], [x + 11 + w, y + 14], [x + 6 + w, y + 15]], 1); woolly(a, l, y); } const l = layer(); strapOf(l, x, y, 4); woolly(a, l, y, true); },
    f: (a, x, y, f, up) => { if (!up) { const l = layer(), w = Math.round(wave(f)); poly(l, [[x + 1, y + 9], [x + 6, y + 9], [x + 6 + w, y + 16], [x + 1 + w, y + 16]], 1); woolly(a, l, y); } const l = layer(); rect(l, Math.round(x - 7), Math.round(y + 7), 15, 4, 1); woolly(a, l, y, true); },
  },
  /* the star postie's bag hangs at his side, so it only follows his head a little */
  satchel: { s: (a, x, y) => { strap(a, x, y, '#dc4654', 2); satchel(a, 46 + (x - 28) * .3, 36 + (y - 31) * .4); }, f: (a, x, y) => { const l = layer(); line(l, x - 6, y + 6, x + 8, y + 11, '#dc4654', 2); stamp(a, l, { thin: l }); satchel(a, x + 9, y + 9); } },
  bandana: { s: (a, x, y) => kerchief(a, [[x + 11, y + 1], [x + 9, y + 6], [x + 4, y + 13], [x - 2, y + 7]], x, y), f: (a, x, y) => kerchief(a, [[x - 8, y + 6], [x + 9, y + 6], [x + .5, y + 15]], x, y) },
  lei: { s: (a, x, y) => garland(a, [[x + 11, y + 2], [x + 8, y + 7], [x + 3, y + 10], [x - 2, y + 10]]), f: (a, x, y) => garland(a, [[x - 8, y + 7], [x - 4, y + 11], [x + 1, y + 12], [x + 6, y + 10], [x + 9, y + 6]]) },
  medal: { s: (a, x, y, f, up) => { strap(a, x, y, '#4f8df5', 3); sash(a, x + 1, y + 7, x + 4, y + 10); coin(a, x + 3, Math.min(y + (up ? 10 : 13), FLOOR - 5), f); }, f: (a, x, y, f, up) => { sash(a, x - 6, y + 6, x - 1, y + 10); sash(a, x + 6, y + 6, x + 1, y + 10); coin(a, x, Math.min(y + (up ? 10 : 13), FLOOR - 5), f); } },
};
/* What comes from outside (player/addons.js), worn like his own: { rows, pal, w, h, x, y }, x and y are the spot of it that sits on him. Without a picture it goes again */
const lentOn = (a, x, y, p) => { const l = layer(); p.rows.forEach((r, j) => [...r].forEach((k, i) => { if (p.pal[k]) put(l, Math.round(x) + i - p.x, Math.round(y) + j - p.y, p.pal[k]); })); stamp(a, l, { shade: false }); };
const tailor = {
  bite: ['eat', 'apple'], // what he plays with a snack from outside, and what is drawn in it that it stands in for
  head: (id, p) => { if (p) HATS[id] = { s: (a, x, y) => lentOn(a, x + 3, y - 6, p), f: (a, x, y) => lentOn(a, x, y - 7, p), sink: 3 }; else delete HATS[id]; },
  neck: (id, p) => { if (p) NECKS[id] = { s: (a, x, y) => lentOn(a, x + 3, Math.min(y + 9, FLOOR - 6), p), f: (a, x, y) => lentOn(a, x, Math.min(y + 9, FLOOR - 6), p) }; else delete NECKS[id]; },
};
function neckOn(a, draw, x, y, P, f) { const l = layer(); draw(l, Math.round(x), Math.round(y), f, P.hang2 || P.hang); l.forEach((c, i) => { if (c && i < FLOOR * W) a[i] = c; }); }
const strapOf = (l, x, y, t) => { line(l, x + 9, y, x + 7, y + 5, 1, t); line(l, x + 7, y + 5, x + 1, y + 7, 1, t); };
function strap(a, x, y, c, t) { const l = layer(); strapOf(l, x, y + 1, t); l.forEach((v, i) => { if (v) l[i] = c; }); stamp(a, l, { thin: l }); }
function ribbon(a, x, y, up) {
  const t = layer(); if (!up) { poly(t, [[x - 1, y], [x - 6, y + 6], [x - 2, y + 6], [x, y + 2]], '#b3243c'); poly(t, [[x + 1, y], [x + 6, y + 6], [x + 2, y + 6], [x, y + 2]], '#b3243c'); stamp(a, t); }
  const l = layer(); for (const s of [-1, 1]) for (let i = 1; i < 9; i++) { const h = i > 7 ? 3 : Math.min(4, 1 + Math.ceil(i / 2)); for (let j = -h; j <= h; j++) put(l, x + s * i, y + j, [[4, -1], [6, 2], [7, -2]].some(([p, q]) => p === i && q === j) ? '#fffaf0' : '#e8374a'); } stamp(a, l);
  const k = layer(); rect(k, x - 1, y - 2, 3, 5, '#ff7d8c'); stamp(a, k, { shade: false });
}
function woolly(a, l, y, thin) { l.forEach((v, i) => { if (v) { const r = Math.floor(i / W) - y; l[i] = thin ? Math.floor((i % W) / 3) % 2 ? '#ffd166' : '#ff7a59' : Math.floor(r / 2) % 2 ? '#ffd166' : '#ff7a59'; } }); stamp(a, l, thin ? { thin: l } : {}); }
const sash = (a, x0, y0, x1, y1) => { const l = layer(); line(l, x0, y0, x1, y1, '#4f8df5', 4); line(l, x0 + 1, y0, x1 + 1, y1, '#fffaf0', 1); stamp(a, l, { thin: l }); };
function kerchief(a, pts, x, y) { const l = layer(); poly(l, pts, '#3d6fe0'); l.forEach((v, i) => { if (v && (i % W - x + 60) % 4 === 1 && (Math.floor(i / W) - y + 60) % 4 === 1) l[i] = '#fffaf0'; }); stamp(a, l); }
function coin(a, x, y, f) { const l = layer(); circ(l, x, y, 4.4, '#f5a81c'); circ(l, x, y, 3.2, '#ffd34d'); stamp(a, l); for (const [i, j, w] of [[0, -2, 1], [-2, -1, 5], [-1, 0, 3], [-1, 1, 1], [1, 1, 1]]) rect(a, x + i, y + j, w, 1, '#b86a10'); put(a, x - 2, y - 3, '#fff3c4'); put(a, x - 3, y - 2, '#fff3c4'); if (f % 48 < 5) { put(a, x + 3, y - 4, '#ffffff'); put(a, x + 4, y - 3, '#ffffff'); } }
function headband(a, x, y, b, knot, f) {
  const t = layer(), w = Math.round(1.4 * wave(f, 2)); line(t, x + knot[0], y + knot[1], x + knot[0] + 6, y + knot[1] - 2 + w, '#c22a40', 2); line(t, x + knot[0], y + knot[1], x + knot[0] + 6, y + knot[1] + 3 + w, '#c22a40', 2); stamp(a, t, { thin: t });
  const l = layer(); line(l, x + b[0], y + b[1], x + b[2], y + b[3], '#e8374a', 3); stamp(a, l, { thin: l });
}
function feelers(a, two, f, c = '#ffd166') { const w = Math.round(wave(f, 2)); for (const [x0, y0, x1, y1] of two) { const l = layer(); line(l, x0, y0, x1 + w, y1, '#4a4266', 1); stamp(a, l, { shade: false }); const b = layer(); circ(b, x1 + w, y1, 2, c); stamp(a, b); } }
const band = (a, b, c, t = 2) => { const l = layer(); line(l, b[0], b[1], b[2], b[3], c, t); stamp(a, l, { thin: l }); };
/* two hearts on springs */
function bopper(a, two, b, f) {
  two.forEach(([x0, y0, x1, y1], n) => { const w = Math.round(1.3 * wave(f, 2, n * .2)); const s = layer(), n1 = y0 - y1 - 2; for (let i = 0; i <= n1; i++) rect(s, x0 + (x1 + w - x0) * i / n1, y0 - i, 1 + i % 2, 1, i % 2 ? '#ffd0e0' : '#ff8fb1'); stamp(a, s, { shade: false });
    const l = layer(); art(l, x1 + w - 3, y1 - 3, ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], { '#': '#ff4f86' }); stamp(a, l); rect(a, x1 + w - 2, y1 - 2, 2, 1, '#ffd0e0'); });
  band(a, b, '#ff8fb1');
}
/* the far ear stands, the near one has a fold in it */
function bunny(a, x1, x2, y, b, w) {
  const c = '#fbf5ea', ear = (x, lean) => { const l = layer(); for (let j = 0; j < 14; j++) { const r = j < 2 ? 1.6 : j > 11 ? 1.2 : 2.6, m = x + lean * j / 13; for (let i = -3; i <= 3; i++) if (Math.abs(i) <= r) put(l, m + i, y - 7 - j, c); } stamp(a, l); for (let j = 2; j < 10; j++) rect(a, Math.round(x + lean * j / 13) - (j > 7 ? 0 : 1), Math.round(y - 7 - j), j > 7 ? 1 : 2, 1, '#ff9fbd'); };
  ear(x1, -2);
  const l = layer(); for (let j = 0; j < 8; j++) for (let i = -2; i <= 2; i++) put(l, x2 + i + j * .2, y - 7 - j, c); ell(l, x2 + 5, y - 12.5 + w * .6, 4.6, 2.6, c); stamp(a, l); for (let j = 1; j < 6; j++) rect(a, Math.round(x2 + j * .2) - 1, Math.round(y - 7 - j), 2, 1, '#ff9fbd'); rect(a, Math.round(x2 + 5), Math.round(y - 12 + w * .6), 3, 1, '#ff9fbd');
  band(a, b, '#a78bfa');
}
function toadstool(a, cx, y, tilt) {
  const l = layer(), g = layer(), low = x => y + (x - cx) * -tilt; cx = Math.round(cx);
  for (let x = cx - 13; x <= cx + 13; x++) { const u = (x - cx) / 13.4, h = 11.5 * Math.sqrt(1 - u * u); for (let j = 0; j < h; j++) put(l, x, low(x) - 2 - j, '#f04a55'); if (Math.abs(x - cx) < 11) rect(g, x, Math.round(low(x)) - 1, 1, 2, (x - cx) % 3 ? '#fbf5ea' : '#d9cdb8'); }
  stamp(a, g, { shade: false }); stamp(a, l);
  for (const [i, j, r] of [[-7, -5, 1.6], [-1, -9, 2], [6, -6, 2], [0, -3, 1], [11, -3, .8], [-11, -3, .8]]) { const q = layer(); circ(q, cx + i, low(cx + i) + j - 1, r, '#fffaf0'); q.forEach((c, i) => { if (c && l[i]) a[i] = c; }); }
}
const STAR = (a, x, y) => ['..w..', 'wyyyy', '.yyy.', 'yy.yy'].forEach((r, j) => [...r].forEach((k, i) => { if (k !== '.') put(a, Math.round(x) - 2 + i, Math.round(y) - 2 + j, k === 'w' ? '#fff0b0' : '#ffc83d'); }));
/* the star postie: a blue cap, and a red bag with a letter in it (x, y: the middle of its upper edge) */
function postcap(a, top, band, peak, mid, x, y) {
  const l = layer(); poly(l, top.map(([i, j]) => [x + i, y + j]), '#3b52b0'); stamp(a, l); const b = layer(); line(b, x + band[0], y + band[1], x + band[2], y + band[3], '#dc4654', 2); stamp(a, b, { thin: b });
  const p = layer(); poly(p, peak.map(([i, j]) => [x + i, y + j]), '#34333f'); line(p, x + peak[0][0], y + peak[0][1], x + peak[3][0], y + peak[3][1], '#34333f', 1); stamp(a, p, { shade: false }); STAR(a, x + mid, y - 12);
}
function satchel(a, x, y) {
  x = Math.round(x); y = Math.round(y); const l = layer(); rect(l, x - 2, y - 3, 6, 4, '#ffffff'); stamp(a, l, { shade: false }); const b = layer(); rect(b, x - 5, y, 12, 8, '#dc4654'); stamp(a, b); rect(a, x - 4, y + 4, 10, 1, '#a82438'); STAR(a, x + 1, y + 4);
}
function witch(a, top, b, x, y) {
  brimmed(a, x, y, top, b, '#5a3f9e', '#ff9a3c'); const k = layer(), m = Math.round(x + (b[0] + b[2]) / 2), n = Math.round(y + (b[1] + b[3]) / 2) - 4; rect(k, m - 1, n, 4, 3, '#ffd84d'); k.forEach((c, i) => { if (c) a[i] = c; }); put(a, m, n + 1, '#5a3f9e'); put(a, m + 1, n + 1, '#5a3f9e');
}
const PETALS = ['#ff8fb1', '#ffffff', '#ffd84d', '#b48cff', '#ff8a5c'];
/* a flower of five pixels, all of them one shape with their outline round it */
function blossoms(a, at, from = 0) {
  const l = layer(); at.forEach(([x, y], n) => { x = Math.round(x); y = Math.round(y); const c = PETALS[(n + from) % 5]; for (const [i, j] of [[0, -1], [-1, 0], [1, 0], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1]]) put(l, x + i, y + j, i && j ? mix(c, '#7a4a8c', .18) : c); put(l, x, y, c === '#ffd84d' ? '#c9722a' : '#ffc94d'); });
  stamp(a, l, { shade: false });
}
function wreath(a, b) {
  const at = k => [b[0] + (b[2] - b[0]) * k, b[1] + (b[3] - b[1]) * k], g = layer(); line(g, b[0], b[1], b[2], b[3], '#3f9e4d', 3); for (const [k, i, j] of [[0, -3, 1], [0, -2, -2], [.3, 0, -5], [.7, 0, -6], [1, 3, 0], [1, 3, -3]]) { const [x, y] = at(k); line(g, x, y, x + i, y + j, '#6cc95f', 2); } stamp(a, g, { thin: g });
  garland(a, [.02, .34, .66, .98].map((k, n) => { const [x, y] = at(k); return [x, y - (n % 3 ? 3 : 1)]; }), 1);
}
/* big flowers in a row, five petals each */
function garland(a, at, from = 0) {
  at.forEach(([x, y], n) => { x = Math.round(x); y = Math.min(Math.round(y), FLOOR - 4); const l = layer(), c = PETALS[(n + from) % 5], m = mix(c, '#7a4a8c', .28); for (const [i, j] of [[0, -2], [-2, 0], [2, 0], [0, 2]]) { put(l, x + i, y + j, c); put(l, x + i / 2, y + j / 2, c); } for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) put(l, x + i, y + j, j > 0 ? m : c); for (const [i, j] of [[-1, -2], [2, -1], [1, 2], [-2, 1]]) put(l, x + i, y + j, m); rect(l, x, y, 1, 1, c === '#ffd84d' ? '#c9722a' : '#ffc94d'); stamp(a, l, { shade: false }); });
}
function rocket(a, x, y, f) {
  x = Math.round(x); const u = Math.floor(f / 3) % 2, fire = layer(); poly(fire, [[x - 2, y - 2], [x + 2, y - 2], [x + 1, y + 1 + u], [x - 1, y + 1 + u]], '#ff9a3c'); stamp(a, fire, { shade: false }); put(a, x, y - 1, '#fff3a8');
  const l = layer(); poly(l, [[x - 7, y - 2], [x - 6, y - 5], [x - 3, y - 9], [x + 3, y - 9], [x + 6, y - 5], [x + 7, y - 2], [x + 4, y - 4], [x - 4, y - 4]], '#f04a55'); stamp(a, l); const b = layer(); rect(b, x - 2, y - 13, 5, 11, '#fbf5ea'); stamp(a, b); const t = layer(); poly(t, [[x - 3, y - 13], [x, y - 19], [x + 3, y - 13]], '#f04a55'); stamp(a, t); rect(a, x - 1, y - 11, 3, 3, '#4f8df5'); put(a, x - 1, y - 11, '#cfe4ff');
}
/* half an egg, with a jagged edge where it broke */
function shell(a, cx, y, tilt) {
  const l = layer(); cx = Math.round(cx); for (let x = cx - 9; x <= cx + 9; x++) { const u = (x - cx) / 9.4, h = 12 * Math.sqrt(1 - u * u), low = y + (x - cx) * tilt - [0, 1, 2, 1][(x - cx + 40) % 4]; for (let j = Math.round(y - h); j <= low; j++) put(l, x, j, '#fffaf0'); }
  for (const [i, j, c] of [[-5, -4, '#ff9fbd'], [0, -8, '#7fd6e8'], [5, -5, '#b48cff'], [0, -3, '#ffd166']]) for (const [p, q] of [[0, 0], [1, 0], [0, 1], [1, 1]]) if (get(l, cx + i + p, Math.round(y) + j + q)) put(l, cx + i + p, Math.round(y) + j + q, c);
  stamp(a, l);
}
function acorn(a, cx, y, tilt) {
  const l = layer(); cx = Math.round(cx); for (let x = cx - 10; x <= cx + 10; x++) { const u = (x - cx) / 10.4, h = 8.5 * Math.sqrt(1 - u * u), low = Math.round(y + (x - cx) * tilt); for (let j = Math.round(low - h); j <= low; j++) put(l, x, j, (x + (low - j) + 60) % 4 === 0 || (x - (low - j) + 60) % 4 === 0 ? '#7a4a24' : '#a8703a'); }
  const s = layer(); line(s, cx, y - 9, cx + 2, y - 13, '#7a4a24', 2); stamp(a, s, { shade: false }); stamp(a, l); const v = layer(); poly(v, [[cx + 3, y - 11], [cx + 7, y - 15], [cx + 12, y - 14], [cx + 8, y - 10]], '#ff9a3c'); stamp(a, v); line(a, cx + 4, y - 11, cx + 9, y - 13, '#c9502a');
}
/* a string of lights is caught in them */
function antlers(a, two, f) {
  const l = layer(); for (const [x, y, s] of two) { line(l, x, y, x + s * 3, y - 8, '#d9a566', 2); line(l, x + s * 3, y - 8, x + s * 2, y - 14, '#d9a566', 2); line(l, x + s * 2, y - 6, x + s * 7, y - 10, '#d9a566', 2); line(l, x + s * 7, y - 10, x + s * 7, y - 13, '#d9a566', 1); } stamp(a, l, { thin: l });
  two.forEach(([x, y, s], m) => [[2, -5], [6, -9], [3, -11]].forEach(([i, j], n) => { const on = (Math.floor(f / 8) + n + m) % 3, c = ['#ff5a5a', '#ffd84d', '#5ac8ff'][(n + m) % 3]; rect(a, Math.round(x + s * i), Math.round(y + j), 2, 2, on ? c : mix(c, '#3a2f5c', .5)); }));
}
/* what he looks through: at = the middle of each eye. ear: where the arm of the frame ends when you see him from the side */
const RIM = { shades: '#ff7a59', stars: '#ffc94d', hearts: '#ff4f86' };
function specs(a, o, eyes, ear) {
  const kind = SUIT?.specs || o.face; if (!kind) return;
  if (ear !== undefined && kind !== 'shades') { /* a star or a heart covers the arm of the frame from the side */ } else if (ear !== undefined) { const [x, y] = eyes[0], l = layer(); line(l, x + 5, y - 1, ear, y - 2, RIM[kind], 1); stamp(a, l, { shade: false }); } else { const [p, q] = eyes, l = layer(); line(l, p[0] + 5, p[1] - 1, q[0] - 5, q[1] - 1, RIM[kind], 1); stamp(a, l, { shade: false }); }
  for (const [ex, ey] of eyes) {
    const x = Math.round(ex), y = Math.round(ey);
    if (kind === 'shades') { // you still see where he looks
      const l = layer(); for (let j = -5; j <= 5; j++) for (let i = -6; i <= 6; i++) if (Math.abs(i) + Math.max(0, j) <= 7 && j < 5 && j > -5) { if (j === -4 || Math.abs(i) === 6 || Math.abs(i) + Math.max(0, j) === 7 || j === 4) put(l, x + i, y + j, '#ff7a59'); else put(a, x + i, y + j, mix(get(a, x + i, y + j) || INK, '#2b1f5c', .68)); }
      stamp(a, l, { shade: false, ink: false }); line(a, x - 3, y, x - 1, y - 2, '#b9b2e6'); put(a, x + 1, y - 2, '#b9b2e6');
    } else if (kind === 'hearts') {
      const l = layer(), inside = (i, j) => { const u = Math.abs(i) / 8.6, v = -(j - 1) / 8.2, q = u * u + v * v - .62; return q * q * q - u * u * v * v * v * 1.5 < 0; };
      for (let j = -10; j <= 10; j++) for (let i = -9; i <= 9; i++) if (inside(i, j) && Math.hypot(i, j) > 4.4) put(l, x + i, y + j, '#ff4f86');
      stamp(a, l, { thin: l }); put(a, x - 5, y - 4, '#ffd0e0'); put(a, x - 4, y - 5, '#ffd0e0');
    } else { // a star round each eye
      const l = layer(); for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const d = Math.hypot(i, j), g = Math.atan2(i, -j) / TAU * 5, v = Math.abs(g - Math.round(g)) * 2, r = 9.4 - 4 * v ** .8; if (d <= r && d > 4.4) put(l, x + i, y + j, '#ffc94d'); }
      stamp(a, l, { thin: l }); put(a, x - 1, y - 7, '#ffffff'); put(a, x + 6, y - 2, '#fff3cf');
    }
  }
}
const flower = (x, y, dots, c, m) => { for (const [i, j] of dots) { const u = x - i, v = y - j; if (!u && !v) return m; if (Math.abs(u) + Math.abs(v) === 1) return c; } };
const near = (x, y, dots, r = 1.6) => dots.some(([i, j]) => Math.hypot(x - i, y - j) <= r);
/* costumes: what covers him (fill), what is behind his back, what shows of his face. skin: his own skin shows round his eyes, so his eyelids are skin too. mask: only an open mouth is seen */
const SUITS = {
  spider: { fill: (x, y, q = {}) => WEB(x, y, q.k === 'head'), mask: true, eye: 'mask' },
  ninja: { fill: (x, y) => y > 44 ? '#453f72' : '#625b98', mask: true, skin: true, hat: 'band', face: (a, h, x, y, w) => { for (let j = -4; j <= 3; j++) for (let i = -Math.ceil(w); i <= w; i++) if ((i / w) ** 2 + (j / 4.6) ** 2 <= 1 && get(h, Math.round(x + i), Math.round(y + j)) && get(h, Math.round(x + i) + Math.sign(i), Math.round(y + j))) put(a, x + i, y + j, GREEN); } },
  bee: { fill: (x, y, q = {}) => y > 44 || (q.k === 'head' || q.k === 'sleeve' || q.k === 'arm' ? false : q.k === 'belly' ? Math.floor((y - (q.y || 0)) / 3) % 2 === 1 : q.k === 'ball' ? Math.floor((x - 24) / 4) % 2 === 0 : x > 35 && Math.floor((x - 36) / 4) % 2 === 0) ? '#4a4266' : '#ffc94d', hat: 'feelers', back: (a, x, y, f, front) => { const u = f % 4 < 2 ? 1 : 0; for (const [i, j] of front ? [[-13, -1], [13, -1]] : [[6, -7], [1, -8]]) { const l = layer(); ell(l, x + i, y + j - u, front ? 6 : 3.6, front ? 4 : 6.4, '#d8efff'); stamp(a, l); } } },
  // wings, and the hearts on his head
  cupid: { fill: () => GREEN, bare: true, hat: 'hearts', back: (a, x, y, f, front) => { const u = wave(f, 2) > .2 ? 1 : 0; for (const s of front ? [-1, 1] : [1]) { const l = layer(), m = front ? s * 7 : 1, p = pts => pts.map(([i, j]) => [x + m + s * i, y + j - (i > 4 ? u : 0)]);
    poly(l, p([[0, 1], [0, -5], [4, -11], [11, -14], [14, -13], [13, -10], [14, -8], [11, -6], [12, -4], [8, -2], [8, 0], [4, 2]]), '#ffffff'); stamp(a, l); for (const [i, j] of [[4, -6], [5, -6], [7, -7], [8, -8], [4, -2], [5, -3], [7, -4]]) put(a, x + m + s * i, y + j - (i > 4 ? u : 0), '#c9d4f5'); } } },
  ladybird: { smooth: true, skin: true, hat: 'bugs', fill: (x, y, q = {}) => q.k === 'head' || q.k === 'leg' || q.k === 'arm' || q.k === 'sleeve' || q.k === 'belly' ? '#4a4266' : q.k === 'ball' ? near(x, y, [[31, 32], [40, 31], [36, 38], [29, 40], [43, 39]], 1.9) ? '#4a4266' : '#f04a4a' : near(x, y - q.y, [[36, 31], [40.5, 33.5], [45, 32], [37, 37]], 1.7) || q.tail && near(x, y - q.y, [[51, 38], [58, 37], [63, 31], [58, 24.5], [51.5, 27]], 1.2) ? '#4a4266' : '#f04a4a',
    face: (a, h, x, y, w) => { for (let j = -4; j <= 4; j++) for (let i = -Math.ceil(w); i <= w; i++) if ((i / w) ** 2 + (j / 5) ** 2 <= 1 && get(h, Math.round(x + i), Math.round(y + j)) && get(h, Math.round(x + i) + Math.sign(i), Math.round(y + j))) put(a, x + i, y + j, GREEN); },
    back: (a, x, y, f, front) => { if (!front) return; const l = layer(); ell(l, x, y, 16, 10, '#f04a4a'); stamp(a, l); for (const s of [-1, 1]) for (const [i, j] of [[12, -3], [13, 3]]) { const q = layer(); circ(q, x + s * i, y + j, 1.4, '#4a4266'); q.forEach((c, i) => { if (c && l[i]) a[i] = c; }); } } },
  summer: { smooth: true, specs: 'shades', bare: false, fill: (x, y, q = {}) => { if (q.k === 'sleeve' ? y > 43 : q.k === 'leg' ? q.x > 36 || y > 40 + q.y : q.k !== 'sleeve' && q.k !== 'body' && q.k !== 'belly' && q.k !== 'ball' || q.tail?.[Math.floor(y) * W + Math.floor(x)] && (q.k !== 'body' || x > 47)) return GREEN; return flower(Math.floor(x), Math.floor(y) - (q.y || 0), [[32, 34], [38, 31], [36, 38], [43, 34], [41, 40], [46, 30], [27, 39], [38, 44], [47, 39]], '#ffffff', '#ffc94d') || '#1fb6d6'; },
    over: (a, x, y, pts, front) => { if (front === 'belly') { const l = layer(); for (let j = 36; j < 48; j++) for (let i = 30 - (j > 42 ? 1 : 0); i <= 34 + (j > 42 ? 1 : 0); i++) if (get(a, i, j)) put(a, i, j, i === 30 - (j > 42 ? 1 : 0) || i === 34 + (j > 42 ? 1 : 0) ? '#148aa6' : mix(GREEN, '#fff3c4', .75)); } } },
  // the night sky with fireworks in it, and the tip of his tail is a sparkler
  fireworks: { smooth: true, hat: 'rocket', fill: (x, y, q = {}) => { const v = y - (q.y || 0); for (const [i, j, c] of SKY[q.k === 'head' ? 'head' : q.k === 'belly' || q.k === 'sleeve' ? 'belly' : q.tail && x > 48 ? 'tail' : 'body']) { const u = Math.round(x - i), w = Math.round(v - j), n = Math.max(Math.abs(u), Math.abs(w)); if (!n) return '#ffffff'; if (n === 1 && (!u || !w)) return mix(c, '#ffffff', .5); if (n < 4 && (!u || !w) && n > 1 || n === 2 && Math.abs(u) === Math.abs(w)) return c; } return '#3a3a86'; },
    over: (a, x, y, pts, front, f) => { if (front === 'belly' || !pts?.length) return; const [u, v] = pts[pts.length - 1].map(Math.round), k = Math.floor(f / 2) % 4; for (let n = 0; n < 8; n++) { const g = n * TAU / 8 + k * .4, r = 3 + (n + k) % 3; put(a, u + Math.cos(g) * r, v + Math.sin(g) * r, ['#ffd84d', '#ffffff', '#ff9a3c'][(n + k) % 3]); } rect(a, u - 1, v - 1, 2, 2, '#fffbe0'); } },
  // half of his egg is still on his head
  hatched: { smooth: true, bare: false, hat: 'shell', fill: (x, y, q = {}) => (q.k === 'leg' || q.k === 'sleeve' || q.k === 'arm') && y > 44 ? '#ff9a3c' : q.k === 'belly' ? '#fff0a8' : '#ffd84d',
    face: (a, h, x, y, w) => { const l = layer(); if (w > 10) poly(l, [[x - 3, y + 2], [x + 3, y + 2], [x + 2, y + 4], [x, y + 5], [x - 2, y + 4]], '#ff9a3c'); else poly(l, [[x - 7, y - 1], [x - 7, y + 3], [x - 12, y + 2]], '#ff9a3c'); stamp(a, l, { shade: false }); },
    back: (a, x, y, f, front) => { const u = wave(f, 2) > .2 ? 1 : 0; for (const s of front ? [-1, 1] : [1]) { const l = layer(), m = x + (front ? s * 9 : 0); poly(l, [[0, 2], [0, -4], [5, -8 - u], [9, -7 - u], [8, -4 - u], [10, -3], [7, 0], [8, 2], [4, 4]].map(([i, j]) => [m + s * i, y + j]), '#ffc233'); stamp(a, l); } } },
  // he hides in a heap of leaves, or he is one
  autumn: { smooth: true, bare: false, hat: 'acorn', fill: (x, y, q = {}) => { const v = y - (q.y || 0), cx = Math.floor(x / 5), cy = Math.floor(v / 5); let b = 99, b2 = 99, c = 0; for (let j = cy - 1; j <= cy + 1; j++) for (let i = cx - 1; i <= cx + 1; i++) { const h = ((i * 73 + j * 151 + 9999) * 37) % 97, d = Math.hypot(x - (i + .2 + h % 7 / 10) * 5, v - (j + .2 + h % 5 / 7) * 5); if (d < b) { b2 = b; b = d; c = h % 4; } else if (d < b2) b2 = d; } const leaf = ['#e8622e', '#f2a63b', '#c93f35', '#ffcf4a'][c]; return b2 - b < .7 ? mix(leaf, '#6b2f1c', .4) : leaf; } },
  reindeer: { smooth: true, bare: false, hat: 'antlers', fill: (x, y, q = {}) => (q.k === 'leg' || q.k === 'sleeve' || q.k === 'arm') && y > 44 ? '#5c3a2a' : q.k === 'belly' ? '#f0d9b5' : q.k === 'body' && near(x, y - (q.y || 0), [[37, 32], [42, 30], [41, 35], [46, 33]], .8) ? '#f0d9b5' : '#b5753f',
    face: (a, h, x, y, w, f) => { const l = layer(), [i, j] = w > 10 ? [x, y + 1] : [x - 8, y - 1]; circ(l, i, j, 2.4, '#ff3b4e'); stamp(a, l); put(a, i - 1, j - 1, '#ffd0d4'); } },
  // bones on a dark suit, and a skull with his own eyes in it
  bones: { smooth: true, mask: true, fill: (x, y, q = {}) => q.k === 'head' || q.k === 'ball' && Math.abs(Math.hypot(x - 36, y - 37) - 6.4) < 1.6 && Math.floor((Math.atan2(y - 37, x - 36) / TAU + 1) * 14) % 2 ? BONE : '#56509a',
    leg: (a, x, x1, y0, y1) => { for (let j = 0; j < 3; j++) put(a, x1 + 1, y1 - 2 + j, BONE); put(a, x1 - 1, y1 + 1, BONE); put(a, x1 + 1, y1 + 1, BONE); put(a, x1 + 3, y1 + 1, BONE); },
    over: (a, x, y, pts, front) => { if (front !== 'belly') for (let n = 0, i = front ? 34 : 60; i < pts.length - 4; i += front ? 13 : 12, n++) { const [u, v] = pts[i]; rect(a, Math.round(u - 1), Math.round(v - 1), n > 7 ? 1 : 2, n > 7 ? 1 : 2, BONE); }
      if (front === 'belly') { line(a, 32, 37, 32, 45, BONE); for (const [j, w] of [[39, 4], [41, 5], [43, 4]]) rect(a, 32 - w, j, 2 * w + 1, 1, BONE); }
      if (!front) { line(a, 34, 31 + y, 47, 33 + y, BONE); for (const [i, h] of [[36, 5], [39, 5], [42, 4]]) { line(a, i, 32 + y, i + 1, 31 + y + h, BONE); put(a, i, 32 + y + h, BONE); } } },
    face: (a, h, x, y, w) => { const e = w > 10 ? [[x - w + 6, y - 1], [x + w - 6, y - 1]] : [[x, y - 1]]; for (const [i, j] of e) { const l = layer(); circ(l, i, j, 5.6, '#3a3354'); l.forEach((c, n) => { if (c && h[n]) a[n] = c; }); }
      const m = w > 10 ? [x - 4, x + 4, y + 6] : [x - 7, x + 3, y + 4]; if (w > 10) { put(a, x - 1, y + 2, '#3a3354'); put(a, x + 1, y + 2, '#3a3354'); } for (let i = Math.round(m[0]); i <= m[1]; i++) { put(a, i, m[2], '#3a3354'); if ((i - Math.round(m[0])) % 2) put(a, i, m[2] + 1, '#3a3354'), put(a, i, m[2] - 1, '#3a3354'); } } },
};
const BONE = '#f4efe2';
const SKY = { head: [[29, 31, '#5fe3c8']], belly: [[32, 41, '#ffd84d']], tail: [[55, 38, '#ffd84d'], [63, 28, '#ff7fae']], body: [[40, 34, '#ff7fae']] };
const AGENT = (x, y) => y > 36 || x > 35 ? '#4b4870' : SKIN(x, y), BUCKLE = d => flat(d, 35, 31, 9, 3, GOLD); // what he wears on the wire
const SPIDER = new Set(['hero', 'egg-spider', 'egg-spin', 'egg-land']), OWN_SUIT = new Set([...SPIDER, 'egg-wire', 'egg-cut', 'egg-cut-end']); // here he plays somebody else
const look = e => SUIT?.eye && ['open', 'half', 'wide', 'angry'].includes(e) ? SUIT.eye : e, hushed = m => !!SUIT?.mask && !['open', 'yawn', 'blep', 'grit'].includes(m);
/* a hat that would go through the floor, or out of the picture, is squashed until it fits; `top` is the last row that is free */
function putHat(a, hat, x, y, sway, f, top, press) { // press: another hat comes down on it
  x = Math.round(x); y = Math.round(y); // between two pixels its shape would change while he moves
  const up = Math.max(0, Math.min(22, Math.floor(H - 8 - y))), l = layer(); hat(l, x, y + up, sway, f);
  let t = l.findIndex(Boolean); if (t < 0) return; t = Math.floor(t / W) - up; const base = Math.round(y - 5), low = Math.max(0, top, press ? Math.round(t + (base - 2 - t) * press) : 0);
  for (let r = low; r < H; r++) { const from = r >= base || t >= low ? r : Math.round(t + (r - low) * (base - t) / Math.max(1, base - low)); if (from + up < H) for (let i = 0; i < W; i++) { const c = get(l, i, from + up); if (c) put(a, i, r, c); } }
}
const moved = (pts, x, y) => pts.map(([i, j]) => [x + i, y + j]);
function knit(a, dome, b, pom, x, y, w) { // stripes go round the wool, the pompom wobbles
  const l = layer(); poly(l, moved(dome, x, y), 1); l.forEach((v, i) => { if (v) l[i] = Math.floor((Math.floor(i / W) - Math.round(y) + 60) / 2) % 2 ? '#4f8df5' : '#ffd166'; }); stamp(a, l);
  const p = layer(); circ(p, x + pom[0] + w * .4, y + pom[1], 2, '#fffaf0'); stamp(a, p); const r = layer(); line(r, x + b[0], y + b[1], x + b[2], y + b[3], '#fffaf0', 3); stamp(a, r, { thin: r });
}
function cone(a, pts, tip, x, y, w) {
  const l = layer(); poly(l, moved(pts, x, y), 1); l.forEach((v, i) => { if (v) l[i] = Math.floor((i % W - Math.round(x) + Math.floor(i / W) - Math.round(y) + 90) / 3) % 3 ? '#a78bfa' : '#ffd166'; }); stamp(a, l);
  const p = layer(); circ(p, x + tip[0] + w * .4, y + tip[1], 1.6, '#ff6b9d'); stamp(a, p);
}
function brimmed(a, x, y, top, b, c, band) {
  const l = layer(); poly(l, moved(top, x, y), c); stamp(a, l);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (get(l, i, j)) { const at = y + b[1] + (b[3] - b[1]) * (i - x - b[0]) / (b[2] - b[0]) - j; if (at >= 2 && at < 4.5) put(a, i, j, band); }
  const r = layer(); line(r, x + b[0], y + b[1], x + b[2], y + b[3], c, 2); stamp(a, r, { thin: r });
}
function crown(a, pts, tips, gem, x, y) {
  const l = layer(); poly(l, moved(pts, x, y), '#fbbf24'); stamp(a, l); for (const [i, j] of tips) { const t = layer(); rect(t, Math.round(x + i), Math.round(y + j), 2, 2, '#fff3c4'); stamp(a, t, { shade: false }); }
  rect(a, Math.round(x + gem[0]), Math.round(y + gem[1]) - 1, 2, 2, '#e8374a');
}
function propeller(a, x, y, r, peak, tilt, f) { // the little propeller turns slowly
  const l = layer(); poly(l, moved([[-r, -7], [-r + 1, -11], [-3, -14], [3, -14], [r - 1, -11], [r, -7 + tilt / 2]], x, y), 1); l.forEach((v, i) => { if (v) { const q = (i % W - x + r) / (2 * r); l[i] = q < .33 ? '#ff6b6b' : q < .67 ? '#ffd166' : '#4f8df5'; } }); stamp(a, l);
  const p = layer(); if (peak) line(p, x - r - 5, y - 6, x - r + 5, y - 7, '#34a0f0', 2); else line(p, x - r - 1, y - 7, x + r, y - 7, '#34a0f0', 2); stamp(a, p, { thin: p });
  const m = layer(), n = [6, 4, 1, 4][Math.floor((f || 0) / 3) % 4]; rect(m, Math.round(x), Math.round(y - 17), 1, 3, '#cfc8ff'); rect(m, Math.round(x - n), Math.round(y - 18), 2 * n + 1, 1, '#ff6b9d'); stamp(a, m, { shade: false });
}
/* he looks at the pointer all the time in FOLLOW, and glances at it now and then in GLANCE */
const FOLLOW = new Set('idle-calm idle-sway idle-front look walk sneak carry hold peek hang hang-walk hang-tap hang-front hang-wave hang-gum hang-dangle hang-stretch wait-sign wait-wave wait-hop hello gum done-card done-cheer long-music stuck-shrug fish-huff drag-paddle float jump tap-hearts tap-nuzzle tickle-giggle snowman munch cap-off'.split(' '));
const GLANCE = new Set('work-laptop work-pencil search-glass search-book build-blocks build-hammer long-coffee fishing art tidy-sweep hang-read think-colours'.split(' '));
const DITHER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], CLOSED = new Set(['shut', 'sleep', 'happy', 'cross']);
/* from pose q to pose p: k goes 0 to 1. Turning to face you goes through a three-quarter view, going up or down through a ball. */
function blend(q, p, k, up) {
  const e = k * k * (3 - 2 * k), was = q.fill, will = p.fill || SKIN, hang = !!(p.hang || up), out = { ...p };
  const fill = (x, y) => mix(was(x, y), will(x, y), e), tuck = { lx: 0, ly: 0, eye: 'shut', mouth: 'dot', low: 5, hy: 8, uncurl: 0 };
  const rolled = n => ({ ...tuck, ball: n, hang: p.hang, air: true, dy: p.dy, fill });
  const turned = !!q.hang !== hang || !!q.onBack !== !!p.onBack, off = q.hang && !hang ? -20 : !q.hang && hang && !up ? 20 : 0; // on the roof, or on his back: he rolls up the old way round and unrolls the new way round
  if (turned && !up && !p.turn) {
    const own = n => ({ ...q, hang2: q.hang, air: q.air || q.hang, cap: p.cap, helmet: undefined, phones: undefined, glasses: undefined, paw: undefined, pawL: undefined, pawR: undefined, tailTo: undefined, walk: undefined, eye: n > .3 ? 'shut' : q.eye, roll: Math.min(.95, n), rollTo: p.ball || 0, fill });
    const round = (n, dy) => ({ ...tuck, ball: n, air: true, dy, fill });
    if (p.ball !== undefined) return k < .55 ? own(k / .55) : round(p.ball, (p.dy || 0) + off * (1 - ramp(k, .55, 1)));
    if (q.ball !== undefined) { if (k < .4) return round(q.ball + Math.floor(k * 10), (q.dy || 0) - off * ramp(k, 0, .4)); return { ...out, fill, eye: k < .7 ? 'shut' : p.eye, roll: .95 * (1 - ramp(k, .4, 1)), rollTo: 0 }; }
    if (k < .5) { const z = own(k * 2); return { ...z, dy: (q.dy || 0) - (q.hang ? -1 : 1) * Math.abs(off) / 2 * ramp(k, .3, .5) }; }
    return { ...out, fill, eye: k < .75 ? 'shut' : p.eye, dy: (p.dy || 0) + off / 2 * (1 - ramp(k, .5, .7)), roll: .95 * (1 - ramp(k, .5, 1)), rollTo: 0 };
  }
  if (p.ball !== undefined) { if (q.ball !== undefined || k > .5 || q.hang !== hang) return { ...out, fill }; return blend({ ...q, fill: was }, { ...tuck, front: q.front, hy: q.front ? 4 : 8, hang: p.hang, air: true, fill: will, roll: .9, rollTo: p.ball }, k * 2, up); }
  if (q.hang !== hang && k < .5) return rolled(Math.floor(k * 8));
  if (q.ball !== undefined || q.hang !== hang) q = { ...tuck, front: p.front, hy: p.front ? 4 : 8, low: p.front ? 0 : 5, roll: .9, rollTo: q.ball || 0, ...(q.ball !== undefined && q.hang === hang && { dy: q.dy, dx: q.dx }) };
  if (!!q.front !== !!p.front) {
    const n = p.front ? k : 1 - k, now = k < .5 ? q : p, v = { lx: 0, ly: 0, mouth: 'flat', eye: 'half', hang: p.hang, air: p.air || q.air, low: now.front ? 0 : now.low, dy: (q.dy || 0) + ((p.dy || 0) - (q.dy || 0)) * e, dx: (q.dx || 0) + ((p.dx || 0) - (q.dx || 0)) * e, cap: p.cap, helmet: p.helmet, notail: p.notail && n > .6, fill, sunk: (q.sunk || 0) + ((p.sunk || 0) - (q.sunk || 0)) * e };
    return n > .62 ? { ...v, front: true, eye: k > .8 ? p.eye : 'half', hx: Math.round((n - 1) * 6), hy: (now.front ? now.hy || 0 : 0) * (n - .62) / .38 } : { ...v, turn: n < .2 ? 0 : (n - .2) / .42, hy: (now.front ? 0 : now.hy || 0) * (1 - n) };
  }
  for (const f of ['hx', 'hy', 'dx', 'dy', 'ty', 'low', 'bob', 'fat', 'br', 'curl', 'uncurl', 'lx', 'ly', 'swish', 'fade', 'tap', 'sunk']) if (q[f] || p[f]) { const v = (q[f] || 0) + ((p[f] || 0) - (q[f] || 0)) * e; out[f] = /^(low|curl|uncurl|lx|ly|fade|swish)$/.test(f) ? v : Math.round(v); }
  if (!p.front && q.paw && !p.paw && k < .7) out.paw = lerp(q.paw, REST, k / .7); else if (p.paw) { const o = q.paw || REST; out.paw = p.paw.map((v, i) => o[i] + (v - o[i]) * e); }
  for (const f of ['armL', 'armR']) if (q[f] !== undefined || p[f] !== undefined) out[f] = (q[f] || 0) + ((p[f] || 0) - (q[f] || 0)) * e;
  if (p.front) for (const [f, s] of [['pawL', -1], ['pawR', 1]]) if (q[f] || p[f]) { out[f] = lerp(q[f] || raised(s, q[s < 0 ? 'armL' : 'armR'] || 0), p[f] || raised(s, p[s < 0 ? 'armL' : 'armR'] || 0), e); }
  if (q.eye !== p.eye) { const shut = CLOSED.has(q.eye) || CLOSED.has(p.eye); out.eye = k < .3 ? q.eye : k > .7 ? p.eye : shut ? (CLOSED.has(p.eye) ? (k < .5 ? 'half' : 'shut') : k < .5 ? 'shut' : 'half') : k < .5 ? q.eye : p.eye; }
  if (q.roll || p.roll) { out.roll = (q.roll || 0) + ((p.roll || 0) - (q.roll || 0)) * (p.roll ? k : Math.min(1, k * 1.6)); out.rollTo = p.roll ? p.rollTo : q.rollTo; }
  if (k < .5) { out.mouth = q.mouth; out.tail = q.tail; if (p.walk === undefined) out.walk = q.walk; }
  return { ...out, fill };
}
/* ---- music: a beat is 6 frames here, 120 a minute, like everybody's. swing goes left and right once in four beats ---- */
const swing = f => Math.sin(TAU * f / 24), tapped = f => (f % 12 > 5 && f % 12 < 9 ? 2 : 0);
/* every beat sends a ring of colour from his headphones down to the tip of his tail */
const LOUD = [null, '#22d3ee', '#a78bfa', '#f472b6'], rings = f => (x, y) => LOUD[((Math.floor((f * 3 - Math.hypot(x - 30, y - 30)) / 18) % 4) + 4) % 4] || GREEN;
/* Notes float up from behind him, one every two beats, and each is gone before the round begins again. spots: [frame, x, y, which way, quavers joined, colour] */
const TONES = ['#ffd166', '#a9e0ff', '#ff9db0', '#c3a6ff'];
const tones = (d, f, spots) => { for (const [at, x, y, dir, two, c] of spots) { const k = f - at; if (k >= 0 && k < 23) art(d, Math.round(x + dir * k * .4 + 1.6 * Math.sin(k / 3.4)), Math.round(y - k * .85), upright(two ? ['.####', '.#..#', '.#..#', '##.##', '##.##'] : ['.##', '.#.', '.#.', '##.', '##.']), { '#': TONES[c] + (k > 20 ? '55' : k > 18 ? 'aa' : '') }); } };
A.tunes = { group: 'Listening to music', name: 'Wears the music', len: 48, stash: 1, pose: f => ({ phones: true, eye: 'shut', mouth: f > 35 ? 'grin' : 'smile', hy: f % 6 < 3 ? 1 : 0, hx: Math.round(swing(f)), tap: tapped(f), curl: .5 * swing(f), fill: rings(f) }), under: (d, f, P, o) => { if ((o.t ?? 1) >= 1) tones(d, f, [[0, 25, 27, -1.2, 0, 0], [12, 38, 30, .5, 1, 1], [24, 25, 27, -1.2, 1, 2]]); } };
A.nod = { group: 'Listening to music', name: 'Bobs along', len: 48, pose: f => ({ eye: f > 30 ? 'happy' : 'shut', hy: f % 6 < 3 ? 1 : 0, hx: Math.round(swing(f)), tap: tapped(f), curl: .35 * swing(f) }), under: (d, f) => tones(d, f, [[0, 25, 27, -1.2, 0, 0], [24, 38, 30, .5, 1, 1]]) };

const YOURS = 'While you type', pale = f => (x, y) => { const c = GREEN, r = y - 26 >> 0, l = Math.floor(r / 3), on = (r % 3 + 3) % 3 === 0 && (x * 7 + l * 5) % 11 > 2 && x < 18 + ((f + l * 9) % 48) * 1.2; return on ? '#a9a3c9' : '#f3ecdc'; };
A.mind = { group: YOURS, name: 'Turns the colour of paper', len: 48, pose: f => ({ hx: -1, hy: 3, low: 2, lx: -1 + 1.8 * ramp(f, 3, 40) * (1 - ramp(f, 42, 46)), ly: 1, eye: 'open', curl: .2 * wave(f), fill: pale(f) }) };
A.well = { group: YOURS, name: 'A small nod', len: 28, once: 1, pose: f => ({ hy: f > 3 && f < 8 || f > 12 && f < 17 ? 2 : 0, eye: f > 3 && f < 24 ? 'happy' : 'open', mouth: 'smile', curl: .4 * arc(f / 28) }) };

/* every key is a colour, and he turns into the one he hits */
const PLAYS = [0, 2, 4, 1, 3, 0], KEYX = [2, 6, 10, 14, 18], LICKS = f => { const n = Math.floor(f / 8) % 6, g = f % 8; return { n, g, key: PLAYS[n], out: g < 1 ? .5 : g < 4 ? 1 : g < 5 ? .5 : 0 }; };
A.types = { group: YOURS, name: 'Plays the rainbow keys', len: 48, stash: 1, loose: 1, pose: f => { const { n, g, key, out } = LICKS(f), c = KINDS[key], was = KINDS[PLAYS[(n + 5) % 6]]; return { hx: 2 - (key < 2 ? 1 : 0), hy: 2, lx: -1, ly: 1, mouth: out ? 'open' : 'smile', eye: 'open', curl: .25 * wave(f, 3), fill: (x, y) => Math.hypot(x - 20, y - 34) < (g + 1) * 7 ? c : was }; },
  prop: (d, f, P, o) => { const { key, g } = LICKS(f), on = (o.t ?? 1) >= 1; flat(d, 0, 45, 22, 3, '#4a4080'); KEYX.forEach((x, i) => { const p = on && i === key && g > 0 && g < 4 ? 1 : 0; flat(d, x - 1, 42 + p, 3, 3, p ? '#ffffff' : KINDS[i]); }); },
  after: (d, f, P, o) => { if ((o.t ?? 1) < 1) return; const { key, out } = LICKS(f); if (!out) return; const m = [P.head[0] - 6, P.head[1] + 4], e = [KEYX[key], 41], u = m[0] + (e[0] - m[0]) * out, v = m[1] + (e[1] - m[1]) * out; line(d, m[0], m[1], u, v, '#ff6b8f'); rect(d, Math.round(u) - 1, Math.round(v) - 1, 3, 2, '#ff6b8f'); put(d, Math.round(u) - 1, Math.round(v) - 1, '#ffc2d2'); } };

/* o.from: the pose to come from, o.src: what he was doing, o.mix: how far along he is, o.turn: 1 while he turns round */
function draw(id, frame, o = {}) { const own = GREEN, was = UP, back = BACK, room = ROOM, suit = SUIT; if (o.suit === 'postie') o = { ...o, suit: '', hat: 'postcap', neck: 'satchel' }; SUIT = o.suit && !o.tint && !SPIDER.has(id) && SUITS[o.suit] || null; if (SUIT?.hat && !o.hat) o = { ...o, hat: SUIT.hat }; UP = !!o.up; BACK = !!o.flip; ROOM = o.up ? null : o.room; if (o.tint) GREEN = o.tint; try { return paintRollo(id, frame, o); } finally { SUIT = suit; GREEN = own; UP = was; BACK = back; ROOM = room; } }
const poseOf = (a, f) => { const p = a.pose(f); if (p.arm !== undefined && !p.front) p.paw = [22 - 3 * p.arm, Math.min(43, 42 - 5 * p.arm)]; return p; };
function paintRollo(id, frame, o) {
  if (A[id].flip) { const u = draw(A[id].flip, frame, { ...o, shadow: false, up: true }), z = layer(); z.P = u.P; z.src = { ...u.src, id }; for (let y = 3; y < H; y++) for (let x = 0; x < W; x++) z[y * W + x] = u[(54 - y) * W + x]; return z; }
  const a = A[id], N = a.len || LOOP, f = ((Math.floor(frame) % N) + N) % N, d = layer(), rest = o.from && o.mix < 1 ? o.mix : 1, body = layer(), t = o.t ?? 1, blinking = f === 30 || f === 31 || f === 36;
  let P = { lx: 0, ly: 0, mouth: 'smile' }; for (const [k, v] of Object.entries(poseOf(a, f))) if (v !== undefined) P[k] = v;
  // the colour he changes to shines through his costume; where nothing changes on him, nothing changes on it
  const through = q => (q && SUIT && q.fill && !OWN_SUIT.has(id) ? { ...q, fill: (x, y) => { const c = SKIN(x, y), his = GREEN; GREEN = c; const n = q.fill(x, y); GREEN = his; return n === c || c === his ? n : mix(c, n, .65); } } : q); P = through(P);
  if (P.ball === undefined && !P.fade) { // no hard cuts inside an animation either: he eases into the next pose over four frames
    const near = [-2, -1, 1].map(i => a.once || f + i >= 0 && f + i < N ? poseOf(a, Math.max(0, Math.min(N - 1, f + i))) : poseOf(a, (f + i + N) % N)).filter(q => q.ball === undefined && !q.front === !P.front).map(through);
    for (const k of ['hx', 'hy', 'low', 'ty', 'fat', 'curl', 'uncurl']) if (P[k] || near.some(q => q[k])) { const v = near.reduce((n, q) => n + (q[k] || 0), P[k] || 0) / (near.length + 1); P[k] = /^(low|curl|uncurl)$/.test(k) ? v : Math.round(v); }
    if (!a.stash && [P, ...near].some(q => q.paw) && [P, ...near].some(q => !q.paw)) { const all = [P, ...near].map(q => q.paw || REST); P.paw = [0, 1].map(j => all.reduce((n, q) => n + q[j], 0) / all.length); }
    const m = near.filter(q => q.fill).length + (P.fill ? 1 : 0), one = P.fill || near.find(q => q.fill)?.fill; if (m && m <= near.length) P.fill = (x, y) => mix(SKIN(x, y), one(x, y), m / (near.length + 1));
  }
  if (P.ball === undefined && !a.stash) for (const s of [1, -1]) for (let n = 1; n < 4 && !P.roll; n++) { // the ball is near: he is already curling up, or still unrolling
    const g = a.once ? f + s * n : (f + s * n + N) % N, q = g >= 0 && g < N && a.pose(g); if (q && q.ball !== undefined) { P.roll = 1 - n / 4; P.rollTo = q.ball; }
  }
  if (o.cap && P.ball === undefined) P.cap = true;
  P.eye ??= blinking ? 'shut' : 'open'; P.br ??= P.walk === undefined && !P.air && !P.low && wave(f, 2) > 0 ? 1 : 0;
  if (o.lx !== undefined && (P.track || FOLLOW.has(id) || (GLANCE.has(id) && f > 30 && f < 46))) { P.lx = o.lx; P.ly = o.ly; if (P.track !== 2) P.l2 = undefined; } // hiding, one eye follows and the other looks out for itself
  if (P.fade && a.pop) { P.fade = ease(ramp(t, .35, 1)); if (t < .35 && f < 24) P.eye = 'wide'; }
  if (P.hang || o.up) { P.hang2 = true; P.dy = o.up ? 0 : P.dy; P.swing = 2.2 * Math.sin(TAU * f / 48); }
  const parts = a.parts || (a.prop ? [a.prop] : []), wears = !!(P.cap && !o.cap || P.helmet || P.phones || P.glasses || P.xmas), going = t < 1 && a.stash && a.stash !== 'melt', plan = going ? planOf(a) : null, seg = (k, i = 0) => { if (!plan) return 1; let n = 0; for (const [q, j, len] of plan) { if (q === k && j === i) return Math.max(0, Math.min(1, (t * plan.total - n) / len)); n += len; } return a.live && k === 'part' ? 0 : 1; };
  const wt = wears && going ? seg('wear') : 1, pt = i => seg('part', i), moving = going && !a.live ? parts.findIndex((_, i) => pt(i) > 0 && pt(i) < 1) : -1;
  P.worn = wt >= .8; const opt = { ...o, open: seg('setup') }, paintParts = () => parts.map(p => { const l = layer(); if (!(a.live && going)) p(l, f, P, opt); return l; }), slides = []; let drawn = going ? paintParts() : null;
  if (P.hold && P.front) { P.pawL = [23, P.hold + 3 + Math.round(P.dy || 0)]; P.pawR = [37, P.hold + 3 + Math.round(P.dy || 0)]; P.late = true; }
  if (going) { // the far paw goes back behind him, finds the thing, and brings it out in front; it stays on it the whole way
    const box = l => { let x0 = W, x1 = 0, y0 = H, y1 = 0; l.forEach((c, i) => { if (c) { const x = i % W, y = Math.floor(i / W); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }); return { x0, x1, y0, y1, none: x1 < x0 }; };
    const last = parts.length - 1, work = P.front ? P.pawR : P.paw, held = i => i === last && work && !a.loose, grip = i => a.grip?.[i] ? a.grip[i](f) : held(i) ? work : (b => [b.x1 - 3, Math.max(35, Math.min(43, (b.y0 + b.y1) / 2))])(box(drawn[i]));
    let paw; P.back = false;
    if (a.stash === 'back') { const p = pt(0), e = ease(ramp(p, .3, 1)), b = -20 * (1 - e); P.tailTo = [Math.max(52, 60 + b), 36 + 5 * (1 - ramp(e, .3, 1)), ease(ramp(p, 0, .3)), 'case']; P.walk = undefined; P.bob = 0; P.lx = 1.5; P.ly = 1; slides[0] = { dx: b, dy: 0, tail: true, none: p < .3 }; }
    else if (!a.live) {
      const home = P.front ? restF(1) : REST;
      if (moving >= 0) {
        const p = pt(moving), k = ramp(p, 0, .3), e = ease(ramp(p, .3, 1)), b = box(drawn[moving]), g = grip(moving), from = moving ? grip(moving - 1) : home;
        if (b.none) paw = home;
        else if (P.front) {
          const mid = (b.x0 + b.x1) / 2, via = mid > 22 && mid < 42, o0 = a.hide || [32 - mid, 38 - (b.y0 + b.y1) / 2], o1 = [51 - mid, 1], off = via ? (e < .5 ? lerp(o0, o1, e * 2) : lerp(o1, [0, 0], e * 2 - 1)) : lerp(o0, [0, 0], e);
          P.back = p < .3 || (via ? e < .5 : e < .75); P.late = !P.back && via && e < .62; P.under = via && e >= .62; paw = p < .3 ? lerp(from, [36, 40], ease(k)) : via ? [Math.max(b.x0 + off[0] - 1, Math.min(b.x1 + off[0] - 2, 40)), g[1] + off[1] + 2 * (1 - e)] : [g[0] + off[0], 40 + (g[1] - 40) * e]; slides[moving] = { dx: off[0], dy: off[1], under: via ? e < .5 : true, front: true, none: p < .3 }; P.lx = p < .3 ? 1.4 : .8; P.ly = .8; P.pawL = undefined;
        } else {
          const o0 = [Math.max(0, Math.min(43 - g[0], 28 - b.x0)), Math.max(-5, Math.min(10, 39 - g[1]))], off = [o0[0] * (1 - e), o0[1] * (1 - e) - 2 * arc(e)];
          paw = p < .3 ? lerp(from, [g[0] + o0[0], g[1] + o0[1]], ease(k)) : [g[0] + off[0], g[1] + off[1]]; slides[moving] = { dx: off[0], dy: off[1], under: true, edge: 27 + 12 * ramp(e, .75, 1), none: p < .3 }; P.hx = (P.hx || 0) + Math.round(arc(ramp(p, 0, .7))); P.lx = p < .5 ? 1.5 : -1; P.ly = .8;
        }
      } else if (parts.length && pt(last) >= 1) { const u = seg('setup'), v = seg('settle'), g = a.setupPaw && u < 1 ? a.setupPaw(u) : a.setupPaw ? a.setupPaw(1) : grip(last); paw = u < 1 ? (u < .15 ? lerp(grip(last), g, u / .15) : g) : lerp(g, work || home, ease(v)); if (P.hold) { P.pawL = lerp(restF(-1), P.pawL, ease(v)); paw = work; } P.lx = -1; P.ly = 1; if (P.front) P.lx = .4; }
      if (P.front) { P.pawR = paw; if (moving < 0 && !P.hold && !paw) P.pawR = undefined; if (seg('settle') === 0 || moving >= 0) P.pawL = undefined; } else P.paw = paw;
    } else P.paw = undefined;
    if (wt < 1) { P.lx = .6; P.ly = -1.4; P.paw = undefined; } if (P.low) P.eye = 'half'; else { P.eye = 'open'; P.mouth = 'flat'; }
    if (a.away) P.paw = a.away(f, t);
  }
  if (rest < 1) P = blend(o.from, P, rest, o.up);
  if (P.turn > .7) { P.front = true; P.turn = undefined; }
  if (o.turn && !P.front && P.ball === undefined) P = o.turn > .7 ? { ...P, front: true, hy: 0, hx: 0, low: 0, arm: undefined } : { ...P, turn: o.turn };
  if (t < 1 && inOf(a) + outOf(a) && P.fill && rest >= 1) P.fill = tinge(P.fill, ease(t));
  const kept = P.fill || (SUIT && (s => (x, y) => s.fill(x, y, AT))(SUIT)) || (c => () => c)(GREEN);
  let grip, shift; const G = P.phones ? [2, -10] : P.glasses ? [8, -3] : P.helmet ? [3, -12] : [8, -13];
  if (wt < 1 && P.ball === undefined && !P.front) { // behind his back, straight up, then over to his head
    const hx = 26 + (P.hx || 0), hy = 31 + (P.hy || 0) + (P.br || 0) - (P.low ? P.low * .6 : 0), g = [hx + G[0], hy + G[1]], q = [[40, 40], [42, 12], g], u = ease(ramp(wt, .22, .8)), v = 1 - u; grip = [0, 1].map(j => v * v * q[0][j] + 2 * v * u * q[1][j] + u * u * q[2][j]); shift = [grip[0] - g[0], grip[1] - g[1]]; P.tailTo = [grip[0], grip[1], ease(wt < .5 ? ramp(wt, 0, .2) : 1 - ramp(wt, .82, 1))];
  }
  P.hang = P.hang2; if (P.ball !== undefined) { part('ball'); ballOf(body, P.ball, P.fill || SKIN); P.head = [36, 30]; } else { (P.front ? front : side)(body, P, f, o); if (P.roll) curlUp(body, P.roll, P.rollTo || 0, P.fill || SKIN, P.onBack ? -1 : 1); } if (a.raw) body.fill(null);
  const [hx, hy] = P.head, wear = layer();
  if (P.helmet) { const g = layer(); ell(g, hx + 3, hy - 5, 8.4, 7, GOLD); g.forEach((v, i) => { if (Math.floor(i / W) > hy - 5) g[i] = null; }); stamp(wear, g); const r = layer(); rect(r, Math.round(hx - 7), Math.round(hy - 6), 20, 2, '#ffe39a'); stamp(wear, r, { shade: false }); rect(wear, Math.round(hx + 2), Math.round(hy - 12), 2, 6, '#fff3cf'); }
  if (P.phones) { // held by the band you see both cups; on his head only the near one, the band goes over and away
    const open = 1 - ease(ramp(wt, .55, .85)), nx = hx + 8.5 - 1.5 * open, w = 2.6 + 4.6 * open, mid = nx - w, g = layer(), top = hy - 9.5; for (let i = 0; i <= 60; i++) { const q = Math.PI * i / 60, x = mid + Math.cos(q) * w; if (open < .15 && i > 38) break; rect(g, Math.round(x), Math.round(hy - 2 - Math.sin(q) * (hy - 2 - top)), 2, 2, '#ece9ff'); } stamp(wear, g, { shade: false });
    const cup = (x, near) => { const e = layer(); ell(e, x, hy + .5, near ? 3.2 : 2.8, 4, '#e8507a'); stamp(wear, e); if (near) rect(wear, Math.round(x - .5), Math.round(hy - 1), 2, 3, '#ffb3c8'); }; if (open > .15) cup(mid - w, false); cup(nx, true); }
  if (P.cap) { const g = layer(); poly(g, [[hx - 5, hy - 5], [hx + 2, hy - 13], [hx + 9, hy - 14], [hx + 17, hy - 8], [hx + 18, hy - 5], [hx + 12, hy - 8], [hx + 11, hy - 4]], '#6366f1'); stamp(wear, g); for (const [i, j] of [[1, -8], [6, -10], [6, -6], [11, -10]]) put(wear, hx + i, hy + j, '#fff'); const p = layer(); ell(p, hx + 18, hy - 3, 2, 2, '#fff'); stamp(wear, p); const r = layer(); rect(r, Math.round(hx - 7), Math.round(hy - 5), 19, 2, '#c9cbff'); stamp(wear, r, { shade: false }); }
  if (P.glasses) { const l = layer(); for (let i = 0; i < 40; i++) put(l, hx + Math.cos(TAU * i / 40) * 5.2, hy - 1 + Math.sin(TAU * i / 40) * 5.2, P.shades ? INK : GOLD); if (P.shades) { ell(l, hx, hy - 1, 5, 4, INK); rect(l, Math.round(hx - 3), Math.round(hy - 3), 3, 1, '#7d74c9'); } line(l, hx + 5, hy - 2, hx + 9, hy - 3, P.shades ? INK : GOLD); line(l, hx - 7, hy - 1, hx - 5, hy - 1, GOLD); l.forEach((c, i) => { if (c) wear[i] = c; }); }
  P.hang = P.hang2 && !o.up;
  if (P.xmas) hatSide(wear, hx, hy, P.br || 0);
  if (!shift) wear.forEach((c, i) => { if (c) body[i] = c; }); else { const u = ramp(wt, .22, .8), l = layer(); slide(l, wear, ...shift); if (wt > .1) l.forEach((c, i) => { if (c && (u > .42 || i < 31 * W && (!body[i] || i % W > 39))) body[i] = c; }); }
  const hat = (o.hat || P.santa) && !a.raw && !P.antlers && !((P.helmet || P.cap || P.xmas) && P.worn) && (P.santa ? HATS.santa : HATS[o.hat] || HATS.santa), tumbles = P.ball !== undefined || P.roll; // rolling about he keeps it on top, see below
  if (hat && !tumbles) { const bare = P.bare = body.slice(); putHat(body, hat[P.front || P.turn ? 'f' : 's'], hx, hy - (P.front || P.turn ? 1 : 0), P.br || 0, f, P.onBack && P.flipV ? 26 + Math.round(P.dy || 0) : P.hang ? Math.round(P.dy || 0) + 3 : -Math.round(P.dy || 0), P.helmet || P.cap || P.xmas ? ramp(wt, .4, .8) : 0); if (P.over) body.forEach((c, i) => { if (c !== bare[i]) P.over[i] = true; }); }
  const cx = 36;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let u = x - Math.round(P.dx || 0), v = y - Math.round(P.dy || 0); if (P.dangle) { const m = u; u = 67 - v; v = m + 4; } if (P.mirror) u = 2 * cx - u; if (P.flipV) v = (P.onBack ? 73 : 66) - v; if (P.hang) v = 54 - v;
    const c = get(body, u, v); if (c) d[y * W + x] = c;
  }
  if (hat && tumbles) { // it rides on top of the ball; on his back he lies on it
    const k = P.ball !== undefined ? 1 : P.roll || 0, from = P.onBack ? [41, 33] : [hx, hy], hop = P.ball !== undefined && !(SUIT?.hat && SUIT.hat === o.hat) ? [0, 1, 2, 1][((P.ball % 4) + 4) % 4] : 0;
    putHat(d, hat.s, from[0] + (34 - from[0]) * k + (P.dx || 0), from[1] + (33 - from[1]) * k - hop + (P.dy || 0) + (hat.sink || 0) * k, 0, f, 0, 0);
  }
  P.head = [hx + Math.round(P.dx || 0), (P.hang ? 54 - hy : hy) + Math.round(P.dy || 0)];
  if (P.fade) { const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const e = P.front ? Math.min(Math.hypot(x - hx - 9, y - hy + 3), Math.hypot(x - hx + 9, y - hy + 3)) <= 5.2 : Math.hypot(x - hx, y - hy + 1) <= 4.4; if (e && P.bare) d[y * W + x] = P.bare[y * W + x]; if (e ? P.lid && y < hy - 5 + P.lid * 3.3 : P.fade * 1.7 - (1 - x / W) * .7 > (B[(y % 4) * 4 + x % 4] + .5) / 16) d[y * W + x] = null; } }
  const speck = (i, k) => (DITHER[(Math.floor(i / W) % 4) * 4 + i % 4] + .5) / 16 < k;
  if (rest < .6 && o.src && !!A[o.src.id].flip === !!o.up) { // what was around him fades while he moves on
    const b = A[A[o.src.id].flip || o.src.id], l = layer(), same = o.src.item && o.src.item === o.item && (a.prop || a.parts), shut = b.pop > 1 || b.shut, was = shut ? { ...o.src, t: o.src.t * (1 - rest / .6) } : o.src; if (!same && o.src.t > 0) { b.under?.(l, o.src.f, o.from, was); if (b.stash !== 1 && b.stash !== 'back') (b.parts || [b.prop]).forEach(q => q?.(l, o.src.f, o.from, was)); b.after?.(l, o.src.f, o.from, was); l.forEach((c, i) => { if (c && !d[i] && (shut || speck(i, 1 - rest / .6))) d[i] = c; }); }
  }
  if (a.under) { const l = layer(); a.under(l, f, P, o); l.forEach((c, i) => { if (c && !d[i]) d[i] = c; }); }
  const water = l => { if (a.scene) { const k = t >= 1 ? 1 : ramp(t, .78, 1); if (k > 0) { const q = layer(); a.scene(q, f, P, o); q.forEach((c, i) => { if (c && Math.abs(i % W - 6.5) <= 8 * k) l[i] = c; }); } } };
  water(d);
  const hue = P.fill || SKIN, paintH = l => { l.forEach((v, i) => { if (v === 1) l[i] = hue(i % W, Math.floor(i / W)); }); return l; }, over = i => { const x = i % W - Math.round(P.dx || 0), y = Math.floor(i / W) - Math.round(P.dy || 0); return x >= 0 && x < W && y >= 0 && P.over?.[y * W + x]; };
  drawn ??= paintParts(); drawn.forEach((l, i) => {
    const v = slides[i];
    if (a.stash === 'melt' && t < 1) { const k = Math.round((1 - t) * 26); l.forEach((c, i) => { const y = Math.floor(i / W) + k; if (c && y < FLOOR) d[y * W + i % W] = c; }); }
    else if (going && a.stash !== 'back' && pt(i) <= 0) return;
    else if (v) { if (v.none) return; const q = layer(); slide(q, l, v.dx, v.dy); q.forEach((c, i) => { if (!c) return; const x = i % W; if (v.tail ? (x < 48 || body[i] && x < 50) : v.under && (over(i) || v.edge && x >= v.edge || v.front && x < 44 && i >= 24 * W)) return; d[i] = c; }); }
    else if (a.pop === 1 && t < 1) { let sx = 0, sy = 0, n = 0; l.forEach((c, i) => { if (c) { sx += i % W; sy += Math.floor(i / W); n++; } }); sx /= n; sy = sy / n + 5; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (Math.hypot(x - sx, y - sy) < t * 13) { const c = get(l, x, y); if (c) d[y * W + x] = c; } }
    else l.forEach((c, i) => { if (c && (rest >= 1 || a.stash || a.keep || o.had || (o.src?.item && o.src.item === o.item) || speck(i, rest))) d[i] = c; });
  });
  part('arm');
  if (P.paw && !P.front && !P.turn && !P.hang && P.ball === undefined && !P.fade && (parts.length || a.stash)) { const l = armS(P, Math.max(0, SHORT - (P.low || 0) * .6), Math.round(P.dx || 0), Math.round(P.dy || 0)), q = layer(); paintArm(l, hue); stamp(q, l); q.forEach((c, i) => { if (c && !over(i)) d[i] = c; }); } // the whole arm lies over what he holds, his body over the arm
  if (P.tailTo?.[3] === 'case' && P.tailTo[2] >= 1) { const l = layer(); rect(l, Math.round(P.tailTo[0]) - 1, Math.round(P.tailTo[1]), 4, 3, 1); const q = layer(); stamp(q, paintH(l)); q.forEach((c, i) => { if (c && i % W > 48) d[i] = c; }); }
  if (P.front && P.late) for (const [s, p] of [[-1, P.pawL], [1, P.pawR]]) if (p) armF(d, s, p, paintH);
  if (P.front && !P.late && !P.under && P.pawR && parts.length) { const l = layer(); rect(l, Math.round(P.pawR[0]), Math.round(P.pawR[1]), 4, 4, 1); const q = layer(); stamp(q, paintH(l)); q.forEach((c, i) => { if (c && !(P.back && over(i))) d[i] = c; }); }
  a.after?.(d, f, P, o);
  if (!P.air && !(P.fade > .5) && o.shadow !== false) { const w = (P.front ? 12 : 18) + (P.dy || 0) * .5, m = P.front || P.ball !== undefined ? 34 : 40; for (let x = Math.round(m - w); x <= m + w; x++) { if (!get(d, x, 48)) put(d, x, 48, '#00000055'); if (Math.abs(x - m) < w - 2 && !get(d, x, 49)) put(d, x, 49, '#00000055'); } }
  if (P.press > .02) { // pressed against the floor: lower and wider, everything he wears with him
    const q = d.slice(), sy = 1 - .72 * P.press; let far = 34; q.forEach((c, i) => { if (c && i < 48 * W) far = Math.max(far, i % W); }); const wide = 1 + .35 * P.press, right = Math.min(wide, (W - 37) / Math.max(1, far - 34)), ink = []; d.fill(null); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (y >= 48) { if (q[y * W + x]) d[y * W + x] = q[y * W + x]; continue; } const c = get(q, Math.round(34 + (x - 34) / (x > 34 ? right : wide)), Math.round(47 - (47 - y) / sy)); if (c) d[y * W + x] = c; }
    for (let y = 1; y < 48; y++) for (let x = 1; x < W - 1; x++) if (!d[y * W + x] && [1, -1, W, -W].some(o => { const c = y * W + x + o < 48 * W && d[y * W + x + o]; return c && c !== EDGE; })) ink.push(y * W + x);
    for (const i of ink) d[i] = EDGE; // the line round him, where pressing took it away
  }
  if (P.sunk > .4) peeping(d, P, a, f, o);
  d.P = { ...P, fill: kept, hang: !!(P.hang || o.up), tailTo: undefined, paw: P.paw, noarm: undefined, over: undefined, late: undefined, back: undefined, under: undefined, roll: undefined, rollTo: undefined, press: undefined, bare: undefined }; d.src = { id, f, t, item: o.item };
  return d;
}
/* the same moves on the ceiling */
for (const [k, from, name] of [['hang-front', 'idle-front', 'Looks at you upside down'], ['hang-read', 'search-book', 'Reads upside down'], ['hang-music', 'long-music', 'Headphones on the roof'], ['hang-gum', 'gum', 'Bubble gum, downwards'], ['hang-snack', 'snack', 'Catches a fly from above'], ['hang-yawn', 'yawn', 'Yawns up there'], ['hang-sneeze', 'sneeze', 'Sneezes upside down'], ['hang-wave', 'wait-wave', 'Waves from the roof']]) A[k] = { ...A[from], group: 'roof', name, about: undefined, flip: from };
/* golden rays behind him that grow in and shrink away, and stars that twinkle in front */
const rays = (d, k, x, y) => { if (k > .05) for (let i = 0; i < 12; i++) { const a = i * TAU / 12, q = 27 + (i % 2 ? 4 : 0), u = [Math.cos(a) * .92, Math.sin(a) * .85]; if (y + u[1] * q < FLOOR) line(d, x + u[0] * q, y + u[1] * q, x + u[0] * (q + 7 * k), y + u[1] * (q + 7 * k), '#ffe08a'); } };
const twinkle = (d, f, spots) => { for (const [x, y, t] of spots) { const k = f - t; if (k >= 0 && k < 20) star(d, x, y, k > 4 && k < 14 ? 2 : k > 2 && k < 18 ? 1 : 0, GOLD); } };
const ICE = (d, f) => { rect(d, 6, 48, 56, 1, '#bfe9ff'); rect(d, 12, 49, 44, 1, '#8fcdf0'); for (const x of [14, 31, 47]) rect(d, x, 48, 4, 1, '#ffffff'); };
const ROD = (d, up, m) => { const l = layer(); line(l, 21, 40 - up * 3 - m, 6, 25 - up * 8 - m, '#c98a3a', 1); stamp(d, l); if (!m) line(d, 6, 17, 6, 28, '#e6e2ff'); };
/* what he needs when the others are about */
Object.assign(A, {
  party: { group: 'extra', name: 'Joins the party', about: 'With a party blower', stash: 1, pose: f => { const b = f % 12, dy = b < 7 ? -Math.round(4 * arc(b / 7)) : 0; return { dy, paw: [15, 37 + dy], eye: b > 7 ? 'wide' : 'happy', mouth: 'dot', curl: .5 * wave(f, 4), uncurl: .3 * arc((b - 6) / 6), lx: -1, fill: tinge(bands(f * 2), 1) }; }, prop: (d, f, P) => { const b = f % 12, n = Math.round(13 * arc((b - 6.5) / 5.5)), x = 18, y = 35 + (P.dy || 0), l = layer(); rect(l, x - 3, y - 1, 4, 3, GOLD); if (n > 2) for (let i = 0; i < n; i++) rect(l, x - 4 - i, y - 1, 1, 3, Math.floor(i / 2) % 2 ? '#f472b6' : '#a78bfa'); else rect(l, x - 6, y - 2, 3, 4, '#f472b6'); stamp(d, l, { shade: false }); } },
  slide: { group: 'move', name: 'Slides over the ice', about: 'On his belly, in winter', pose: f => ({ low: 5, hy: 5 + (f % 12 < 6 ? 0 : 1), hx: -2, eye: f % 48 < 34 ? 'open' : 'happy', lx: -1, ly: 0, uncurl: .55, curl: .3 * wave(f, 2), paw: [13, 43 + (f % 12 < 6 ? 0 : 1)], mouth: 'smile' }), under: (d, f) => ICE(d, f), after: (d, f) => { for (let i = 0; i < 3; i++) { const k = (f + i * 4) % 12; if (k < 8) put(d, 54 + k * 1.3, 46 - arc(k / 8) * (2 + i * 2), '#e8f7ff'); } } },
  slip: { group: 'part', name: 'Slips on the ice', about: 'And gets up again', once: 1, pose: f => f < 13 ? { walk: f * 3, dx: Math.round(2.4 * Math.sin(f * 1.1)), hy: f % 4 < 2 ? 0 : 1, hx: Math.round(1.5 * Math.sin(f * 1.1 + 2)), eye: 'wide', mouth: 'open', lx: Math.sin(f * 1.1), uncurl: .8, curl: .6 * wave(f, 6), blush: false } : f < 21 ? { ball: Math.floor((f - 13) / 1.5), air: true, dy: -Math.round(10 * arc((f - 13) / 8)) } : f < 34 ? { flipV: true, onBack: true, hy: 9, eye: 'cross', mouth: 'flat', blush: false, uncurl: .3, paddle: f > 27 } : f < 38 ? { ball: 38 - f, air: true, dy: 0 } : { eye: f < 43 ? 'half' : 'open', mouth: 'flat', lx: f < 43 ? 0 : 1, blush: false }, after: (d, f) => { if (f > 20 && f < 27) puff(d, f - 20, 26, 42); if (f > 22 && f < 34) for (let i = 0; i < 3; i++) { const a = TAU * (f / 24 + i / 3); star(d, 22 + Math.cos(a) * 10, 23 + Math.sin(a) * 3, 1, GOLD); } } },
  hide: { group: 'part', name: 'Not here', about: 'Only his eyes are left', once: 1, pop: 21, pose: f => ({ front: true, fade: 1, track: 2, lx: 1.2 * wave(f), ly: 0, l2: [f < 16 ? -.8 : f < 34 ? 0 : .8, f < 24 ? -.8 : .3], armL: 0, armR: 0, mouth: 'dot', blush: false }) },
  'fish-show': { scene: pond, group: 'part', name: 'Shows his fish', stash: 'held', pose: f => ({ lx: -1.2, ly: -1, arm: 1, eye: f % 48 < 30 ? 'happy' : 'open', mouth: 'smile' }), prop: (d, f) => { ROD(d, 1, 0); const w = f % 12 < 6 ? 1 : 0, q = layer(); ell(q, 6, 33, 3, 4.6, '#22d3ee'); poly(q, [[3 + w, 41], [6, 36], [9 + w, 41]], '#22d3ee'); wet(d, q); put(d, 6, 31, INK); if (f % 16 < 9) put(d, 5, 42 + (f % 16) / 3, '#7fdcff'); } },
  'fish-robbed': { scene: pond, group: 'part', name: 'Somebody took his fish', once: 1, stash: 'held', pose: f => { const m = f > 20; return { lx: f < 12 ? -1.2 : -.6, ly: f < 12 ? -.6 : 0, arm: m ? undefined : 1, paw: m ? [19, f < 42 ? 37 + (f % 6 < 3 ? -3 : 0) : 37] : undefined, dx: f < 5 ? (f % 2 ? 1 : -1) : m && f < 40 && f % 4 < 2 ? 1 : 0, eye: f < 12 ? 'wide' : f < 16 ? 'shut' : m ? 'angry' : 'wide', mouth: f < 12 ? 'dot' : m ? 'grit' : 'open', tap: m && f < 42 ? (f % 6 < 3 ? 3 : 0) : 0, blush: false, uncurl: m ? .3 + .2 * wave(f, 6) : 0, fill: (x, y) => mix(GREEN, '#ff4a3d', .85 * Math.min(1, Math.max(0, ((f - 16) * 2.4 - (47 - y)) / 14))) }; }, prop: (d, f) => { const m = f > 20 && f < 42 && f % 6 < 3 ? 3 : 0; ROD(d, 1, m); const s = f < 16 ? Math.round(5 * Math.exp(-f / 5) * Math.sin(f * 1.3)) : 0; line(d, 6, 17 - m, 6 + s, 30 - m, '#e6e2ff'); put(d, 6 + s, 31 - m, '#cfd3ea'); put(d, 5 + s, 32 - m, '#cfd3ea'); put(d, 4 + s, 31 - m, '#cfd3ea'); }, after: (d, f, P, o) => { if ((o.t ?? 1) < 1) return; if (f > 7 && f < 18) mark(d, P.head[0] + 17, P.head[1] - 14, '?', '#ffffff'); if (f > 22 && f % 12 < 9) art(d, 50, 18, ['.#.#.', '##.##', '.....', '##.##', '.#.#.'], { '#': '#ff4a3d' }); } },
  faint: { group: 'part', name: 'Knocked over', once: 1, pose: f => f < 2 ? { eye: 'wide', mouth: 'open', dx: -2, air: true, dy: -3 } : f < 13 ? { ball: Math.floor(f / 1.6), air: true, dy: -Math.round(15 * arc((f - 1) / 12)) } : { flipV: true, onBack: true, hy: 9, eye: 'cross', mouth: 'flat', blush: false, uncurl: .3 }, after: (d, f) => { if (f > 13 && f < 20) puff(d, f - 13, 26, 42); if (f > 14) for (let i = 0; i < 3; i++) { const a = TAU * (f / 24 + i / 3); star(d, 22 + Math.cos(a) * 10, 23 + Math.sin(a) * 3, 1, GOLD); } } },
  revive: { group: 'part', name: 'Gets up again', once: 1, pose: f => f < 12 ? { flipV: true, onBack: true, hy: 9, eye: 'cross', mouth: 'flat', blush: false, uncurl: .3, paddle: f > 3 } : f < 16 ? { ball: 16 - f, air: true, dy: 0 } : { eye: f < 24 ? 'cross' : f < 30 ? 'half' : 'open', mouth: 'flat', dx: f < 26 ? (f % 4 < 2 ? 1 : -1) : 0, lx: f < 30 ? 0 : f < 38 ? 1 : -1, blush: false }, after: (d, f) => { if (f < 8) for (let i = 0; i < 3; i++) { const a = TAU * (f / 24 + i / 3); star(d, 22 + Math.cos(a) * 10, 23 + Math.sin(a) * 3, 1, GOLD); } } },
  leap: { group: 'part', name: 'Jumps off', once: 1, pose: f => { const c = ease(ramp(f, 0, 3)); return f < 5 ? { low: 5 * c, hy: Math.round(5 * c), uncurl: .5 * c, lx: -1, ly: 1.4 } : { air: true, paddle: f % 6 < 3, eye: 'wide', mouth: 'open', lx: -1, ly: 1.4, uncurl: .8, hy: -1 }; } },
  flattened: { group: 'part', name: 'Rolled flat', once: 1, pose: f => ({ press: f < 2 ? .5 * f + .5 : f < 26 ? 1 : f < 29 ? 1 - (f - 25) * .3 : f < 40 ? .28 * Math.cos((f - 29) * 1.2) * (1 - (f - 29) / 11) * (Math.cos((f - 29) * 1.2) > 0 ? 1 : 0) : 0, eye: f < 28 ? 'cross' : f < 40 ? 'wide' : 'half', mouth: 'flat', blush: false, uncurl: f < 28 ? .6 : 0, dy: f > 28 && f < 34 ? -Math.round(6 * arc((f - 28) / 6)) : 0 }) },
  edge: { group: 'part', name: 'Looks over the edge', once: 1, pose: f => { const k = ease(ramp(f, 3, 10)) * (1 - ease(ramp(f, 28, 34))), c = ease(ramp(f, 36, 42)); return { hx: -Math.round(3 * k), hy: Math.round(6 * k + 3 * c), low: 1.5 * k + 3.5 * c, lx: -1, ly: k > .5 ? 2 : 0, eye: f > 16 && f < 26 ? 'wide' : 'open', mouth: 'flat', uncurl: .5 * k + .5 * c, dx: Math.round(c * 2) }; } },
  landing: { group: 'part', name: 'Lands', once: 1, pose: f => { const c = f < 2 ? 1 : 1 - ease(ramp(f, 2, 9)); return { low: 5 * c, hy: Math.round(5 * c), uncurl: .5 * c, eye: f < 4 ? 'shut' : 'open', lx: -1 * ramp(f, 8, 14) }; }, after: (d, f) => { if (f < 8) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) rect(d, 34 + s * (15 + f * 1.3 + i * 3), 46 - i * (f / 4), 2, 2, '#8f8bb8'); } },
  hero: { group: 'part', name: 'Spider Rollo, ready', pose: f => ({ low: 4, hy: f % 24 < 12 ? 4 : 5, uncurl: .7, curl: .15 * wave(f), eye: 'mask', mouth: 'none', blush: false, paw: [15, 43], lx: -1, fill: WEB }), under: (d, f) => rays(d, ease(ramp(f, 5, 11)) * (1 - ease(ramp(f, 37, 45))), 35, 33), after: (d, f) => twinkle(d, f, [[7, 14, 6], [61, 9, 14], [6, 30, 24]]) },
});
/* easter eggs of the others with him in the main part */
const FIRE = ['#e8374a', '#ff8a3c', '#ffd166'];
const flames = (d, f, k, top, x0, x1, n = 0) => { for (let x = x0; x <= x1; x++) { const h = k * top * Math.min(1, (x - 1) / 9, (67 - x) / 9) * (.62 + .38 * Math.sin(x * .8 + f * .55 + n) * Math.sin(x * .31 - f * .4 + n)) * (.8 + .2 * Math.sin(f * .9 + x)); for (let y = 0; y < h; y++) { const q = h - y; put(d, x, FLOOR - 1 - y, FIRE[q < top * .22 ? 0 : q < top * .55 ? 1 : 2]); } } };
const burning = f => (x, y) => { const v = Math.sin(x * .7 + Math.sin(y * .5 + f * .4)) + (y - 34) / 9 + .5 * Math.sin(y * .6 + f * .6); return FIRE[v < -.7 ? 0 : v < .6 ? 1 : 2]; };
const fadeTo = (a, b, k) => k <= 0 ? a : k >= 1 ? b : (x, y) => mix(a(x, y), b(x, y), k);
const solid = c => () => c, DOTS = (x, y) => (x + 2 * (Math.floor(y / 4) % 2)) % 4 < 2 && y % 4 < 2 ? '#ffffff' : '#f472b6';
const PLAID = (x, y) => x % 6 < 2 && y % 6 < 2 ? '#ffd166' : x % 6 < 2 || y % 6 < 2 ? '#22d3ee' : '#8b5cf6';
/* the looking glass shows him as he is, with all he wears, looking back at him; only the colours are its own idea */
let SEEN = {};
Object.defineProperty(A, 'reflection', { value: { group: 'part', pose: () => SEEN }, enumerable: false });
const GLASS = (d, k, f, skin, cool, o) => {
  if (k <= 0) return; const l = layer(), y0 = Math.round((1 - k) * 42), cx = 10, cy = 27;
  const r = layer(); ell(r, cx, cy, 10, 19, GOLD); rect(r, cx - 4, cy + 16, 9, 5, GOLD); stamp(l, r);
  const inside = (x, y) => ((x - cx) / 8) ** 2 + ((y - cy) / 16.4) ** 2 <= 1; for (let y = 0; y < H; y++) for (let x = 0; x < 22; x++) if (inside(x, y)) put(l, x, y, y - x < 14 ? '#4a6fb0' : '#3a5c96');
  SEEN = { fill: skin, lx: -1.2, ly: 0, eye: f % 48 === 30 ? 'shut' : 'open', mouth: 'flat', blush: false }; const him = draw('reflection', 0, { ...o, t: 1, from: undefined, mix: undefined, item: undefined, shadow: false, flip: !o.flip }), q = layer();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (him[y * W + x] && 34 - x >= 0) q[y * W + 34 - x] = him[y * W + x];
  if (cool && !o.face) { const [u, v] = him.P.head, x = 34 - u; rect(q, x - 6, v - 3, 11, 1, INK); ell(q, x, v - .5, 4.2, 3, INK); rect(q, x - 2, v - 2, 2, 1, '#7d74c9'); }
  q.forEach((c, i) => { if (c && inside(i % W, Math.floor(i / W))) l[i] = c; });
  l.forEach((c, i) => { const y = Math.floor(i / W) + y0; if (c && y < FLOOR) d[y * W + i % W] = c; });
};
/* a tongue like that is an elegant weapon */
const BLADE = f => { const on = ease(ramp(f, 14, 20)) * (1 - ease(ramp(f, 58, 62))), keys = [[0, 2.1], [22, 2.1], [27, 3.5], [32, 3.5], [36, 2.3], [42, 2.3], [46, 3.3], [51, 2.0], [58, 2.6], [90, 2.6]]; let a = 2.1; for (let i = 1; i < keys.length; i++) if (f >= keys[i - 1][0]) a = keys[i - 1][1] + (keys[i][1] - keys[i - 1][1]) * ease(ramp(f, keys[i - 1][0], keys[i][0])); return [on, a]; };
const SHOTS = [[24, 3.0], [34, 2.5], [44, 2.9]];
/* the very glove Salty wears, with the same six stones in it */
const GEMS = ['#c39bff', '#6cc4ec', '#ff5f6d', '#ffb545', '#5fd07a', '#ffe08a'];
const GAUNTLET = (d, x, y, f, glow) => { x = Math.round(x); y = Math.round(y) - 1; const l = layer(); ell(l, x, y, 4.6, 4.4, '#e0a02c'); rect(l, x - 3, y + 4, 7, 4, '#b8791c'); rect(l, x - 3, y - 3, 4, 1, '#ffe08a'); rect(l, x - 4, y + 4, 9, 1, '#ffe08a'); stamp(d, l, { shade: false }); GEMS.forEach((c, i) => { const [u, v] = i < 4 ? [x - 3 + i * 2, y - 2] : i < 5 ? [x, y + 1] : [x + 3, y + 1]; put(d, u, v, glow && (f + i * 2) % 12 < 6 ? mix(c, '#ffffff', .6) : c); }); };
const SNAP = { hand: f => { const up = ease(ramp(f, 2, 12)), back = ease(ramp(f, 80, 90)), pick = ease(ramp(f, 72, 78)); return f < 60 ? [lerp([17], [12], up)[0], lerp([39], [22], up)[0] - (f > 21 && f < 24 ? 2 : 0)] : lerp(lerp([17, 39], [13, 41], pick), [17, 39], back); },
  glove: f => { if (f < 40) { const [x, y] = SNAP.hand(f); return [x, y - 5]; } if (f < 78) { const t = f - 40, y = t < 7 ? 17 + 24 * (t / 7) ** 2 : 41 - Math.round(4 * arc(ramp(t, 7, 13))); return [12, Math.min(41, y)]; } const [x, y] = SNAP.hand(f), k = ease(ramp(f, 78, 84)); return [12 + (x - 12) * k, 41 + (y - 5 - 41) * k]; } };
Object.assign(A, {
  'steal-mirror': { group: 'egg', once: 1, len: 96, name: 'The mirror is better at it', about: 'Takes over the mirror of Gus', pose: f => {
    const mine = f < 40 ? fadeTo(SKIN, solid('#fbbf24'), ramp(f, 22, 28)) : f < 60 ? fadeTo(solid('#fbbf24'), solid('#a78bfa'), ramp(f, 40, 46)) : f < 74 ? fadeTo(solid('#a78bfa'), bands(f * 2), ramp(f, 58, 63)) : f < 84 ? fadeTo(bands(f * 2), solid('#d9d6ea'), ramp(f, 74, 78)) : fadeTo(solid('#d9d6ea'), SKIN, ramp(f, 84, 94));
    const near = ease(ramp(f, 8, 14)) * (1 - ease(ramp(f, 50, 54))); return { fill: mine, hx: Math.round(-1 * near + 2 * ease(ramp(f, 70, 74)) * (1 - ease(ramp(f, 86, 94)))), lx: -1.2, ly: 0, eye: f > 50 && f < 58 || f > 69 && f < 84 ? 'wide' : f > 59 && f < 68 ? 'angry' : f > 28 && f < 38 ? 'half' : 'open', mouth: f > 71 && f < 84 ? 'open' : f > 58 && f < 70 ? 'grit' : f > 28 && f < 40 ? 'smile' : 'flat', blush: false, dx: Math.round(2 * ease(ramp(f, 0, 8)) * (1 - ease(ramp(f, 88, 95)))) + (f > 60 && f < 69 && f % 4 < 2 ? 1 : 0), curl: f < 60 ? .3 * wave(f) : 0, uncurl: .7 * ease(ramp(f, 70, 74)) * (1 - ease(ramp(f, 86, 94))) }; },
    under: (d, f, P, o) => { const g = f < 30 ? undefined : f < 50 ? fadeTo(SKIN, solid('#fbbf24'), ramp(f, 29, 33)) : f < 66 ? fadeTo(solid('#fbbf24'), DOTS, ramp(f, 49, 52)) : fadeTo(DOTS, PLAID, ramp(f, 66, 69)); GLASS(d, ease(ramp(f, 0, 8)) * (1 - ease(ramp(f, 88, 95))), f, g, f > 68, o); },
    after: (d, f, P) => { if (f > 68 && f < 80) for (const [x, y, t] of [[3, 12, 68], [15, 17, 71]]) { const k = f - t; if (k >= 0 && k < 8) star(d, x, y, k > 1 && k < 6 ? 2 : 1, '#ffffff'); } if (f > 50 && f < 58) mark(d, P.head[0] + 16, P.head[1] - 13, '?', '#ffffff'); } },
  'steal-fine': { group: 'egg', once: 1, stash: 1, len: 72, name: 'It is a bit warm', about: 'Takes over the burning room of Bruno', pose: f => { const sip = f > 46 && f < 60, k = ramp(f, 20, 40) * (1 - ramp(f, 62, 71)); return { front: true, eye: sip ? 'shut' : f > 28 && f < 36 ? 'open' : 'half', lx: f > 28 && f < 36 ? (f < 32 ? -1 : 1) : 0, ly: f > 28 && f < 36 ? 0 : 1, mouth: 'flat', hold: 38 - Math.round(5 * ease(ramp(f, 43, 47)) * (1 - ease(ramp(f, 58, 62)))), br: 0, fill: fadeTo(SKIN, burning(f), k) }; }, prop: (d, f, P, o) => A['long-coffee'].prop(d, f, P, o),
    under: (d, f, P, o) => { if ((o.t ?? 1) < 1) return; flames(d, f, ease(ramp(f, 0, 14)) * (1 - ease(ramp(f, 60, 71))), 34, 3, 64); },
    after: (d, f, P, o) => { if ((o.t ?? 1) < 1) return; const k = ease(ramp(f, 4, 18)) * (1 - ease(ramp(f, 58, 69))); flames(d, f, k, 15, 3, 19, 2); flames(d, f, k, 15, 47, 64, 5); for (let i = 0; i < 4; i++) { const q = (f + i * 9) % 36; if (k > .5 && q < 24) put(d, 8 + i * 17 + Math.round(2 * Math.sin(q / 3)), 30 - q, i % 2 ? '#ffd166' : '#ff8a3c'); } } },
  'steal-saber': { group: 'egg', once: 1, len: 84, name: 'A more civilized tongue', about: 'Takes over the elegant staff of Salty', pose: f => { const [on, a] = BLADE(f), back = ease(ramp(f, 2, 10)) * (1 - ease(ramp(f, 74, 83))), hit = SHOTS.some(([t]) => f >= t + 3 && f < t + 5), hot = f > 62 && f < 76; return { dx: Math.round(3 * back) + (hit ? 1 : 0) + (hot && f < 70 && f % 4 < 2 ? 1 : 0), hy: Math.round(on * 1.6 * Math.sin((a - 2.6) * 2)), low: 2.2 * back, lx: -1.2, ly: on > .5 ? (a - 2.7) * 1.2 : 0, eye: hot ? (f < 70 ? 'wide' : 'half') : f > 10 && f < 60 ? 'angry' : 'open', mouth: f > 11 && f < 63 ? 'open' : hot ? 'blep' : 'flat', blush: false, uncurl: .5 * back, curl: .3 * wave(f, 2) }; },
    after: (d, f, P, o) => { const [on, a] = BLADE(f), m = [P.head[0] - 5, P.head[1] + 4], tip = n => [m[0] + Math.cos(a) * n, m[1] - Math.sin(a) * n];
      if (!o.duel) SHOTS.forEach(([t, dir]) => { const k = f - t; if (k < 0 || k > 12) return; const g = BLADE(t + 3)[1], [x1, y1] = [18 + Math.cos(g) * 14, 35 - Math.sin(g) * 14], y = y1; if (k < 3) { const x = -4 + k * 4; line(d, x, y, x + 5, y, '#ff5a5a'); } else { if (k < 5) star(d, x1, y1, k < 4 ? 3 : 2, '#ffffff'); const q = k - 3, x = x1 + q * 6, v = y1 - q * (4 + dir); line(d, x, v, x + 4, v - 4 - dir, '#ff5a5a'); } });
      if (on > .05) { const [x, y] = tip(19 * on), l = layer(); line(l, m[0], m[1], x, y, '#ff6b9d', 3); l.forEach((c, i) => { if (c) d[i] = f % 4 < 2 ? c : mix(c, '#ffffff', .15); }); line(d, m[0], m[1], x, y, '#fff0f6'); }
      if (f > 63 && f < 80) for (let i = 0; i < 3; i++) { const q = (f + i * 5) % 15; if (f - q > 60) rect(d, m[0] - 2 + Math.round(1.5 * Math.sin(q / 2 + i)) - i, m[1] - 3 - q, q < 10 ? 3 : 2, q < 10 ? 3 : 2, q < 7 ? '#c9c6de' : '#8f8bb8'); } } },
  'steal-snap': { group: 'egg', once: 1, stash: 1, len: 96, name: 'Half of everything', about: 'Takes over the six stones of Salty', pose: f => { const gone = ramp(f, 28, 42) * (1 - ramp(f, 60, 74)); return { paw: SNAP.hand(f), lx: f > 44 && f < 50 ? -1 : f > 50 && f < 56 ? 1 : -1, ly: f < 20 ? -.6 : f > 44 ? 1.2 : 0, eye: f > 24 && f < 34 ? 'wide' : f > 48 && f < 50 ? 'shut' : f > 6 && f < 22 ? 'half' : 'open', mouth: f > 24 && f < 60 ? 'dot' : f < 20 ? 'smile' : 'flat', blush: false, fade: gone || undefined }; }, grip: [f => SNAP.hand(f)], prop: (d, f) => { const [x, y] = SNAP.glove(f); GAUNTLET(d, x, y, f, f > 8 && f < 24); },
    after: (d, f, P, o) => { if ((o.t ?? 1) < 1) return; if (f > 22 && f < 28) { const [x, y] = SNAP.glove(22), r = (f - 22) * 4; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; line(d, x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 3), y + Math.sin(a) * (r + 3), '#ffffff'); } } if (f > 30 && f < 50) for (let i = 0; i < 12; i++) { const q = f - 30 - i; if (q > 0 && q < 12) put(d, 26 + i * 3 + q * 1.4, 40 - (i * 7) % 16 - q * .8, i % 2 ? mix(GREEN, '#8f8bb8', .5) : '#8f8bb8'); } } },
});
/* The little ones, as small as they are when they help him. They come out of nowhere because they were there all along: the eyes
   open first, then the colour runs in from nose to tail, and it goes the other way when they hide again.
   (x, y): left end and feet. k: 0 not to be seen, up to .25 the eyes, 1 all of it. o.look: -1 or 1, o.flip: looks to the right, o.eye: open, shut or happy */
const TOT = ['...oo......', '.ooooo..oo.', 'oooooo.o..o', 'oooooooo..o', '.oooooooooo', '..oooooooo.', '..o....o...'];
const tot = (d, x, y, c, k = 1, o = {}) => {
  if (k <= 0) return; x = Math.round(x); y = Math.round(y); const l = layer(), n = 11 * ramp(k, .25, 1), at = i => o.flip ? x + 10 - i : x + i;
  if (n > 0) { TOT.forEach((r, j) => [...r].forEach((q, i) => { if (q === 'o' && i < n) put(l, at(i), y - 6 + j - (j > 5 && i === 2 && o.step ? 1 : 0), typeof c === 'function' ? c(i, j) : c); })); stamp(d, l); }
  const e = Math.min(at(1), at(3)), right = (o.look ?? (o.flip ? 1 : -1)) > 0 ? 1 : 0; if (k < .12 || o.eye === 'shut') { rect(d, e, y - 4, 3, 1, INK); return; } if (o.eye === 'happy') { put(d, e, y - 3, INK); put(d, e + 1, y - 4, INK); put(d, e + 2, y - 3, INK); return; }
  rect(d, e, y - 5, 3, 3, '#ffffff'); rect(d, e + right, y - (o.down ? 4 : 5), 2, 2, INK); put(d, e + right, y - (o.down ? 4 : 5), '#ffffff');
};
const TINTS = ['#22d3ee', '#fbbf24', '#f472b6'];
/* where they are: in front of him, on his back, and right on top of him */
const SPOTS = P => [[1, 47], [41, 28 + (P.bob || 0)], [P.head[0] - 3, P.head[1] - 9]];
const cameleon = (f, on, off) => Math.min(ramp(f, on, on + 14), 1 - ramp(f, off, off + 12)); // seen between on and off
/* what he is thinking of shows on his skin: a strawberry, a cookie with chocolate, a melon */
const FOODS = [(x, y) => y < 25 && x > 22 && x < 40 ? '#4fb84a' : (x + 3 * (Math.floor(y / 4) % 2)) % 6 < 1 && y % 4 < 2 ? '#ffe39a' : '#ff4f6d', (x, y) => !(x > 20 && x < 32 && y > 24 && y < 38) && hash(Math.floor(x / 2), Math.floor(y / 2)) > .8 ? '#5a3420' : '#dba45c', (x, y) => y > 38 && y < 44 && x > 30 && x < 45 ? '#ff5a6a' : Math.sin(x * .9 + Math.sin(y * .7)) > .25 ? '#2f8f3f' : '#7fd65f'];
const shown = f => fadeTo(SKIN, FOODS[Math.floor(f / 32) % 3], Math.min(ramp(f % 32, 2, 9), 1 - ramp(f % 32, 24, 31)));
const BOWL = (d, x, y, a) => { const l = layer(), c = Math.cos(a), s = Math.sin(a); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const p = i + .5 - x, q = j + .5 - y, u = p * c + q * s, v = -p * s + q * c; if (v > -3 && v < 3 && Math.abs(u) < 7.4 - Math.max(0, v) * 1.1) put(l, i, j, v < -1.7 ? '#dff1ff' : Math.abs(u) < 1.6 && v > -.6 && v < 1.6 ? '#ffffff' : '#5b9dff'); } stamp(d, l, { shade: false }); };
/* the bowl: he bangs it twice, turns it over, and one crumb falls out */
const PLEA = f => { const bang = bump2(f, 8, 12, 13, 15) + bump2(f, 17, 21, 22, 24), up = ease(ramp(f, 34, 42)) * (1 - ease(ramp(f, 70, 78))); return { x: 10, y: 44 - 7 * bang - 13 * up, a: Math.PI * ease(ramp(f, 40, 48)) * (1 - ease(ramp(f, 66, 74))) }; };
const bump2 = (f, a, b, c, d) => ease(ramp(f, a, b)) * (1 - ramp(f, c, d));
Object.assign(A, {
  'team-call': { group: 'Using subagents', name: 'They were there all along', about: 'He calls the little ones', once: 1, len: 88, pose: f => { const see = f < 14 ? 0 : f < 28 ? 1 : f < 42 ? 2 : f < 56 ? 3 : 0, joy = f > 50 && f < 70; return { hx: f < 14 ? Math.round(1.5 * Math.sin(f / 3)) : 0, hy: see === 1 ? 2 : see === 3 ? 2 : 0, lx: f < 14 ? 1.6 * Math.sin(f / 2.4) : see === 1 ? -1.4 : see === 2 ? 1.6 : 0, ly: see === 1 ? 1.2 : see === 2 ? -.2 : see === 3 ? -1.6 : 0, eye: joy ? 'happy' : f > 40 && f < 50 ? 'wide' : 'open', mouth: f > 2 && f < 12 ? (f % 5 < 3 ? 'dot' : 'flat') : 'smile', tap: f < 14 && f % 6 < 3 ? 2 : 0, curl: .3 * wave(f, 2) }; },
    after: (d, f, P) => { if (f > 2 && f < 14) for (let i = 0; i < 2; i++) { const n = f - 3 - i * 4; if (n >= 0 && n < 7) art(d, 8 - n, 24 - n - i * 2, ['.##', '.#.', '##.'], { '#': GOLD }); } SPOTS(P).forEach(([x, y], i) => { const j = f > 52 && f < 72 ? 3 * arc(((f + i * 3) % 9) / 9) : 0; tot(d, x, y - j, TINTS[i], cameleon(f, 14 + i * 13, 72 + i * 2), { eye: j ? 'happy' : f % 40 === 30 ? 'shut' : 'open', flip: i === 1 && f < 50 }); }); } },
  'team-watch': { group: 'Using subagents', name: 'One eye on each of them', about: 'The little ones are at work', pop: 14, len: 96, pose: f => { const nap = f > 44 && f < 78, jolt = f > 66 && f < 72; return { front: true, lx: nap ? 0 : -1.7, ly: nap ? -1.7 : 1, l2: nap ? [0, -1.7] : [1.7, 1], eye: jolt ? 'shut' : 'open', hy: jolt ? (f % 4 < 2 ? 2 : -1) : 0, mouth: nap ? 'dot' : 'flat', curl: .3 * wave(f, 2) }; },
    after: (d, f, P, o) => { const k = o.t ?? 1, a = f % 12, hit = a > 5 && a < 8, y = 47, z = f > 26 && f < 68;
      const at = ease(ramp(k, .4, 1)); if (k > .4) fromBelow(d, 10 * (1 - at), l => flat(l, 1, 44, 5, 4, kind(Math.floor(f / 24)))); if (k > .85) { const l = layer(); line(l, 10, 43, hit ? 6 : 10, hit ? 42 : 37, '#c98a3a'); rect(l, hit ? 4 : 8, hit ? 41 : 35, 4, 2, '#cfd3ea'); stamp(d, l, { shade: false }); if (hit) { put(d, 1, 41, GOLD); put(d, 6, 40, GOLD); } }
      tot(d, 8, y, TINTS[0], k, { step: a < 6 });
      if (k > .4) fromBelow(d, 12 * (1 - at), l => flat(l, 61, 39, 6, 8, PAPER)); if (k >= 1) { const n = Math.floor(f / 8) % 6; for (let i = 0; i < 3; i++) if (n > i) rect(d, 62, 40 + i * 2, i === 2 ? 2 : 4, 1, '#8b86a8'); } tot(d, 49, y, TINTS[1], k, { flip: 1, step: f % 16 < 8 });
      const [u, v] = P.head; tot(d, u - 4, v - 13 - (f > 67 && f < 76 ? 4 * arc((f - 67) / 9) : 0), TINTS[2], k, { eye: z ? 'shut' : 'open', look: f % 24 < 12 ? -1 : 1 }); if (z) { const n = (f - 28) % 16; if (n < 12) art(d, u + 6 + Math.round(n / 3), v - 17 - Math.round(n / 2), n < 5 ? ['##', '##'] : ['###', '.#.', '###'], { '#': '#b9b2e6' }); } } },
  'team-teach': { group: 'Using subagents', name: 'Teaches them to change colour', about: 'One of them gets it wrong', once: 1, len: 104, pose: f => { const c = [SKIN, solid('#f472b6'), solid('#5b9dff'), bands(f * 2), SKIN], t = [14, 34, 66, 92], i = t.filter(q => f >= q).length, wrong = f > 44 && f < 58; return { fill: i ? fadeTo(c[i - 1], c[i], ramp(f, t[i - 1], t[i - 1] + 5)) : SKIN, hy: [14, 34, 66].some(q => f >= q - 4 && f < q) ? 1 : [14, 34, 66].some(q => f >= q && f < q + 5) ? -2 : 0, lx: wrong ? 1.6 : -1.2, ly: wrong ? 0 : .8, eye: wrong && f < 54 ? 'half' : f > 74 && f < 88 ? 'happy' : 'open', mouth: wrong ? 'flat' : 'smile', curl: .3 * wave(f, 2) }; },
    after: (d, f, P) => SPOTS(P).forEach(([x, y], i) => { const own = TINTS[i], lag = 5 + i * 2, bad = i === 1 && f >= 34 + lag && f < 56, c = f < 14 + lag ? own : f < 34 + lag ? '#f472b6' : bad ? '#fbbf24' : f < 66 + lag ? '#5b9dff' : f < 92 ? (u, v) => kind((u + v + f / 2) / 2) : own, j = f > 72 && f < 90 ? 3 * arc(((f + i * 3) % 9) / 9) : bad && f > 50 ? 1.5 * arc((f - 50) / 6) : 0; tot(d, x, y - j, c, Math.min(cameleon(f, i * 2 - 4, 90 + i), 1), { eye: j > 1 ? 'happy' : bad && f > 47 && f < 50 ? 'shut' : 'open', look: i === 1 && f < 50 ? 1 : -1, down: bad }); if (bad && f > 44) mark(d, x + 12, y - 14, '?', '#f59e0b'); }) },
  'team-thanks': { group: 'Using subagents', name: 'A pat for each of them', about: 'The little ones are done', once: 1, len: 96, pose: f => { const n = bump2(f, 6, 13, 22, 28), t = ease(ramp(f, 26, 34)) * (1 - ease(ramp(f, 52, 60))), up = f > 58 && f < 70; return { hx: -2 * n, hy: 6 * n + (up ? 1 + Math.round(Math.sin(f)) : 0), lx: n > .3 ? -1.2 : t > .3 ? 1.6 : up ? 0 : f > 80 ? -1.4 : 0, ly: n > .3 ? 1 : up ? -1.6 : f > 80 ? 1 : 0, eye: n > .7 || up ? 'happy' : 'open', blush: 2, tailTo: t > .02 ? [47, 21 + Math.round(1.6 * Math.sin(f / 1.6)), t, 'pat'] : undefined }; },
    after: (d, f, P) => { SPOTS({ ...P, head: [P.head[0], P.head[1]] }).forEach(([x, y], i) => { const t = [13, 34, 58][i], pat = f > t && f < t + 14; tot(d, x, y + (pat && f % 4 < 2 && i === 1 ? 1 : 0), TINTS[i], i ? cameleon(f, i * 2 - 4, 70 + i * 3) : Math.min(1, Math.max(1 - ramp(f, 72, 82), f < 92 ? .2 : 0)), { eye: pat ? 'happy' : !i && (f === 86 || f === 87 || f > 90) ? 'shut' : 'open' }); const k = f - t - 3; heart(d, x + (i ? 12 : 1), y - 10 - k / 2, k, 17 - k); }); } },
  'hungry-shows': { group: 'Hungry', name: 'You can see what he thinks of', about: 'He does not say it, his skin does', len: 96, pose: f => { const g = f % 32, on = g > 8 && g < 25, last = f > 64; return { fill: shown(f), fat: on ? .7 * Math.abs(Math.sin(g * .8)) : 0, hy: 1, lx: last && g > 14 && on ? 1.6 : -.4, ly: last && g > 14 && on ? .8 : -1.2, eye: last && g > 14 && g < 22 ? 'wide' : last && g > 21 && g < 27 ? 'shut' : on ? 'happy' : 'half', mouth: last && g > 14 ? 'flat' : on ? 'blep' : 'flat', blush: last ? 2 : 1, curl: .3 * wave(f, 2) }; }, after: (d, f, P) => { const k = f % 32 - 11; if (k > 0 && k < 12) { const x = P.head[0] - 6, y = P.head[1] + 7 + (k > 5 ? (k - 5) ** 2 * .5 : 0); if (y < 46) rect(d, x, y, 1, Math.min(3, k), '#6cc4ec'); } } },
  'hungry-bowl': { group: 'Hungry', name: 'Shows you his empty bowl', about: 'One crumb is left in it', stash: 1, len: 96, pose: f => { const b = PLEA(f), up = b.a > 1, eat = f > 54 && f < 66, you = f > 22 && f < 36 || f > 78 && f < 92; return { paw: [Math.round(b.x) + 5, Math.round(b.y) - 1], lx: you ? 0 : -1.2, ly: you ? 0 : f > 50 && f < 58 ? 1.4 : up ? -.2 : 1, eye: you ? (f % 14 < 2 ? 'shut' : 'open') : eat && f > 58 ? 'happy' : up && f < 56 ? 'wide' : 'half', mouth: you ? 'sad' : f > 54 && f < 58 ? 'open' : f > 58 && f < 66 && f % 4 < 2 ? 'dot' : 'flat', hy: you ? 2 : 1, curl: -.2, blush: false }; }, prop: (d, f) => { const b = PLEA(f); BOWL(d, b.x, b.y, b.a); if (Math.abs(b.y - 44) < 1 && (f === 14 || f === 15 || f === 23 || f === 24)) for (const x of [0, 19]) put(d, x, 42, GOLD); },
    after: (d, f, P, o) => { if ((o.t ?? 1) < 1) return; const m = [P.head[0] - 7, P.head[1] + 4], k = f - 48, y = Math.min(46, 35 + k * k * .3); if (k < 0) return; const out = f < 54 ? 0 : f < 57 ? (f - 53) / 3 : Math.max(0, 1 - (f - 56) / 3), at = [10, 46], e = [m[0] + (at[0] - m[0]) * out, m[1] + (at[1] - m[1]) * out]; if (out > 0) { line(d, m[0], m[1], e[0], e[1], '#ff6b8f'); rect(d, e[0] - 1, e[1] - 1, 2, 2, '#ff6b8f'); } if (f < 57) rect(d, 10, y, 2, 2, '#dba45c'); else if (out > 0) rect(d, e[0], e[1], 2, 2, '#dba45c'); } },
  'hungry-lolly': { group: 'Hungry', name: 'Takes his own tail for a lollipop', about: 'It was not a good idea', once: 1, len: 100, pose: f => { const near = ease(ramp(f, 14, 28)) * (1 - ease(ramp(f, 66, 78))), lick = f > 36 && f < 56, ew = f > 57 && f < 76; return { tailTo: near > .02 ? [9, 29, near, 'lolly'] : undefined, lx: f < 14 ? 1.6 : near > .3 ? -1.2 : 0, ly: f < 14 ? .4 : 0, hy: f < 12 ? 1 : lick ? (f % 8 < 4 ? 1 : 0) : 0, hx: ew ? 1 : 0, eye: f > 6 && f < 34 ? 'wide' : lick ? 'happy' : ew ? (f < 62 ? 'wide' : 'shut') : 'half', mouth: ew ? (f < 62 ? 'flat' : 'blep') : f > 20 && f < 36 ? 'open' : 'flat', dx: ew && f > 62 && f % 4 < 2 ? 1 : 0, blush: false }; },
    after: (d, f, P) => { const near = ease(ramp(f, 14, 28)) * (1 - ease(ramp(f, 66, 78))), k = Math.min(ramp(f, 4, 10), 1 - ramp(f, 56, 60)); if (P.tip && k > 0) { const [x, y] = P.tip, l = layer(), r = 5.2 * k; for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const h = Math.hypot(i, j); if (h <= r && !(x > 15 && P.over?.[Math.round(y + j) * W + Math.round(x + i)])) put(l, x + i, y + j, Math.floor((Math.atan2(j, i) / TAU + h / 7 + 3) * 4) % 2 ? '#ff6b9d' : '#fff6fa'); } stamp(d, l, { shade: false }); }
      if (f > 36 && f < 56 && f % 8 < 5) { const m = [P.head[0] - 7, P.head[1] + 4]; line(d, m[0], m[1], 14, 28 + (f % 8), '#ff6b8f', 2); } } },
});
A['hang-dangle'] = { group: 'roof', name: 'Dangles by his tail', pose: f => ({ front: true, hang: true, air: true, notail: true, armL: 1 + .3 * wave(f, 2), armR: 1 - .3 * wave(f, 2), dx: Math.round(2.4 * wave(f)), dy: 9, eye: f % 48 > 40 && f % 48 < 44 ? 'shut' : 'open' }), under: (d, f) => { const l = layer(), x = 34 + Math.round(2.4 * wave(f)); for (let i = 0; i <= 30; i++) { const t = i / 30; ell(l, 34 + (x - 34) * t * t + Math.sin(t * 6.2) * 1.6, 7 + 16 * t, 1.5, 1.5, GREEN); } ell(l, 31, 8, 3.6, 1.6, GREEN); part('body'); l.forEach((c, i) => { if (c) l[i] = SKIN(i % W, Math.floor(i / W)); }); stamp(d, l); } };
/* rare surprises */
const CACTUS = (d, x, y) => { x = Math.round(x); const l = layer(), c = '#c9cbdc'; rect(l, x, y - 11, 3, 11, c); rect(l, x - 3, y - 8, 2, 4, c); rect(l, x - 3, y - 5, 4, 2, c); rect(l, x + 4, y - 9, 2, 4, c); rect(l, x + 2, y - 6, 4, 2, c); stamp(d, l); };
const CACTI = (d, f) => { const x = -8 + (f % 24) * 3.3; CACTUS(d, x, 48); };
const DIGIT = Object.fromEntries('###|#.#|#.#|#.#|### .#.|##.|.#.|.#.|### ###|..#|###|#..|### ###|..#|###|..#|### #.#|#.#|###|..#|..# ###|#..|###|..#|### ###|#..|###|#.#|### ###|..#|..#|.#.|.#. ###|#.#|###|#.#|### ###|#.#|###|..#|###'.split(' ').map((g, i) => [i, g.split('|')]));
/* what can come out of the hat instead of a rabbit; all stand on row 36 */
const VISITORS = {
  rabbit: (d, f) => { const l = layer(), t = f % 8 < 4 ? 1 : 0; rect(l, 4, 8 + t, 3, 12, '#f3f6ff'); rect(l, 11, 7 - t, 3, 13, '#f3f6ff'); ell(l, 9, 22, 8, 7, '#f3f6ff'); rect(l, 4, 27, 11, 12, '#f3f6ff'); stamp(d, l); rect(d, 5, 11 + t, 1, 8, '#ff8fb1'); rect(d, 12, 10 - t, 1, 9, '#ff8fb1'); for (const x of [4, 11]) { rect(d, x, 18, 4, 4, '#e8374a'); rect(d, x + 1, 19, 2, 2, INK); put(d, x + 1, 19, '#fff'); } line(d, 3, 16, 7, 18, INK); line(d, 14, 16, 10, 18, INK); rect(d, 3, 24, 13, 5, INK); for (let i = 0; i < 6; i++) { rect(d, 4 + i * 2, 24, 1, 2, '#fff'); rect(d, 5 + i * 2, 27, 1, 2, '#fff'); } },
  tentacle: (d, f) => { const l = layer(), p = []; for (let i = 0; i <= 50; i++) { const t = i / 50, g = t > .6 ? (t - .6) * 11 : 0, x = 9 + Math.sin(t * 4 + f * .45) * 3.4 * t + (t > .6 ? -Math.sin(g) * 4 : 0), y = 38 - 29 * Math.min(t, .66) / .66 + (t > .6 ? 4 - Math.cos(g) * 4 : 0); p.push([x, y]); disc(l, x, y, 7.4 - 4.6 * t); } l.forEach((v, i) => { if (v) l[i] = '#8b5cf6'; }); stamp(d, l); p.forEach(([x, y], i) => { if (i % 6 === 2) rect(d, x - 2, y, 2, 2, '#f7c6ff'); }); },
  snake: (d, f) => { const l = layer(); for (let y = 14; y < 40; y++) { const x = 9 + Math.round(4 * Math.sin((y + f * .3) * .75)); rect(l, x - 2, y, 5, 1, Math.floor((y + 60) / 4) % 2 ? '#fbbf24' : '#e8507a'); } stamp(d, l); const h = layer(); ell(h, 8, 11, 7, 5, '#7ed957'); stamp(d, h); for (const x of [4, 10]) { rect(d, x, 8, 3, 3, '#fff'); put(d, x + 1, 9, INK); } rect(d, 3, 13, 10, 1, INK); if (f % 8 < 5) { rect(d, 6, 14, 1, 4, '#ff4f6d'); put(d, 5, 18, '#ff4f6d'); put(d, 7, 18, '#ff4f6d'); } },
};
const saucer = (d, f, y) => { const l = layer(); ell(l, 34, y, 25, 5, '#8f8bd6'); stamp(d, l); const b = layer(); ell(b, 34, y + 4, 11, 3, '#6b63c4'); stamp(d, b); for (let i = 0; i < 6; i++) rect(d, 13 + i * 8, y, 2, 2, (i + Math.floor(f / 4)) % 3 ? '#4a4080' : kind(i)); };
const canopy = d => { const l = layer(); for (let y = 0; y < 11; y++) for (let x = 14; x < 55; x++) if (((x - 34) / 20) ** 2 + ((y - 10) / 10) ** 2 <= 1) put(l, x, y, Math.floor((x - 14) / 8) % 2 ? '#fff' : '#e8374a'); stamp(d, l); };
const WEB = (x, y, head) => (y > 36 && !head ? '#3f63e8' : (x + y) % 6 === 0 || (x - y + 60) % 6 === 0 ? '#a81c35' : '#e8374a');
Object.assign(A, {
  'egg-spider': { group: 'egg', name: 'Spider Rollo', about: 'Swings past on his tail', pose: f => ({ air: true, dangle: true, paddle: true, tailTo: [65, 38, 1, 'rope'], lx: -1, ly: .4, fill: WEB, eye: 'mask', mouth: 'none', blush: false }), prop: (d, f, P, o) => { if (!o.plain) for (let y = 0; y < 4; y++) put(d, 34, y, '#f3f6ff'); } },
  'egg-spin': { group: 'part', name: 'Spider roll', pose: f => ({ air: true, ball: Math.floor(f / 1.5), fill: WEB }) },
  'hang-shiver': { group: 'roof', name: 'Clings on, terrified', pose: f => ({ air: true, hang: true, dx: f % 4 < 2 ? 1 : 0, eye: 'wide', lx: -1, ly: -.6, mouth: 'open', fill: () => mix(GREEN, '#ffffff', .45) }), prop: (d, f, P) => sweat(d, f, P.head[0] - 13, P.head[1] - 8) },
  'egg-run': { group: 'part', name: 'Runs for his life', pose: f => ({ walk: f * 1.5, bob: f % 4 < 2 ? 0 : 1, eye: 'wide', mouth: 'open', lx: 1, hx: -1, uncurl: .6 }) },
  'egg-worry': { group: 'part', name: 'Worried', pose: f => ({ eye: 'wide', mouth: 'flat', lx: -1, dx: f % 6 < 3 ? 1 : 0, curl: .5, hy: 1 }) },
  'egg-hit': { group: 'part', once: 1, name: 'Hit by a snowball', pose: f => ({ eye: f < 6 ? 'shut' : 'open', mouth: f < 6 ? 'open' : 'flat', hx: f < 3 ? 2 : 0, dx: f < 3 ? 1 : 0, fill: (x, y) => y < 24 + 4 * Math.sin(x) + 4 ? '#f3f6ff' : GREEN }) },
  'egg-nose': { group: 'part', once: 1, name: 'Looks at it closely', pose: f => ({ hx: -Math.round(3 * ramp(f, 4, 10) * (1 - ramp(f, 40, 46))), hy: Math.round(3 * ramp(f, 4, 10) * (1 - ramp(f, 40, 46))), lx: -1.4, ly: .8, eye: f > 34 ? 'wide' : 'open', mouth: 'flat' }) },
  'egg-lick': { group: 'part', name: 'Licks your pointer', pose: f => ({ mouth: 'yawn', eye: 'wide', hx: -1, track: true }) },
  'egg-ew': { group: 'part', once: 1, name: 'That was not a fly', pose: f => ({ mouth: f < 26 ? 'blep' : 'sad', eye: f < 6 ? 'wide' : f < 26 ? 'shut' : 'half', dx: f > 5 && f < 24 && f % 4 < 2 ? 1 : 0, hy: f < 26 ? 1 : 0 }) },
  'egg-egg': { group: 'egg', raw: 1, name: 'A strange egg', about: 'He hatches it by accident', pose: () => ({ air: true }), prop: (d, f, P, o) => { const l = layer(); ell(l, 34, 38, 7.6, 9.6, '#fff6e2'); stamp(d, l); for (const [x, y, r] of [[30, 35, 2], [37, 40, 2.4], [35, 32, 1.4], [30, 43, 1.4]]) ell(d, x, y, r, r, o.tone || '#22d3ee'); if (o.crack) for (const [i, j] of [[27, 37], [28, 36], [29, 37], [30, 38], [31, 37], [32, 36], [33, 37], [34, 38], [35, 37], [36, 36], [37, 37], [38, 38], [39, 37], [40, 36], [41, 37]].slice(0, o.crack * 5)) put(d, i, j, INK); } },
  'egg-yarn': { group: 'part', raw: 1, name: 'Runaway yarn', pose: () => ({ air: true }), prop: d => { const l = layer(); ell(l, 34, 26, 23, 23, '#e8507a'); stamp(d, l); for (const [cx, cy, r] of [[20, 14, 14], [20, 14, 18], [20, 14, 22], [50, 40, 15], [50, 40, 19], [46, 8, 12], [46, 8, 16], [16, 44, 14], [16, 44, 18]]) for (let i = 0; i < 160; i++) { const x = cx + Math.cos(TAU * i / 160) * r, y = cy + Math.sin(TAU * i / 160) * r; if (Math.hypot(x - 34, y - 26) < 21.5) put(d, x, y, r % 4 ? '#ff8fb1' : '#b83560'); } } },
  'egg-snowed': { group: 'egg', once: 1, name: 'Snowed under', about: 'The little ones started it', pose: f => ({ eye: f < 14 ? 'half' : f < 32 ? 'shut' : 'open', mouth: f < 32 ? 'flat' : 'smile', dx: f > 15 && f < 32 ? (f % 4 < 2 ? 2 : -2) : 0, curl: f > 15 && f < 32 ? .6 * wave(f, 8) : 0, fill: (x, y) => { const k = 1 - ramp(f, 18, 30); return k > 0 && y < 24 + 15 * k + 2 * Math.sin(x * 1.1) ? '#f3f6ff' : GREEN; } }), after: (d, f) => { if (f > 16 && f < 36) for (let i = 0; i < 16; i++) { const k = (f - 16 + i * 3) % 14, s = i % 2 ? 1 : -1; if (f - 16 > k) rect(d, 32 + s * (10 + k * 1.6 + i % 5), 26 + (i % 4) * 3 - 5 * arc(k / 9) + k * k * .1, 2, 2, '#fff'); } } },
  'egg-fin': { group: 'egg', name: 'Shark?', about: 'Look closer', pose: f => ({ low: 5, hy: 9, lx: -1, walk: undefined, eye: 'open' }), prop: d => { const l = layer(); poly(l, [[31, 38], [35, 18], [45, 6], [43, 18], [49, 38]], '#8d93c4'); stamp(d, l); rect(d, 37, 24, 1, 10, '#6d679c'); rect(d, 40, 20, 1, 14, '#6d679c'); } },
  'egg-land': { group: 'egg', once: 1, name: 'Hero landing', about: 'After the swing', pose: f => { const up = ramp(f, 14, 22), y = 60 - ramp(f, 24, 42) * 50; return { low: 4 * (1 - up), hy: Math.round(4 * (1 - up)), uncurl: .8 * (1 - up), eye: f < 34 ? 'mask' : f < 38 ? 'shut' : 'open', mouth: f < 34 ? 'none' : 'flat', blush: f > 34, paw: f < 18 ? [15, 43] : undefined, lx: -1, fill: (a, b) => b < y ? WEB(a, b) : SKIN(a, b) }; }, prop: (d, f) => { if (f < 10) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) rect(d, 32 + s * (14 + f * 1.3 + i * 3), 46 - i * (f / 5), 2, 2, '#8f8bb8'); } },
  'egg-rocket': { group: 'egg', name: 'Rocket Rollo', about: 'Late for something', pose: f => ({ air: true, dy: -8 + (f % 6 < 3 ? 0 : 1), lx: -1.4, ly: 0, eye: 'wide', mouth: 'open', glasses: true }), prop: (d, f) => { const o = f % 6 < 3 ? 0 : 1, l = layer(); ell(l, 32, 43 + o, 21, 4.4, '#ece9ff'); poly(l, [[48, 39 + o], [57, 33 + o], [54, 44 + o]], '#e8374a'); stamp(d, l); const n = layer(); ell(n, 14, 43 + o, 5, 3.6, '#e8374a'); stamp(d, n); for (const x of [26, 34, 42]) rect(d, x, 42 + o, 3, 2, '#22d3ee'); const w = f % 4 < 2 ? 12 : 8; for (let x = 0; x < w; x++) for (let y = -2; y <= 2; y++) if (Math.abs(y) <= 2.4 * (1 - x / w)) put(d, 54 + x, 43 + o + y, x < 4 ? '#fff3cf' : x < 8 ? GOLD : '#ff7a3d'); } },
  'egg-ufo': { group: 'egg', name: 'Taken for a ride', about: 'They only wanted to say hello', pose: f => ({ air: true, front: true, dy: -2 + Math.round(wave(f)), notail: true, headOnly: true, lx: 1.4 * wave(f, 2), ly: 0, eye: 'open', mouth: 'dot' }), prop: (d, f) => { const y = 40 + Math.round(wave(f)); saucer(d, f, y); for (let a = 0; a < 90; a++) { const g = Math.PI * (1 + a / 89), x = Math.round(34 + Math.cos(g) * 19), v = Math.round(y - 4 + Math.sin(g) * 30); if (!get(d, x, v)) put(d, x, v, '#a9dcff'); } for (const [i, j] of [[-12, -22], [-13, -21], [-14, -20], [-14, -19]]) put(d, 34 + i, y + j, '#fff'); } },
  'egg-saucer': { group: 'part', raw: 1, name: 'Empty saucer', pose: () => ({ air: true, front: true }), prop: (d, f) => { const y = 40 + Math.round(wave(f)); saucer(d, f, y); for (const x of [26, 42]) { const l = layer(); ell(l, x, 25, 5, 6, '#b7f35a'); stamp(d, l); rect(d, x - 2, 24, 4, 3, INK); put(d, x - 2, 24, '#fff'); line(d, x, 18, x + (x < 34 ? -1 : 1), 14, '#7fb83a'); rect(d, x - 1 + (x < 34 ? -1 : 1), 13, 2, 2, '#b7f35a'); const b = layer(); ell(b, x, 34, 4, 4, '#b7f35a'); stamp(d, b); } saucer(d, f, y); for (let a = 0; a < 90; a++) { const g = Math.PI * (1 + a / 89), x = Math.round(34 + Math.cos(g) * 19), v = Math.round(y - 4 + Math.sin(g) * 30); if (!get(d, x, v)) put(d, x, v, '#a9dcff'); } for (const [i, j] of [[-12, -22], [-13, -21], [-14, -20], [-14, -19]]) put(d, 34 + i, y + j, '#fff'); } },
  'egg-chute': { group: 'egg', name: 'Back by parachute', about: 'After the rocket', pose: f => ({ air: true, paddle: f % 24 < 12, lx: -1, ly: 1.2, eye: 'wide', glasses: true, bob: 0 }), under: d => { for (const x of [18, 28, 40, 50]) line(d, x, 9, 36, 27, '#cfd3ea'); }, prop: d => canopy(d) },
  'egg-canopy': { group: 'part', raw: 1, name: 'Parachute', pose: () => ({ air: true }), prop: d => canopy(d) },
  'egg-sleigh': { group: 'egg', name: 'Rollo Claus', about: 'Only with the Santa hat on', pose: f => ({ air: true, santa: true, dy: -7 + Math.round(wave(f)), lx: -1.2, ly: 0 }), prop: (d, f) => { const y = Math.round(wave(f)), g = layer(); ell(g, 49, 33 + y, 7, 6.5, '#8a5a3a'); stamp(d, g); rect(d, 47, 26 + y, 5, 2, GOLD); const l = layer(); poly(l, [[14, 34 + y], [20, 38 + y], [54, 38 + y], [59, 31 + y], [57, 45 + y], [20, 45 + y], [14, 40 + y]], '#e8374a'); stamp(d, l); rect(d, 20, 39 + y, 35, 1, GOLD); const k = layer(); line(k, 13, 49 + y, 57, 49 + y, GOLD); line(k, 13, 49 + y, 10, 46 + y, GOLD, 2); line(k, 13, 49 + y, 57, 49 + y, GOLD, 2); for (const x of [23, 49]) line(k, x, 45 + y, x, 49 + y, GOLD, 2); stamp(d, k, { shade: false }); } },
  'egg-firefly': { group: 'egg', once: 1, name: 'Eats a firefly', about: 'It was not a fly', pose: f => ({ lx: f < 14 ? -1.4 : f < 20 ? -.4 : f < 40 ? .2 * (f % 4 - 2) : 0, ly: f < 10 ? -.6 : f < 20 ? 0 : 1, eye: f < 14 ? 'open' : f < 19 ? 'happy' : f < 40 ? 'wide' : 'half', mouth: f > 5 && f < 13 ? 'open' : f > 26 && f < 30 ? 'open' : f > 18 && f < 40 ? 'dot' : 'flat', bob: f === 27 || f === 28 ? -1 : 0, fill: (x, y) => { const on = f < 14 || f > 44 ? 0 : (.45 + .55 * Math.abs(wave(f, 3))) * Math.min(1, (45 - f) / 4), k = Math.max(0, 1 - Math.hypot(x - 37, y - 38) / 19) * on; return mix(GREEN, '#fff27a', Math.round(k * 6) / 6); } }), prop: (d, f, P) => {
    const m = [P.head[0] - 7, P.head[1] + 4], p = n => { const t = Math.min(n, 9) / 9; return [-3 + 12 * t, 12 + 9 * t + 3 * Math.sin(t * 9)]; }, bug = (x, y) => { for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (Math.hypot(i, j) < 4 && (i + j) % 2 === 0 && !get(d, x + i, y + j)) put(d, x + i, y + j, '#b9a93c'); rect(d, x - 1, y - 1, 3, 3, '#fff27a'); put(d, x, y, '#fff'); };
    const hit = p(9), k = f < 7 ? 0 : f < 10 ? (f - 6) / 3 : Math.max(0, 1 - (f - 9) / 3), e = [m[0] + (hit[0] - m[0]) * k, m[1] + (hit[1] - m[1]) * k].map(Math.round); if (k > 0) line(d, m[0], m[1], e[0], e[1], '#ff6b8f', 1); if (f < 10) bug(...p(f).map(Math.round)); else if (k > 0) bug(...e);
    if (f > 26 && f < 40) for (const i of [0, 1, 2]) { const n = f - 27 - i * 2; if (n >= 0 && n < 9) { put(d, m[0] - 3 - n, m[1] - n * .6 - i, '#fff27a'); if (n < 4) put(d, m[0] - 2 - n, m[1] - n * .6 - i, '#fff'); } } } },
  'egg-rein': { group: 'part', name: 'Reindeer for a night', pose: f => ({ air: true, walk: f * 1.5, dy: -Math.round(1.5 * Math.abs(wave(f, 3))), antlers: true, lx: -1.2 }), prop: (d, f, P, o) => { const [x, y] = P.head, h = layer(); for (const [i, j] of [[3, -10], [3, -11], [2, -12], [1, -13], [3, -13], [4, -14], [9, -10], [10, -11], [11, -12], [12, -13], [10, -13], [10, -14]]) rect(h, x + i, y + j, 2, 2, '#b98046'); stamp(d, h, { shade: false }); if (o.nose) rect(d, x - 10, y, 3, 3, '#ff3b4e'); const l = layer(); rect(l, 33, 34, 3, 9, '#e8374a'); stamp(d, l, { shade: false }); const b = layer(); rect(b, 33, 43, 3, 3, GOLD); stamp(d, b, { shade: false }); put(d, 34, 45, INK); } },
  'egg-bubble': { group: 'egg', name: 'In a soap bubble', about: 'Up to the roof, then pop', pose: f => ({ air: true, paddle: f % 24 < 12, eye: 'wide', mouth: 'open', lx: 0, ly: -1, hy: -1, dy: -3, dx: -3, curl: .5 }), prop: (d, f) => { const s = .5 * wave(f, 2); for (let a = 0; a < 200; a++) { const g = TAU * a / 200, x = 35 + Math.cos(g) * (26 + s), y = 26 + Math.sin(g) * (24 - s); put(d, x, y, g > 3.4 && g < 4.6 ? '#ffffff' : a % 40 < 14 ? '#f7a8d8' : a % 40 < 28 ? '#8fe3ff' : '#c4b5fd'); } rect(d, 18, 12, 2, 4, '#fff'); rect(d, 20, 9, 3, 2, '#fff'); rect(d, 52, 38, 2, 2, '#dff6ff'); } },
  'egg-ghost': { group: 'egg', raw: 1, name: 'A very small ghost', about: 'Boo', pose: () => ({ air: true }), prop: (d, f) => { const y = Math.round(1.5 * wave(f, 2)), l = layer(); ell(l, 34, 26 + y, 13, 12, '#f3f6ff'); rect(l, 21, 26 + y, 27, 15, '#f3f6ff'); for (let x = 21; x < 48; x++) { const h = Math.round(1.5 + 1.5 * Math.sin((x + f) * .9)); rect(l, x, 41 + y, 1, h, '#f3f6ff'); } stamp(d, l); for (const x of [27, 37]) { rect(d, x, 24 + y, 4, 5, INK); rect(d, x, 24 + y, 2, 2, '#22d3ee'); } rect(d, 32, 32 + y, 4, 3, INK); } },
  'egg-magic': { group: 'egg', stash: 1, name: 'Out of the hat', about: 'He does not know how either', pose: f => ({ lx: -1, ly: f < 24 ? .6 : 1, hx: 3, eye: f > 38 ? 'happy' : 'open', paw: WAND(f), mouth: 'flat' }), parts: [HATBOX, WANDP] },
  'egg-hat': { group: 'egg', stash: 1, name: 'That was not a rabbit', about: 'Something else lives in the hat', pose: f => { const s = f >= 20 && f < 44, k = ease(ramp(f, 19, 22)) * (1 - ease(ramp(f, 41, 47))); return { lx: -1, ly: f < 20 ? .6 : -.4, hx: 3, dx: Math.round(3 * k) + (s && f > 27 && f < 38 && f % 4 < 2 ? 1 : 0), dy: -Math.round(9 * arc(ramp(f, 19, 27))), eye: s ? 'wide' : 'open', mouth: s ? 'open' : 'flat', uncurl: .3 * k, blush: false, paw: f < 20 ? WAND(f) : [16, 26], fill: () => mix(GREEN, '#ffffff', .5 * k) }; }, parts: [(d, f, P, o) => {
    const k = f < 19 ? 0 : (f < 23 ? 1.12 * ease(ramp(f, 19, 22)) : 1 + .1 * Math.cos((f - 23) * 1.3) * (1 - ramp(f, 23, 32))) * (1 - ease(ramp(f, 41, 46))), sh = f > 10 && f < 20 ? (f % 4 < 2 ? 1 : -1) : 0;
    if (k > .02) { const l = layer(), l2 = layer(), y0 = Math.round(26 * (1 - k)), who = VISITORS[o.who] || VISITORS.rabbit; who(l, f); l.forEach((c, n) => { const y = Math.floor(n / W) + y0; if (c && y < 37 && y >= 0) d[y * W + n % W] = c; }); }
    HATBOX(d, f, P, o, sh); if (k > .02) rect(d, 4, 36, 11, 1, '#4a4386');
    if (f > 19 && f < 27) for (let i = 0; i < 10; i++) { const n = f - 19, g = -Math.PI * (i + .5) / 10; put(d, 9 + Math.cos(g) * n * 2.4, 32 + Math.sin(g) * n * 3 + n * n * .2, kind(i)); } }, (d, f, P) => { const q = f < 20 ? f : 0, l = layer(), [x, y] = f < 20 ? WAND(f) : [16 + (P.dx || 0), 26 + (P.dy || 0)]; line(l, x + 2, y + 1, x - 5 + (f >= 20 ? 6 : 0), y - 6 - (f >= 20 ? 2 : 0), INK, 2); stamp(d, l, { shade: false }); rect(d, x - 6 + (f >= 20 ? 6 : 0), y - 7 - (f >= 20 ? 2 : 0), 2, 2, '#fff'); }], after: (d, f, P) => { if (f > 20 && f < 36) mark(d, P.head[0] + 14, 6, '!'); } },
  'egg-dodge': { group: 'egg', once: 1, stash: 1, live: 1, name: 'Takes his time', about: 'Very slow, very cool', pose: f => { const a = arc(ramp(f, 5, 19)), j = arc(ramp(f, 19, 33)); return { glasses: true, shades: true, lx: -1, eye: 'open', mouth: f > 40 && f < 45 ? 'dot' : f > 34 && f < 40 ? 'open' : 'flat', blush: false, low: 5.4 * Math.min(1, a * 1.5), hy: Math.round(10 * Math.min(1, a * 1.5)), dy: -Math.round(17 * j), paddle: j > .2, uncurl: .8 * Math.max(a, j), curl: .2 * wave(f) }; }, under: (d, f, P, o) => { const k = Math.min(1, f / 5, (47 - f) / 5) * ((o.t ?? 1) < 1 ? 0 : 1); if (k > 0) for (let c = 0; c < 9; c++) { const x = 1 + c * 8, h = (f * (1 + c % 3 * .35) + c * 17) % 60; for (let i = 0; i < 6; i++) { const y = Math.round(h - i * 5); if (y > 0 && y < 45 && hash(c, i) < k + .1) art(d, x, y, [['#.#', '.#.', '#.#'], ['##.', '.#.', '.##'], ['.#.', '###', '#..'], ['#..', '#.#', '.#.']][(c + i + Math.floor(f / 6)) % 4], { '#': i ? (i < 3 ? '#1f8f5f' : '#17513f') : '#a8ffd2' }); } } }, after: (d, f, P, o) => { if ((o.t ?? 1) < 1) return; const shot = (a, b, y) => { const k = (f - a) / (b - a); if (k < 0 || k > 1) return; const x = -6 + 78 * k; for (let i = 0; i < 4; i++) { const cx = x - 6 - i * 6, r = 2 + i * .6; for (let g = 0; g < 12; g++) if (g % 3) put(d, cx + Math.cos(TAU * g / 12) * r * .5, y + Math.sin(TAU * g / 12) * r, i < 2 ? '#e8f7ff' : '#7f8fb8'); } flat(d, Math.round(x - 3), y - 1, 5, 3, GOLD); put(d, x + 2, y, '#fff3cf'); }; if (!o.solo) { shot(4, 20, 19); shot(18, 34, 44); } if (f > 30 && f < 41) { const m = [P.head[0] - 8, P.head[1] + 4], k = f < 36 ? ramp(f, 33, 35) : 1 - ramp(f, 36, 39), bx = f < 36 ? -6 + 2.4 * (f - 30) : m[0] - 11 * k, by = m[1]; if (k > 0) tongue(d, m[0] + 1, by, 11 * k); if (f < 39 && (f > 34 || !o.solo)) flat(d, Math.round(bx) - 2, by - 1, 4, 3, GOLD); } } },
  'egg-bullet': { group: 'part', raw: 1, name: 'In slow motion', pose: () => ({ air: true }), prop: d => { for (let i = 0; i < 5; i++) for (let g = 0; g < 14; g++) if (g % 3) put(d, 28 - i * 6 + Math.cos(TAU * g / 14) * (1 + i * .3), 26 + Math.sin(TAU * g / 14) * (2 + i * .6), ['#ffffff', '#e8f7ff', '#aebbe0', '#7f8fb8', '#566089'][i]); flat(d, 31, 25, 5, 3, GOLD); put(d, 36, 26, '#fff3cf'); } },
  'egg-freeze': { group: 'part', name: 'Does not move', pose: f => ({ eye: 'wide', mouth: 'flat', lx: f % 48 < 24 ? 1 : -1, ly: -1, dy: f % 12 < 2 ? -2 : 0, hy: 1, uncurl: .4, blush: false, fill: () => mix(GREEN, '#ffffff', .3) }), prop: (d, f, P) => sweat(d, f, P.head[0] - 13, P.head[1] - 9) },
  'egg-pipe': { group: 'part', raw: 1, name: 'A pipe', pose: () => ({ air: true }), prop: d => { const l = layer(); rect(l, 22, 14, 25, 38, '#3fbf4a'); stamp(d, l); rect(d, 26, 15, 3, 37, '#a6f08e'); rect(d, 40, 15, 4, 37, '#2a8a3a'); const c = layer(); rect(c, 18, 6, 33, 9, '#3fbf4a'); stamp(d, c); rect(d, 22, 7, 3, 7, '#a6f08e'); rect(d, 44, 7, 4, 7, '#2a8a3a'); } },
  'egg-coin': { group: 'part', raw: 1, name: 'A coin', pose: () => ({ air: true }), prop: (d, f) => { const w = [4, 3, 1, 3][Math.floor(f / 2) % 4], l = layer(); ell(l, 34, 26, w, 5, GOLD); stamp(d, l); if (w > 1) rect(d, 34, 23, 1, 6, '#fff3cf'); } },
  'egg-chomp': { group: 'egg', raw: 1, name: 'Eats all the dots', about: 'Wakka wakka', pose: () => ({ air: true }), prop: (d, f) => { const m = [.05, .45, .85, .45][Math.floor(f) % 4], l = layer(), t = layer(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = x + .5 - 34, v = y + .5 - 30; if (Math.hypot(u, v) < 13.2 && !(u < 2 && Math.abs(Math.atan2(v, -u)) < m)) put(l, x, y, GREEN); } poly(l, [[31, 18], [38, 9], [42, 10], [43, 21]], GREEN); for (let i = 0; i <= 40; i++) { const g = i / 40 * 5.4, r = 5 - g * .7; disc(t, 50 + Math.cos(1.9 - g) * r, 33 + Math.sin(1.9 - g) * r, 2.8); } t.forEach((v, i) => { if (v) l[i] = GREEN; }); part('ball'); l.forEach((v, i) => { if (v) l[i] = SKIN(i % W, Math.floor(i / W)); }); stamp(d, l); ell(d, 33, 23, 3.4, 3.4, PAPER); rect(d, 31, 22, 3, 3, INK); put(d, 31, 22, '#fff'); if (bare()) for (const [x, y] of [[41, 27], [38, 34], [43, 33]]) rect(d, x, y, 2, 2, mix(GREEN, '#2a1f66', .26)); } },
  'egg-spook': { group: 'part', raw: 1, name: 'Little chaser', pose: () => ({ air: true }), prop: (d, f, P, o) => { const l = layer(), c = o.scared ? '#4a55e8' : o.tone || '#f472b6'; ell(l, 34, 26, 11, 11, c); rect(l, 23, 26, 23, 13, c); for (let x = 23; x < 46; x++) rect(l, x, 39, 1, [3, 3, 2, 0, 0, 2][(x + Math.floor(f / 3) * 3) % 6], c); stamp(d, l); if (o.scared) { rect(d, 29, 23, 3, 3, '#ffe1d0'); rect(d, 37, 23, 3, 3, '#ffe1d0'); for (let i = 0; i < 12; i++) put(d, 28 + i, 32 + (Math.floor(i / 2) % 2), '#ffe1d0'); } else for (const x of [27, 37]) { rect(d, x, 21, 5, 6, '#fff'); rect(d, x, 23, 3, 3, INK); } } },
  'egg-runner': { group: 'egg', name: 'No internet', about: 'He passes the time', pose: f => { const k = f % 24; return { walk: f * 1.6, dy: -Math.round(15 * Math.pow(arc(ramp(k, 5, 20)), .8)), lx: -1.4, eye: 'open', mouth: 'flat', blush: false, fill: () => '#c9cbdc', air: k > 5 && k < 20 }; }, prop: (d, f) => CACTI(d, f), under: (d, f, P, o) => { for (let i = 0; i < 9; i++) { const x = (i * 8 + f * 3) % 72 - 2; rect(d, x, 49, 4 + i % 3, 1, '#8b86a8'); } const n = String(Math.floor((o.score || 0) + f * 2)).padStart(5, '0'); word(d, 44, 62, l => [...n].forEach((c, i) => art(l, 44 + i * 4, 1, DIGIT[c], { '#': '#c9cbdc' }))); } },
  'egg-over': { group: 'part', once: 1, name: 'Game over', pose: f => ({ dx: f < 5 ? 0 : 3 - Math.round(3 * ramp(f, 30, 40)), eye: f < 5 ? 'wide' : f < 32 ? 'cross' : 'half', mouth: f < 32 ? 'open' : 'flat', lx: -1, blush: false, fill: (x, y) => f > 32 && x < (f - 32) * 5 ? SKIN(x, y) : '#c9cbdc' }), prop: (d, f) => { fromBelow(d, 18 * ease(ramp(f, 37, 47)), l => CACTUS(l, Math.min(12, -6 + f * 4), 48)); if (f > 5 && f < 32) for (let i = 0; i < 3; i++) { const g = TAU * (f / 16 + i / 3); const k = pop(f, 5, 32, 4); star(d, 27 + Math.cos(g) * 12 * k, 15 + Math.sin(g) * 3 * k, k < .5 ? 0 : 1, GOLD); } } },
  'egg-wire': { group: 'egg', name: 'Secret agent', about: 'Nobody touches the floor', pose: (f) => ({ air: true, paddle: f % 24 < 6, low: 0, lx: -.4, ly: 1.4, eye: 'open', mouth: 'flat', uncurl: .5, blush: false, fill: AGENT }), after: (d, f, P, o) => { if (o.plain) for (let y = 0; y < 31; y++) put(d, 39, y, '#f3f6ff'); BUCKLE(d); const m = [P.head[0] - 5, P.head[1] + 5]; if (o.lick) { const n = Math.round(o.lick); rect(d, m[0], m[1], 1, n, '#ff6b8f'); if (o.got) ITEMS.cookie(d, m[0], m[1] + n + 4, 0); rect(d, m[0] - 1, m[1] + n - 1, 3, 3, '#ff6b8f'); } else if (f % 48 > 14 && f % 48 < 40) { const k = f % 48 - 14; put(d, P.head[0] - 9, P.head[1] - 4 + Math.max(0, k - 12) * 1.2, '#7fdcff'); } } },
  /* the same suit, for when somebody cuts the wire (player/twists.js): on the way down, and on the ground, where his own colour comes back */
  'egg-cut': { group: 'part', name: 'Cut loose', pose: f => ({ air: true, paddle: f % 4 < 2, low: 0, lx: -1, ly: 1, eye: 'wide', mouth: 'open', uncurl: 1, blush: false, fill: AGENT }), after: BUCKLE },
  'egg-cut-end': { group: 'part', once: 1, name: 'Mission over', pose: f => ({ press: f < 2 ? .4 + .3 * f : f < 10 ? .8 : f < 14 ? .8 * (1 - ramp(f, 10, 14)) : 0, dy: f > 10 && f < 17 ? -Math.round(4 * arc((f - 10) / 7)) : 0, eye: f < 34 ? 'cross' : f < 40 ? 'shut' : 'half', mouth: f < 34 ? 'open' : 'flat', hy: f > 16 && f < 34 ? 1 : 0, lx: -1, uncurl: .6 * (1 - ramp(f, 14, 40)), blush: false, fill: (x, y) => f > 38 && x < (f - 38) * 5 ? SKIN(x, y) : AGENT(x, y) }), after: (d, f) => { if (f > 13 && f < 46) BUCKLE(d); if (f < 9) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) rect(d, 34 + s * (15 + f * 1.3 + i * 3), 46 - i * (f / 4), 2, 2, '#8f8bb8'); if (f > 15 && f < 36) for (let i = 0; i < 3; i++) { const g = TAU * (f / 16 + i / 3), k = pop(f, 15, 36, 4); star(d, 24 + Math.cos(g) * 12 * k, 13 + Math.sin(g) * 3 * k, k < .5 ? 0 : 1, GOLD); } } },
  'egg-disco': { group: 'part', raw: 1, name: 'Mirror ball', pose: () => ({ air: true }), prop: (d, f) => { for (let y = 0; y < 16; y++) put(d, 34, y, '#cfd3ea'); const l = layer(); ell(l, 34, 27, 11, 11, '#aeb4d8'); stamp(d, l); for (let y = 17; y < 38; y += 3) for (let x = 23; x < 46; x += 3) if (Math.hypot(x + 1 - 34, y + 1 - 27) < 10) rect(d, x, y, 2, 2, (x * 7 + y * 5 + Math.floor(f / 3) * 3) % 5 === 0 ? '#fff' : (x + y + Math.floor(f / 4)) % 4 === 0 ? kind((x + y + f) / 5) : '#8d93c4'); } },
  'egg-plane': { group: 'part', raw: 1, name: 'Paper plane', pose: () => ({ air: true }), prop: d => { const l = layer(); poly(l, [[6, 34], [60, 24], [46, 40]], '#fffaf0'); stamp(d, l); const b = layer(); poly(b, [[8, 34], [46, 40], [38, 47]], '#cfd3ea'); stamp(d, b, { shade: false }); line(d, 10, 34, 56, 26, '#b9b2e6'); } },
  'egg-eyes': { group: 'egg', raw: 1, name: 'Eyes in the dark', about: 'Someone is watching', pose: () => ({ air: true, front: true }), prop: (d, f, P, o) => { const open = f < 3 || f > 45 ? 0 : f < 5 || f > 43 ? .2 : f < 7 || f === 24 || f === 25 || f > 41 ? .5 : 1; for (const x of [27, 41]) { if (!open) continue; const l = layer(); ell(l, x, 34, 5.3, 5.3 * open, '#fff8e8'); stamp(d, l); const px = o.lx !== undefined ? o.lx : 1.6 * wave(f), py = o.lx !== undefined ? o.ly : 0; rect(d, Math.round(x - 1 + px * 1.4), Math.round(33 + py), 3, open < 1 ? 1 : 3, INK); } } },
});
/* one whole turn of an animation: getting the prop out, the loop, putting it away */
const INTRO = 14;
function planOf(a) { a = a.flip ? A[a.flip] : a; if (a.plan) return a.plan; const p = a.pose(20), n = a.live ? 0 : a.parts ? a.parts.length : a.prop ? 1 : 0, out = []; if (a.stash !== 'held' && (p.cap || p.helmet || p.phones || p.glasses || p.xmas)) out.push(['wear', 0, INTRO]); for (let i = 0; i < n; i++) out.push(['part', i, INTRO]); if (a.setup) out.push(['setup', 0, a.setup]); if (n && (a.loose || p.hold || (!p.paw && !p.pawR && p.arm === undefined && a.stash !== 'back'))) out.push(['settle', 0, 5]); out.total = out.reduce((n, q) => n + q[2], 0) || 1; return a.plan = out; }
const inOf = a => (a.stash === 'held' || a.stash === 'melt' ? 0 : a.stash ? planOf(a).total : a.pop ? (a.pop > 1 ? a.pop : 5) : 0), outOf = a => (a.stash === 'in' ? 0 : a.stash === 'melt' ? INTRO : a.stash ? planOf(a).total : a.pop ? (a.pop > 1 ? a.pop : 5) : 0);
const loopOf = id => A[id].len || LOOP; // most are one round of 48 frames, a longer joke says so with `len`
const lengthOf = (id, loops = 1) => inOf(A[id]) + outOf(A[id]) + loopOf(id) * loops;
/* cut: the frame he was interrupted at. He puts the thing away the way it is right then, instead of jumping to the last frame first */
const FREEZE = /^(work-|search-|build-|long-|wait-sign|done-card|play-ball|hold$|art$|fishing|sleep-cap|hang-read|hang-music)/;
function at(id, n, loops = 1, cut) { const s = inOf(A[id]), e = outOf(A[id]), N = loopOf(id), end = s + N * loops; return n < s ? { f: 0, t: n / s } : n < end ? { f: (n - s) % N, t: 1 } : { f: cut !== undefined && FREEZE.test(id) ? cut : N - 1, t: e ? Math.max(0, 1 - (n - end + 1) / e) : 1 }; }
const setColour = c => { GREEN = c; };

const itemBox = {};
const drawItem = (id, f) => { const d = layer(); ITEMS[id](d, 34, 34, f); return d; };
/* One thing on its own, cropped, resting on the bottom row. The box fits all its frames, so it never jumps while it moves. */
const item = (id, frame = 0) => {
  if (!ITEMS[id]) return null;
  const f = ((Math.floor(frame) % LOOP) + LOOP) % LOOP;
  const b = itemBox[id] ??= (() => { let x0 = W, y0 = H, x1 = 0, y1 = 0; for (let k = 0; k < LOOP; k++) drawItem(id, k).forEach((c, i) => { if (!c) return; const x = i % W, y = (i - x) / W; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); return [x0, y0, x1 - x0 + 1, y1 - y0 + 1]; })();
  const d = drawItem(id, f), px = [];
  for (let y = 0; y < b[3]; y++) for (let x = 0; x < b[2]; x++) px.push(d[(b[1] + y) * W + b[0] + x] || null);
  return { w: b[2], h: b[3], px };
};
const rollo = {
  id: 'rollo', name: 'Rollo', W, H, feet: { x: 34, y: 48 }, facing: 'left',
  anims: Object.fromEntries(Object.entries(A).map(([k, a]) => [k, { name: a.name, group: a.group, once: !!a.once, about: a.about }])),
  draw: (id, frame, opts = {}) => { const n = lengthOf(id), q = at(id, ((Math.floor(frame) % n) + n) % n, 1, opts.cut); return draw(id, q.f, { ...opts, t: q.t }); },
  total: id => lengthOf(id), loop: loopOf, intro: id => inOf(A[id]), outro: id => outOf(A[id]), fps: () => FPS,
  states: { idle: 'idle-calm', thinking: 'think-slots', writing: 'work-pencil', tool: 'build-hammer', search: 'search-glass', subagents: 'wait-wave', waiting: 'wait-sign', done: 'done-cheer', failed: 'stuck-dizzy', asleep: 'sleep-cap', hungry: 'hungry', eating: 'eat', full: 'full', playing: 'play-ball', growing: 'grow', quiet: 'quiet' },
  items: Object.keys(ITEMS), ITEMS, rect, item, setColour, tailor,
  little: { scale: .5, tints: ['#22d3ee', '#fbbf24', '#f472b6', '#a78bfa', '#fb7a5b'], states: { arriving: 'walk', searching: 'search-glass', reading: 'search-book', writing: 'work-pencil', coding: 'work-laptop', thinking: 'think-slots', result: 'hold', done: 'done-cheer', waiting: 'wait-hop', failed: 'stuck-dizzy', asleep: 'sleep-flat' } },
};
(root.PIXEL_MASCOTS ??= {}).rollo = rollo;
if (typeof module !== 'undefined') module.exports = rollo;
})(typeof globalThis !== 'undefined' ? globalThis : window);
