/* Moby the whale. Our own drawing. */
(root => {
const W = 104, H = 80, OX = 16, OY = 20, FLOOR = 55, FPS = 16, LOOP = 48;
const INK = '#17131f', WHITE = '#ffffff', PAPER = '#fbf5ea';

/* ---- pixels ---- */
const layer = () => new Array(W * H).fill(null);
let M = [1, 0, 0, 1, 0, 0];                             // where the drawing sits right now: turned and moved
const at = (x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
const inFrame = (dx, dy, a, cx, cy, fn) => {            // moved by (dx, dy), turned a radians round (cx, cy)
  const o = M, c = Math.cos(a), s = Math.sin(a), e = cx + dx - c * cx + s * cy, f = cy + dy - s * cx - c * cy;
  M = [o[0] * c + o[2] * s, o[1] * c + o[3] * s, -o[0] * s + o[2] * c, -o[1] * s + o[3] * c, o[0] * e + o[2] * f + o[4], o[1] * e + o[3] * f + o[5]]; fn(); M = o;
};
const still = fn => { const o = M; M = [1, 0, 0, 1, 0, 0]; fn(); M = o; };
const raw = (l, x, y, c) => { x = Math.round(x) + OX; y = Math.round(y) + OY; if (x >= 0 && y >= 0 && x < W && y < H) l[y * W + x] = c; };
const put = (l, x, y, c) => { const [u, v] = at(x, y); raw(l, u, v, c); };
const cell = (l, x, y) => { x = Math.round(x) + OX; y = Math.round(y) + OY; return x >= 0 && y >= 0 && x < W && y < H ? l[y * W + x] : null; };
const rect = (l, x, y, w, h, c = 1) => { if (h === 1 && w > 3 && Math.abs(M[1]) > .3) return line(l, x, y, x + w - 1, y, c); let [u, v] = at(x, y); if (M[0] < -.7) { u -= w - 1; v -= h - 1; } for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) raw(l, Math.round(u) + i, Math.round(v) + j, c); };
const art = (l, x, y, rows, pal, flip) => {
  if (M[0] < .85) {                                     // well turned: ask for every pixel in reach what is drawn there
    const w = rows[0].length, h = rows.length, [u, v] = at(x + w / 2, y + h / 2), r = Math.ceil(Math.hypot(w, h) / 2) + 1;
    for (let q = Math.round(v) - r; q <= v + r; q++) for (let p = Math.round(u) - r; p <= u + r; p++) { const a = p - u, b = q - v, i = Math.floor(a * M[0] + b * M[1] + w / 2), j = Math.floor(a * M[2] + b * M[3] + h / 2), k = rows[j]?.[flip ? w - 1 - i : i]; if (pal[k]) raw(l, p, q, pal[k]); } return;
  }
  const [u, v] = at(x, y).map(Math.round); rows.forEach((r, j) => [...r].forEach((k, i) => { if (pal[k]) raw(l, u + (flip ? r.length - 1 - i : i), v + j, pal[k]); })); };
const fill = (l, p, c) => {                             // p is already in place
  let a = 1e9, b = -1e9; for (const [, y] of p) { a = Math.min(a, y); b = Math.max(b, y); }
  for (let y = Math.floor(a); y <= b; y++) { const v = y + .01, cut = []; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [m, n] = p[i], [q, r] = p[j]; if ((n > v) !== (r > v)) cut.push((q - m) * (v - n) / (r - n) + m); } cut.sort((m, n) => m - n); for (let i = 0; i + 1 < cut.length; i += 2) for (let x = Math.ceil(cut[i] - .01); x < cut[i + 1] - .01; x++) raw(l, x, y, c); }
};
const poly = (l, p, c = 1) => fill(l, p.map(([x, y]) => at(x, y)), c);
const blob = (l, p, c = 1) => { const o = [], n = p.length; for (let i = 0; i < n; i++) { const [a, b, d, e] = [-1, 0, 1, 2].map(k => p[(i + k + n) % n]); for (let t = 0; t < .95; t += .1) o.push([0, 1].map(k => .5 * (2 * b[k] + (d[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * d[k] - e[k]) * t * t + (3 * b[k] - a[k] - 3 * d[k] + e[k]) * t ** 3))); } poly(l, o, c); };
const ell = (l, cx, cy, rx, ry, c = 1) => { const [u, v] = at(cx, cy), turned = Math.abs(M[1]) > .3; if (turned && Math.abs(rx - ry) > .5) { const o = []; for (let i = 0; i < 28; i++) o.push([cx + rx * Math.cos(i * TAU / 28), cy + ry * Math.sin(i * TAU / 28)]); return poly(l, o, c); } for (let y = Math.ceil(v - ry); y <= v + ry; y++) for (let x = Math.ceil(u - rx); x <= u + rx; x++) if (((x - u) / rx) ** 2 + ((y - v) / ry) ** 2 <= 1) raw(l, x, y, c); };
const curve = (l, p, w0, w1, col = 1) => { const [a, b, c, d] = p.map(q => at(...q)); for (let i = 0; i <= 60; i++) { const t = i / 60, v = 1 - t, q = k => v ** 3 * a[k] + 3 * v * v * t * b[k] + 3 * v * t * t * c[k] + t ** 3 * d[k], r = (w0 + (w1 - w0) * t) / 2, x = q(0), y = q(1); if (r < .8) { raw(l, x, y, col); continue; } for (let Y = Math.floor(y - r); Y <= y + r; Y++) for (let X = Math.floor(x - r); X <= x + r; X++) if ((X + .5 - x) ** 2 + (Y + .5 - y) ** 2 <= r * r + .2) raw(l, X, Y, col); } };
const line = (l, x0, y0, x1, y1, c = 1, w = 1) => { const a = at(x0, y0), b = at(x1, y1), n = Math.max(1, Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])))); for (let i = 0; i <= n; i++) for (let j = 0; j < w; j++) raw(l, a[0] + (b[0] - a[0]) * i / n + j, a[1] + (b[1] - a[1]) * i / n, c); };
/* no single pixel sticking out of a part, or missing from it */
const tidy = (s, a, b, c, d) => { for (let k = 0; k < 2; k++) { const o = s.slice(); for (let y = b; y <= d; y++) for (let x = a; x <= c; x++) { const i = y * W + x, m = (x && o[i - 1] ? 1 : 0) + (x < W - 1 && o[i + 1] ? 1 : 0) + (y && o[i - W] ? 1 : 0) + (y < H - 1 && o[i + W] ? 1 : 0); if (o[i] && m < 2) s[i] = null; else if (!o[i] && m > 2) s[i] = o[i - 1] || o[i + 1]; } } };
/* one part: a flat colour, a thin light edge at the top left, a thin shade at the bottom right, an ink line round it.
   ramp is [shade, base, light]; n is how deep the shade goes */
function part(d, fn, ramp, o = {}) {
  const s = layer(); fn(s); let a = W, b = H, c = -1, e = -1;
  for (let i = 0; i < s.length; i++) if (s[i]) { const x = i % W, y = (i - x) / W; if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > e) e = y; } if (c < 0) return s;
  a = Math.max(0, a - 1); b = Math.max(0, b - 1); c = Math.min(W - 1, c + 1); e = Math.min(H - 1, e + 1); if (o.tidy !== false) tidy(s, a, b, c, e);
  const g = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? null : s[y * W + x], [dk, base, hi] = ramp.length > 2 ? ramp : ramp.length > 1 ? [ramp[0], ramp[1], ramp[1]] : [ramp[0], ramp[0], ramp[0]], n = o.n ?? 1, q = Math.ceil(n * .7), h = Math.max(1, n - 1);
  for (let y = b; y <= e; y++) for (let x = a; x <= c; x++) if (g(x, y)) d[y * W + x] = s[y * W + x] !== 1 ? s[y * W + x] : !g(x, y + n) || !g(x + h, y) || !g(x + q, y + q) ? dk : !g(x, y - 1) || !g(x - 1, y - 1) ? hi : base; else if (o.ink !== null && (g(x - 1, y) || g(x + 1, y) || g(x, y - 1) || g(x, y + 1))) d[y * W + x] = o.ink || INK;
  return s;
}
const inked = (d, x, y, rows, pal, flip) => part(d, l => art(l, x, y, rows, pal, flip), [WHITE], { tidy: false });
/* the star postie: a gold star, and the red bag it sits on with a letter looking out; (x, y) is the middle of its upper edge */
const POST = { b: '#33479c', h: '#6b82d6', s: '#22306e', r: '#dc4654', q: '#a82438', k: '#23222f', y: '#ffc83d', w: '#fff0b0' };
const badge = (d, x, y, big) => art(d, x - (big ? 3 : 2), y - 2, big ? ['...w...', '..wyy..', 'wwyyyyy', '.yyyyy.', '.yy.yy.'] : ['..w..', 'wyyyy', '.yyy.', 'yy.yy'], POST);
const satchel = (d, x, y, w, h, tilt = 0) => {
  const a = w / 2, box = (u, v, p, q) => [[x + u, y + v], [x + p, y + v], [x + p + tilt, y + q], [x + u + tilt, y + q]];
  part(d, l => poly(l, [[x - a + 2.6, y - 2.4], [x + a - 3, y - 3.6], [x + a - 2, y + 2], [x - a + 3, y + 2]]), ['#cfd6ea', WHITE, WHITE], { tidy: false });
  part(d, l => poly(l, box(-a, 0, a, h)), [POST.q, POST.r, '#ff8a86'], { tidy: false });
  line(d, x - a + 1 + tilt * .5, y + h * .55, x + a - 1 + tilt * .5, y + h * .55, POST.q); badge(d, x + tilt * .5, y + h * .5, w > 13);
};
const shadow = (d, cx, w, k = 1) => { for (let i = 0; i < 2; i++) for (let x = Math.round(cx - w); x <= cx + w; x++) { const j = Math.round(FLOOR + 1 + i + OY) * W + x + OX; if (x + OX >= 0 && x + OX < W && !d[j] && Math.abs(x - cx) <= w - i * 3) d[j] = k > .6 ? '#00000070' : '#00000048'; } };

/* ---- time ---- */
const TAU = Math.PI * 2, wave = (f, n = 1, o = 0) => Math.sin(TAU * (f * n / LOOP + o)), DEG = Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ramp = (f, a, b) => clamp((f - a) / (b - a)), ease = t => t * t * (3 - 2 * t), arc = t => 4 * t * (1 - t), snap = t => 1 + 2.3 * (t - 1) ** 3 + 1.3 * (t - 1) ** 2;
const go = (f, a, b) => ease(ramp(f, a, b)), bump = (f, a, b, c, d) => go(f, a, b) * (1 - go(f, c, d));   // up between a and b, down again between c and d
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
/* through a list of [frame, value], easing from each to the next */
const keys = (f, ...k) => { if (f <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (f <= k[i][0]) return lerp(k[i - 1][1], k[i][1], go(f, k[i - 1][0], k[i][0])); return k[k.length - 1][1]; };
const flip = (f, n, w = 5) => { const s = Math.floor(f / n) % 2 ? 1 : -1; return lerp(-s, s, go(f % n, 0, w)); };
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, t) => { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], clamp(t))).toString(16).padStart(2, '0')).join(''); };

/* ---- growing in and shrinking away ---- */
const grow = (d, k, x, y, fn) => {
  if (k >= 1) return fn(d); if (k < .1) return; const t = layer(); fn(t); const cx = Math.round(x) + OX, cy = Math.round(y) + OY;
  const s = layer(), side = (l, i) => !l[i - 1] || !l[i + 1] || !l[i - W] || !l[i + W]; let edge = 0, ink = 0, n = 0;
  for (let i = W; i < W * H - W; i++) if (t[i] && side(t, i)) { edge++; if (t[i] === INK) ink++; }
  for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) { const p = Math.round(cx + (u - cx) / k), q = Math.round(cy + (v - cy) / k), c = p >= 0 && q >= 0 && p < W && q < H && t[q * W + p]; if (c) { s[v * W + u] = c; n++; } }
  if (ink > edge * .6) { if (n < 14) return; const o = s.slice(); for (let i = W; i < W * H - W; i++) if (!s[i] && [i - 1, i + 1, i - W, i + W].some(j => s[j] && s[j] !== INK)) o[i] = INK; for (let i = 0; i < o.length; i++) s[i] = o[i]; } // an outline stays whole, however small
  s.forEach((c, i) => { if (c) d[i] = c; });
};
/* every loose piece of layer t, each shrunk to size k towards the middle of its own bottom edge */
const pieces = (d, t, k, free) => {
  if (k <= 0) return; const seen = new Uint8Array(W * H);
  for (let s = 0; s < t.length; s++) if (t[s] && !seen[s]) {
    const q = [s]; seen[s] = 1; let l = W, r = 0, b = 0; for (let h = 0; h < q.length; h++) { const x = q[h] % W, y = q[h] / W | 0; l = Math.min(l, x); r = Math.max(r, x); b = Math.max(b, y); for (let v = y - 1; v < y + 2; v++) for (let u = x - 1; u < x + 2; u++) { const i = v * W + u; if (u >= 0 && v >= 0 && u < W && v < H && t[i] && !seen[i]) { seen[i] = 1; q.push(i); } } }
    const mine = new Set(q), m = (l + r) / 2, w = Math.ceil((r - l) / 2 * k), top = Math.min(...q) / W | 0;
    for (let y = b - Math.ceil((b - top) * k); y <= b; y++) for (let x = Math.round(m - w); x <= m + w; x++) { const i = Math.round(b + (y - b) / k) * W + Math.round(m + (x - m) / k), j = y * W + x; if (mine.has(i) && !(free && d[j])) d[j] = t[i]; }
  }
};
/* comes up through the floor: what is below it stays hidden */
const ground = (d, fn, y = FLOOR) => { const t = layer(); fn(t); for (let i = 0; i < W * (y + OY + 1); i++) if (t[i]) d[i] = t[i]; };

/* ---- sparks and things ---- */
const GOLD = ['#c98a1b', '#ffc94d', '#ffe9a0'], REDS = ['#a81b2c', '#d62f3f', '#f0616a'], FUR = ['#c9cbe6', '#ffffff', '#ffffff'], WOOD = ['#5b3a29', '#8a5a3b', '#b98154'], GREEN = ['#2c7a4b', '#46b06a', '#8fdc95'], BLUE = ['#3568b8', '#5b9bec', '#a9d1ff'], GREY = ['#5a5b67', '#8a8c9c', '#c3c6d4'], DUSTY = '#a09ab0';
const star = (d, x, y, n, c = GOLD[1]) => { for (let i = -n; i <= n; i++) { raw(d, x + i, y, c); raw(d, x, y + i, c); } raw(d, x, y, WHITE); };
const twinkle = (d, f, spots, c) => { for (const [x, y, t] of spots) { const k = (f + t) % 48; if (k < 20) star(d, x, y, k > 4 && k < 14 ? 2 : k > 2 && k < 18 ? 1 : 0, c); } };
const heart = (d, x, y, c, big) => art(d, x, y, big ? ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'] : ['#.#', '###', '.#.'], { '#': c });
const hearts = (d, f, x, y, n = 3, a = 4, step = 8) => { for (let i = 0; i < n; i++) { const k = f - a - i * step; if (k < 0 || k > 24) continue; heart(d, x + (i % 2 ? 7 : -5) * (.4 + k / 40) + Math.sin(k / 4 + i) * 1.5, y - k * .8, ['#ff6b8a', '#ff9db0', '#ff4d6d'][i % 3], k > 4 && k < 18); } };
const zz = (d, f, x, y) => { for (const o of [0, 24]) { const k = (f + o) % 48; if (k < 40) art(d, x - k / 7 + Math.sin(k / 6) * 1.5, y - k / 4, k > 18 ? ['####', '..#.', '.#..', '####'] : ['###', '.#.', '###'], { '#': k > 32 ? '#6d6a94' : '#cfc8ff' }, MIRROR); } };
const dust = (d, k, x, w = 12, y = FLOOR) => { if (k >= 0 && k < 8) for (const s of [-1, 1]) { const z = 1.8 - k * .2; ell(d, x + s * (w + k * 1.4), y - k * .5, z, z, DUSTY); if (k < 6) ell(d, x + s * (w - 4 + k), y - 1 - k * .8, z * .7, z * .7, '#7d788f'); } };
const smoke = (d, f, x, y, a = -1e9, b = 1e9, c = ['#5d5967', '#3a3742']) => { for (let i = 0; i < 3; i++) { const p = (f + i * 8) % 24, k = p / 24; if (f - p < a || f - p > b) continue; const z = 1 + k * 1.8; ell(d, x + Math.sin(k * 4 + i) * 2, y - k * 14, z, z, k > .6 ? c[1] : c[0]); } };
const steam = (d, f, x, y, n = 3, w = 5) => { for (let i = 0; i < n; i++) { const p = (f + i * 48 / n) % 48, k = p / 48; for (let j = 0; j < 4; j++) if (k > .05 && k < .9) raw(d, x + (i - (n - 1) / 2) * w + Math.sin((y - k * 16 - j) * .7 + i) * 1.4, y - k * 16 - j, k > .65 ? '#8f8bab88' : '#dcd8f0'); } };
const confetti = (d, f, x, y, k0) => { const k = f - k0; if (k < 0 || k > 20) return; for (let i = 0; i < 14; i++) { const a = i * TAU / 14 + .2, z = Math.sqrt(k) * 4.2; raw(d, x + Math.cos(a) * z, y + Math.sin(a) * z * .85 + k * k * .03, ['#ff6b7d', '#ffd166', '#4fd18b', '#6cc4ec', '#b496f5'][i % 5]); if (k < 15) raw(d, x + Math.cos(a + .2) * z * .6, y + Math.sin(a + .2) * z * .5 + k * k * .02, ['#ffd166', '#b496f5', '#ff6b7d'][i % 3]); } if (k < 2) star(d, x, y, 2); };
const bubble = (d, x, y, w, h, draw, k = 1, tail = 1) => grow(d, k, tail > 0 ? x + w - 3 : x + 3, y + h + 2, d => still(() => { part(d, t => { rect(t, x + 1, y, w - 2, h, PAPER); rect(t, x, y + 1, w, h - 2, PAPER); rect(t, tail > 0 ? x + w - 6 : x + 3, y + h, 3, 1, PAPER); put(t, tail > 0 ? x + w - 4 : x + 3, y + h + 1, PAPER); }, [PAPER], { tidy: false }); if (k >= 1) draw?.(x, y, d); }));
const LETTERS = { H: ['#.#', '#.#', '###', '#.#', '#.#'], O: ['###', '#.#', '#.#', '#.#', '###'], N: ['#..#', '##.#', '#.##', '#..#', '#..#'], K: ['#.#', '#.#', '##.', '#.#', '#.#'], '!': ['#', '#', '#', '.', '#'], '?': ['##.', '..#', '.#.', '...', '.#.'], Z: ['###', '..#', '.#.', '#..', '###'], F: ['###', '#..', '##.', '#..', '#..'], I: ['#', '#', '#', '#', '#'], E: ['###', '#..', '##.', '#..', '###'], '.': ['.', '.', '.', '.', '#'], Y: ['#.#', '#.#', '.#.', '.#.', '.#.'], B: ['##.', '#.#', '##.', '#.#', '##.'], A: ['.#.', '#.#', '###', '#.#', '#.#'], G: ['.##', '#..', '#.#', '#.#', '.##'], ' ': ['..'] };
let MIRROR = false;                                      // the page shows this drawing the other way round, so words are written backwards
const word = (d, x, y, t, c = INK) => { for (const k of MIRROR ? [...t].reverse() : t) { still(() => art(d, x, y, LETTERS[k], { '#': c }, MIRROR)); x += LETTERS[k][0].length + 1; } };
const drop = (d, x, y, c = '#7cc7ff') => { raw(d, x, y - 1, c); raw(d, x, y, c); raw(d, x - 1, y, c); };
const stars3 = (d, f, x, y, r = 8) => { for (let i = 0; i < 3; i++) { const a = TAU * (f / 24 + i / 3); if (Math.sin(a) > -.95) star(d, x + Math.cos(a) * r, y + Math.sin(a) * 2.4, 1); } };

/* ---- things they hold, eat and carry; (x, y) is the middle of the bottom edge ---- */
/* the coin looks the same with every mascot */
const COIN = ['..kkkkk..', '.khhhyyk.', 'khyyyyydk', 'khydydydk', 'khyyyyydk', 'kyydddydk', 'kyyyyyydk', '.kyyyddk.', '..kkkkk..'], COINS = { k: '#6d3f17', h: '#fff1a8', y: '#ffd34d', d: '#d99526' };
const ITEMS = {
  coin: (d, x, y) => still(() => art(d, Math.round(x) - 4, Math.round(y) - 8, COIN, COINS)),
  bread: (d, x, y) => part(d, l => { rect(l, x - 4, y - 4, 9, 5); rect(l, x - 3, y - 6, 7, 2); }, ['#b9783a', '#e6b06a', '#f8d9a2']),
  crumb: (d, x, y) => part(d, l => { rect(l, x - 1, y - 2, 3, 2); rect(l, x, y - 1, 3, 2); }, ['#b9783a', '#e6b06a', '#f8d9a2'], { tidy: false }),
  grass: (d, x, y) => part(d, l => { for (const [i, h] of [[-3, 5], [-1, 8], [1, 7], [3, 4]]) line(l, x + i * .4, y, x + i, y - h, 1, 2); }, GREEN, { tidy: false }),
  corn: (d, x, y) => { part(d, l => ell(l, x, y - 5, 2.6, 5), GOLD); for (let i = 0; i < 4; i++) put(d, x - 1 + (i % 2) * 2, y - 8 + i * 2, GOLD[0]); part(d, l => blob(l, [[x - 4, y - 5], [x - 1, y - 2], [x + 1, y - 2], [x + 4, y - 5], [x + 2, y + 1], [x - 2, y + 1]]), GREEN); },
  melon: (d, x, y, k = 3) => { part(d, l => poly(l, [[x - 7, y - 7], [x + 8, y - 7], [x + 5, y - 2], [x + 2, y + .9], [x - 2, y + .9], [x - 5, y - 2]]), ['#2c7a4b', '#46b06a', '#46b06a']); poly(d, [[x - 5, y - 7], [x + 6, y - 7], [x + 3, y - 2], [x + 1, y - .9], [x - 1, y - .9], [x - 3, y - 2]], '#ff5f6d'); for (const [i, j] of [[-2, -5], [1, -4], [3, -6], [0, -2]]) put(d, x + i, y + j, INK); },
  yuzu: (d, x, y) => { part(d, l => ell(l, x, y - 3, 3.4, 3.2), ['#d9821e', '#ffb02e', '#ffd98a']); rect(d, x, y - 7, 2, 1, '#46b06a'); },
  mug: (d, x, y) => { part(d, l => { rect(l, x + 3, y - 5, 3, 1); rect(l, x + 5, y - 5, 1, 4); rect(l, x + 3, y - 2, 3, 1); }, BLUE, { tidy: false }); part(d, l => rect(l, x - 3, y - 7, 7, 8), BLUE, { tidy: false }); rect(d, x - 2, y - 7, 5, 1, '#7a4a2a'); },
  fish: (d, x, y) => { part(d, l => { ell(l, x, y - 2, 4, 2.2); poly(l, [[x + 3, y - 2], [x + 7, y - 5], [x + 7, y + 1]]); }, BLUE, { tidy: false }); put(d, x - 2, y - 2, INK); },
  gift: (d, x, y) => { part(d, l => rect(l, x - 5, y - 8, 11, 9), REDS, { tidy: false }); rect(d, x - 5, y - 9, 11, 2, REDS[2]); rect(d, x, y - 9, 2, 10, GOLD[1]); part(d, l => { rect(l, x - 3, y - 12, 3, 2); rect(l, x + 2, y - 12, 3, 2); }, GOLD, { tidy: false }); },
  egg: (d, x, y, gold) => part(d, l => ell(l, x, y - 3.4, 3.4, 4.2), gold ? GOLD : ['#c9b79a', '#f4e7d0', '#ffffff']),
  ball: (d, x, y, a = 0) => part(d, l => { const [u, v] = at(x, y - 4); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) if (i * i + j * j <= 20) raw(l, u + i, v + j, i * i + j * j < 2 ? GOLD[1] : ['#d62f3f', '#ffffff'][Math.floor(((Math.atan2(j, i) - a) / TAU % 1 + 2) * 6) % 2]); }, REDS, { tidy: false }),
  note: (d, x, y) => { part(d, l => rect(l, x - 4, y - 9, 9, 10), ['#d9cfae', PAPER, WHITE], { tidy: false }); for (let i = 0; i < 3; i++) rect(d, x - 2, y - 7 + i * 2, i === 2 ? 3 : 5, 1, '#8f8bb8'); },
  sock: (d, x, y) => { part(d, l => { rect(l, x - 1, y - 9, 4, 7); rect(l, x - 4, y - 3, 7, 4); }, BLUE, { tidy: false }); rect(d, x - 1, y - 9, 4, 2, WHITE); rect(d, x - 1, y - 6, 4, 1, WHITE); },
  key: (d, x, y) => part(d, l => { ell(l, x, y - 7, 2.6, 2.6); rect(l, x, y - 5, 2, 6); rect(l, x + 2, y - 1, 2, 1); rect(l, x + 2, y - 3, 1, 1); }, GOLD, { tidy: false }),
  shoe: (d, x, y) => { part(d, l => { rect(l, x, y - 7, 5, 6); rect(l, x - 5, y - 3, 10, 3); }, ['#5a3fa8', '#8b62e0', '#b496f5'], { tidy: false }); rect(d, x - 5, y, 10, 1, WHITE); },
};
const laptop = (d, x, y, k, f, glow) => {                // (x, y) front edge of the base; k 0 shut to 1 open, the screen facing right
  part(d, l => rect(l, x, y - 1, 16, 2), GREY, { tidy: false }); const a = lerp(0, 104, k) * DEG, c = Math.cos(a), s = -Math.sin(a), n = 12;
  part(d, l => { for (let i = 0; i <= n; i++) { rect(l, x + 1 + c * i, y - 2 + s * i, 2, 1); } }, ['#3c3e4c', '#5a5b67', '#8a8c9c'], { tidy: false }); if (glow && k > .9) for (let i = 2; i < 11; i++) put(d, x + 3 + c * i, y - 2 + s * i, (f + i) % 12 < 6 ? '#8fd6ff' : '#5b9bec');
};
const book = (d, x, y, k, f) => {                        // on the floor, seen a little from above; k 0 shut to 1 open
  const w = 11, h = 7;
  if (k < 1) {                                          // the cover swings over from the right half to the left
    const a = Math.PI * ease(k), u = Math.cos(a) * 12, v = Math.sin(a) * 8, C = ['#5a3fa8', '#8b62e0', '#b496f5'];
    part(d, l => rect(l, x - 1, y - h + 3, w + 2, h - 2), C, { tidy: false }); rect(d, x + 1, y - h + 2, w - 1, h - 2, PAPER); for (let i = 0; i < 2; i++) rect(d, x + 3, y - h + 3 + i * 2, w - 5, 1, '#a9a3c9');
    if (Math.abs(u) < 1.5) part(d, l => line(l, x, y - 1, x, y - h - v + 3, 1, 2), C, { tidy: false }); else { part(d, l => poly(l, [[x, y - h + 3], [x + u, y - h + 3 - v], [x + u, y + .9 - v], [x, y + .9]]), C, { tidy: false }); if (u < 0) poly(d, [[x - 1, y - h + 2], [x + u + 2, y - h + 2 - v], [x + u + 2, y - .1 - v], [x - 1, y - .1]], PAPER); else if (k < .3) rect(d, x + 4, y - h + 5 - v, 5, 1, GOLD[1]); }
    return;
  }
  part(d, l => { poly(l, [[x - w - 1, y - h + 3], [x + w + 2, y - h + 3], [x + w + 1, y + .9], [x - w, y + .9]]); }, ['#5a3fa8', '#8b62e0', '#8b62e0'], { tidy: false });
  for (const s of [-1, 1]) { const a = x + (s < 0 ? -w + 1 : 1); rect(d, a, y - h + 2 - (k > .8 ? 1 : 0), w - 1, h - 2, PAPER); for (let i = 0; i < 2; i++) rect(d, a + 2, y - h + 3 + i * 2, w - 5, 1, '#a9a3c9'); } line(d, x, y - h + 2, x, y, '#5a3fa8');
  const p = (f % 24) / 9; if (k > .95 && p < 1) { const a = Math.PI * p, u = Math.cos(a) * 9, v = Math.sin(a) * 6; poly(d, [[x, y - h + 1], [x + u, y - h + 1 - v], [x + u, y - 1 - v], [x, y - 1]], WHITE); line(d, x + u, y - h + 1 - v, x + u, y - 2 - v, INK); }
};
const flame = (d, f, x, y, h = 9, w = 4) => { const s = (n, o) => Math.sin(TAU * (f * n / 24 + o)); part(d, l => blob(l, [[x - w, y - 2], [x - w * .8, y - h * .5], [x - 1 + s(3, .2), y - h - s(2, 0)], [x + w * .7, y - h * .55], [x + w, y - 2], [x, y + .9]]), ['#dc3a1a', '#ff7a1f', '#ffb545'], { ink: null }); blob(d, [[x - w * .5, y - 1], [x + s(2, .4) * .6, y - h * .6 - s(3, .1)], [x + w * .5, y - 1], [x, y + .9]], '#ffe08a'); };

