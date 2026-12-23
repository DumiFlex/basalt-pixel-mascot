/* Gus the goose. */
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
const ITEMS = {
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
const ID = 'gus', NAME = 'Gus', SHADE = 38, WIDE = 15, PULL = 18;
/* what he can wear: one thing on his head and one round his neck, joined with a plus ('bow+tophat'), or a whole costume */
const SLOTS = { head: ['santa', 'tophat', 'straw', 'sailor', 'party', 'crown'], neck: ['bow', 'tie', 'winter', 'bell'], full: ['bat', 'bee'] };
const OUTFITS = ['plain', ...SLOTS.neck, ...SLOTS.head, ...SLOTS.full], wears = o => (o.outfit || 'plain').split('+');
const NAVY = ['#1c2036', '#2d3557', '#4d5a8c'];
/* body, wing, line on the wing, beak and feet, and the eye when ink would not show */
const COLOURS = {
  white: [['#b7c0dc', '#f3f6fd', '#ffffff'], ['#a3aed0', '#dfe5f3', '#ffffff'], '#8e9ac2', ['#d2601f', '#f78f35', '#ffb766']],
  grey: [['#7d7a7c', '#aaa6a3', '#cfcbc4'], ['#5f5b60', '#8b8583', '#b5afa8'], '#4c484f', ['#c25a4a', '#f08a6a', '#ffb9a0']],
  brown: [['#7a5a3d', '#ab8259', '#d3ab7d'], ['#5b412d', '#87633f', '#b08a5e'], '#4a3323', ['#3a3742', '#5d5967', '#8a8494']],
  night: [['#23253a', '#3a3e5c', '#62688f'], ['#1a1b2c', '#2c2f49', '#4d5277'], '#6f76a6', ['#b52a3a', '#e8505b', '#ff9a94'], '#ffe08a'],
  gold: [['#c98a1b', '#ffc94d', '#ffeeb0'], ['#b57614', '#f2b436', '#ffe08a'], '#9a5f10', ['#d2601f', '#f78f35', '#ffb766']],
  lilac: [['#9a86cf', '#cfc0f2', '#f0e9ff'], ['#8571bd', '#b8a6e6', '#ded2fa'], '#6f5aa8', ['#d2601f', '#f78f35', '#ffb766']],
  blossom: [['#e39ab8', '#ffd3e2', '#fff2f7'], ['#cf82a4', '#ffb9d1', '#ffe0ec'], '#c06a90', ['#d2601f', '#f78f35', '#ffb766']],
};
/* the pose: every number here glides from one animation to the next */
const REST = {
  dx: 0, dy: 0, rot: 0, zoom: 1,          // all of him: moved, turned
  by: 0, lean: 0, sq: 0,         // body lower, body turned round the hips, squashed
  hx: 0, hy: 0, ha: 0, face: 1,  // head, its tilt, and which way it looks (1 ahead, -1 back)
  beak: 0, lx: 0, ly: 0,         // beak open, eye looking
  wing: 0, far: 0, tail: 0,      // wings from folded (0) to straight up (1), tail wagging
  tuck: 0,                       // his beak goes under the wing
  l1x: 0, l1y: 0, l2x: 0, l2y: 0, toe: 0,   // feet: back, front
};
const polar = (p, [cx, cy]) => { const a = Math.atan2(p[1] - cy, p[0] - cx); return [a > 2.2 ? a - TAU : a, Math.hypot(p[0] - cx, p[1] - cy)]; };
const SHOULDER = [35, 44], FOLD = [[31.4, 43], [36.5, 41.4], [49.6, 40.6], [49, 42.6], [47.6, 44.4], [45, 45.7], [42, 46.6], [38.5, 46.8], [35, 46.4], [32, 45]], UP = [[32, 42], [32, 34], [35, 25], [38, 29], [41, 26], [42, 31], [45, 30], [44, 36], [45, 40], [40, 45.6]];
const wingAt = w => FOLD.map((p, i) => { const [a, r] = polar(p, SHOULDER), [b, s] = polar(UP[i], SHOULDER), k = a + (b - a) * w, q = lerp(r, s, clamp(w)); return [SHOULDER[0] + Math.cos(k) * q, SHOULDER[1] + Math.sin(k) * q]; });
/* open: it turns round the shoulder from flat along his back to straight up, feathers on the trailing edge */
const OPEN = [[-2.4, -2.4], [4, -4], [10, -3.6], [14.6, -1.4], [12.6, 1], [11.4, .8], [11, 3], [8.6, 2.6], [7.6, 4.4], [2, 4.4], [-2.4, 2.4]];
const raised = (w, x = 36.5, y = 43.4, z = 1) => { const a = lerp(4, -74, w) * DEG, c = Math.cos(a), n = Math.sin(a); return OPEN.map(([u, v]) => [x + (u * c - v * n) * z, y + (u * n + v * c) * z]); };
const neck = P => { const [bx, by] = hips(P, 28, 44.6); return [[bx, by], [21 + P.hx * .4 + (bx - 28), 40 + P.by * .8 + Math.max(0, P.hy - 9) * .35], [28 + P.hx * .8, 34 + P.hy * .8], [24.5 + P.hx, 28 + P.hy]]; };
const along = (p, t) => { const v = 1 - t; return [0, 1].map(k => v ** 3 * p[0][k] + 3 * v * v * t * p[1][k] + 3 * v * t * t * p[2][k] + t ** 3 * p[3][k]); };
const hips = (P, x, y) => { const c = Math.cos(P.lean * DEG), s = Math.sin(P.lean * DEG), u = x - 39, v = (y - 47); return [39 + u * c - v * s, 47 + u * s + v * c + P.by]; };
/* the tip of his beak, for whatever he holds in it */
const tip = P => { const a = P.ha * DEG, x = -9.5 * P.face, y = 2.4, c = Math.cos(a), s = Math.sin(a), u = 24 + P.hx + x * c - y * s, v = 27 + P.hy + x * s + y * c, r = P.rot, p = u - 38, q = v - 43; return [38 + p * Math.cos(r) - q * Math.sin(r) + P.dx, 43 + p * Math.sin(r) + q * Math.cos(r) + P.dy]; };
/* hats: [the rows, the column over the middle of his head, colours]; the last row sits on his forehead */
const HATS = {
  santa: [['...hhrr.....', '..hrrrrrr...', '.hrrrrrsrr..', '.rrrrrs..ww.', 'wwwwwwwwwww.', 'vwwwwwwv.v..'], 4, { h: REDS[2], r: REDS[1], s: REDS[0], w: WHITE, v: FUR[0] }],
  tophat: [['..khhkkkk..', '..khkkkkk..', '..khkkkkk..', '..khkkkkk..', '..rrrrrrr..', 'khhhkkkkkkk'], 5, { k: '#2f2d45', h: '#5c5a7d', r: REDS[1] }],
  straw: [['...lssss...', '..lssssss..', '..rrrrrrr..', 'llsssssssss', '.ddddddddd.'], 5, { l: '#ffe9a8', s: '#f0c869', d: '#c08f3a', r: '#4a8fd6' }],
  sailor: [['..wwwww..', '.wwwwwww.', 'wwwwwwwvv', '.bbbbbbb.'], 4, { w: WHITE, v: '#c3cce6', b: '#33549c' }],
  party: [['....w....', '...www...', '...ppp...', '..yyyyy..', '..ppppp..', '.bbbbbbb.', '.ppppppp.'], 4, { w: WHITE, p: '#e85fa0', y: GOLD[1], b: '#5fb8e8' }],
  crown: [['y...y...y', 'yy.hyy.yy', 'hyyyyyyyy', 'dryybyyrd'], 4, { y: GOLD[1], h: GOLD[2], d: GOLD[0], r: '#e8505b', b: '#4aa3e8' }],
};
HATS.bee = [['oo....oo', 'ok....ko', '.k....k.', '..k..k..', '.kkkkkk.', 'kkkkkkkk'], 3, { o: GOLD[1], k: '#2b2740' }];
const hatArt = (d, id, x, y, flip) => { const [rows, c, pal] = HATS[id], w = rows[0].length; inked(d, flip ? x - (w - 1 - c) : x - c, y + 1 - rows.length, rows, pal, flip); };
function figure(d, P, o = {}) {
  P.dx = Math.round(P.dx); P.dy = Math.round(P.dy); P.hx = Math.round(P.hx); P.hy = Math.round(P.hy); P.by = Math.round(P.by);
  const [BODY, WING, LINE, ORANGE] = COLOURS[o.colour] || COLOURS.white, f = o.f || 0, on = wears(o), low = v => (P.rot || P.dy ? v : Math.min(v, 55));
  inFrame(P.dx, P.dy, P.rot, 38, 43, () => {
    for (const [x, u, v] of [[41, P.l1x, P.l1y], [33, P.l2x, P.l2y]]) {
      const [hx, hy] = hips(P, x + 1, 47), X = x + u, Y = 54 + Math.round(v); if (hy > 52 && v > -2) { part(d, l => rect(l, X - 4, Y, 7, 2), ORANGE); continue; }
      part(d, l => { line(l, hx - .6, hy, X, Y - 1, 1, 2); const t = P.toe * (v < -.5 ? 1 : 0); blob(l, [[X - 4.4, Y + .4 + t], [X + .6, Y - 1], [X + 2.6, Y], [X + 2.6, Y + 1.9], [X - 5, Y + 1.9 + t]]); }, ORANGE);
    }
    const body = fn => inFrame(0, P.by, P.lean * DEG, 39, 47, fn), w = P.wing, far = P.far || w;
    if (far > .15) body(() => part(d, l => blob(l, raised(far, 40, 41.4, .84)), [WING[0], mix(WING[0], WING[1], .55), WING[1]]));
    o.behind?.(d);
    const bee = on.includes('bee'); if (bee) body(() => part(d, l => poly(l, [[53, 34 + P.tail], [60, 35.4 + P.tail], [53, 39 + P.tail]]), [INK], { tidy: false }));
    const shape = part(d, l => { body(() => blob(l, [[23, 42 + P.sq], [30, 40.6 + P.sq], [38, 38.4 + P.sq], [46, 37.8 + P.sq], [55 + (P.tail ? -1 : 0), 34 + P.tail], [54, 41.6], [48, 47.6], [38, 50], [28, 49.4], [22.6, 46]])); curve(l, neck(P), 10, 6.6); ell(l, 24 + P.hx, 27 + P.hy, 4.7, 4.3); }, BODY, { n: 2 });
    if (bee) { const t = layer(); body(() => { poly(t, [[25, 37], [60, 28], [60, 56], [20, 56], [20, 44]], 1); for (const x of [30, 38.6, 47.2]) poly(t, [[x, 28], [x + 4.2, 28], [x + 2.6, 56], [x - 1.6, 56]], 2); }); shape.forEach((c, i) => { if (c && t[i]) { const n = Math.max(0, BODY.indexOf(d[i])); d[i] = t[i] > 1 ? ['#1c1a2c', '#2f2b45', '#4d4868'][n] : GOLD[n]; } }); }
    if (P.tuck > .6) head(d, P, o, ORANGE);
    if (on.includes('bat')) cape(d, P, low);
    body(() => { const fold = Math.abs(w) < .12; part(d, l => blob(l, fold ? wingAt(w) : raised(w)), bee ? ['#8fb4d6', '#cfe6f7', '#ffffff'] : WING); if (fold) { rect(d, 37, 44 + P.sq, 4, 1, LINE); rect(d, 41, 43 + P.sq, 3, 1, LINE); } else { const a = lerp(4, -74, w) * DEG, q = (u, v) => [36.5 + u * Math.cos(a) - v * Math.sin(a), 43.4 + u * Math.sin(a) + v * Math.cos(a)]; line(d, ...q(6, 1.4), ...q(9.5, 1), LINE); line(d, ...q(4, 2.6), ...q(6, 2.4), LINE); } });
    if (on.includes('bat')) cape(d, P, low, true); if (on.includes('winter')) scarf(d, P); if (on.includes('tie')) tie(d, P, low); if (on.includes('bell')) bell(d, P); if (on.includes('bow')) { const p = neck(P), [x, y] = along(p, .4), s = -clamp(P.face, -1, 1); for (const k of [-1, 1]) part(d, l => blob(l, [[x + s * 3, y], [x + s * 3 + k * 5.5, y - 3.4], [x + s * 3 + k * 6.4, y], [x + s * 3 + k * 5.5, y + 3.4]]), REDS); part(d, l => ell(l, x + s * 3, y, 1.8, 1.9), REDS, { tidy: false }); }
    if (!(P.tuck > .6)) head(d, P, o, ORANGE);
  });
}
const STRIPE = ['#1f3f7a', '#2f62b8', '#6fa0ea'];
const tie = (d, P, low) => { const [x, y] = along(neck(P), .36), g = -clamp(P.face, -1, 1), s = g < 0 ? -1 : 1, X = u => x + g * 3.6 + s * u, v = -P.vx * s; part(d, l => blob(l, [[X(-1), y + 1], [X(1.6), y + 1], [X(3) + v, low(y + 9)], [X(1) + v * 1.4, low(y + 13)], [X(-2) + v, low(y + 9)]]), STRIPE, { n: 1 }); line(d, X(-.6) + v * .6, low(y + 6), X(2) + v * .6, low(y + 5), GOLD[1]); line(d, X(-.8) + v, low(y + 9), X(2) + v, low(y + 8), GOLD[1]); part(d, l => ell(l, X(.2), y, 2, 1.8), STRIPE, { tidy: false }); };
const bell = (d, P) => { const p = neck(P), [x, y] = along(p, .42), [u, v] = along(p, .3), a = Math.atan2(y - v, x - u) + Math.PI / 2, c = Math.cos(a), z = Math.sin(a), g = -clamp(P.face, -1, 1), q = i => [x + i * c, y + i * z], t = Math.min(P.rot || P.dy ? 99 : 52, y + 3.6); line(d, ...q(-4.4), ...q(4.4), REDS[1], 2); part(d, l => ell(l, x + g * 3 - P.vx * .4, t, 2.6, 2.6), GOLD, { n: 1 }); rect(d, x + g * 3 - P.vx * .4, t + 1, 1, 1, INK); };
/* the night hero: his cape lies over his back and flies out behind him when he moves */
function cape(d, P, low, clasp) {
  const [nx, ny] = along(neck(P), .2);
  if (clasp) { part(d, l => blob(l, [[nx - 5.4, ny - 3], [nx + 5, ny - 4], [nx + 6, ny + 1], [nx, ny + 3.4], [nx - 6, ny + 2]]), NAVY, { n: 1 }); const by = low(ny + 7) - 1; part(d, l => ell(l, nx - 1.6, by, 3.4, 2.6), GOLD, { tidy: false }); art(d, nx - 3, by - 1, ['#.#.#', '#####', '.#.#.'], { '#': INK }); return; }
  const w = Math.max(0, P.wing), v = P.vx * -1.2, u = P.vy * -.8, end = 58 + v + 4 * w, y = P.by;
  part(d, l => blob(l, [[nx - 1, ny - 3], [36, 36 + y - 3 * w], [48, 34 + y - 4 * w + u], [end, low(37 + y - 5 * w + u)], [end + 2, low(43 + y - 2 * w + u)], [end - 3, low(42 + y + u)], [end - 5, low(47 + y + u)], [end - 10, low(44 + y + u)], [end - 14, low(49 + y + u)], [end - 19, low(45 + y)], [nx + 6, ny + 3]]), NAVY, { n: 2 });
}
const SCARF = ['#5a3fa8', '#8b62e0', '#b496f5'];
function scarf(d, P) {
  const p = neck(P), [x, y] = along(p, .42), [u, v] = along(p, .3), a = Math.atan2(y - v, x - u) + Math.PI / 2, c = Math.cos(a), s = Math.sin(a), w = 5.6, q = (i, j) => [x + i * c - j * s, y + i * s + j * c], back = P.face < 0 ? -1 : 1, [bx, by] = q(w - 1, 0);
  const low = v => (P.rot || P.dy ? v : Math.min(v, 54.6));    // the end lies on the floor when he does
  part(d, l => blob(l, [[bx - 2, by - 1.6], [bx + 3 - P.vx, low(by - 1 - P.vy * .5)], [bx + 9 - P.vx * 2, low(by + 1 - P.vy)], [bx + 10 - P.vx * 2, low(by + 4 - P.vy)], [bx + 5 - P.vx, low(by + 3.4 - P.vy * .5)], [bx - 1, low(by + 2)]]), SCARF); for (const i of [6.6, 8.4]) put(d, bx + i - P.vx * 1.8, low(by + 3.4 - P.vy), GOLD[1]);
  part(d, l => poly(l, [q(-w - .4, -2), q(w, -2), q(w + .6, 0), q(w, 2.4), q(-w, 2.4), q(-w - 1, 0)]), SCARF); for (const i of [-4, 0, 3.6]) { put(d, ...q(i, -.6), GOLD[1]); put(d, ...q(i, .6), GOLD[1]); }
}
/* his beak from the front, always straight */
const beakOn = (d, b, C) => { const [u, v] = at(24, 28), n = Math.round(b * 2), pal = { a: C[2], b: C[1], c: C[0], r: '#c24e60' }, draw = () => art(d, u - 2, v - 1, ['.aa..', 'aabbb', 'abbbb', ...(n ? ['crrrc', ...(n > 1 ? ['crrrc'] : []), 'bbbbb'] : ['ccccc']), '.bbb.'], pal); if (M[0] > .8) still(draw); else draw2(d, C, n); };
const draw2 = (d, C, n) => { ell(d, 24, 29.4 + n * .5, 2.5, 2.2 + n * .5, C[1]); line(d, 22, 30, 26, 30, C[0]); };
function head(d, P, o, ORANGE) {
  const fc = P.face, b = clamp(P.beak), e = P.eye || 'calm';
  inFrame(P.hx, P.hy, P.ha * DEG, 24, 27, () => {
    const X = x => 24 + (x - 24) * fc, jaw = b * 34 * DEG, q = (x, y, a) => { const u = x - 19, v = y - 28; return [X(19 + u * Math.cos(a) - v * Math.sin(a)), 28 + u * Math.sin(a) + v * Math.cos(a)]; }, side = Math.abs(fc) > .45;
    if (!side) { o.held?.(d); beakOn(d, b, ORANGE); }
    else {
      part(d, l => poly(l, [q(20, 29.99, -jaw), q(20, 31, -jaw), q(15, 31, -jaw), q(14, 30, -jaw)]), b > .2 ? ORANGE : [ORANGE[0]], { tidy: false });
      if (b > .25) poly(d, [q(19.5, 28, 0), q(19.5, 30.4, -jaw), q(15.4, 30.4, -jaw), q(15.6, 28.6, 0)], '#c24e60');
      o.held?.(d); part(d, l => poly(l, [q(20, 25, b * .22), q(18, 25, b * .22), q(18, 26, b * .22), q(15, 26, b * .22), q(15, 27, b * .22), q(12, 27, b * .22), q(12, 29, b * .22), q(20, 29, b * .22)]), ORANGE, { tidy: false }); put(d, ...q(16, 27, b * .22), ORANGE[0]);
    }
    const C = (COLOURS[o.colour] || COLOURS.white)[4]; if (side) eye(d, X(22.5), 26, e, P, Math.sign(fc), o.f || 0, C); else for (const m of [1, -1]) eyeAt(d, m > 0 ? 21 : 27, 25, e, P, m, C);
    if (P.shades) { const n = P.shades; inFrame(0, -8 * (1 - n), 0, 0, 0, () => { line(d, X(18), 25, X(28), 25, INK); part(d, l => poly(l, [[X(19), 25], [X(25), 25], [X(24), 28.4], [X(20), 28.4]]), ['#23253a', '#3a3e5c', '#9fd4ff'], { tidy: false }); }); }
    if (P.nohat) return o.onHead?.(d, X); const on = wears(o), hat = on.find(k => HATS[k]);
    if (on.includes('bat')) { const N = side ? [[17.8, 27], [19, 22.6], [24, 21.4], [29, 23], [29.4, 30], [25, 31.4], [22.6, 27.6]] : [[18.4, 28], [19.4, 22.8], [24, 21.6], [28.6, 22.8], [29.6, 28], [27, 27], [24, 26], [21, 27]]; const Z = side ? X : x => x; part(d, l => { blob(l, N.map(([x, y]) => [Z(x), y])); for (const k of side ? [22, 26.4] : [20.4, 27.6]) poly(l, [[Z(k - 1.8), 23.4], [Z(k + (side ? .8 : k < 24 ? -.8 : .8)), 17.4], [Z(k + 1.8), 23.4]]); }, NAVY, { n: 1 }); for (const k of side ? [21] : [20.6, 25.6]) { const [u, v] = at(Z(k + 1), 25); still(() => { rect(d, Math.round(u) - 1, v, 3, e === 'shut' || e === 'happy' ? 1 : 2, WHITE); }); } }
    if (hat) { if (M[0] < .85) hatArt(d, hat, 24, 22, fc < 0); else { const k = clamp(P.tuck), [u, v] = at(24, 21.6), [m, n] = at(24, 27); still(() => hatArt(d, hat, Math.round(lerp(u, m, k)), Math.round(lerp(v, n - 4.6, k)), fc < 0)); } /* asleep it sits over his head, not over the top of his tilted one */ }
    o.onHead?.(d, X);
  });
}
let LEVEL = null;     // small eyes stay straight when his head tilts a little
/* seen from the front he has two, each with its outer edge at x; m is the way to his beak */
function eyeAt(d, x, y, e, P, m, C = INK) {
  if (M !== LEVEL && M[0] > .8) { const [u, v] = at(x, y); return still(() => { LEVEL = M; eyeAt(d, u, v, e, P, m, C); }); }
  x = Math.round(x); const p = (...l) => { for (const [i, j] of l) put(d, x + i * m, y + j, C); }, ly = clamp(Math.round(P.ly), -1, 1), pupil = v => p([0, v], [1, v], [0, v + 1], [1, v + 1]);
  if (e === 'wide') { part(d, l => ell(l, x + .5 * m, y + .4, 2.2, 2.5), [WHITE], { tidy: false }); for (const j of [0, 1]) put(d, x + m, y + j + Math.round(ly * .6), INK); }
  else if (e === 'shut') p([0, 1], [1, 1], [2, 1]); else if (e === 'happy') p([0, 1], [1, 0], [2, 1]); else if (e === 'x') p([0, -1], [2, -1], [1, 0], [0, 1], [2, 1]);
  else if (e === 'mad') { pupil(0); p([0, -2], [1, -1], [2, 0]); } else if (e === 'sad') { pupil(0); p([0, -1], [1, -2], [2, -2]); }
  else if (e === 'open') { pupil(ly); p([0, ly + 2], [1, ly + 2]); } else pupil(0);
}
/* (x, y): the top left of his 2 x 2 pupil */
function eye(d, x, y, e, P, s, f, C = INK) {
  if (M !== LEVEL && M[0] > .8) { const [u, v] = at(x + .5, y); return still(() => { LEVEL = M; eye(d, Math.round(u) - .5 + .5, Math.round(v), e, P, s, f, C); }); }
  const lx = clamp(Math.round(P.lx), -1, 1) , ly = clamp(Math.round(P.ly), -1, 1), L = (a, b, c, g) => line(d, x + .5 + (a - .5) * s, y + b, x + .5 + (c - .5) * s, y + g, C), px = x - .5;
  if (e === 'calm') { L(-1, -1, 3, -1); rect(d, px + lx, y, 2, 2, C); }
  else if (e === 'open') { rect(d, px + lx, y - 1 + ly, 2, 3, C); }
  else if (e === 'wide') { part(d, l => ell(l, x, y + .4, 2.5, 2.5), [WHITE], { tidy: false }); rect(d, px + lx, y + ly * .6, 2, 2, INK); }
  else if (e === 'shut') L(-1, 1, 2, 1); else if (e === 'happy') { L(-1, 1, 0, 0); L(0, 0, 1, 0); L(2, 1, 2, 1); }
  else if (e === 'mad') { rect(d, px, y, 2, 2, C); L(-2, 0, -1, 0); L(0, -1, 1, -1); L(2, -2, 3, -2); }
  else if (e === 'sad') { rect(d, px, y, 2, 2, C); L(-2, -2, -1, -2); L(0, -1, 1, -1); L(2, 0, 3, 0); }
  else if (e === 'x') { for (const [i, j] of [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]]) put(d, x + i, y + j, C); }
}
/* anything he needs comes from under his wing, and goes back there. k runs from 0 to 1 */
let TURN = 1, GROWN = 1, AWAY = 0;     // a long thing he carries turns with his head, and comes out from under the wing bit by bit
const pull = (a, k, P, m) => {
  const back = bump(k, 0, .36, .5, .86), out = go(k, .5, .92), u = 1 - 2 * bump(k, .04, .24, .56, .8); P.hx = lerp(P.hx, 9, back); P.hy = lerp(P.hy, 11, back); P.face = lerp(P.face, u, 1); P.ha = lerp(P.ha, 24, back); P.wing = Math.max(P.wing, .22 * bump(k, .1, .3, .56, .8)); P.eye = k < .5 ? 'shut' : 'calm';
  TURN = k > .9 ? 1 : P.face; GROWN = go(k, .32, .56); AWAY = 1 - go(k, .86, 1);
  const [x, y] = tip(P), [tx, ty] = a.at; return { x: lerp(x, tx, go(k, .86, 1)), y: lerp(y + 4, ty, go(k, .86, 1)), size: go(k, .32, .5), beak: k < .9 };
};
const straw = (d, y) => { part(d, l => poly(l, [[18, y], [59, y], [55, 57], [22, 57]]), WOOD, { tidy: false }); for (let i = 0; i < 9; i++) line(d, 18 + i * 4.4, 56 - (i % 3), 23 + i * 4, y + (i % 2), i % 2 ? '#d8a868' : WOOD[0]); };
/* ---- the animations ----
   pose(f)       numbers from REST to change, plus an eye
   bg, fx        what is drawn behind and in front of him; held goes in his beak
   item, at      something he takes out first, and where it stands
   once          plays through and stops; the others are loops
   speed         how far he moves over the floor per frame, for walking */
