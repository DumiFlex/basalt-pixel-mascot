/* Bruno the capybara, and the bird that lives on him. */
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
const ID = 'bruno', NAME = 'Bruno', SHADE = 38, WIDE = 22, PULL = 36;
const SLOTS = { head: ['yuzu', 'winter', 'santa', 'straw', 'towel', 'flowers', 'party'], neck: ['bow', 'scarf', 'lei'], full: ['iron'] };
const OUTFITS = ['plain', ...SLOTS.neck, ...SLOTS.head, ...SLOTS.full], wears = o => (o?.outfit || 'plain').split('+'), hatOf = o => wears(o).find(k => SLOTS.head.includes(k));
/* fur, far legs and far ear, muzzle, the bird */
const COLOURS = {
  brown: [['#96593a', '#bf8049', '#e3b173'], ['#6b3d33', '#885038'], ['#54302f', '#6d4038', '#865444'], ['#e09a2b', '#ffd04f', '#fff0a0']],
  sand: [['#b08a5a', '#dcb985', '#f6dfb4'], ['#8a6844', '#b08a5a'], ['#6b4c3a', '#8a6650', '#a88068'], ['#3f87c4', '#6cbcf0', '#c3e6ff']],
  cocoa: [['#4b2e2a', '#6e463b', '#976655'], ['#38211f', '#4b2e2a'], ['#2b1a1c', '#3d2627', '#573838'], ['#c4c9dc', '#ffffff', '#ffffff']],
  slate: [['#565c74', '#7d859e', '#adb5c9'], ['#40455a', '#565c74'], ['#33374a', '#474c62', '#62687f'], ['#b8344a', '#f0616a', '#ffb0ac']],
  mint: [['#5f9c86', '#93cbb1', '#cdeedd'], ['#467a69', '#5f9c86'], ['#37604f', '#4d7f6b', '#6fa38d'], ['#d27a2b', '#ff9f4a', '#ffd0a0']],
  snow: [['#b9c0d6', '#eef1f9', '#ffffff'], ['#939bb8', '#b9c0d6'], ['#6f7794', '#98a0bc', '#c0c7dc'], ['#8c5bd0', '#b98af0', '#e2ccff']],
  rose: [['#b8687c', '#e594a2', '#ffc6cb'], ['#8f4c62', '#b8687c'], ['#74394f', '#934f65', '#b0697c'], ['#4a9a62', '#7fd08c', '#cdf5c9']],
};
/* the iron suit: red plates, a gold face, and a small one for the bird */
const SUIT = [[['#8e1f2d', '#cf3344', '#f07a78'], ['#6e1a2a', '#8e1f2d'], ['#b57614', '#f2b436', '#ffe08a'], ['#a81b2c', '#e04a50', '#ff9a8c']]][0];
const REST = {
  dx: 0, dy: 0, rot: 0, zoom: 1,
  by: 0, lean: 0, sq: 0,                       // body lower, turned round the hips (up is the front lifted), squashed
  hx: 0, hy: 0, ha: 0, face: 1,                // head, its tilt, and which way it looks (1 ahead, 0 at you, -1 back)
  open: 0, chew: 0, ear: 0, lx: 0, ly: 0,
  f1x: 0, f1y: 0, f2x: 0, f2y: 0, f3x: 0, f3y: 0, f4x: 0, f4y: 0,   // near front, near back, far front, far back
  back: 0, free: 0, bx: 27, by2: 20, up: 0,    // the bird: on his head (0) or his back (1), or free at (bx, by2); up is a hop
  bf: 1, ba: 0, flap: 0, bo: 0,                // which way it looks, its tilt, wings, beak
};
const HIP = [50, 47], hips = (P, x, y) => { const c = Math.cos(P.lean * DEG), s = Math.sin(P.lean * DEG), u = x - HIP[0], v = y - HIP[1]; return [HIP[0] + u * c - v * s, HIP[1] + u * s + v * c + P.by]; };
const inAll = (P, fn) => inFrame(P.dx, P.dy, P.rot, 38, 43, fn), inBody = (P, fn) => inFrame(0, P.by, P.lean * DEG, ...HIP, fn);
const inHead = (P, fn) => { const [x, y] = hips(P, 32, 32); inFrame(P.hx + x - 32, P.hy + y - 32, P.ha * DEG, 30, 34, fn); };
const spot = (P, x, y) => { let r; still(() => inAll(P, () => inHead(P, () => { r = at(x, y); }))); return r; };
/* just in front of his mouth, for what he holds there */
const tip = P => spot(P, Math.abs(P.face) < .45 ? 26 : 28 - 18 * Math.sign(P.face), 38);
const hatted = o => !!hatOf(o);
const perch = (P, o) => { const h = spot(P, 27, 20), k = hatted(o) ? 1 : P.back; let b; still(() => inAll(P, () => inBody(P, () => { b = at(50, 27 + P.sq); }))); return [lerp(h[0], b[0], k), lerp(h[1], b[1], k)]; };
const birdAt = (P, o) => { const [x, y] = perch(P, o); return [lerp(x, P.bx, P.free), lerp(y, P.by2, P.free) - P.up - (hatted(o) && P.free > 0 && P.free < 1 && P.bx < 34 ? 24 * Math.sin(Math.PI * P.free) : 0)]; };
const MINI = { santa: [['..hrr.', '.hrrrw', 'wwwww.'], { h: REDS[2], r: REDS[1], w: WHITE }], winter: [['..ww..', '.pppp.', 'vvvvvv'], { w: WHITE, p: '#8b62e0', v: '#b496f5' }], yuzu: [['..g..', '.ooo.', 'ooooo', '.ooo.'], { g: '#46b06a', o: '#ffb02e' }],
  straw: [['..sss..', '..rrr..', 'lssssss'], { l: '#ffe9a8', s: '#f0c869', r: '#e8505b' }], towel: [['.wwww.', 'wbwwww'], { w: WHITE, b: '#6fa0ea' }], flowers: [['.p..y.', 'pwpyoy', '.pggy.'], { p: '#ff9db0', w: WHITE, y: '#ffe08a', o: '#f78f35', g: '#46b06a' }], party: [['..w..', '..p..', '.yyy.', 'ppppp'], { w: WHITE, p: '#5fb8e8', y: GOLD[1] }] };