/* what is left of something after a few bites from the right */
const bitten = (d, item, x, y, left) => {
  if (left <= 0) return; if (left >= 1) return ITEMS[item](d, x, y); const t = layer(); ITEMS[item](t, x, y); let a = W, b = 0; for (let i = 0; i < t.length; i++) if (t[i]) { a = Math.min(a, i % W); b = Math.max(b, i % W); }
  const lim = v => Math.round(lerp(a, b + 1, left)) - [0, 1, 2, 1, 0][(v % 5)]; for (let i = 0; i < t.length; i++) { const u = i % W, v = i / W | 0, l = lim(v); if (t[i] && u <= l) d[i] = u === l ? INK : t[i]; }
};
const ID = 'moby', NAME = 'Moby', SHADE = 38, WIDE = 20, PULL = 24;
/* something for his head and something for his face or tail go together ("scarf+sailor"); a costume goes with nothing */
const SLOTS = { head: ['sailor', 'winter', 'santa', 'party', 'pirate', 'crown', 'tophat', 'octopus', 'viking', 'rocket', 'tulip', 'bunny', 'sunhat', 'umbrella', 'witch'], neck: ['snorkel', 'scarf', 'bow', 'monocle', 'ring', 'flowers', 'balloons'], full: ['giant', 'sub', 'firework', 'cupid', 'meadow', 'egg', 'island', 'toadstool', 'bones', 'ginger', 'postie'] };
const OUTFITS = ['plain', ...SLOTS.neck, ...SLOTS.head, ...SLOTS.full], wears = o => (o?.outfit || 'plain').split('+'), ON_TOP = { firework: 'rocket', egg: 'chick', island: 'island', toadstool: 'toadstool', postie: 'postie' }, hatOf = o => wears(o).find(k => SLOTS.head.includes(k)) || ON_TOP[wears(o)[0]];
/* skin, belly (shade, base), far fin, freckles, and the eye when ink would not show */
const COLOURS = {
  blue: [['#3546c4', '#4f6bff', '#8ea4ff'], ['#b4dcfb', '#ffffff'], ['#2c3aa3', '#3f55dd'], '#8ea4ff'],
  orca: [['#1d2030', '#33384c', '#5a6180'], ['#c9cede', '#ffffff'], ['#171926', '#262a3a'], '#ffffff', '#ffffff'],
  beluga: [['#b3bfd6', '#eaf0fa', '#ffffff'], ['#cfd8ea', '#ffffff'], ['#a3b0ca', '#ccd6e8'], '#cdd8ec'],
  narwhal: [['#5f6f9c', '#93a5d0', '#c9d5f0'], ['#d3dcee', '#ffffff'], ['#52608a', '#7d8fbd'], '#6b7aa6'],
  coral: [['#c95574', '#f58ba0', '#ffc0c9'], ['#f3cfd0', '#fff4ef'], ['#a94462', '#dd708a'], '#ffc0c9'],
  mint: [['#1f8a83', '#3fc1b0', '#93ead8'], ['#c4e6dd', '#f6fffb'], ['#186e6b', '#2fa298'], '#93ead8'],
  abyss: [['#171a3d', '#2a2f63', '#4f58a0'], ['#3b4a86', '#5d74b8'], ['#121433', '#20244f'], '#6ff5e4', '#6ff5e4'],
};
/* the pose: every number here glides from one animation to the next */
const REST = {
  dx: 0, dy: 0, rot: 0, zoom: 1,
  sq: 0, lean: 0, fat: 0,          // flatter (up to about .3), the front lifted (degrees), blown up
  face: .42,                       // 1 looks ahead, 0 at you, -1 back at his tail
  mouth: 0, lx: 0, ly: 0,          // how far it is open, where he looks
  tail: 0, fluke: 0,               // degrees: up over his back below 0, down to the floor above 0; the end of it
  n1x: 0, n1y: 0, n2x: 0, n2y: 0,  // the tips of the near and the far fin
  sp: 0,                           // the fountain: 0 off, 1 is as high as he is
  hat: 0,                          // the hat lifted off by the water
};
const NAVY = '#17235c', HIP = [47, 54], LOW = 55.9;
const onFloor = P => Math.abs(P.rot) < .02 && P.dy > -1;
/* where a spot on him is once he is squashed, leaning or blown up */
const B = (P, x, y) => {
  const s = P.sq, g = 1 + P.fat; let u = 38 + (x - 38) * (1 + s * .55) * g, v = LOW - (LOW - y) * (1 - s) * g;
  const a = P.lean * DEG, c = Math.cos(a), n = Math.sin(a), p = u - HIP[0], q = v - HIP[1]; u = HIP[0] + p * c - q * n; v = HIP[1] + p * n + q * c;
  return [u, onFloor(P) ? Math.min(v, LOW) : v];
};
const SHAPE = [[18.4, 43], [19.6, 35.6], [25, 30], [33.6, 27.4], [43, 28.6], [50.6, 33.4], [56, 41], [57.4, 48], [53.4, 53.6], [46, 55.9], [36, 55.9], [27, 55.9], [20.8, 51.6]];
/* his face sits on a ball: a is how far round it is, seen from where he looks */
const turned = (P, a, y, r = 17.4) => { const t = (a - P.face * 62) * DEG; return [...B(P, 36.4 + Math.sin(t) * r, y), Math.cos(t)]; };
/* his eyes sit a little closer together while he looks at you */
const eyeAt = P => { const a = lerp(26.2, 32, clamp((P.face - REST.face) / (1 - REST.face))); return [a, -a]; }, eyeY = P => 40.4 - 5 * clamp(P.mouth - .7, 0, .9) * clamp((Math.abs(P.face) - .4) * 2);   // up a little over a wide open mouth
const inAll = (P, fn) => inFrame(P.dx, P.dy, P.rot, 38, 43, fn);
const spot = (P, fn) => { let r; still(() => inAll(P, () => { r = at(...fn()); })); return r; };
const hole = P => spot(P, () => B(P, 40, 28)), tip = P => spot(P, () => { const [x, y] = turned(P, 0, 46.4, 20); return [x - 1.5 * P.face, y + P.mouth * 3]; }), crown = P => spot(P, () => B(P, 30, 28));
const TAIL0 = [54, 47], swing = (P, x, y) => { const a = P.tail * DEG, c = Math.cos(a), s = Math.sin(a), n = 1 - .24 * clamp(P.tail / 46) - .5 * P.sq, u = (x - TAIL0[0]) * n, v = (y - TAIL0[1]) * n; return B(P, TAIL0[0] + u * c - v * s, TAIL0[1] + u * s + v * c); };
const tailEnd = P => spot(P, () => swing(P, 66.5, 33));
const only = (d, s, fn) => { const m = layer(); fn(m); m.forEach((c, i) => { if (c && s[i] && s[i] !== INK) d[i] = c; }); };