const A = {}, add = (id, group, name, def) => { A[id] = { group, name, len: LOOP, ...def }; }, EGG = 'Easter eggs';
const step = (f, v, n, lift) => { const foot = k => { k = ((k % n) + n) % n; const h = n / 2; return k < h ? [v * (k - h / 2), 0] : [v * (h / 2 - (k - h)), -lift * arc((k - h) / h)]; }, [a, b] = foot(f), [c, e] = foot(f + n / 2); return { l1x: a, l1y: b, l2x: c, l2y: e, toe: 1.5 }; };
const breathe = f => ({ sq: wave(f, 2) > .3 ? 1 : 0 });
const PECK = { hx: -7, hy: 18, ha: -52, lean: -10 }, SIT = { by: 6, l1y: 0, l2y: 0 };
const pose = (a, k) => Object.fromEntries(Object.entries(a).map(([n, v]) => [n, (REST[n] || 0) + (v - (REST[n] || 0)) * k]));
const plus = (...p) => { const o = {}; for (const q of p) for (const k in q) o[k] = typeof q[k] === 'number' && k in o && k !== 'face' ? o[k] + q[k] : q[k]; return o; };
const lines = (d, P, f) => { const [x, y] = tip(P), n = f % 6 < 3 ? 0 : 1; for (const [i, j, r] of [[-4, -8, ['.#', '#.']], [-8, -4, ['##.', '..#']], [-10, 1, ['##']], [-7, 6, ['..#', '##.']]]) art(d, x + i - n, y + j, r, { '#': '#cfc8ff' }); };
const shout = (d, x, y, t, k, c = '#ffd166') => grow(d, k, x + 9, y + 5, l => part(l, m => word(m, x, y, t, 1), [c, c, c], { tidy: false }));
const honking = (f, a, b) => { const k = bump(f, a, a + 4, b - 4, b); return { ...pose({ hx: -5, hy: 6, lean: -8, beak: 1, wing: 1.02, far: .9, ha: 4 }, k), eye: k > .2 ? 'mad' : 'calm' }; };
const pointer = (d, x, y) => inked(d, x, y, ['#', '##', '###', '####', '#####', '######', '#######', '####', '#.##', '...##', '...##'], { '#': WHITE });
/* his own colour: feathers that come off him, and what the mirror shows */
const coat = o => (COLOURS[o?.colour] || COLOURS.white)[0];
const feather = (d, x, y, a = 0, o) => inFrame(x, y, a, 0, 0, () => part(d, l => blob(l, [[0, 0], [2.4, -3], [2, -8], [0, -10], [-2, -7], [-1.8, -3]]), coat(o), { tidy: false }));
const plume = (d, k, x, y, s = 1, o) => { if (k < 0 || k > 26) return; feather(d, x + s * (k * .5) + Math.sin(k / 4) * 4, Math.min(55, y - 6 * arc(Math.min(1, k / 12)) + k * .8), Math.sin(k / 4) * .9 + s, o); };
/* a gosling, facing left; (x, y) is under its feet */
const gosling = (d, x, y, f = 0, o = {}) => { const s = f % 8 < 4 ? 1 : 0, c = [['#c99a2e', '#ffd95e', '#fff2ad'], ['#8b8a78', '#cfcaa4', '#efeccd'], ['#c98a1b', '#f7c548', '#ffe9a0'], ['#d98aa8', '#ffc3d6', '#ffe6ef'], ['#5f7fae', '#9fc4ef', '#d9ecff']][(o.kind || 0) % 5]; still(() => {
  const b = o.walk ? s + 1 : 1, h = -(o.up || 0);
  part(d, l => { ell(l, x + 1.5, y - 3.4 - b, 3.6, 2.6); ell(l, x - 1, y - 7 - b + h, 2.5, 2.5); rect(l, x - 2, y - 7 - b + h, 3, 4 - h); }, c); if (o.walk) { rect(d, x - 1 - s, y - 1 - s, 2, 2 + s, '#f78f35'); rect(d, x + 2 + s, y - 1 - s, 2, 2 + s, '#f78f35'); } else { rect(d, x - 1, y - 1, 2, 2, '#f78f35'); rect(d, x + 2, y - 1, 2, 2, '#f78f35'); } rect(d, x - 5, y - 7 - b + h, 2, 1, '#f78f35'); if (o.open) rect(d, x - 5, y - 5 - b + h, 2, 1, '#d2601f'); put(d, x - 2, y - 8 - b + h, INK); o.gear?.(d, x - 1, y - 10 - b + h); }); };