const birdie = (to, x, y, ramp, o = {}) => still(() => inFrame(x, y, o.a || 0, 0, -4, () => {
  const d = layer(), rim = mix(ramp[0], INK, .4);
  const s = (o.f ?? 1) < 0 ? -1 : 1, X = i => (s > 0 ? i : 2 - i), p = l => l.map(([i, j]) => [X(i), j]), w = clamp(o.flap || 0, 0, 1.2), e = o.eye || 'open', ex = s > 0 ? -3 : 3, b = clamp(o.open || 0);
  if (o.air) { part(d, l => { rect(l, X(1), 0, 1, 3); rect(l, X(4), 0, 1, 3); }, ['#f0703a'], { tidy: false }); }
  const open = w > .15 || (o.air && w > 0), lift = clamp((w - .15) / .85), turn = (o.air ? lerp(58, -58, lift) : lerp(0, -58, lift)) * DEG, wing = (l, x, y, len, wide) => { const c = Math.cos(turn), z = Math.sin(turn), q = (u, v) => [x + u * c - v * z, y + u * z + v * c]; blob(l, p([q(-1, -wide / 2), q(len * .55, -wide / 2 - .3), q(len, -.4), q(len * .7, wide / 2), q(0, wide / 2)])); };
  if (open && turn < -.35) part(d, l => wing(l, 3, -7, 5, 2.4), [ramp[0], mix(ramp[0], ramp[1], .5)], { n: 1 }); // the far wing, behind him
  part(d, l => blob(l, p([[-5, -7], [-1, -10], [3, -8], [7, -7], [9, -8], [8, -3], [3, 0], [-3, -1]])), ramp, { n: 2 });
  if (b > .3) { poly(d, p([[-9, -8], [-5, -8], [-5, -5.6]]), '#f0703a'); poly(d, p([[-8, -3], [-5, -5], [-4.6, -3]]), '#d2502a'); } else poly(d, p([[-9, -5.6], [-5, -7], [-5, -4]]), '#f0703a');
  if (wears(o).includes('iron')) { part(d, l => rect(l, Math.min(X(-5), X(-1)), -8, 5, 4), [GOLD[1]], { ink: null }); rect(d, ex, -7, 2, e === 'shut' || e === 'happy' ? 1 : 2, '#dffaff'); }
  else if (e === 'shut') rect(d, ex, -6, 2, 1, INK); else if (e === 'happy') { rect(d, ex - 1, -6, 1, 1, INK); rect(d, ex, -7, 2, 1, INK); rect(d, ex + 2, -6, 1, 1, INK); } else if (e === 'mad') { rect(d, ex, -6, 2, 2, INK); line(d, ex - 1 + (s < 0 ? 3 : 0), -7, ex + 2 - (s < 0 ? 3 : 0), -9, INK); }
  else if (e === 'x') { for (const [i, j] of [[-1, -8], [1, -8], [0, -7], [-1, -6], [1, -6]]) put(d, ex + i, j, INK); } else { if (e === 'wide') part(d, l => ell(l, ex + .5, -6.5, 2.2, 2.2), [WHITE], { tidy: false }); rect(d, ex, -7, 2, 2, INK); if (e !== 'wide') put(d, ex, -7, WHITE); }
  if (o.shades) { line(d, X(-6), -8, X(4), -8, INK); rect(d, Math.min(X(-5), X(-1)), -8, 5, 3, INK); }
  part(d, l => (open ? wing(l, 3.6, -4.8, 6.6, 3.6) : blob(l, p([[1, -6], [6, -5.6], [5, -2.4], [1, -2.6]]))), [ramp[0], mix(ramp[0], ramp[1], .6)], { n: 1, ink: rim });
  const m = MINI[hatOf(o)]; if (m) inked(d, X(-4) - (s < 0 ? m[0][0].length - 1 : 0), -9 - m[0].length + 1, m[0], m[1], s < 0);
  d.forEach((c, i) => { if (c) to[i] = c === rim && [1, -1, W, -W].some(k => !d[i + k]) ? INK : c; });
}));
const foot = (d, P, x, w, u, v, ramp, dk, iron) => {
  const [tx, ty] = hips(P, x + w / 2, 47.4), X = x + u, Y = v, t = Math.min(52.4 + Math.min(0, v), ty), a = tx - w / 2;
  part(d, l => blob(l, [[a, t], [a + w, t], [X + w, 53 + Y], [X + w - 1, 55.9 + Y], [X - 2, 55.9 + Y], [X - 2, 53.4 + Y]]), iron ? (ramp.length > 2 ? ['#b57614', '#f2b436', '#ffe08a'] : ['#8a5a12', '#b57614']) : ramp, { n: 2 });
  if (iron) part(d, l => blob(l, [[X - 1.6, 52.4 + Y], [X + w, 52 + Y], [X + w, 53.4 + Y], [X + w - 1, 55.9 + Y], [X - 2, 55.9 + Y], [X - 2.4, 54 + Y]]), ramp, { tidy: false }); else for (const i of [-1, 1]) line(d, X + i, 54 + Y, X + i, 55 + Y, dk);
};
function figure(d, P, o = {}) {
  for (const k of ['dx', 'dy', 'hx', 'hy', 'by', 'sq']) P[k] = Math.round(P[k]);
  if (P.rot === 0 && P.dy === 0) P.hy = Math.min(P.hy, 12 - Math.max(0, P.by));    // his chin rests on the floor, never in it
  const on = wears(o), iron = on.includes('iron'), C = iron ? SUIT : COLOURS[o.colour] || COLOURS.brown, [B, N, MZ, BIRD] = C, DK = MZ[0], flying = P.free > .1 || P.up > 1, bird = () => {
    if (P.nobird) return; const [x, y] = birdAt(P, o); birdie(d, x, y, BIRD, { a: P.ba * DEG + (P.free > .5 ? 0 : P.rot), f: P.bf, flap: P.flap, open: P.bo, eye: P.beye || (P.eye === 'shut' && !flying ? 'shut' : 'open'), outfit: o.outfit, air: flying, shades: P.birdshades }); };
  if (P.bz === 'under') bird();
  inAll(P, () => {
    foot(d, P, 33, 5, P.f3x, P.f3y, N, DK, iron); foot(d, P, 52, 5, P.f4x, P.f4y, N, DK, iron); o.behind?.(d);
    const q = P.sq;
    inBody(P, () => part(d, l => blob(l, [[26, 31 + q], [37, 26 + q], [50, 26 + q], [59, 33 + q], [60 + q * .5, 43], [56, 50], [44, 52], [31, 51], [27, 44]]), B, { n: 3 }));
    foot(d, P, 27, 6, P.f1x, P.f1y, B, DK, iron); foot(d, P, 46, 6, P.f2x, P.f2y, B, DK, iron);
    if (iron) inBody(P, () => { line(d, 47, 27 + q, 45, 33 + q, B[0]); line(d, 45, 33 + q, 45, 41, B[0]); line(d, 45, 41, 41, 45, B[0]); for (const [x, y, n] of [[50, 33, 5], [51, 36, 4], [52, 39, 3]]) rect(d, x, y + q, n, 1, GOLD[1]); }); else inBody(P, () => { for (const [x, y] of [[49, 36 + q], [53, 42], [45, 43]]) { const [u, v] = [x, y]; rect(d, u, v, 2, 1, B[0]); rect(d, u + 1, v + 1, 2, 1, B[0]); } });
    inBody(P, () => { if (on.includes('scarf')) scarf(d, P, q); if (on.includes('lei')) for (const [i, [x, y]] of [[39, 25], [41.4, 29.4], [42, 34.4], [41, 39.4], [38, 43.6], [33.6, 46.4], [29, 47.4]].entries()) { part(d, l => ell(l, x, y + q * (i < 3), 2.6, 2.6), [['#d9557c', '#ff8fab', '#ffd0dc'], ['#c98a1b', '#ffd95e', '#fff2ad'], ['#b9c0d6', '#ffffff', '#ffffff']][i % 3], { tidy: false }); put(d, x, y + q * (i < 3), i % 3 === 1 ? '#d2601f' : GOLD[1]); } if (iron) { part(d, l => ell(l, 31.4, 46.4, 3.6, 3.4), GOLD, { tidy: false }); part(d, l => ell(l, 31.4, 46.4, 2, 2), ['#6fd3f2', '#dffaff', '#ffffff'], { ink: null, tidy: false }); } });
    P.over?.(d); inHead(P, () => head(d, P, o, C));
    if (on.includes('bow')) inBody(P, () => { const x = 29 + P.hx * .3, y = Math.min(49, 46.6 + Math.max(0, P.hy) * .5); for (const k of [-1, 1]) part(d, l => blob(l, [[x, y], [x + k * 6, y - 3.8], [x + k * 7, y], [x + k * 6, y + 3.8]]), GREEN); part(d, l => ell(l, x, y, 2, 2.2), GREEN, { tidy: false }); });
  });
  if (P.bz !== 'under') bird();
}
/* the crown gives way when he lies on it, and under a wig */
let FLAT = 1; const crown = l => l.map(([x, y]) => [x, y > 18 ? y : 18 - (18 - y) * FLAT]);
const HAY = ['#c08f3a', '#f0c869', '#ffe9a8'];
const scarf = (d, P, q) => { const c = ['#2f7f8c', '#4fb3bf', '#a4e4e6'], low = v => (P.rot || P.dy ? v : Math.min(v, 54.8 - P.by)); part(d, l => blob(l, [[37, 40], [43, 39], [45 - P.vx, low(50)], [44 - P.vx, low(54)], [38 - P.vx, low(54)], [38, 46]]), c, { n: 2 }); line(d, 39 - P.vx, low(52), 44 - P.vx, low(52), WHITE); part(d, l => blob(l, [[33, 23 + q], [40, 24 + q], [44, 30 + q], [44, 38], [39, 45], [31, 49], [25, 47], [30, 36]]), c, { n: 2 }); for (const [a, b] of [[41, 28], [42, 36], [37, 44]]) line(d, a - 2, b, a + 2, b + (b > 40 ? 2 : -1), WHITE); };
const HAT = {
  santa: (d, X) => { part(d, l => blob(l, crown([[19, 20], [20, 13], [26, 8], [32, 9.4], [36, 13], [37, 16], [33, 14.6], [32, 19]]).map(([x, y]) => [X(x), y])), REDS, { n: 2 }); part(d, l => blob(l, [[17, 19.6], [25, 17], [32, 17.6], [32.6, 21.4], [25, 21.6], [18, 23.6]].map(([x, y]) => [X(x), y])), FUR); part(d, l => ell(l, X(36.5), 17.5, 2.8, 2.8), FUR, { tidy: false }); },
  winter: (d, X, front) => { const a = front ? 0 : -9 * DEG, c = Math.cos(a), z = Math.sin(a), w = front ? .9 : 1, p = l => l.map(([u, v]) => [X(24.6 + u * w * c - v * z), 22.6 + u * w * z + v * c]), up = v => v * FLAT, [px, py] = p([[1, up(-11.8)]])[0];
    part(d, l => ell(l, px, py, 3, 2.8), FUR, { tidy: false });
    part(d, l => blob(l, p([[-8.4, 1], [-8.2, up(-5)], [-5.6, up(-8.8)], [.6, up(-10.2)], [6.2, up(-8.6)], [8.8, up(-4.6)], [9, 1]])), ['#5a3fa8', '#8b62e0', '#b496f5'], { n: 2 });
    if (FLAT > .8) for (let u = -6; u < 7; u++) { const [x, y] = p([[u, -5.6 - (((u % 2) + 2) % 2)]])[0]; put(d, x, y, GOLD[1]); }
    part(d, l => blob(l, p([[-9, -2.2], [-4, -3], [4, -3], [9.4, -2.2], [9.6, 1.6], [4, 2], [-4, 2], [-9, 2]])), ['#8b62e0', '#b496f5', '#d6c6ff'], { tidy: false }); for (let u = -6.5; u < 9; u += 3) { const [x, y] = p([[u, -1]])[0]; rect(d, x, y, 1, 2, '#8b62e0'); } },
  straw: (d, X) => { part(d, l => ell(l, X(26), 14 + (1 - FLAT) * 4, 7, 5.6 * FLAT), HAY, { n: 2 }); rect(d, Math.min(X(19.6), X(32.4)), 16, 14, 2, REDS[1]); part(d, l => blob(l, [[12, 19], [19, 17.4], [27, 17], [34, 17.4], [41, 18.6], [38, 21], [27, 21.4], [15, 21.6]].map(([x, y]) => [X(x), y])), HAY); },
  towel: (d, X) => { part(d, l => poly(l, [[17.6, 17], [34, 14.6], [35, 20.6], [18.6, 23]].map(([x, y]) => [X(x), y])), ['#b9c0d6', '#f4f6fc', '#ffffff']); line(d, X(18.6), 19.6, X(33.6), 17.4, '#b9c0d6'); for (const x of [21, 23]) line(d, X(x), 17.4 - (x - 21) * .1, X(x + .8), 21.4, '#6fa0ea'); },
  flowers: (d, X) => { line(d, X(17), 23, X(35), 19.6, GREEN[1], 2); for (const [i, [x, y]] of [[17.6, 22.4], [22.4, 20.2], [27.4, 18.8], [32.6, 19]].entries()) { part(d, l => ell(l, X(x), y, 2.7, 2.6), [['#d9557c', '#ff8fab', '#ffd0dc'], ['#b9c0d6', '#ffffff', '#ffffff'], ['#c98a1b', '#ffd95e', '#fff2ad'], ['#7a55c8', '#b496f5', '#dccbff']][i], { tidy: false }); rect(d, X(x), y, 1, 1, i === 2 ? '#d2601f' : GOLD[1]); } },
  party: (d, X) => { const t = 20 - 15 * FLAT; part(d, l => poly(l, [[20, 21.6], [33, 19.6], [26.6, t]].map(([x, y]) => [X(x), y])), ['#c23f80', '#e85fa0', '#ff9cc8'], { n: 2 }); line(d, X(22), 17.4, X(31), 16, GOLD[1]); line(d, X(24), 13, X(29), 12.4, '#5fb8e8'); part(d, l => ell(l, X(26.6), t, 2.4, 2.4), [GOLD[0], GOLD[1], GOLD[2]], { tidy: false }); },
  yuzu: (d, X) => { part(d, l => ell(l, X(25), 15.6, 5.2, 4.8), ['#d9821e', '#ffb02e', '#ffd98a'], { n: 2 }); part(d, l => blob(l, [[X(25), 11], [X(29), 7.6], [X(31), 10], [X(27), 11.6]]), GREEN, { tidy: false }); },
};
function head(d, P, o, [B, N, MZ]) {
  const fc = P.face, front = Math.abs(fc) < .45, s = fc < 0 ? -1 : 1, X = x => (s > 0 ? x : 56 - x), b = clamp(P.open), e = P.eye || 'calm', DK = MZ[0], skin = mix(B[0], B[1], .45), T = l => l.map(([x, y]) => [X(x), y]), R = (x, y, w, h, c) => rect(d, s > 0 ? x : X(x) - w + 1, y, w, h, c), ear = Math.round(P.ear);
  const lx = clamp(Math.round(P.lx), -1, 1) * s, ly = clamp(Math.round(P.ly), -1, 1), hat = P.nohat ? null : HAT[hatOf(o)], iron = wears(o).includes('iron');
  if (front) {
    for (const x of [18.4, 34.6]) part(d, l => ell(l, x, 21 + (x > 30 ? ear : 0), 2.8, 3.2), B);
    if (b > .1) part(d, l => blob(l, [[20, 37], [33, 37], [32.6, 42 + b * 3], [30, 44 + b * 4], [26.5, 44.6 + b * 4], [23, 44 + b * 4], [20.4, 42 + b * 3]]), B, { n: 2 });
    part(d, l => blob(l, [[15.6, 27], [20, 21.4], [26.5, 20], [33, 21.4], [37.4, 27], [38, 36], [34, 43 - (b > .1)], [26.5, 44.6 - (b > .1) * 4], [19, 43 - (b > .1)], [15, 36]]), B, { n: 3 });
    part(d, l => blob(l, [[19, 30.6], [26.5, 28.4], [34, 30.6], [35, 36], [31, 39.4], [26.5, 40], [22, 39.4], [18, 36]]), MZ, { ink: null }); rect(d, 22, 32, 2, 2, INK); rect(d, 29, 32, 2, 2, INK);
    if (b > .1) { const y = 41 + b * 4; part(d, l => blob(l, [[22.6, 39], [30.4, 39], [30, y - 1], [28, y], [25, y], [23, y - 1]]), ['#5c1f2e'], { tidy: false }); if (b > .4) { rect(d, 25, y - 2, 4, 2, '#f08a92'); rect(d, 25, 39, 2, 2, WHITE); rect(d, 27, 39, 2, 2, WHITE); rect(d, 27, 40, 1, 1, '#c9cbe6'); } } else { rect(d, 26, 35, 1, 3, INK); rect(d, 22 + Math.round(P.chew), 38, 9, 1, INK); }
    for (const [x, k] of [[17, 1], [31, -1]]) eye(d, x, 28, e, lx * s, ly, 1, skin, 4);
    if (iron) visor(d, e, b, P); if (P.shades) shades(d, P.shades, 15, 38, 27);
  } else {
    part(d, l => ell(l, X(25.5), 20.5 + (ear < 0 ? 1 : 0), 2.6, 3), [N[0], N[1]]);
    if (b > .1) part(d, l => blob(l, T([[26, 38], [28, 42], [23, 44 + b * 2.4], [16, 43.6 + b * 4], [12.6, 42.6 + b * 4], [12, 40.4 + b * 4], [18, 39 + b * 2]])), B, { n: 2 });
    part(d, l => blob(l, T([[13, 26], [20, 22], [29, 20], [37, 23], [39.6, 31], [37.6, 40], [30, 44], [b > .1 ? 22 : 19, 44 - (b > .1 ? 3 : 0)], [11, 42 - (b > .1 ? 3 : 0)], [9, 34]])), B, { n: 3 });
    part(d, l => ell(l, X(34.5), 21.5 + ear, 3, 3.3), B); R(34, 21 + ear, 1, 2, DK);
    part(d, l => blob(l, T([[10, 29], [14, 26], [18, 28], [19, 34], [16, 40 - (b > .1 ? 2 : 0)], [11, 40 - (b > .1 ? 2 : 0)], [9, 35]])), MZ, { ink: null }); R(11, 30, 2, 2, INK); R(16, 30, 2, 2, INK);
    if (b > .1) { part(d, l => poly(l, T([[11, 39], [24.6, 39], [21, 40 + b * 2.4], [13.4, 40 + b * 4]])), ['#5c1f2e'], { tidy: false }); if (b > .4) { line(d, X(14.6), 39.4 + b * 3.4, X(20), 39 + b * 2.6, '#f08a92', 1); R(11, 39, 2, 2, WHITE); } o.held?.(d); }
    else { o.held?.(d); const c = Math.round(P.chew); R(10 + c, 38 + (c > 0 ? 1 : 0), 12, 1, INK); if (P.cheek) { ell(d, X(24.5), 40, 2.8, 2.2, B[0]); ell(d, X(24), 39.4, 2.6, 2, B[1]); } }
    if (iron) mask(d, T, R, e, b, P); else { eye(d, 24, 30, e, lx, ly, s, skin, 6, X); R(25, 36, 4, 1, '#e8907a'); } if (P.shades) shades(d, P.shades, X(s > 0 ? 18 : 36), X(s > 0 ? 36 : 18), 29);
  }
  FLAT = Math.max(.35, 1 - .65 * Math.max(clamp(-M[0]), P.wig ? 1 : 0)); hat?.(d, front ? x => x + 1.5 : X, front); P.wig?.(d, X, front); o.onHead?.(d, X);
}
/* the helmet from the side: one gold plate from the brow to the chin, a slit of light for an eye, a bolt where it hinges */
const visor = (d, e, b, P) => { const G = ['#b57614', '#f2b436', '#ffe08a'], u = b > .1, shut = e === 'shut' || e === 'happy', h = shut ? 1 : e === 'wide' || e === 'open' ? 3 : 2;
  part(d, l => blob(l, [[18, 27], [21, 24], [26.5, 25.4], [32, 24], [35, 27], [35.4, 35], [32, u ? 38 : 41.4], [26.5, u ? 38.6 : 42.4], [21, u ? 38 : 41.4], [17.6, 35]]), G, { ink: '#6e1a2a', n: 2 });
  for (const x of [19, 29]) { rect(d, x, 28, 6, 1, '#7a4a10'); rect(d, x, 29, 6, h, e === 'x' ? '#7a4a10' : '#dffaff'); } rect(d, 24, 34, 1, 1, '#7a4a10'); rect(d, 29, 34, 1, 1, '#7a4a10'); if (!u) rect(d, 22 + Math.round(P.chew), 38, 10, 1, '#7a4a10'); };
const mask = (d, T, R, e, b, P) => { const u = b > .1, G = ['#b57614', '#f2b436', '#ffe08a'], c = Math.round(P.chew);
  part(d, l => blob(l, T([[10, 29], [14.4, 25], [21, 23.2], [28, 23.6], [31.6, 27], [31, 32.6], [27, 36.4], [23.6, u ? 38 : 41.6], [17, u ? 38.6 : 42], [11, u ? 38 : 40.6], [9.2, 35]])), G, { ink: '#6e1a2a', n: 2 });
  if (!u) { R(10 + c, 38, 12, 1, '#7a4a10'); R(22 + c, 37, 1, 1, '#7a4a10'); } R(11, 31, 2, 1, '#7a4a10');
  const shut = e === 'shut' || e === 'happy', big = e === 'wide' || e === 'open'; R(21, 29, 8, shut ? 1 : big ? 3 : 2, e === 'x' ? '#7a4a10' : '#dffaff'); if (!shut && e !== 'x') R(21, 29, 2, 1, e === 'mad' || e === 'calm' ? G[0] : '#dffaff'); R(20, 28, 9, 1, '#7a4a10');
  part(d, l => rect(l, Math.min(T([[34, 0]])[0][0], T([[36, 0]])[0][0]), 31, 3, 3), [G[1]], { ink: '#6e1a2a', tidy: false }); };
const shades = (d, k, x0, x1, y) => inFrame(0, -10 * (1 - k), 0, 0, 0, () => { const a = Math.min(x0, x1), w = Math.abs(x1 - x0); if (w > 20) { for (const x of [a, a + 13]) part(d, l => poly(l, [[x, y], [x + 10, y], [x + 8, y + 5], [x + 2, y + 5]]), ['#23253a', '#3a3e5c', '#9fd4ff'], { tidy: false }); } else part(d, l => poly(l, [[a + 2, y], [a + 13, y], [a + 11, y + 5], [a + 4, y + 5]]), ['#23253a', '#3a3e5c', '#9fd4ff'], { tidy: false }); line(d, a, y, a + w, y, INK); });
/* an eye w wide with its left end at x */
let LEVEL = null;     // eyes made of single pixels stay straight when he tilts, or lies upside down
function eye(d, x, y, e, lx, ly, s, skin, w, X = a => a) {
  if (M !== LEVEL && (M[1] || M[0] < 0) && (M[0] > .8 || e === 'x')) { const [u, v] = at(X(x + 2), y); return still(() => { LEVEL = M; const U = Math.round(u), V = Math.round(v), z = s > 0 ? 1 : -1; eye(d, 0, V, e, lx, ly, s, skin, w, a => U + z * (a - 2)); }); }
  const R = (a, b, n, h, c) => rect(d, s > 0 ? X(a) : X(a) - n + 1, b, n, h, c), m = w > 5 ? 0 : -1;
  if (e === 'calm') { R(x, y - 2, w, 2, skin); R(x - 1, y, w + 1, 1, INK); R(x + lx, y + 1, w - 2, 2, INK); R(x + lx, y + 1, 2, 1, WHITE); }
  else if (e === 'open') { R(x + lx, y - 2 + ly, 4, 5, INK); R(x + lx, y - 2 + ly, 2, 2, WHITE); }
  else if (e === 'wide') { part(d, l => ell(l, X(x + 2), y, 3.6, 3.6), [WHITE], { tidy: false }); R(x + 1 + lx, y - 1 + ly, 2, 3, INK); }
  else if (e === 'shut') { R(x - 1, y + 1, w + 1, 1, INK); R(x, y - 1, w - 1, 1, skin); }
  else if (e === 'happy') { R(x - 1, y + 1, 1, 1, INK); R(x, y, 1, 1, INK); R(x + 1, y - 1, w - 3 + m + 1, 1, INK); R(x + w - 2, y, 1, 1, INK); R(x + w - 1, y + 1, 1, 1, INK); }
  else if (e === 'mad') { for (let i = 0; i < 6; i++) R(x - 1 + i, y + 1 - (i >> 1), 1, 1, INK); R(x + 1, y + 2, 3, 2, INK); }
  else if (e === 'sad') { for (let i = 0; i < 6; i++) R(x - 1 + i, y - 2 + (i >> 1), 1, 1, INK); R(x, y + 1, 3, 2, INK); }
  else if (e === 'x') for (const [i, j] of [[0, -1], [3, -1], [1, 0], [2, 0], [1, 1], [2, 1], [0, 2], [3, 2]]) R(x + i, y + j, 1, 1, INK);
}
/* the bird gets it: up, down behind him, out with it, sets it down, and back to its place */
const pull = (a, k, P) => {
  const o = P.o || {}, [hx, hy] = perch(P, o), [tx, ty] = a.at, K = (...p) => keys(k * 100, ...p), h = a.high || 12; P.free = 1; P.flap = .5 + .5 * Math.sin(k * 60); if (k < .02 || k > .98) P.flap = 0;
  P.bx = K([0, hx], [12, 47], [46, 47], [60, lerp(47, tx, .5)], [74, tx], [80, tx], [90, lerp(tx, hx, .5)], [100, hx]); const T = hatted(o) ? -9 : 2; P.by2 = K([0, hy], [12, 12], [24, 46], [34, 46], [50, 12], [60, T], [66, T + 4], [74, ty - h], [80, ty - h], [90, tx < 34 ? T : Math.min(hy, ty - h) - 4], [100, hy]); P.bf = k > .02 && k < .13 || k > .82 && k < .99 ? -1 : 1; P.bz = k > .14 && k < .42 ? 'under' : 0; P.beye = 'open';
  const got = k > .3, down = k >= .78; P.lx = k > .5 ? 0 : 1; P.eye = 'calm'; return { x: down ? tx : P.bx, y: Math.min(ty, down ? ty : P.by2 + h), size: got ? 1 : 0, under: k < .42 };
};
/* ---- the animations ----
   pose(f, o)    numbers from REST to change, plus an eye (and beye for the bird)
   bg, fx        what is drawn behind and in front of him; held goes in his mouth, over behind his head
   item, at      something the bird fetches first, and where it goes
   once          plays through and stops; the others are loops
   speed         how far he moves over the floor per frame, for walking */