/* pictures laid over each other, as rows of letters */
const stack = (w, h, l) => { const g = Array.from({ length: h }, () => Array(w).fill('.')); for (const [x, y, rows] of l) rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.' && g[y + j]) g[y + j][x + i] = c; })); return g.map(r => r.join('')); };
/* the cap of a toadstool */
const toadstool = () => { const rows = []; for (let j = 0; j < 12; j++) { const w = 14.4 * Math.sqrt(Math.max(0, 1 - ((12 - j) / 12.6) ** 2)), row = []; for (let i = -14; i <= 14; i++) { const q = [[-8, 8, 2.6], [0, 3.4, 2.4], [8.4, 7, 2.5], [1, 9.6, 1.8], [-13, 10.6, 1.5]].find(([x, y, r]) => (i - x) ** 2 + ((j - y) * 1.15) ** 2 < r * r); row.push(Math.abs(i) > w ? '.' : q ? (i - q[0] > 1 ? 'v' : 'w') : i > w * .62 ? 's' : i < -w * .4 && j < 7 && j > 1 ? 'h' : 'r'); } rows.push(row.join('')); } return [...rows, '..ccccdcccdccccccdcccdcccc...', '.....cddcddcdcddcdcddcdc.....']; };
/* a picture worked out pixel by pixel: fn gives the letter for every spot */
const plot = (w, h, fn) => Array.from({ length: h }, (_, j) => Array.from({ length: w }, (_, i) => fn(i, j) || '.').join(''));
const oval = (i, j, x, y, a, b) => ((i - x) / a) ** 2 + ((j - y) / b) ** 2 <= 1;
const rocket = () => plot(15, 23, (i, j) => { const x = i - 7, w = j < 8 ? 4.6 * Math.sqrt((j + .6) / 8) : j < 19 ? 4.6 : 3.4, a = Math.abs(x); if (j > 20) return a < 3 - (j - 21) * 1.4 ? (a < 1 ? 'y' : 'o') : 0; if (a <= w) return j < 7 ? (x < -1 && j > 2 ? 'h' : x > 1.6 ? 's' : 'r') : oval(i, j, 7, 11, 2.4, 2.4) ? (oval(i, j, 6.4, 10.4, 1, 1) ? 'w' : 'c') : j === 15 || j === 17 ? (x > 2 ? 'n' : 'b') : j > 18 ? 'n' : x > 2 ? 'v' : 'w'; return j > 13 && j < 21 && a <= Math.min(7, 4.6 + (j - 13) * .55) && j < 21 - (a < 5 ? 1 : 0) ? (x < 0 ? 'r' : 's') : 0; });
const tulip = () => plot(19, 24, (i, j) => { const x = i - 9; if (j < 13) { const mid = Math.abs(x) <= Math.min(4, 1 + j * .5), side = j > 1 && oval(Math.abs(x), j, 3.4, 7.4, 4, 6), b = j > 6 && oval(x, j, 0, 7, 7, 5.6); return mid && j > 0 ? (x < -1 ? 'h' : x > 2 ? 's' : 'r') : side || b ? (x < -5 ? 'h' : x > 3 ? 's' : x < 0 ? 'r' : 'q') : 0; } if (Math.abs(x) < 1.4) return x > 0 ? 'd' : 'g'; const t = (23.6 - j) / 9, a = Math.abs(x) - 1; return t > 0 && t < 1 && a > t * 5 - 1 && a < 1.4 + t * 7.4 - t * t * 1.4 ? (x < 0 ? 'l' : 'd') : 0; });
const bunny = () => plot(25, 23, (i, j) => { const ear = oval(i, j, 7, 10.6, 3.9, 11), low = oval(i, j, 16, 15, 3.7, 9.4), top = oval(i, j, 19, 7.6, 5.8, 3.6); if (j > 6 && low && !oval(i, j, 16, 16, 1.7, 7.4)) return i > 17 ? 'v' : 'w'; if (top) return j > 8.4 ? 'v' : 'w'; if (low) return 'p'; return ear ? (oval(i, j, 7, 11.6, 1.8, 8.4) ? 'p' : i > 9 ? 'v' : 'w') : 0; });
const sunhat = () => plot(33, 20, (i, j) => { const x = i - 15; if (oval(i, j, 8.4, 12, 2.6, 2.6)) return oval(i, j, 8.4, 12, .9, .9) ? 'y' : (i + j) % 3 ? 'p' : 'f'; if (j < 14 && j > 3 && oval(x, j, 0, 13, 8.6, 9)) return j > 10 ? (x > 4 ? 'q' : 'r') : x < -4 ? 'h' : x > 4 ? 'd' : (i + j * 2) % 5 ? 's' : 'd'; const e = 16.2 + (x / 15) ** 2 * 1.4; if (Math.abs(x) <= 15 && Math.abs(j - e) < 2.6 * Math.sqrt(Math.max(0, 1 - (x / 15.6) ** 2)) + .3) return j > e + 1 ? 'd' : j < e - 1 ? 'h' : (i + j) % 4 ? 's' : 'd'; if (Math.abs(i - 26 + (13 - j) * -.3) < .7 && j > 4 && j < 15) return 't'; const u = i - 28, k = 5 - Math.sqrt(Math.max(0, 5 - Math.abs(u))) * 2.1; return Math.abs(u) < 5 && j >= k && j <= 5 ? (Math.abs(u) < 1.6 || Math.abs(u) > 3.4 ? 'p' : 'w') : 0; });
const umbrella = () => plot(33, 22, (i, j) => { const x = i - 16; if (!x && (j < 2 || j > 10)) return 'k'; if (j < 1 || j > 13) return 0; const w = 16 * Math.sqrt(Math.max(0, 1 - ((13 - j) / 12.4) ** 2)), u = x / Math.max(1, w), a = Math.abs(u); if (Math.abs(x) > w || j === 13 && [-10.6, 0, 10.6].some(c => Math.abs(x - c) < 2)) return 0; return a < .3 ? (j < 5 && u < 0 ? 'h' : 'o') : a < .7 ? (u > 0 ? 's' : 'r') : u > 0 ? 'q' : 'o'; });
const witch = () => plot(31, 25, (i, j) => { if (j > 20) { const w = [11, 15, 14.6, 11][j - 21]; return Math.abs(i - 15) <= w ? (j === 21 && i < 12 ? 'h' : j > 22 ? 'q' : i > 22 ? 'q' : 'p') : 0; } const t = (21 - j) / 21, c = 14.6 + 7 * Math.max(0, t - .45) ** 1.3 * 2.4, w = 8.4 * (1 - t) ** .8 + .7, x = i - c; if (j > 1 && Math.abs(x) <= w) { if (j > 15) return Math.abs(i - 14) < 3 ? (Math.abs(i - 14) < 1.6 && j > 16 && j < 20 ? 'k' : 'y') : x > w * .5 ? 's' : 'o'; return [[12, 12], [16, 8], [17, 13]].some(([a, b]) => Math.abs(i - a) + Math.abs(j - b) < 1.1) ? 'y' : x < -w * .45 ? 'h' : x > w * .45 ? 'q' : 'p'; } return j < 5 && oval(i, j, 23.4, 3.6, 1.6, 1.6) ? 'y' : 0; });
const HATS = {
  /* one for every season */
  rocket: [rocket(), { r: '#e8465a', h: '#ff9aa6', s: '#a82a3c', w: WHITE, v: '#c9cbe6', b: '#4a58d6', n: '#2f3a9e', y: '#fff0a8', o: '#ff9a3d', c: '#6cc4ec' }, 7],
  tulip: [tulip(), { r: '#ff6b8a', h: '#ffb3c4', s: '#c93f63', q: '#e8527a', g: '#37a85c', l: '#5fd07f', d: '#2c8a4b' }, 9],
  bunny: [bunny(), { w: WHITE, v: '#cfd3ea', p: '#ff9dbd' }, 11],
  sunhat: [sunhat(), { s: '#f2cf82', h: '#fff0bd', d: '#d3a655', r: '#2fa8a0', q: '#1f7d78', p: '#ff5d7d', f: '#ff9db0', y: '#ffd34d', w: WHITE, t: '#8a5a33' }, 14],
  umbrella: [umbrella(), { r: '#d1473a', o: '#f0913a', h: '#ffc98a', s: '#a83228', q: '#c96c22', k: '#5a3a26' }, 13],
  witch: [witch(), { p: '#5b3a94', h: '#8a68cc', q: '#3b2468', o: '#f0813a', s: '#c05a20', y: '#ffd34d', k: '#3b2468' }, 14],
  chick: [['.....yy.....', '...hyyyyy...', '..hyyyyyyo..', '..ykyyykyo..', '..yybbbyyo..', '..yyybyyyo..', 'w.yyyyyyyo.v', 'wwywwyywwyvv', 'wwwwwwwwwwvv', 'wppwwbbwwavv', '.wwwwwwwwvv.', '..wwwwwvvv..'], { y: '#ffd84d', h: '#fff1a8', o: '#e0a02c', k: INK, b: '#ff8b3d', w: WHITE, v: '#cfd3ea', p: '#ff9dc0', a: '#8fdc95' }],
  island: [stack(29, 24, [[2, 0, ['....ggg...ggg....', '..gghhgg.gghhgg..', '.ghhgggggggggghg.', 'gghg.ddghhgdd.ghg', 'ggd..gghggggg..dd', 'gd..gghdbkbdhgg.d', 'g...ghd.kbbkdhg..', '....gd...tn..gd..', '....g....tn...d..', '.........tn......', '........ttn......', '........tn.......', '........tn.......', '.......ttn.......', '.......tn........', '.......tn........', '......ttn........', '......tnn........', '......tnn........', '.....ttnnn.......']], [17, 10, ['....p....', '..ppwpp..', '.ppwwwpp.', 'ppwwwwwpp', 'p.w.x.w.p', '....x....', '....x....', '....x....', '....x....', '....x....', '....x....', '....x....']], [0, 13, ['oo...oo', 'oo...oo', '.o...o.', 'ooooooo', 'owkowko', 'oooooqq', '.o.o.o.']]]), { g: '#35b065', h: '#8be39a', d: '#1f7d4c', b: '#8a5a3b', t: '#c08a55', n: '#8a5a3b', p: '#ff5d7d', w: WHITE, x: '#e8e2d0', o: '#ff7a45', q: '#c9502a', k: INK }, 12],
  toadstool: [stack(29, 21, [[0, 7, toadstool()], [15, 1, ['.........k.k', '..yyy.....kk'.replace('kk', 'k.'), '.yooyy..bbb.', 'yoyyoyo.bkb.', 'yoyoyyo.bbb.', 'yyoooyobbb..', '.yyyyobbbb..', 'bbbbbbbbb...']]]), { r: '#e23b45', h: '#ff8a86', s: '#a82236', w: WHITE, v: '#d9d5e6', c: '#fff0cf', d: '#d9b98a', y: '#d99a5a', o: '#a5673a', b: '#a8d87a', k: INK }, 14],
  tophat: [['..khhkkkk..', '..khkkkkk..', '..khkkkkk..', '..khkkkkk..', '..khkkkkk..', '..rrrrrrr..', 'khhhkkkkkkk'], { k: '#2f2d45', h: '#5c5a7d', r: REDS[1] }],
  octopus: [['...ppppp....', '..phhpppp...', '.phhpppppp..', '.ppwkppwkpp.', '.ppkkppkkpq.', '.pppppppppq.', 'pppqppqppqpp', 'p.pp.pp.pp.p', '..p..p...p..'], { p: '#b45ad6', h: '#dda0f2', q: '#8738a8', w: WHITE, k: INK }],
  viking: [['w...........w', 'ww.........ww', 'vww..hgg..wwv', '.vwwhgggywwv.', '..vhggggygv..', '..gggggyggd..', '..yyyyyyyyy..', '..dyddyddyd..'], { w: WHITE, v: '#d9cfae', g: '#9aa3b8', h: '#d3daea', y: '#ffc94d', d: '#6a7288' }],
  santa: [['.....hhr......', '...hhrrrrr....', '..hrrrrrrrr...', '.hrrrrrrsrrr..', '.rrrrrrs..rrww', 'wwwwwwwwww.www', 'wwwwwwwwwwv.v.', '.vwwwwwwvv....'], { h: REDS[2], r: REDS[1], s: REDS[0], w: WHITE, v: FUR[0] }],
  sailor: [['...wwwwwww...', '.wwwwwwwwwww.', 'wwwwwwwwwwwwv', '.wwwwwwwwwwv.', '..bbbbbbbbb..', '..wwwwwwwwv..'], { w: WHITE, v: '#c9cbe6', b: '#2b3a8c' }],
  postie: [['...hhhhhhhhhhh...', '.hhbbbbbybbbbbss.', 'hbbbbbbyyybbbbbbs', 'hbbbbyyyyyyybbbbs', '.bbbbbyyyyybbbbs.', '..bbbbyybyybbbs..', '..rrrrrrrrrrrqq..', '...kkkkkkkkkkk...'], POST, 8],
  party: [['.....y.....', '....yyy....', '.....p.....', '....ppb....', '....ypb....', '...pppyb...', '...ppyppb..', '..yppppyb..', '..ppyppppb.', '.ppppppyppb'], { y: '#ffd166', p: '#ff7d9c', b: '#c94a6c' }],
  pirate: [['.....kkkk.....', '...kkkwwkkk...', '..kkkkwwkkkkk.', '.kkkkwkkwkkkkk', 'kkkkkkkkkkkkkk', 'gkkkkkkkkkkkgg', '.ggggggggggg..'], { k: '#2b2d3d', w: WHITE, g: '#ffc94d' }],
  crown: [['..r.....r.....', '..y..y..y.....', 'y.yy.y.yy.y...', 'yyyyyyyyyyo...', 'yryybyyryyo...', 'yyyyyyyyyyo...'].map(q => q.slice(0, 11)), { y: '#ffd45e', o: '#d99a24', r: '#ff5d73', b: '#6cc4ec' }],
  winter: [['.....ww.....', '....wwwv....', '...ppppqq...', '..hpphpphq..', '.pppppppppq.', '.phpphpphpq.', 'wwvwwvwwvwwv', 'wwvwwvwwvwwv'], { w: WHITE, v: '#c9cbe6', p: '#8b62e0', h: '#ffc94d', q: '#5a3fa8' }],
};
function water(d, f, x, y, k, o = {}) {                   // a fountain from (x, y), k 1 is 22 pixels high
  const h = Math.round(22 * k); if (h < 2) return; const w = o.w || 1.5, top = y - h, dark = '#4aa8f0', mid = '#8fd6ff';
  still(() => {
    part(d, l => { for (let j = 0; j <= h; j++) { const r = w + (j < 3 ? .6 : 0) + .5 * Math.sin((j + f * 1.6) * .8); rect(l, Math.round(x - r), Math.round(y - j), Math.max(2, Math.round(r * 2)), 1); } const q = Math.min(1, h / 9); blob(l, [[x - 7 * q, top + 3.5 * q], [x - 5 * q, top - 1.4 * q], [x, top - 3.4 * q + Math.sin(f / 2) * .7], [x + 5 * q, top - 1.4 * q], [x + 7 * q, top + 3.5 * q], [x + 3 * q, top + 1.6 * q], [x, top + 2.8 * q], [x - 3 * q, top + 1.6 * q]]); }, [dark, mid, WHITE], { tidy: false, ink: '#2a63b8' });
    for (let j = 1; j < h - 1; j++) if ((j + f * 2) % 7 < 3) raw(d, x, y - j, WHITE);
    if (h > 6) for (let i = 0; i < 6; i++) { const t = ((f + i * 4) % 24) / 24, s = i % 2 ? 1 : -1, px = x + s * (6 + 5 * t + i * .5), py = top + 2 + (h + 8) * t * t; if (py < FLOOR + 1) drop(d, px, py, i % 3 ? mid : WHITE); }
  });
}
/* one fin, from his side to its tip */
const fin = (d, P, sx, sy, tx, ty, ramp, w = 6.4) => { const [a, b] = B(P, sx, sy), c = a + tx - sx, e = b + ty - sy, r = Math.hypot(c - a, e - b) || 1, k = Math.max(1, r / 13), X = a + (c - a) / k, Y = onFloor(P) ? Math.min(54.6, b + (e - b) / k) : b + (e - b) / k, nx = -(Y - b) / r, ny = (X - a) / r; return part(d, l => curve(l, [[a, b], [a + (X - a) * .4 + nx * -1.6, b + (Y - b) * .4 + ny * -1.6], [a + (X - a) * .75 + nx * -1, b + (Y - b) * .75 + ny * -1], [X, Y]], w, 2.6), ramp); };
/* the narwhal's horn: it grows out of the middle of his forehead, above both eyes; straight up from the front, forward when he looks to the side */
const tusk = (d, P) => {
  const side = clamp(P.face / .42, -1, 1), E = (90 - 38 * side - 12 * clamp((P.face - .42) / .58)) * DEG + P.lean * DEG, [x, y] = turned(P, 0, 35.4 - P.mouth * 1.2, 17), n = 15 + 2 * Math.abs(side), u = -Math.cos(E), v = -Math.sin(E), X = x + u * n, Y = y + v * n;
  part(d, l => poly(l, [[x - v * 2.5 - u, y + u * 2.5 - v], [X - v * .5, Y + u * .5], [X + v * .5, Y - u * .5], [x + v * 2.5 - u, y - u * 2.5 - v]]), ['#d9bd80', '#f8ecc8', '#fffaf0'], { tidy: false });
  for (const q of [.12, .36, .6]) { const r = 1.9 * (1 - q), a = x + u * n * q, b = y + v * n * q; line(d, a - v * r - u * .8, b + u * r - v * .8, a + v * r + u * .8, b - u * r + v * .8, '#c09a52', 1); }
};
/* how high his back really is under the middle of a hat, however flat he lies */
const seat = (s, x, y) => { const [u, v] = at(x, y).map(Math.round); let top = 0, n = 0; for (let i = -3; i <= 3; i++) for (let j = -9; j < 9; j++) if (s[(v + j + OY) * W + u + i + OX]) { top += j; n++; break; } return n ? y + top / n + 1.4 : y; };
/* the same once he is tilted: from inside him outwards, straight up from his own back */
const seatTilted = (s, x, y) => { let top = 0, n = 0; for (let i = -3; i <= 3; i++) for (let j = 3; j > -10; j -= .5) { const [u, v] = at(x + i, y + j).map(Math.round); if (!s[(v + OY) * W + u + OX]) { top += j; n++; break; } } return n ? y + top / n + lerp(1.9, -.6, clamp((1 - M[0]) * 5)) : y; };
const SUITS = { ginger: [['#8f5226', '#c67f42', '#e8b078'], ['#a9652f', '#d99a5c'], ['#7d4620', '#a96a34'], '#c67f42'], firework: [['#141843', '#262c6e', '#4a55b4'], ['#39439a', '#5460c0'], ['#10143a', '#1e2459'], '#4a55b4', '#ffffff'], egg: [['#d9829f', '#ffb8d0', '#ffe0ea'], ['#f3dcc8', '#fffaf0'], ['#b9688a', '#e798b6'], '#ffe0ea'], bones: [['#14151f', '#2a2c3f', '#4b4e6a'], ['#1c1d2b', '#232536'], ['#10111a', '#1e2030'], '#2a2c3f'], giant: [['#2f7a35', '#58b947', '#a5e07a'], ['#6cc255', '#8fd873'], ['#28682e', '#469c3b'], '#7fd05f'], get sub() { return SUB; } };
const BONE = '#f4f3e2', BONE2 = '#b9bca6';
/* a bone painted on him: a pale line with a darker one under it */
const bone = (d, s, pts, w = 2) => { for (const [c, k] of [[BONE2, 1], [BONE, 0]]) only(d, s, l => { for (let i = 1; i < pts.length; i++) line(l, pts[i - 1][0], pts[i - 1][1] + k, pts[i][0], pts[i][1] + k, c, w); }); };
function skeleton(d, P, s, q) {
  const S = [[43, 31.6], [47, 34], [51, 38.4], [54.4, 43.6]];
  S.forEach(([x, y], i) => bone(d, s, [[x, y], [x + 1.6 - i * .3, y + 4], [x - .6 - i * .5, y + 8.6 - i], [x - 4.4 - i * .3, y + 12 - i * 1.6]].map(([u, v]) => B(P, u, v)), 2));
  bone(d, s, [[39, 30], ...S].map(([x, y]) => B(P, x, y)), 2);
  for (const [x, y] of [[58, 47.6], [61.6, 47], [64, 43.6], [65.4, 39.6]]) { const [u, v] = swing(P, x, y); only(d, s, l => { ell(l, u, v + .8, 2, 1.7, BONE2); ell(l, u, v, 2, 1.5, BONE); }); }
  bone(d, s, [q(0, 0), q(-4.4, -3), q(-6.4, -8)]); bone(d, s, [q(0, 0), q(5, -3), q(10, -6.6)]);
  const skull = layer(), c = P.face, R = (a, y) => turned(P, clamp(a, c * 62 - 86, c * 62 + 86), y, 17.6).slice(0, 2);
  only(skull, s, l => blob(l, [R(-52, 42), R(-46, 35.6), R(-20, 32.4), R(20, 32.4), R(46, 35.6), R(52, 42), R(40, 45.6), R(30, 50.4), R(0, 51.4), R(-30, 50.4), R(-40, 45.6)], BONE));
  for (let i = 0; i < W * H; i++) if (skull[i]) d[i] = !skull[i + W] || !skull[i + 1] ? BONE2 : BONE;
  const [n, m] = R(0, 43.6); only(d, skull, l => { rect(l, n - 1.5, m, 1, 2, INK); rect(l, n + 1.5, m, 1, 2, INK); });
  if (P.mouth < .12) for (let a = -28; a <= 28; a += 8) { const [x, y] = R(a, 46.8); only(d, skull, l => rect(l, x, y, 1, 3, INK)); }
  if (P.mouth < .12) for (let a = -32; a <= 32; a += 2) { const [x, y] = R(a, 47.8); only(d, skull, l => rect(l, x, y, 1, 1, INK)); }
}
/* the bones of his near fin */
const paw = (d, P) => { const k = 1 - clamp(P.face / .42), [a, b] = B(P, 43 + 4 * k, 48.6), x = a + 9.4 - k + P.n1x, y = Math.min(onFloor(P) ? 53.6 : 99, b + 5.8 + P.n1y); for (const [u, v] of [[0, 0], [-3.6, .4]]) line(d, a + 1, b + 1, lerp(a, x, .8) + u, lerp(b, y, .8) + v, BONE, 1); ell(d, a + .6, b + .4, 1.5, 1.4, BONE); };
/* a firework on his skin, its ends glitter */
const burst = (d, s, x, y, c, n, f) => only(d, s, l => { for (let i = 0; i < 8; i++) { const a = i * TAU / 8, r = i % 2 ? n * .8 : n, on = (Math.floor(f / 3) + i) % 4; for (let k = 1.6; k < r; k += .8) rect(l, x + Math.cos(a) * k, y + Math.sin(a) * k, 1, 1, k > r - 1.4 && !on ? WHITE : c); } rect(l, x, y, 1, 1, WHITE); });
/* both ends of his tail burn like sparklers */
const sparkler = (d, q, f) => { for (const [x, y, t] of [[-8.6, -11, 0], [12.6, -9.4, 5]]) { const [u, v] = q(x, y); ell(d, u, v, 1.5, 1.5, '#fff6c9'); for (let i = 0; i < 9; i++) { const k = ((f + t + i * 5) % 12) / 12, a = i * 2.4 + t, r = 2 + 5 * k; rect(d, u + Math.cos(a) * r, v + Math.sin(a) * r + 2 * k * k, 1, 1, k < .35 ? WHITE : k < .7 ? '#ffd34d' : '#ff8b3d'); } } };
/* Cupid hit himself: an arrow with a heart for feathers sticks in his forehead, little hearts rise from it; and a wing on either side of his back */
const arrow = (d, P, f) => {
  const [x, y] = B(P, 24, 35), a = P.lean * DEG, c = Math.cos(a), n = Math.sin(a), q = (u, v) => [x + u * c - v * n, y + u * n + v * c];
  part(d, l => line(l, ...q(0, 0), ...q(-10, -12), 1, 2), GOLD, { tidy: false });
  part(d, l => blob(l, [[-7, -9], [-14, -8.6], [-17, -12], [-14.6, -15.4], [-12, -14.8], [-12.4, -18], [-8.6, -19.8], [-5.6, -16.6]].map(([u, v]) => q(u, v))), ['#c2375a', '#ff5d7d', '#ffc0cf'], { tidy: false });
  const [u, v] = at(...q(-3, -14)).map(Math.round); still(() => { for (const t of [0, 1]) { const k = ((f + t * 24) % 48) / 48; if (k > .06 && k < .9) art(d, u + t * 5 + Math.round(Math.sin(f / 6 + t * 3)), v - Math.round(k * 12), k < .7 ? ['h.h', 'hhh', '.h.'] : ['...', 'h.h', '.h.'], { h: '#ff8fa8' }); } });
};
const wing = (d, P, f, far) => {
  const [x, y] = B(P, far ? 43 : 47, far ? 31 : 37), a = (far ? 14 : 0) * DEG + P.lean * DEG + Math.sin(f / 5) * 11 * DEG, c = Math.cos(a), n = Math.sin(a), q = (u, v) => [x + u * c - v * n, y + u * n + v * c], R = far ? ['#a9b3d8', '#d5dcf2', '#e9edfb'] : ['#c3cbe8', '#ffffff', '#ffffff'];
  part(d, l => blob(l, [q(-2.6, 2), q(-3.4, -6), q(-.6, -13), q(5, -17), q(12, -17.4), q(10.6, -13), q(12, -11), q(9, -8.4), q(9.6, -5.6), q(6, -3.6), q(5.4, 0), q(2, 2.6)]), R, { tidy: false });
  if (!far) for (const [u, v, U, V] of [[2, -9, 8.6, -12], [2, -5.4, 7, -7.6], [1.6, -2, 4.4, -3]]) line(d, ...q(u, v), ...q(U, V), '#c3cbe8', 1);
};
/* a meadow grows on his back, with a bee that never lands */
function meadow(d, P, f, hat) {
  const top = x => { for (let i = 1; i < 8; i++) { const [a, b] = SHAPE[i], [c, e] = SHAPE[i + 1]; if (x >= a && x <= c) return lerp(b, e, (x - a) / (c - a)); } return 30; };
  const tall = x => !(hat && x < 43);
  for (let x = 21; x < 56; x += 2.4) if (tall(x)) { const [u, v] = B(P, x, top(x) + 1), h = 2.4 + (x * 7 % 3), w = Math.sin(f / 8 + x) * .6; line(d, u, v, u + w - .6, v - h, x * 5 % 2 > 1 ? '#23804a' : '#4cc46b', 1); }
  [[23.6, 7, '#ffffff', 0], [29.4, 10, '#ff6b8a', 1], [35.6, 7.4, '#ffd34d', 0], [41, 11, '#c79bff', 0], [47, 7.6, '#ff8b3d', 1], [52.4, 8.6, '#ffffff', 0]].forEach(([x, h, c, t]) => {
    if (!tall(x)) return; const [u, v] = B(P, x, top(x) + 1), X = u + Math.sin(f / 8 + x) * .8 + (x - 38) * .07, Y = v - h; line(d, u, v, X, Y + 1, '#23804a', 1);
    if (t) part(d, l => poly(l, [[X - 2.6, Y - 3], [X - 1, Y - 1.6], [X, Y - 3.4], [X + 1, Y - 1.6], [X + 2.6, Y - 3], [X + 2.4, Y + 1], [X, Y + 2.4], [X - 2.4, Y + 1]]), [c, c, '#ffd0c9'], { tidy: false });
    else { part(d, l => { for (let i = 0; i < 5; i++) ell(l, X + Math.cos(i * TAU / 5 - 1.57) * 2, Y + Math.sin(i * TAU / 5 - 1.57) * 2, 1.4, 1.4); }, [c, c, c], { tidy: false }); rect(d, X - .5, Y - .5, 2, 2, c === '#ffd34d' ? '#d9703a' : '#ffc94d'); }
  });
  const [u, v] = at(...B(P, 48, 20)).map(Math.round); still(() => inked(d, u + Math.round(5 * Math.sin(f / 11)), v - 7 + Math.round(3 * Math.sin(f / 5.5)), Math.floor(f / 2) % 2 ? ['.ww..', '.wwv.', 'ykyky', 'ykyky'] : ['.....', 'vwwv.', 'ykyky', 'ykyky'], { y: '#ffd34d', k: INK, w: '#ffffff', v: '#cfe8ff' }));
}
const SUB = [['#d18f1c', '#ffc93c', '#ffe78f'], ['#a82a3c', '#e0465a'], ['#a86f14', '#dfa52a'], '#ffc93c'];
/* a pocket his tail shuts off against his back is body, not a hole */
const plug = l => {
  const seen = new Uint8Array(l.length);
  const flood = i => { const q = [i]; let out = 0; seen[i] = 1; for (let h = 0; h < q.length; h++) { const c = q[h], x = c % W, y = c / W | 0; if (!x || !y || x === W - 1 || y === H - 1) out = 1; for (const [n, ok] of [[c - 1, x], [c + 1, x < W - 1], [c - W, y], [c + W, y < H - 1]]) if (ok && !seen[n] && !l[n]) { seen[n] = 1; q.push(n); } } return out ? null : q; };
  for (let i = 0; i < W * H; i++) if (!l[i] && !seen[i]) flood(i)?.forEach(c => { l[c] = 1; });
};
function figure(d, P, o = {}) {
  const high = -16 + Math.max(0, P.lean || 0); if (P.tail < high && Math.abs(P.rot) < .8) P.tail = high + (P.tail - high) * .3;   // higher and it grows into his back
  P.dx = Math.round(P.dx); P.dy = Math.round(P.dy); const f = o.f || 0;
  const on = P.big ? ['giant'] : wears(o), own = COLOURS[o.colour] || COLOURS.blue, [SKIN, [BS, BB], FAR, SPOT, EYE = INK] = SUITS[on.find(k => SUITS[k])] || own, sub = on.includes('sub'), big = on.includes('giant'), hat = P.nohat || big ? null : hatOf(o);
  o.behind?.(d);
  if (sub) inAll(P, () => { const [x, y] = B(P, 31, 30); part(d, l => { poly(l, [[x - 1.5, y + 3], [x - 1.5, y - 9], [x + 1.5, y - 9], [x + 1.5, y + 3]]); poly(l, [[x - 5, y - 11], [x + 2, y - 11], [x + 2, y - 7.4], [x - 5, y - 7.4]]); }, GREY, { tidy: false }); part(d, l => poly(l, [[x - 6.4, y - 11], [x - 4.6, y - 11], [x - 4.6, y - 7.4], [x - 6.4, y - 7.4]]), ['#4aa8f0', '#a9dcf7', WHITE], { tidy: false }); });
  if (P.sp > .05) { const [x, y] = hole(P); water(d, f, x, y, P.sp, { w: P.jet || 1.5 }); }
  inAll(P, () => {
    const e = (P.eye || 'calm');
    if (on.includes('cupid')) wing(d, P, f, 1);
    fin(d, P, 22.6, 48, 18 + P.n2x, 54.4 + P.n2y, FAR, 5.6);
    /* the tail and its two halves */
    const tail = l => curve(l, [B(P, 47, 45), swing(P, 58, 50.5), swing(P, 65, 46), swing(P, 66, 34)], 17 * (1 - P.sq * .6), 4.6);
    const fq = (x, y) => { const c = (P.tail + P.fluke) * DEG, a = Math.cos(c), s = Math.sin(c), [u, v] = swing(P, 66, 34); return [u + x * a - y * s, v + x * s + y * a]; }, q = fq;
    const fl = l => { blob(l, [q(-2.6, 3), q(-6.4, .4), q(-9.4, -5), q(-9.6, -10.4), q(-6.4, -10.8), q(-2.6, -5.6), q(1, -3.4), q(6, -6), q(11.4, -9.6), q(13, -6.8), q(9.4, -.4), q(3, 3)]); };
    const low = l => { if (!onFloor(P)) return; for (let i = (FLOOR + OY + 1) * W; i < l.length; i++) l[i] = null; };
    const pts = SHAPE.map(([x, y]) => B(P, x, y)), b = clamp(P.mouth, 0, 1.6), side = clamp((Math.abs(P.face) - .3) / .4), dir = Math.sign(P.face) || 1;
    const s = part(d, l => { fl(l); tail(l); blob(l, pts); low(l); plug(l); }, SKIN, { n: 2 });
    /* the pale belly turns with his face */
    const cx = 36.4 - 9.5 * P.face, belly = layer(), jaw = turned(P, 0, 46.6);
    blob(belly, [B(P, cx - 13, 50), B(P, cx - 10, 46.6), B(P, cx - 2, 45), B(P, cx + 8, 45.6), B(P, cx + 13.6, 49.6), B(P, cx + 14.6, 57), B(P, cx + 9, 60), B(P, cx - 9, 60), B(P, cx - 13.4, 55)]);
    for (let i = 0; i < s.length; i++) if (s[i] && belly[i]) d[i] = !s[i + W] || !s[i + 2 * W] || !s[i + 1] ? BS : BB;

    if (o.colour === 'orca' && !sub) { for (const a of [66, -66]) { const [x, y, z] = turned(P, a, 34.4, 16.4); if (z > .15) only(d, s, l => ell(l, x, y, 3.8 * Math.max(.45, z), 1.9, WHITE)); } }
    for (const [x, y] of o.colour === 'orca' || sub ? [] : [[45, 33], [48, 35], [46, 37], [52, 41]]) { const [u, v] = B(P, x, y); rect(d, u, v, 1, 1, SPOT); if (o.colour === 'abyss') rect(d, u, v, 2, 1, SPOT); }
    { const [x, y] = B(P, 40, 28.2); if (!P.lean || Math.abs(P.lean) < 40) rect(d, x - 1.5, y + .4, 3, 1, SKIN[0]); }
    const area = (pts, c) => only(d, s, l => poly(l, pts.map(([x, y]) => B(P, x, y)), c));
    /* parts of him in other colours, shading and all */
    const onTail = l => { fl(l); if (P.tail < 0) tail(l); }, recolour = (draw, ramp, not, too) => { const a = layer(), b = layer(); draw(a); if (not) not(b); too?.(b); for (let i = 0; i < d.length; i++) if (a[i] && !b[i]) { const k = SKIN.indexOf(d[i]); if (k >= 0) d[i] = ramp[k]; } };
    if (big) {
      recolour(tail, ['#5d34a0', '#7a49c4', '#a57be6'], l => { fl(l); blob(l, [[18, 43], [20, 30], [34, 26], [46, 29], [51, 36], [50, 45], [54, 50], [49, 57], [20, 57]].map(([x, y]) => B(P, x, y))); });
      for (const [x, y] of [[30, 52], [38, 53]]) { const [u, v] = B(P, x, y); only(d, s, l => rect(l, u, v, 4, 1, '#58b947')); }
    }
    const top = (y0, amp, step) => l => { const p = []; for (let x = 8; x <= 60; x += step / 2) p.push(B(P, x, y0(x) + (Math.round((x - 8) / (step / 2)) % 2 ? amp : 0))); poly(l, [...p, B(P, 60, 6), B(P, 8, 6)]); };
    if (on.includes('egg')) {
      recolour(fl, ['#c98a1b', '#ffd45e', '#fff0ae']);
      recolour(l => { for (const y of [41, 47]) poly(l, [swing(P, 57.6, y), swing(P, 74, y), swing(P, 74, y - 3), swing(P, 57.6, y - 3)]); }, ['#3a9f98', '#7fe0cf', '#c9f7ea']);
      const band = (y0, y1, a, c) => recolour(top(() => y1, a, 7), c, l => { top(() => y0, a, 7)(l); tail2(l); }), tail2 = l => poly(l, [swing(P, 58, 58), swing(P, 80, 58), swing(P, 80, 16), swing(P, 58, 16)]);
      band(6, 31, 0, ['#7a55b8', '#b48cf0', '#dcc6ff']); band(31, 32.2, 0, [WHITE, WHITE, WHITE]); band(33, 35, 2.4, ['#c98a1b', '#ffd45e', '#fff0ae']);
      band(45.6, 49.4, 0, ['#3a9f98', '#7fe0cf', '#c9f7ea']); band(51.6, 60, 1.6, ['#7a55b8', '#b48cf0', '#dcc6ff']);
      for (const x of [47, 53]) { const [u, v] = B(P, x, x > 50 ? 42 : 40); only(d, s, l => ell(l, u, v, 1.6, 1.6, WHITE)); }
      for (const x of [26, 32, 38, 44, 50]) { const [u, v] = B(P, x, 29.4); only(d, s, l => rect(l, u, v, 2, 2, '#ffe0ea')); }
    }
    if (on.includes('firework')) for (const [x, y, c, n, t] of [[49, 38, '#ff6b8a', 5, 0], [27, 31.4, '#ffd34d', 3.6, 3], [40.6, 33.6, '#6ff0d8', 4, 6], [61, 48, '#ffd34d', 3.6, 5], [53, 48, '#c79bff', 3.4, 9]]) burst(d, s, ...(x > 57 ? swing(P, x, y) : B(P, x, y)), c, n, f + t);
    if (on.includes('ginger')) {                        // icing, thick as snow on his back
      const off = l => poly(l, [[57.4, -30], [95, -30], [95, 70], [57.4, 70]].map(([x, y]) => B(P, x, y))), ice = ['#cfd6ea', WHITE, WHITE];
      recolour(top(x => 32.6 + (x > 44 ? (x - 44) * .8 : 0), 3, 8), ice, l => { off(l); fl(l); });
      const icing = (n, fn) => only(d, s, l => { for (let i = 0; i < n; i++) line(l, ...fn(i), ...fn(i + 1), WHITE, 1); });
      icing(12, i => swing(P, 60.6 + i * .95, 45 + (i % 2 ? 2.4 : 0))); icing(12, i => swing(P, 60.6 + i * .95, 40.4 + (i % 2 ? 2.4 : 0)));
      icing(6, i => fq(-1.6 - i * 1.1, -1 - i * 1.5)); icing(6, i => fq(1.4 + i * 1.6, -.6 - i * .8));
      for (let a = 66; a <= 102; a += 12) { const [x, y, z] = turned(P, a, 44.4 - 1.4 * Math.cos(a * DEG), 19); if (z > .1 && P.mouth < .5) only(d, s, l => rect(l, x, y, 2, 1, WHITE)); }
      for (const [x, y, c] of [[50, 43, '#e8465a'], [54.4, 47.4, '#46b06a']]) { const [u, v] = B(P, x, y); only(d, s, l => { ell(l, u, v, 1.7, 1.7, c); rect(l, u - 1, v - 1, 1, 1, WHITE); }); }
    }
    if (on.includes('bones')) skeleton(d, P, s, fq);
    if (on.includes('meadow')) recolour(l => { top(x => 32 + (x > 44 ? (x - 44) * .75 : 0), 2.6, 4)(l); }, ['#23804a', '#4cc46b', '#a5ee9a'], l => poly(l, [[57.4, -30], [95, -30], [95, 70], [57.4, 70]].map(([x, y]) => B(P, x, y))), onTail);
    if (hat === 'island') for (const [k, c] of [[33.4, ['#c99a4a', '#f6d88c', '#fff0bd']], [34.8, ['#7fd0f0', '#d4f6ff', WHITE]]]) recolour(top(x => k + (x > 42 ? (x - 42) * .4 : 0), 1.5, 9), c, l => poly(l, [[50, -30], [90, -30], [90, 60], [50, 60]].map(([x, y]) => B(P, x, y))), onTail);
    /* the mouth */
    const mouth = layer();
    {
      /* it lies round his face like the rest of it, so it turns, leans and flattens with him. a runs from one corner to the other */
      const wide = b > .12 ? lerp(12, 48, clamp(b / .8)) : 20, up = b * 3.4, deep = 1.2 + b * 6, N = 12;
      const lip = (a, y) => { const t = clamp(a, P.face * 62 - 88, P.face * 62 + 88); return turned(P, t, y, 18.6).slice(0, 2); }, sag = i => Math.sqrt(Math.max(0, Math.sin(Math.PI * i / N)));
      const shape = (g, l, c) => { const p = []; for (let i = 0; i <= N; i++) p.push(lip((i / N * 2 - 1) * (wide + g * 3), 46.6 - up * sag(i) - g)); for (let i = N; i >= 0; i--) p.push(lip((i / N * 2 - 1) * (wide + g * 3), Math.min(55, 46.6 + deep * sag(i)) + g)); poly(l, p, c); };
      if (b > .12) {
        only(d, s, l => shape(1, l, INK)); only(mouth, s, l => shape(0, l, '#7b2340')); mouth.forEach((c, i) => { if (c) d[i] = c; });
        if (b > .45) { const [x, y] = lip(4, Math.min(55, 46.6 + deep)); only(d, mouth, l => ell(l, x, y, wide * .13, 1 + b * 1.3, '#ff8fa3')); }
      } else if (P.smile || b > .02) only(d, s, l => { for (let a = -wide; a <= wide; a += 2) { const [x, y] = lip(a, P.smile && Math.abs(a) > wide - 5 ? 46.2 : 47.2); rect(l, x, y, 1, 1, INK); } });
    }
    /* what he holds in it, or what comes out: seen outside him and between his lips */
    if (o.held) { const t = layer(); o.held(t); for (let i = 0; i < t.length; i++) if (t[i] && (!s[i] || mouth[i] || o.lip)) d[i] = t[i]; }
    if (sub) {                                         // rivets, a hatch line and a porthole round each eye
      for (const [x, y] of [[44, 34], [48, 39], [51, 44], [52, 50]]) { const [u, v] = B(P, x, y); only(d, s, l => rect(l, u, v, 2, 2, SKIN[0])); }
      for (const a of eyeAt(P)) { const [x, y, z] = turned(P, a, eyeY(P)); if (z > .12) only(d, s, l => { const w = Math.max(.6, z); ell(l, x, y + .4, 5.6 * w, 5.6, NAVY); ell(l, x, y + .4, 4.8 * w, 4.8, '#9aa3b8'); ell(l, x, y + .4, 3.8 * w, 3.8, '#cfeeff'); }); }
    }
    const snug = sub || on.includes('snorkel');        // behind glass: his wide eyes stay inside it
    const bare = d.slice();                            // so a mask can tell his eyes from his outline
    for (const a of eyeAt(P)) { const [x, y, z] = turned(P, a, eyeY(P)); if (z > .12) only(d, s, l => eye(l, x, y + (snug && e === 'wide' && !sub ? 1 : 0), e, P, a > 0 ? 1 : -1, EYE, z, SKIN, snug)); }
    if (big && !['wide', 'happy', 'x', 'shut', 'love'].includes(e)) for (const a of eyeAt(P)) { const [x, y, z] = turned(P, a, eyeY(P)); if (z > .12) only(d, s, l => line(l, x - 3 * z, y - (a > 0 ? 3 : 4), x + 3 * z, y - (a > 0 ? 4 : 3), INK, 1)); }
    if (P.shades) { const n = P.shades, y = B(P, 30, 39)[1] - 9 * (1 - n), l = eyeAt(P).map(a => turned(P, a, 41)), [p, q] = [l[0][0], l[1][0]]; rect(d, Math.min(p, q) - 3, y, Math.abs(p - q) + 7, 1, INK); for (const [x, , z] of l) if (z > 0) part(d, m => poly(m, [[x - 3, y], [x + 4, y], [x + 3, y + 4.4], [x - 2, y + 4.4]]), ['#23253a', '#3a3e5c', '#9fd4ff'], { tidy: false }); }
    if (on.includes('snorkel')) { mask(d, P, dir, EYE, bare); d.length = W * H; }
    if (big) {                                         // a wild mop of hair
      const x0 = 2 - 3 * P.face; part(d, l => poly(l, [[20, 33.4], [20, 29], [24, 25], [27, 26], [30, 21.6], [34, 24.6], [38, 21], [41, 25], [46, 24], [45, 29], [49, 30.4], [43, 30.4], [40, 33], [36, 30], [32, 33.4], [28, 30.4], [24, 34]].map(([x, y]) => B(P, x + x0, y))), ['#141a26', '#26304a', '#4b587a'], { tidy: false });
    }
    if (on.includes('cupid')) { wing(d, P, f, 0); arrow(d, P, f); }
    if (on.includes('ginger')) for (const [x, y, c] of [[25.6, 30, ['#a82a3c', '#e8465a', '#ff9aa6']], [33, 27.6, ['#2c7a4b', '#46b06a', '#a8e8b0']], [40.6, 28.2, ['#c98a1b', '#ffc94d', '#fff0b0']], [47.6, 31.6, ['#7a49c4', '#a57be6', '#dcc6ff']]]) { const [u, v] = B(P, x, y + 1.4), a = P.lean * DEG, n = Math.sin(a), k = Math.cos(a); part(d, l => blob(l, [[-3.4, 0], [-3, -3.4], [-1.2, -5.8], [1.2, -5.8], [3, -3.4], [3.4, 0], [0, .8]].map(([p, q]) => [u + p * k - q * n, v + p * n + q * k])), c, { tidy: false }); }
    if (on.includes('meadow')) meadow(d, P, f, hat || o.colour === 'narwhal');
    if (on.includes('firework')) sparkler(d, fq, f);
    const horn = o.colour === 'narwhal' && !on.some(k => SUITS[k]);                   // a hat makes room for the horn
    if (hat) { const [x, y0] = B(P, 33 - 1.5 * P.face + (horn ? 9 - 3.6 * clamp(P.face / .42) : 0), 29.6), y = Math.abs(P.rot) < .02 ? seat(s, x, y0) : seatTilted(s, x, y0), h = P.hat * 24, [u, v] = at(x, y - h), g = HATS[hat], put2 = () => inked(d, u - (g[2] ?? 6), v - g[0].length + 2, g[0], g[1]); if (M[0] < .85) inked(d, x - (g[2] ?? 6), y - h - g[0].length + 2, g[0], g[1]); else still(put2); }
    if (horn) tusk(d, P);
    const rest = ([x, y], w, h) => [x, onFloor(P) ? Math.min(y, FLOOR - 1 - h * Math.cos(P.tail * DEG) - w * Math.abs(Math.sin(P.tail * DEG))) : y];     // what he wears on his tail lies on the floor, not in it
    const under = d.slice((FLOOR + OY + 1) * W);
    if (on.includes('scarf')) { const a = swing(P, 63.4, 43), t = P.tail * DEG; inFrame(a[0], a[1], t, 0, 0, () => { part(d, l => poly(l, [[1, 2], [5, 1], [8 - P.vx, 8 - P.vy], [4 - P.vx, 9 - P.vy]]), SCARF, { tidy: false }); part(d, l => poly(l, [[-5, -2.4], [6, -1], [6, 3], [-5, 1.6]]), SCARF, { tidy: false }); for (const i of [-3, 0, 3]) rect(d, i, -1 + (i > 0 ? 1 : 0), 1, 2, GOLD[1]); }); }
    if (on.includes('postie')) mailbag(d, P, s);
    if (on.includes('monocle')) {
      const [x, y, z] = turned(P, eyeAt(P)[0], eyeY(P)); if (z > .12) { const R = e === 'wide' ? 5 : 4.4, [u, v] = B(P, 40, 53); line(d, x + 3, y + 3, lerp(x, u, .5) + 3, lerp(y, v, .5) + 2, GOLD[1], 1); line(d, lerp(x, u, .5) + 3, lerp(y, v, .5) + 2, u, v, GOLD[1], 1); for (let i = 0; i < 40; i++) { const a = i * TAU / 40; rect(d, Math.round(x) + Math.cos(a) * R * Math.max(.7, z), Math.round(y) + .4 + Math.sin(a) * R, 1, 1, a > 3 && a < 5 ? GOLD[2] : GOLD[1]); } }
    }
    if (on.includes('ring')) { const a = rest(swing(P, 62.4, 43.6), 8, 3.4); inFrame(a[0], a[1], P.tail * DEG, 0, 0, () => { part(d, l => blob(l, [[-8.4, -2], [-7, -4.6], [0, -3], [7, -3.6], [8.6, -.6], [7, 2.4], [0, 3.4], [-7, 1.6]]), ['#c9cbe6', '#ffffff', '#ffffff'], { tidy: false }); for (const i of [-6, 0, 5.4]) poly(d, [[i - 1, -2.6], [i + 1.6, -2.4], [i + 1.6, 1.8], [i - 1, 1.8]], REDS[1]); }); }
    if (on.includes('flowers')) { const a = rest(swing(P, 63, 43.4), 7.4, 3.4); inFrame(a[0], a[1], P.tail * DEG, 0, 0, () => { part(d, l => poly(l, [[-6, -1.6], [6, -.6], [6, 1.6], [-6, .8]]), GREEN, { tidy: false }); [[-7.4, -.8, '#ff9db0'], [-2.6, .6, WHITE], [2.4, .8, '#ffd166'], [7, .2, '#c79bff']].forEach(([x, y, c]) => { part(d, l => ell(l, x, y, 2.6, 2.6), [c, c, c], { tidy: false }); rect(d, x, y, 1, 1, c === '#ffd166' ? '#f0703a' : '#ffc94d'); }); }); }
    if (on.includes('balloons')) {                      // tied to his tail, and up they go however he lies
      const a = swing(P, 63.4, 43); inFrame(a[0], a[1], P.tail * DEG, 0, 0, () => { part(d, l => poly(l, [[-5, -1.8], [5.4, -.8], [5.4, 1.4], [-5, .6]]), REDS, { tidy: false }); });
      const [u, v] = at(...a).map(Math.round), sink = 1.5 * Math.max(0, v - 50), top = Math.max(-7, v - 26), HEART = ['..rr...rr..', '.rhhr.rrrr.', 'rhhrrrrrrrs', 'rhrrrrrrrrs', 'rrrrrrrrrrs', '.rrrrrrrrs.', '..rrrrrrs..', '...rrrrs...', '....rrs....', '.....r.....', '....sss....'];
      still(() => [[-7, 1, 0, ['#ff9db5', '#ffd9e2', '#d9607f']], [13, 2, 2, ['#fff3f5', '#ffffff', '#e3b4c2']], [4, -7, 4, ['#ff4d70', '#ffb3c4', '#b82a4d']]].forEach(([p, q, t, [r, h, s]]) => {
        const x = clamp(u + p + Math.round(wave(f + t * 5, 2)) - Math.round(P.tail * .06), -9, 81), y = top + q + sink; for (let i = 0; i <= 12; i++) { const k = i / 12, w = Math.sin(k * Math.PI * 2) * .8; line(d, lerp(u, x, k) + w, lerp(v - 1, y + 5, k), lerp(u, x, k) + w, lerp(v - 1, y + 5, Math.min(1, k + .09)), '#7f84a3', 1); }
        inked(d, x - 5, y - 6, HEART, { r, h, s });
      }));
    }
    if (on.includes('bow')) { const a = rest(swing(P, 63.4, 43), 7, 4); inFrame(a[0], a[1], P.tail * DEG, 0, 0, () => { part(d, l => { poly(l, [[0, 0], [-7, -4.4], [-7, 3.6]]); poly(l, [[0, 0], [7, -4.4], [7, 3.6]]); }, REDS, { tidy: false }); part(d, l => ell(l, 0, -.2, 1.8, 1.8), REDS, { tidy: false }); }); }
    if (onFloor(P)) under.forEach((c, i) => { d[(FLOOR + OY + 1) * W + i] = c; });   // nothing on his tail goes through the floor
    o.onHim?.(d, P);
    { const q = 9 * (1 - clamp(P.face)); fin(d, P, 43 + 4 * (1 - clamp(P.face / .42)), 48.6, 52.4 + 3 * (1 - clamp(P.face / .42)) + P.n1x, 54.4 + P.n1y, SKIN, 7); if (on.includes('bones')) paw(d, P); if (on.includes('ginger')) { const k = 1 - clamp(P.face / .42), [a, b] = B(P, 43 + 4 * k, 48.6), x = 52.4 - 43 + 3 * k - 4 * k + P.n1x, y = 5.8 + P.n1y, e = onFloor(P) ? Math.min(b + y, 54) : b + y; for (const q of [.5, .72]) { const u = lerp(a, a + x, q), v = lerp(b, e, q), n = Math.hypot(x, e - b) || 1, p = -(e - b) / n * 2, w = x / n * 2; line(d, u - p, v - w, u + p, v + w, WHITE, 1); } } };
    o.over?.(d, P);
  });
  for (let i = 0; i < d.length; i++) if (d[i] === INK) d[i] = NAVY;     // softer lines than plain ink
}
/* the postie's bag: it goes round him with the rest when he turns, its strap comes from the top of his back */
const mailbag = (d, P, s) => {
  const t = (96 - P.face * 62) * DEG, z = Math.cos(t), u = 36.4 + Math.sin(t) * 18; if (z < -.3) return;
  const [x, y0] = B(P, u, 40), [a, b] = B(P, lerp(36.4, u, .5), 27), y = onFloor(P) ? Math.min(y0, 43) : y0;
  only(d, s, l => { line(l, a - 1, b, x - 3, y, INK, 5); line(l, a, b, x - 2, y, POST.r, 3); }); satchel(d, x, y, 14, 10, -(P.vx || 0) * .3);
};
const SCARF = ['#5a3fa8', '#8b62e0', '#b496f5'];
function mask(d, P, dir, EYE, bare) {
  const l = eyeAt(P).map(a => turned(P, a, eyeY(P) + 1.2)), xs = l.filter(p => p[2] > 0).map(p => p[0]), a = Math.min(...xs) - 4 - (xs.length < 2 && dir > 0 ? 3 : 0), b = Math.max(...xs) + 4 + (xs.length < 2 && dir < 0 ? 3 : 0), y = l[0][1], t = B(P, 50, 34);
  if (P.face > .3) { line(d, b, y - 1, t[0], t[1] + 2, INK, 1); line(d, b, y, t[0], t[1] + 3, REDS[1], 1); }
  const e = d.slice(); const box = (m, x, y, w, h) => (Math.abs(P.rot) < .02 ? rect(m, x, y, w, h) : poly(m, [[x - .5, y - .5], [x + w - .5, y - .5], [x + w - .5, y + h - .5], [x - .5, y + h - .5]])); part(d, m => box(m, a, y - 4, b - a + 1, 9), REDS, { tidy: false }); const st = Math.abs(P.rot) < .02 ? 1 : .5; for (let v = Math.round(y - 3); v <= y + 3; v += st) for (let u = Math.round(a) + 1; u < Math.round(b); u += st) { const [p, q] = at(u, v).map(Math.round), i = (q + OY) * W + p + OX; if (e[i] !== bare[i] && (e[i] === INK || e[i] === WHITE || e[i] === EYEGLOW)) d[i] = EYE === INK || P.eye === 'wide' ? e[i] : INK; else d[i] = Math.round(u + v) % 9 < 2 ? '#e6f7ff' : '#a9dcf7'; }
  const s = P.face < .3 ? b + 2 : b + 1; part(d, m => box(m, s, y - 12, 3, 17), GOLD, { tidy: false }); if (st === 1) rect(d, s, y - 12, 3, 2, REDS[1]); else for (let i = 0; i < 3; i++) line(d, s + i, y - 12, s + i, y - 11, REDS[1]);
}
const EYEGLOW = '#6ff5e4';
function eye(d, x, y, e, P, s, C, z, SKIN, snug) {
  x = Math.round(x) - 1; y = Math.round(y); const lx = clamp(Math.round(P.lx), -1, 1), ly = clamp(Math.round(P.ly), -1, 1), w = z < .45 ? 2 : 3, p = l => { for (const [i, j] of l) put(d, x + (s > 0 ? i : 2 - i), y + j, C); };
  const ball = (dx, dy, h) => { rect(d, x + dx, y - 1 + dy, w, h, C); if (C === INK) rect(d, x + dx, y - 1 + dy, 1, 1, WHITE); };
  if (e === 'calm') ball(lx, ly, 4); else if (e === 'open') ball(lx, ly - 1, 5);
  else if (e === 'wide') { part(d, l => ell(l, x + 1, y + .3, snug ? 2.3 : 3.1, snug ? 2.5 : 3.4), [WHITE], { tidy: false }); rect(d, x + lx + (w > 2 ? 0 : 0), y - 1 + ly, 2, 3, INK); }
  else if (e === 'shut') p([[-1, 0], [0, 1], [1, 1], [2, 1], [3, 0]]); else if (e === 'happy') p([[-1, 1], [0, 0], [1, -1], [2, 0], [3, 1]]);
  else if (e === 'half') { rect(d, x + lx, y, w, 2, C); rect(d, x - 1, y - 1, 5, 1, C); }
  else if (e === 'mad') { ball(0, 0, 3); p([[-2, -4], [-1, -3], [0, -3], [1, -2]].map(([i, j]) => [3 - i - 1, j])); } else if (e === 'sad') { ball(0, 0, 3); p([[-1, -4], [0, -3], [1, -3], [2, -2]].map(([i, j]) => [i, j]).map(([i, j]) => [i + 1, j])); }
  else if (e === 'x') p([[-1, -2], [3, -2], [0, -1], [2, -1], [1, 0], [0, 1], [2, 1], [-1, 2], [3, 2]]);
}
/* he keeps everything in his stomach. k runs from 0 to 1: it comes up, and out between his lips */
const pull = (a, k, P, m) => {
  const wide = bump(k, .06, .3, .7, .9), up = bump(k, 0, .2, .3, .5), out = go(k, .3, .82); P.mouth = Math.max(P.mouth, 1.5 * wide); P.fat = Math.max(P.fat, .05 * up); P.lean = lerp(P.lean, -3, wide); P.eye = k < .45 ? 'shut' : 'calm'; P.face = Math.max(P.face, bump(k, 0, .16, .84, 1));
  const [x, y] = tip(P), [tx, ty] = a.at; return { x: lerp(x + 13, tx, out), y: Math.min(ty, lerp(y + 5, ty, go(k, .55, .9))), size: k < .2 ? 0 : 1, beak: true };
};
/* ---- things only he has ---- */
Object.assign(ITEMS, {
  shrimp: (d, x, y) => { part(d, l => curve(l, [[x - 3, y - 1], [x - 5, y - 8], [x + 4, y - 9], [x + 4, y - 3]], 3.2, 4.6), ['#d9603f', '#ff8f6b', '#ffc2a0'], { tidy: false }); line(d, x + 4, y - 7, x + 1, y - 11, '#d9603f'); put(d, x + 4, y - 4, INK); for (const [i, j] of [[-3, -5], [-1, -7], [1, -7]]) put(d, x + i, y + j, '#d9603f'); },
  krill: (d, x, y) => { for (const [i, j] of [[-3, -8], [0, -9], [3, -8], [-1, -7], [2, -7]]) { rect(d, x + i - 1, y + j, 3, 1, '#ff8f6b'); put(d, x + i - 1, y + j - 1, '#d9603f'); } part(d, l => poly(l, [[x - 6, y - 6], [x + 7, y - 6], [x + 4, y + .9], [x - 3, y + .9]]), BLUE, { tidy: false }); rect(d, x - 4, y - 4, 9, 1, WHITE); },
  kelp: (d, x, y) => { for (const s of [-3, 0, 3]) part(d, l => curve(l, [[x + s * .5, y], [x + s - 3, y - 4], [x + s + 3, y - 7], [x + s * 1.2, y - 11 + Math.abs(s)]], 3, 1.6), GREEN, { tidy: false }); },
  sushi: (d, x, y) => { part(d, l => rect(l, x - 5, y - 4, 11, 5), ['#d9cfae', PAPER, WHITE], { tidy: false }); part(d, l => blob(l, [[x - 7, y - 4], [x - 4, y - 8], [x + 4, y - 8], [x + 7, y - 4], [x, y - 3.4]]), ['#d9603f', '#ff8f6b', '#ffc2a0'], { tidy: false }); rect(d, x - 1, y - 7, 3, 8, '#23352c'); },
  cone: (d, x, y) => { part(d, l => poly(l, [[x - 3, y - 6], [x + 4, y - 6], [x + 1, y + .9], [x, y + .9]]), ['#b9783a', '#e6b06a', '#f8d9a2'], { tidy: false }); part(d, l => ell(l, x + .5, y - 9, 4, 3.6), ['#6cb8e8', '#a9e0ff', WHITE]); put(d, x - 1, y - 10, '#ff6b8a'); put(d, x + 2, y - 8, GOLD[1]); },
  shell: (d, x, y) => { part(d, l => blob(l, [[x - 6, y - 4], [x - 4, y - 9], [x, y - 10.6], [x + 4, y - 9], [x + 6, y - 4], [x + 2, y + .9], [x - 2, y + .9]]), ['#d9798f', '#ffb9c6', '#ffe6ea']); for (const i of [-3, 0, 3]) line(d, x + i * .3, y - 1, x + i, y - 8, '#d9798f'); },
  bottle: (d, x, y) => { part(d, l => { rect(l, x - 5, y - 4, 9, 5); rect(l, x + 4, y - 3, 3, 3); }, ['#4f9f8a', '#9fe0cb', '#e2fff4'], { tidy: false }); rect(d, x + 7, y - 3, 2, 3, WOOD[1]); rect(d, x - 3, y - 3, 6, 3, PAPER); rect(d, x - 2, y - 2, 4, 1, '#8f8bb8'); },
  boat: (d, x, y) => { line(d, x, y - 4, x, y - 14, WOOD[0]); part(d, l => poly(l, [[x + 1, y - 13], [x + 6, y - 6], [x + 1, y - 6]]), REDS, { tidy: false }); part(d, l => poly(l, [[x - 1, y - 11], [x - 1, y - 6], [x - 5, y - 6]]), FUR, { tidy: false }); part(d, l => poly(l, [[x - 7, y - 4], [x + 8, y - 4], [x + 5, y + .9], [x - 4, y + .9]]), WOOD, { tidy: false }); },
  duck: (d, x, y) => { part(d, l => { blob(l, [[x - 4, y - 5], [x, y - 5], [x + 4, y - 5], [x + 6, y - 7], [x + 5, y], [x, y + .9], [x - 4, y]]); ell(l, x - 2, y - 7, 2.8, 2.8); }, GOLD); rect(d, x - 7, y - 7, 3, 1, '#f0703a'); put(d, x - 3, y - 8, INK); },
  starfish: (d, x, y) => { part(d, l => poly(l, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 2.6 : 6.4; return [x + .5 + Math.cos(a) * r, y - 4.4 + Math.sin(a) * r]; })), ['#d9702b', '#ff9d4d', '#ffd09a']); put(d, x - 1, y - 5, INK); put(d, x + 2, y - 5, INK); },
  clam: (d, x, y, k = .2) => { part(d, l => blob(l, [[x - 7, y - 4], [x, y - 3], [x + 7, y - 4], [x + 4, y + .9], [x - 4, y + .9]]), ['#8b62e0', '#b496f5', '#dccfff'], { tidy: false }); ell(d, x, y - 4.6, 1.6, 1.6, WHITE); part(d, l => blob(l, [[x - 7, y - 5 - k * 6], [x - 4, y - 9 - k * 9], [x, y - 10 - k * 9], [x + 4, y - 9 - k * 9], [x + 7, y - 5 - k * 6], [x, y - 6 - k * 7]]), ['#8b62e0', '#b496f5', '#dccfff'], { tidy: false }); },
  umbrella: (d, x, y) => { line(d, x, y - 10, x, y, WOOD[1]); part(d, l => blob(l, [[x - 9, y - 9], [x - 5, y - 14], [x, y - 16], [x + 5, y - 14], [x + 9, y - 9], [x, y - 10]]), REDS); },
  anchor: (d, x, y) => part(d, l => { ell(l, x, y - 11, 2, 2); rect(l, x, y - 10, 2, 10); rect(l, x - 3, y - 8, 7, 2); curve(l, [[x - 6, y - 4], [x - 4, y + 1], [x + 5, y + 1], [x + 7, y - 4]], 2, 2); }, GREY, { tidy: false }),
  pen: (d, x, y) => { part(d, l => line(l, x - 5, y, x + 3, y - 8, 1, 3), BLUE, { tidy: false }); rect(d, x - 6, y, 2, 2, INK); },
  book: (d, x, y) => { part(d, l => rect(l, x - 5, y - 6, 11, 7), ['#5a3fa8', '#8b62e0', '#b496f5'], { tidy: false }); rect(d, x - 4, y, 10, 1, PAPER); rect(d, x - 2, y - 4, 5, 1, GOLD[1]); },
  bowl: (d, x, y) => { part(d, l => poly(l, [[x - 8, y - 6], [x + 8, y - 6], [x + 5, y + .9], [x - 5, y + .9]]), REDS, { tidy: false }); rect(d, x - 3, y - 3, 6, 1, WHITE); },
  gone: () => {},
});
const SEA = ['#3568b8', '#5b9bec', '#a9d1ff'], FOAM = '#dff5ff';
const splash = (d, k, x, w = 14, n = 10, y = FLOOR) => { if (k < 0 || k > 18) return; for (let i = 0; i < n; i++) { const s = (i / (n - 1) - .5) * 2, late = 3 * hash(i + 11), t = (k - late) / (9 + 7 * hash(i + 5)); if (t <= 0 || t >= 1) continue; const px = x + s * (w * .5 + w * (.4 + .6 * hash(i + 23)) * t), py = y - (5 + 17 * hash(i + 3) * (1 - .4 * Math.abs(s))) * arc(t); drop(d, px, py, i % 3 ? '#8fd6ff' : WHITE); } };
const pool = (d, x, w, k = 1, y = 56) => { if (k <= .05) return; ell(d, x, y, w * k, 1.9, SEA[0]); ell(d, x, y - .4, w * k * .85, 1.1, '#7cc7ff'); };
const ring = (d, x, y, r, c = '#a9e0ff') => { const n = Math.max(8, r * 7 | 0); for (let i = 0; i < n; i++) raw(d, x + Math.cos(i * TAU / n) * r, y + Math.sin(i * TAU / n) * r, c); };
const airy = (d, x, y, r) => { if (r < .7) return raw(d, x, y, FOAM); ring(d, x, y, r, '#a9e0ff'); if (r > 1.8) { raw(d, x - r * .4, y - r * .5, WHITE); raw(d, x - r * .5, y - r * .2, WHITE); } };
const notes = (d, f, x, y, n = 3, dir = -1) => { for (let i = 0; i < n; i++) { const k = (f + i * 48 / n) % 48; if (k < 40) art(d, x + dir * k * .45 + Math.sin(k / 5) * 2, y - k * .5, i % 2 ? ['.##', '.#.', '.#.', '##.', '##.'] : ['.####', '.#..#', '.#..#', '##.##', '##.##'], { '#': ['#ffd166', '#a9e0ff', '#ff9db0'][i % 3] }); } };
const lines = (d, P, f) => { const [x, y] = tip(P), n = f % 6 < 3 ? 0 : 1; for (const [i, j, r] of [[-4, -8, ['.#', '#.']], [-8, -4, ['##.', '..#']], [-10, 1, ['##']], [-7, 6, ['..#', '##.']]]) art(d, x + i - n, y + j, r, { '#': '#cfc8ff' }); };
const shout = (d, x, y, t, k, c = '#a9e0ff') => grow(d, k, x + 9, y + 5, l => part(l, m => word(m, x, y, t, 1), [c, c, c], { tidy: false }));
LETTERS.T = ['###', '.#.', '.#.', '.#.', '.#.']; LETTERS.U = ['#.#', '#.#', '#.#', '#.#', '###']; LETTERS.S = ['###', '#..', '###', '..#', '###']; LETTERS.P = ['###', '#.#', '###', '#..', '#..'];
/* a baby, facing left; (x, y) is under its middle. Every one is another kind of whale */
const BABIES = [[['#3546c4', '#4f6bff', '#8ea4ff'], '#f7f9ff', INK], [['#1d2030', '#33384c', '#5a6180'], WHITE, WHITE], [['#6b7aa6', '#9fb0d9', '#d6e0f7'], '#eef3ff', INK], [['#b3bfd6', '#eaf0fa', '#ffffff'], WHITE, INK], [['#c95574', '#f58ba0', '#ffc0c9'], '#fff4ef', INK]];
const baby = (d, x, y, f = 0, o = {}) => {
  const [c, belly, ey] = BABIES[(o.kind || 0) % 5], s = f % 8 < 4 ? 1 : 0, u = o.up || 0, h = o.walk ? s : 0, t = (o.walk ? s : f % 24 < 12 ? 0 : 1) + (o.open ? 1 : 0); x = Math.round(x); y = Math.round(y) - u;
  still(() => {
    if (o.jet) { const k = clamp(o.jet), n = Math.round(6 * k); for (let j = 0; j < n; j++) raw(d, x + 1, y - 9 - h - j, j % 2 ? '#8fd6ff' : WHITE); if (n > 2) for (const [i, j] of [[-2, 1], [-1, 0], [1, 0], [2, 1], [3, 3], [-3, 3]]) raw(d, x + 1 + i, y - 9 - h - n + j, '#8fd6ff'); }
    const p = part(d, l => { blob(l, [[x - 6, y - 3], [x - 5, y - 7 - h], [x, y - 8.6 - h], [x + 4, y - 6], [x + 6, y - 2.6], [x + 3, y + .9], [x - 3, y + .9]]); rect(l, x + 5, y - 5 - t, 3, 4 + t); rect(l, x + 4, y - 7 - t, 2, 2); rect(l, x + 8, y - 8 - t, 2, 3); rect(l, x + 6, y - 6 - t, 3, 2); }, c, { tidy: false });
    for (let v = y - 2; v <= y; v++) for (let q = x - 6; q < x + 2; q++) if (p[(v + OY) * W + q + OX]) raw(d, q, v, belly);
    if (o.kind % 5 === 2) { line(d, x - 7, y - 4 - h, x - 12, y - 7 - h, INK); line(d, x - 7, y - 5 - h, x - 12, y - 8 - h, PAPER); } if (o.kind % 5 === 1) rect(d, x - 1, y - 6 - h, 2, 1, WHITE);
    if (o.open) rect(d, x - 5, y - 2, 2, 2, '#7b2340'); if (o.shut) rect(d, x - 4, y - 4 - h, 2, 1, ey); else rect(d, x - 4, y - 5 - h, 1, 2, ey);
    if (o.gear) o.gear(d, x - 2, y - 8 - h);
  });
};