// waiting
add('idle', 'Waiting', 'Stands there', { pose: f => ({ track: 1, ...breathe(f), hy: wave(f, 2, -.08) > .3 ? 1 : 0 }) });
add('sway', 'Waiting', 'Shakes his tail', { len: 96, pose: f => ({ ...breathe(f), tail: f > 50 && f < 74 ? 2 * Math.sin(f * 1.3) : 0, lean: 3 * bump(f, 44, 50, 74, 80), face: keys(f, [0, 1], [8, 1], [14, -1], [34, -1], [40, 1]), hx: 2 * bump(f, 8, 14, 34, 40), eye: f > 9 && f < 13 || f > 35 && f < 39 ? 'shut' : 'calm' }) });
add('stare', 'Waiting', 'Stares at you', { len: 96, pose: f => { const k = bump(f, 6, 14, 82, 92); return { ...breathe(f), face: 1 - .9 * k, hy: 3 * k + 2 * bump(f, 40, 52, 82, 90), ha: 10 * bump(f, 40, 52, 66, 74), eye: f > 28 && f < 31 ? 'shut' : k > .5 ? 'open' : 'calm' }; } });
add('preen', 'Small moments', 'Tidies his feathers', { len: 72, once: 1, pose: f => { const k = bump(f, 2, 12, 56, 68), n = k > .95 ? Math.sin(f * 1.1) : 0; return { face: 1 - 2 * bump(f, 2, 10, 58, 68), hx: 13 * k + n, hy: 13 * k + n, ha: 20 * k, wing: .16 * k, eye: k > .4 ? 'shut' : 'calm', beak: n > .3 ? .4 : 0 }; }, fx: (d, f, P, o) => plume(d, f - 34, 46, 40, 1, o) });
add('yawn', 'Small moments', 'Yawns', { once: 1, pose: f => { const k = bump(f, 4, 14, 28, 38); return { hy: -2 * k, ha: 26 * k, beak: k, sq: -Math.round(k), eye: k > .3 ? 'shut' : 'calm' }; } });
add('flap', 'Small moments', 'Stretches his wings', { once: 1, pose: f => { const k = bump(f, 4, 12, 32, 42); return { wing: k * (.85 + .2 * Math.sin(f * 1.4) * bump(f, 14, 18, 28, 32)), lean: 10 * k, hy: -2 * k, dy: 0, eye: k > .5 ? 'happy' : 'calm' }; }, fx: (d, f, P, o) => { plume(d, f - 18, 40, 26, 1, o); plume(d, f - 25, 47, 32, 1, o); } });
add('butterfly', 'Small moments', 'Follows a butterfly', { len: 80, once: 1, pose: f => { const a = TAU * f / 40; return { hx: 2 * Math.cos(a) * bump(f, 4, 10, 66, 74), hy: -1.5 * Math.sin(a) * bump(f, 4, 10, 66, 74), ha: 12 * bump(f, 4, 10, 48, 54) - 14 * bump(f, 50, 54, 64, 72), beak: f > 52 && f < 56 ? 1 : 0, face: keys(f, [56, 1], [60, 1], [80, 1]), ly: f < 50 ? -1 : 0, eye: f > 56 && f < 66 ? 'wide' : f > 6 && f < 56 ? 'open' : 'calm' }; }, fx: (d, f, P, o) => { const a = TAU * f / 40, k = ramp(f, 0, 6) * (1 - ramp(f, 72, 79)), top = wears(o).some(q => HATS[q]) ? 11 : 20, x = f < 56 ? 8 + 9 * Math.cos(a) + 1 : lerp(15, 21, go(f, 56, 62)), y = f < 56 ? 12 + 5 * Math.sin(a * 2) : lerp(12, top, go(f, 56, 62)), up = f % 6 < 3; if (k > .1) inked(d, x - 3, y - 2 - (f > 72 ? (f - 72) * 2 : 0), up ? ['##.##', '#####', '.#.#.'] : ['.#.#.', '.###.', '.#.#.'], { '#': '#ff9d3f' }); } });

// loading
add('load', 'Loading a model', 'Flaps up to speed', { pose: f => { const s = Math.sin(TAU * f / 6); return { wing: .55 + .42 * s, dy: -2 - Math.round(1.5 * -s), l1x: 1, l2x: -1, l1y: 2, l2y: 2, lean: 6, hy: -s, eye: 'mad' }; }, fx: (d, f) => { for (const s of [0, 12, 24, 36]) dust(d, (f + s) % 48 % 12, 38, 10); } });
add('nest', 'Loading a model', 'Builds a nest', { keep: 0, len: 96, pose: f => { const g = f % 48, k = bump(g, 2, 10, 18, 26); return { ...pose(PECK, k), face: 1 - 2 * bump(g, 24, 30, 40, 46), hx: lerp(-6 * k, 9, bump(g, 24, 32, 40, 46)), hy: lerp(18 * k, 15, bump(g, 24, 32, 40, 46)), by: 1, eye: k > .5 ? 'shut' : 'calm' }; }, held: (d, f, P) => { const g = f % 48; if (g > 12 && g < 38) { const [x, y] = tip(P); line(d, x - 5, y - 1, x + 5, y + 1, WOOD[2]); } }, bg: d => straw(d, 49), fx: d => straw(d, 52) });

// thinking
const dots = (d, f, P, k = 1) => bubble(d, 1 + P.hx, 4, 17, 9, (x, y) => { for (let i = 0; i < 3; i++) rect(d, x + 3 + i * 4, y + 4 - (((f - i * 4 + 48) % 24) < 6 ? 2 : 0), 2, 2, '#5b55a0'); }, k);
add('think', 'Thinking', 'Has a thought', { pose: f => ({ ...breathe(f), ha: 12, hy: -1, ly: -1, lx: -1, eye: f % 48 > 28 && f % 48 < 31 ? 'shut' : 'open' }), fx: (d, f, P) => dots(d, f, P) });
add('pace', 'Thinking', 'Paces up and down', { len: 96, pose: f => { const g = f % 48; return { ...step(f, .9, 16, 3), hy: 4, hx: wave(f, 3) > 0 ? -1 : 0, face: 1, ha: -8, eye: 'half', dx: 0 }; }, speed: .9 });
add('ponder', 'Thinking', 'Counts on his feathers', { pose: f => ({ wing: .32 + .04 * (f % 12 < 3 ? 1 : 0), face: -1, hx: 5, hy: 5 + (f % 12 < 3 ? 1 : 0), ha: 6, eye: 'open', ly: 1 }), fx: (d, f) => { const n = (f / 12 | 0) + 1; for (let i = 0; i < n; i++) { const k = i === n - 1 ? ramp(f % 12, 0, 4) : f > 44 ? 1 - ramp(f, 44, 48) : 1; grow(d, k, 20 + i * 5, 14, l => part(l, m => rect(m, 19 + i * 5, 10, 2, 5), GOLD, { tidy: false })); } } });

// writing the answer
const DESK = { hx: -3, hy: 6, lean: -4 };
const tap = (f, n) => { const g = f % n; return g < 2 ? 1 : g < 3 ? .5 : 0; };
add('work', 'Writing the answer', 'Pecks it in', { bg: (d, f) => laptop(d, -5, 55, 1, f, 1), pose: f => { const n = tap(f, 6), i = Math.floor(f / 6) % 4; return { hx: -5 - [0, 2, 1, 3][i] + 0, hy: 12 + 8 * n, ha: -46, lean: -8, eye: 'calm' }; } });
add('rush', 'Writing the answer', 'Pecks like mad', { bg: (d, f) => laptop(d, -5, 55, 1, f, 1), pose: f => { const n = f % 4 < 2 ? 1 : 0; return { hx: -5 - (Math.floor(f / 4) % 3) * 2, hy: 12 + 8 * n, ha: -46, lean: -8 - n * 2, wing: .3 + .12 * (f % 4 < 2 ? 1 : 0), dy: 0, eye: 'mad' }; }, fx: (d, f) => { for (let i = 0; i < 4; i++) { const k = (f + i * 3) % 12; if (k < 8) raw(d, -2 + (i * 37 % 11) - k * .6, 48 - k * 2, ['#8fd6ff', '#ffd166', '#b496f5', WHITE][i]); } } });
const paper = (d, f) => { part(d, l => poly(l, [[-6, 55.9], [14, 55.9], [17, 51], [-3, 51]]), ['#d9cfae', PAPER, WHITE], { tidy: false }); const n = f / 48 * 3; for (let i = 0; i < 3; i++) { const k = clamp(n - i); if (k > 0) line(d, 12 - i, 52 + i, 12 - i - 13 * k, 52 + i, '#8f8bb8'); } };
add('scribe', 'Writing the answer', 'Writes with his own feather', { bg: paper, pose: f => { const n = f / 16 % 1, i = Math.floor(f / 16); return { hx: 1 - 10 * (n < .85 ? n / .85 : 1 - (n - .85) / .15), hy: 9 + i + Math.round(Math.sin(f * 1.8) * .7), ha: -14, lean: -6, eye: 'calm' }; }, held: (d, f, P, o) => { const [x, y] = tip(P); feather(d, x + 1, Math.round(y) + 9, .35, o); } });

// using tools
add('read', 'Using tools', 'Looks it up', { bg: (d, f, P) => book(d, 2, 56, clamp(Math.min(P._.age, P._.left) / 7), f), pose: f => ({ hx: -5 + 2 * wave(f, 2), hy: 9, ha: -26, lean: -5, ly: 1, eye: 'open' }) });
const FOUND = ['sock', 'key', 'fish', 'shoe'];
add('dig', 'Using tools', 'Digs for it', { len: 96, bg: (d) => { ell(d, 10, 56, 8, 1.6, INK); ell(d, 10, 56, 6, .9, '#4a3323'); }, post: (d, f) => d, pose: f => { const g = f % 48, k = bump(g, 2, 8, 24, 30); return { hx: -9 * k - 2, hy: 26 * k, ha: -62 * k, lean: -18 * k, by: 0, tail: g > 8 && g < 24 ? 2 * Math.sin(g * 1.5) : 0, l1x: 0, eye: k > .4 ? 'shut' : g > 30 && g < 44 ? 'open' : 'calm', lx: -1 }; }, held: (d, f, P) => { const g = f % 48; if (g > 24 && g < 46) { const [x, y] = tip(P); grow(d, 1 - ramp(g, 42, 46), x, y + 9, l => ITEMS[FOUND[f < 48 ? 0 : 1]](l, x, y + 9)); } }, fx: (d, f) => { const g = f % 48; for (let i = 0; i < 5; i++) { const k = (g - 8 - i * 3); if (k > 0 && k < 10) rect(d, 10 + (i % 2 ? 1 : -1) * k * 1.2, 53 - 12 * arc(k / 10), 2, 2, i % 2 ? '#6b4a30' : '#8a5a3b'); } } });
add('fetch', 'Using tools', 'Pulls it out of a hat box', { item: 'note', at: [8, 55], pose: f => ({ hx: -4 + 2 * wave(f, 1), hy: 8, ha: -20, lean: -4, ly: 1, eye: 'open' }), always: 1, fx: (d) => ITEMS.note(d, 8, 55) });
delete A.fetch;

// needs you
add('wave', 'Needs you', 'Waves a wing', { pose: f => ({ wing: .85 + .16 * Math.sin(TAU * f / 8), far: .01, face: .1, lean: 4, eye: f % 48 < 30 ? 'happy' : 'open' }) });
add('honk', 'Needs you', 'HONK', { len: 56, pose: f => plus(honking(f, 6, 24), honking(f, 26, 42)), fx: (d, f, P) => { if (P.beak > .5) lines(d, P, f); shout(d, -12, 10, 'HONK!', Math.min(ramp(f, 8, 12), 1 - ramp(f, 44, 50))); } });
A.honk.pose = f => { const p = f < 25 ? honking(f, 6, 24) : honking(f, 26, 44); return p; };
add('ask', 'Needs you', 'Has a question', { pose: f => ({ ...breathe(f), ha: 14 * flip(f, 24, 8), eye: 'open' }), fx: (d, f, P) => bubble(d, 3, 0, 11, 11, (x, y) => word(d, x + 4, y + 3, '?', '#5b55a0'), 1) });
add('knock', 'Needs you', 'Pecks at the screen', { len: 48, pose: f => { const k = [6, 12, 18].some(s => f >= s && f < s + 3) ? 1 : 0; return { face: 0, hy: 4 + 3 * k, hx: -2, ha: 0, beak: 0, sq: k, eye: f > 22 && f < 44 ? 'open' : 'mad', lx: f > 24 ? flip(f, 10) : 0 }; }, fx: (d, f) => { for (const s of [6, 12, 18]) { const k = f - s; if (k >= 0 && k < 4) for (const [i, j] of [[-6, 4], [6, 4], [-7, 0], [7, 0], [0, 7]]) raw(d, 22 + i * (1 + k * .15), 36 + j * (1 + k * .15), WHITE); } } });
add('mine', 'Needs you', 'Has your pointer', { pose: f => ({ ...step(f, 1.1, 12, 3), hy: -1 + (f % 6 < 3 ? 1 : 0), ha: 6, tail: 1.4 * wave(f, 4), eye: 'happy', lean: 3 }), held: (d, f, P) => { const [x, y] = tip(P); pointer(d, x, y - 2); }, speed: 1.1 });

// done
add('party', 'Done', 'Jumps for joy', { len: 56, once: 1, pose: f => { const j = [[4, 20], [22, 38]].map(([a, b]) => f > a && f < b ? arc((f - a) / (b - a)) : 0).reduce((a, b) => a + b); return { dy: -13 * j, by: f < 5 || f > 38 && f < 42 || f > 19 && f < 23 ? 2 : 0, wing: j > 0 ? .75 + .3 * Math.sin(f * 1.6) : 0, l1y: 2 * j, l2y: 2 * j, ha: 14 * j, beak: j > .3 ? 1 : 0, eye: j > 0 ? 'happy' : 'calm' }; }, fx: (d, f) => { confetti(d, f, 8, 16, 8); confetti(d, f, 60, 12, 20); confetti(d, f, 30, 0, 30); } });
add('dance', 'Done', 'Waddle dance', { len: 48, pose: f => { const s = wave(f, 4), u = wave(f, 2); return { lean: 7 * s, l1y: Math.min(0, 4 * s), l2y: Math.min(0, -4 * s), hx: 2 * u, ha: -8 * u, wing: .2 + .16 * Math.abs(s), face: f < 24 ? 1 - 2 * go(f, 18, 24) : -1 + 2 * go(f, 42, 48), eye: 'happy' }; }, fx: (d, f) => { for (const [x, o] of [[4, 0], [62, 24]]) { const k = (f + o) % 48; if (k < 36) art(d, x + 2 * Math.sin(k / 5), 22 - k / 2, ['.##', '.#.', '.#.', '##.', '##.'], { '#': o ? '#b496f5' : '#ffd166' }); } } });
add('proud', 'Done', 'Wins a medal', { len: 48, item: null, pose: f => ({ ...breathe(f), lean: 12, hy: -4, hx: 2, ha: 14, eye: 'shut' }), fx: (d, f, P) => { const [x, y] = along(neck(P), .12); line(d, x - 6, y - 5, x - 3, y + 1, '#d62f3f', 2); line(d, x + 2, y - 7, x - 2, y + 1, '#a81b2c', 2); part(d, l => ell(l, x - 2.4, y + 3, 3, 3), GOLD); if (f % 24 < 8) star(d, x - 4, y + 1, f % 24 > 2 && f % 24 < 6 ? 2 : 1); } });