const A = {}, add = (id, group, name, def) => { A[id] = { group, name, len: LOOP, ...def }; }, EGG = 'Easter eggs';
/* one foot at a time, far back, far front, near back, near front: on the floor for two thirds, then a quick step ahead (he faces left, so ahead is less) */
const stride = (k, v, n, lift, part = .66) => { k = ((k % n) + n) % n; const h = n * part; return k < h ? [v * (k - h / 2), 0] : [v * h * (.5 - ease((k - h) / (n - h))), -lift * arc((k - h) / (n - h))]; };
const step = (f, v, n, lift) => { const [a, b, c, e] = [.25, 0, .75, .5].map(o => stride(f - o * n, v, n, lift)); return { f1x: a[0], f1y: a[1], f2x: b[0], f2y: b[1], f3x: c[0], f3y: c[1], f4x: e[0], f4y: e[1] }; };
/* a gallop: the hind legs push off, he flies, the front legs land and pull him on */
const gallop = (f, v, n, lift, m = 1) => { const [a, b, c, e] = [.52, .02, .44, -.06].map(o => stride(f - o * n, v, n, lift, .4)), t = TAU * (f / n - .2); return { f1x: a[0] * m, f1y: a[1] * m, f2x: b[0] * m, f2y: b[1] * m, f3x: c[0] * m, f3y: c[1] * m, f4x: e[0] * m, f4y: e[1] * m, lean: 5 * Math.cos(t) * m, dy: -Math.round(lift * .6 * Math.max(0, Math.cos(2 * t - Math.PI))) * m }; };
const breathe = f => ({ sq: wave(f, 2) > .3 ? 1 : 0 });
const beat = f => .55 + .5 * Math.sin(f * TAU / 6);          // wings in the air
const LIE = { by: 3, hy: 5, f1x: -4, f3x: -4, f2x: -1, f4x: 1 };
const pose = (a, k) => Object.fromEntries(Object.entries(a).map(([n, v]) => [n, (REST[n] || 0) + (v - (REST[n] || 0)) * k]));
/* the bird away from its place: k from 0 (home) to 1 (there) */
const away = (f, k, x, y, o = {}) => ({ free: k, bx: x, by2: y, flap: k > .02 && (k < .98 || o.fly) ? beat(f) : 0, ...o });
const shout = (d, x, y, t, k, c = '#ffd166') => grow(d, k, x + 9, y + 5, l => part(l, m => word(m, x, y, t, 1), [c, c, c], { tidy: false }));
const note = (d, x, y, c) => art(d, x, y, ['.##', '.#.', '.#.', '##.', '##.'], { '#': c });
const notes = (d, f, x, y, n = 2) => { for (let i = 0; i < n; i++) { const k = (f + i * 48 / n) % 48; if (k < 34) note(d, x + (i % 2 ? 9 : -7) * (.3 + k / 40) + 2 * Math.sin(k / 5), y - k * .55, ['#ffd166', '#b496f5', '#ff9db0'][i % 3]); } };
const chewing = f => (f % 8 < 4 ? 1 : 0);
const stalk = (d, f, P) => { const [x, y] = tip(P), c = chewing(f); line(d, x, y, x - 7, y + 1 - c * 2, GREEN[1]); line(d, x - 7, y + 1 - c * 2, x - 9, y - 2 - c * 2, GREEN[2]); line(d, x - 6, y + 1 - c, x - 9, y + 3 - c, GREEN[0]); };
/* a little one, facing left; (x, y) is under its feet */
const PUPS = ['brown', 'sand', 'slate', 'cocoa', 'rose'];
const PUP = ['.....nn.oo......', '...hhhhhoo......', '..hooooooo.hhh..', 'mmmooooooohooooo', 'mmmokooooooooooo', 'mmmokooosooooooo', 'mmmoooossoooooos', '.ooosssssoooooss', '....ssooooooosss'];
const pup = (d, x, y, f = 0, o = {}) => still(() => { const [B, N, MZ] = COLOURS[PUPS[o.kind || 0]], s = o.walk ? (f % 8 < 4 ? 1 : 0) : 0; x = Math.round(x) - 7; y = Math.round(y);
  const rows = PUP.slice(); if (o.shut) { rows[4] = 'mmmooooooooooooo'; rows[5] = 'mmmkkooosooooooo'; } if (o.open) rows[6] = 'mrroooossoooooos'; const t = y - (o.lie ? 8 : 10) - s;
  if (!o.lie) for (const [i, k] of [[4, s], [12, 1 - s]]) part(d, l => rect(l, x + i + (o.walk ? k : 0), y - 1, 3, 2), [N[1]], { tidy: false });
  inked(d, x, t, rows, { n: N[1], o: B[1], s: B[0], h: B[2], m: MZ[1], k: INK, r: '#5c1f2e' }); o.gear?.(d, x + 5, t); });
const frog = (d, x, y, puff) => { inked(d, x - 6, y - 7, ['..gg...gg...', '.gwkg.gwkg..', '.ghhgghhgg..', 'ghgggggggggg', 'gkkkkkkkgggs', '.ccccccgggss', '..ccccgggss.', '.gg.gg..ggs.'], { g: GREEN[1], h: GREEN[2], s: GREEN[0], w: WHITE, k: INK, c: '#cdf5c9' }); if (puff) part(d, l => ell(l, x - 3, y - 1, 3.4, 2.6), ['#9fd9a0', '#cdf5c9', '#efffec'], { tidy: false }); };
const mirrored = (d, x, on, fn) => { if (!on) return fn(d); const t = layer(), c = Math.round(x) + OX; fn(t); for (let y = 0; y < H; y++) for (let q = 0; q < W; q++) { const v = t[y * W + q], m = 2 * c - q; if (v && m >= 0 && m < W) d[y * W + m] = v; } };
/* water up to a line, with everything under the floor cut off */
const pond = (d, k, top = 48, f = 0) => {
  if (k <= 0) return d; const y0 = lerp(57, top, k), a = lerp(30, -14, k), b = lerp(44, 85, k), r = 4;
  for (let y = FLOOR + 3; y < H - OY; y++) for (let x = -OX; x < W - OX; x++) { const i = (y + OY) * W + x + OX; if (d[i]?.length === 7) d[i] = null; }
  for (let y = Math.round(y0); y <= FLOOR + 2; y++) for (let x = Math.round(a); x <= b; x++) { const e = Math.min(x - a, b - x), v = y - y0 - (Math.sin(x / 5 + f / 5) > .4 ? 1 : 0), w = FLOOR + 2 - y; if (v < 0 || e < 3 - v || e < 3 - w) continue; raw(d, x, y, v < 1 ? '#c8ecff' : v < 2 ? '#7cc7ff' : (x * 3 + y * 7 + (f >> 3) * 5) % 41 < 3 ? '#7cc7ff' : '#4a93dd'); } return d;
};

// waiting
add('idle', 'Waiting', 'Stands there', { pose: f => ({ track: 1, ...breathe(f), ear: f > 19 && f < 25 ? (f % 2 ? -1 : 1) : 0 }) });
add('sway', 'Waiting', 'The bird goes for a walk', { len: 96, pose: f => { const m = f > 8 && f < 32 || f > 60 && f < 84; return { ...breathe(f), back: bump(f, 8, 32, 60, 84), up: m ? 3 * Math.abs(Math.sin(f * TAU / 12)) : 0, bf: f > 8 && f < 56 ? -1 : 1, ba: f > 38 && f < 50 && f % 6 < 3 ? -18 : 0, lx: m ? 1 : 0, ly: -1 }; } });
add('stare', 'Waiting', 'Looks at you', { len: 96, pose: f => { const k = bump(f, 8, 16, 78, 88); return { ...breathe(f), face: 1 - k, eye: f > 40 && f < 45 ? 'shut' : 'calm', chew: k > .9 && f % 16 < 8 ? 1 : 0, ear: f > 58 && f < 64 ? (f % 2 ? -1 : 1) : 0 }; } });

// small moments
add('preen', 'Small moments', 'The bird does his ears', { len: 72, once: 1, pose: f => { const k = bump(f, 4, 10, 56, 64), n = k > .9 && f % 6 < 3; return { bf: f > 3 && f < 64 ? -1 : 1, ba: 26 * k + (n ? 14 : 0), ear: n ? -1 : 0, eye: k > .5 ? 'happy' : 'calm', beye: k > .5 ? 'shut' : 'open', ha: -4 * k }; } });
add('yawn', 'Small moments', 'Yawns, and so does the bird', { len: 64, once: 1, pose: f => { const k = bump(f, 4, 16, 28, 38), b = bump(f, 32, 38, 46, 52); return { open: k, ha: 10 * k, hy: -1 * k, eye: k > .3 ? 'shut' : 'calm', bo: b, ba: 14 * b, beye: b > .3 ? 'shut' : 'open' }; } });
add('scratch', 'Small moments', 'Has a scratch', { len: 56, once: 1, pose: f => { const k = bump(f, 4, 12, 40, 50), s = k > .9 ? Math.sin(f * 2) : 0; return { f2x: (-9 + s) * k, f2y: (-9 + 2 * s) * k, lean: 5 * k + s, ha: 6 * k, hx: 2 * k, eye: k > .5 ? 'happy' : 'calm', up: k > .9 ? 1 + s : 0, beye: k > .5 ? 'wide' : 'open' }; } });
add('chirp', 'Small moments', 'The bird has a song', { pose: f => ({ bo: f % 12 < 7 ? 1 : 0, ba: 12 * (f % 12 < 7 ? 1 : 0), beye: 'happy', eye: 'happy', ha: 3 * wave(f, 2), ear: f % 12 < 3 ? 1 : 0 }), fx: (d, f, P) => { const [x, y] = birdAt(P, P.o || {}); notes(d, f, x - 6, y - 10); } });
add('butterfly', 'Small moments', 'A butterfly on his nose', { len: 96, once: 1, pose: f => { const s = bump(f, 28, 32, 66, 70); return { eye: f > 6 && f < 84 ? 'open' : 'calm', lx: f < 84 ? -1 : 0, ly: f < 26 || f > 70 ? -1 : 0, ba: -14 * bump(f, 10, 16, 80, 88), beye: 'open', bo: f > 44 && f < 50 ? 1 : 0, chew: 0, ha: 3 * s }; }, fx: (d, f, P) => { const [nx, ny] = spot(P, 9, 28), k = ramp(f, 0, 5) * (1 - ramp(f, 90, 95)), a = f / 5, fly = [-4 + 5 * Math.sin(a), 6 + 4 * Math.sin(a * 1.7)], s = bump(f, 22, 32, 66, 76), x = lerp(fly[0], nx, s), y = lerp(fly[1], ny - 2, s), o = s > .95 ? f % 24 < 18 : f % 6 < 3; if (k > .1) inked(d, x - 2, y - 2, o ? ['##.##', '#####', '.#.#.'] : ['.#.#.', '.###.', '.#.#.'], { '#': '#6cc4ec' }); } });
add('stalk', 'Small moments', 'Chews on some grass', { len: 96, pose: f => ({ ...breathe(f), chew: chewing(f), cheek: f % 8 < 4 ? 1 : 0, eye: f > 60 && f < 64 ? 'shut' : 'calm' }), held: stalk });

// loading
add('load', 'Loading a model', 'The bird does laps', { pose: (f, o) => { const a = TAU * f / 24; return { free: 1, bx: 26 + 21 * Math.cos(a), by2: (hatted(o) ? 5 : 14) + 5 * Math.sin(a), flap: beat(f), bf: Math.sin(a) > 0 ? 1 : -1, bz: Math.sin(a) < 0 ? 'under' : 0, lx: Math.cos(a), ly: -1, eye: 'open' }; } });
add('warmup', 'Loading a model', 'Warms up', { pose: f => { const s = wave(f, 2); return { lean: 5 * s, f1y: Math.min(0, -5 * s), f3y: 0, f2y: Math.min(0, 4 * s), by: 0, hy: -s, ba: 16 * s, flap: Math.max(0, .9 * Math.abs(s)), eye: 'calm' }; } });

// thinking
const dots = (d, f, x = 48, y = -4) => bubble(d, x, y, 17, 9, (x, y) => { for (let i = 0; i < 3; i++) rect(d, x + 3 + i * 4, y + 4 - (((f - i * 4 + 48) % 24) < 6 ? 2 : 0), 2, 2, '#5b55a0'); }, 1, 0);
add('think', 'Thinking', 'Has a thought', { pose: f => ({ ...breathe(f), ha: 5, lx: 1, ly: -1, bf: -1, eye: f > 28 && f < 31 ? 'shut' : 'open' }), fx: (d, f) => dots(d, f) });
add('ponder', 'Thinking', 'Heads to one side', { len: 96, pose: f => { const s = flip(f, 24, 8); return { ...breathe(f), ha: 7 * s, ba: 20 * s, eye: 'calm', lx: s }; } });
add('chew', 'Thinking', 'Chews it over', { len: 96, pose: f => ({ ...breathe(f), chew: chewing(f), cheek: f % 8 < 4 ? 1 : 0, ly: -1, lx: f % 48 < 24 ? -1 : 1, eye: 'open', ha: 4 }), held: stalk });

// writing the answer
const KEYS = [-1, 5, 2, 7];
const typing = (f, n) => { const i = Math.floor(f / n), g = (f % n) / n, a = KEYS[i % 4], b = KEYS[(i + 1) % 4]; return { free: 1, bx: lerp(a, b, g), by2: 53, up: 6 * arc(g), bf: b < a ? 1 : -1 }; };
add('work', 'Writing the answer', 'The bird types', { bg: (d, f) => laptop(d, -11, 55, 1, f, 1), pose: f => ({ ...breathe(f), ...typing(f, 6), lx: -1, ly: 1, hy: 2, ha: -4, eye: 'calm' }) });
add('rush', 'Writing the answer', 'The bird types faster', { bg: (d, f) => { laptop(d, -11, 55, 1, f, 1); }, pose: f => ({ ...typing(f, 4), flap: beat(f), beye: 'mad', lx: -1, ly: 1, hy: 2, ha: -4, eye: 'open' }), fx: (d, f) => { for (let i = 0; i < 4; i++) { const k = (f + i * 3) % 12; if (k < 8) raw(d, -6 + (i * 37 % 13) - k * .6, 46 - k * 2, ['#8fd6ff', '#ffd166', '#b496f5', WHITE][i]); } } });
const paper = (d, f) => { part(d, l => poly(l, [[-13, 55.9], [9, 55.9], [12, 51], [-10, 51]]), ['#d9cfae', PAPER, WHITE], { tidy: false }); const n = f / 48 * 3; for (let i = 0; i < 3; i++) { const k = clamp(n - i); if (k > 0) line(d, 7 - i, 52 + i, 7 - i - 15 * k, 52 + i, '#8f8bb8'); } };
add('scribe', 'Writing the answer', 'The bird takes notes', { bg: paper, pose: f => { const n = f / 16 % 1, i = Math.floor(f / 16), t = n < .85 ? n / .85 : 1 - (n - .85) / .15; return { ...breathe(f), free: 1, bx: 17 - 15 * t, by2: 53 + i, up: Math.abs(Math.sin(f * 1.2)) * 1.2, ba: -10, bf: 1, lx: -1, ly: 1, hy: 1, eye: 'calm' }; }, fx: (d, f, P) => { const x = P.bx - 9, y = P.by2 - 4; line(d, x - 3, y + 4, x + 3, y - 6, '#ffb02e', 2); raw(d, x - 3, y + 4, INK); raw(d, x + 3, y - 7, '#ff9db0'); } });