/* ---- the animations ----
   pose(f)       numbers from REST to change, plus an eye
   bg, fx        what is drawn behind and in front of him; held goes in his mouth
   item, at      something he brings up from his stomach first, and where it stands
   once          plays through and stops; the others are loops
   speed         how far he moves over the floor per frame, for walking */
const A = {}, add = (id, group, name, def) => { A[id] = { group, name, len: LOOP, ...def }; }, EGG = 'Easter eggs';
const pose = (a, k) => Object.fromEntries(Object.entries(a).map(([n, v]) => [n, (REST[n] || 0) + (v - (REST[n] || 0)) * k]));
const breathe = f => ({ sq: wave(f, 1) > .3 ? .036 : 0, tail: 5 * wave(f, 1, .1) });
const onHat = o => (hatOf(o) ? { party: 9, crown: 5, octopus: 8, tophat: 7, rocket: 21, tulip: 22, bunny: 21, sunhat: 17, umbrella: 20, witch: 23, chick: 13, island: 24, toadstool: 19, postie: 8 }[hatOf(o)] ?? 6 : wears(o).includes('ginger') ? 5 : 0);   // what he balances sits on top of a hat
const NEAR = { n1x: 2, n1y: -15 }, WIDEUP = { n1x: 2, n1y: -15, n2x: -7, n2y: -13 };
/* on his fins: v is how far he gets per frame, n how long one stroke takes */
const crawl = (f, v, n, lift) => { const fn = k => { k = ((k % n) + n) % n; const h = n / 2; return k < h ? [v * (k - h / 2), 0] : [v * (h / 2 - (k - h)), -lift * arc((k - h) / h)]; }, [a, b] = fn(f), [c, e] = fn(f + n / 2); return { n1x: a - 3, n1y: b, n2x: c - 1, n2y: e }; };
/* turned round, he still lies on the floor */
const settle = r => { let m = -99; for (const [x, y] of SHAPE) m = Math.max(m, 43 + (x - 38) * Math.sin(r) + (y - 43) * Math.cos(r)); return LOW - m; };
const jetTop = P => { const [x, y] = hole(P); return [x, y - 22 * P.sp - 3]; };
const slapping = (f, ...at) => { let t = 0; for (const s of at) t += -26 * bump(f, s - 7, s - 2, s - 1, s) + 58 * bump(f, s - 1, s + 1, s + 4, s + 10); return t; };
const slapped = (d, f, ...at) => { for (const s of at) { dust(d, f - s, 72, 5); const k = f - s; if (k >= 0 && k < 5) for (const [i, j] of [[-9, -5], [0, -9], [9, -6]]) raw(d, 70 + i * (1 + k * .15), 46 + j * (1 + k * .15), WHITE); } };

// waiting
add('idle', 'Waiting', 'Lies there', { pose: f => ({ track: 1, ...breathe(f) }) });
add('sway', 'Waiting', 'Wags his tail', { len: 96, pose: f => { const k = bump(f, 10, 18, 70, 82); return { ...breathe(f), tail: 16 * Math.sin(TAU * f / 24) * k, face: REST.face - .85 * bump(f, 24, 32, 58, 66), eye: f > 25 && f < 29 || f > 59 && f < 63 ? 'shut' : 'calm' }; } });
add('stare', 'Waiting', 'Looks at you', { len: 96, pose: f => { const k = bump(f, 6, 16, 80, 92); return { ...breathe(f), face: REST.face * (1 - k), eye: f > 28 && f < 31 || f > 60 && f < 63 ? 'shut' : k > .5 ? 'open' : 'calm', lean: 4 * bump(f, 40, 48, 70, 78) }; } });
add('quiet', 'Waiting', 'Holds his breath', { len: 96, pose: f => { const k = bump(f, 4, 16, 74, 82), o = bump(f, 78, 81, 86, 90); return { fat: .07 * k, sq: .05 * o, mouth: .22 * o, eye: k > .3 ? 'shut' : 'calm', tail: 3 * wave(f / 2, 1) }; }, fx: (d, f, P) => { const [x, y] = tip(P), k = f - 80; if (k > 0 && k < 15) airy(d, x - 3 - k * .3, y - k * 1.1, 1.2 + k * .06); } });
add('spout', 'Small moments', 'Blows a fountain', { len: 64, once: 1, pose: f => { const a = bump(f, 2, 12, 14, 17), k = bump(f, 15, 21, 46, 56); return { fat: .06 * a, sq: .08 * a - .05 * k, sp: k * (1 + .06 * wave(f, 5)), tail: -14 * k, mouth: 0, smile: k > .5, eye: a > .4 ? 'shut' : k > .3 ? 'happy' : 'calm' }; } });
/* the coin round (x, y), w how much of its face you see while it turns */
const coin = (d, x, y, w = 1) => { const n = Math.max(1, Math.round(4 * Math.abs(w))); for (let j = 0; j < 9; j++) for (let i = -n; i <= n; i++) { const k = COIN[j][n === 4 ? i + 4 : Math.abs(i) === n ? (i < 0 ? COIN[j].search(/k/) : COIN[j].lastIndexOf('k')) : Math.round(i / n * 4) + 4]; if (COINS[k]) raw(d, Math.round(x) + i, Math.round(y) - 4 + j, COINS[k]); } };
add('coin', 'Small moments', 'Finds a coin in his fountain', { len: 52, once: 1, keep: 1, pose: f => {
  const a = bump(f, 1, 8, 10, 13), k = bump(f, 11, 15, 22, 28); return { fat: .07 * a, sq: .09 * a - .05 * k + .04 * bump(f, 33, 35, 35, 38), sp: k, tail: -12 * k, eye: a > .4 ? 'shut' : f > 12 && f < 36 ? 'wide' : f > 38 && f < 50 ? 'happy' : 'calm', ly: f > 12 && f < 24 ? -1 : f > 28 && f < 38 ? 1 : 0, lx: f > 26 && f < 38 ? -1 : 0, smile: f > 38 };
}, fx: (d, f, P) => {
  if (f < 12) return; const [hx, hy] = hole(P), up = go(f, 11, 17), t = ramp(f, 20, 34), b = arc(ramp(f, 34, 39)) * 4 + arc(ramp(f, 39, 42)) * 1.5, x = t ? lerp(hx, 4, t) : hx, y = t ? lerp(2, 51, t * t) - 9 * arc(t) : lerp(hy, 2, up) + (up >= 1 ? wave(f, 6) : 0);
  coin(d, x, y - b, f < 39 ? Math.cos((f - 39) * .7) : 1); if (f > 40) twinkle(d, f - 40, [[-4, 42, 0], [12, 45, 3]]); else if (f > 34) dust(d, f - 34, 4, 5);
} });
add('yawn', 'Small moments', 'Yawns', { len: 56, once: 1, pose: f => { const k = bump(f, 4, 16, 32, 44); return { mouth: 1.25 * k, lean: 9 * k, sq: -.05 * k, tail: -12 * k, n1x: 2 * k, eye: k > .25 ? 'shut' : 'calm' }; } });
add('banana', 'Small moments', 'Does the banana', { len: 72, once: 1, pose: f => { const k = bump(f, 4, 14, 52, 64), s = k > .95 ? wave(f, 3) : 0; return { ...pose(WIDEUP, k), lean: 20 * k + 1.5 * s, tail: -34 * k - 4 * s, eye: k > .5 ? 'happy' : 'calm', smile: k > .5 }; } });
add('bubbles', 'Small moments', 'Blows bubbles', { len: 80, once: 1, pose: f => { const n = [6, 22, 38].map(s => bump(f, s, s + 4, s + 6, s + 10)).reduce((a, b) => Math.max(a, b)); return { mouth: .28 * n, fat: .05 * n, lean: 5 * bump(f, 4, 10, 60, 70), ly: f > 48 && f < 70 ? -1 : 0, eye: f > 46 && f < 70 ? 'open' : 'calm' }; }, fx: (d, f) => { [[6, 3], [22, 4.4], [38, 2.6]].forEach(([s, r], i) => { const k = f - s - 3, e = 28 + i * 3; if (k < 0) return; const x = 13 - k * .35 + 2 * Math.sin(k / 6 + i), y = 44 - k * 1.25; if (k < e) airy(d, x, y, r * clamp(k / 7, .2)); else if (k < e + 4) for (let j = 0; j < 6; j++) raw(d, x + Math.cos(j) * (r + k - e), y + Math.sin(j) * (r + k - e), FOAM); }); } });
add('song', 'Small moments', 'Sings', { len: 96, pose: f => { const m = bump(f, 4, 14, 30, 38) + bump(f, 48, 56, 80, 90); return { ...breathe(f), lean: 7 * m, mouth: (.55 + .12 * wave(f, 4)) * m, eye: m > .3 ? 'shut' : 'calm', n1y: -4 * m, tail: -10 * m }; }, fx: (d, f, P) => { if (P.mouth > .3) { const [x, y] = tip(P); for (let i = 0; i < 3; i++) { const r = ((f + i * 8) % 24) * .7; if (r > 3) for (let a = -5; a <= 5; a++) raw(d, x + 2 - r * Math.cos(a * .11), y - 1 + r * Math.sin(a * .11), r > 12 ? '#6d8fd0' : '#a9e0ff'); } } notes(d, f, 10, 30, 2); } });
add('itch', 'Small moments', 'Has an itchy back', { len: 80, once: 1, pose: f => { const k = go(f, 6, 18) - go(f, 60, 74), r = Math.PI * k, w = k > .98 ? wave(f, 6) : 0; return { rot: r + .16 * w, dy: k > 0 && k < 1 ? settle(r) - 5 * arc(k) : k ? settle(r) + 0 : 0, dx: 2 * w, tail: 62 * k + 10 * w, n1y: -5 * k + 2 * w, n2y: -5 * k - 2 * w, eye: k > .7 ? 'happy' : k > .02 ? 'wide' : 'calm' }; }, fx: (d, f) => { dust(d, f - 18, 38, 16); dust(d, f - 74, 38, 16); } });
const crab = (d, x, y, f, up) => { const s = f % 6 < 3 ? 1 : 0; for (const i of [-4, -2, 3, 5]) line(d, x + i, y - 1, x + i + (i < 0 ? -1 : 1) * (1 + s), y, REDS[0]); part(d, l => { ell(l, x + .5, y - 3, 4.6, 2.6); rect(l, x - 7, y - 6 - (up ? 2 : 0), 3, 3); rect(l, x + 6, y - 6 - (up ? 2 : 0), 3, 3); }, REDS, { tidy: false }); put(d, x - 1, y - 6, INK); put(d, x + 2, y - 6, INK); };
add('crab', 'Small moments', 'Lets a crab go first', { len: 128, once: 1, pose: f => { const n = f > 58 && f < 70; return { ...breathe(f), face: keys(f, [4, .42], [14, .8], [50, .2], [80, -.5], [104, -.8], [122, .42]), eye: n ? 'wide' : 'open', ly: 1, tail: 8 * wave(f, 1), lean: 10 * bump(f, 40, 50, 84, 96), n1y: -13 * bump(f, 44, 52, 72, 80) }; }, fx: (d, f) => { const x = keys(f, [0, -26], [44, 14], [58, 32], [70, 32], [122, 92]); crab(d, x, 55, f > 58 && f < 70 ? 0 : f, f > 60 && f < 69); } });
add('sneeze', 'Small moments', 'Sneezes out of the top', { len: 56, once: 1, pose: f => { const k = bump(f, 4, 18, 20, 22), s = bump(f, 20, 22, 26, 34); return { fat: .08 * k, lean: 8 * k - 8 * s, sp: 1.35 * bump(f, 20, 22, 24, 30), jet: 2.6, mouth: .3 * k + .5 * s, sq: .16 * s, tail: 30 * s - 10 * k, eye: f > 6 && f < 30 ? 'shut' : f < 44 && f > 29 ? 'wide' : 'calm' }; }, fx: (d, f) => { splash(d, f - 24, 40, 20, 12, 30); splash(d, f - 32, 38, 26, 12); } });
add('shower', 'Small moments', 'Takes a shower', { len: 96, bg: (d, f) => pool(d, 38, 27), pose: f => { const s = wave(f, 4); return { sp: .62 + .05 * wave(f, 6), n1x: -3 + 4 * s, n1y: -9 - 3 * s, n2y: -3 + 2 * s, tail: 10 * wave(f, 2), lean: 3, sq: .02 * s, eye: 'happy', smile: 1 }; }, fx: (d, f) => { for (let i = 0; i < 9; i++) { const k = (f + i * 7) % 16; raw(d, 22 + (i * 23 % 38), 18 + k * 2.2, i % 2 ? '#8fd6ff' : WHITE); } for (const [x, y, r, o] of [[30, 32, 2.4, 0], [50, 38, 2, 12], [26, 38, 1.6, 30], [44, 31, 2.8, 20]]) { const k = (f + o) % 48; airy(d, x + Math.sin(k / 6), y - k * .1, r * arc(k / 48) + .5); } } });

// loading a model
add('load', 'Loading a model', 'Builds up pressure', { pose: f => { const n = f % 48, k = ramp(n, 0, 30), s = bump(n, 32, 34, 40, 46), w = n < 32 ? k * Math.sin(n * 2.4) : 0; return { fat: .15 * k * (1 - ramp(n, 32, 36)), sp: 1.1 * s, jet: 2.4, dx: w * .9, sq: .07 * s, tail: -10 * k + 10 * s, mouth: 0, eye: n < 32 ? (k > .4 ? 'mad' : 'calm') : 'happy' }; }, fx: (d, f) => { const n = f % 48; for (let i = 0; i < 3; i++) if (n > 10 + i * 6 && n < 32) raw(d, 40 + (i - 1) * 2, 24 - (n * 1.3 + i * 5) % 7, '#dcd8f0'); splash(d, n - 36, 38, 24, 8); splash(d, n + 12, 38, 24, 8); } });
const sheetOf = (d, x, y, a) => inFrame(x, y, a, 0, 0, () => { part(d, l => poly(l, [[-3.4, -4], [3.6, -4], [3.6, 4], [-3.4, 4]]), ['#d9cfae', PAPER, WHITE], { tidy: false }); for (const j of [-2, 0, 2]) line(d, -1, j, 2, j, '#8f8bb8'); });
add('gulp', 'Loading a model', 'Swallows old papers', { len: 48, pose: f => { const g = f % 24, k = bump(g, 0, 5, 11, 14), s = bump(g, 14, 17, 19, 23); return { mouth: 1.15 * k, lean: 4 * k, fat: .05 * s + .02, sq: .04 * s, tail: -8 * k, eye: s > .4 ? 'happy' : 'calm' }; }, held: (d, f) => { const g = f % 24; if (g < 13) { const t = g / 12; sheetOf(d, lerp(-9, 26, t * t), lerp(37, 47, t) - 6 * arc(t), t * 3 + (f > 24 ? 1 : 0)); } }, bg: (d, f) => { for (let i = 0; i < 3; i++) { rect(d, -14, 51 - i * 3, 11, 5, INK); rect(d, -13, 52 - i * 3, 9, 3, PAPER); rect(d, -13, 54 - i * 3, 9, 1, '#d9cfae'); rect(d, -12, 53 - i * 3, 5, 1, '#8f8bb8'); } } });

// thinking
const dots = (d, f, P, k = 1) => bubble(d, 0, 6, 17, 9, (x, y) => { for (let i = 0; i < 3; i++) rect(d, x + 3 + i * 4, y + 4 - (((f - i * 4 + 48) % 24) < 6 ? 2 : 0), 2, 2, '#5b55a0'); }, k);
add('think', 'Thinking', 'Has a deep thought', { pose: f => ({ ...breathe(f), lean: 5, ly: -1, lx: -1, eye: f % 48 > 28 && f % 48 < 31 ? 'shut' : 'open' }), fx: (d, f, P) => dots(d, f, P) });
add('ponder', 'Thinking', 'Blows a question mark', { len: 72, pose: f => { const k = bump(f, 4, 12, 56, 66); return { sp: .16 * k, ly: -1 * k, face: REST.face * (1 - .5 * k), lean: 2 * k, eye: k > .5 ? 'open' : 'calm', tail: 6 * wave(f / 1.5, 1) }; }, fx: (d, f) => { const k = bump(f, 8, 20, 52, 64), y = 20 - 14 * k - Math.round(wave(f, 2)); grow(d, k, 41, 23, l => part(l, m => art(m, 37, y - 5, ['.#####.', '##...##', '.....##', '...###.', '...##..', '.......', '...##..', '...##..'], { '#': 1 }), ['#4aa8f0', '#8fd6ff', WHITE], { tidy: false, ink: '#2a63b8' })); } });
add('pace', 'Thinking', 'Crawls up and down', { len: 48, speed: .9, pose: f => ({ ...crawl(f, .9, 16, 5), lean: 1.5 * wave(f, 3), tail: 6 * wave(f, 3), ly: 1, eye: 'half' }) });
add('sink', 'Thinking', 'Gets to the bottom of it', { len: 96, pose: f => { const k = bump(f, 6, 22, 70, 86); return { sq: .3 * k, tail: 46 * k, eye: k > .6 ? (f > 50 && f < 58 ? 'open' : 'shut') : 'calm', n2x: -3 * k }; }, fx: (d, f, P) => { for (let i = 0; i < 4; i++) { const k = f - 20 - i * 11; if (k > 0 && k < 26) airy(d, 13 - k * .15 + 1.5 * Math.sin(k / 4), 44 - k * 1.3, .8 + (i % 2) + k * .03); } } });

// writing the answer
const tap = (f, n) => { const g = ((f % n) + n) % n; return g < 2 ? 1 : g < 3 ? .5 : 0; };
add('work', 'Writing the answer', 'Types with both fins', { bg: (d, f) => laptop(d, -8, 55, 1, f, 1), pose: f => { const a = tap(f, 8), b = tap(f + 4, 8); return { dx: 0, lean: 2, n2x: -9 - (Math.floor(f / 8) % 3), n2y: -4 + 3 * a, n1x: -12, n1y: -5 + 3 * b, ly: 1, lx: -1, tail: 5 * wave(f, 2), eye: 'calm' }; } });
add('rush', 'Writing the answer', 'Types up a storm', { bg: (d, f) => laptop(d, -8, 55, 1, f, 1), pose: f => { const a = tap(f, 4), b = tap(f + 2, 4); return { lean: 2 + 2 * a, n2x: -9 - (Math.floor(f / 4) % 3), n2y: -5 + 4 * a, n1x: -12, n1y: -6 + 4 * b, sp: .3 + .1 * wave(f, 6), tail: 14 * wave(f, 4), eye: 'mad' }; }, fx: (d, f) => { for (let i = 0; i < 4; i++) { const k = (f + i * 3) % 12; if (k < 8) raw(d, -4 + (i * 37 % 11) - k * .6, 48 - k * 2, ['#8fd6ff', '#ffd166', '#b496f5', WHITE][i]); } } });
const paper = (d, f) => { part(d, l => poly(l, [[-10, 55.9], [11, 55.9], [14, 51], [-7, 51]]), ['#d9cfae', PAPER, WHITE], { tidy: false }); const n = f / 48 * 3; for (let i = 0; i < 3; i++) { const k = clamp(n - i); if (k > 0) line(d, 9 - i, 52 + i, 9 - i - 13 * k, 52 + i, '#8f8bb8'); } };
const scribing = f => { const n = f / 16 % 1, i = Math.floor(f / 16); return [8 - 13 * (n < .85 ? n / .85 : 1 - (n - .85) / .15), 51 + i + Math.round(Math.sin(f * 1.8) * .6)]; };
add('scribe', 'Writing the answer', 'Writes it down in ink', { bg: paper, pose: f => { const [x] = scribing(f); return { dx: (x - 8) * .22, lean: 0, n2x: x - 10, n2y: -6, ly: 1, lx: -1, eye: 'calm', tail: 4 * wave(f, 1) }; }, fx: (d, f) => { const [x, y] = scribing(f); ITEMS.pen(d, x + 5, y - 1); } });

// using tools
add('read', 'Using tools', 'Looks it up', { bg: (d, f, P) => book(d, 1, 56, clamp(Math.min(P._.age, P._.left) / 7), f), pose: f => ({ dx: 3, lean: 1, lx: wave(f, 2) > 0 ? -1 : 0, ly: 1, eye: 'open', n2x: -3, n2y: -2 - (f % 24 < 5 ? 3 : 0), tail: 4 * wave(f, 1) }) });
add('sonar', 'Using tools', 'Listens for an echo', { pose: f => { const k = bump(f, 0, 3, 7, 10); return { mouth: .3 * k, lean: 3 * k, eye: f < 12 ? 'shut' : f > 32 && f < 44 ? 'open' : 'calm', lx: -1, tail: 6 * wave(f, 1) }; }, fx: (d, f, P) => { const [x, y] = tip(P), r = f * .95; for (const q of [r, r - 5]) if (q > 3 && q < 25) for (let a = -6; a <= 6; a++) raw(d, x + 2 - q * Math.cos(a * .1), y - 2 + q * Math.sin(a * .1), q > 18 ? '#6d8fd0' : '#a9e0ff'); const e = 25 - (f - 27) * 1.5; if (e > 4 && f > 27) for (let a = -3; a <= 3; a++) raw(d, x + 2 - e + Math.abs(a) * .4, y - 2 + a, '#ffd166'); if (f > 25 && f < 32) star(d, -11, 43, f > 27 && f < 30 ? 2 : 1); } });
const EATEN = ['sock', 'key', 'boat', 'shoe'];
add('dig', 'Using tools', 'It must be in here somewhere', { len: 96, pose: f => { const g = f % 48, k = bump(g, 2, 9, 32, 38), s = g > 8 && g < 18 ? Math.sin(g * 1.8) : 0; return { mouth: 1.45 * k, lean: -2 * k, sq: .03 * s, fat: .04 * s, tail: 14 * s, eye: g < 20 ? (k > .3 ? 'shut' : 'calm') : g < 42 ? 'open' : 'calm', lx: -1, ly: 1 }; }, held: (d, f, P) => { const g = f % 48; if (g < 16) return; const i = ITEMS[EATEN[f < 48 ? 0 : 1]], t = go(g, 16, 27), k = 1 - ramp(g, 42, 47); grow(d, k, lerp(30, 5, t), 55, l => i(l, lerp(32, 5, t), 55 - 3 * (1 - ramp(g, 24, 29)))); } });