// failed
add('tantrum', 'Something failed', 'Throws a tantrum', { len: 48, pose: f => { const s = wave(f, 6); return { hx: -5, hy: 5 + s, lean: -8, beak: f % 16 < 10 ? 1 : .2, wing: .9 + .15 * s, l1y: Math.min(0, 4 * wave(f, 6)), l2y: Math.min(0, -4 * wave(f, 6)), eye: 'mad' }; }, fx: (d, f, P) => { if (f % 16 < 10) lines(d, P, f); smoke(d, f, 25, 24); } });
add('dizzy', 'Something failed', 'Sees stars', { pose: f => ({ by: 6, hx: -1 + 3 * wave(f, 2), hy: 9 + Math.round(wave(f, 4)), ha: 10 * wave(f, 2, .2), beak: .5, wing: -.1, eye: 'x' }), fx: (d, f, P) => stars3(d, f, 24 + P.hx, 20 + P.hy) });
add('faint', 'Something failed', 'Faints', { len: 64, once: 1, hold: 0, pose: f => { const k = go(f, 8, 16), b = go(f, 50, 62), q = k * (1 - b); return { rot: 178 * DEG * q, dy: 3 * q - 9 * arc(clamp((f - 8) / 8)) * (f < 16 ? 1 : 0) - 9 * arc(b), wing: .5 * q, l1y: 4 * bump(f, 24, 27, 28, 31) * -1, eye: f < 8 ? 'wide' : f < 54 ? 'x' : 'calm', beak: q * .5, hy: 14 * q, hx: 2 * q, noshadow: 0 }; }, fx: (d, f) => dust(d, f - 16, 38, 16) });
add('sulk', 'Something failed', 'Sulks', { pose: f => ({ by: 6, face: -1, hx: 6, hy: 12 + (wave(f, 1) > .4 ? 1 : 0), ha: -10, eye: f % 48 > 36 && f % 48 < 40 ? 'shut' : 'sad' }), fx: (d, f) => { const n = Math.floor(f / 6) % 2, S = [[25, 16], [36, 11], [40, 17], [28, 22], [24, 13], [38, 20], [31, 9], [27, 19], [41, 13], [33, 23], [26, 11], [37, 16]].map(([x, y], i) => [x + (hash(i + n * 20) - .5) * 3, y + (hash(i + 9 + n * 20) - .5) * 3]); part(d, l => S.forEach((p, i) => i && line(l, ...S[i - 1], ...p)), ['#cfc8ff'], { tidy: false }); } });

// asleep
add('sleep', 'Asleep', 'Head under his wing', { len: 96, pose: f => ({ by: 6, sq: wave(f / 2, 2) > .2 ? 1 : 0, tuck: 1, face: -1, hx: 12, hy: 13 + (wave(f / 2, 2) > .2 ? 1 : 0), ha: 30, eye: 'shut' }), fx: (d, f) => zz(d, f % 48, 30, 26) });
add('oneleg', 'Asleep', 'Sleeps on one leg', { len: 96, pose: f => ({ l2y: -5, l2x: 3, l1x: -4, lean: 2 * wave(f / 2), tuck: 1, hx: 11, hy: 10, face: -1, ha: 26, eye: 'shut', sq: wave(f / 2, 2) > .2 ? 1 : 0 }), fx: (d, f) => zz(d, f % 48, 20, 22) });
add('wake', 'Waking up', 'Shoots up', { once: 1, pose: f => { const k = 1 - go(f, 3, 8), j = f > 4 && f < 16 ? arc((f - 4) / 12) : 0; return { by: 6 * k, tuck: +(k > .7), face: 1 - 2 * k, hx: 12 * k, hy: 13 * k - 3 * bump(f, 6, 9, 24, 34), ha: 30 * k, dy: -8 * j, wing: .8 * j, beak: j > .2 ? 1 : 0, eye: f < 4 ? 'shut' : f < 30 ? 'wide' : 'calm', lx: f > 18 ? flip(f, 5, 2) : 0 }; }, fx: (d, f, P) => { if (f > 6 && f < 14) lines(d, P, f); } });
add('stretch', 'Waking up', 'Has a long stretch', { len: 64, once: 1, pose: f => { const k = 1 - go(f, 4, 16), a = bump(f, 18, 26, 36, 42), b = bump(f, 40, 48, 54, 62); return { by: 6 * k, tuck: +(k > .7), face: 1 - 2 * k, hx: 12 * k - 5 * a, hy: 13 * k + 8 * a - 4 * b, ha: 30 * k + 20 * b, lean: -10 * a + 6 * b, l1x: 9 * a, l1y: -2.4 * a, wing: .9 * b, beak: b * .8, eye: f < 14 || a > .4 || b > .4 ? 'shut' : 'calm' }; } });

// you click
add('hearts', 'You click', 'Likes you, secretly', { once: 1, pose: f => { const k = bump(f, 2, 8, 34, 44); return { face: 1 - .85 * k, ha: 8 * k, hy: 1 * k, tail: k * 2 * Math.sin(f), eye: k > .5 ? 'happy' : 'calm' }; }, fx: (d, f) => hearts(d, f, 24, 12) });
add('nuzzle', 'You click', 'Leans in', { once: 1, pose: f => { const k = bump(f, 2, 10, 34, 44); return { hx: (-7 + 2 * Math.sin(f / 2.5)) * k, hy: 6 * k, ha: 16 * k, lean: -6 * k, eye: k > .4 ? 'happy' : 'calm' }; }, fx: (d, f) => hearts(d, f, 14, 22, 2, 14) });
add('ruffle', 'You keep clicking', 'All ruffled', { len: 48, once: 1, pose: f => { const k = bump(f, 0, 4, 32, 42), s = Math.sin(f * 2.2) * k; return { lean: 5 * s, hx: 2 * s, wing: .35 * k + .12 * s, sq: -k, tail: 2 * s, eye: k > .3 ? 'mad' : 'calm', beak: k > .5 && f % 10 < 5 ? .8 : 0 }; }, fx: (d, f, P, o) => { for (let i = 0; i < 4; i++) plume(d, f - 6 - i * 4, 42 + i * 3, 30 + i % 2 * 3, 1, o); } });
add('snap', 'You keep clicking', 'Snaps at you', { len: 40, once: 1, pose: f => { const k = [6, 16, 26].map(s => bump(f, s, s + 2, s + 3, s + 7)).reduce((a, b) => Math.max(a, b)); return { hx: -10 * k, hy: 4 + 4 * k - 4 * ramp(f, 32, 39), ha: 6 * k, lean: -10 * k, beak: f % 10 === 7 ? 1 : f % 10 > 7 ? 0 : .7 * k, wing: .3 * k, eye: f < 34 ? 'mad' : 'calm' }; } });

// you pick him up
add('drag', 'You pick it up', 'Flaps and kicks', { pose: f => ({ dy: -8, rot: 6 * DEG * wave(f, 2), wing: .6 + .4 * wave(f, 6), l1x: 2 * wave(f, 4), l2x: -2 * wave(f, 4), l1y: 3 + wave(f, 4), l2y: 3 - wave(f, 4), hy: -2, beak: f % 16 < 8 ? .8 : 0, eye: 'wide', lx: flip(f, 12), noshadow: 1 }) });
add('fall', 'You pick it up', 'Forgets he can fly', { pose: f => ({ dy: -8, rot: -14 * DEG, wing: 1.05 + .1 * wave(f, 8), l1y: 3, l2y: 4, l1x: 3, beak: 1, eye: 'wide', hy: -1, noshadow: 1 }) });
add('land', 'You pick it up', 'Lands on his belly', { once: 1, pose: f => { const k = 1 - go(f, 16, 26); return { dy: f < 2 ? -4 : 0, by: 6 * k, hy: 20 * k * (f < 2 ? .5 : 1), hx: -7 * k, wing: .5 * (1 - go(f, 2, 10)), eye: f < 14 ? 'x' : f < 30 ? 'wide' : f < 44 ? 'mad' : 'calm', lean: f > 28 && f < 40 ? 4 * Math.sin(f * 2) : 0, face: 1 }; }, fx: (d, f) => dust(d, f - 1, 36, 16) });

// getting around
add('walk', 'Getting around', 'Waddles', { len: 48, speed: 1.2, pose: f => { const g = f % 8, t = g < 3 ? -2 * ease(g / 3) : -2 + 2 * (g - 3) / 5; return { ...step(f, 1.2, 16, 4), lean: 3 * wave(f, 3), hx: t, by: f % 8 < 2 ? 1 : 0, tail: wave(f, 3) }; } });
add('run', 'Getting around', 'Runs at someone', { len: 48, speed: 2.8, pose: f => ({ ...step(f, 2.4, 8, 5), dy: f % 4 < 2 ? -1 : 0, hx: -5, hy: 7, lean: -8, wing: .55 + .3 * wave(f, 6), beak: f % 24 < 12 ? 1 : .2, eye: 'mad' }), fx: (d, f) => { for (const o of [0, 6]) { const k = (f + o) % 12; if (k < 7) ell(d, 52 + k * 2.4, 54 - k * .4, 1.8 - k * .2, 1.8 - k * .2, DUSTY); } } });
add('sneak', 'Getting around', 'Sneaks', { len: 48, speed: .6, pose: f => ({ ...step(f, .6, 24, 6), hx: -6 + wave(f, 2), hy: 12, lean: -6, by: 2, eye: f % 48 > 20 && f % 48 < 34 ? 'open' : 'calm', lx: f % 48 > 26 ? 1 : -1 }) });
add('jump', 'Getting around', 'Jumps', { len: 32, once: 1, pose: f => { const j = f > 6 && f < 22 ? arc((f - 6) / 16) : 0; return { by: 3 * bump(f, 0, 4, 5, 7) + 3 * bump(f, 21, 23, 24, 30), hy: 2 * bump(f, 0, 4, 5, 8), dy: -20 * j, dx: 0, lean: f < 14 ? 8 * j : -6 * j, wing: f > 5 && f < 23 ? .5 + .5 * Math.sin((f - 6) * 1.2) : 0, l1y: 3 * j, l2y: 3 * j, l1x: 3 * j, eye: j ? 'open' : 'calm' }; }, fx: (d, f) => dust(d, f - 22, 38, 10) });
const FLY = f => { const s = Math.sin(TAU * f / 12); return { dy: -12 - Math.round(2 * s), lean: 0, hx: -7, hy: 9, wing: .45 + .6 * s, l1x: 9, l2x: 13, l1y: -5, l2y: -5, noshadow: 1 }; };
add('fly', 'Getting around', 'Flies', { len: 48, speed: 3.4, pose: f => ({ ...FLY(f), eye: 'calm' }) });
add('glide', 'Getting around', 'Glides', { len: 48, speed: 3, pose: f => ({ ...FLY(3), dy: -12 + Math.round(wave(f, 1)), wing: .5 + .03 * wave(f, 2), rot: 3 * DEG * wave(f, 1), eye: 'happy' }) });
add('roof', 'Getting around', 'Sits up there', { len: 96, pose: f => ({ by: 6, ...breathe(f), hy: 0, face: keys(f, [0, 1], [20, 1], [26, .1], [54, .1], [60, -1], [86, -1], [94, 1]), ha: 0, ly: 1, eye: f > 40 && f < 43 ? 'shut' : 'open' }) });
add('peek', 'Getting around', 'Peeks round the corner', { len: 96, pose: f => { const k = bump(f, 8, 20, 70, 80); return { hx: lerp(4, -9, k), hy: lerp(8, 5, k), ha: 12 * k, lean: -4 * k, by: 2, eye: f > 40 && f < 43 ? 'shut' : k > .5 ? 'open' : 'calm', lx: k > .8 ? flip(f, 14) : 0 }; } });

// bringing you things
const inBeak = (n, dy = 6) => (d, f, P, o) => { const [x, y] = tip(P); ITEMS[o?.item || n]?.(d, x + 1, Math.min(55, y + dy)); };
add('carry', 'Bringing you things', 'Brings you something', { speed: 1.2, pose: f => ({ ...A.walk.pose(f), ha: 4 }), held: inBeak('gift', 8) });
add('give', 'Bringing you things', 'Puts it down, unwillingly', { len: 64, once: 1, keep: 1, pose: f => { const k = bump(f, 6, 16, 26, 34), t = bump(f, 36, 40, 44, 50); return { ...pose({ hx: -6, hy: 15, ha: -18, lean: -10 }, Math.max(k, t * .8)), beak: f > 18 && f < 26 ? .5 : 0, face: 1, eye: t > .3 ? 'mad' : 'calm' }; }, held: (d, f, P, o) => { if (f < 20) inBeak('gift', 8)(d, f, P, o); }, fx: (d, f, P, o) => { if (f > 19) ITEMS[o?.item || 'gift'](d, 8, 55); } });
add('take', 'Bringing you things', 'Picks it up', { len: 32, once: 1, keep: 1, pose: f => { const k = bump(f, 2, 12, 16, 28); return { ...pose({ hx: -6, hy: 15, ha: -18, lean: -10 }, k), beak: f > 6 && f < 14 ? .7 : 0 }; }, held: (d, f, P, o) => { if (f > 13) inBeak('gift', 8)(d, f, P, o); }, fx: (d, f, P, o) => { if (f < 14) ITEMS[o?.item || 'gift'](d, 8, 55); } });
const meal = (id, name, item, size) => add(id, 'Eating', name, { len: 72, once: 1, item, at: [8, 55], pose: f => { const n = [4, 18, 32].map(s => bump(f, s, s + 4, s + 5, s + 10)).reduce((a, b) => Math.max(a, b)); return { ...pose({ hx: -5, hy: 17, ha: -46, lean: -10 }, n), beak: n > .4 ? .6 : f % 14 > 9 && f < 50 && f % 4 < 2 ? .35 : 0, hy: 17 * n - 3 * bump(f, 48, 53, 58, 66), ha: -46 * n + 30 * bump(f, 48, 53, 58, 66), eye: f > 46 ? 'happy' : 'calm' }; }, fx: (d, f) => { bitten(d, item, 8, 55, f < 8 ? 1 : f < 22 ? .7 : f < 36 ? .4 : 0); for (const s of [8, 22, 36]) { const k = f - s; if (k >= 0 && k < 7) for (const i of [-1, 0, 1]) raw(d, 8 + i * (2 + k), 50 - 5 * arc(k / 7) + k * .6, size); } } });
meal('eat', 'Eats some bread', 'bread', '#e6b06a'); meal('eat-corn', 'Eats a corn cob', 'corn', '#ffc94d'); meal('eat-grass', 'Eats grass', 'grass', '#46b06a'); meal('eat-fish', 'Eats a fish', 'fish', '#a9d1ff');
for (const k of ['eat', 'eat-corn', 'eat-grass', 'eat-fish']) A[k].back = 'gone'; ITEMS.gone = () => {};
add('drink', 'Eating', 'Drinks from a puddle', { len: 72, once: 1, bg: (d, f) => { const k = ramp(f, 0, 8) * (1 - ramp(f, 62, 71)); if (k > 0) { ell(d, 6, 56, 11 * k, 1.8, '#3568b8'); ell(d, 6, 55.6, 9 * k, 1, '#7cc7ff'); } }, keep: 1, pose: f => { const a = bump(f, 8, 14, 18, 24) + bump(f, 34, 40, 44, 50), b = bump(f, 22, 27, 30, 35) + bump(f, 48, 53, 56, 62); return { ...pose({ hx: -7, hy: 18, ha: -34, lean: -9 }, a), hy: 18 * a - 3 * b, ha: -34 * a + 46 * b, beak: a > .8 ? .3 : 0, eye: a + b > .5 ? 'shut' : 'calm' }; }, fx: (d, f) => { for (const s of [14, 40]) { const k = f - s; if (k > 0 && k < 8) { raw(d, 6 - 3 - k, 55, WHITE); raw(d, 6 + 3 + k, 55, WHITE); } } } });