// using tools
add('read', 'Using tools', 'Looks it up', { bg: (d, f, P) => book(d, -2, 56, clamp(Math.min(P._.age, P._.left) / 7), f), pose: f => ({ hy: 5, ha: -8, hx: -1 + wave(f, 2), lx: -Math.sign(wave(f, 2)), ly: 1, eye: 'calm', ba: -14 }) });
add('sniff', 'Using tools', 'Follows his nose', { len: 48, speed: .6, pose: f => ({ ...step(f, .6, 24, 3), hy: 9, hx: -2, ha: -10 + (f % 6 < 3 ? 2 : 0), lx: -1, ly: 1, eye: 'open', ba: -10 }), fx: (d, f, P) => { const [x, y] = spot(P, 9, 34); for (let i = 0; i < 3; i++) { const k = (f + i * 8) % 24; if (k < 18) raw(d, x - 14 + k * .7, y + 4 - i * 3 + Math.sin(k / 2 + i) * 1.5, '#cfc8ff'); } } });
add('dig', 'Using tools', 'The bird looks behind him', { len: 96, pose: f => { const k = bump(f, 2, 14, 82, 94), u = bump(f, 10, 16, 80, 84); return { ...breathe(f), free: k, bx: 46, by2: lerp(12, 44, u), bz: f > 10 && f < 83 ? 'under' : 0, flap: k > .02 && u < .9 ? beat(f) : 0, bf: f < 14 ? -1 : 1, lx: 1, ly: f % 24 < 14 ? -1 : 0, eye: f > 16 && f < 82 ? 'open' : 'calm' }; }, bg: (d, f) => { ['sock', 'key', 'shoe', 'ball'].forEach((it, i) => { const k = (f - 18 - i * 15) / 18; if (k > 0 && k < 1) inFrame(lerp(44, 54, k), 46 - 48 * arc(k), 0, 0, -4, () => ITEMS[it](d, 0, 0)); }); } });

// needs you
add('wave', 'Needs you', 'The bird waves', { pose: f => ({ ...breathe(f), face: 0, flap: .5 + .5 * Math.sin(TAU * f / 8), up: 2 * Math.abs(Math.sin(TAU * f / 24)), beye: 'happy', eye: f > 30 && f < 34 ? 'shut' : 'calm' }) });
add('ask', 'Needs you', 'Has a question', { pose: f => ({ ...breathe(f), ha: 6 * flip(f, 24, 8), ba: -16 * flip(f, 24, 8), eye: 'open' }), fx: d => bubble(d, 50, -6, 11, 11, (x, y) => word(d, x + 4, y + 3, '?', '#5b55a0'), 1, 0) });
add('knock', 'Needs you', 'Nose against the glass', { len: 64, pose: f => { const k = bump(f, 6, 12, 40, 48); return { face: 0, hy: 4 * k, hx: -2 * k, sq: k, eye: k > .5 && f < 36 ? 'open' : 'calm', lx: k > .5 ? flip(f, 10) : 0, chew: 0, ba: -20 * k }; }, fx: (d, f) => { const k = f - 12; if (k >= 0 && k < 6) for (const [i, j] of [[-14, 0], [14, 0], [-11, 8], [11, 8]]) raw(d, 25 + i * (1 + k * .08), 38 + j * (1 + k * .08), WHITE); if (f > 14 && f < 40) { const g = ramp(f, 14, 20) * (1 - ramp(f, 34, 40)); if (g > .5) for (const x of [-1, 1]) for (let i = 0; i < 3; i++) raw(d, 24.5 + x * (12 + i), 41 + i % 2, '#dcd8f0'); } } });
add('hey', 'Needs you', 'The bird calls you', { len: 56, pose: f => { const k = bump(f, 6, 10, 38, 44); return { bo: k * (f % 10 < 7 ? 1 : .2), flap: k * .9, ba: 16 * k, beye: k > .3 ? 'mad' : 'open', ear: -2 * k, eye: k > .3 ? 'shut' : 'calm', hy: k }; }, fx: (d, f) => shout(d, -10, 4, 'HEY!', Math.min(ramp(f, 8, 12), 1 - ramp(f, 40, 46))) });

// done
add('party', 'Done', 'Goes completely wild', { len: 64, once: 1, pose: f => { const k = bump(f, 4, 10, 48, 58), a = f / 3; return { ...away(f, k, 34 + 26 * Math.sin(a / 1.6), 6 + 8 * Math.sin(a), { fly: 1, bf: Math.cos(a / 1.6) < 0 ? 1 : -1, beye: 'happy', bo: 1 }), eye: f > 30 && f < 34 ? 'shut' : 'calm', chew: f > 36 && f < 54 && f % 8 < 4 ? 1 : 0 }; }, fx: (d, f) => { confetti(d, f, 6, 10, 8); confetti(d, f, 64, 8, 20); confetti(d, f, 34, -6, 32); } });
add('dance', 'Done', 'Dances, by his standards', { pose: f => { const s = wave(f, 4); return { lean: 4 * s, f1y: Math.min(0, 4 * s), f4y: Math.min(0, 4 * s), f2y: Math.min(0, -4 * s), f3y: Math.min(0, -4 * s), ha: -5 * s, ba: 18 * s, up: 2 * Math.abs(s), flap: .4 * Math.abs(s), eye: 'happy', beye: 'happy' }; }, fx: (d, f) => { notes(d, f, 0, 26, 1); notes(d, f + 24, 68, 22, 1); } });
add('proud', 'Done', 'The bird takes a bow', { len: 72, once: 1, pose: f => { const b = [10, 26, 42].map(s => bump(f, s, s + 4, s + 7, s + 11)).reduce((a, c) => Math.max(a, c)), k = bump(f, 2, 8, 56, 66); return { flap: .95 * k * (1 - b * .5), ba: -34 * b + 8 * k, beye: 'happy', ly: -1, eye: k > .5 ? 'open' : 'calm', bf: 1 }; }, fx: (d, f) => { if (f > 6 && f < 64) twinkle(d, f, [[8, 6, 0], [44, -2, 14], [58, 14, 28]]); } });

// failed
add('faint', 'Something failed', 'Falls over', { len: 72, once: 1, pose: (f, o) => { const k = go(f, 8, 20), b = go(f, 56, 70), q = k * (1 - b); return { rot: 176 * DEG * q, dy: -5 * q - (hatted(o) ? 3 * q : 0) - 9 * Math.sin(Math.PI * k) * (1 - b) - 9 * Math.sin(Math.PI * b), hy: 6 * q, f1x: 2 * q, eye: f < 2 ? 'calm' : f < 9 ? 'wide' : f < 60 ? 'x' : 'calm', ...away(f, bump(f, 6, 14, 58, 68), 40, keys(f, [6, 6], [18, 8], [26, 27], [54, 27], [60, 6]), { flap: f > 6 && f < 25 || f > 54 && f < 68 ? beat(f) : 0, ba: f > 30 && f < 50 && f % 10 < 5 ? -24 : 0, beye: f > 3 && f < 66 ? 'wide' : 'open' }) }; }, fx: (d, f) => dust(d, f - 20, 38, 20) });
add('dizzy', 'Something failed', 'Sees stars', { pose: f => ({ by: 1, lean: 3 * wave(f, 2), hx: 2 * wave(f, 2), ha: 6 * wave(f, 2, .2), eye: 'x', beye: 'x', ba: -14 * wave(f, 2), open: .2 }), fx: (d, f, P) => { const [x, y] = spot(P, 26, 10); stars3(d, f, x, y - 3, 13); } });
add('sulk', 'Something failed', 'Lies down about it', { len: 96, pose: f => { const p = f > 20 && f < 60 && f % 12 < 6; return { ...LIE, by: 4, hy: 11, hx: -3, sq: f > 66 && f < 84 ? 2 : wave(f, 1) > .3 ? 1 : 0, eye: f > 66 && f < 80 ? 'shut' : 'sad', bf: 1, ba: p ? -26 : -6, flap: p ? .3 : 0, beye: 'open' }; }, fx: (d, f) => { const k = f - 68; if (k > 0 && k < 14) ell(d, 2 - k * .7, 52 - k * .15, 1.4 + k * .1, 1 + k * .08, k > 9 ? '#7d788f' : DUSTY); } });
add('oops', 'Something failed', 'The bird can\'t watch', { len: 72, once: 1, pose: f => { const k = bump(f, 8, 14, 56, 66), n = k > .9 ? Math.sin(f * .9) : 0; return { flap: .34 * k, ba: -16 * k + 7 * n, beye: k > .4 ? 'shut' : f > 1 && f < 60 ? 'wide' : 'open', eye: f > 1 && f < 10 ? 'wide' : f > 28 && f < 40 ? 'shut' : 'calm', hy: 2 * bump(f, 26, 32, 40, 48), sq: bump(f, 26, 32, 40, 48) }; } });

// asleep
add('sleep', 'Asleep', 'Fast asleep, both of them', { len: 96, pose: f => { const s = wave(f / 2, 2) > .2 ? 1 : 0; return { ...LIE, by: 4, hy: 10 + s, hx: -2, sq: s, eye: 'shut', beye: 'shut', ba: -5 }; }, fx: (d, f, P) => { const [x, y] = spot(P, 14, 18); zz(d, f % 48, x - 4, y - 2); } });
add('bathnap', 'Asleep', 'Sleeps flat out', { len: 96, pose: f => { const s = wave(f / 2, 2) > .2 ? 1 : 0; return { by: 5, sq: s, hy: 11, hx: -5, f1x: -9, f3x: -10, f2x: 7, f4x: 8, ear: f > 40 && f < 46 ? f % 2 : 0, eye: 'shut', beye: 'shut', back: 1 }; }, fx: (d, f) => zz(d, f % 48, 6, 30) });
add('wake', 'Waking up', 'The bird wakes him', { len: 64, once: 1, pose: f => { const k = 1 - go(f, 34, 48), p = [6, 13, 20, 27].some(s => f >= s && f < s + 3); return { ...pose({ ...LIE, by: 4, hy: 10, hx: -2 }, k), ba: p ? -40 : 0, ear: p ? 1 : 0, beye: 'open', eye: f < 28 ? 'shut' : f < 34 ? 'wide' : f < 40 ? 'shut' : 'calm', flap: bump(f, 34, 38, 46, 52) * .8 }; } });
add('stretch', 'Waking up', 'Has a long stretch', { len: 72, once: 1, pose: f => { const k = 1 - go(f, 4, 14), a = bump(f, 14, 24, 36, 46), b = bump(f, 44, 52, 58, 68); return { ...pose({ ...LIE, by: 4, hy: 10, hx: -2 }, k), lean: -11 * a + 6 * b, f1x: -4 * k - 7 * a, f3x: -4 * k - 8 * a, f2x: 5 * b, ha: 10 * a + 8 * b, open: .9 * a, eye: k > .3 || a > .3 || b > .3 ? 'shut' : 'calm', beye: f < 12 ? 'shut' : 'open', flap: b * .9 }; } });

// you click
add('hearts', 'You click', 'Likes you', { once: 1, pose: f => { const k = bump(f, 2, 8, 34, 44); return { face: 1 - k, eye: k > .5 ? 'happy' : 'calm', beye: k > .5 ? 'happy' : 'open', ba: 8 * k * Math.sin(f / 2) }; }, fx: (d, f) => hearts(d, f, 8, 8, 3) });
add('nuzzle', 'You click', 'Leans in', { once: 1, pose: f => { const k = bump(f, 2, 10, 34, 44); return { hx: (-5 + 1.4 * Math.sin(f / 2.5)) * k, ha: 7 * k, lean: 2 * k, eye: k > .4 ? 'happy' : 'calm' }; }, fx: (d, f) => hearts(d, f, 0, 18, 2, 12) });
add('peck', 'You click', 'A kiss from the bird', { len: 56, once: 1, pose: f => { const k = bump(f, 4, 14, 32, 44); return { ...away(f, k, 6, 25, { fly: 1, bf: -1, beye: 'happy' }), ba: 10 * bump(f, 16, 19, 22, 26), eye: f > 17 && f < 40 ? 'happy' : k > .3 ? 'open' : 'calm', lx: -1 }; }, fx: (d, f) => { if (f > 18) hearts(d, f, 0, 14, 2, 19, 6); } });
add('giggle', 'You keep clicking', 'Shakes the bird off', { len: 72, once: 1, pose: f => { const k = bump(f, 0, 4, 18, 24), s = Math.sin(f * 2.2) * k, x = keys(f, [8, 24], [20, -4]), y = f < 20 ? lerp(18, 55, ramp(f, 8, 20) ** 2) - 6 * arc(ramp(f, 8, 20)) : 55, h = bump(f, 8, 9, 48, 62); return { lean: 2 * s, hx: 2 * s, ha: 3 * s, ear: Math.round(2 * s), eye: k > .3 ? 'happy' : f > 22 && f < 46 ? 'open' : 'calm', lx: -1, ly: 1, free: h, bx: x, by2: y, ba: f > 8 && f < 20 ? -(f - 8) * 30 : 0, flap: f > 8 && f < 20 || f > 48 && f < 62 ? beat(f) : 0, bf: f > 24 && f < 62 ? -1 : 1, beye: f < 2 ? 'open' : f < 20 ? 'wide' : f < 24 ? 'x' : f < 60 ? 'mad' : 'open', bo: f > 30 && f < 46 && f % 6 < 3 ? 1 : 0 }; }, fx: (d, f) => dust(d, f - 20, -4, 4) });
add('sit', 'You keep clicking', 'Sits down. End of discussion.', { len: 64, once: 1, pose: f => { const k = bump(f, 2, 8, 50, 60); return { ...pose(LIE, k), hy: 3 * k, eye: k > .5 ? (f < 24 ? 'mad' : 'calm') : 'calm', beye: k > .5 ? 'mad' : 'open', chew: f > 26 && f < 48 && f % 8 < 4 ? 1 : 0, up: 4 * bump(f, 6, 8, 9, 12) }; }, fx: (d, f) => dust(d, f - 7, 40, 18) });

// you pick him up
add('drag', 'You pick it up', 'Lets it happen', { pose: f => ({ dy: -9, rot: 3 * DEG * wave(f, 1), f1y: 2 + wave(f, 2), f2y: 2 - wave(f, 2), f3y: 2 - wave(f, 2), f4y: 2 + wave(f, 2), f1x: wave(f, 1), f2x: wave(f, 1), hy: 1, eye: f > 30 && f < 34 ? 'shut' : 'calm', up: 4 + 2 * wave(f, 4), flap: beat(f), beye: 'wide', noshadow: 1 }) });
add('fall', 'You pick it up', 'Falls, calmly', { pose: f => ({ dy: -8, rot: -5 * DEG, f1y: 1, f2y: 1, f3y: 1, f1x: -2, f2x: 2, f3x: -3, f4x: 3, ear: -1 - (f % 4 < 2 ? 1 : 0), eye: 'calm', up: 9 + (f % 4 < 2 ? 1 : 0), flap: 1.1, bo: 1, beye: 'wide', noshadow: 1 }) });
add('land', 'You pick it up', 'Lands like a sack', { len: 56, once: 1, pose: f => { const k = 1 - go(f, 16, 28); return { dy: f < 2 ? -4 : 0, by: 4 * k, hy: 10 * k, hx: -3 * k, f1x: -8 * k, f3x: -9 * k, f2x: 6 * k, f4x: 7 * k, sq: 1.6 * k, eye: f < 14 ? 'shut' : 'calm', free: 0, up: f < 14 ? lerp(18, 0, ease(f / 14)) : 0, flap: f < 14 ? beat(f) : 0, beye: 'open' }; }, fx: (d, f) => dust(d, f - 1, 36, 22) });