// needs you
add('wave', 'Needs you', 'Waves', { pose: f => ({ face: .1, lean: 6, n1x: 6 + 3 * Math.sin(TAU * f / 12), n1y: -17, n2y: 0, tail: 6 * wave(f, 2), smile: 1, eye: f % 48 < 30 ? 'happy' : 'open' }) });
add('horn', 'Needs you', 'Sounds the foghorn', { len: 64, pose: f => { const k = bump(f, 8, 13, 30, 36), a = bump(f, 0, 7, 8, 11); return { fat: .07 * a, lean: 8 * k + 3 * a, mouth: 1.05 * k + .06 * (k > .9 ? wave(f, 8) : 0), sq: -.04 * k, tail: -20 * k, ...pose(WIDEUP, k * .5), eye: k > .3 || a > .4 ? 'shut' : f > 40 ? 'open' : 'calm' }; }, fx: (d, f, P) => { if (P.mouth > .7) lines(d, P, f); shout(d, -13, 14, 'TOOT!', Math.min(ramp(f, 11, 15), 1 - ramp(f, 46, 54))); } });
add('slap', 'Needs you', 'Slaps his tail', { len: 56, pose: f => ({ face: .45, tail: slapping(f, 8, 19, 30), sq: .04 * (bump(f, 8, 9, 10, 13) + bump(f, 19, 20, 21, 24) + bump(f, 30, 31, 32, 35)), eye: f > 34 ? 'open' : 'mad' }), fx: (d, f) => slapped(d, f, 8, 19, 30) });
add('ask', 'Needs you', 'Has a question', { pose: f => ({ ...breathe(f), lean: 5 + 3 * flip(f, 24, 8), eye: 'open' }), fx: (d, f) => bubble(d, 2, 3, 11, 11, (x, y) => word(d, x + 4, y + 3, '?', '#5b55a0'), 1) });
add('knock', 'Needs you', 'Bumps into the glass', { len: 56, pose: f => { const k = [6, 14, 22].map(s => bump(f, s - 3, s, s + 1, s + 4)).reduce((a, b) => Math.max(a, b)); return { face: 0, fat: .09 * k, sq: .05 * k, mouth: 0, eye: k > .5 ? 'shut' : 'open', lx: f > 30 ? flip(f, 10) : 0, n1y: -12 * bump(f, 28, 33, 44, 50), n2y: -10 * bump(f, 28, 33, 44, 50), n2x: -4 * bump(f, 28, 33, 44, 50) }; }, fx: (d, f) => { for (const s of [6, 14, 22]) { const k = f - s; if (k >= 0 && k < 5) for (const [i, j] of [[-22, -14], [22, -14], [-25, 0], [25, 0], [0, -20]]) for (let q = 0; q < 2; q++) raw(d, 36 + i * (1 + k * .06) + q * Math.sign(i), 42 + j * (1 + k * .06) + q * Math.sign(j), WHITE); } } });

// done
add('party', 'Done', 'Leaps for joy', { len: 64, once: 1, pose: f => { const j = ramp(f, 8, 30), u = f > 8 && f < 30, h = u ? arc(j) : 0, c = bump(f, 2, 6, 7, 9) + bump(f, 30, 32, 34, 42); return { dy: -22 * h, rot: u ? lerp(.55, -.5, j) * Math.min(1, h * 3) : 0, sq: .17 * c, tail: u ? 34 * Math.cos(j * Math.PI) : 22 * bump(f, 30, 32, 34, 42), ...pose(WIDEUP, h), mouth: .5 * h, eye: u ? 'happy' : f > 34 && f < 56 ? 'happy' : 'calm', smile: 1 }; }, bg: (d, f) => pool(d, 38, 24, bump(f, 28, 32, 44, 56)), fx: (d, f) => { splash(d, f - 9, 38, 14, 8); splash(d, f - 30, 38, 26, 16); confetti(d, f, 10, 10, 14); confetti(d, f, 64, 6, 24); } });
add('dance', 'Done', 'Wobble dance', { len: 48, pose: f => { const s = wave(f, 4), u = wave(f, 2); return { lean: 5 + 5 * u, sq: .045 * s, tail: -10 - 16 * u, n1x: 4 * u, n1y: -7 - 6 * s, n2x: -4, n2y: -7 + 6 * s, face: .4 + .35 * wave(f, 1), eye: 'happy', smile: 1 }; }, fx: (d, f) => notes(d, f, 8, 30, 3) });
add('proud', 'Done', 'A fountain of confetti', { len: 64, pose: f => { const k = bump(f, 6, 12, 44, 54); return { lean: 7 * k, sp: 1.05 * k, tail: -18 * k, n1x: 4 * k, n1y: -12 * k, eye: k > .3 ? 'happy' : 'calm', smile: k > .3 }; }, fx: (d, f, P) => { if (P.sp < .3) return; const [x, y] = jetTop(P); for (let i = 0; i < 14; i++) { const t = ((f * 1.4 + i * 11) % 34) / 34, s = (hash(i) - .5) * 2; rect(d, x + s * (6 + 26 * t), y + 2 - 14 * arc(Math.min(1, t * 1.5)) * (t < .67 ? 1 : 0) + 46 * Math.max(0, t - .3) ** 1.5, i % 3 ? 1 : 2, 1, ['#ff6b7d', '#ffd166', '#4fd18b', '#6cc4ec', '#b496f5'][i % 5]); } } });

// something failed
add('tantrum', 'Something failed', 'Blows his top', { len: 48, pose: f => { const s = wave(f, 6); return { lean: 3 * s, tail: 22 * wave(f, 3), n1y: -7 + 7 * s, n2y: -7 - 7 * s, n2x: -3, mouth: f % 16 < 10 ? .8 : .2, fat: .04, eye: 'mad' }; }, fx: (d, f, P) => { if (f % 16 < 10) lines(d, P, f); const [x, y] = hole(P); smoke(d, f, x, y - 2, -1e9, 1e9, ['#c9cbe6', '#8a8c9c']); smoke(d, f + 4, x + 4, y - 1, -1e9, 1e9, ['#c9cbe6', '#8a8c9c']); } });
add('dizzy', 'Something failed', 'Feels seasick', { pose: f => ({ lean: 5 * wave(f, 1), sq: .06 + .03 * wave(f, 2), tail: 26 + 8 * wave(f, 1, .2), mouth: .15, eye: 'x' }), fx: (d, f, P) => { const [x, y] = crown(P); stars3(d, f, x + 3, y - 5, 11); } });
add('faint', 'Something failed', 'Goes belly up', { len: 72, once: 1, pose: f => { const k = go(f, 6, 18) - go(f, 56, 70), r = Math.PI * k; return { rot: r, dy: k ? settle(r) - (k < 1 ? 8 * arc(k) : 0) : 0, tail: 62 * k, n1x: 6 * k, n1y: -5 * k - 2 * bump(f, 26, 28, 29, 32), n2x: -4 * k, n2y: -4 * k, eye: f < 7 ? 'wide' : f < 58 ? 'x' : 'calm', mouth: .15 * k }; }, fx: (d, f) => { dust(d, f - 18, 38, 18); for (let i = 0; i < 3; i++) { const k = f - 26 - i * 9; if (k > 0 && k < 20) airy(d, 24 + 2 * Math.sin(k / 4), 34 - k * 1.2, 1 + i * .4); } } });
add('sulk', 'Something failed', 'Makes his own rain', { pose: f => ({ sq: .12 + (wave(f, 1) > .4 ? .02 : 0), tail: 52, sp: .3 + .05 * wave(f, 4), jet: 1, ly: 1, eye: f % 48 > 36 && f % 48 < 40 ? 'shut' : 'sad' }), bg: (d, f) => pool(d, 36, 30), fx: (d, f) => { for (let i = 0; i < 8; i++) { const k = (f * 1 + i * 6) % 16, x = 24 + (i * 19 % 34); raw(d, x, 25 + k * 1.8, '#8fd6ff'); raw(d, x, 26 + k * 1.8, '#5b9bec'); } } });

// asleep
add('sleep', 'Asleep', 'Sleeps like a log', { len: 96, pose: f => { const b = Math.sin(TAU * f / 48); return { sq: .13 + .03 * b, tail: 44 - 3 * b, eye: 'shut', n2x: -2 }; }, fx: (d, f, P) => { zz(d, f % 48, 14, 32); } });
add('snore', 'Asleep', 'Snores up a feather', { len: 96, pose: f => { const g = f % 48, k = bump(g, 4, 10, 18, 26); return { sq: .1 - .05 * bump(g, 26, 40, 46, 48), tail: 40, sp: .28 * k, eye: 'shut', mouth: .1 * k }; }, fx: (d, f, P) => { const g = f % 48, y = keys(g, [0, 25], [5, 26], [14, 6], [48, 25]), a = Math.sin(g / 5) * .7; inFrame(42 + 4 * Math.sin(g / 48 * TAU), y, a, 0, 0, () => part(d, l => blob(l, [[-5, 0], [0, -1.8], [5, -.6], [2, 1.4], [-3, 1.2]]), FUR, { tidy: false })); } });
add('wake', 'Waking up', 'Wakes up all at once', { once: 1, pose: f => { const k = 1 - go(f, 2, 7), j = f > 3 && f < 17 ? arc((f - 3) / 14) : 0; return { sq: .13 * k + .1 * bump(f, 16, 18, 20, 26), tail: 44 * k - 30 * j, dy: -9 * j, sp: .7 * bump(f, 4, 7, 9, 15), ...pose(WIDEUP, j), eye: f < 3 ? 'shut' : f < 32 ? 'wide' : 'calm', lx: f > 18 ? flip(f, 5, 2) : 0, mouth: .3 * j }; }, fx: (d, f) => { splash(d, f - 10, 40, 18, 8, 34); dust(d, f - 17, 38, 14); } });
add('stretch', 'Waking up', 'Has a long stretch', { len: 72, once: 1, pose: f => { const k = 1 - go(f, 4, 18), a = bump(f, 16, 28, 40, 50), b = bump(f, 44, 52, 58, 68); return { sq: .13 * k + .1 * a, tail: 44 * k + 40 * a - 30 * b, n1x: 6 * a, n2x: -7 * a, lean: 16 * b, ...(b > 0 ? pose(WIDEUP, b) : {}), mouth: .8 * b, eye: f < 14 || a > .4 || b > .4 ? 'shut' : 'calm' }; } });

// you click
add('hearts', 'You click', 'Likes you a lot', { len: 56, once: 1, pose: f => { const k = bump(f, 2, 9, 40, 52); return { face: REST.face * (1 - k), lean: 4 * k, tail: 12 * k * Math.sin(f / 1.8), n1y: -5 * k * (1 + Math.sin(f / 1.8)) * .5, smile: k > .3, eye: k > .5 ? 'happy' : 'calm' }; }, fx: (d, f) => hearts(d, f, 36, 24) });
add('nuzzle', 'You click', 'Leans in', { len: 52, once: 1, pose: f => { const k = bump(f, 2, 10, 36, 48); return { dx: (-4 + 1.5 * Math.sin(f / 2.5)) * k, lean: 7 * k, sq: .05 * k, tail: -10 * k, smile: 1, eye: k > .4 ? 'happy' : 'calm' }; }, fx: (d, f) => hearts(d, f, 14, 30, 2, 14) });
add('ruffle', 'You keep clicking', 'He is ticklish', { len: 56, once: 1, pose: f => { const k = bump(f, 0, 4, 42, 52), s = Math.sin(f * .95) * k; return { lean: 4 * k + 4 * s, sq: .05 * s, tail: 18 * s, n1y: -8 * k + 5 * s, n2y: -8 * k - 5 * s, n2x: -3 * k, mouth: .55 * k, eye: k > .3 ? 'happy' : 'calm', sp: .18 * k * (f % 10 < 5 ? 1 : 0) }; }, fx: (d, f) => { for (let i = 0; i < 3; i++) splash(d, f - 8 - i * 11, 40, 12, 5, 28); } });
add('squirt', 'You keep clicking', 'Squirts back', { len: 48, once: 1, pose: f => { const a = bump(f, 2, 8, 10, 12), k = bump(f, 11, 13, 26, 30); return { fat: .07 * a, mouth: .3 * k, lean: 6 * k + 3 * a, dx: 2 * k, eye: f < 32 ? 'mad' : f < 44 ? 'happy' : 'calm', smile: f > 32 }; }, fx: (d, f, P) => { const [x, y] = tip(P); part(d, l => { for (let i = 0; i < 26; i++) { const t = i / 25, on = f - 12 - i * .35, off = f - 27 - i * .35; if (on > 0 && off < 0) rect(l, x + 1 - t * 28, y - 14 * arc(t * .7) + 3 * t, 2, i % 5 < 3 ? 3 : 2); } }, ['#4aa8f0', '#8fd6ff', WHITE], { tidy: false, ink: '#2a63b8' }); if (f > 16 && f < 38) splash(d, (f - 16) % 11 * 1.4, -11, 4, 5, 44); } });

// you pick him up
add('drag', 'You pick it up', 'Swims in your hand', { pose: f => ({ dy: -9, rot: 5 * DEG * wave(f, 2), tail: 18 * wave(f, 4) + 14, n1x: 2, n1y: -6 + 6 * wave(f, 4), n2x: -4, n2y: -6 - 5 * wave(f, 4), eye: 'wide', lx: flip(f, 12), noshadow: 1 }) });
/* all the water in him swings along: the head goes one way, the tail comes after, and it splashes out of both ends */
add('shaken', 'You pick it up', 'Gets shaken', { len: 24, pose: f => { const t = f * TAU / 8, a = Math.sin(t), b = Math.sin(t - 1.1); return { dy: -9 - 1.5 * Math.cos(t * 2), dx: 3 * a, rot: 13 * DEG * a, lean: 4 * b, fat: .04 * Math.cos(t), sq: .07 * Math.sin(t * 2), tail: 12 - 30 * b, fluke: -22 * Math.sin(t - 1.9), n1x: 3 * b, n1y: -9 + 7 * b, n2x: -5 - 2 * b, n2y: -9 - 7 * b, mouth: 1 + .3 * a, eye: 'wide', lx: b > 0 ? 1 : -1, ly: Math.cos(t) > 0 ? 1 : -1, sp: .16 + .1 * a, noshadow: 1 }; }, fx: (d, f, P) => { const [x, y] = hole(P); for (let i = 0; i < 6; i++) { const k = ((f + i * 4) % 24) / 24, s = i % 2 ? 1 : -1; if (k < .8) drop(d, x + s * (4 + 22 * k), y - 3 - 16 * k + 46 * k * k, i % 3 ? '#8fd6ff' : WHITE); } } });
add('woozy', 'You pick it up', 'Still turning after a good shake', { len: 38, once: 1, pose: f => { const k = 1 - go(f, 24, 37), w = Math.sin(f * TAU / 15) * k, burp = bump(f, 13, 15, 18, 21); return { lean: 5 * w, dx: 1.6 * w, sq: .1 * k + .04 * Math.sin(f * TAU / 7.5) * k - .06 * burp, tail: (30 + 12 * Math.sin(f * TAU / 15 - 1)) * k, n1x: 4 * k, n2x: -4 * k, mouth: .12 * k + .5 * burp, eye: f < 25 ? 'x' : f < 31 ? 'shut' : 'calm' }; }, fx: (d, f, P, o) => { const [x, y] = crown(P); if (f < 27) stars3(d, f, x + 3, y - 5 - onHat(o), 11); if (f > 14 && f < 32) { const [u, v] = tip(P), k = (f - 14) / 18; for (const [a, b, r] of [[0, 0, 2.6], [4, -5, 1.6], [-3, -7, 1.2]]) airy(d, u - 5 - 6 * k + a, v - 14 * k + b, r * clamp(k * 6, .3)); } } });
add('fall', 'You pick it up', 'Whales do not fly', { pose: f => ({ dy: -9, rot: 10 * DEG + 3 * DEG * wave(f, 4), tail: 20 + 12 * wave(f, 6), n1x: 3, n1y: -14 + 3 * wave(f, 8), n2x: -6, n2y: -12 - 3 * wave(f, 8), mouth: .7, eye: 'wide', noshadow: 1 }) });
add('land', 'You pick it up', 'Lands like a pancake', { len: 56, once: 1, pose: f => { const k = 1 - go(f, 18, 30), w = f >= 18 ? .07 * Math.sin((f - 18) * .9) * (1 - ramp(f, 18, 46)) : 0; return { dy: 0, sq: .34 * k * (f < 2 ? .5 : 1) + w, tail: 48 * k, n1x: 4 * k, n2x: -5 * k, eye: f < 16 ? 'x' : f < 34 ? 'wide' : 'calm' }; }, fx: (d, f) => dust(d, f - 1, 38, 22) });

// getting around
add('walk', 'Getting around', 'Crawls on his fins', { len: 48, speed: 1.2, pose: f => ({ ...crawl(f, 1.2, 16, 5), lean: 2 * wave(f, 3), sq: f % 8 < 3 ? .035 : 0, tail: 8 * wave(f, 3, .1) }) });
/* the wave he rides on: it curls up under his nose and runs out behind him */
const surf = (d, f, k = 1) => { const y = x => 56 - k * (5.4 * Math.exp(-(((x - 20) / 11) ** 2)) + 4 * Math.exp(-(((x - 38) / 22) ** 2)) + .8 * Math.sin((x + f * 2.4) / 4)); part(d, l => { for (let x = 1; x < 74; x++) { const t = Math.round(y(x) * Math.min(1, 1) + Math.max(0, (6 - x) * .8) + Math.max(0, (x - 66) * .7)); if (t <= 56) rect(l, x, t, 1, 57 - t); } }, SEA, { ink: '#2a63b8', tidy: false }); for (let x = 5; x < 68; x += 1) if ((x + f * 2) % 9 < 4) raw(d, x, Math.round(y(x)) + 1, FOAM); for (let i = 0; i < 6; i++) { const t = (f + i * 4) % 12; if (t < 9) drop(d, 8 - t * 1.1 + i, 50 - 7 * arc(t / 9) + i % 2, i % 2 ? '#8fd6ff' : WHITE); } };
add('run', 'Getting around', 'Rides his own wave', { len: 48, speed: 2.8, pose: f => ({ dy: -4 + Math.round(wave(f, 3) * .8), rot: .1 + .05 * wave(f, 3), tail: -8 + 10 * wave(f, 3), n1x: 5, n1y: -8, n2x: -6, n2y: -7, eye: 'happy', smile: 1, noshadow: 1 }), fx: (d, f) => surf(d, f) });
add('flee', 'Getting around', 'Flees', { len: 48, speed: 3, pose: f => { const g = f % 12, j = arc(g / 12); return { dy: -7 * j, sq: g < 2 || g > 10 ? .12 : -.03, rot: lerp(.16, -.16, g / 12), tail: 30 * Math.cos(TAU * g / 12), n1y: -10 * j, n2y: -10 * j, n2x: -5 * j, mouth: .6, eye: 'wide' }; }, fx: (d, f) => { for (const o of [0, 5]) { const k = (f + o) % 12; if (k < 8) drop(d, 58 + k * 2.4, 30 - 4 * arc(k / 8) + o, '#8fd6ff'); if (k < 7) ell(d, 60 + k * 2, 54 - k * .4, 1.8 - k * .2, 1.8 - k * .2, DUSTY); } } });
add('sneak', 'Getting around', 'Slides along quietly', { len: 48, speed: .6, pose: f => ({ ...crawl(f, .6, 24, 3), sq: .2 + .04 * wave(f, 2), tail: 42 + 3 * wave(f, 2), eye: 'open', lx: f % 48 > 26 ? 1 : -1 }) });
add('jump', 'Getting around', 'Jumps', { len: 36, once: 1, pose: f => { const u = f > 7 && f < 25, j = ramp(f, 7, 25), h = u ? arc(j) : 0, c = bump(f, 0, 5, 6, 8) + bump(f, 24, 26, 27, 34); return { dy: -20 * h, sq: .18 * c, rot: u ? lerp(.45, -.45, j) * Math.min(1, h * 3) : 0, tail: u ? 26 * Math.cos(j * Math.PI) : 10 * c, ...pose(WIDEUP, h * .8), eye: u ? 'open' : 'calm' }; }, fx: (d, f) => dust(d, f - 25, 38, 16) });
const SWIM = f => { const s = Math.sin(TAU * f / 24); return { dy: -13 - Math.round(2 * s), rot: .06 * Math.cos(TAU * f / 24), tail: 26 + 24 * Math.sin(TAU * f / 24 + 1), fluke: 16 * Math.sin(TAU * f / 24 - .2), n1x: 4 * s, n1y: -6 - 6 * Math.cos(TAU * f / 24), n2x: -5, n2y: -6 - 5 * Math.cos(TAU * f / 24), noshadow: 1 }; };
const wake = (d, f) => { for (let i = 0; i < 4; i++) { const k = (f + i * 6) % 24; if (k < 20) airy(d, 74 + k * .3 - (i % 2) * 4, 34 + i * 4 - k * .5, .6 + (i % 2) * .9); } };
add('fly', 'Getting around', 'Swims through the air', { len: 48, speed: 2.4, pose: f => ({ ...SWIM(f), eye: 'calm' }), fx: wake });
add('roll', 'Getting around', 'Rolls over and over', { len: 48, speed: 1.9, pose: f => { const r = -TAU * f / 48; return { rot: r, dy: settle(r), tail: -46, n1x: 0, n1y: -4, n2x: 2, n2y: -4, eye: f % 48 > 12 && f % 48 < 36 ? 'shut' : 'happy' }; } });
add('roof', 'Getting around', 'Lies up there', { len: 96, pose: f => ({ ...breathe(f), sq: .06 + (wave(f, 1) > .3 ? .03 : 0), face: keys(f, [0, .7], [18, .7], [28, .1], [56, .1], [66, .7]), ly: 1, n2x: -5, n2y: 0, tail: 10 * wave(f, 1), eye: f > 40 && f < 43 ? 'shut' : 'open' }) });
add('peek', 'Getting around', 'Peeks round the corner', { len: 96, pose: f => { const k = bump(f, 8, 20, 70, 82); return { dx: lerp(6, -4, k), lean: 6 * k, face: REST.face + .4 * k, eye: f > 40 && f < 43 ? 'shut' : k > .5 ? 'open' : 'calm', lx: k > .8 ? flip(f, 14) : 0 }; } });

// bringing you things: they ride in his mouth
const inMouth = n => (d, f, P, o) => { const [x, y] = tip(P); ITEMS[o?.item || n]?.(d, x - 1, Math.min(55, y + 5)); };
const CARRY = { mouth: .62, lean: 3 };
add('carry', 'Bringing you things', 'Brings you something', { speed: 1.2, pose: f => ({ ...A.walk.pose(f), ...CARRY, lean: 3 + 2 * wave(f, 3) }), held: inMouth('gift') });
add('give', 'Bringing you things', 'Puts it down', { len: 56, once: 1, keep: 1, pose: f => { const k = 1 - go(f, 22, 32), l = bump(f, 6, 16, 22, 30); return { mouth: .62 * k + .3 * bump(f, 14, 18, 20, 26), lean: 3 * k - 3 * l, dx: -2 * l, eye: f > 30 && f < 48 ? 'happy' : 'calm', smile: f > 30, ly: l > .5 ? 1 : 0 }; }, held: (d, f, P, o) => { if (f < 23) { const [x, y] = tip(P), t = go(f, 8, 21); ITEMS[o?.item || 'gift'](d, lerp(x - 1, 6, t), lerp(Math.min(55, y + 5), 55, t)); } }, fx: (d, f, P, o) => { if (f > 22) ITEMS[o?.item || 'gift'](d, 6, 55); } });
add('take', 'Bringing you things', 'Picks it up', { len: 32, once: 1, keep: 1, pose: f => { const k = go(f, 2, 12); return { mouth: .62 * k + .4 * bump(f, 3, 9, 11, 17), lean: 3 * go(f, 14, 26) - 3 * bump(f, 3, 9, 13, 19), dx: -2 * bump(f, 3, 9, 13, 19), eye: 'calm' }; }, fx: (d, f, P, o) => { if (f < 11) ITEMS[o?.item || 'gift'](d, 6, 55); }, held: (d, f, P, o) => { if (f > 10) { const [x, y] = tip(P), t = go(f, 11, 22); ITEMS[o?.item || 'gift'](d, lerp(6, x - 1, t), lerp(55, Math.min(55, y + 5), t)); } } });

// eating: whole, in one go
const meal = (id, name, item, after) => add(id, 'Eating', name, { len: 72, once: 1, item, back: 'gone', at: [6, 55], pose: f => { const a = bump(f, 4, 12, 20, 24), c = f > 24 && f < 46 ? Math.sin((f - 24) * 1.15) : 0, s = after === 'jet' ? bump(f, 50, 54, 60, 68) : 0; return { mouth: 1.5 * a + (after === 'burp' ? .5 * bump(f, 52, 54, 58, 62) : 0), dx: -6 * bump(f, 6, 14, 22, 30), lean: -2 * a + 7 * bump(f, 24, 30, 44, 50), sq: .035 * c, fat: .05 * bump(f, 24, 28, 46, 54), sp: .7 * s, tail: -12 * a, eye: f > 25 ? 'happy' : f > 3 ? 'open' : 'calm', smile: f > 25, ly: f < 20 ? 1 : 0 }; }, held: (d, f) => { if (f < 23) { const t = go(f, 13, 22); ITEMS[item](d, lerp(6, 32, t), lerp(55, 52, t)); } }, fx: (d, f, P) => { if (after === 'burp' && f > 53 && f < 70) { const [x, y] = tip(P), k = f - 53; airy(d, x - 2 - k * .5, y - k * 1.1, 1.4 + k * .06); } if (after === 'jet' && f > 54) inFrame(41 + (f - 54) * .5, 22 - 26 * arc(clamp((f - 54) / 17)) + 8 * ramp(f, 62, 71), (f - 54) * .3, 0, 0, () => { line(d, -4, 0, 3, 0, WHITE); for (const i of [-2, 0]) line(d, i, -2, i, 2, WHITE); rect(d, 3, -2, 2, 4, WHITE); }); if (after === 'love') hearts(d, f, 30, 22, 3, 40); } });
meal('eat', 'Eats a shrimp', 'shrimp', 'love'); meal('eat-krill', 'Eats a bowl of krill', 'krill', 'burp'); meal('eat-kelp', 'Eats seaweed', 'kelp', 'burp'); meal('eat-fish', 'Eats a fish, returns the bones', 'fish', 'jet'); meal('eat-sushi', 'Eats sushi, is a little shocked', 'sushi', 'love'); meal('eat-cone', 'Eats an ice cream', 'cone', 'burp');
add('drink', 'Eating', 'Refills his tank', { len: 88, once: 1, keep: 1, bg: (d, f) => pool(d, 2, 14, ramp(f, 0, 8) * (1 - ramp(f, 30, 50))), pose: f => { const a = bump(f, 8, 16, 48, 54), s = bump(f, 60, 63, 74, 82); return { mouth: .32 * a, dx: -3 * a, lean: -1 * a, fat: .11 * bump(f, 16, 48, 60, 64), sp: .9 * s, tail: 10 * wave(f, 2) * a, eye: a > .5 || s > .3 ? 'happy' : 'calm', smile: s > .3 }; }, fx: (d, f, P) => { const [x, y] = tip(P); if (f > 16 && f < 48) for (let i = 0; i < 6; i++) { const t = ((f + i * 2) % 12) / 12; raw(d, lerp(6 - i, x + 2, t), lerp(55, y + 2, t), i % 2 ? '#8fd6ff' : WHITE); } } });

// looking after him
add('hungry', 'Hungry', 'Thinks of shrimp', { len: 96, pose: f => { const k = bump(f, 48, 56, 78, 88); return { ...breathe(f), face: REST.face * (1 - .9 * k), mouth: f > 10 && f < 42 && f % 16 < 7 ? .3 : 0, lean: 4, eye: k > .5 ? 'open' : f < 46 ? 'sad' : 'calm' }; }, fx: (d, f) => { const k = Math.min(ramp(f, 2, 9), 1 - ramp(f, 86, 93)); bubble(d, -4, 6, 18, 15, (x, y) => ITEMS.shrimp(d, x + 8, y + 12), k); } });
add('tummy', 'Hungry', 'An echo in his stomach', { len: 56, pose: f => { const s = f > 8 && f < 26 ? Math.sin(f * 2) : 0; return { fat: .03 * s, sq: .03 * s, face: REST.face * (1 - .6 * bump(f, 4, 10, 42, 52)), ly: 1, eye: f > 10 && f < 42 ? 'open' : 'sad' }; }, fx: (d, f) => { for (const s of [8, 15, 22]) { const k = f - s; if (k >= 0 && k < 7) for (const [x, r] of [[13 - k, ['.#', '#.', '.#']], [62 + k, ['#.', '.#', '#.']]]) art(d, x, 45, r, { '#': '#cfc8ff' }); } } });
add('beg', 'Hungry', 'Wears his empty bowl', { len: 96, once: 1, item: 'bowl', at: [4, 55], pose: f => ({ lean: 3 * bump(f, 24, 30, 70, 78), face: REST.face * (1 - .9 * bump(f, 34, 42, 70, 78)), sp: .001, sq: .06 * bump(f, 24, 25, 26, 32), eye: f > 24 && f < 30 ? 'shut' : f > 36 && f < 74 ? 'sad' : 'calm' }), fx: (d, f, P, o) => { const [cx, c0] = crown(P), cy = c0 - onHat(o), t = ramp(f, 8, 25), u = ramp(f, 76, 90), a = Math.PI * (ease(t) - ease(u)), x = f < 76 ? lerp(4, cx + 1, t) : lerp(cx + 1, 4, u), y = f < 76 ? lerp(52, cy - 2, t) - 16 * arc(t) : lerp(cy - 2, 52, u) - 14 * arc(u); inFrame(x, y, a, 0, 0, () => ITEMS.bowl(d, 0, 3)); } });
add('wilt', 'Hungry', 'Has gone completely flat', { len: 112, once: 1, pose: f => { const k = go(f, 4, 26) * (1 - go(f, 92, 104)), p = bump(f, 58, 60, 74, 76); return { sq: .46 * k, tail: 50 * k, n2x: -4 * k, n1x: 4 * k, eye: p > .5 ? 'open' : k > .3 ? 'shut' : 'calm', lx: p > .5 ? -1 : 0, mouth: .12 * bump(f, 6, 10, 20, 26) }; }, fx: (d, f, P) => { if (f > 6 && f < 26) { const [x, y] = tip(P); for (let i = 0; i < 3; i++) { const k = (f + i * 4) % 12; line(d, x - 4 - k, y + (i - 1) * 3, x - 2 - k, y + (i - 1) * 3, '#cfc8ff'); } } } });
add('full', 'Looking after him', 'Full to the brim', { len: 96, pose: f => ({ fat: .1, sq: .04 + (wave(f / 2, 2) > .2 ? .03 : 0), tail: 8 * wave(f / 2, 2), n1x: -2, n1y: -2 - (f > 40 && f < 64 ? 2 + 2 * Math.sin(f) : 0), sp: .12 * bump(f, 76, 78, 82, 86), smile: 1, eye: 'happy' }), fx: (d, f) => splash(d, f - 80, 40, 10, 5, 26) });
add('grow', 'Looking after him', 'Grows a little', { len: 56, once: 1, pose: f => { const k = bump(f, 4, 20, 40, 52), s = f > 6 && f < 30 ? Math.sin(f * 2) : 0; return { fat: .13 * k + .02 * s, sq: -.05 * k, sp: .8 * bump(f, 26, 30, 38, 46), ...pose(WIDEUP, k * .7), tail: -20 * k, eye: k > .4 ? 'happy' : 'open', smile: 1 }; }, fx: (d, f) => { for (let i = 0; i < 8; i++) { const k = (f - 6 - i * 3); if (k > 0 && k < 18) star(d, 38 + 30 * Math.cos(i * 2.4), 52 - k * 2.2, k > 5 && k < 12 ? 1 : 0); } confetti(d, f, 40, 2, 30); } });