// looking after him
add('hungry', 'Hungry', 'Asks for bread', { len: 96, pose: f => { const k = bump(f, 48, 54, 78, 86); return { ...breathe(f), face: 1 - .9 * k, hy: 1 + 2 * k, beak: f > 8 && f < 44 && f % 12 < 5 ? .7 : 0, ha: f < 46 ? 10 : 0, eye: k > .5 ? 'open' : f < 46 ? 'sad' : 'calm' }; }, fx: (d, f) => { const k = Math.min(ramp(f, 2, 9), 1 - ramp(f, 86, 93)); bubble(d, -4, 2, 17, 13, (x, y) => ITEMS.bread(d, x + 8, y + 9), k); } });
add('tummy', 'Hungry', 'His tummy rumbles', { len: 48, pose: f => { const s = f > 8 && f < 24 ? Math.sin(f * 2.4) : 0; return { sq: s > 0 ? 1 : 0, face: -1 + 2 * (1 - bump(f, 4, 10, 34, 44)), hx: 4 * bump(f, 4, 10, 34, 44), hy: 12 * bump(f, 4, 10, 34, 44), ly: 1, eye: f > 10 && f < 36 ? 'open' : 'sad' }; }, fx: (d, f) => { for (const s of [8, 14, 20]) { const k = f - s; if (k >= 0 && k < 6) for (const [x, r] of [[16 - k, ['.#', '#.', '.#']], [60 + k, ['#.', '.#', '#.']]]) art(d, x, 42, r, { '#': '#cfc8ff' }); } } });
add('wilt', 'Hungry', 'Wastes away, allegedly', { len: 112, once: 1, pose: f => { const k = bump(f, 4, 18, 94, 106), p = bump(f, 58, 60, 74, 76), m = bump(f, 26, 32, 44, 50); return { ...pose({ by: 5, hx: -7, hy: 21, wing: -.12 }, k), ha: -4 * k + 16 * m, beak: m * .7, eye: p > .5 ? 'open' : f > 80 && f < 96 ? 'mad' : m > .2 ? 'sad' : k > .5 ? 'shut' : 'calm', lx: p > .5 ? -1 : 0, wing: -.12 * k + .5 * bump(f, 8, 12, 16, 22), tail: 0 }; }, fx: (d, f, P) => { dust(d, f - 17, 36, 18); if (f > 32 && f < 45) { const [x, y] = tip(P), k = f - 32; if (y + 3 + k < 55) drop(d, x - 2, y + 3 + k); } } });
add('beg', 'Hungry', 'Bangs his empty bowl', { len: 48, bg: (d, f) => { const k = [4, 12, 20].map(s => f >= s && f < s + 6 ? arc((f - s) / 6) : 0).reduce((a, b) => a + b); part(d, l => poly(l, [[0, 50 - k * 5], [15, 50 - k * 5], [12, 55.9 - k * 5], [3, 55.9 - k * 5]]), REDS, { tidy: false }); rect(d, 2, 50 - k * 5, 12, 1, INK); }, pose: f => { const k = [4, 12, 20].map(s => f >= s - 3 && f < s + 4 ? arc((f - s + 3) / 7) : 0).reduce((a, b) => a + b); const l = bump(f, 26, 31, 40, 46); return { hx: -4, hy: 10 + 5 * k - 8 * l, ha: -30 + 30 * l, lean: -6, face: 1 - .9 * l, eye: l > .5 ? 'open' : 'mad' }; } });
add('full', 'Looking after him', 'Full and happy', { len: 96, pose: f => ({ by: 6, sq: -1 + (wave(f / 2, 2) > .2 ? 1 : 0), hy: 4, hx: 2, eye: 'happy', wing: f > 40 && f < 64 ? .08 + .06 * Math.sin(f) : 0, beak: f > 78 && f < 84 ? .8 : 0 }), fx: (d, f, P) => { if (f > 78 && f < 90) { const [x, y] = tip(P), k = f - 78; part(d, l => ell(l, x - 2 - k * .8, y - k * 1.2, 1.5 + k * .1, 1.5 + k * .1), ['#8fdc95'], { tidy: false }); } } });
add('ball', 'Looking after him', 'Plays football', { len: 96, once: 1, keep: 1, pose: f => { const k = bump(f, 12, 16, 18, 24), h = bump(f, 48, 52, 54, 60), t = bump(f, 72, 76, 84, 92); return { l2x: -6 * k + 3 * bump(f, 8, 12, 13, 15), l2y: -3 * k, lean: 8 * k, hy: -4 * h + 0, hx: -3 * h, ha: 16 * bump(f, 26, 40, 60, 70), wing: .3 * k + .9 * t, beak: t > .5 ? 1 : 0, eye: t > .3 ? 'happy' : 'open', ly: f > 20 && f < 60 ? -1 : 0 }; }, fx: (d, f) => { const p = f < 15 ? [14, 55, 0] : f < 50 ? [lerp(14, 11, (f - 15) / 35), 55 - 60 * arc((f - 15) / 37), f / 4] : f < 72 ? [lerp(11, -8, (f - 50) / 22), keys(f, [50, 22], [58, 12], [72, 55]), f / 4] : [-8, 55 - 4 * arc(clamp((f - 72) / 8)), 18]; const k = ramp(f, 0, 6) * (1 - ramp(f, 88, 95)); grow(d, k, p[0], p[1], l => ITEMS.ball(l, ...p)); } });
add('grow', 'Looking after him', 'Grows a little', { len: 56, once: 1, pose: f => { const k = bump(f, 4, 20, 40, 52), s = f > 6 && f < 30 ? Math.sin(f * 2) : 0; return { sq: -2 * k, hy: -5 * k, by: 0, wing: k * .5 + .1 * s, ha: 20 * k, eye: k > .4 ? 'happy' : 'open' }; }, fx: (d, f) => { for (let i = 0; i < 8; i++) { const k = (f - 6 - i * 3); if (k > 0 && k < 18) star(d, 38 + 26 * Math.cos(i * 2.4), 52 - k * 2.2, k > 5 && k < 12 ? 1 : 0); } confetti(d, f, 38, 12, 28); } });
add('quiet', 'Looking after him', 'Keeps quiet', { len: 96, pose: f => ({ by: 6, ...breathe(f), hy: 3, eye: f % 48 < 8 ? 'shut' : 'calm', wing: 0 }), onHead: (d, X, f, P) => { const k = Math.min(1, (P._.age + 1) / 6, (P._.left + 1) / 6), [u, v] = at(15, 28); grow(d, k, u, v, d => { rect(d, 14, 25, 2, 6, REDS[1]); rect(d, 14, 30, 2, 1, REDS[0]); part(d, l => { for (const k of [-1, 1]) poly(l, [[15, 23.4], [15 + k * 4.4, 20], [15 + k * 4.4, 25.6]]); }, REDS, { tidy: false }); rect(d, 14, 22, 2, 2, REDS[2]); }); } });

// subagents
/* the same, looking the other way */
const mirrored = (d, x, on, fn) => { if (!on) return fn(d); const t = layer(), c = Math.round(x) + OX; fn(t); for (let y = 0; y < H; y++) for (let q = 0; q < W; q++) { const v = t[y * W + q], m = 2 * c - q; if (v && m >= 0 && m < W) d[y * W + m] = v; } };
const FLOCK = [[56, 0], [67, 1], [78, 2]];
add('call', 'Using subagents', 'Calls the goslings', { len: 64, once: 1, keep: 1, pose: f => f < 26 ? honking(f, 2, 22) : { face: 1 - 2 * bump(f, 28, 34, 56, 63), hy: 4 * bump(f, 28, 34, 56, 63), eye: 'happy' }, bg: (d, f) => FLOCK.forEach(([x, k], i) => { const t = ramp(f, 26 + (2 - i) * 3, 40 + i * 4 + 6), u = lerp(38, x, t); if (t > 0) mirrored(d, u, t < 1, l => gosling(l, u, 55, f + i * 3, { kind: k, walk: t < 1 })); }), fx: (d, f, P) => { if (P.beak > .5) lines(d, P, f); } });
add('crew', 'Using subagents', 'Marches with the goslings', { len: 48, speed: 1, keep: 1, pose: f => ({ ...step(f, 1, 16, 4), hx: f % 8 < 4 ? -1 : 0, hy: -2, lean: 4, tail: wave(f, 3), eye: 'calm' }), fx: (d, f) => FLOCK.forEach(([x, k], i) => gosling(d, x + (i === 2 ? 2 * bump(f, 10, 20, 24, 36) : 0), 55, f + i * 3, { kind: k, walk: 1 })) });
add('teach', 'Using subagents', 'Teaches them to honk', { len: 64, keep: 1, pose: f => ({ face: -1, hx: 5, hy: 4, beak: bump(f, 4, 7, 12, 15), wing: .5 * bump(f, 4, 8, 12, 16), eye: f > 40 && f < 60 ? 'happy' : 'calm' }), fx: (d, f, P) => { FLOCK.forEach(([x, k], i) => { const t = 20 + i * 10, on = f > t && f < t + 8; gosling(d, x, 55, 0, { kind: k, open: on, up: on ? 1 : 0 }); if (on) art(d, x - 8, 42, ['#..', '.#.'], { '#': '#cfc8ff' }); }); } });
add('thanks', 'Using subagents', 'Tucks them in behind him', { len: 64, once: 1, keep: 1, pose: f => { const k = bump(f, 2, 10, 50, 62); return { face: 1 - 2 * k, hx: 5 * k, hy: 4 * k, wing: f > 10 && f < 48 ? .5 + .2 * Math.sin(f) : .5 * k, eye: 'happy' }; }, bg: (d, f) => FLOCK.forEach(([x, k], i) => { const t = ramp(f, 14 + i * 5, 34 + i * 6); if (t < 1) gosling(d, lerp(x, 38, t), 55, f + i * 3, { kind: k, walk: t > 0 }); }) });

// being a goose
add('puddle', 'Being a goose', 'Stamps in a puddle', { len: 48, bg: (d, f) => { ell(d, 38, 56, 18, 2.2, '#3568b8'); ell(d, 38, 55.6, 15, 1.3, '#7cc7ff'); }, pose: f => { const s = wave(f, 4); return { l1y: Math.min(0, 6 * s), l2y: Math.min(0, -6 * s), lean: 5 * s, wing: .25 + .15 * Math.abs(s), eye: 'happy', beak: f % 24 < 8 ? .6 : 0 }; }, fx: (d, f) => { for (let i = 0; i < 4; i++) { const k = (f + i * 6) % 12; if (i % 2 === Math.floor((f + i * 6) / 12) % 2 && k < 9) for (const s of [-1, 1]) drop(d, (i % 2 ? 41 : 33) + s * (4 + k * 1.4), 52 - 9 * arc(k / 9)); } } });
add('window', 'Being a goose', 'Drags in a window', { len: 96, once: 1, keep: 1, pose: f => { const t = f < 60, k = bump(f, 0, 8, 58, 66), s = step(-f, 1.1, 12, 3), l = bump(f, 68, 74, 86, 94); return { ...(f > 8 && f < 58 ? { ...s, tail: wave(f, 4) } : {}), hx: -4 * k, hy: 8 * k, lean: 6 * k, face: 1 - .9 * l, eye: l > .4 ? 'happy' : 'calm', wing: 0 }; }, fx: (d, f, P) => { const x = -15, y = 33, g = f < 60 ? .12 + .88 * go(f, 8, 50) : 1 - ramp(f, 88, 95); if (f < 6) return; if (f < 60) { const w = Math.max(3, Math.round(25 * g)), h = Math.max(3, Math.round(22 * g)), u = 10 - w, v = Math.round(34 - 1 * g); part(d, m => rect(m, u, v, w, h), ['#2e2b46', '#3a3658', '#3a3658'], { tidy: false }); rect(d, u, v, w, Math.max(1, Math.round(5 * g)), '#6366f1'); if (g > .5) { [['#ff6b7d', 2], ['#ffd166', 5], ['#4fd18b', 8]].forEach(([c, i]) => rect(d, u + Math.round(i * g), v + Math.round(2 * g), g > .8 ? 2 : 1, g > .8 ? 2 : 1, c)); for (const [q, n] of [[9, 14], [12, 18], [15, 10]]) rect(d, u + Math.round(3 * g), v + Math.round(q * g), Math.round(n * g), 1, '#8f8bb8'); } return; } grow(d, g, x + 12, y + 22, l => { part(l, m => rect(m, x, y, 25, 22), ['#2e2b46', '#3a3658', '#3a3658'], { tidy: false }); rect(l, x, y, 25, 5, '#6366f1'); [['#ff6b7d', 2], ['#ffd166', 5], ['#4fd18b', 8]].forEach(([c, i]) => rect(l, x + i, y + 2, 2, 2, c)); for (const [j, w] of [[9, 14], [12, 18], [15, 10]]) rect(l, x + 3, y + j, w, 1, '#8f8bb8'); }); } });
add('boots', 'Being a goose', 'Steals a shoe', { len: 72, once: 1, item: 'shoe', at: [6, 55], pose: f => { const k = bump(f, 4, 10, 50, 60), s = k > .95 ? Math.sin(f * 1.7) : 0; return { hx: -5 * k + 3 * s, hy: 14 * k, ha: -20 * k + 8 * s, lean: -8 * k, l1x: 2 * k, wing: .3 * k, beak: k > .8 ? .4 : 0, eye: k > .5 ? 'mad' : 'calm' }; }, fx: (d, f) => { const k = f > 10 && f < 50 ? Math.sin((f - 1) * 1.7) : 0; ITEMS.shoe(d, 6 + 3 * k, 55 - (Math.abs(k) > .7 ? 1 : 0)); } });
add('sneeze', 'Being a goose', 'Sneezes himself backwards', { len: 48, once: 1, pose: f => { const k = bump(f, 4, 16, 17, 19), s = bump(f, 17, 19, 23, 30); return { ha: 26 * k - 30 * s, hy: -3 * k + 8 * s, hx: 3 * k - 5 * s, dx: 12 * bump(f, 17, 22, 32, 46), beak: k * .6 + s, wing: .7 * s, l1x: f > 32 ? 2 * wave(f, 6) : 0, l2x: f > 32 ? -2 * wave(f, 6) : 0, eye: f > 6 && f < 25 ? 'shut' : f < 38 && f > 24 ? 'wide' : 'calm' }; }, fx: (d, f, P, o) => { const k = f - 18; if (k >= 0 && k < 9) for (let i = 0; i < 6; i++) raw(d, 12 - k * (1.5 + hash(i)), 34 + (i - 2.5) * (1 + k * .4), i % 2 ? WHITE : '#a9d1ff'); for (let i = 0; i < 3; i++) plume(d, f - 20 - i * 2, 48, 32 + i * 3, 1, o); } });