// getting around
add('walk', 'Getting around', 'Strolls along', { speed: 1, pose: f => ({ ...step(f, 1, 16, 3), by: f % 8 < 2 ? 1 : 0, ha: 2 * wave(f, 3), ba: -4 * wave(f, 3), eye: f > 40 && f < 43 ? 'shut' : 'calm' }) });
add('run', 'Getting around', 'Gallops', { speed: 2.8, pose: f => { const c = Math.cos(TAU * f / 12); return { ...gallop(f, 2.8, 12, 5), hx: -2, ear: -1, eye: 'open', up: 2 + 2 * Math.max(0, c), flap: .9, beye: 'wide' }; }, fx: (d, f) => { for (const o of [0, 6]) { const k = (f + o) % 12; if (k < 7) ell(d, 60 + k * 2.4, 54 - k * .4, 2 - k * .2, 2 - k * .2, DUSTY); } } });
const bush = (d, x, y) => { part(d, l => { for (const [i, j, r] of [[-7, -3, 4], [-2, -6, 5], [5, -5, 5], [10, -3, 4]]) ell(l, x + i, y + j, r, r); }, GREEN, { n: 2 }); for (const [i, j] of [[-4, -6], [2, -4], [7, -6], [10, -2]]) rect(d, x + i, y + j, 2, 1, GREEN[2]); };
add('sneak', 'Getting around', 'Nobody will notice', { speed: .5, pose: f => ({ ...step(f, .5, 24, 2), by: 2, hy: 6, hx: -2, eye: 'open', lx: f < 24 ? -1 : 1, back: 1, beye: 'open', onbush: 1, ba: -8 }), fx: (d, f, P, o) => { if (hatted(o)) return; const [x, y] = spot(P, 26, 23); bush(d, x, y); } });
add('swim', 'Getting around', 'Swims', { speed: .9, keep: 1, pose: f => ({ dy: 15, hy: 1 + (wave(f, 2) > 0 ? 1 : 0), ha: 4, eye: 'calm', noshadow: 1, ba: 4 * wave(f, 2) }), post: (d, f) => { pond(d, 1, 49, f); for (const s of [0, 12]) { const k = (f + s) % 24; line(d, 4 - k * .5, 51 + (s ? 2 : 0), 8 + k * .3, 51 + (s ? 2 : 0), '#c8ecff'); } return d; } });
add('float', 'Getting around', 'Floats along', { speed: 1.4, pose: f => ({ dy: 1 + (wave(f, 2) > 0 ? 1 : 0), ha: 4, eye: 'calm', noshadow: 1, ba: 4 * wave(f, 2), f1x: 3 * wave(f, 3), f2x: -3 * wave(f, 3), f3x: -3 * wave(f, 3), f4x: 3 * wave(f, 3) }) });
add('jump', 'Getting around', 'Jumps, somehow', { len: 36, once: 1, pose: f => { const j = f > 7 && f < 23 ? arc((f - 7) / 16) : 0, c = bump(f, 0, 5, 6, 8) + bump(f, 22, 24, 25, 33); return { by: 3 * c, hy: 2 * c, dy: -18 * j, lean: f < 15 ? 8 * j : -5 * j, f1y: j, f2x: 5 * j, f4x: 5 * j, f1x: -4 * j, f3x: -4 * j, eye: j ? 'open' : 'calm', up: 7 * bump(f, 14, 20, 24, 32), flap: f > 13 && f < 32 ? beat(f) : 0, beye: 'open' }; }, fx: (d, f) => dust(d, f - 23, 38, 16) });
add('roof', 'Getting around', 'Enjoys the view', { len: 96, pose: f => ({ ...LIE, hy: 4, ...breathe(f), face: keys(f, [0, 1], [30, 1], [36, 0], [70, 0], [76, 1]), ly: 1, eye: f > 50 && f < 54 ? 'shut' : 'calm', ba: -12 }) });
add('peek', 'Getting around', 'Peeks round the corner', { len: 96, pose: f => { const k = bump(f, 8, 20, 70, 82); return { hx: lerp(3, -5, k), hy: 1, by: 0, eye: k > .5 ? 'open' : 'calm', lx: k > .8 ? flip(f, 14) : 0, ba: -14 * k }; } });

// bringing you things
const inMouth = (n, dy = 6) => (d, f, P, o) => { const [x, y] = tip(P); ITEMS[o?.item || n]?.(d, x - 1, Math.min(55, y + dy)); };
add('carry', 'Bringing you things', 'Brings you something', { speed: 1, pose: f => ({ ...A.walk.pose(f), ba: -10 }), held: inMouth('gift', 9) });
const PUT = { hx: -4, hy: 8, ha: -4 };
add('give', 'Bringing you things', 'Puts it down for you', { len: 56, once: 1, keep: 1, pose: f => { const k = bump(f, 4, 14, 22, 32); return { ...pose(PUT, k), open: f > 14 && f < 24 ? .4 : 0, eye: f > 36 && f < 40 ? 'shut' : 'calm', ba: -10 }; }, held: (d, f, P, o) => { if (f < 17) inMouth('gift', 9)(d, f, P, o); }, fx: (d, f, P, o) => { if (f > 16) ITEMS[o?.item || 'gift'](d, 4, 55); } });
add('take', 'Bringing you things', 'Picks it up', { len: 32, once: 1, keep: 1, pose: f => { const k = bump(f, 2, 12, 16, 28); return { ...pose(PUT, k), open: f > 7 && f < 15 ? .5 : 0, ba: -10 }; }, held: (d, f, P, o) => { if (f > 14) inMouth('gift', 9)(d, f, P, o); }, fx: (d, f, P, o) => { if (f < 15) ITEMS[o?.item || 'gift'](d, 4, 55); } });

// eating
const BITES = [8, 28, 48];
const meal = (id, name, item, crumb) => add(id, 'Eating', name, { len: 96, once: 1, item, back: 'gone', at: [3, 55], high: 9, pose: f => { const n = BITES.map(s => bump(f, s - 6, s - 1, s + 1, s + 6)).reduce((a, b) => Math.max(a, b)), c = BITES.some(s => f > s + 3 && f < s + 15) || f > 58 && f < 74; return { ...pose({ hx: -4, hy: 9, ha: -6 }, n), open: n > .5 ? .7 : 0, chew: c && f % 6 < 3 ? 1 : 0, cheek: c ? 1 : 0, eye: f > 60 && f < 90 ? 'happy' : 'calm', ly: 1, lx: -1, ba: -10, beye: f > 76 ? 'happy' : 'open' }; }, fx: (d, f) => { bitten(d, item, 3, 55, f < 8 ? 1 : f < 28 ? .68 : f < 48 ? .36 : 0); for (const s of BITES) { const k = f - s; if (k >= 0 && k < 7) for (const i of [-1, 0, 1]) raw(d, 6 + i * (2 + k), 50 - 5 * arc(k / 7) + k * .6, crumb); } } });
ITEMS.gone = () => {}; meal('eat', 'Eats a slice of melon', 'melon', '#ff5f6d'); meal('eat-corn', 'Eats a corn cob', 'corn', '#ffc94d'); meal('eat-grass', 'Eats grass', 'grass', '#46b06a'); meal('eat-yuzu', 'Eats a yuzu', 'yuzu', '#ffb02e');
ITEMS.tea = (d, x, y) => { part(d, l => blob(l, [[x - 6, y - 6], [x + 6, y - 6], [x + 5, y - 1], [x + 3, y + .9], [x - 3, y + .9], [x - 5, y - 1]]), ['#5f7f78', '#8fb5a8', '#c4ded2'], { tidy: false }); rect(d, x - 5, y - 6, 10, 1, '#8dc063'); };
add('drink', 'Eating', 'Has a bowl of tea', { len: 96, once: 1, item: 'tea', at: [4, 55], high: 7, pose: f => { const n = bump(f, 6, 14, 26, 34) + bump(f, 44, 52, 62, 70); return { ...pose({ hx: -3, hy: 9, ha: -4 }, n), eye: n > .4 || f > 74 ? (f > 74 && f < 90 ? 'happy' : 'shut') : 'calm', ba: -10 }; }, fx: (d, f) => { ITEMS.tea(d, 4, 55); steam(d, f, 4, 47, 2, 5); } });

// hungry
add('hungry', 'Hungry', 'Dreams of melon', { len: 96, pose: f => { const g = f > 30 && f < 76; return { ...breathe(f), chew: g && f % 8 < 4 ? 1 : 0, cheek: g && f % 8 < 4 ? 1 : 0, lx: 1, ly: -1, eye: g ? 'happy' : 'calm', bf: f > 10 && f < 84 ? -1 : 1 }; }, fx: (d, f) => { const k = Math.min(ramp(f, 2, 9), 1 - ramp(f, 86, 93)); bubble(d, 46, -10, 21, 13, (x, y) => ITEMS.melon(d, x + 10, y + 10), k, 0); } });
add('tummy', 'Hungry', 'His tummy rumbles', { len: 64, pose: f => { const r = f > 8 && f < 34, s = r ? Math.sin(f * 2.4) : 0; return { sq: s > 0 ? 1 : 0, dx: r ? Math.round(s * .8) : 0, up: r ? 3 * Math.abs(s) : 0, flap: r ? .5 : 0, beye: r ? 'wide' : 'open', bf: f > 36 && f < 56 ? -1 : 1, ba: f > 36 && f < 56 ? 22 : 0, eye: r ? 'open' : 'calm', lx: 1, ly: 1 }; }, fx: (d, f) => { for (const s of [8, 16, 24]) { const k = f - s; if (k >= 0 && k < 7) for (const [x, y] of [[64 + k, 40], [59 + k, 26 - k * .6]]) art(d, x, y, ['#..', '.#.', '..#', '.#.', '#..'], { '#': '#ffd166' }); } } });
add('wilt', 'Hungry', 'Too weak to stand, allegedly', { len: 96, once: 1, pose: f => { const k = bump(f, 4, 16, 78, 90), p = bump(f, 48, 50, 62, 64); return { by: 5 * k, hy: 11 * k, hx: -5 * k, f1x: -9 * k, f3x: -10 * k, f2x: 7 * k, f4x: 8 * k, sq: k, lx: p > .5 ? -1 : 0, eye: k > .5 ? (p > .5 ? 'open' : 'shut') : 'calm', flap: .5 * bump(f, 22, 26, 44, 48) * (f % 8 < 4 ? 1 : .3), ba: 12 * bump(f, 22, 26, 44, 48), beye: f > 22 && f < 48 ? 'shut' : p > .5 ? 'open' : 'open' }; }, fx: (d, f) => { dust(d, f - 14, 38, 24); if (f > 24 && f < 48) { const k = (f - 24) % 12; drop(d, 28, 37 + k * .7); } } });
add('tempted', 'Hungry', 'Looks at the bird for too long', { len: 112, once: 1, pose: (f, o) => { const k = bump(f, 30, 42, 88, 104), m = bump(f, 48, 54, 62, 72); return { ...away(f, k, 62, 8, { fly: 1, bf: 1, beye: f > 18 && f < 100 ? 'wide' : 'open' }), lx: f < 34 ? 0 : 1, ly: f > 8 && f < 92 ? -1 : 0, ha: 7 * bump(f, 8, 14, 44, 50) + 10 * m, open: m, eye: m > .3 ? 'shut' : f > 8 && f < 92 ? 'open' : 'calm', chew: f > 14 && f < 28 && f % 8 < 4 ? 1 : 0 }; }, fx: (d, f, P) => { if (f > 16 && f < 32) { const [x, y] = birdAt(P, P.o || {}); drop(d, x + 9, y - 8 + (f - 16) * .4); } } });
add('bowl', 'Hungry', 'Presents his empty bowl', { len: 64, bg: (d, f) => { const k = [6, 16, 26].map(s => f >= s && f < s + 7 ? arc((f - s) / 7) : 0).reduce((a, b) => a + b); part(d, l => poly(l, [[-8, 50 - k * 3], [8, 50 - k * 3], [5, 55.9 - k * 3], [-5, 55.9 - k * 3]]), REDS, { tidy: false }); rect(d, -6, 50 - k * 3, 13, 1, INK); }, pose: f => { const k = [6, 16, 26].map(s => f >= s - 3 && f < s + 5 ? arc((f - s + 3) / 8) : 0).reduce((a, b) => a + b), l = bump(f, 36, 42, 54, 62); return { hx: -2, hy: 6 + 3 * k - 5 * l, ha: -4, face: 1 - l, eye: l > .5 ? 'open' : 'calm', beye: 'open', ba: -12 * (1 - l) }; } });

// looking after him
add('full', 'Looking after him', 'Full and happy', { len: 96, pose: f => { const p = f > 30 && f < 66 && f % 12 < 6; return { ...LIE, sq: wave(f / 2, 2) > .2 ? 0 : 1, eye: 'happy', back: 1, bf: 1, ba: p ? -20 : 0, flap: p ? .3 : 0, beye: 'happy' }; } });
add('ball', 'Looking after him', 'Keeps the ball up', { len: 96, once: 1, keep: 1, pose: f => { const n = [16, 40, 64].map(s => bump(f, s - 3, s, s + 1, s + 6)).reduce((a, b) => Math.max(a, b)); return { hy: 2 - 5 * n, ha: 9 * n, eye: 'open', ly: -1, lx: -1, back: bump(f, 0, 8, 84, 94), beye: 'happy', flap: f > 66 && f < 82 ? .8 * Math.abs(Math.sin(f / 2)) : 0 }; }, fx: (d, f) => { const T = [[2, 55, 0, 16, 10, 26, 18], [10, 26, 16, 40, 10, 26, 27], [10, 26, 40, 64, 10, 26, 27], [10, 26, 64, 84, -8, 55, 20]], t = T.find(t => f < t[3]) || T[3], k = ramp(f, t[2], t[3]), x = lerp(t[0], t[4], k), y = lerp(t[1], t[5], k * k) - t[6] * arc(k) * (t[2] === 64 ? .7 : 1), z = ramp(f, 0, 5) * (1 - ramp(f, 88, 95)); grow(d, z, x, y, l => ITEMS.ball(l, x, y, f / 4)); } });
add('grow', 'Looking after him', 'Grows a little', { len: 56, once: 1, pose: f => { const k = bump(f, 4, 20, 40, 52); return { sq: -2 * k, hy: -2 * k, ha: 6 * k, eye: k > .4 ? 'happy' : 'open', up: 5 * k, flap: k > .1 ? beat(f) : 0, beye: 'happy' }; }, fx: (d, f) => { for (let i = 0; i < 8; i++) { const k = (f - 6 - i * 3); if (k > 0 && k < 18) star(d, 38 + 34 * Math.cos(i * 2.4), 52 - k * 2.2, k > 5 && k < 12 ? 1 : 0); } confetti(d, f, 38, 4, 28); } });
add('quiet', 'Looking after him', 'Keeps quiet', { len: 96, pose: f => ({ ...LIE, hy: 4, ...breathe(f), eye: f % 48 < 10 ? 'shut' : 'calm', beye: f % 48 > 20 && f % 48 < 30 ? 'shut' : 'open' }) });