// playing with what you give him
const riding = (id, name, item, extra = {}) => add(id, 'Playing', name, { len: 112, once: 1, item, at: [5, 55], pose: f => { const t = go(f, 4, 18), k = bump(f, 22, 32, 84, 94); return { mouth: 0, sp: k * (.95 + .22 * wave(f, 3)) , lean: 3 * k, ly: k > .3 ? -1 : f < 20 ? 1 : 0, eye: k > .3 ? 'open' : 'calm', tail: 10 * wave(f, 3) * k - 26 * bump(f, 4, 10, 14, 20), ...pose({ n1y: -8, n2y: -6, n2x: -4 }, k), smile: k > .3, ...(extra.pose?.(f) || {}) }; }, fx: (d, f, P) => { const [tx, ty] = jetTop(P), u = ramp(f, 8, 22), w = ramp(f, 86, 102), a = f < 22 ? u : 1, x = f < 86 ? lerp(5, tx + .5 + 2 * wave(f, 2) * u, a) : lerp(tx + .5, 5, w), y = f < 86 ? lerp(55, ty + 1, a) - 14 * arc(a) : lerp(ty + 1, 55, w * w) - 6 * arc(w); ITEMS[item](d, x, y, item === 'ball' ? Math.min(f, 105) / 5 - 21 : undefined); extra.fx?.(d, f, P, x, y); } });
riding('ball', 'Keeps the ball in the air', 'ball'); riding('duck', 'Rubber duck, rough sea', 'duck'); riding('boat', 'Is a dangerous sea', 'boat');
add('listen', 'Playing', 'Hears the sea', { len: 96, once: 1, item: 'shell', at: [5, 55], pose: f => { const k = bump(f, 8, 18, 78, 90); return { lean: -2 * k, dx: -3 * k, tail: 8 * wave(f, 2) * k, eye: k > .5 ? (f > 60 ? 'open' : 'shut') : 'calm', smile: 1 }; }, fx: (d, f) => { ITEMS.shell(d, 5, 55); if (f > 18 && f < 80) for (let i = 0; i < 3; i++) { const r = ((f + i * 8) % 24) * .5; if (r > 2) for (let a = -4; a <= 4; a++) raw(d, 8 + r * Math.cos(a * .16), 46 + r * Math.sin(a * .16) - 2, '#ffb9c6'); } if (f > 58 && f < 84) notes(d, f, 2, 40, 2); } });
/* a sheet of paper standing on its lower edge; k: 0 folded as small as it lay there, 1 all of it to read */
const letter = (d, x, y, k, tune) => { const w = Math.round(lerp(4, 7, k)), h = Math.round(lerp(9, 16, k)); part(d, l => rect(l, x - w, y - h, w * 2 + 1, h + 1), ['#d9cfae', PAPER, WHITE], { tidy: false }); const n = (h - 3) >> 1; for (let i = 0; i < n; i++) rect(d, x - w + 2, y - h + 2 + i * 2, i === n - 1 ? w - 1 : w * 2 - 3, 1, tune ? '#cfc7e6' : '#8f8bb8'); if (tune) for (const [u, v] of [[-3, 4], [0, 8], [3, 5], [-2, 13], [3, 12]]) if (Math.abs(u) < w - 1 && v < h) { rect(d, x + u, y - h + v - 2, 1, 3, INK); rect(d, x + u - 1, y - h + v, 2, 1, INK); } };
add('story', 'Bringing you things', 'Reads a book', { len: 96, once: 1, item: 'book', at: [6, 55], pose: f => { const k = bump(f, 2, 14, 80, 92); return { dx: 3 * k, lean: k, lx: k > .4 && wave(f, 2) > 0 ? -1 : 0, ly: k > .4 ? 1 : 0, eye: f > 58 && f < 82 ? 'happy' : k > .4 ? 'open' : 'calm', n2x: -3 * k, n2y: k * (-2 - (f % 24 < 5 ? 3 : 0)), tail: 4 * wave(f, 1) * k }; }, fx: (d, f) => { const k = go(f, 4, 16) * (1 - go(f, 80, 92)); if (k > 0) book(d, 1, 56, k, f); else ITEMS.book(d, 6, 55); } });
add('message', 'Bringing you things', 'Reads the message in a bottle', { len: 120, once: 1, item: 'bottle', at: [6, 55], pose: f => { const k = bump(f, 20, 30, 92, 104), p = bump(f, 6, 12, 14, 20); return { dx: 3 * k - 2 * p, lean: -3 * p + k, lx: k > .4 ? (wave(f, 3) > 0 ? -1 : 0) : 0, ly: k > .4 ? 1 : 0, eye: p > .5 ? 'shut' : f > 66 && f < 80 ? 'wide' : f > 79 && f < 104 ? 'happy' : k > .4 ? 'open' : 'calm', smile: f > 78, n2x: -3 * k, tail: 8 * wave(f, 2) * k }; }, fx: (d, f) => { const o = bump(f, 16, 30, 96, 108), r = bump(f, 26, 36, 88, 98), c = f < 14 ? 0 : f < 28 ? ramp(f, 14, 28) : f < 104 ? 1 : 1 - ramp(f, 104, 112); if (o > 0) letter(d, lerp(6, 3, o), lerp(55, 50, o), r); ITEMS.bottle(d, 6, 55); rect(d, 13, 52, 2, 3, null); if (o > 0) { rect(d, 3, 52, 6, 3, '#9fe0cb'); rect(d, 3, 52, 4, 1, '#e2fff4'); } if (c > 0) rect(d, 13, 52, 2, 3, null); const u = Math.round(13 + 3 * c), v = Math.round(52 + (c > 0 ? 1 : 0) * c - 13 * arc(c)); rect(d, u, v, 2, 3, WOOD[1]); } });
add('starry', 'Playing', 'Has a star on his head', { len: 112, once: 1, item: 'starfish', at: [4, 55], pose: f => { const k = bump(f, 28, 34, 80, 92); return { face: REST.face * (1 - .9 * k), lean: 3 * k, ly: f > 16 && f < 40 ? -1 : f < 14 ? 1 : 0, eye: f > 44 && f < 84 ? 'happy' : 'open', smile: k > .5, tail: 10 * wave(f, 2) * k }; }, fx: (d, f, P, o) => { const [cx, c0] = crown(P), cy = c0 - onHat(o), u = f < 28 ? ramp(f, 6, 26) : f > 86 ? 1 - ramp(f, 88, 104) : 1, x = lerp(4, cx + 1, u), y = lerp(55, cy + 2, Math.sqrt(u)) - (u > 0 && u < 1 ? f % 4 < 2 ? 1 : 0 : 0); ITEMS.starfish(d, x, y); if (f > 46 && f < 82) twinkle(d, f, [[14, 18, 0], [46, 14, 20], [24, 8, 34]]); } });
add('anchored', 'Playing', 'Drops anchor', { len: 88, once: 1, item: 'anchor', at: [-2, 55], pose: f => { const k = f > 16 && f < 60 ? 1 : 0, e = bump(f, 14, 20, 56, 64), p = Math.sin(f * .6) * e; return { face: lerp(REST.face, 1, e), dx: 2 * bump(f, 6, 14, 60, 72) + 1.5 * p, lean: 3 * e + 2 * p, n1x: 4 * p, n2x: -3 * p, tail: 16 * p, eye: k ? (f > 44 ? 'shut' : 'mad') : f > 60 && f < 80 ? 'sad' : 'calm' }; }, fx: (d, f, P) => { const [x, y] = tip(P); if (f > 10 && f < 70) { const n = Math.max(2, Math.round(Math.abs(x) / 2)), sag = 3 * (1 - .8 * bump(f, 13, 19, 57, 63)); for (let i = 0; i <= n; i++) { const t = i / n, u = lerp(0, x, t), v = lerp(45, y + 1, t) + sag * arc(t); if (i % 2) rect(d, u, v + .5, 2, 1, '#8f91a3'); else rect(d, u, v, 2, 2, '#5a5b67'); } } ITEMS.anchor(d, -2, 55); } });
add('rainy', 'Playing', 'Sings in his own rain', { len: 112, once: 1, item: 'umbrella', at: [4, 55], pose: f => { const k = bump(f, 14, 24, 86, 98), s = wave(f, 2); return { sp: .8 * k, lean: (5 + 3 * s) * k, n2x: -8 * k, n2y: -12 * k, n1y: -5 * k * (1 + s), tail: 14 * s * k, mouth: .35 * k * (f % 16 < 9 ? 1 : .3), eye: k > .4 ? 'happy' : 'calm' }; }, bg: (d, f) => pool(d, 38, 28, bump(f, 24, 40, 84, 100)), fx: (d, f, P) => { const h = spot(P, () => { const [x, y] = B(P, 22.6, 48); return [x - 12, y - 8]; }), u = go(f, 10, 20) * (1 - go(f, 90, 100)), x = lerp(4, h[0], u), y = lerp(55, h[1] + 4, u); ITEMS.umbrella(d, x, y); if (P.sp > .4) for (let i = 0; i < 12; i++) { const t = (f * 2 + i * 7) % 40, x = 2 + (i * 29 % 68), y0 = 8 + t; if (y0 < 54 && !(x < 18 && y0 > 18)) { raw(d, x, y0, '#8fd6ff'); raw(d, x, y0 + 1, '#5b9bec'); } } if (f > 26 && f < 90) notes(d, f, 14, 24, 2); } });

// using subagents
const mirrored = (d, x, on, fn) => { if (!on) return fn(d); const t = layer(), c = Math.round(x) + OX; fn(t); for (let y = 0; y < H; y++) for (let q = 0; q < W; q++) { const v = t[y * W + q], m = 2 * c - q; if (v && m >= 0 && m < W) d[y * W + m] = v; } };
const POD = [[4, 0], [-9, 1]];
add('call', 'Using subagents', 'Calls his pod', { len: 72, once: 1, keep: 1, pose: f => { const k = bump(f, 2, 8, 24, 30); return { lean: 7 * k, mouth: .7 * k, eye: k > .3 ? 'shut' : 'happy', tail: -14 * k + 8 * wave(f, 2) * (1 - k), smile: 1 }; }, fx: (d, f, P) => { if (P.mouth > .4) { const [x, y] = tip(P); for (let i = 0; i < 2; i++) { const r = ((f + i * 8) % 16) * .9; if (r > 3) for (let a = -5; a <= 5; a++) raw(d, x + 2 - r * Math.cos(a * .12), y - 1 + r * Math.sin(a * .12), '#a9e0ff'); } } POD.forEach(([x, k], i) => { const t = ramp(f, 26 + i * 6, 52 + i * 6), u = lerp(-32 - i * 6, x, t); if (t > 0) mirrored(d, u, t < 1, l => baby(l, u, 55, f + i * 3, { kind: k, walk: t < 1, jet: t >= 1 ? bump(f, 58 + i * 4, 61 + i * 4, 64 + i * 3, 70) : 0 })); }); } });
add('crew', 'Using subagents', 'Swims with his pod', { len: 48, speed: 1.2, keep: 1, pose: f => ({ ...crawl(f, 1.2, 16, 5), dx: -19, sq: f % 8 < 3 ? .035 : 0, tail: 8 * wave(f, 3), eye: 'happy', smile: 1 }), fx: (d, f) => [[68, 0], [81, 2]].forEach(([x, k], i) => baby(d, x - 4, 55 , f + i * 3, { kind: k, walk: 1 })) });
add('teach', 'Using subagents', 'Teaches them to spout', { len: 72, keep: 1, pose: f => { const k = bump(f, 4, 8, 14, 20); return { sp: .7 * k, tail: -8 * k, eye: f > 26 && f < 62 ? 'happy' : 'calm', ly: f > 26 ? 1 : 0, smile: 1 }; }, fx: (d, f) => POD.forEach(([x, k], i) => { const t = 28 + i * 13; baby(d, x, 55, f, { kind: k, jet: bump(f, t, t + 3, t + 8, t + 12), up: f > t && f < t + 10 ? 1 : 0, shut: f > t && f < t + 11 }); }) });
add('thanks', 'Using subagents', 'Gives them a shower', { len: 72, once: 1, keep: 1, pose: f => { const k = bump(f, 4, 12, 54, 66); return { lean: -2 * k, n2x: -7 * k, n2y: -8 * k, mouth: .15 * k, sp: .5 * k, eye: 'happy', smile: 1 }; }, fx: (d, f) => { POD.forEach(([x, k], i) => { const t = ramp(f, 50 + i * 3, 71); baby(d, lerp(x, -34, t), 55, f, { kind: k, walk: t > 0, up: f < 48 && (f + i * 6) % 12 < 6 ? 2 : 0, open: f < 48 }); }); if (f > 10 && f < 56) hearts(d, f, -2, 40, 3, 12, 12); } });

// easter eggs
const ship = (d, x, y, f = 0) => { const b = Math.sin(f / 5); part(d, l => poly(l, [[x - 12, y - 6 - b], [x - 8, y - 5], [x + 7, y - 5], [x + 12, y - 8 + b], [x + 8, y + .9], [x - 8, y + .9]]), WOOD, { tidy: false }); for (const [i, h] of [[-5, 13], [3, 17]]) { line(d, x + i, y - 5, x + i, y - 5 - h, WOOD[0]); part(d, l => blob(l, [[x + i - 4, y - 3 - h], [x + i + 4, y - 3 - h], [x + i + 5, y - 9], [x + i, y - 8], [x + i - 5, y - 9]]), FUR, { tidy: false }); } rect(d, x + 3, y - 24, 3, 2, REDS[1]); for (const i of [-5, -1, 3]) put(d, x + i, y - 2, GOLD[1]); };
add('dick', EGG, 'Call him Ishmael', { len: 144, once: 1, keep: 1, pose: f => { const k = bump(f, 4, 12, 120, 134); return { track: 0, face: keys(f, [2, .42], [14, 1], [30, 1], [70, .2], [100, -.6], [132, .42]), dy: 0, lean: 3 * wave(f, 1) * k, sp: .4 * bump(f, 60, 64, 72, 80), eye: f > 40 && f < 56 ? 'half' : f > 60 && f < 80 ? 'happy' : 'open', ly: f > 30 && f < 110 ? -1 : 0, tail: 10 * wave(f, 1), noshadow: k > .3 }; }, post: (d, f) => { const k = ramp(f, 2, 12) * (1 - ramp(f, 132, 143)); if (k <= 0) return d; for (let x = 1; x < W - 1; x++) { const e = Math.min(1, x / 10, (W - x) / 10), y = Math.round(56 - 7 * k * e + Math.sin((x + f * 1.2) / 5) * 1.2 * k) + OY; for (let q = y; q <= FLOOR + OY + 1; q++) d[q * W + x] = q === y ? FOAM : (q - y > 3 ? SEA[0] : SEA[1]); } const sx = keys(f, [12, -26], [58, 0], [80, 8], [128, 98]), t = layer(), lift = 26 * bump(f, 58, 76, 88, 108); if (f > 10 && f < 132) ship(t, sx, 49 - lift, f); const s = layer(); if (f > 40 && f < 60) { const a = Math.sin(f) > 0 ? 1 : 0; rect(s, sx + 9, 38 - lift, 2, 3, INK); rect(s, sx + 9 - a * 2, 37 - lift - a, 3, 1, INK); } for (let i = 0; i < d.length; i++) { if (t[i] && (d[i] === undefined || true) && !(d[i] === FOAM || d[i] === SEA[1] || d[i] === SEA[0]) ) d[i] = t[i]; if (s[i]) d[i] = s[i]; } return d; } });
add('ship', EGG, 'So that is where it went', { len: 128, once: 1, keep: 1, pose: f => { const a = bump(f, 6, 26, 30, 33), s = bump(f, 32, 35, 48, 56); return { fat: .1 * a + .03 * (a > .5 ? Math.sin(f * 2) : 0), lean: 6 * a, mouth: 1.6 * s, sq: .06 * s, dx: 5 * bump(f, 32, 36, 60, 80), tail: 24 * s - 14 * a, eye: f > 10 && f < 46 ? 'shut' : f > 46 && f < 100 ? 'wide' : 'calm' }; }, held: (d, f) => { if (f > 32 && f < 48) { const t = go(f, 32, 47); ship(d, lerp(44, -2, t), lerp(56, 52, arc(t)) , f); } }, fx: (d, f) => { if (f >= 48 && f < 118) { const x = keys(f, [48, -2], [60, -4], [100, -4], [118, -34]); ship(d, x, 55, f); } if (f > 34 && f < 50) splash(d, f - 34, 6, 16, 10); } });
add('jonah', EGG, 'Somebody lives in there', { len: 128, once: 1, keep: 1, pose: f => { const k = bump(f, 6, 18, 100, 114); return { mouth: 1.6 * k, lean: 3 * k, face: 1, eye: f > 30 && f < 90 ? 'half' : k > .3 ? 'shut' : 'calm', tail: 5 * wave(f, 1) }; }, held: (d, f) => { const k = bump(f, 14, 24, 92, 102); if (k < .2) return; const g = f % 8 < 4 ? 1 : 0; ell(d, 26, 48, 7 + g, 5, '#a8562e'); ell(d, 26, 48.5, 5, 3.6, '#e09a4a'); rect(d, 22, 52, 9, 1, WOOD[0]); rect(d, 23, 47, 2, 5, INK); rect(d, 23, 45, 2, 2, '#ffd9b0'); if (f > 50 && f < 78 && f % 8 < 4) rect(d, 21, 45, 2, 1, INK); else rect(d, 21, 48, 2, 1, INK); rect(d, 28, 49, 1, 3, PAPER); rect(d, 28, 47 - g * 0, 1, 2, f % 6 < 3 ? '#ffe08a' : '#ffb545'); }, fx: (d, f) => { if (f > 48 && f < 82) shout(d, 0, 28, 'SHUT!', Math.min(ramp(f, 48, 52), 1 - ramp(f, 76, 82)), '#ffd166'); } });
const pot = (d, x, y, a = 0) => inFrame(x, y, a, 0, 0, () => { for (const [i, c] of [[-3, '#ff9db0'], [0, '#b496f5'], [3, '#ff6b8a']]) { line(d, i, -2, i, -6, '#46b06a'); rect(d, i - 1, -8 - (i ? 0 : 1), 3, 3, c); put(d, i, -7 - (i ? 0 : 1), GOLD[1]); } part(d, l => poly(l, [[-5, -2], [6, -2], [4, 5.9], [-3, 5.9]]), ['#a8562e', '#d97b45', '#f2a878'], { tidy: false }); });
add('petunia', EGG, 'Oh no, not again', { len: 128, once: 1, keep: 1, pose: f => { const u = go(f, 2, 16), k = u * (1 - ramp(f, 88, 94)); if (f < 94) return { dy: -12 * k, rot: .22 * k + .05 * wave(f, 2) * k, tail: -30 * k + 8 * wave(f, 4) * k, ...pose(WIDEUP, k * (.8 + .2 * wave(f, 6))), eye: f < 14 ? 'open' : f < 60 ? 'open' : 'wide', lx: f > 30 && f < 60 ? flip(f, 12) : 0, ly: f > 60 ? 1 : 0, mouth: f > 74 ? .5 : 0, noshadow: k > .2 }; const q = go(f, 93, 97) * (1 - go(f, 104, 120)); return { sq: .36 * q, tail: 48 * q, eye: f < 110 ? 'x' : 'calm' }; }, bg: (d, f) => { if (f < 10 || f > 92) return; for (let i = 0; i < 9; i++) { const y = 58 - ((f * 4 + i * 23) % 82), x = -13 + (i * 37 % 96); if (y > -19) line(d, x, y, x, Math.min(58, y + 6), '#cfc8ff88'); } }, fx: (d, f) => { const x = -4; if (f > 14 && f < 92) pot(d, x, keys(f, [14, -30], [32, 26 + 0], [80, 28], [92, 50]) + 2 * wave(f, 1), .15 * wave(f, 2)); if (f >= 92) { const q = ramp(f, 104, 124) ** 1.5; pot(d, x - 26 * q, 50 - Math.abs(Math.sin(q * 9)), -5 * q); } dust(d, f - 93, 38, 22); } });
const cliff = (d, k) => grow(d, k, 38, 56, l => part(l, m => blob(m, [[8, 57], [14, 50], [22, 48], [30, 45], [38, 46], [46, 44], [54, 49], [62, 50], [68, 57]]), ['#4a4d5e', '#6b6f84', '#979cb3'], { n: 2 }));
add('leap', EGG, 'Free at last', { len: 112, once: 1, keep: 1, pose: f => { const j = ramp(f, 24, 74), u = f > 24 && f < 74, a = u ? arc(j) : 0, x = f < 24 ? 11 * go(f, 4, 20) : f < 74 ? lerp(11, -24, j) : -24 * (1 - go(f, 82, 104)); return { dx: x - 9 * bump(f, 8, 18, 28, 40), dy: -30 * a, rot: u ? lerp(.8, -.8, j) * Math.min(1, a * 3) : 0, tail: u ? 30 * Math.cos(j * Math.PI) : 6 * wave(f, 3), sq: .15 * (bump(f, 18, 22, 23, 25) + bump(f, 74, 76, 78, 84)), ...pose(WIDEUP, a), eye: u ? 'happy' : 'calm', smile: 1 }; }, bg: (d, f) => { const k = bump(f, 0, 12, 90, 108); if (k > .05) { for (let i = 0; i < 9; i++) raw(d, -8 + i * 11, 6 + (i * 7 % 15), '#ffe08a'); cliff(d, k); } }, fx: (d, f) => { const k = bump(f, 6, 14, 88, 102), up = bump(f, 26, 34, 66, 76); if (k > .1) grow(d, k, 21, 46, l => { baby(l, 21, 45, f, { kind: 4, shut: up > .5 }); if (up > .3) part(l, m => rect(m, 15, 45 - 4 - 7 * up, 2, 6 * up + 2), BABIES[4][0], { tidy: false }); }); splash(d, f - 24, 50, 12, 9); splash(d, f - 74, 12, 16, 12); } });
const bird = (d, x, y, f, c) => { const u = f % 6 < 3; part(d, l => { ell(l, x, y, 2.6, 2); rect(l, x + 2, y - 1, 3, 2); if (u) poly(l, [[x, y], [x + 3, y - 5], [x + 3, y]]); else poly(l, [[x, y], [x + 3, y + 5], [x + 3, y]]); }, c, { tidy: false }); rect(d, x - 5, y, 2, 1, GOLD[1]); put(d, x - 2, y - 1, INK); };
add('birds', EGG, 'Over capacity', { len: 144, once: 1, keep: 1, pose: f => { const k = go(f, 34, 56) * (1 - go(f, 104, 122)); return { dy: -14 * k + (k > .9 ? Math.round(wave(f, 2)) : 0), sq: .1 * k + .08 * bump(f, 122, 124, 126, 134), tail: 26 * k, n1y: -2 * k, eye: k > .3 ? 'happy' : f > 16 && f < 36 ? 'open' : 'calm', smile: 1, ly: f > 16 && f < 34 ? -1 : 0, noshadow: k > .1 }; }, fx: (d, f, P) => { const C = [['#d9702b', '#ff9d4d', '#ffd09a'], ['#b8344a', '#f0616a', '#ffb0ac'], ['#d9702b', '#ff9d4d', '#ffd09a'], ['#2c7a4b', '#46b06a', '#8fdc95']], up = -30 * (1 - go(f, 4, 26)) - 34 * go(f, 122, 142), dy = P.dy; [[12, 2], [28, -6], [46, -5], [62, 3]].forEach(([x, y], i) => { const by = y + 12 + dy + up + Math.round(Math.sin(f / 4 + i) * .8); if (f > 26 && f < 122) { const [bx, b2] = [[20, 40], [29, 28], [45, 28], [57, 42]][i]; line(d, x + 1, by + 3, bx, b2 + dy, '#e8d9b0'); } bird(d, x, by, f + i * 2, C[i]); }); } });
add('balloon', EGG, 'Too much air', { len: 144, once: 1, keep: 1, pose: f => { const k = go(f, 6, 40) * (1 - go(f, 84, 92)), up = go(f, 34, 66); if (f < 84) return { fat: .3 * k, dy: -16 * up, rot: .1 * wave(f, 1) * up, tail: -14 * k, n1y: -8 * k, n1x: 4 * k, n2x: -6 * k, n2y: -8 * k, eye: f > 34 ? 'wide' : 'shut', mouth: 0, noshadow: up > .1, lx: flip(f, 12), ly: up > .4 ? 1 : 0 }; const j = ramp(f, 84, 116), a = TAU * 2 * ease(j); if (f < 116) return { fat: .3 * (1 - go(f, 84, 104)), dx: 18 * Math.sin(j * TAU * 1.5) * (1 - j * .75) * Math.min(1, j * 5) - 9 * Math.max(0, Math.cos(a)) * arc(Math.min(1, .15 + j * .85)), dy: lerp(-16, 0, j * j) + 16 * Math.max(0, Math.sin(a)) * (1 - j) - 11 * Math.max(0, -Math.sin(a)) - 6 * Math.abs(Math.sin(j * 9)) * (1 - j), rot: -a, mouth: .5 * (1 - j), tail: lerp(-14, 0, j), n1y: -8 * (1 - j), n2y: -8 * (1 - j), eye: 'x', noshadow: 1 }; const q = go(f, 115, 119) * (1 - go(f, 122, 138)); return { sq: .3 * q, tail: 40 * q, eye: f < 128 ? 'x' : 'calm' }; }, fx: (d, f, P) => { if (f > 84 && f < 112) for (let i = 0; i < 5; i++) { const t = f - i * 1.5; ell(d, 38 + P.dx + 14 * Math.cos(f * .5 + i), 42 + P.dy + 8 * Math.sin(f * .5 + i), 1.6 - i * .2, 1.6 - i * .2, '#cfc8ff'); } dust(d, f - 116, 38, 20); } });
const BOW = ['#ff6b7d', '#ff9d4d', '#ffd166', '#4fd18b', '#6cc4ec', '#b496f5'];
add('rainbow', EGG, 'An old favourite', { len: 128, once: 1, keep: 1, pose: f => { const k = bump(f, 4, 16, 104, 122), s = Math.floor(f / 4) % 2; return { dy: -12 * k + (k > .9 ? -s * 2 : 0), tail: 26 * k + 12 * (s ? 1 : -1) * k, n1y: -6 * k * s, n2y: -6 * k * (1 - s), n2x: -4 * k, rot: 0, eye: k > .4 ? 'happy' : 'calm', smile: 1, noshadow: k > .1 }; }, bg: (d, f, P) => { const n = Math.round(46 * bump(f, 14, 34, 90, 112)); for (let x = 0; x < n; x++) for (let i = 0; i < 6; i++) { const w = Math.floor((x + f) / 6) % 2; rect(d, 88 - 0 - x, 28 + P.dy + 6 + i * 2 + w, 1, 2, BOW[i]); } if (f > 14 && f < 110) for (let i = 0; i < 6; i++) { const x = ((f * 3 + i * 27) % 108) - 20, y = [-12, 2, 50, 14, -4, 40][i]; star(d, x, y, (f + i * 3) % 12 < 6 ? 2 : 1, WHITE); } }, fx: (d, f) => { if (f > 20 && f < 104) notes(d, f, 6, 20, 2); } });
add('caught', EGG, 'It was this big', { len: 128, once: 1, keep: 1, pose: f => { const p = f > 28 && f < 62, s = p ? Math.sin(f * .7) * bump(f, 28, 32, 57, 61) : 0, l = bump(f, 72, 78, 108, 118); return { n2x: -8 * bump(f, 6, 14, 64, 72) - 6 * l, n2y: -10 * bump(f, 6, 14, 64, 72) - 11 * l, n1x: 4 * l, n1y: -14 * l, dx: (1 + 2 * s) * bump(f, 26, 30, 58, 62), lean: 6 * bump(f, 26, 30, 58, 62) + 3 * s + 5 * l, tail: 16 * s, face: REST.face * (1 - .9 * l), eye: p ? 'mad' : l > .4 ? 'happy' : f > 20 && f < 28 ? 'wide' : 'calm', mouth: .5 * (bump(f, 2, 5, 9, 14) + bump(f, 60, 64, 67, 72)), smile: 1 }; }, bg: (d, f) => pool(d, -4, 11, bump(f, 0, 10, 112, 124)), fx: (d, f, P) => { const k = bump(f, 4, 12, 62, 70); if (k > .1) { const [x, y] = spot(P, () => { const [a, b] = B(P, 22.6, 48); return [a - 11, b - 6]; }), b = f > 28 && f < 62 ? 3 : 0; line(d, x + 3, y + 3, x - 3 * k, y - 12 * k + b, WOOD[1], 2); if (f < 62) line(d, x - 3 * k, y - 12 * k + b, -4 + (b ? 2 * Math.sin(f) : 0), 54, '#dcd8f0'); if (b) splash(d, f % 10 * 1.6, -4, 7, 5); } const t = ramp(f, 62, 76); if (f > 61 && f < 116) { const x = lerp(-4, 4, t), y = lerp(54, 55, t) - 22 * arc(t); inFrame(x, y, t < 1 ? t * TAU : 0, 0, 0, () => { part(d, l => { ell(l, 0, -1, 2.4, 1.6); rect(l, 2, -2, 2, 3); }, GOLD, { tidy: false }); put(d, -1, -1, INK); }); } splash(d, f - 62, -4, 10, 8); } });
add('orchestra', EGG, 'The deepest voice', { len: 128, once: 1, keep: 1, pose: f => { const b = bump(f, 0, 10, 116, 127), g = bump(f, 40, 48, 98, 108); return { ...breathe(f), lean: 9 * g + 2 * b, mouth: (.6 + .25 * wave(f, 5)) * g, n2x: -7 * g, n2y: (-10 - 3 * wave(f, 3)) * g, n1x: 4 * g, n1y: -12 * g, tail: -10 * g, eye: f > 20 && f < 106 ? 'shut' : 'calm' }; }, bg: (d, f) => { const k = bump(f, 4, 16, 108, 122); if (k > .05) for (let y = -19; y < 55; y++) { const w = 6 + (y + 19) * .34; for (let x = Math.round(38 - w * k); x <= 38 + w * k; x++) if ((x + y) % 2) raw(d, x, y, '#ffe9a088'); } }, fx: (d, f, P) => { const k = bump(f, 8, 16, 112, 122); if (k > .2) { const [x, y] = spot(P, () => { const p = turned(P, 42 * clamp((P.face - .5) * 2), 51 + 2 * clamp((P.face - .5) * 2), 19); return [p[0] + 5, p[1]]; }); grow(d, k, x, y, l => { part(l, m => { poly(m, [[x, y], [x - 5, y - 3], [x - 5, y + 3]]); poly(m, [[x, y], [x + 5, y - 3], [x + 5, y + 3]]); }, REDS, { tidy: false }); }); } if (f > 44 && f < 104) { lines(d, P, f); notes(d, f, 4, 26, 3); } if (f > 104) for (let i = 0; i < 5; i++) { const t = f - 104 - i * 2; if (t > 0 && t < 20) { const x = -8 + i * 8, y = Math.min(55, -10 + t * 5); rect(d, x, y - 2, 2, 2, '#ff4d6d'); put(d, x, y, '#46b06a'); } } } });