// easter eggs
add('golden', EGG, 'The golden egg', { len: 96, once: 1, keep: 1, pose: f => { const s = bump(f, 2, 10, 36, 44), w = f > 14 && f < 34 ? Math.sin(f * 1.8) : 0, l = bump(f, 48, 54, 86, 94); return { by: 6 * s, lean: 3 * w, hy: -2 * s, tail: 2 * w, beak: f > 26 && f < 34 ? 1 : 0, face: 1 - 2 * l, hx: 7 * l, hy2: 0, eye: s > .5 ? (f > 24 ? 'wide' : 'shut') : l > .5 ? (f > 60 ? 'happy' : 'open') : 'calm', ly: l > .5 ? 1 : 0 }; }, bg: (d, f) => { if (f < 34) return; const k = 1 - ramp(f, 88, 95), x = lerp(48, 62, go(f, 36, 48)); grow(d, k, x, 55, l => { ITEMS.egg(l, x, 55, 1); }); }, fx: (d, f) => { if (f > 46 && f < 90) twinkle(d, f, [[56, 44, 0], [68, 46, 16], [62, 38, 32]]); } });
const crate = (d, x, y) => { part(d, l => poly(l, [[x - 19, y - 26], [x + 19, y - 26], [x + 19, y], [x - 19, y]]), ['#9a6b3c', '#c89458', '#e3b77c'], { tidy: false }); rect(d, x - 19, y - 15, 38, 1, '#9a6b3c'); rect(d, x - 4, y - 26, 8, 6, '#e8d9b0'); rect(d, x - 13, y - 19, 9, 2, INK); };
add('crate', EGG, 'Just a box', { len: 112, once: 1, keep: 1, pose: f => { const s = f > 34 && f < 76, a = s ? step(f, .9, 12, 2) : {}, h = go(f, 13, 18) * (1 - go(f, 93, 99)); return { ...a, by: 5 * h, hy: 17 * h, hx: 8 * h, ly: f < 13 ? -1 : 0, eye: f > 4 && f < 16 ? 'wide' : f > 98 ? 'calm' : 'open' }; }, fx: (d, f, P) => { const y = f < 22 ? lerp(7, 57, ramp(f, 12, 19) ** 2) : f > 90 ? lerp(57, 7, go(f, 90, 101)) : 57, z = ramp(f, 1, 7) * (1 - ramp(f, 104, 111)), j = f > 34 && f < 76 ? (f % 6 < 3 ? -3 : -2) : 0; grow(d, z, 37, y, l => crate(l, 37, y + j)); if (f > 28 && f < 90) { const l = f > 78 && f < 88 ? 1 : 0; rect(d, 25 + l * 3, y + j - 19, 2, 2, WHITE); rect(d, 29 + l * 2, y + j - 19, 2, 2, WHITE); } const e = f - 76; if (e >= 0 && e < 14) grow(d, ramp(e, 0, 3) * (1 - ramp(e, 11, 14)), 37, 26, l => part(l, m => { rect(m, 35, 14, 4, 8); rect(m, 35, 24, 4, 3); }, REDS, { tidy: false })); } });
add('ballet', EGG, 'Swan for a day', { len: 96, once: 1, keep: 1, pose: f => { const k = bump(f, 4, 12, 82, 92), s = f > 24 && f < 72, t = s ? Math.cos(TAU * (f - 24) / 16) : 1; return { hy: -4 * k, wing: .95 * k, lean: 16 * k, l1y: 0, l2y: -9 * bump(f, 14, 22, 74, 82), l2x: 5 * k, l1x: -3 * k, face: t, dy: -2 * k, eye: 'shut', ha: 8 * k }; }, fx: (d, f, P) => { const k = ramp(f, 4, 14) * (1 - ramp(f, 82, 92)); grow(d, k, 40, 44, l => { const s = Math.sin(f / 2) * (f > 24 && f < 72 ? 1.5 : 0); part(l, m => { blob(m, [[22, 42 + s], [31, 39], [47, 41], [60, 46 - s], [53, 49], [40, 47], [29, 47]]); for (let i = 0; i < 6; i++) ell(m, 27 + i * 5, 46.6 + i * .5 + (i % 2), 2.6, 2); }, ['#e39ab8', '#ffc4d8', '#ffe6ef']); for (let i = 0; i < 6; i++) line(l, 32 + i * 3, 41, 26 + i * 5.4, 47, '#f0a9c4'); }); if (f > 20 && f < 80) twinkle(d, f, [[8, 20, 0], [66, 16, 12], [60, 34, 24], [6, 40, 36]], '#ffc4d8'); } });
add('wingman', EGG, 'Somebody\'s wingman', { len: 128, once: 1, keep: 1, pose: f => { const on = ramp(f, 4, 12) * (1 - ramp(f, 116, 124)), fly = bump(f, 26, 40, 96, 110), r = f > 56 && f < 80 ? -TAU * ease(ramp(f, 56, 80)) : 0, p = FLY(f); return { ...pose({ ...p, dy: p.dy - 2 - 9 * arc(ramp(f, 56, 80)), noshadow: 0 }, fly), rot: r + (fly > 0 && fly < 1 ? (f < 60 ? 14 : -10) * DEG * arc(fly) : 0), wing: fly > .1 ? lerp(0, .52 + .1 * wave(f, 4), clamp(fly * 2)) : 0, shades: Math.max(.001, on), l1x: f > 14 && f < 27 ? 4 * wave(f, 6) : 9 * fly, l2x: f > 14 && f < 27 ? -4 * wave(f, 6) : 13 * fly, eye: 'calm', beak: f > 112 && f < 116 ? .5 : 0 }; }, fx: (d, f, P) => { if (f > 38 && f < 100) for (let i = 0; i < 12; i++) { const k = i * 3; if (f - 38 > i) raw(d, 60 + k, 42 + P.dy + Math.round(Math.sin((f - i) / 5)), i > 7 ? '#8f8bab88' : '#dcd8f0'); } if (f > 34 && f < 104) for (let i = 0; i < 3; i++) { const x = -30 + ((f * 5 + i * 40) % 120), y = [-12, 8, 50][i]; if (x > -14 && x < 76) line(d, x, y, x + 8, y, '#dcd8f088'); } } });
A.wingman.pose = (p => f => { const q = p(f); if (f < 4 || f > 124) q.shades = 0; return q; })(A.wingman.pose);
add('sling', EGG, 'Launched at the pigs', { len: 112, once: 1, keep: 1, pose: f => { const p = go(f, 10, 34), b = bump(f, 10, 34, 35, 37), out = f >= 37 && f < 52, back = f >= 66; if (f < 37) return { dx: 14 * b, dy: 0, by: 3 * b, lean: 10 * b, eye: f < 12 ? 'calm' : 'mad', hx: 3 * b, l1x: 0 }; const w = ramp(f, 37, 56), t = 1 - ramp(f, 66, 82), q = f < 60 ? w : t; if (f < 82) return { dx: f < 60 ? 14 * (1 - ramp(f, 37, 40)) - 36 * w : -36 * t, dy: -48 * (f < 60 ? 1 - (1 - w) ** 2 : 1 - (1 - t) ** 2) + 0, zoom: Math.max(.02, 1 - q), rot: f < 60 ? -.25 * ramp(f, 37, 39) : TAU * 2 * t, wing: f < 60 ? .1 : .8, beak: 1, eye: f < 60 ? 'mad' : 'x', l1x: 8 * Math.min(1, q * 6), l2x: 9 * Math.min(1, q * 6), noshadow: f < 60 ? 1 : 0 }; return { wing: .5 * (1 - go(f, 82, 90)), by: 5 * bump(f, 82, 83, 92, 100), hy: 8 * bump(f, 82, 83, 92, 100), eye: f < 96 ? 'x' : 'calm' }; }, bg: (d, f, P) => { const g = ramp(f, 0, 8) * (1 - ramp(f, 58, 66)); grow(d, g, 14, 56, l => { part(l, m => { rect(m, 13, 40, 3, 16); line(m, 14, 42, 9, 34, 1, 3); line(m, 14, 42, 19, 32, 1, 3); }, WOOD, { tidy: false }); }); if (f > 8 && f < 38) { line(d, 20, 33, 22 + P.dx, 44, '#5b2a1f', 2); } }, fx: (d, f, P) => { if (f > 8 && f < 38) line(d, 10, 35, 22 + P.dx, 45, '#7d3a2a', 2); if (f > 55 && f < 66) star(d, 1, -5, f > 57 && f < 63 ? 3 : 1); dust(d, f - 82, 38, 14); if (f > 82 && f < 98) stars3(d, f, 24 + P.hx, 20 + P.hy); } });
add('mirror', EGG, 'What he sees in the mirror', { len: 112, once: 1, keep: 1, pose: f => { const k = bump(f, 12, 20, 92, 104); return { hx: -2 * k, hy: -2 * k * (f > 40 ? 1.6 : 1), ha: 12 * bump(f, 46, 54, 66, 72), lean: 5 * bump(f, 40, 50, 88, 98), wing: .25 * bump(f, 70, 76, 86, 94), eye: f > 24 && f < 40 ? 'wide' : f > 46 ? 'happy' : 'open' }; }, bg: (d, f, P, o) => { const g = ramp(f, 0, 9) * (1 - ramp(f, 102, 111)); grow(d, g, -3, 56, l => { part(l, m => ell(m, -3, 33, 11.5, 22), GOLD); ell(l, -3, 33, 9, 19.4, '#27406e'); ell(l, -3, 33, 8.4, 18.8, '#3a5c96'); const s = Math.round(wave(f, 1) * .6), n = f > 74 && f < 88 ? 1 : 0; const w = layer(); part(w, m => { curve(m, [[-3, 47], [-12, 40], [4, 32], [-3, 22 - s]], 7, 4); ell(m, -3, 21 - s, 3.4, 3); blob(m, [[-10, 50], [-6, 43], [2, 40], [9, 41], [8, 52], [-8, 54]]); }, coat(o)); rect(w, 0, 21 - s, 4, 2, (COLOURS[o?.colour] || COLOURS.white)[3][1]); put(w, 0, 20 - s, COLOURS[o?.colour]?.[4] || INK); put(w, -1, 21 - s, INK); part(w, m => art(m, -5, 14 - s, ['#.#.#', '#####'], { '#': 1 }), GOLD, { tidy: false }); for (let i = 0; i < w.length; i++) { const x = i % W - OX, y = (i / W | 0) - OY; if (w[i] && ((x + 3) / 8.4) ** 2 + ((y - 33) / 18.8) ** 2 < 1) l[i] = w[i]; } line(l, -8, 24, -5, 19, '#a9c6f4'); }); }, fx: (d, f) => { if (f > 48 && f < 96) { twinkle(d, f, [[10, 14, 0], [-12, 12, 20], [12, 44, 34]]); } } });
const KNIFE = ['#8a93a8', '#d7deea', '#ffffff'];
/* held by the handle in the tip of his beak, blade ahead, edge down; it turns with his head */
const knifeIn = (d, P, g) => { if (g <= .1) return; const [x, y] = tip(P), c = P.face, X = u => x - u * c, Y = Math.round(y);
  inFrame(0, 0, P.ha * DEG, x, Y, () => { part(d, l => poly(l, [[X(-5), Y - 1], [X(6), Y - 1], [X(6), Y + 2], [X(-5), Y + 2]].map(([u, v]) => [x + (u - x) * g, v])), WOOD, { tidy: false });
    part(d, l => poly(l, [[X(6), Y - 1], [X(18), Y - 1], [X(20), Y], [X(16), Y + 3], [X(12), Y + 5], [X(6), Y + 5]].map(([u, v]) => [x + (u - x) * g, Y + (v - Y) * Math.max(.5, g)])), KNIFE, { tidy: false }); }); };
add('knife', EGG, 'Nobody knows where he got it', { len: 112, once: 1, item: null, keep: 1, pose: f => { const b = bump(f, 0, 9, 13, 22), s = bump(f, 28, 36, 90, 98), e = bump(f, 96, 101, 105, 112), t = b + e, m = f > 44 && f < 88; return { face: 1 - 2 * (bump(f, 0, 6, 14, 21) + bump(f, 96, 100, 106, 112)), hx: 10 * t - 3 * s, hy: 12 * t + 4 * s, ha: 20 * t, wing: .25 * (bump(f, 2, 7, 14, 20) + bump(f, 97, 100, 106, 111)), ...(m ? { l1y: Math.min(0, 3 * wave(f, 4)), l2y: Math.min(0, -3 * wave(f, 4)) } : {}), lean: m ? 2 * wave(f, 4) : 0, eye: s > .4 ? 'mad' : 'calm', beak: .28 * ramp(f, 9, 12) * (1 - ramp(f, 101, 105)) }; }, held: (d, f, P) => knifeIn(d, P, ramp(f, 9, 14) * (1 - ramp(f, 100, 105))), fx: (d, f, P) => { const k = f - 52; if (k > 0 && k < 16) { const [x, y] = tip(P); star(d, x - lerp(4, 17, k / 16) * P.face, y, k > 4 && k < 11 ? 2 : 1, WHITE); } } });
add('reeds', EGG, 'It is laughing at you', { len: 96, once: 1, keep: 1, noshadow: 1, pose: f => { const down = go(f, 6, 16) - go(f, 80, 92), up = bump(f, 28, 36, 66, 74), l = f > 38 && f < 64; return { dy: Math.round(42 * down - 32 * up), noshadow: down > .1 ? 1 : 0, face: 1 - .92 * bump(f, 20, 26, 74, 82), hy: -8 * up + (l && f % 6 < 3 ? 1 : 0), beak: l ? (f % 6 < 3 ? 1 : .3) : 0, eye: l ? 'happy' : 'calm', wing: 0 }; }, post: (d, f) => { const g = ramp(f, 0, 6) * (1 - ramp(f, 88, 95)); const t = layer(); if (g > 0) ground(t, l => { if (g > .9) for (let x = 9; x < 70; x++) line(l, x, 57, x, 47 + (x * 7 % 4), ['#256b41', '#2c7a4b', '#34894f'][x % 3]); for (let i = 0; i < 24; i++) { const x = 8 + i * 2.6, h = (12 + 8 * hash(i)) * g, s = Math.sin(f / 7 + i) * 1.4; line(l, x, 56, x + s, 56 - h, ['#2c7a4b', '#46b06a', '#69c57f'][i % 3], 2); } }, 56); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (y > FLOOR + OY + 1 && f > 6 && f < 92 && d[i] && d[i].length === 7) d[i] = null; if (t[i]) d[i] = t[i]; } return d; } });