// subagents
/* they pile up on his back: where each sits, and where the bird goes when it has no room */
const PILE = [[41, 28, 0], [55, 29, 1], [49, 19, 2]];
const pileBird = (o, k = 1) => (hatted(o) ? { free: k, bx: 48, by2: 8 } : {});
const onBack = (P, x, y) => { let r; still(() => inAll(P, () => inBody(P, () => { r = at(x, y + P.sq); }))); return r; };
const climb = (d, P, f, i, a, b) => { const [x, y, k] = PILE[i], t = ramp(f, a, b), [u, v] = onBack(P, x, y); if (t <= 0) return; const X = keys(f, [a, 60], [lerp(a, b, .35), 73], [lerp(a, b, .5), 73], [b, u]), up = ramp(f, lerp(a, b, .5), b); mirrored(d, X, t < .35, l => pup(l, X, up > 0 ? lerp(55, v, up) - 16 * arc(up) : 55, f + i * 3, { kind: k, walk: t < .4, lie: t >= 1 })); };
add('call', 'Using subagents', 'Calls the little ones', { len: 84, once: 1, keep: 1, pose: (f, o) => ({ ...pileBird(o, go(f, 2, 12)), flap: hatted(o) && f < 12 ? beat(f) : 0, open: bump(f, 4, 8, 14, 18), ha: 6 * bump(f, 4, 8, 14, 18), lx: 1, eye: f > 18 && f < 24 ? 'shut' : 'calm', sq: [46, 60, 74].some(s => f >= s && f < s + 3) ? 1 : 0 }), bg: (d, f, P) => { for (const i of [0, 1, 2]) if (f < [32, 46, 60][i]) climb(d, P, f, i, 18 + i * 14, 46 + i * 14); }, fx: (d, f, P) => { for (const i of [0, 1, 2]) if (f >= [32, 46, 60][i]) climb(d, P, f, i, 18 + i * 14, 46 + i * 14); } });
const piled = (d, f, P, o = {}) => PILE.forEach(([x, y, k], i) => { const [u, v] = onBack(P, x, y); pup(d, u, v - (o.hop?.[i] || 0), f, { kind: k, lie: 1, shut: o.shut?.[i], open: o.open?.[i] }); });
add('crew', 'Using subagents', 'Gives them a lift', { speed: .8, keep: 1, pose: (f, o) => ({ ...step(f, .8, 16, 3), ...pileBird(o), by: f % 8 < 2 ? 1 : 0, eye: 'calm' }), fx: (d, f, P) => piled(d, f, P, { shut: [f < 24, 0, 0] }) });
add('teach', 'Using subagents', 'Listens to all of them', { len: 72, keep: 1, pose: (f, o) => ({ ...pileBird(o), lx: 1, ly: -1, ear: f % 24 < 6 ? (f % 2 ? 1 : 0) : 0, eye: f > 60 && f < 64 ? 'shut' : 'calm' }), fx: (d, f, P) => { const n = Math.floor(f / 24), on = f % 24 > 4 && f % 24 < 16; piled(d, f, P, { open: [0, 1, 2].map(i => on && i === n), hop: [0, 1, 2].map(i => (on && i === n && f % 6 < 3 ? 1 : 0)) }); } });
add('thanks', 'Using subagents', 'They slide down', { len: 72, once: 1, keep: 1, pose: (f, o) => ({ ...pileBird(o, 1 - go(f, 56, 70)), lean: 5 * bump(f, 4, 12, 44, 54), eye: 'happy', lx: 1 }), bg: (d, f, P) => slide(d, f, P, 1), fx: (d, f, P) => slide(d, f, P, 0) });
const slide = (d, f, P, behind) => [2, 1, 0].forEach((i, n) => { const [x, y, k] = PILE[i], a = 8 + n * 12, t = ramp(f, a, a + 14), w = ramp(f, a + 14, a + 28), [u, v] = onBack(P, x, y); if (w >= 1 || (w > 0) !== !!behind) return; const X = w > 0 ? lerp(74, 46, w) : lerp(u, 74, t); pup(d, X, w > 0 ? 55 : lerp(v, 55, t * t) - 4 * arc(t), f, { kind: k, lie: t < 1, walk: w > 0 }); });

// being a capybara
const tub = (d, f, k) => { grow(d, k, 37, 57, l => { part(l, m => poly(m, [[1, 42], [72, 42], [69, 57], [4, 57]]), WOOD, { n: 2, tidy: false }); for (let i = 1; i < 8; i++) line(l, 1 + i * 9, 45, 3 + i * 8.6, 56, WOOD[0]); for (const y of [46, 53]) rect(l, 2 + (y > 50 ? 1 : 0), y, y > 50 ? 67 : 69, 1, '#c9a24a'); rect(l, 2, 41, 70, 1, '#a9e0ea'); for (let i = 0; i < 5; i++) rect(l, 6 + i * 14 + Math.round(2 * wave(f, 1, i * .2)), 41, 5, 1, WHITE); }); };
const towel = (d, x, y) => part(d, l => { rect(l, x - 6, y - 3, 12, 4); rect(l, x - 6, y - 5, 12, 1); }, ['#c9cbe6', WHITE, WHITE], { tidy: false });
const bathing = (f, o, k) => ({ by: 3 * k, hy: 2 * k, back: 0, ...(k > 0 ? { free: k, bx: 57, by2: 40 + Math.round(wave(f, 2)) } : {}) });
add('bath', 'Being a capybara', 'A hot bath', { len: 144, once: 1, keep: 1, pose: (f, o) => { const j = f > 12 && f < 26 ? arc((f - 12) / 14) : f > 118 && f < 132 ? arc((f - 118) / 14) : 0, k = bump(f, 24, 32, 108, 118); return { ...bathing(f, o, k), dy: -10 * j, flap: k > .02 && k < .95 ? beat(f) : 0, eye: k > .6 ? (f > 70 && f < 100 ? 'shut' : 'happy') : 'calm', beye: k > .9 ? 'happy' : 'open', sq: 0 }; }, bg: (d, f) => { if (f > 28 && f < 114) { steam(d, f, 18, 16, 2, 40); steam(d, f + 20, 64, 24, 1); } }, fx: (d, f, P, o) => { tub(d, f, go(f, 0, 12) * (1 - go(f, 132, 143))); if (f > 30 && f < 114) for (const [x, s] of [[2, 0], [68, 3]]) { const y = 43 + Math.round(wave(f, 2, s * .1)); grow(d, ramp(f, 30, 36) * (1 - ramp(f, 108, 114)), x, y, l => ITEMS.yuzu(l, x, y)); } if (!hatted(o)) { const [x, y] = spot(P, 26, 21), k = bump(f, 40, 48, 100, 106); if (k > 0) grow(d, k, x, y, l => towel(l, x, y)); } const s = f - 25; if (s > 0 && s < 9) for (const i of [-1, 1]) for (const j of [1, 2]) drop(d, 37 + i * (20 + j * 6 + s), 40 - 12 * arc(s / 9) / j); } });
add('soak', 'Being a capybara', 'Never getting out', { len: 96, keep: 1, pose: (f, o) => ({ ...bathing(f, o, 1), eye: f < 60 ? 'shut' : 'happy', beye: 'happy' }), bg: (d, f) => { steam(d, f % 48, 18, 16, 2, 40); steam(d, (f + 20) % 48, 64, 24, 1); }, fx: (d, f, P, o) => { tub(d, f, 1); for (const [x, s] of [[2, 0], [68, 3]]) ITEMS.yuzu(d, x, 43 + Math.round(wave(f, 2, s * .1))); if (!hatted(o)) { const [x, y] = spot(P, 26, 21); towel(d, x, y); } } });
add('yuzus', 'Being a capybara', 'The bird builds a tower', { len: 176, once: 1, keep: 1, pose: (f, o) => { const T = [0, 1, 2, 3], n = T.find(i => f >= 6 + i * 26 && f < 32 + i * 26), base = hatted(o) ? 27 : 20, hx = hatted(o) ? 50 : 27, R = hatted(o) ? 68 : 47; let q = { free: bump(f, 0, 6, 158, 172), bx: R, by2: 14, flap: beat(f) }; if (n !== undefined) { const g = f - 6 - n * 26, top = base - n * 6; q = { ...q, bx: keys(g, [0, R], [10, R], [18, hx], [21, hx], [26, R]), by2: keys(g, [0, 14], [5, 44], [7, 44], [12, 4 - n * 1], [18, top - 7], [21, top - 7], [26, 14]), bz: g > 3 && g < 9 ? 'under' : 0, bf: g < 20 && g > 8 ? 1 : -1 }; } const w = f > 110 && f < 134 ? Math.sin(f / 2) * ramp(f, 110, 134) : 0; if (q.by2 < 0) q.flap = Math.min(q.flap, .55); return { ...q, eye: f > 110 && f < 146 ? 'open' : 'calm', ly: -1, lx: 0, dx: 2 * w, beye: f > 116 ? 'wide' : 'open', hat: 0 }; }, bg: () => {}, fx: (d, f, P, o) => { const base = hatted(o) ? 27 : 20, k0 = f - 134; for (let i = 0; i < 4; i++) { const g = f - 6 - i * 26, hx = hatted(o) ? onBack(P, 50, 26)[0] : spot(P, 27, 20)[0]; if (g < 7) continue; let x, y; if (g < 18) { if (P.bz === 'under') continue; x = P.bx; y = Math.min(P.by2 + 7, 55); } else { x = hx + (f > 110 ? Math.sin(f / 2) * ramp(f, 110, 134) * (i + 1) * .8 : 0); y = base - i * 6 + 1; } if (k0 > 0) { const t = Math.min(1, k0 / 16), s = i % 2 ? 1 : -1; x = lerp(x, [-6, 72, 4, 80][i], t); y = lerp(y, 55, t * t) - 10 * arc(t); } const z = 1 - ramp(f, 160, 174); grow(d, z, x, y, l => ITEMS.yuzu(l, x, y)); } } });
add('sneeze', 'Being a capybara', 'Sneezes the bird away', { len: 80, once: 1, pose: f => { const k = bump(f, 4, 18, 19, 21), s = bump(f, 19, 21, 25, 34), b = bump(f, 20, 28, 56, 72); return { ha: 12 * k - 10 * s, hy: 4 * s - 2 * k, open: .7 * k + s, eye: f > 6 && f < 26 ? 'shut' : f < 50 && f > 25 ? 'open' : 'calm', lx: f > 40 ? 1 : 0, dx: 4 * s, ear: 2 * s, ...away(f, b, keys(f, [20, 40], [30, 76], [44, 74]), keys(f, [20, 6], [30, 20], [44, 14]), { fly: 1, ba: f > 19 && f < 34 ? (f - 19) * 24 : 0, bf: 1, beye: f < 36 ? 'x' : 'mad', bo: f > 40 && f < 54 ? 1 : 0 }) }; }, fx: (d, f) => { const k = f - 20; if (k >= 0 && k < 10) for (let i = 0; i < 9; i++) raw(d, 6 - k * (1.2 + hash(i)), 40 + (i - 4) * (1 + k * .35), i % 2 ? WHITE : '#a9d1ff'); } });
add('ride', 'Being a capybara', 'A frog wants a lift', { len: 112, speed: 0, once: 1, keep: 1, pose: f => ({ ...breathe(f), back: 0, eye: f > 30 && f < 34 || f > 66 && f < 70 ? 'shut' : 'calm', lx: 1, bf: f > 20 && f < 100 ? -1 : 1, beye: f > 28 && f < 50 ? 'wide' : 'open' }), fx: (d, f, P, o) => { const [u, v] = onBack(P, hatted(o) ? 40 : 48, 27), hop = (a, b) => ramp(f, a, b), k = ramp(f, 0, 6) * (1 - ramp(f, 104, 111)); let x = 76, y = 55; if (f > 14) { const t = hop(14, 26); x = lerp(76, u, t); y = lerp(55, v, t) - 18 * arc(t); } if (f > 86) { const t = hop(86, 98); x = lerp(u, 76, t); y = lerp(v, 55, t) - 14 * arc(t); } const c = f > 44 && f < 80 && f % 12 < 6; grow(d, k, x, y, l => frog(l, x, y, c)); } });

// easter eggs
const FIRE = [['#dc3a1a', 8], ['#ff7a1f', 6], ['#ffc94d', 3.4], ['#fff2c0', 1.4]];
add('boom', EGG, 'Never looks back', { len: 128, once: 1, keep: 1, pose: (f, o) => { const on = ramp(f, 8, 16) * (1 - ramp(f, 114, 122)), w = f > 20 && f < 92, s = w ? step(f, 1, 16, 3) : {}; return { ...s, dx: -8 * go(f, 20, 60) + 8 * go(f, 96, 122), shades: Math.max(on, 0), birdshades: on > .9, eye: 'calm', hy: 0, ear: f > 56 && f < 66 ? (f % 2 ? -2 : -1) : 0, ba: f > 56 && f < 62 ? -10 : 0, beye: 'open', by: w && f % 8 < 2 ? 1 : 0, chew: f > 78 && f < 100 && f % 8 < 4 ? 1 : 0 }; }, bg: (d, f) => {
  const g = ramp(f, 0, 8); if (f < 54) { grow(d, g, 74, 55, l => { part(l, m => ell(m, 74, 50, 6, 5.6), ['#23253a', '#3a3e5c', '#62688f'], { n: 2 }); rect(l, 73, 43, 3, 2, '#62688f'); line(l, 75, 42, 78, 38 + f / 14, WOOD[2]); if (f > 14) star(l, 78, 38 + f / 14, f % 4 < 2 ? 2 : 1); }); return; }
  const k = f - 54; if (k < 26) for (const [c, r] of FIRE) { const z = (k < 6 ? ease(k / 6) : 1 - .9 * ramp(k, 10, 26)) * r * 2.5; if (z > 1) { const p = []; for (let i = 0; i < 18; i++) { const a = i * TAU / 18, q = z * (i % 2 ? 1 : .76 + .1 * Math.sin(k + i)); p.push([66 + Math.cos(a) * q * 1.1, 38 + Math.sin(a) * q]); } part(d, l => poly(l, p), [c], { ink: c === FIRE[0][0] ? INK : null }); } }
  for (let i = 0; i < 9; i++) { const t = (k - 2) / 24; if (t > 0 && t < 1) { const a = i * TAU / 9 + .3; rect(d, 66 + Math.cos(a) * 34 * t, Math.min(54, 38 + Math.sin(a) * 30 * t + 24 * t * t), 2, 2, i % 3 ? '#ff7a1f' : '#3a3742'); } } for (let i = 0; i < 5; i++) { const t = (k - 10 - i * 3) / 34, r = 5.4 * Math.sin(Math.PI * Math.min(1, .25 + t * .75)) + .4; if (t > 0 && t < 1) ell(d, 66 + [0, 8, -6, 5, -3][i] * (.4 + t * .6) + 2 * Math.sin(t * 7 + i * 2), 46 - t * 42, r, r * .9, i % 2 ? '#5d5967' : '#4a4654'); } } });