// more easter eggs
const BOXES = [[-11, 0, 0], [0, 0, 1], [11, 0, 2], [-5, 1, 3], [6, 1, 4], [0, 2, 5]], PAINTS = [['#a81b2c', '#d62f3f', '#f0616a'], ['#c98a1b', '#ffc94d', '#ffe9a0'], ['#2c7a4b', '#46b06a', '#8fdc95'], ['#5a3fa8', '#8b62e0', '#b496f5'], ['#c65f22', '#ff9d4d', '#ffd09a'], ['#8a8fa8', '#dfe3f0', '#ffffff']];
const container = (d, x, y, c) => { part(d, l => rect(l, x - 5, y - 6, 10, 6), PAINTS[c], { tidy: false }); for (const i of [-3, -1, 1, 3]) rect(d, x + i, y - 5, 1, 4, PAINTS[c][0]); };
add('containers', EGG, 'It works on his back', { len: 144, once: 1, keep: 1, pose: f => { const hit = BOXES.reduce((a, _, i) => a + bump(f, 15 + i * 11, 17 + i * 11, 18 + i * 11, 23 + i * 11), 0), h = bump(f, 84, 90, 104, 112), up = bump(f, 114, 118, 120, 126); return { sq: .07 * hit + .02 * go(f, 70, 74) * (1 - go(f, 112, 118)), tail: 8 * hit + 12 * wave(f, 3) * h, ly: f > 6 && f < 74 || f > 112 && f < 134 ? -1 : 0, face: REST.face * (1 - h), eye: hit > .5 ? 'shut' : h > .4 ? 'happy' : f > 60 && f < 84 ? 'half' : 'open', smile: h > .4, lean: -3 * up }; }, fx: (d, f, P, o) => {
  const [c1, c0] = crown(P), cx = c1 + 5, y0 = c0 + 2 - onHat(o), away = go(f, 112, 136);
  BOXES.forEach(([x, r, c], i) => { const t = ramp(f, 2 + i * 11, 16 + i * 11), rest = y0 - r * 7 + (r ? 0 : Math.abs(x) * .16), sway = r * 1.4 * wave(f, 3) * bump(f, 86, 92, 100, 108), y = lerp(-26, rest, ease(t)) - 60 * away; if (t <= 0 || y < -24) return; if (t < 1 || away > 0) { line(d, cx + x, y - 7, cx + x, -20, '#6f6a86'); rect(d, cx + x - 1, y - 9, 3, 2, GOLD[1]); } container(d, cx + x + sway, y, c); });
} });
/* the blocks: [columns and rows], falling into the well left of him */
const BLOCKS = [[[0, 0], [1, 0], [2, 0], [2, 1]], [[6, 0], [5, 0], [4, 0], [4, 1]], [[0, 1], [1, 1], [0, 2], [1, 2]], [[5, 1], [6, 1], [5, 2], [6, 2]], [[2, 2], [2, 3], [1, 3], [0, 3]], [[4, 2], [4, 3], [5, 3], [6, 3]], [[3, 0], [3, 1], [3, 2], [3, 3]]], TINTS = [['#ff9d4d', '#c65f22'], ['#6c8cff', '#3546c4'], ['#ffd166', '#c98a1b'], ['#ff6b7d', '#a81b2c'], ['#b496f5', '#5a3fa8'], ['#4fd18b', '#2c7a4b'], ['#8fe6ff', '#3a9fc9']];
add('blocks', EGG, 'The long one', { len: 152, once: 1, keep: 1, pose: f => { const wait = f > 84 && f < 100, joy = bump(f, 116, 120, 136, 146); return { face: .6 * bump(f, 2, 10, 118, 128) + REST.face * (1 - bump(f, 2, 10, 118, 128)), dx: 3 * bump(f, 2, 10, 120, 130), ly: f > 6 && f < 114 ? (f % 13 < 7 ? -1 : 1) : 0, eye: joy > .3 ? 'happy' : wait ? 'half' : f > 100 && f < 116 ? 'wide' : 'open', smile: joy > .3, dy: 0, sq: -.05 * joy * Math.abs(wave(f, 3)), tail: 14 * wave(f, 3) * joy }; }, bg: (d, f) => {
  if (f > 124) return; const gone = ramp(f, 116, 124);
  BLOCKS.forEach((cells, i) => { const land = i < 6 ? 18 + i * 12 : 112, t = land - f, drop = Math.max(0, Math.ceil(t / 2) * 2) * 6; if (t > 13) return; for (const [c, r] of cells) { const x = -15 + c * 4, y = 52 - r * 4 - drop; if (gone && (c < gone * 4 || c > 6 - gone * 4)) continue; const lit = f > 112 && f % 4 < 2; if (y < -20) continue; rect(d, x, y, 4, 4, lit ? WHITE : TINTS[i][1]); rect(d, x, y, 3, 3, lit ? WHITE : TINTS[i][0]); if (!lit) put(d, x, y, WHITE); } });
}, fx: (d, f) => { if (f > 116 && f < 146) twinkle(d, f - 116, [[-8, 40, 0], [4, 46, 4], [10, 36, 10]]); } });
const tower = (d, x, w, h, f, c = 0) => { part(d, l => { rect(l, x, 56 - h, w, h); if (c) rect(l, x + 2, 53 - h, w - 4, 3); }, [['#4a4d6e', '#696d96', '#8f93bd'], ['#5c4a6e', '#846a96', '#ae93bd'], ['#46606e', '#64879a', '#93b3c4']][c], { tidy: false }); for (let y = 59 - h; y < 53; y += 4) for (let q = x + 2; q < x + w - 2; q += 3) rect(d, q, y, 1, 2, hash(q * 7 + y) > .35 ? '#ffe08a' : '#33364e'); };
const CITY = [[-14, 9, 25, 1], [-3, 8, 17, 0], [7, 7, 12, 2]];
add('kaiju', EGG, 'Big in the city', { len: 152, once: 1, keep: 1, pose: f => { const k = bump(f, 16, 28, 124, 138), r = bump(f, 34, 38, 52, 58), b = bump(f, 72, 78, 100, 106), st = bump(f, 20, 22, 23, 27) + bump(f, 28, 30, 31, 35); return { face: lerp(REST.face, 1, Math.max(r, b)), dx: 5 * k, lean: 11 * r + 4 * b + 4 * k, sq: .08 * st, tail: 16 * wave(f, 2) * k, n2x: -5 * k, n2y: -9 * k, mouth: 1.1 * r + .75 * b, eye: k > .3 ? (f > 108 && f < 126 ? 'calm' : 'mad') : 'calm' }; }, bg: (d, f) => {
  const up = go(f, 0, 14);
  CITY.forEach(([x, w, h, c], i) => { const fall = ramp(f, 80 + (2 - i) * 7, 92 + (2 - i) * 7), n = Math.round(h * up * (1 - fall)) , j = fall > 0 && fall < 1 ? (f % 2 ? 1 : -1) : 0; if (n > 3) tower(d, x + j, w, n, f, c); });
}, fx: (d, f, P) => {
  const [x, y] = tip(P), b = bump(f, 72, 76, 100, 104); if (f > 36 && f < 56) lines(d, P, f);
  if (b > .1) { const X = -15, Y = lerp(52, 38, ramp(f, 76, 98)); for (let i = 0; i <= 28; i++) { const t = i / 28, w = (1.5 + 3 * t) * b + .6 * Math.sin(i + f * 2); ell(d, lerp(x + 3, X, t), lerp(y, Y, t), w, w, '#5bb8ff'); } for (let i = 0; i <= 28; i++) { const t = i / 28; ell(d, lerp(x + 3, X, t), lerp(y, Y, t), (.7 + 1.6 * t) * b, (.7 + 1.6 * t) * b, WHITE); } }
  CITY.forEach(([a, w], i) => { const k = f - 80 - (2 - i) * 7; if (k > 0 && k < 18) for (const j of [-1, 0, 1]) ell(d, a + w / 2 + j * (3 + k * .3), 53 - k * .4 - (j ? 0 : 3), 3.2 - k * .16, 3 - k * .15, '#a59fae'); });
  const h = bump(f, 14, 26, 108, 130); if (h > 0) { const hx = f < 70 ? lerp(-32, 6, go(f, 14, 34)) + 4 * wave(f, 1) : lerp(6, -36, go(f, 104, 128)), hy = 14 + 3 * wave(f, 1.5) + (f > 38 && f < 56 ? -4 : 0); part(d, l => { ell(l, hx, hy, 4, 2.6); rect(l, hx + 3, hy - 1, 6, 1); rect(l, hx + 8, hy - 3, 1, 3); }, GREEN, { tidy: false }); rect(d, hx - 3, hy - 1, 2, 2, '#bfe9ff'); rect(d, hx - (f % 4 < 2 ? 6 : 3), hy - 5, f % 4 < 2 ? 13 : 7, 1, '#dcd8f0'); }
} });
const dory = (d, x, y, f, o = {}) => inFrame(x, y, o.a || 0, 0, 0, () => { const t = f % 6 < 3 ? 1 : 0, m = o.left ? -1 : 1, box = (l, a, b, w, h, c) => rect(l, m > 0 ? a : -a - w + 1, b, w, h, c); part(d, l => { ell(l, 0, 0, 5, 3.6); }, ['#23399e', '#3f63f2', '#86a4ff'], { tidy: false }); part(d, l => poly(l, [[-4 * m, 0], [-9 * m, -3 - t], [-9 * m, 4 + t]]), GOLD, { tidy: false }); box(d, -2, 0, 4, 1, INK); box(d, 2, -2, 2, 2, WHITE); box(d, 3, -1, 1, 1, INK); if (o.open) ell(d, 5 * m, 1.4, 1.2 + o.open, 1 + o.open, '#7b2340'); });
add('fluent', EGG, 'Somebody speaks whale', { len: 160, once: 1, keep: 1, pose: f => { const g = bump(f, 72, 80, 86, 92), s = bump(f, 104, 110, 124, 134); return { lean: 4 * g, dx: -2 * g, mouth: 1.2 * g + .25 * bump(f, 140, 143, 148, 153), sp: s, fat: .07 * bump(f, 92, 98, 102, 106), tail: -14 * s, eye: f < 28 ? 'calm' : f < 46 ? 'open' : f < 70 ? 'half' : f > 90 && f < 104 ? 'shut' : s > .3 ? 'happy' : f < 90 ? 'open' : 'calm', n1y: 0 }; }, held: (d, f) => { if (f > 76 && f < 93) { const t = go(f, 74, 90); dory(d, lerp(2, 30, t), lerp(45, 49, t), f); } }, fx: (d, f, P) => {
  if (f < 77) { const x = keys(f, [2, -26], [26, 1], [70, 1], [90, 28]), y = 44 + 1.5 * wave(f, 2); dory(d, x, y, f, { open: f > 30 && f < 66 && f % 18 < 11 ? 1 : 0 }); if (f > 30 && f < 66) for (let i = 0; i < 3; i++) { const r = ((f + i * 6) % 18) * .55; if (r > 1.5) for (let a = -4; a <= 4; a++) raw(d, x + 6 + r * Math.cos(a * .2), y + 1 + (r + 1) * Math.sin(a * .2), '#ffd166'); } }
  if (f > 106 && f < 158) { const [jx, jy] = jetTop(P), k = f - 124, x = k < 0 ? jx : jx - k * 2.3, y = k < 0 ? jy - 1 + wave(f, 4) : jy - 1 - 1.5 * k + .11 * k * k; if (x > -26 && y < 60) dory(d, x, y, f, { a: k < 0 ? .3 * wave(f, 4) : lerp(.5, -.8, ramp(k, 0, 22)), open: k < 0 ? 1 : 0, left: k >= 0 }); }
} });
ITEMS.letter = (d, x, y, k = 1) => { const h = Math.max(3, Math.round(17 * k)), w = Math.round(5 + 3 * (1 - k)); part(d, l => { rect(l, x - w / 2, y - h + 1, w, h); rect(l, x - w / 2 - 2, y - Math.min(3, h) + 1, w + 4, Math.min(3, h)); rect(l, x - w / 2 - 2, y - h + 1, w + 4, Math.min(3, h)); }, ['#c9cbe6', '#ffffff', '#ffffff'], { tidy: false }); };
add('letter', EGG, 'He used to be a lamp', { len: 144, once: 1, item: 'letter', at: [8, 55], pose: f => {
  const hop = (a, b) => (f > a && f < b ? arc(ramp(f, a, b)) : 0), h = hop(14, 24), i = hop(30, 42), n = [66, 74, 82].map(a => hop(a, a + 7)).reduce((a, b) => a + b), b = hop(112, 126), c = bump(f, 8, 12, 13, 16) + bump(f, 24, 26, 27, 32) + bump(f, 60, 64, 65, 67) + bump(f, 106, 110, 111, 114) + bump(f, 126, 128, 129, 134), on = go(f, 31, 41) * (1 - go(f, 113, 125)), look = bump(f, 88, 94, 104, 110);
  return { dx: 6 * go(f, 14, 24) * (1 - go(f, 30, 40)) - 28 * on, dy: -9 * h - 22 * i - 5 * n - 16 * b - 16 * on * (f < 42 ? 0 : 1 - ramp(f, 42, 88) * .86), sq: .13 * c, rot: .12 * (h + i) - .1 * b, tail: 16 * (h + i + b) - 10 * c + 8 * n, face: REST.face * (1 - look) , eye: look > .4 ? 'open' : f < 60 ? 'open' : n ? 'happy' : 'calm', ly: f < 30 ? 1 : 0, noshadow: on > .3 || h > .3 || b > .3 };
}, bg: (d, f) => { const k = f < 42 ? 1 : f < 88 ? 1 - .86 * ramp(f, 42, 88) + .08 * Math.abs(Math.sin(f * .4)) * (1 - ramp(f, 80, 88)) : f < 116 ? .14 : lerp(.14, 1, snap(ramp(f, 116, 130))); ITEMS.letter(d, 8, 55, k); }, fx: (d, f) => dust(d, f - 125, 38, 18) });

add('crane', EGG, 'One move', { len: 144, once: 1, keep: 1, pose: f => { const k = go(f, 10, 30) * (1 - go(f, 108, 126)), j = bump(f, 70, 74, 78, 84), a = 1.28 * k, w = f > 30 && f < 68 ? wave(f, 1) : 0; return { rot: a + .04 * w * k - .5 * j, dy: (k ? settle(a) * .55 : 0) - 6 * k - 12 * j, dx: 4 * k - 6 * j, tail: -48 * k + 86 * j, fluke: 0, n1x: 4 * k, n1y: (-15 + 2 * w) * k, n2x: -7 * k, n2y: (-14 - 2 * w) * k, face: REST.face, eye: f > 34 && f < 60 ? 'shut' : j > .2 ? 'mad' : k > .3 ? 'open' : 'calm', mouth: .5 * j, noshadow: 0 }; }, bg: (d, f) => { const k = bump(f, 4, 20, 116, 132); if (k > .05) { const y = 60 - 34 * k; for (let v = -18; v < 56; v++) { const w = Math.sqrt(Math.max(0, 22 * 22 - (v - y) ** 2)); if (w && !(v > y + 2 && (v - Math.round(y)) % 4 === 0)) rect(d, Math.round(37 - w), v, Math.round(w * 2), 1, v < y - 6 ? '#ffd166' : v < y + 6 ? '#ff9d4d' : '#ff7a5c'); } } }, fx: (d, f) => { const k = f - 73; if (k >= 0 && k < 7) for (let i = 0; i < 6; i++) { const a = Math.PI * (.8 + i * .13); line(d, 26 + Math.cos(a) * (9 + k), 44 + Math.sin(a) * (7 + k), 26 + Math.cos(a) * (13 + k * 1.6), 44 + Math.sin(a) * (11 + k * 1.4), WHITE); } dust(d, f - 84, 38, 14); dust(d, f - 122, 38, 18); } });
const busSign = (d, k) => { const h = 50 * k; if (h < 3) return; part(d, l => rect(l, 80, 56 - h, 2, h), ['#5f6480', '#8a90ad'], { tidy: false }); if (k > .5) { part(d, l => rect(l, 75, 54 - h, 12, 10), BLUE, { tidy: false }); rect(d, 77, 56 - h, 8, 5, WHITE); rect(d, 78, 57 - h, 6, 1, INK); rect(d, 78, 61 - h, 2, 1, WHITE); rect(d, 82, 61 - h, 2, 1, WHITE); } };
add('busstop', EGG, 'The night bus is late', { len: 176, once: 1, keep: 1, pose: f => { const j = f > 84 && f < 98 ? arc(ramp(f, 84, 98)) : 0, c = bump(f, 76, 82, 83, 85) + bump(f, 97, 99, 101, 108), w = f > 46 && f < 84; return { ...breathe(f), face: keys(f, [16, .42], [28, .1], [66, .1], [110, .1], [124, .7], [150, .7], [166, .42]), dy: -13 * j, sq: .16 * c, tail: 20 * j - 8 * c, ly: w && f % 16 < 8 ? -1 : 0, eye: f > 84 && f < 100 ? 'happy' : f > 100 && f < 118 ? 'wide' : w ? 'open' : 'calm', smile: f > 98 && f < 118, noshadow: j > .3 }; }, bg: (d, f) => {
  busSign(d, bump(f, 0, 12, 160, 174)); const lit = bump(f, 122, 134, 146, 158); if (lit > .05) { const x = -16; for (let i = 0; i < 40 * lit; i++) { const h = 3 + i * .35; for (let y = Math.round(44 - h / 2); y < 44 + h; y++) if ((x + i + y) % 2 && y < 56) raw(d, x + i, y, '#ffe9a088'); } }
}, fx: (d, f, P) => {
  const wet = bump(f, 6, 16, 146, 162), big = f > 98 && f < 112, x = keys(f, [8, -28], [34, 3], [148, 3], [172, -30]), [cx, cy] = crown(P), up = f > 98 && f < 110 ? Math.round(6 * arc(ramp(f, 98, 110))) : 0;
  if (wet > .1) for (let i = 0; i < (big ? 34 : 14) * wet; i++) { const px = -15 + (i * 37 % 101), t = (f * (big ? 5 : 2.6) + i * 19) % 78, y = t - 20, roof = px > x - 10 && px < x + 10 ? 36 - up : px > 20 && px < 60 ? cy + P.dy * 0 + Math.abs(px - 40) * .3 : 55; if (y < roof) { raw(d, px, y, '#8fd6ff'); raw(d, px, y + 1, '#5b9bec'); if (big) raw(d, px, y + 2, '#5b9bec'); } else if (y < roof + 3) { raw(d, px - 1, roof - 1, '#a9e0ff'); raw(d, px + 1, roof - 1, '#a9e0ff'); } }
  const walk = f < 34 || f > 148; mirrored(d, x, f < 148, l => { baby(l, x, 55, f, { kind: 0, walk, up, open: big, shut: f > 60 && f < 84 }); ITEMS.umbrella(l, x + 1, 50 - up); });
  if (f > 44 && f < 84 && f % 16 < 5) drop(d, cx - 1, cy - 5 + f % 16, '#8fd6ff');
} });
ITEMS.plate = (d, x, y, k = 1) => { part(d, l => poly(l, [[x - 7, y - 2], [x + 8, y - 2], [x + 5, y + .9], [x - 4, y + .9]]), FUR, { tidy: false }); if (k > .1) part(d, l => blob(l, [[x - 5, y - 2], [x - 3, y - 2 - 3 * k], [x, y - 2 - 5 * k], [x + 4, y - 2 - 3 * k], [x + 5, y - 2]]), ['#e0a83c', '#ffe08a', '#fff3c4'], { tidy: false }); if (k > .5) { ell(d, x, y - 7, 1.6, 1.4, '#d9603f'); } };
add('noodle', EGG, 'One noodle for two', { len: 146, once: 1, item: 'plate', at: [4, 55], pose: f => { const k = bump(f, 20, 28, 84, 98), n = go(f, 40, 76), kiss = bump(f, 74, 78, 84, 92); return { face: lerp(REST.face, .8, k), dx: -7 * n * (1 - go(f, 86, 100)), lean: -3 * k, mouth: 0, sq: .03 * Math.abs(wave(f, 4)) * k * (1 - kiss), eye: f < 40 ? 'calm' : f < 70 ? 'half' : f < 100 ? 'wide' : f < 134 ? 'happy' : 'calm', smile: f > 104 && f < 136, tail: 14 * wave(f, 3) * bump(f, 100, 106, 132, 142), lx: -1, ly: 0 }; }, bg: (d, f) => { const x = f < 104 ? keys(f, [2, -30], [26, -8], [40, -8], [76, -6]) : keys(f, [104, -6], [112, -6], [134, -32]); crab(d, x, 55, f < 28 || f > 110 ? f : 0, f > 80 && f < 112); }, fx: (d, f, P) => {
  ITEMS.plate(d, 4, 55, 1);
  if (f > 26 && f < 86) { const [mx, my] = tip(P), cx = keys(f, [26, -8], [40, -8], [76, -6]), n = go(f, 40, 76), sag = lerp(12, 1, n), k = ramp(f, 26, 38); for (let i = 0; i <= 26 * k; i++) { const t = i / 26; rect(d, lerp(mx + 1, cx + 2, t), lerp(my + 1, 51, t) - (4 + sag * .25) * arc(t), 2, 1, '#ffe08a'); } }
  const h = bump(f, 78, 82, 104, 116); if (h > .1) { grow(d, h, 5, 32, l => art(l, 1, 27, ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], { '#': '#ff6b8a' })); } if (f > 90 && f < 130) hearts(d, f, 8, 38, 2, 10, 14);
} });

ITEMS.thumper = (d, x, y, k = 0) => { part(d, l => rect(l, x, y - 17 - k, 2, 12), ['#6f6a86', '#a59fae'], { tidy: false }); part(d, l => rect(l, x - 2, y - 19 - k, 6, 4), GREY, { tidy: false }); part(d, l => rect(l, x - 2, y - 9, 6, 10), WOOD, { tidy: false }); rect(d, x - 1, y - 6, 4, 1, GOLD[1]); };
const DUNE = ['#b9783a', '#e6b06a', '#f8d9a2'];
add('dune', EGG, 'Walk without rhythm', { len: 216, once: 1, item: 'thumper', back: 'gone', at: [0, 55], pose: f => {
  if (f < 80) { const k = go(f, 20, 42); return { dy: 42 * k, rot: -.3 * bump(f, 20, 28, 34, 42), eye: f < 18 ? 'calm' : 'shut', ly: 1, noshadow: f > 4, tail: -20 * k }; }
  if (f > 154) { const k = 1 - go(f, 172, 186); return { dy: 42 * k, eye: f < 184 ? 'shut' : f < 204 ? 'happy' : 'calm', smile: f > 184 && f < 206, noshadow: 1, tail: 14 * k + 10 * wave(f, 3) * bump(f, 186, 190, 200, 206) }; }
  const u = f < 98 ? 34 - 40 * snap(ramp(f, 80, 96)) : lerp(-6, -7, go(f, 104, 116)), a = f < 104 ? 1.35 : 1.35 * (1 - go(f, 104, 118)), dive = go(f, 134, 153);
  return { dy: f < 104 ? u : lerp(-6, 0, go(f, 104, 118)) - 10 * bump(f, 104, 109, 110, 118) + 42 * dive, rot: a - .3 * bump(f, 134, 141, 146, 153), dx: -30, mouth: f < 98 ? 1.5 : 1.5 * (1 - go(f, 98, 103)) + .5 * bump(f, 122, 125, 128, 132), sq: .16 * bump(f, 116, 119, 120, 128), tail: f < 104 ? -60 : -60 * (1 - go(f, 104, 112)) + 26 * bump(f, 114, 118, 120, 128) - 20 * dive, face: f < 126 ? 1 : lerp(1, REST.face, go(f, 126, 134)), eye: f < 104 ? 'mad' : f < 122 ? 'shut' : 'calm', noshadow: 1 };
}, held: (d, f) => { if (f > 86 && f < 101) ITEMS.thumper(d, lerp(-1, 5, go(f, 92, 101)), 34 - 4 * ramp(f, 86, 92) + 10 * go(f, 92, 101)); }, post: (d, f) => {
  const k = go(f, 0, 14) * (1 - go(f, 194, 214)); if (k <= .02) return d; const mx = f < 100 ? keys(f, [36, 40], [52, 64], [80, 1]) : keys(f, [150, 8], [174, 40]), mh = 5 * (bump(f, 32, 40, 78, 84) + bump(f, 142, 150, 172, 178)), boom = f > 80 && f < 124 ? 1 : 0;
  for (let x = 1; x < W - 1; x++) { const q = x - OX, e = Math.min(1, x / 12, (W - x) / 12), top = 56 - 6 * k * e + .9 * Math.sin(q / 9) * k - mh * Math.exp(-(((q - mx) / 7) ** 2)) + boom * 3 * k * Math.exp(-(((q - 3) / 12) ** 2)), y = Math.round(top) + OY; for (let v = Math.min(y, FLOOR + OY + 2); v < H; v++) d[v * W + x] = v > FLOOR + OY + 1 ? undefined : v === y ? DUNE[2] : v - y < 3 ? DUNE[1] : (x * 7 + v * 3) % 11 ? DUNE[1] : DUNE[0]; }
  if (f < 86) ITEMS.thumper(d, 1, 56 - 6 * k + (f > 74 ? 2 * ramp(f, 74, 80) - 14 * ramp(f, 81, 86) : 0), f > 10 && f < 80 ? [5, 4, 3, 2, 1, 0, 0, 0][f % 8] : 0);
  if (f > 36 && f < 80 || f > 150 && f < 172) for (let i = 0; i < 4; i++) { const t = (f + i * 3) % 12; rect(d, mx + (f < 52 || f > 100 ? -1 : 1) * (3 + t * .8), 48 - 4 * arc(t / 12), 1, 1, DUNE[2]); }
  for (const s of [80, 116, 172]) for (let i = 0; i < 16; i++) { const t = (f - s - 2 * hash(i)) / (14 + 6 * hash(i + 3)); if (t > 0 && t < 1) rect(d, (s > 170 ? 40 : s > 100 ? 7 : 3) + (i - 7.5) * 1.6 + (i - 7.5) * 2.6 * t, 50 - (14 + 16 * hash(i + 9)) * arc(t), i % 3 ? 2 : 3, 2, DUNE[i % 3]); }
  return d;
} });

// somebody else's easter egg, taken over
/* squeezes the picture row by row towards a column: how wide at height y, 1 is as drawn. Rows it calls 0 are gone */
const squeeze = (d, cx, wide, tall = 1, foot = 0) => { if (tall < .99) { const e = layer(); for (let y = 0; y < H; y++) { const v = y - OY > foot ? y : Math.round(foot + OY - (foot + OY - y) / tall); if (v >= 0) for (let x = 0; x < W; x++) e[y * W + x] = d[v * W + x]; } d = e; } const n = layer(); for (let y = 0; y < H; y++) { const w = wide(y - OY); if (Math.abs(w) < .04) continue; if (w === 1) { for (let x = 0; x < W; x++) n[y * W + x] = d[y * W + x]; continue; } for (let x = 0; x < W; x++) { const q = Math.round(cx + OX + (x - cx - OX) / w); if (q >= 0 && q < W) n[y * W + x] = d[y * W + q]; } } return n; };
const DARK = ['#1d1b30', '#34314f', '#5c5a7d'];
ITEMS.magichat = (d, x, y) => { part(d, l => { poly(l, [[x - 7, y - 11], [x + 7, y - 11], [x + 6, y + .9], [x - 6, y + .9]]); rect(l, x - 10, y - 13, 21, 3); }, DARK, { tidy: false }); rect(d, x - 6, y - 9, 13, 2, REDS[1]); };
add('steal-magic', EGG, 'He is what comes out of the hat', { len: 144, once: 1, item: 'magichat', at: [2, 55], pose: f => {
  const into = go(f, 12, 26) * (1 - go(f, 106, 120)), up = bump(f, 10, 20, 24, 32) + (f > 102 && f < 122 ? arc(ramp(f, 102, 122)) : 0), stuck = f < 60 ? go(f, 27, 42) : f < 104 ? 1 - .62 * snap(ramp(f, 68, 76)) - .1 * Math.abs(Math.sin((f - 76) * .5)) * bump(f, 76, 78, 96, 102) : (1 - ramp(f, 103, 107)) * .38, ta = bump(f, 126, 130, 138, 143);
  return { dx: -36 * into, dy: -14 * into - 5 * up + 62 * stuck, rot: -1.45 * into, tail: 20 * into * (1 - ta) + (f > 70 && f < 104 ? 26 * Math.sin(f * .8) : 0), sq: .2 * bump(f, 118, 121, 122, 128), ...pose(WIDEUP, ta), eye: f < 12 ? 'open' : f < 60 ? 'wide' : f < 124 ? 'x' : 'happy', smile: ta > .4, noshadow: into > .1, ly: f < 12 ? 1 : 0 };
}, post: (d, f) => {
  const k = f > 16 && f < 118; let n = d; if (k) { const t = f < 60 ? go(f, 26, 32) : 1 - ramp(f, 103, 108), rim = 44; n = squeeze(d, 2, y => (y > rim ? (f < 60 && t < .9 || f >= 108 ? 1 : 0) : lerp(1, lerp(.22, 1, ease(clamp((rim - y) / 26))), t)), 1 - .16 * go(f, 16, 26) * (1 - go(f, 108, 118)), 44); }
  const j = f > 44 && f < 104 ? (f % 4 < 2 ? 1 : -1) * bump(f, 44, 50, 98, 103) : 0; ITEMS.magichat(n, 2 + j, 55); if (f > 44 && f < 72) twinkle(n, f - 44, [[-10, 34, 0], [2, 26, 6], [13, 35, 3]]); if (f > 126) twinkle(n, f - 126, [[8, 20, 0], [66, 14, 4]]); return n;
}, fx: (d, f) => dust(d, f - 119, 38, 20) });
const tutu = (d, x, y, a = 0, w = 1) => inFrame(x, y, a, 0, 0, () => {
  const layerOf = (r, top, low, c) => part(d, l => { const o = [[-6 * w, -3], [6 * w, -3], [r * w * .8, top]], n = 7; for (let i = 0; i <= n; i++) { const q = r * w * (1 - 2 * i / n); o.push([q, low], [q - r * w / n, low + (i < n ? 2 : 0)]); } o.push([-r * w * .8, top]); poly(l, o); }, c, { tidy: false });
  layerOf(20, -1.5, 3, ['#e58fb4', '#ffc4dc', '#ffe3ef']); layerOf(15, -2.5, 0, ['#f0a6c6', '#ffe3ef', '#ffffff']); rect(d, -9 * w, -3, 18 * w, 1, '#d968a0');
});
ITEMS.tutu = (d, x, y) => tutu(d, x, y - 4, 0, .5);
add('steal-ballet', EGG, 'Prima ballerina', { len: 160, once: 1, item: 'tutu', at: [4, 55], pose: f => {
  const k = go(f, 16, 34) * (1 - go(f, 112, 117)), j = f > 92 && f < 114 ? arc(ramp(f, 92, 114)) : 0, a = 1.3 * k, q = f > 113 ? 1 - go(f, 124, 138) : 0;
  return { rot: a, dy: (k ? settle(a) * .55 : 0) - 6 * k - 20 * j, dx: 4 * k, tail: -44 * k + 46 * q, sq: .3 * q + .1 * bump(f, 86, 90, 91, 93), n1x: 4 * k, n1y: -15 * k, n2x: -6 * k, n2y: -14 * k, eye: f > 113 && f < 128 ? 'x' : k > .3 ? 'shut' : 'calm', noshadow: j > .2 };
}, post: (d, f) => {
  const on = go(f, 6, 16) * (1 - go(f, 142, 154)), k = go(f, 16, 34) * (1 - go(f, 112, 117)); tutu(d, lerp(4, lerp(40, 41, k), on), lerp(51, lerp(48, 42, k), on) - 14 * arc(on) * (on < 1 ? 1 : 0) - (f > 92 && f < 114 ? 20 * arc(ramp(f, 92, 114)) : 0) + (f > 113 ? 3 : 0), .16 * k, lerp(.5, 1, on));
  const turn = 5 * ease(ramp(f, 40, 82)) + 3 * ramp(f, 93, 113), c = Math.cos(turn * TAU); return f > 40 && f < 113 && Math.abs(c) < .995 ? squeeze(d, 41, () => (Math.abs(c) < .3 ? .3 * (Math.sign(c) || 1) : c)) : d;
}, bg: (d, f) => cracks(d, ramp(f, 114, 118) * (1 - ramp(f, 146, 156)), 38), fx: (d, f) => { dust(d, f - 114, 38, 24); rubble(d, f - 114, 38); if (f > 30 && f < 92) notes(d, f, 4, 26, 2); } });
const pour = (d, k, f, high = 7, c = SEA) => { if (k <= .02) return; for (let x = 1; x < W - 1; x++) { const e = Math.min(1, x / 10, (W - x) / 10), y = Math.round(56 - high * k * e + Math.sin((x + f * 1.2) / 5) * 1.1 * k) + OY; for (let v = y; v < H; v++) d[v * W + x] = v > FLOOR + OY + 1 ? undefined : v === y ? FOAM : v - y < 4 ? c[1] : c[0]; } };
add('steal-bow', EGG, 'Too heavy for the front of the ship', { len: 176, once: 1, keep: 1, pose: f => { const on = go(f, 24, 36), k = bump(f, 40, 52, 92, 100), t = go(f, 84, 112), sunk = go(f, 88, 128) * (1 - go(f, 148, 168)), h = f > 24 && f < 38 ? arc(ramp(f, 24, 38)) : 0; return { dy: -15 * on * (1 - go(f, 86, 118)) - 8 * h + 27 * sunk + (f > 38 && f < 84 ? Math.round(wave(f, 1)) : 0), rot: .12 * k - .28 * t * (1 - go(f, 118, 134)), ...pose(WIDEUP, k), lean: 0, tail: 12 * k + 6 * wave(f, 2) * k, eye: f > 52 && f < 84 ? 'shut' : f > 86 && f < 118 ? 'wide' : f > 118 && f < 150 ? 'half' : 'calm', smile: f > 50 && f < 86, noshadow: 1 }; }, bg: (d, f) => {
  const x = 90 * (1 - go(f, 6, 26)), t = go(f, 84, 124), y = 30 * go(f, 96, 134); if (f < 134 && f > 5) inFrame(52, 50, -.32 * t, x, y, () => { part(d, l => poly(l, [[-54, -11], [-44, -8], [33, -8], [31, 14], [-34, 14]]), ['#23273c', '#3a4060', '#5d6690'], { tidy: false }); rect(d, -45, -5, 77, 1, REDS[1]); rect(d, -44, -4, 76, 1, REDS[1]); for (const i of [-24, -12, 0, 12, 24]) rect(d, i, -1, 3, 2, '#ffe08a'); for (const i of [-50, -44, 20, 26, 32]) rect(d, i, -16, 1, 7, '#dcd8f0'); line(d, -53, -17, -43, -15, '#dcd8f0'); rect(d, 20, -16, 13, 1, '#dcd8f0'); });
}, post: (d, f) => { pour(d, go(f, 0, 14) * (1 - go(f, 152, 174)), f); if (f > 112 && f < 150) for (let i = 0; i < 5; i++) { const t = (f + i * 8) % 20; airy(d, 14 + i * 13 % 60, 46 - t * .5, 1 + (i % 3) * .7); } return d; }, fx: (d, f) => { if (f > 44 && f < 86) for (let i = 0; i < 4; i++) { const x = ((f * 3 + i * 31) % 110) - 16; line(d, x, 4 + i * 9, x + 7, 4 + i * 9, '#dcd8f088'); } } });
const spook = (d, x, y, f, o = {}) => { if (!o.eyes) part(d, l => { blob(l, [[x - 5, y - 5], [x - 4, y - 10], [x, y - 12], [x + 4, y - 10], [x + 5, y - 5], [x + 5, y], [x - 5, y]]); for (const i of [-4, 0, 4]) rect(l, x + i - 1 + (f % 8 < 4 ? 0 : 1), y, 2, 1); }, ['#c65f22', '#ff9d4d', '#ffd09a'], { tidy: false }); for (const i of [-3, 2]) { rect(d, x + i, y - 9, 3, 4, WHITE); rect(d, x + i + (o.look || 0), y - 8, 2, 2, '#2b3fae'); } };
add('steal-chomp', EGG, 'All of them at once', { len: 144, once: 1, keep: 1, pose: f => { const g = bump(f, 40, 50, 70, 76), b = bump(f, 100, 103, 108, 113), full = go(f, 72, 78) * (1 - go(f, 104, 124)); return { mouth: 1.5 * g + .6 * b, lean: -2 * g + 5 * b, dx: 2 * g + (g > .9 ? .7 * Math.sin(f * 2) : 0), fat: .13 * full - .04 * g, sq: .05 * bump(f, 75, 78, 80, 84), tail: -14 * g, eye: g > .3 ? 'mad' : f > 76 && f < 98 ? 'happy' : 'calm', smile: f > 78 && f < 98, ly: 0 }; }, held: (d, f) => { for (let i = 0; i < 6; i++) { const t = ramp(f, 46 + i * 2, 54 + i * 2); if (t > .5 && t < 1) rect(d, lerp(12 - i * 5, 30, t * t), 48, 2, 2, '#ffe9a0'); } if (f > 60 && f < 74) spook(d, lerp(-9, 28, ramp(f, 60, 72) ** 2), 54, f, { look: -1 }); }, fx: (d, f, P) => {
  const come = 30 * (1 - go(f, 2, 18)); for (let i = 0; i < 6; i++) { const t = ramp(f, 46 + i * 2, 54 + i * 2); if (t <= .5) rect(d, lerp(12 - i * 5, 30, t * t) - come, 48, i === 5 ? 3 : 2, i === 5 ? 3 : 2, '#ffe9a0'); }
  if (f <= 60 && f > 16) spook(d, keys(f, [18, -30], [38, -9]) + (f > 46 ? (f % 4 < 2 ? 1 : 0) : 0), 54, f, { look: f > 44 ? -1 : 1 });
  if (f > 44 && f < 72) for (let i = 0; i < 5; i++) { const t = ((f * 2 + i * 7) % 24) / 24, x = lerp(-16, 12, t); line(d, x, 34 + i * 5 + (46 - 34 - i * 5) * t * .6, x + 5, 34 + i * 5 + (46 - 34 - i * 5) * (t + .15) * .6, '#dcd8f088'); }
  if (f > 102 && f < 142) { const k = f - 102, [x, y] = tip(P); spook(d, lerp(x - 4, -36, ramp(k, 6, 38) ** 1.4), lerp(y + 8, 46, ramp(k, 0, 12)) + 2 * Math.sin(k / 4), f, { eyes: 1, look: f % 24 < 12 ? 0 : 1 }); }
} });