// winter
const flake = (d, x, y, n) => art(d, x - 2, y - 2, n ? ['#.#.#', '.###.', '#####', '.###.', '#.#.#'] : ['..#..', '.#.#.', '#.#.#', '.#.#.', '..#..'], { '#': '#dff5ff' });
add('flake', 'In winter', 'Catches a snowflake', { len: 72, once: 1, pose: f => ({ ha: 24 * bump(f, 6, 16, 46, 54), hy: -2 * bump(f, 6, 16, 46, 54), beak: bump(f, 30, 36, 41, 43), eye: f > 44 && f < 62 ? 'happy' : f > 6 && f < 44 ? 'open' : 'calm', ly: f < 40 ? -1 : 0, lean: 3 * bump(f, 6, 16, 46, 54) }), fx: (d, f, P) => { const [x, y] = tip(P), k = ramp(f, 0, 41); if (f < 42) flake(d, lerp(8, x + 1, k) + 5 * Math.sin(f / 6) * (1 - k), lerp(-10, y - 2, k), f % 12 < 6); if (f > 46 && f < 66) heart(d, 16, 22 - (f - 46) * .5, '#a9d1ff'); } });
const SNOW = ['#a9bfe0', '#f7fbff', '#ffffff'];
add('snowgoose', 'In winter', 'Builds a snow goose', { len: 112, once: 1, keep: 1, pose: f => { const n = [10, 28, 46].map(s => bump(f, s, s + 4, s + 6, s + 11)).reduce((a, b) => Math.max(a, b)), l = bump(f, 70, 78, 94, 104); return { ...pose({ hx: -4, hy: 8, lean: -8, ha: -12 }, n), wing: .7 * l, eye: l > .4 ? 'happy' : 'calm', beak: l > .5 && f % 10 < 5 ? .8 : 0 }; }, bg: (d, f) => { const g = 1 - ramp(f, 100, 111), a = go(f, 12, 20), b = go(f, 30, 38), c = go(f, 48, 54); grow(d, g, -2, 55, l => { grow(l, a, -2, 55, m => part(m, q => blob(q, [[-13, 47], [-4, 44], [8, 40], [9, 47], [4, 54], [-1, 55.9], [-9, 55.9], [-13, 52]]), SNOW)); grow(l, b, -8, 48, m => part(m, q => { curve(q, [[-8, 49], [-13, 43], [-6, 38], [-9, 33]], 7, 5); ell(q, -9, 32, 3.6, 3.4); }, SNOW)); if (c > .1) { grow(l, c, -9, 32, m => { part(m, q => rect(q, -8, 32, 6, 2), OBK, { tidy: false }); rect(m, -9, 30, 2, 2, INK); }); } }); } });
const OBK = ['#d2601f', '#f78f35', '#ffb766'];
add('skate', 'In winter', 'Slides over the ice', { len: 48, speed: 2.6, bg: (d, f) => { for (let i = 0; i < 4; i++) { const x = ((f * 2.6 + i * 31.2) % 124.8) - 20, n = Math.min(6, (x + 14) / 2, (84 - x) / 2); if (n > 1) rect(d, x, 57, n, 1, '#bfe6ff'); } }, pose: f => ({ lean: 8 * wave(f, 1), l1x: 3 + 2 * wave(f, 1), l2x: -3 - 2 * wave(f, 1), wing: .5 + .25 * wave(f, 3), hy: -1, hx: -3 * wave(f, 1), rot: 5 * DEG * wave(f, 1, .25), eye: f % 48 < 24 ? 'wide' : 'happy' }) });
add('off', 'Switched off', 'Goes to bed', { len: 64, once: 1, hold: 1, pose: f => { const a = bump(f, 2, 10, 14, 22), k = go(f, 24, 40); return { beak: a, ha: 24 * a + 30 * k, hy: 13 * k, hx: 12 * k, face: 1 - 2 * k, by: 6 * k, tuck: +(k > .7), eye: a > .3 || k > .4 ? 'shut' : 'calm' }; } });
/* upside down, nothing sinks into the floor: a hat is squashed flat */
A.faint.post = d => { for (let y = FLOOR + OY + 2; y < H; y++) for (let x = 0; x < W; x++) if (d[y * W + x]?.length === 7) d[y * W + x] = null; for (let i = (FLOOR + OY + 1) * W; i < (FLOOR + OY + 2) * W; i++) if (d[i]?.length === 7) d[i] = INK; return d; };
const EXTRA = { gosling, feather };

// together with the others
const FLATOUT = { by: 6, hx: -7, hy: 20, wing: 0 };
const sweat = (d, f, x, y) => { for (let i = 0; i < 3; i++) { const k = (f + i * 5) % 15; if (k < 10) drop(d, x + [4, 0, 8][i] + k * [.7, 0, 1][i], y - [2, 4, 0][i] - 5 * arc(k / 14)); } };
const sprint = (f, v = 3) => ({ ...step(f, v * .85, 8, 5), dy: f % 4 < 2 ? -1 : 0 });
add('scared', 'With the others', 'Sees what is coming', { pose: f => { const t = f % 4 < 2 ? 1 : 0; return { dx: t, hx: 4, hy: -3, lean: 6, wing: .35 + .1 * wave(f, 8), beak: f % 24 < 12 ? 1 : .4, eye: 'wide', lx: -1, tail: 1.4 * wave(f, 8), l1x: 1, l2x: 1 }; }, fx: (d, f, P) => sweat(d, f, 30 + P.hx, 22 + P.hy) });
add('flee', 'With the others', 'Runs for his life', { len: 48, speed: 3, pose: f => { const back = bump(f, 20, 24, 36, 40); return { ...sprint(f), hx: -4 + 6 * back, hy: 3, lean: -6, face: 1 - 2 * back, wing: .7 + .35 * wave(f, 8), beak: f % 12 < 7 ? 1 : .4, eye: 'wide' }; }, fx: (d, f, P, o) => { sweat(d, f, 32 + P.hx, 22 + P.hy); plume(d, f % 24 - 2, 58, 34, 1, o); for (const s of [0, 4, 8]) { const k = (f + s) % 12; if (k < 8) ell(d, 52 + k * 2.6, 54 - k * .5, 2.2 - k * .2, 2.2 - k * .2, DUSTY); } } });
add('ko', 'With the others', 'Gets bowled over', { len: 72, once: 1, hold: 1, pose: f => { const t = ramp(f, 3, 21), k = go(f, 17, 22), b = arc(ramp(f, 21, 28)); return { ...pose(FLATOUT, k), rot: f < 21 ? -2 * TAU * ease(t) : 0, dy: -24 * arc(t) - 4 * b, sq: f > 20 && f < 24 ? 2 : 0, wing: f < 21 ? .9 * bump(f, 3, 7, 16, 21) : .35 * (1 - go(f, 21, 34)), beak: f < 24 ? 1 : .3, eye: f < 4 ? 'wide' : 'x' }; }, fx: (d, f, P, o) => { dust(d, f - 21, 36, 20); for (let i = 0; i < 4; i++) plume(d, f - 6 - i * 3, 34 + i * 5, 26 + i % 2 * 5, i % 2 ? 1 : -1, o); if (f > 26) stars3(d, f, 24 + P.hx, 17 + P.hy, 8 * ramp(f, 26, 34)); } });
add('getup', 'With the others', 'Gets back up', { len: 48, once: 1, pose: f => { const k = 1 - go(f, 14, 28), s = f > 28 && f < 38 ? Math.sin(f * 2) : 0; return { ...pose(FLATOUT, k), lean: 4 * s, wing: .3 * Math.abs(s), tail: 2 * s, beak: k ? .3 * k : 0, eye: f < 8 ? 'x' : f < 16 ? 'shut' : f > 38 ? 'mad' : s ? 'shut' : 'open' }; }, fx: (d, f, P, o) => plume(d, f - 30, 44, 32, 1, o) });
add('leap', 'With the others', 'Jumps off the edge', { len: 28, once: 1, pose: f => { const c = bump(f, 0, 7, 8, 11), t = ramp(f, 9, 26), e = go(f, 18, 27); return { by: 4 * c, hy: 4 * c - e, lean: 12 * bump(f, 9, 13, 16, 25), dy: f > 9 ? -18 * arc(t * .62) + 9 * e : 0, rot: -14 * DEG * e, wing: f > 8 ? lerp(.3 + .7 * Math.abs(Math.sin(f * .8)), 1.05, e) * go(f, 8, 12) : 0, l1x: 3 * t, l1y: 3 * t, l2y: 4 * t, beak: go(f, 16, 22), eye: f < 9 ? 'open' : f < 17 ? 'calm' : 'wide', ly: f < 9 ? 1 : 0, noshadow: f > 10 ? 1 : 0 }; }, fx: (d, f) => dust(d, f - 10, 42, 10) });
add('cheer', 'With the others', 'Parties with everybody', { len: 48, pose: f => { const h = Math.abs(Math.sin(TAU * f / 24)), s = wave(f, 2), b = wave(f, 4); return { dy: -8 * h, by: h < .15 ? 2 : 0, wing: .35 + .65 * h, lean: 4 * s, hx: -3 * b, hy: 2 * Math.abs(b), l1y: 3 * h, l2y: 3 * h, tail: 2 * b, beak: h > .5 ? 1 : 0, eye: f % 24 < 12 ? 'happy' : 'shut' }; }, fx: (d, f) => { for (const [x, o] of [[4, 0], [62, 24]]) { const k = (f + o) % 48; if (k < 36) art(d, x + 2 * Math.sin(k / 5), 22 - k / 2, ['.##', '.#.', '.#.', '##.', '##.'], { '#': o ? '#b496f5' : '#ffd166' }); } confetti(d, f, 60, 4, 6); confetti(d, f, 14, 0, 28); } });
const rays = (d, k, x, y, c = '#ffe08a') => { if (k > .05) for (let i = 0; i < 12; i++) { const a = i * TAU / 12, r = 27 + (i % 2 ? 4 : 0), u = [Math.cos(a), Math.sin(a) * .85]; line(d, x + u[0] * r, y + u[1] * r, x + u[0] * (r + 7 * k), y + u[1] * (r + 7 * k), c); } };
add('hero', 'With the others', 'Stands with the heroes', { len: 80, once: 1, pose: f => { const k = bump(f, 6, 16, 64, 76), c = bump(f, 0, 5, 6, 10), w = f > 14 && f < 66 ? .05 * Math.sin(f / 2) : 0; return { by: 3 * c, lean: 13 * k, hy: -4 * k + 2 * c, hx: 1 * k, wing: .62 * k + w, l2x: -4 * k, tail: k, ha: -2 * k, eye: k > .5 ? 'mad' : 'calm' }; }, bg: (d, f) => rays(d, bump(f, 14, 20, 58, 66), 37, 34), fx: (d, f) => twinkle(d, f, [[6, 12, 0], [64, 16, 16]]) });
add('takeoff', 'With the others', 'Takes off', { len: 36, once: 1, pose: f => { const r = bump(f, 0, 4, 18, 24), k = go(f, 16, 34), F = FLY(f + 12), s = Math.sin(TAU * f / 6); return { ...(f < 20 ? step(f, 2 * r, 8, 4 * r) : { l1x: 9 * k, l2x: 13 * k, l1y: -5 * k, l2y: -5 * k }), hx: lerp(-4 * r, F.hx, k), hy: lerp(4 * r, F.hy, k), lean: 6 * bump(f, 14, 20, 24, 34), by: 2 * bump(f, 12, 15, 16, 19), dy: Math.round(F.dy * k), wing: lerp((.45 + .5 * s) * r, F.wing, k), beak: f > 14 && f < 26 ? .8 : 0, eye: f < 26 ? 'mad' : 'calm', noshadow: k > .5 ? 1 : 0 }; }, fx: (d, f, P, o) => { dust(d, f - 17, 42, 14); plume(d, f - 18, 46, 36, 1, o); } });
add('touchdown', 'With the others', 'Comes in to land', { len: 44, once: 1, pose: f => { const k = 1 - go(f, 0, 16), F = FLY(f), s = Math.sin(TAU * f / 5), b = bump(f, 2, 8, 16, 26), q = bump(f, 15, 18, 20, 28); return { dy: Math.round(F.dy * k), hx: F.hx * k + 3 * b, hy: F.hy * k - 2 * b, lean: 16 * b, wing: lerp(.7 + .3 * s, F.wing, k > .8 ? 1 : 0) * (1 - go(f, 24, 32)), l1x: 9 * k - 6 * b, l2x: 13 * k - 7 * b, l1y: -5 * k, l2y: -5 * k, by: 3 * q, tail: f > 30 && f < 40 ? 2 * Math.sin(f * 1.6) : 0, eye: f < 18 ? 'open' : f < 30 ? 'shut' : 'calm', noshadow: k > .5 ? 1 : 0 }; }, fx: (d, f) => { dust(d, f - 15, 30, 12); } });