add('fine', EGG, 'Everything is fine', { len: 144, once: 1, keep: 1, pose: (f, o) => { const k = bump(f, 14, 24, 116, 128), s = bump(f, 60, 68, 82, 90), a = f / 4; return { ...pose(LIE, bump(f, 6, 14, 128, 140)), hx: -2 * s, hy: 4 + 3 * s - 4 * (1 - bump(f, 6, 14, 128, 140)), eye: s > .4 ? 'shut' : f > 94 && f < 112 ? 'happy' : 'calm', ...away(f, k, 38 + 34 * Math.sin(a / 1.7), 8 + 5 * Math.sin(a * 1.3), { fly: 1, bf: Math.cos(a / 1.7) < 0 ? 1 : -1, bo: f % 8 < 5 ? 1 : 0, beye: k > .2 ? 'wide' : 'open' }) }; }, bg: (d, f) => { const k = go(f, 12, 30) * (1 - go(f, 112, 130)); if (k > .1) for (const [x, h, w, o] of [[-6, 24, 6, 0], [10, 34, 7, 5], [26, 42, 8, 11], [44, 46, 9, 3], [60, 38, 8, 8], [76, 28, 6, 2]]) flame(d, f + o, x, 55, h * k, w * (.5 + .5 * k)); if (k > .5) smoke(d, f, 30, 2); }, fx: (d, f, P) => { const g = ramp(f, 0, 10) * (1 - ramp(f, 134, 143)), k = go(f, 16, 32) * (1 - go(f, 110, 128)); grow(d, g, 1, 56, l => { part(l, m => { rect(m, -8, 49, 18, 2); rect(m, -6, 51, 2, 5); rect(m, 6, 51, 2, 5); }, WOOD, { tidy: false }); ITEMS.mug(l, 0, 48); steam(l, f, 0, 40, 1); }); if (k > .1) for (const [x, h, o] of [[-13, 12, 4], [20, 9, 9], [66, 13, 1], [80, 18, 6]]) flame(d, f + o, x, 56, h * k, 3.4 * k + .6); } });
add('bow', EGG, 'King of the pond', { len: 128, once: 1, keep: 1, pose: f => { const k = bump(f, 14, 30, 100, 114), r = bump(f, 8, 18, 110, 122); return { dy: -9 * r + (r > .9 ? Math.round(wave(f, 1)) : 0), lean: 7 * r, ha: 6 * k, eye: k > .7 ? 'shut' : 'calm', noshadow: r > .1 ? 1 : 0, ...away(f, k, 3, 23 + Math.round(wave(f, 1)), { bf: 1, ba: 8 * k, beye: k > .8 ? 'happy' : 'open', bo: f > 56 && f < 84 ? 1 : 0 }), flap: k > .95 ? .95 + .06 * Math.sin(f) : k > .02 ? beat(f) : 0, ear: k > .8 ? -1 - (f % 6 < 3 ? 1 : 0) : 0 }; }, bg: (d, f) => { const k = go(f, 8, 26) * (1 - go(f, 106, 122)); if (k > .1) grow(d, k, 16, 34, l => { ell(l, 16, 22, 23, 23, '#ff9d5c'); ell(l, 16, 22, 20, 20, '#ffc078'); ell(l, 16, 22, 15, 15, '#ffe0a0'); }); }, fx: (d, f) => { const r = bump(f, 6, 18, 110, 124), y = lerp(62, 47, r); ground(d, l => { part(l, m => poly(m, [[-10, y - 4], [6, y], [74, y], [68, y + 14], [10, y + 14]]), ['#5b3a29', '#8a5a3b', '#b98154'], { tidy: false }); line(l, -4, y + 1, 70, y + 4, WHITE, 1); }, 57); if (r > .9) for (let i = 0; i < 4; i++) { const x = -14 + ((i * 27 + f * 2) % 100); line(d, x, 54 + i % 2 * 2, x + 6, 54 + i % 2 * 2, '#7cc7ff'); } if (f > 34 && f < 100) for (let i = 0; i < 3; i++) { const x = ((f * 3 + i * 37) % 110) - 15, y2 = [-8, 12, 33][i]; if (x < 74) line(d, x, y2, x + 7, y2, '#dcd8f088'); } } });
add('cub', EGG, 'Everything the light touches', { len: 144, once: 1, keep: 1, pose: f => { const r = bump(f, 6, 24, 120, 138), k = bump(f, 26, 42, 104, 118); return { dy: -14 * r, noshadow: r > .1 ? 1 : 0, lean: 8 * k, ha: 20 * k, hx: -2 * k, eye: k > .8 ? 'shut' : 'calm', ...away(f, k, keys(f, [26, 8], [44, 0], [104, 0]), keys(f, [26, 10], [44, 3], [104, 3]), { bf: 1, ba: 6 * k, bo: f > 62 && f < 78 ? 1 : 0, beye: f > 50 && f < 100 ? 'happy' : 'open' }), flap: k > .95 ? (f > 58 && f < 84 ? .9 : 0) : k > .02 ? beat(f) : 0 }; }, bg: (d, f) => { const k = go(f, 20, 48) * (1 - go(f, 110, 128)); if (k > .1) { const y = lerp(40, 14, k); grow(d, Math.min(1, k * 1.4), 8, y, l => { for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + f / 60; line(l, 8 + Math.cos(a) * 17, y + Math.sin(a) * 17, 8 + Math.cos(a) * (20 + (i % 2) * 2), y + Math.sin(a) * (20 + (i % 2) * 2), '#ffc94d', 2); } ell(l, 8, y, 15, 15, '#ffb545'); ell(l, 8, y, 12, 12, '#ffd97a'); }); } }, fx: (d, f) => { const r = bump(f, 4, 24, 120, 140), y = lerp(60, 42, r); ground(d, l => { part(l, m => poly(m, [[8, y], [22, y - 1], [66, y], [76, 58], [30, 58], [24, y + 9]]), ['#6b5a4a', '#94806a', '#bca78c'], { n: 2, tidy: false }); line(l, 40, y + 5, 50, y + 6, '#6b5a4a'); line(l, 52, y + 10, 62, y + 9, '#6b5a4a'); }, 57); const b = f > 60 && f < 90 && f % 10 < 5 ? 2 : 0; for (const [x, i] of [[-6, 1], [10, 2]]) { const k = ramp(f, 24 + i * 4, 32 + i * 4) * (1 - ramp(f, 112, 122)); grow(d, k, x, 56, l => mirrored(l, x, 1, m => pup(m, x, 56 - b * (i % 2 ? 1 : .5), 0, { kind: i }))); } } });
add('zen', EGG, 'Has reached enlightenment', { len: 160, once: 1, keep: 1, pose: f => { const k = bump(f, 10, 34, 126, 148), h = Math.round(2 * wave(f, 1)); return { ...pose(LIE, bump(f, 4, 14, 146, 156)), dy: (-15 + h) * k, eye: k > .2 ? 'shut' : 'calm', beye: k > .2 ? 'shut' : 'open', up: 7 * bump(f, 40, 56, 108, 124) + (f > 56 && f < 108 ? Math.round(wave(f, 1, .3)) : 0), hy: 4 * bump(f, 4, 14, 146, 156), chew: 0 }; }, bg: (d, f, P) => { const k = go(f, 34, 50) * (1 - go(f, 114, 128)); if (k > .1) grow(d, k, 34, 34 + P.dy, l => { for (let i = 0; i < 44; i++) { const a = i * TAU / 44; if (i % 4 !== Math.floor(f / 6) % 4) rect(l, 34 + Math.cos(a) * 40, 30 + P.dy + Math.sin(a) * 27, 2, 2, i % 2 ? '#ffd166' : '#ffe9a0'); } }); orbit(d, f, P, 0); }, fx: (d, f, P) => { orbit(d, f, P, 1); if (f > 40 && f < 118) twinkle(d, f, [[-6, 4, 0], [74, 12, 16], [68, 50, 30]]); } });
const orbit = (d, f, P, front) => { const k = go(f, 26, 44) * (1 - go(f, 112, 134)); if (k < .1) return; [['yuzu', 0], ['tea', 1], ['corn', 2], ['melon', 3]].forEach(([it, i]) => { const a = TAU * (f / 72 + i / 4), s = Math.sin(a); if (s > 0 !== !!front) return; const x = 34 + Math.cos(a) * 42 * k, y = 34 + P.dy + s * 10 * k + Math.round(wave(f, 2, i / 4)); grow(d, k * (.8 + .2 * s), x, y + 4, l => ITEMS[it](l, x, y + 4)); }); };
const wig = (P, k, f) => (d, X) => { const s = i => 1.6 * Math.sin(f / 4 + i), H_ = ['#c98a1b', '#ffcf5a', '#fff0ae']; const [u, v] = at(X(26), 20); grow(d, k, u, v, d => { part(d, l => blob(l, [[18, 24], [17, 18], [24, 13], [33, 14], [38, 17 + s(0) * .5], [44, 18 + s(1)], [51, 23 + s(2)], [47, 26 + s(2)], [43, 26 + s(1.4)], [45, 31 + s(2.2)], [40, 30 + s(1)], [36, 28 + s(.4)], [33, 25], [29, 21], [24, 21]].map(([x, y]) => [X(x), y])), H_, { n: 2 }); for (const [a, b] of [[24, 17], [32, 18]]) line(d, X(a), b, X(a + 12), b + 4 + s(1), H_[0]); }); };
add('wig', EGG, 'Slow motion at the beach', { len: 144, once: 1, keep: 1, pose: (f, o) => { const k = go(f, 4, 16) * (1 - go(f, 128, 140)), w = f > 20 && f < 124, g = (f - 20) / 34, s = Math.sin(TAU * g), c = Math.cos(TAU * g), m = bump(f, 20, 28, 116, 124); return { ...away(f, go(f, 0, 8) * (1 - go(f, 132, 143)), 58, 29 - 3 * c * m - 6 * Math.max(0, s) * m, {}), ba: 0, ...gallop(f - 20, 1, 34, 7, m), ha: 7 * s * m, eye: f > 60 && f < 96 ? 'happy' : m > .5 ? 'shut' : 'calm', beye: m > .5 ? 'happy' : 'open', nohat: k > .97 ? 1 : 0, wig: k > .02 ? wig(0, k, f) : null }; }, bg: (d, f) => { const k = go(f, 10, 26) * (1 - go(f, 118, 134)); if (k > .1) grow(d, k, 60, 16, l => { ell(l, 60, 12, 20, 20, '#ff8f5c'); ell(l, 60, 12, 16, 16, '#ffb878'); for (let i = 0; i < 4; i++) rect(l, 38, 18 + i * 4, 44, 1, '#ff8f5c'); }); }, fx: (d, f) => { if (f > 26 && f < 120) for (let i = 0; i < 3; i++) { const k = ((f + i * 12) % 36) / 36; drop(d, 60 + k * 14 + i * 3, 52 - 12 * arc(k), i % 2 ? '#c8ecff' : '#7cc7ff'); } if (f > 30 && f < 118) twinkle(d, f, [[2, 10, 0], [18, -6, 20]], WHITE); } });
const cowboy = (d, x, y, s = 1) => { const p = l => l.map(([i, j]) => [x + i * s, y + j * s]); part(d, l => blob(l, p([[-7, 0], [-6, -7], [-2, -8], [0, -6.6], [2, -8], [6, -7], [7, 0]])), WOOD, { tidy: false }); part(d, l => blob(l, p([[-14, -2], [-7, 0], [0, .6], [7, 0], [14, -2], [11, 2.4], [0, 3.4], [-11, 2.4]])), WOOD, { tidy: false }); if (s > .8) line(d, x - 6, y - 1, x + 6, y - 1, REDS[1]); };
add('duel', EGG, 'High noon', { len: 176, once: 1, keep: 1, pose: (f, o) => { const k = bump(f, 4, 20, 154, 170), h = bump(f, 114, 122, 140, 152); return { ...away(f, k, -4, 55, { bf: f > 14 && f < 158 ? -1 : 1, ba: f > 100 && f < 108 ? -14 : 0, beye: f > 22 && f < 104 ? 'mad' : f > 120 && f < 146 ? 'wide' : 'open' }), ...pose({ by: 5, hy: 11, hx: -3, f1x: -8, f3x: -9, f2x: 7, f4x: 8 }, h), ha: h > .1 && h < .9 && f < 124 ? -4 : 0, lx: -1, ly: f > 24 && f < 114 ? 1 : 0, eye: f > 26 && f < 100 ? 'mad' : f > 104 && f < 116 ? 'open' : h > .5 ? 'x' : 'calm', nohat: 0 }; }, fx: (d, f, P, o) => { { const k = ramp(f, 28, 88); if (k > 0 && k < 1) { const x = lerp(78, -10, k), z = Math.min(1, k * 8, (1 - k) * 8), y = 50 - 7 * Math.abs(Math.sin(f / 5)); grow(d, z, x, y, l => { part(l, m => { for (let i = 0; i < 11; i++) line(m, x, y, x + Math.cos(i * TAU / 11 + f / -5) * (5 + i % 3), y + Math.sin(i * TAU / 11 + f / -5) * (5 + i % 3), 1, 2); ell(m, x, y, 4.6, 4.6); }, ['#8a6433', '#c8a05c', '#e6c88a'], { tidy: false }); for (let i = 0; i < 4; i++) { const a = f / -5 + i * 1.6; line(l, x + Math.cos(a) * 4, y + Math.sin(a) * 4, x + Math.cos(a + 2) * 3, y + Math.sin(a + 2) * 3, '#8a6433'); } }); }  } const on = ramp(f, 8, 26) * (1 - ramp(f, 148, 164)); if (on > .3) { const y0 = -9 * (1 - ease(on)); if (!hatted(o)) { const [x, y] = spot(P, 26, 20); grow(d, on, x, y + y0, l => cowboy(l, x, y + y0)); } const [x, y] = birdAt(P, o); if (on > .6) grow(d, on, x + 2, y - 10 + y0, l => cowboy(l, x + 2, y - 10 + y0, .5)); } const b = ramp(f, 100, 104) * (1 - ramp(f, 140, 148)); if (b > 0) { const [x, y] = birdAt(P, o); part(d, l => rect(l, x + 7, y - 6, 5, 2), GREY, { tidy: false }); line(d, x + 12, y - 6, x + 12, y - 6 - 20 * b, WOOD[1]); const z = Math.round(21 * ease(ramp(f, 104, 110) * (1 - ramp(f, 134, 140)))); if (z > 1) { const t = layer(), e = Math.round(x) + 12 + OX; part(t, m => rect(m, x - 9, y - 35, 21, 9), [PAPER], { tidy: false }); word(t, x - 7, y - 33, 'BANG!', '#d62f3f'); t.forEach((c, i) => { const q = i % W; if (c && q >= e - z - 1) d[i] = q === e - z - 1 ? INK : c; }); } } if (f > 121) dust(d, f - 121, 38, 24); } });
add('sub', EGG, 'Dive, dive, dive', { len: 160, once: 1, keep: 1, noshadow: 1, pose: f => { const w = f > 8 && f < 152 ? 1 : 0, s = keys(f, [18, 0], [34, 15], [44, 15], [60, 54], [108, 54], [126, 15], [134, 15], [148, 0]); return { dy: s, noshadow: w, eye: f > 38 && f < 120 ? 'shut' : 'calm', ba: 0, beye: f > 30 && f < 60 ? 'wide' : 'open', bf: 1, lx: 0 }; }, post: (d, f, P, o) => { const lv = go(f, 6, 22) * (1 - go(f, 140, 156)), [bx, by] = birdAt(P, o), up = bump(f, 58, 68, 98, 108), under = layer(); if (up > .05) { const s = f > 72 && f < 92 ? flip(f - 72, 10) : 1, h = 30 * up, y = 58 - h; part(under, l => { rect(l, 40, y, 4, h + 4); rect(l, s > 0 ? 34 : 40, y - 4, 10, 6); }, GREY, { tidy: false }); rect(under, s > 0 ? 34 : 48, y - 3, 2, 4, '#8fd6ff'); for (let i = 0; i < d.length; i++) if (under[i]) d[i] = under[i]; } if (lv > .02) pond(d, lv, 47, f); for (const s of [70, 82, 94]) { const k = f - s; if (k > 0 && k < 14) for (let i = 0; i < 16; i++) { const a = -Math.PI * i / 15; raw(d, 42 + Math.cos(a) * (6 + k * 1.6), 26 + Math.sin(a) * (5 + k * 1.4), k > 9 ? '#8fd6ff88' : '#8fd6ff'); } } if (f > 58 && f < 112) for (let i = 0; i < 4; i++) { const k = ((f + i * 7) % 28) / 28; ell(d, 26 + i * 9, 55 - k * 7, 1, 1, '#c8ecff'); } return d; } });