// being somebody else
/* the big green one: cracks in the ground where he hits it, and bits of it in the air */
const cracks = (d, k, x) => { if (k > .05) for (const [a, l] of [[-1, [[4, 1], [13, 2], [19, 1], [29, 3]]], [1, [[5, 1], [12, 2], [20, 1], [28, 3]]], [-1, [[2, 1], [7, 4]]], [1, [[8, 2], [14, 4]]]]) for (let i = 1; i < l.length && i <= k * 3.2; i++) line(d, x + a * l[i - 1][0], FLOOR + l[i - 1][1], x + a * l[i][0], FLOOR + l[i][1], INK, 1); };
const rubble = (d, k, x) => { if (k > 0 && k < 14) for (let i = 0; i < 8; i++) { const a = (i < 4 ? -1 : 1) * (17 + (i % 4) * 4), t = k / 14, y = FLOOR - (13 + (i * 5) % 9) * arc(t); rect(d, x + a * (1 + t * .5), y - 2, i % 3 ? 2 : 3, 2, ['#8d88a3', '#6f6a86', '#b4afc8'][i % 3]); } };
add('smash', 'Playing', 'Smashes the ground', { len: 72, once: 1, pose: f => {
  const c = bump(f, 0, 6, 8, 12), u = f > 10 && f < 27, h = u ? arc(ramp(f, 10, 27)) : 0, hit = f >= 27 ? 1 - go(f, 30, 38) : 0, r = bump(f, 40, 44, 58, 66), w = f >= 27 && f < 36 ? .05 * Math.sin((f - 27) * 1.5) : 0;
  return { big: 1, dy: -17 * h, sq: .16 * c + .26 * hit + w, lean: 10 * r, tail: 30 * h - 14 * c + 22 * hit, n1x: 2 * h + 4 * hit, n1y: -15 * h - 4 * r, n2x: -7 * h - 5 * hit - 3 * r, n2y: -13 * h - 8 * r, mouth: .85 * r, eye: 'mad', noshadow: h > .4 };
}, bg: (d, f) => cracks(d, ramp(f, 27, 31) * (1 - ramp(f, 62, 70)), 36), fx: (d, f, P) => { dust(d, f - 27, 36, 22); dust(d, f - 29, 36, 26); rubble(d, f - 27, 36); if (f > 43 && f < 59) lines(d, P, f); } });

// winter
const flake = (d, x, y, n) => art(d, x - 2, y - 2, n ? ['#.#.#', '.###.', '#####', '.###.', '#.#.#'] : ['..#..', '.#.#.', '#.#.#', '.#.#.', '..#..'], { '#': '#dff5ff' });
const ICE = ['#7fb9e6', '#c3e8ff', '#ffffff'];
add('frozen', 'In winter', 'His fountain freezes', { len: 136, once: 1, keep: 1, pose: f => { const k = bump(f, 6, 14, 26, 28), l = bump(f, 40, 48, 88, 96), t = bump(f, 72, 73, 75, 78) + bump(f, 82, 83, 85, 88); return { sp: k, ly: l > .3 ? -1 : 0, lx: l > .3 ? 1 : 0, sq: .05 * t + .06 * bump(f, 102, 104, 106, 114), lean: -2 * t, tail: -30 * bump(f, 66, 71, 72, 74) - 30 * bump(f, 76, 81, 82, 84) + 0, eye: f < 28 ? 'happy' : f < 40 ? 'shut' : f < 100 ? 'open' : f < 116 ? 'shut' : 'calm', smile: f < 26 }; }, fx: (d, f) => { if (f < 26 || f > 118) return; const g = f > 86 ? ramp(f, 88, 100) : 0; for (let i = 0; i < 1; i++) { const x = 40, y = 27; if (f < 88) { part(d, l => { rect(l, x - 2, y - 22, 4, 23); blob(l, [[x - 9, y - 17], [x - 6, y - 24], [x, y - 26], [x + 6, y - 24], [x + 9, y - 17], [x + 5, y - 20], [x, y - 19], [x - 5, y - 20]]); for (const [u, n] of [[-8, 6], [-5, 4], [5, 5], [8, 7]]) rect(l, x + u, y - 19, 1, n); }, ICE, { tidy: false, ink: '#4a86b8' }); if (f % 24 < 8) star(d, x - 5, y - 21, f % 24 > 2 && f % 24 < 6 ? 2 : 1, WHITE); if (f > 73) { line(d, x - 1, y - 12, x + 1, y - 9, '#4a86b8'); } if (f > 83) line(d, x + 1, y - 9, x - 2, y - 5, '#4a86b8'); } else for (let j = 0; j < 12; j++) { const t = f - 88, px = x + (hash(j) - .5) * (8 + t * 2.6), py = Math.min(54, y - 4 - j * 1.7 + t * t * .22 - t * .8 * hash(j + 4)), z = 1 - ramp(f, 110, 118); if (z > .3) part(d, l => rect(l, px, py - 1, j % 3 ? 2 : 3, 2), ICE, { tidy: false, ink: '#4a86b8' }); } } void g; } });
const SNOW = ['#a9bfe0', '#f7fbff', '#ffffff'];
add('snowwhale', 'In winter', 'Builds a snow whale', { len: 120, once: 1, keep: 1, pose: f => { const n = [10, 28, 46].map(s => bump(f, s, s + 5, s + 7, s + 12)).reduce((a, b) => Math.max(a, b)), l = bump(f, 72, 80, 98, 108); return { lean: 2 * n + 4 * l, dx: -2 * n, n2x: -8 * n, n2y: -6 * n, n1y: -10 * l, eye: l > .4 ? 'happy' : 'calm', smile: l > .4, tail: 10 * wave(f, 3) * l }; }, bg: (d, f) => { const g = 1 - ramp(f, 108, 119), a = go(f, 12, 20), b = go(f, 30, 38), c = go(f, 48, 54); grow(d, g, -3, 55, l => { grow(l, a, -3, 55, m => part(m, q => blob(q, [[-13, 50], [-12, 45], [-6, 41], [0, 42], [5, 47], [6, 53], [3, 55.9], [-10, 55.9]]), SNOW)); grow(l, b, 6, 50, m => part(m, q => { curve(q, [[3, 52], [8, 53], [10, 49], [9, 44]], 4, 2.4); poly(q, [[9, 45], [4, 40], [7, 39], [10, 42], [13, 38], [15, 40]]); }, SNOW)); if (c > .1) { grow(l, c, -8, 47, m => { rect(m, -10, 46, 2, 2, INK); line(m, -12, 50, -6, 50, '#7d9cc8'); }); if (f > 82 && f < 104) for (let j = 0; j < 5; j++) raw(l, -4 + (j % 2), 39 - j, j % 2 ? '#8fd6ff' : WHITE); } }); } });
add('skate', 'In winter', 'Slides on his belly', { len: 48, speed: 2.6, bg: (d, f) => { for (let i = 0; i < 4; i++) { const x = ((f * 2.6 + i * 31.2) % 124.8) - 20, n = Math.min(6, (x + 14) / 2, (84 - x) / 2); if (n > 1) rect(d, x, 57, n, 1, '#bfe6ff'); } }, pose: f => ({ lean: 5 + 3 * wave(f, 1), sq: .03, ...pose(WIDEUP, .7 + .2 * wave(f, 2)), tail: 10 * wave(f, 1, .25), dx: 2 * wave(f, 1), mouth: .4, eye: f % 48 < 24 ? 'wide' : 'happy' }) });

add('off', 'Switched off', 'Goes to bed', { len: 64, once: 1, hold: 1, pose: f => { const a = bump(f, 2, 10, 16, 24), k = go(f, 26, 42); return { mouth: 1.1 * a, lean: 8 * a, sq: .13 * k, tail: 44 * k, eye: a > .3 || k > .4 ? 'shut' : 'calm' }; } });
// for scenes with the others
add('sing', 'Together', 'Sings along', { pose: f => { const k = .5 + .5 * wave(f, 4, -.2); return { lean: 5 + 2 * wave(f), mouth: .25 + .4 * k, eye: 'shut', n1y: -4 - 2 * k, tail: -8 - 3 * wave(f) }; } });
add('scared', 'Together', 'Sees it coming', { len: 48, pose: f => ({ face: .6, dx: 2 + .8 * Math.sin(f * 2.1), lean: -2, sq: .05, tail: -26 + 3 * Math.sin(f * 2.1), n1y: -5, n2x: -4, n2y: -9, mouth: .2, eye: 'wide', lx: -1 }), bg: (d, f) => { for (const o of [0, 24]) { const k = (f + o) % 48; if (k < 20) drop(d, 11 + (o ? 4 : 0), 24 + k * .8); } } });
add('down', 'Together', 'Is hit and goes over', { len: 40, once: 1, hold: 1, pose: f => { const k = go(f, 3, 16), r = Math.PI * k; return { rot: r, dy: k ? settle(r) - (k < 1 ? 10 * arc(k) : 0) : 0, dx: 4 * k, tail: 62 * k, n1x: 6 * k, n1y: -5 * k, n2x: -4 * k, n2y: -4 * k, sq: .1 * bump(f, 0, 2, 3, 6), eye: f < 5 ? 'shut' : 'x', mouth: .15 * k }; }, fx: (d, f) => dust(d, f - 16, 40, 18) });
add('getup', 'Together', 'Turns the right way up', { len: 44, once: 1, pose: f => { const k = 1 - go(f, 8, 22), r = Math.PI * k, w = f < 9 ? wave(f, 6) * ramp(f, 0, 4) : 0; return { rot: r + .12 * w, dy: k ? settle(r) - (k < 1 ? 8 * arc(k) : 0) : 0, dx: 4 * k, tail: 62 * k + 14 * w, n1x: 6 * k, n1y: -5 * k, n2x: -4 * k, n2y: -4 * k, sq: .12 * bump(f, 21, 23, 25, 32), eye: f < 8 ? 'x' : f < 34 ? 'wide' : 'calm', lx: f > 24 ? flip(f, 6, 2) : 0 }; }, fx: (d, f) => { dust(d, f - 22, 38, 16); splash(d, f - 26, 40, 10, 6, 28); } });
add('slip', 'Together', 'Loses his footing', { len: 64, once: 1, pose: f => {
  const u = bump(f, 3, 9, 11, 16), l = bump(f, 14, 17, 34, 46), w = f > 1 && f < 16 ? Math.sin(f * 1.9) : 0, s = f > 46 && f < 58 ? Math.sin(f * 1.8) * (1 - ramp(f, 46, 58)) : 0, r = .5 * u;
  return { rot: r, dy: r > .02 ? settle(r) - 3 * u : 0, sq: .36 * l + .08 * bump(f, 0, 2, 3, 5), tail: 34 * u + 46 * l + 14 * s, n1x: 5 * w * u + 5 * l, n1y: -13 * u + 4 * w * u, n2x: -6 * u - 6 * l, n2y: -12 * u - 4 * w * u, lean: 3 * s, face: REST.face, mouth: 0, eye: f > 1 && f < 16 ? 'wide' : f < 30 && f > 15 ? 'x' : f < 46 && f > 29 ? 'half' : 'calm', lx: f < 16 ? flip(f, 4) : 0 };
}, fx: (d, f) => { dust(d, f - 15, 14, 5); dust(d, f - 15, 60, 5); const k = f - 16; if (k > 0 && k < 26) stars3(d, k, 32, 26, 9); } });
add('diving', 'Together', 'Dives off', { len: 24, once: 1, hold: 1, pose: f => { const k = go(f, 6, 16), c = bump(f, 0, 4, 5, 8); return { sq: .16 * c, dy: -12 * k, rot: -.3 * k + .2 * bump(f, 6, 9, 10, 15), tail: -24 * k, ...pose(WIDEUP, k), mouth: .4 * k, eye: k > .3 ? 'happy' : 'open', noshadow: k > .3 }; } });
add('takeoff', 'Together', 'Swims up into the air', { len: 28, once: 1, pose: f => { const k = go(f, 7, 27), c = bump(f, 0, 5, 7, 11), q = SWIM(f + 20); return { ...pose(q, k), noshadow: k > .4, rot: .25 * bump(f, 7, 13, 17, 25) + q.rot * k, sq: .18 * c, tail: 30 * bump(f, 4, 8, 9, 13) + q.tail * k, eye: 'calm' }; }, fx: (d, f) => splash(d, f - 8, 38, 18, 10) });
add('touchdown', 'Together', 'Flops down again', { len: 32, once: 1, pose: f => { const k = 1 - go(f, 0, 11), q = SWIM(f); return { ...pose(q, k), noshadow: k > .4, sq: .22 * bump(f, 9, 12, 14, 26) - .04 * bump(f, 20, 24, 25, 30), tail: q.tail * k + 26 * bump(f, 9, 12, 14, 26), eye: f > 9 && f < 18 ? 'shut' : 'calm' }; }, fx: (d, f) => dust(d, f - 11, 38, 20) });
const rays = (d, k, x, y, c = '#ffe08a') => { if (k > .05) for (let i = 0; i < 12; i++) { const a = i * TAU / 12, r = 33 + (i % 2 ? 4 : 0), u = [Math.cos(a), Math.sin(a) * .8]; if (u[1] < .6) line(d, x + u[0] * r, y + u[1] * r, x + u[0] * (r + 7 * k), y + u[1] * (r + 7 * k), c); } };
add('heropose', 'Together', 'Stands with the heroes', { len: 80, once: 1, pose: f => {
  const k = bump(f, 6, 16, 64, 76), c = bump(f, 0, 5, 6, 10), hit = bump(f, 26, 28, 29, 34) + bump(f, 38, 40, 41, 46), up = k * (1 - Math.min(1, hit * 1.4)), r = bump(f, 46, 50, 60, 66);
  return { big: 1, sq: .1 * c + .12 * hit, lean: 13 * k * (1 - .7 * hit), tail: 20 * k + 8 * hit, dx: -2 * k, n1x: -2 * k + 3 * hit, n1y: -12 * up, n2x: -7 * k, n2y: -12 * up, mouth: .8 * r, eye: k > .3 ? 'mad' : 'calm' };
}, bg: (d, f) => { rays(d, bump(f, 14, 20, 58, 66), 40, 33); cracks(d, ramp(f, 28, 31) * (1 - ramp(f, 62, 70)), 34); }, fx: (d, f, P) => { dust(d, f - 28, 34, 22); dust(d, f - 40, 34, 22); if (f > 49 && f < 60) lines(d, P, f); twinkle(d, f, [[2, 14, 0], [70, 12, 16], [62, 4, 34]]); } });
/* nothing sinks into the floor when he turns over */
for (const k of ['itch', 'faint', 'roll', 'party', 'jump', 'leap', 'balloon', 'flee', 'land', 'down', 'getup']) { const was = A[k].post; A[k].post = (d, f, P, o) => { for (let i = (FLOOR + OY + 1) * W; i < d.length; i++) if (d[i]?.length === 7 && d[i] !== DUSTY) d[i] = i < (FLOOR + OY + 2) * W ? INK : null; return was ? was(d, f, P, o) : d; }; }
/* he shows you both eyes, but whatever goes through his mouth is drawn from the side: he turns for it, and back a little later */
for (const a of Object.values(A)) {
  const own = a.pose, L = a.len, open = (f, o) => (own(a.once ? clamp(f, 0, L - 1) : ((f % L) + L) % L, o).mouth || 0) > .2;
  a.pose = (f, o) => { const p = own(f, o), face = p.face ?? REST.face; let k = 0; for (let j = -14; j <= 14 && k < 1; j++) if (open(f + j, o)) k = Math.max(k, 1 - ramp(Math.abs(j), 5, 14)); if (a.once && !open(0, o)) k = Math.min(k, ramp(f, 0, 6)); if (a.once && !open(L - 1, o)) k = Math.min(k, 1 - ramp(f, L - 7, L - 1)); return { ...p, face: lerp(face, Math.max(face, 1), ease(k)) }; };
}

const EXTRA = { baby, water, airy, ship, tip, hole };

/* one or two empty pixels shut in between drawn ones are gaps between two parts, not something to look through */
const seal = d => {
  const gap = i => !d[i], shut = (i, but) => [1, -1, W, -W].every(k => i + k === but || !gap(i + k));
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (!gap(i)) continue; if (shut(i)) d[i] = INK; else for (const k of [1, W]) if (gap(i + k) && i + k + W < d.length && shut(i, i + k) && shut(i + k, i)) { d[i] = d[i + k] = INK; break; } } return d;
};

/* ---- one frame ---- */
const fpsOf = id => A[id].fps || FPS, ANIMS = Object.keys(A);
const total = (id, cycles = 1, inHand) => (A[id].item ? PULL * (A[id].back === 'gone' ? 1 : 2) - (inHand ? PULL : 0) : 0) + A[id].len * cycles;
/* the pose at frame f of an animation: numbers from REST, plus a few words such as eye */
function poseAt(id, f, o = {}) {
  const a = A[id], L = a.len, n = o.cycles || 1, P = { ...REST }; let phase = 'loop', g = f, it = null, k = 1;
  P.o = o; if (a.item && o.inHand) f += PULL;
  if (a.item) { if (f < PULL) { phase = 'in'; k = f / PULL; } else if (f >= PULL + L * n) { phase = 'out'; k = Math.max(0, 1 - (f - PULL - L * n + 1) / PULL); } else g = f - PULL; }
  if (phase === 'loop') { g = a.once ? Math.min(g, L - 1) : ((g % L) + L) % L; Object.assign(P, a.pose(g, o)); }
  else { const q = { ...REST, ...a.pose(phase === 'in' ? 0 : L - 1, o) }, m = go(k, .55, 1); for (const key in REST) P[key] = lerp(REST[key], q[key], m); P.sit = q.sit; it = pull(a, k, P, m); }
  if (!P.eye) P.eye = phase === 'loop' && !a.once && (g % 48 === 30 || g % 48 === 31) ? 'shut' : 'calm';
  if (P.track && o.lx !== undefined) { P.lx = o.lx; P.ly = o.ly; }
  const before = phase === 'loop' ? { ...REST, ...a.pose(a.once ? Math.max(0, g - 2) : (g - 2 + L) % L, o) } : P; P.vx = clamp((P.dx + (P.hx - before.hx) - before.dx) * .8, -4, 4); P.vy = clamp(((P.dy + P.hy) - (before.dy + before.hy)) * .6, -4, 4);   // loose ends are always a moment late
  P._ = { id, g, f, phase, it, k, age: f - (a.item ? PULL : 0), left: total(id, n) - 1 - f }; return P;
}
const HANDED = ['call', 'teach', 'crew', 'thanks', 'carry', 'give', 'take'];             // what is there stays there from one of these to the next
const sizeOf = (a, P, o) => o.coming !== undefined && !a.item && !o.item ? o.coming : a.item || o.steady || a.keep ? 1 : Math.min(1, (P._.left + 1) / 6, (P._.age + 1) / 6);
function render(P, o = {}) {
  const d = layer(), { g, phase, it, f } = P._, a = A[P._.id], now = phase === 'loop', size = sizeOf(a, P, o), props = fn => { if (size >= 1) return fn(d); const t = layer(); fn(t); pieces(d, t, size); }; M = [1, 0, 0, 1, 0, 0];
  if (now && a.bg) props(l => a.bg(l, g, P, o)); const thing = l => still(() => { if (it && it.size !== 0) ITEMS[phase === 'out' && a.back || a.item](l, it.x, it.y); });
  const him = (l, w) => figure(l, P, { ...o, f, held: now && a.held ? l => still(() => a.held(l, g, P, o)) : it?.beak ? thing : null, onHead: now && a.onHead ? (l, X) => a.onHead(l, X, g, P, o) : null, behind: it?.under ? thing : now && a.mid ? l => a.mid(l, g, P, o) : null }); const own = layer(); if (P.zoom < 1) grow(own, P.zoom, SHADE + P.dx, 43 + P.dy, him); else him(own); seal(own).forEach((c, i) => { if (c) d[i] = c; }); if (it && !it.under && !it.beak) it.size !== 0 && grow(d, it.size ?? 1, it.x, it.y, thing);
  if (now && a.fx) props(l => a.fx(l, g, P, o)); if (o.shadow !== false && !P.noshadow) shadow(d, SHADE + P.dx + (P.sx || 0), Math.max(5, WIDE + Math.min(0, P.dy) * .3), 1 + P.dy / 40);
  return now && a.post && !o.nopost ? a.post(d, g, P, o) : d;
}
const around = (P, o) => { const { id, g, phase, it } = P._, a = A[id], under = layer(), over = layer(); if (phase === 'loop') { a.bg?.(under, g, P, o); a.fx?.(over, g, P, o); } else if (it && it.size !== 0) ITEMS[phase === 'out' && a.back || a.item](over, it.x, it.y); if (phase === 'loop' && a.post) { const p = { ...P }, was = render(p, { ...o, nopost: 1 }), now = a.post(was.slice(), g, p, o); now.forEach((c, i) => { if (c && c !== was[i]) over[i] = c; }); } return [under, over]; };
const draw = (id, f, o) => render(poseAt(id, f, o), o);
const paint = (canvas, d) => {
  const x = canvas.getContext('2d'), img = x.createImageData(W, H);
  for (let i = 0; i < d.length; i++) if (d[i]) { const c = d[i], j = i * 4; img.data[j] = parseInt(c.slice(1, 3), 16); img.data[j + 1] = parseInt(c.slice(3, 5), 16); img.data[j + 2] = parseInt(c.slice(5, 7), 16); img.data[j + 3] = c.length > 7 ? parseInt(c.slice(7, 9), 16) : 255; }
  x.putImageData(img, 0, 0);
};

/* ---- the living thing: plays animations and glides between them ---- */
class Mascot {
  constructor(canvas, opts = {}) {
    this.canvas = canvas; canvas.width = W; canvas.height = H; this.opts = opts; this.still = opts.still ?? matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.onframe = null; this.id = 'idle'; this.t0 = performance.now(); this.last = -1; this.o = {}; this.end = null; this.blend = 0;
    const tick = now => { this.raf = requestAnimationFrame(tick); this.step(now); }; this.raf = requestAnimationFrame(tick);
  }
  /* Plays an animation. The promise resolves when it is over; a looping one runs `cycles` times (or on and on, with cycles: 0). */
  play(id, o = {}) {
    if (!A[id]) throw new Error('No animation called ' + id);
    this.end?.(false); this.from = this.pose; const p = this.pose?._;
    if (p && p.left > 5 && id !== this.id) this.rest = { l: around(this.pose, { ...this.opts, ...this.o }), n: 5 };   // what was around him shrinks away
    this.blend = this.pose ? 6 : 0; this.id = id; this.o = { cycles: 1, ...o }; this.forever = o.cycles === 0; if (this.forever) this.o.cycles = 1e6; this.t0 = performance.now(); this.last = -1;
    return new Promise(r => { this.end = ok => { this.end = null; r(ok); }; });
  }
  look(x, y) { this.lx = x; this.ly = y; }
  step(now) {
    let f = Math.floor((now - this.t0) / 1000 * fpsOf(this.id) * (this.opts.speed || 1)); if (f === this.last || f < 0) return; const n = f - this.last; this.last = f;
    const a = A[this.id], len = total(this.id, this.o.cycles, this.o.inHand);
    if (!this.forever && f >= len) { if (a.hold) f = len - 1; else { const end = this.end; if (end) { end(true); if (this.end || this.last === -1) return; } f = a.once ? len - 1 : f % len; } if (a.hold) this.end?.(true); }
    const o = { ...this.opts, ...this.o }; if (this.lx !== undefined) { o.lx = this.lx; o.ly = this.ly; }
    const P = poseAt(this.id, this.still ? (a.item ? PULL + 20 : a.once ? Math.min(20, a.len - 1) : 20) : f, o);
    if (this.blend > 0 && this.from && !this.still) { const t = ease(1 - this.blend / 7); for (const k in REST) { let v = this.from[k]; if (k === 'rot') v -= Math.round((v - P[k]) / TAU) * TAU; P[k] = lerp(v, P[k], t); } this.blend -= 1; }
    this.pose = P; const d = render(P, o);
    if (this.rest && !this.still) { const { l, n } = this.rest; pieces(d, l[0], n / 6, true); pieces(d, l[1], n / 6); if (--this.rest.n < 1) this.rest = null; }
    paint(this.canvas, d); this.onframe?.(n, f);
  }
  destroy() { cancelAnimationFrame(this.raf); }
}

/* ---- for the pack next to this file ---- */
/* One frame, easing out of the drawing before it: the pose glides, and what was around him shrinks away. */
const frame = (id, f, o = {}) => {
  const was = o.from, k = was?.P ? o.mix : 1; MIRROR = o.flip ?? o.dir > 0;
  try {
    const P = poseAt(id, f, o); if (k < 1) { const e = ease(k); for (const key in REST) { let v = was.P[key]; if (key === 'rot') v -= Math.round((v - P[key]) / TAU) * TAU; P[key] = lerp(v, P[key], e); } }
    if (k < 1) { if (was.P.shades && !P.shades) P.shades = was.P.shades * (1 - k); if (was.P.birdshades && k < .6) P.birdshades = 1; const w = was.P.wig; if (w && !P.wig) P.wig = (d, X, front) => { const [u, v] = at(X(26), 20); grow(d, 1 - k, u, v, l => w(l, X, front)); }; }
    const last = was?.P?._.id, d = render(P, k < 1 && last !== id && !(HANDED.includes(last) && HANDED.includes(id)) ? { ...o, coming: k } : o); if (k < 1 && was.P._.left > 5 && was.P._.id !== id) { was.rest ??= around(was.P, was.o); pieces(d, was.rest[0], 1 - k, true); pieces(d, was.rest[1], 1 - k); }
    d.P = P; d.o = o; return d;
  } finally { MIRROR = false; }
};
/* only the drawn part of what fn draws, or a picture of w x h whose bottom middle is (0, 0) */
const crop = fn => { const l = layer(); fn(l); let x0 = W, y0 = H, x1 = 0, y1 = 0; l.forEach((c, i) => { if (!c) return; const x = i % W, y = i / W | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }); const px = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px.push(l[y * W + x]); return { w: x1 - x0 + 1, h: y1 - y0 + 1, px }; };
const picture = (w, h, fn) => { const l = layer(); fn(l); const px = [], a = OX - (w >> 1), b = OY - h + 2; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) px.push(x + a >= 0 ? l[(y + b) * W + x + a] : null); return { w, h, px }; };
/* what a little one works on, to its left */
const task = (d, i, x, y, f) => { const n = i % 3; if (n === 0) { part(d, l => rect(l, x - 4, y, 7, 1), GREY, { tidy: false }); part(d, l => line(l, x - 4, y - 1, x - 6, y - 6, 1, 2), GREY, { tidy: false }); if (f % 12 < 7) put(d, x - 4, y - 4, '#8fd6ff'); } else if (n === 1) { part(d, l => { rect(l, x - 5, y - 1, 9, 2); }, ['#8b62e0'], { tidy: false }); rect(d, x - 4, y - 2, 3, 1, PAPER); rect(d, x, y - 2, 3, 1, PAPER); if (f % 24 < 5) line(d, x - 1, y - 2, x - 1 + (f % 24) - 2, y - 5, WHITE); } else { const u = x - 2 + Math.round(2 * Math.sin(f / 6)); part(d, l => { rect(l, u - 2, y - 4, 4, 4); line(l, u + 2, y, u + 4, y + 1); }, ['#a9e0ff'], { tidy: false }); } };
const infoOf = () => Object.fromEntries(ANIMS.map(k => [k, { name: A[k].name, group: A[k].group, once: !!A[k].once }])), introOf = id => (A[id]?.item ? PULL : 0), outroOf = id => (A[id]?.item && A[id].back !== 'gone' ? PULL : 0);
const kit = { REST, INK, WHITE, PAPER, layer, part, inked, ell, rect, line, blob, poly, still, lerp, ease, clamp, wave, ITEMS, frame, crop, picture, task, infoOf, introOf, outroOf, ...EXTRA };
const api = { id: ID, name: NAME, OUTFITS, SLOTS, COLOURS, CREW: [], fpsOf, A, ANIMS, ITEMS, W, H, OX, OY, FPS, FLOOR, PULL, total, draw, layer, paint, Mascot, kit };
if (typeof module !== 'undefined') module.exports = api; else (root.PIXEL_MASCOTS ??= {})[ID] = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