// more small moments
add('gum', 'Small moments', 'Blows a bubble', { len: 96, once: 1, keep: 1, pose: f => { const b = bump(f, 26, 58, 59, 60); return { ...breathe(f), beak: f < 24 ? (f % 8 < 4 ? .3 : 0) : f < 60 ? .15 : f > 66 && f < 90 ? (f % 8 < 4 ? .3 : 0) : 0, hx: 3 * b, hy: -2 * b, eye: f > 40 && f < 60 ? 'open' : f >= 60 && f < 70 ? 'wide' : 'calm', ha: 6 * b }; }, fx: (d, f, P) => { const [x, y] = tip(P); if (f > 24 && f < 60) { const r = lerp(1.4, 9, go(f, 26, 58)) + (f > 50 ? .5 * Math.sin(f * 2) : 0); part(d, l => ell(l, x - r + 1, y, r, r), ['#e77fa4', '#ff9db8', '#ffd3e2'], { n: 2 }); if (r > 4) rect(d, x - r * 1.4, y - r * .5, 2, 2, WHITE); } if (f >= 60 && f < 68) { const k = f - 59; for (let i = 0; i < 9; i++) { const a = i * TAU / 9; rect(d, x - 7 + Math.cos(a) * (7 + k * 1.6), y + Math.sin(a) * (7 + k * 1.6), 2, 2, '#ff9db8'); } } if (f >= 60 && f < 84) { const k = 1 - ramp(f, 76, 84); part(d, l => blob(l, [[x - 1, y - 3 * k], [x + 6, y - 4 * k], [x + 8, y], [x + 5, y + 3.4 * k], [x, y + 3 * k]]), ['#e77fa4', '#ff9db8', '#ffd3e2'], { tidy: false }); } } });
/* the megaphone: (x, y) is the foot of its grip, the wide end looks left; t turns it round the grip, k is its size */
const horn = (d, x, y, t = 1, k = 1) => { t = Math.abs(t) < .3 ? .3 * (t < 0 ? -1 : 1) : t; const q = (u, v) => [x + u * t * k, y + v * k], p = l => l.map(([u, v]) => q(u, v)), [rx, ry] = q(-13, -13);
  part(d, l => poly(l, p([[-2, -10], [2, -10], [2, -2], [4, -2], [4, 0], [-4, 0], [-4, -2], [-2, -2]])), REDS, { tidy: false });
  part(d, l => poly(l, p([[4, -15], [4, -11], [-3, -10], [-8, -8], [-13, -4.6], [-13, -21.4], [-8, -18], [-3, -16]])), ['#b9c0dc', '#f4f6fc', '#ffffff'], { n: 3 });
  part(d, l => poly(l, p([[7.4, -16], [7.4, -10], [4, -10.6], [4, -15.4]])), REDS, { tidy: false });
  part(d, l => ell(l, rx, ry, 3, 9 * k), REDS); if (k > .7) ell(d, rx - .4 * Math.sign(t), ry, 1.4, 6.4 * k, '#5a1826'); };
ITEMS.horn = (d, x, y) => horn(d, x - 6 * TURN * GROWN * AWAY, y, TURN, GROWN);
const blast = (d, x, y, f) => { for (let i = 0; i < 2; i++) { const r = 5 + ((f + i * 5) % 10), a = .5; for (let t = -a; t <= a; t += .06) raw(d, x + 6 - (r + 6) * Math.cos(t), y + (r + 8) * 1.25 * Math.sin(t), r < 11 ? '#ffffff' : '#cfc8ff'); } };
add('loud', 'Small moments', 'Finds a megaphone', { len: 92, once: 1, item: 'horn', at: [9, 55], pose: f => { const on = bump(f, 20, 24, 40, 45) + bump(f, 55, 58, 78, 82), air = bump(f, 9, 17, 20, 24) + bump(f, 45, 52, 55, 58), low = Math.max(1 - go(f, 2, 12), go(f, 83, 91)), j = on > .5 && f % 4 < 2 ? 1 : 0;
  return { hx: -1 * on + 5 * air + 2 * low + j, hy: 13 * on + 6 * air + 17 * low, ha: -5 * air - 12 * low, lean: -7 * on + 4 * air - 8 * low, face: 1, beak: .9 * clamp(on * 1.4 - .4) + .25 * air, wing: on * (.85 + .12 * Math.sin(f * 1.6)), far: .7 * on, sq: air > .6 ? -1 : 0, eye: on > .3 ? 'mad' : air > .5 ? 'shut' : 'calm' }; },
  fx: (d, f) => { const hit = f > 23 && f < 42 || f > 57 && f < 80, j = hit && f % 4 < 2 ? -1 : 0; horn(d, 9 + j, 55); if (hit) blast(d, -5 + j, 42, f); for (const [a, b, t, c, x, y] of [[23, 43, 'HONK', '#ffd166', -13, 13], [57, 81, 'HONK!!', '#ff8a7a', -14, 9]]) if (f > a && f < b) shout(d, x + (f % 4 < 2 ? 1 : 0), y, t, Math.min(ramp(f, a, a + 4), 1 - ramp(f, b - 4, b)), c); } });
const phone = (d, x, y) => { part(d, l => rect(l, x - 3, y - 10, 7, 11), ['#23253a', '#3a3e5c', '#62688f'], { tidy: false }); rect(d, x - 2, y - 8, 5, 7, '#9fd4ff'); rect(d, x + 1, y - 9, 1, 1, WHITE); };
ITEMS.phone = phone;
add('selfie', 'Small moments', 'Takes his own picture', { len: 80, once: 1, item: 'phone', at: [4, 55], pose: f => { const n = f < 26 ? 0 : f < 50 ? 1 : 2, on = bump(f, 2, 8, 70, 78); return { hy: [-2, 3, -4][n] * on, hx: [0, -2, 1][n] * on, ha: [0, 12, -8][n] * on, wing: [0, .6, 0][n] * on, lean: [6, 0, 9][n] * on, eye: n === 0 ? 'open' : n === 1 ? 'happy' : 'shut', beak: n === 1 && f > 30 && f < 46 ? 1 : 0, tail: n === 2 ? 1 : 0 }; }, fx: (d, f) => { phone(d, 4, 55); for (const s of [18, 42, 64]) { const k = f - s; if (k >= 0 && k < 5) { part(d, l => ell(l, 6, 45, 3 + k, 3 + k), [WHITE], { ink: null }); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .3; line(d, 6 + Math.cos(a) * (5 + k * 2), 45 + Math.sin(a) * (5 + k * 2), 6 + Math.cos(a) * (8 + k * 2.4), 45 + Math.sin(a) * (8 + k * 2.4), '#fff2ad'); } } } } });

// what he does to the others
ITEMS.lavafish = (d, x, y) => { part(d, l => { ell(l, x, y - 2, 4, 2.2); poly(l, [[x + 3, y - 2], [x + 7, y - 5], [x + 7, y + 1]]); }, ['#d8431a', '#ff8a2a', '#ffd45e'], { tidy: false }); rect(d, x, y - 2, 2, 1, '#ffe9a0'); put(d, x - 2, y - 2, INK); };
add('chase', 'With the others', 'Goes after someone', { len: 48, speed: 2.6, pose: f => ({ ...step(f, 2.2, 8, 5), dy: f % 4 < 2 ? -1 : 0, hx: -9 + 2 * wave(f, 4), hy: 13 + wave(f, 4), ha: -4, lean: -9, wing: .75 + .2 * wave(f, 6), far: .8 + .2 * wave(f, 6), beak: f % 16 < 11 ? 1 : .3, eye: 'mad' }), fx: (d, f, P) => { if (f % 24 < 14) lines(d, P, f); for (const o of [0, 4, 8]) { const k = (f + o) % 12; if (k < 8) ell(d, 52 + k * 2.6, 54 - k * .5, 2 - k * .2, 2 - k * .2, DUSTY); } } });
const caught = o => (o?.item && ITEMS[o.item] ? o.item : 'fish');
/* a fish across his beak, its tail still going */
const fishIn = (d, P, o, f) => { const [x, y] = tip(P), w = f % 6 < 3 ? 1 : 0; inFrame(0, 0, (w ? -14 : 10) * DEG, x + 2, y, () => ITEMS[caught(o)](d, x + 1, y + 4)); };
add('snatch', 'With the others', 'Takes your fish', { len: 44, once: 1, keep: 1, pose: f => { const b = bump(f, 0, 8, 9, 13), k = bump(f, 9, 14, 18, 30); return { hx: 4 * b - 9 * k, hy: 5 * b + 5 * k, lean: 4 * b - 10 * k, ha: 6 * b, beak: f > 8 && f < 15 ? 1 : f < 15 ? 0 : .25, wing: .5 * k, eye: f < 30 ? 'mad' : 'happy', tail: f > 30 ? 2 * Math.sin(f * 1.4) : 0 }; }, held: (d, f, P, o) => { if (f > 14) fishIn(d, P, o, f); }, fx: (d, f, P) => { if (f > 13 && f < 20) lines(d, P, f); } });
add('gobble', 'With the others', 'Swallows it whole', { len: 72, once: 1, keep: 1, pose: f => { const up = bump(f, 2, 9, 38, 48), toss = bump(f, 8, 11, 12, 16), gulp = bump(f, 30, 33, 35, 40); return { hx: 3 * up, hy: -3 * up - 3 * toss + 3 * gulp, ha: 52 * up, lean: 5 * up, beak: f > 9 && f < 30 ? 1 : f < 10 ? .25 : 0, wing: .3 * toss, eye: f < 30 ? 'open' : f < 40 ? 'shut' : f < 64 ? 'happy' : 'calm', tail: f > 46 && f < 62 ? 2 * Math.sin(f * 1.3) : 0 }; }, held: (d, f, P, o) => { if (f < 11) fishIn(d, P, o, f); },
  mid: (d, f, P, o) => { const k = ramp(f, 31, 48); if (k > 0 && k < 1) { const [x, y] = along(neck(P), 1 - k); part(d, l => ell(l, x, y, 6.4, 4.4), coat(o), { tidy: false }); } },
  fx: (d, f, P, o) => { if (f > 10 && f < 30) { const k = (f - 11) / 18, [x, y] = tip(P); inFrame(0, 0, (-90 + 20 * Math.sin(f)) * DEG * Math.min(1, k * 2), x, lerp(y + 2, y + 3, k) - 20 * arc(k), () => ITEMS[caught(o)](d, x, lerp(y + 2, y + 3, k) - 20 * arc(k) + 2)); } } });
/* the white of a wide eye: a small patch closed in by the outline */
const eyeWhite = d => { const seen = new Set(), eye = new Set(); d.forEach((c, i) => { if (c !== WHITE || seen.has(i)) return; const patch = [i]; seen.add(i); for (const p of patch) for (const n of [p - 1, p + 1, p - W, p + W]) if (d[n] && d[n] !== INK && !seen.has(n)) { seen.add(n); patch.push(n); } if (patch.length < 26) for (const p of patch) eye.add(p); }); return eye; };
/* heat climbs up him, from his belly to his head */
const heated = (d, k, y0, o) => { const eye = eyeWhite(d), his = (COLOURS[o?.colour] || COLOURS.white).flat(); return d.map((c, i) => { if (!c || k <= 0 || c === INK || !his.includes(c) || eye.has(i)) return c; const y = Math.floor(i / W) - OY, t = clamp((y - y0) / 5) * k; return t > .1 ? mix(c, '#ff4a1f', .62 * Math.round(t * 3) / 3) : c; }); };
add('burn', 'With the others', 'That was a lava fish', { len: 144, once: 1, keep: 1, pose: f => { const up = go(f, 18, 40) * (1 - go(f, 100, 112)), j = f > 26 && f < 48 ? (f % 4 < 2 ? 1 : -1) : 0, fire = bump(f, 50, 54, 92, 98), c = Math.max(bump(f, 104, 107, 108, 112), bump(f, 118, 121, 122, 126)), hot = f > 48 && f < 100;
  return { hx: 3 * fire + j - 3 * c, hy: -3 * up * (1 - fire) + 5 * fire + 5 * c, ha: 10 * bump(f, 34, 44, 48, 52) - 5 * fire, lean: -5 * fire + 5 * bump(f, 36, 44, 48, 52) - 3 * c, beak: fire > .1 ? fire : c > .2 ? .7 : 0, wing: fire * (.75 + .3 * wave(f, 8)), far: fire * (.8 + .2 * wave(f, 8)), l1y: hot && f % 8 < 4 ? -4 : 0, l2y: hot && f % 8 >= 4 ? -4 : 0, dy: hot && f % 4 < 2 ? -1 : 0, eye: f < 14 ? 'happy' : f < 20 ? 'open' : f < 100 ? 'wide' : f < 128 ? 'sad' : f < 134 ? 'shut' : 'calm' }; },
  post: (d, f, P, o) => heated(d, 1 - go(f, 92, 120), lerp(52, 12, go(f, 18, 46)), o),
  fx: (d, f, P) => { const [x, y] = tip(P); if (f > 30 && f < 50) smoke(d, f, 25 + P.hx, 18 + P.hy); if (f > 20 && f < 54) sweat(d, f, 30 + P.hx, 22 + P.hy);
    const n = bump(f, 51, 57, 90, 97); if (n > .1) { const L = 27 * n, w = s => Math.sin(TAU * (f * s / 24)); for (const [z, c] of [[1, ['#dc3a1a', '#ff7a1f', '#ffb545']], [.55, null]]) { const p = [[x + 1, y - .6], [x - L * z * .4, y - 4.6 * z + w(3)], [x - L * z * .8, y - 6 * z + w(2)], [x - L * z - 2 * w(4), y + w(3)], [x - L * z * .8, y + 6 * z - w(3)], [x - L * z * .4, y + 4.4 * z], [x + 1, y + 1.4]]; if (c) part(d, l => blob(l, p), c, { ink: null, n: 2 }); else blob(d, p, '#ffe18b'); } for (let i = 0; i < 4; i++) { const k = ((f + i * 5) % 20) / 20; rect(d, x - L * (.6 + k * .5), y - 4 - k * 12 + i * 2, 1, 1, i % 2 ? '#ffd45e' : '#ff7a1f'); } }
    for (const s of [106, 120]) { const k = (f - s) / 14; if (k > 0 && k < 1) { const z = 3.4 - k * 1.6; ell(d, x - 3 - k * 7, y - k * 9, z, z, '#5d5967'); ell(d, x - 1 - k * 4, y + 1 - k * 5, z * .6, z * .6, '#7d788f'); } } } });
add('slip', 'With the others', 'Slips on the ice', { len: 100, once: 1, pose: f => { const a = bump(f, 0, 3, 22, 26), k = go(f, 24, 36), u = go(f, 72, 86), q = k * (1 - u), s = f > 88 && f < 96 ? Math.sin(f * 2) : 0; return { l1x: a * 7 * Math.sin(f * 1.5) - 8 * q, l2x: -a * 7 * Math.sin(f * 1.5) - 5 * q, l1y: a * Math.min(0, 3 * Math.cos(f * 1.5)), l2y: -a * Math.max(0, 3 * Math.cos(f * 1.5)), lean: a * 7 * Math.sin(f / 3) + 3 * s, rot: 62 * DEG * q, dy: -15 * arc(ramp(f, 24, 38)) + q - 3 * arc(ramp(f, 38, 44)), hx: a * 3 * Math.sin(f / 2.4) + 2 * q, hy: 4 * a + q, wing: a * (.7 + .3 * wave(f, 8)) + .45 * q, far: a, beak: f < 40 ? .9 : 0, eye: f < 38 ? 'wide' : f < 66 ? 'x' : f < 74 ? 'shut' : f > 86 ? 'mad' : 'calm', tail: 2 * s }; }, fx: (d, f, P, o) => { dust(d, f - 37, 44, 12); if (f > 42 && f < 70) stars3(d, f, 48, 14, 8 * Math.min(ramp(f, 42, 48), 1 - ramp(f, 64, 70))); plume(d, f - 38, 58, 44, 1, o); if (f < 24) for (let i = 0; i < 3; i++) { const k = ((f + i * 4) % 12) / 12; rect(d, 44 + k * 12, 55 - 5 * arc(k), 1, 1, WHITE); } } });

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