// winter
const flake = (d, x, y, n) => art(d, x - 2, y - 2, n ? ['#.#.#', '.###.', '#####', '.###.', '#.#.#'] : ['..#..', '.#.#.', '#.#.#', '.#.#.', '..#..'], { '#': '#dff5ff' });
add('flake', 'In winter', 'A snowflake on his nose', { len: 80, once: 1, pose: f => ({ eye: f > 6 && f < 58 ? 'open' : f > 62 && f < 74 ? 'happy' : 'calm', lx: -1, ly: f < 38 ? -1 : 0, ha: 4 * bump(f, 8, 16, 40, 48), chew: f > 50 && f < 58 ? 1 : 0, beye: 'open', ba: -10 }), fx: (d, f, P) => { const [x, y] = spot(P, 10, 27), k = ramp(f, 0, 40); if (f < 40) flake(d, lerp(-6, x, k) + 5 * Math.sin(f / 6) * (1 - k), lerp(-12, y - 2, k), f % 12 < 6); else if (f < 56) grow(d, 1 - ramp(f, 46, 56), x, y, l => flake(l, x, y - 2, 1)); else if (f < 72) drop(d, x - 3, y + (f - 56) * 1.4); } });
const SNOW = ['#a9bfe0', '#f7fbff', '#ffffff'];
add('snowcap', 'In winter', 'Snowed in', { len: 144, once: 1, keep: 1, pose: f => { const s = f > 104 && f < 118 ? Math.sin(f * 2.2) : 0; return { ...breathe(f), lean: 2 * s, hx: 2 * s, ha: 3 * s, ear: Math.round(2 * s), eye: s ? 'shut' : f > 60 && f < 98 ? 'calm' : 'calm', ly: -1, beye: f > 80 && f < 104 ? 'shut' : 'open', up: f > 103 && f < 120 ? 5 * bump(f, 103, 107, 114, 120) : 0, flap: f > 103 && f < 120 ? beat(f) : 0, sq: f > 70 && f < 104 ? 1 : 0 }; }, fx: (d, f, P, o) => { for (let i = 0; i < 14; i++) { const k = ((f + i * 11) % 44) / 44; if (f - k * 44 < 0 || f - k * 44 > 70) continue; raw(d, -12 + (i * 41 % 96) + 3 * Math.sin(f / 9 + i), -16 + k * 72, WHITE); if (i % 2) raw(d, -11 + (i * 41 % 96) + 3 * Math.sin(f / 9 + i), -16 + k * 72, '#dff5ff'); } const g = ramp(f, 14, 96), off = f - 106; if (off < 0) { const h = 5 * g; if (h > .6) { const pile = (x, y, W0, z) => part(d, l => { const w = W0 * Math.min(1, .3 + z / 4), p = []; for (let i = 0; i <= 8; i++) p.push([x - w + i * w / 4, y - z * Math.sin(Math.PI * i / 8) ** .6]); p.push([x + w, y + 1.4], [x - w, y + 1.4]); poly(l, p); }, SNOW, { tidy: false }); const [u, v] = onBack(P, 48, 27); pile(u, v + 1, 10, h); if (!hatted(o)) { const [x, y] = spot(P, 17, 23.6); pile(x, y, 4, h * .6); } const [a, b] = birdAt(P, o); if (g > .4) pile(a - (hatted(o) ? 0 : 2), b - 9 - (hatted(o) ? 3.6 : 0), 3.4, h * .6); } } else if (off < 16) for (let i = 0; i < 16; i++) { const a = i * TAU / 16; rect(d, 40 + Math.cos(a) * (14 + off * 2.4), 24 + Math.sin(a) * (8 + off) + off * off * .12, 2, 2, i % 3 ? WHITE : '#dff5ff'); } } });
add('sled', 'In winter', 'Is his own sled', { speed: 2.8, bg: (d, f) => { for (let i = 0; i < 4; i++) { const x = ((f * 2.6 + i * 31.2) % 124.8) - 20, n = Math.min(6, (x + 14) / 2, (84 - x) / 2); if (n > 1) rect(d, x, 57, n, 1, '#bfe6ff'); } }, pose: f => ({ by: 5, hy: 8 + (wave(f, 3) > 0 ? 1 : 0), hx: -3, f1x: -9, f3x: -10, f2x: 7, f4x: 8, lean: 2 * wave(f, 2), eye: 'calm', ear: -1 - (f % 4 < 2 ? 1 : 0), flap: .95, ba: 8 * wave(f, 2), beye: 'happy', bo: f % 24 < 14 ? 1 : 0 }), fx: (d, f) => { for (let i = 0; i < 5; i++) { const k = ((f + i * 5) % 16) / 16; rect(d, 64 + k * 20, 55 - 8 * arc(k) * (.5 + hash(i)), 1, 1, WHITE); } } });
add('off', 'Switched off', 'Goes to bed', { len: 72, once: 1, hold: 1, pose: f => { const a = bump(f, 2, 12, 18, 26), k = go(f, 28, 44); return { ...pose({ ...LIE, by: 4, hy: 10, hx: -2 }, k), open: a, ha: 8 * a, eye: a > .3 || k > .4 ? 'shut' : 'calm', beye: k > .9 ? 'shut' : 'open', ba: -5 * k }; } });
/* upside down, nothing sinks into the floor: a hat is squashed flat */
A.faint.post = d => { for (let y = FLOOR + OY + 2; y < H; y++) for (let x = 0; x < W; x++) if (d[y * W + x]?.length === 7) d[y * W + x] = null; for (let i = (FLOOR + OY + 1) * W; i < (FLOOR + OY + 2) * W; i++) if (d[i]?.length === 7) d[i] = INK; return d; };
const EXTRA = { pup, frog, birdie };

// together with the others
const FLATOUT = { by: 5, sq: 1, hy: 11, hx: -5, f1x: -9, f3x: -10, f2x: 7, f4x: 8, ear: 1 };
const sweat = (d, f, x, y) => { for (let i = 0; i < 3; i++) { const k = (f + i * 5) % 15; if (k < 10) drop(d, x + [5, 0, 9][i] + k * [.7, 0, 1][i], y - [2, 4, 0][i] - 5 * arc(k / 14)); } };
add('scared', 'With the others', 'Sees what is coming', { pose: f => { const t = f % 4 < 2 ? 1 : 0; return { dx: t, hx: 3, hy: 2, ha: -4, lean: -3, by: 1, f1x: 2, f3x: 1, ear: 1 + t, eye: 'wide', lx: -1, open: .25, up: 5 + 2 * wave(f, 6), flap: beat(f), beye: 'wide', bo: f % 16 < 8 ? 1 : 0 }; }, fx: (d, f, P) => { const [x, y] = spot(P, 36, 22); sweat(d, f, x, y); } });
add('flee', 'With the others', 'Runs for his life', { len: 48, speed: 3, pose: f => { const c = Math.cos(TAU * f / 12), back = bump(f, 20, 24, 36, 40); return { ...gallop(f, 3, 12, 5), hx: -2 + 3 * back, face: 1 - 2 * back, ear: -2, eye: 'wide', open: f % 12 < 6 ? .7 : .4, up: 7 + 2 * c, flap: beat(f * 1.5), beye: 'wide', bo: f % 8 < 4 ? 1 : 0 }; }, fx: (d, f, P) => { const [x, y] = spot(P, 36, 22); sweat(d, f, x + 2, y); for (const o of [0, 4, 8]) { const k = (f + o) % 12; if (k < 8) ell(d, 64 + k * 2.4, 54 - k * .5, 2.6 - k * .25, 2.6 - k * .25, DUSTY); } } });
add('ko', 'With the others', 'Gets bowled over', { len: 72, once: 1, hold: 1, pose: f => { const t = ramp(f, 3, 19), k = go(f, 15, 20), b = arc(ramp(f, 19, 26)); return { ...pose(FLATOUT, k), rot: f < 19 ? -TAU * ease(t) : 0, dy: -20 * arc(t) - 4 * b, sq: f > 18 && f < 22 ? 2 : k, open: f > 2 && f < 18 ? .8 : 0, eye: f < 4 ? 'wide' : 'x', noshadow: 0, ...away(f, bump(f, 2, 10, 46, 58), 30, keys(f, [4, 0], [40, 0], [56, 14]), { fly: 1 }), beye: f < 60 ? 'wide' : 'shut', ba: f > 60 ? -10 : 0, bf: f > 50 ? 1 : Math.sin(f / 5) > 0 ? 1 : -1 }; }, fx: (d, f, P) => { dust(d, f - 19, 38, 26); if (f > 24) { const [x, y] = spot(P, 24, 14); stars3(d, f, x, y, 12 * ramp(f, 24, 32)); } } });
add('getup', 'With the others', 'Gets back up', { len: 48, once: 1, pose: f => { const k = 1 - go(f, 18, 34), s = f > 32 && f < 42 ? Math.sin(f * 2) : 0; return { ...pose(FLATOUT, k), sq: k > .9 ? 1 : 0, lean: 6 * bump(f, 18, 24, 28, 36) + 2 * s, ha: 5 * s, ear: Math.round(2 * s), eye: f < 8 ? 'x' : f < 20 ? 'shut' : s ? 'shut' : 'calm', beye: f < 14 ? 'shut' : 'open', up: 4 * bump(f, 14, 18, 26, 34), flap: f > 14 && f < 34 ? beat(f) : 0, ba: f < 14 ? -10 : 0 }; } });
add('leap', 'With the others', 'Jumps off the edge', { len: 28, once: 1, pose: f => { const c = bump(f, 0, 7, 8, 11), t = ramp(f, 9, 26), j = f > 9 ? arc(Math.min(.62, t * .62)) : 0; return { by: 4 * c, hy: 3 * c, hx: 2 * c, lean: 14 * bump(f, 9, 13, 16, 25), dy: f > 9 ? -18 * j + 9 * ease(ramp(f, 18, 27)) * 1 : 0, rot: -5 * DEG * go(f, 18, 27), f1x: -6 * go(f, 9, 14) + 4 * go(f, 18, 27), f3x: -7 * go(f, 9, 14) + 4 * go(f, 18, 27), f2x: 7 * bump(f, 9, 13, 17, 26) + 2 * t, f4x: 7 * bump(f, 9, 13, 17, 26) + 3 * t, f1y: t, f2y: t, f3y: t, ear: -2 * go(f, 10, 14), eye: f < 9 ? 'open' : 'calm', lx: -1, ly: f < 9 ? 1 : 0, up: 9 * go(f, 11, 20), flap: f > 9 ? 1.1 * go(f, 9, 14) : 0, beye: f > 9 ? 'wide' : 'open', bo: f > 14 ? 1 : 0, noshadow: f > 10 ? 1 : 0 }; }, fx: (d, f) => dust(d, f - 10, 44, 14) });
add('cheer', 'With the others', 'Parties with everybody', { len: 48, pose: f => { const h = Math.abs(Math.sin(TAU * f / 24)), s = wave(f, 2), n = Math.floor(f / 12) % 2; return { dy: -5 * h, lean: 7 * h, f1y: n ? -5 * h : 0, f3y: n ? 0 : -5 * h, f1x: n ? -4 * h : 0, f3x: n ? 0 : -4 * h, ha: 8 * s, hy: 1 - 2 * h, eye: 'shut', ear: Math.round(s), up: 7 * h, flap: .9 * h, bf: f < 24 ? 1 : -1, ba: 14 * s, beye: 'happy', bo: f % 12 < 6 ? 1 : 0 }; }, fx: (d, f) => { notes(d, f, 4, 22); confetti(d, f, 60, 4, 6); confetti(d, f, 20, -2, 28); } });
const rays = (d, k, x, y, c = '#ffe08a') => { if (k > .05) for (let i = 0; i < 12; i++) { const a = i * TAU / 12, r = 30 + (i % 2 ? 4 : 0), u = [Math.cos(a), Math.sin(a) * .8]; line(d, x + u[0] * r, y + u[1] * r, x + u[0] * (r + 7 * k), y + u[1] * (r + 7 * k), c); } };
add('hero', 'With the others', 'Stands with the heroes', { len: 80, once: 1, pose: f => { const k = bump(f, 6, 16, 64, 76), c = bump(f, 0, 5, 6, 10); return { by: 3 * c, lean: 13 * k, f1x: -7 * k, f1y: -9 * k, f3x: -1 * k, hy: -2 * k + 2 * c, ha: -9 * k, ear: f > 16 && f < 22 ? f % 2 : 0, eye: k > .5 ? 'mad' : 'calm', up: 6 * bump(f, 8, 14, 58, 70), flap: k > .1 ? (f % 6 < 3 ? 1.1 : .7) : 0, beye: k > .5 ? 'mad' : 'open' }; }, bg: (d, f) => rays(d, bump(f, 14, 20, 58, 66), 38, 30), fx: (d, f, P, o) => { if (wears(o).includes('iron')) { const k = bump(f, 20, 26, 50, 58), u = [hips(P, 18, 47)[0], 45]; if (k > .1) { part(d, l => ell(l, u[0], u[1], 4 * k, 4 * k), ['#4fb6e0', '#bff3ff', '#ffffff'], { ink: null }); twinkle(d, f, [[u[0] - 6, u[1] - 2, 0], [u[0] - 5, u[1] + 7, 12]], '#dffaff'); } } else twinkle(d, f, [[4, 14, 0], [66, 18, 16]]); } });

// more small moments
const slice = (d, x, y) => { part(d, l => ell(l, x, y, 3.4, 3.3), ['#3f9a54', '#dff5c8', '#f4ffe6'], { tidy: false }); for (const [i, j] of [[-1, -1], [1, -1], [0, 1]]) put(d, x + i, y + j, '#8fc97a'); };
add('spa', 'Small moments', 'Has a spa day', { len: 128, once: 1, keep: 1, pose: (f, o) => { const k = bump(f, 34, 44, 102, 114), a = f < 34 ? 1 : f > 100 ? 2 : 0; return { ...pose({ ...LIE, by: 4, hy: 9, hx: -2 }, bump(f, 2, 14, 116, 127)), ...breathe(f), ...(a === 1 ? away(f, bump(f, 4, 14, 26, 34), 22, 24, { bf: f > 18 ? 1 : 1 }) : a === 2 ? away(f, bump(f, 100, 106, 110, 120), 22, 24, {}) : {}), eye: f > 14 && f < 112 ? 'shut' : 'calm', beye: f > 44 && f < 98 ? 'shut' : 'open', ear: f > 60 && f < 66 ? f % 2 : 0, ba: f > 44 && f < 98 ? 4 * wave(f / 2, 1) : 0 }; }, over: 0, fx: (d, f, P, o) => { const on = ramp(f, 20, 25) * (1 - ramp(f, 106, 111)); if (on > .1) { const [x, y] = spot(P, 26.5, 30.5); grow(d, on, x, y + 2, l => still(() => slice(l, x, y))); } if (f > 30 && f < 104) for (let i = 0; i < 3; i++) { const k = ((f + i * 14) % 42) / 42; ell(d, 58 + i * 5 + 2 * Math.sin(k * 7 + i), 24 - k * 26, k < .1 || k > .9 ? 1 : 1.6, k < .1 || k > .9 ? 1 : 1.6, '#c8ecff'); } } });
add('hiccup', 'Small moments', 'Has the hiccups', { len: 96, once: 1, pose: f => { const h = [12, 34, 56, 70].reduce((a, s) => Math.max(a, f >= s && f < s + 8 ? arc((f - s) / 8) : 0), 0); return { ...breathe(f), dy: -3 * h, hy: -2 * h, sq: -h, open: h > .3 ? .6 : 0, ear: h > .3 ? -2 : 0, eye: h > .2 ? 'wide' : f > 78 && f < 88 ? 'open' : 'calm', lx: f > 78 && f < 88 ? flip(f, 5) : 0, up: 13 * h, flap: h > .1 ? 1 : 0, beye: h > .1 ? 'wide' : f % 22 > 14 ? 'mad' : 'open' }; }, fx: (d, f, P) => { for (const s of [12, 34, 56, 70]) { const k = f - s; if (k > 1 && k < 12) { const [x, y] = spot(P, 4, 34); for (let i = 0; i < 2; i++) part(d, l => ell(l, x - 3 - k * .6 - i * 5, y - k * .8 - i * 3, 2 - i * .6, 2 - i * .6), ['#c9cbe6', '#ffffff'], { tidy: false }); } } } });
const canopy = (d, x, y) => { line(d, x, y, x, y - 13, GREEN[0], 2); part(d, l => blob(l, [[x - 17, y - 10], [x - 11, y - 17], [x, y - 20], [x + 11, y - 17], [x + 17, y - 10], [x + 9, y - 12], [x, y - 10.6], [x - 9, y - 12]]), GREEN, { n: 2 }); for (const i of [-1, 1]) line(d, x + i, y - 18, x + i * 11, y - 13, GREEN[0]); };
add('leaf', 'Small moments', 'Finds an umbrella', { len: 128, once: 1, keep: 1, pose: (f, o) => ({ ...breathe(f), ...away(f, bump(f, 14, 26, 108, 120), 24, hatted(o) ? 2 : 8, { bf: 1, fly: 1 }), eye: f > 6 && f < 22 ? 'open' : f > 60 && f < 64 ? 'shut' : 'calm', ly: f > 6 && f < 22 ? -1 : 0, beye: f > 30 && f < 100 ? 'happy' : 'open', chew: f > 70 && f < 94 ? chewing(f) : 0 }), fx: (d, f, P, o) => { const on = bump(f, 0, 10, 112, 124), [x, y] = birdAt(P, o), k = ramp(f, 20, 28) * (1 - ramp(f, 104, 112)); for (let i = 0; i < 22; i++) { const t = ((f * 1.6 + i * 13.7) % 40) / 40, u = -8 + (i * 37 % 88), v = -14 + t * 70; if (hash(i) > on) continue; if (k > .5 && Math.abs(u - x + 4) < 18 && v > y - 24) continue; if (k <= .5 && v > 20 && u > 8 && u < 60 && v < 54) continue; line(d, u, v, u, v + 2, '#7cc7ff'); } if (k > .1) { const h = hatted(o) ? 6 : 0; grow(d, k, x - 4, y - 4 + h, l => canopy(l, x - 4, y - 4 + h)); }; } });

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
