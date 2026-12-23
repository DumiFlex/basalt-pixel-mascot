/* A pixel version of the Basalt mascot. No images, no libraries: every frame is
   drawn here, one whole pixel at a time, so nothing blurs or tears.

   const rocky = new Mascot(document.querySelector('canvas'));
   rocky.play('think');            // see ANIMS for every name

   The figure is drawn on a 50 x 50 grid. The canvas is larger, so there is room
   around it for sparks and props; (0,0) of the grid sits at (OX, OY). */
const W = 84, H = 70, OX = 17, OY = 20, FLOOR = 47, FPS = 12, LOOP = 48, PULL = 18;
const INK = '#17131c', WHITE = '#ffffff';
const ROCK = ['#2c2b35', '#41414c', '#5a5b67', '#777986', '#9da0ab'];
const HOT = ['#5a180c', '#8a2810', '#b84216', '#dc6a26', '#ffa04a'];
const L0 = '#c23a10', L1 = '#ff6b1c', L2 = '#ffc04d', COLD = '#38343f';
const HAT = ['#7a2412', '#a93a17', '#d4531f', '#f07a35'], BAND = '#54180f', RUNE = '#ffa53d';
const RED = ['#7d1220', '#a81b2c', '#d62f3f', '#f0616a'];
const WOOD = ['#4d2c1c', '#7d4b2b', '#ab7343'], GEM = ['#ee7f27', '#ffb545', '#ffe08a', '#fffbe6'];
const PAPER = '#f6ead2', EMBER = [L1, L2, '#ffe9b0', L0];

/* ---- pixels ---- */
let ox = OX, oy = OY;                                  // where the grid sits right now
const layer = () => new Array(W * H).fill(null);
const put = (l, x, y, c) => { x = Math.round(x) + ox; y = Math.round(y) + oy; if (x >= 0 && y >= 0 && x < W && y < H) l[y * W + x] = c; };
const line = (l, pts, c) => {
  for (let i = 1; i < pts.length; i++) {
    let [x, y] = pts[i - 1].map(Math.round); const [u, v] = pts[i].map(Math.round), dx = Math.abs(u - x), dy = -Math.abs(v - y), sx = x < u ? 1 : -1, sy = y < v ? 1 : -1;
    for (let e = dx + dy; ;) { put(l, x, y, c); if (x === u && y === v) break; const t = 2 * e; if (t >= dy) { e += dy; x += sx; } if (t <= dx) { e += dx; y += sy; } }
  }
};
const poly = (l, pts, c) => {
  pts = pts.map(p => p.map(Math.round)); const ys = pts.map(p => p[1]);
  for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
    const cut = []; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [a, b] = pts[i], [d, e] = pts[j]; if ((b > y) !== (e > y)) cut.push(a + (y - b) * (d - a) / (e - b)); }
    cut.sort((p, q) => p - q); for (let i = 0; i + 1 < cut.length; i += 2) for (let x = Math.ceil(cut[i]); x <= cut[i + 1]; x++) put(l, x, y, c);
  }
  line(l, [...pts, pts[0]], c);
};
const rect = (l, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(l, Math.round(x) + i, Math.round(y) + j, c); };
const ell = (l, cx, cy, rx, ry, c) => { for (let y = Math.ceil(cy - ry); y <= cy + ry; y++) for (let x = Math.ceil(cx - rx); x <= cx + rx; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) put(l, x, y, c); };
const art = (l, x, y, rows, pal) => rows.forEach((r, j) => [...r].forEach((k, i) => { if (pal[k]) put(l, Math.round(x) + i, Math.round(y) + j, pal[k]); }));
/* fn draws on its own layer; the result lands with a one pixel ink line round it */
const part = (dst, fn, clip) => {
  const t = layer(); fn(t); if (clip) { const m = layer(); poly(m, clip, 1); for (let i = 0; i < t.length; i++) if (!m[i]) t[i] = null; }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x; if (t[i]) { dst[i] = t[i]; continue; }
    if ((x && t[i - 1]) || (x < W - 1 && t[i + 1]) || (y && t[i - W]) || (y < H - 1 && t[i + W])) dst[i] = INK;
  }
};
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { t = Math.max(0, Math.min(1, t)); if (!t) return a; const p = hex(a), q = hex(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

/* ---- time ---- */
const TAU = Math.PI * 2, wave = (f, n = 1, o = 0) => Math.sin(TAU * (f * n / LOOP + o));
const ramp = (f, a, b) => Math.max(0, Math.min(1, (f - a) / (b - a))), ease = t => t * t * (3 - 2 * t), arc = t => 4 * t * (1 - t);
const bump = (f, a, b, c, d) => ease(ramp(f, a, b)) * (1 - ease(ramp(f, c, d)));   // up between a and b, down between c and d
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const lerp = (a, b, t) => a + (b - a) * t;

/* ---- the pose: every number here glides from one animation to the next ---- */
const REST = {
  dx: 0, dy: 0,            // the whole figure
  by: 0, br: 0,            // body lower, body squashed by a pixel or so
  tx: 0, lx: 0, ly: 0,     // face turned, eyes looking
  hx: 0, hy: 0, tilt: 0, tipx: 0, tipy: 0,   // hat, its lean and its floppy tip
  ax: 43, ay: 39, bx: 8, bz: 38,             // free hand; staff hand when it lets go
  s0x: 6, s0y: 17, s1x: 8, s1y: 45,          // staff, top and bottom
  l1x: 0, l1y: 0, l2x: 0, l2y: 0, toe: 0,    // feet
  glow: 1, gem: 1, heat: 0, cold: 0,         // cracks, crystal, red hot, stone cold
};
const staff = (x = 0, y = 0, lean = 0) => ({ s0x: 6 + x + lean, s0y: 17 + y, s1x: 8 + x, s1y: 45 + y });
const gemAt = P => { const flat = Math.abs(P.s0x - P.s1x) > Math.abs(P.s0y - P.s1y); return [P.s0x + P.dx + (flat ? Math.sign(P.s0x - P.s1x) * 5 : 0), P.s0y + P.dy - (flat ? 0 : 5)]; };

/* ---- the face ---- */
const OPEN = ['.kkkk.', 'k....k', 'k....k', 'k....k', 'k....k', 'k....k', '.wwww.'], IRIS = ['wwbb', 'wwkb', 'bkko', 'bkko', 'woow'];
const EYES = {
  shut: ['......', '......', '......', 'k....k', '.kkkk.'], happy: ['......', '......', '.kkkk.', 'k....k'],
  wide: ['.kkkk.', 'kwwwwk', 'kwbbwk', 'kwkkwk', 'kwbbwk', 'kwwwwk', '.wwww.'], dizzy: ['.kkkk.', 'kwwwwk', 'kwkkwk', 'kwkwwk', 'kwkkkk', 'kwwwwk', '.wwww.'],
};
const MOUTH = {
  smile: [0, 0, ['k..k', '.kk.']], flat: [0, 1, ['kkkk']], dot: [1, 1, ['kk']], o: [1, 0, ['kk', 'kk']], sad: [0, 0, ['.kk.', 'k..k']],
  open: [0, 0, ['kkkk', 'krrk', '.kk.']], grin: [-1, 0, ['kkkkkk', 'kwwwwk', '.krrk.', '..kk..']], yawn: [0, -1, ['.kk.', 'krrk', 'krrk', 'krrk', '.kk.']], wavy: [-1, 0, ['.k..k.', 'k.kk.k']], side: [1, 0, ['..k', 'kk.']],
};
function eye(d, x, y, mode, lx, ly, right, rock) {
  const pal = { k: INK, w: WHITE, b: '#b9541a', o: '#ec8a35' };
  if (EYES[mode]) return art(d, x, y, EYES[mode], pal);
  art(d, x, y, OPEN, pal);
  lx = Math.max(-1, Math.min(1, Math.round(lx))); ly = Math.max(-1, Math.min(1, Math.round(ly)));
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) put(d, x + 1 + i, y + 1 + j, pal[IRIS[j - ly]?.[i - lx] || 'w']);
  if (mode === 'half') { rect(d, x, y, 6, 3, rock); rect(d, x, y + 3, 6, 1, INK); }
  if (mode === 'cross') for (let i = 0; i < 6; i++) { const k = Math.round((right ? 5 - i : i) * .6); for (let j = 0; j < k; j++) put(d, x + i, y + j, rock); put(d, x + i, y + k, INK); put(d, x + i, y + k + 1, INK); }
}

/* ---- the whole figure ---- */
function figure(d, P, o) {
  ox = OX + Math.round(P.dx); oy = OY + Math.round(P.dy);
  const tone = i => mix(mix(ROCK[i], HOT[i], P.heat), '#6a6a70', P.cold * .5), R = [0, 1, 2, 3, 4].map(tone);
  const lava = P.glow <= 0 ? COLD : P.glow < 1 ? mix(COLD, L1, P.glow) : mix(L1, L2, P.glow - 1), core = P.glow < 1 ? mix(COLD, L2, P.glow) : mix(L2, WHITE, P.glow - 1);
  const r = Math.round, by = r(P.by), br = r(P.br), tx = r(P.tx), T = by + br;            // T: how far the top of the body has dropped
  const crack = (...ls) => { for (const l of ls) line(d, l, lava); for (const l of ls) put(d, ...l[l.length >> 1], core); };
  const S = [[P.s0x, P.s0y], [P.s1x, P.s1y]], flat = Math.abs(P.s0x - P.s1x) > Math.abs(P.s0y - P.s1y), side = Math.sign(P.s0x - P.s1x) || 1;

  // staff
  part(d, t => {
    const [[a, b], [c, e]] = S.map(p => p.map(r));
    poly(t, flat ? [[a, b - 1], [a, b + 1], [c, e + 1], [c, e - 1]] : [[a - 1, b], [a + 1, b], [c + 1, e], [c - 1, e]], WOOD[1]);
    line(t, flat ? [[a, b - 1], [c, e - 1]] : [[a - 1, b], [c - 1, e]], WOOD[2]);
  });
  part(d, t => {
    const g = GEM.map((c, i) => P.gem < 1 ? mix('#5b5560', c, P.gem) : mix(c, WHITE, (P.gem - 1) * .7)), pal = { 0: g[0], 1: g[1], 2: g[2], 3: g[3], w: WOOD[1] };
    const up = ['..32...', '.3221..', '.32211.', '.32110.', '.22110.', 'w.110.w', 'ww.0.ww', '.wwwww.'];
    if (!flat) art(t, r(P.s0x) - 4, r(P.s0y) - 9, up, pal);
    else up.forEach((row, j) => [...row].forEach((k, i) => { if (pal[k]) put(t, r(P.s0x) + side * (8 - j), r(P.s0y) - 3 + i, pal[k]); }));
  });

  // legs
  const legs = () => { for (const [x, lx, ly] of [[17, P.l1x, P.l1y], [29, P.l2x, P.l2y]]) {
    if (o.sit) { part(d, t => { ell(t, x + 2.5 + lx, 43 + ly, 3.6, 3.6, R[1]); ell(t, x + 2 + lx, 42.5 + ly, 2, 2, R[2]); }); put(d, x + 2 + lx, 42 + ly, lava); continue; }
    const a = r(lx), b = r(ly), q = r(P.toe);
    part(d, t => { poly(t, [[x + r(a / 2), 41 + by], [x + 5 + r(a / 2), 41 + by], [x + 6 + a + Math.max(0, q), 46 + b], [x - 1 + a + Math.min(0, q), 46 + b]], R[1]); line(t, [[x + r(a / 2), 42 + by], [x - 1 + a + Math.min(0, q), 45 + b]], R[3]); });
  } };
  if (!o.sit) legs();

  // body
  const g = by, body = [[15, 24 + T], [37, 24 + T], [41, 30 + T], [41, 36 + g], [36, 42 + g], [28, 44 + g], [19, 43 + g], [12, 38 + g], [11, 30 + T]];
  part(d, t => {
    poly(t, body, R[2]); poly(t, [[12, 28 + T], [16, 27 + T], [15, 36 + g], [18, 43 + g], [12, 38 + g], [11, 31 + T]], R[3]);
    poly(t, [[36, 42 + g], [41, 36 + g], [41, 29 + T], [37, 31 + T], [37, 37 + g], [30, 40 + g], [24, 43 + g], [28, 44 + g]], R[1]); poly(t, [[19, 43 + g], [24, 40 + g], [30, 41 + g], [28, 44 + g]], R[0]);
  }, body);
  const c = r(P.tx / 3);
  crack([[41, 31 + T], [38 + c, 32 + T], [37 + c, 36 + g], [34 + c, 37 + g], [33 + c, 41 + g]], [[37 + c, 36 + g], [40, 38 + g]], [[11, 34 + g], [14 + c, 35 + g], [15 + c, 38 + g], [18 + c, 39 + g]], [[15 + c, 38 + g], [14, 40 + g]], [[26, 43 + g], [26, 41 + g], [24, 40 + g]]);
  if (o.sit) legs();

  // face
  const fy = by + r(P.br / 2), lx = P.lx, ly = P.ly;
  eye(d, 18 + tx, 28 + fy, o.eye, lx, ly, false, R[2]); eye(d, 29 + tx, 28 + fy, o.eye2 || o.eye, lx, ly, true, R[2]);
  const [mx, my, m] = MOUTH[o.mouth]; art(d, 25 + tx + mx, 35 + fy + my, m, { k: INK, w: WHITE, r: L0 });
  for (const x of [16, 34]) { const b = o.blush ? 3 : 2; rect(d, x + tx + (x < 20 ? 1 : 3 - b), 36 + fy, b, o.blush || 1, o.blush ? '#ff8f5a' : lava); }

  // arms: shoulder, then a fist
  const arm = (x, y, u, v, light) => part(d, t => {
    u = r(u); v = r(v); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]]) line(t, [[x + i - (x < 26), y + j - 1], [u + i - 1, v + j - 1]], R[2]);
    rect(t, u - 2, v - 1, 5, 3, R[2]); rect(t, u - 1, v - 2, 3, 5, R[2]); line(t, [[u - 1, v - 2], [u + 1, v - 2]], light); put(t, r((x * 2 + u) / 3), r((y * 2 + v) / 3), lava);
  });
  if (o.hold) { const u = lerp(P.s0x, P.s1x, .56) + 1, v = lerp(P.s0y, P.s1y, .56); arm(13, 33 + by, u, v, R[4]); line(d, [[r(u) - 1, r(v)], [r(u) + 1, r(v)]], R[0]); } else arm(13, 33 + by, P.bx, P.bz, R[4]);
  arm(40, 34 + by, P.ax, P.ay, R[3]);
  o.behindHat?.(d);

  // hat
  const Hh = o.santa ? RED : HAT, hatY = T + P.hy, q = ([x, y], tip = 0) => [x + P.hx + P.tilt * (22 - y) / 9 + P.tipx * tip, y + hatY + P.tilt * (x - 26) / 14 + P.tipy * tip], Q = (pts, w = []) => pts.map((p, i) => q(p, w[i]));
  const brim = Q([[6, 25], [14, 21], [38, 21], [46, 25], [45, 28], [36, 26], [16, 26], [8, 28]]);
  part(d, t => { poly(t, brim, o.santa ? '#f4efe9' : Hh[2]); poly(t, Q([[8, 27], [16, 25], [36, 25], [45, 27], [45, 28], [36, 27], [16, 27], [8, 28]]), o.santa ? '#c9c2cf' : Hh[0]); line(t, Q([[8, 24], [14, 22]]), o.santa ? WHITE : Hh[3]); });
  const cone = Q([[12, 21], [17, 13], [22, 6], [28, 3], [33, 3], [37, 5], [41, 8], [42, 13], [39, 14], [37, 10], [34, 10], [36, 15], [40, 21]], [0, 0, .1, .3, .45, .7, 1, 1, 1, .8, .5, 0, 0]);
  part(d, t => {
    poly(t, cone, Hh[2]); poly(t, Q([[29, 3], [37, 5], [41, 8], [42, 13], [39, 14], [37, 9], [32, 9], [33, 15], [36, 21], [39, 21], [36, 10]], [.3, .7, 1, 1, 1, .8, .4, 0, 0, 0, .5]), Hh[1]);
    line(t, Q([[15, 18], [18, 12], [23, 6], [28, 4]], [0, 0, .1, .3]), Hh[3]); poly(t, Q([[13, 18], [39, 18], [40, 21], [12, 21]]), o.santa ? Hh[0] : BAND);
  }, cone);
  const rune = P.glow < 1 ? mix(BAND, RUNE, Math.max(.25, P.glow)) : mix(RUNE, '#fff0c0', P.glow - 1);
  if (o.santa) { const [x, y] = q([41, 14], 1); part(d, t => ell(t, r(x), r(y), 2.4, 2.4, '#fffaf2')); for (let i = 0; i < 6; i++) { const [u, v] = q([15 + i * 4.5, 19.5 + (i % 2)]); put(d, u, v, ['#ffd54a', '#6ee7a8', '#7cc7ff'][(i + (o.f >> 3)) % 3]); } }
  else [[16, 19], [17, 20], [20, 20], [21, 19], [24, 19], [25, 20], [28, 20], [29, 19], [32, 19], [33, 20]].forEach(p => put(d, ...q(p), rune));
  ox = OX; oy = OY;
}

/* ---- sparks and things ---- */
const star = (d, x, y, n, c = GEM[2]) => { for (let i = -n; i <= n; i++) { put(d, x + i, y, c); put(d, x, y + i, c); } put(d, x, y, WHITE); };
const heart = (d, x, y, c) => art(d, x - 2, y - 2, ['#.#.', '###.', '###.', '.#..'].map(s => s), { '#': c });
const bigHeart = (d, x, y, c) => art(d, x - 3, y - 3, ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], { '#': c });
const embers = (d, f, x, y, n = 5, up = 18, w = 5, every = 24) => { for (let i = 0; i < n; i++) { const k = ((f + i * every / n) % every) / every; put(d, x + (hash(i) - .5) * w * 2 + Math.sin(k * 5 + i * 2) * 2, y - k * up, k > .75 ? L0 : EMBER[i % 3]); } };
const smoke = (d, f, x, y, n = 3) => { for (let i = 0; i < n; i++) { const k = ((f + i * 24 / n) % 24) / 24, z = 1 + k * 2; ell(d, x + Math.sin(k * 4 + i) * 2, y - k * 15, z, z, k > .6 ? '#3a3742' : '#5d5967'); } };
const flare = (d, P, f, n = 1) => { const [x, y] = gemAt(P); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .5, k = 6 + (f + i * 2) % 6 * n; put(d, x + Math.cos(a) * k, y + Math.sin(a) * k, i % 2 ? L2 : GEM[2]); } };
const zz = (d, f, x, y) => { for (const o of [0, 24]) { const k = (f + o) % 48; if (k < 42) art(d, x + k / 7 + Math.sin(k / 6) * 1.5, y - k / 4, k > 20 ? ['####', '..#.', '.#..', '####'] : ['###', '.#.', '###'], { '#': k > 32 ? '#7a5a4a' : '#ffd9a0' }); } };
const dust = (d, k, x, y = FLOOR) => { if (k >= 0 && k < 6) for (const s of [-1, 1]) { put(d, x + s * (8 + k * 2), y - k / 2, '#8a8494'); put(d, x + s * (6 + k * 2), y - 1 - k / 3, '#6b6675'); } };
const bubble = (d, x, y, w, h, draw) => { part(d, t => { rect(t, x + 1, y, w - 2, h, PAPER); rect(t, x, y + 1, w, h - 2, PAPER); rect(t, x + 2, y + h, 3, 1, PAPER); put(t, x + 2, y + h + 1, PAPER); }); draw?.(x, y); };
const bubbleR = (d, x, y, w, h, draw) => { part(d, t => { rect(t, x + 1, y, w - 2, h, PAPER); rect(t, x, y + 1, w, h - 2, PAPER); rect(t, x + w - 5, y + h, 3, 1, PAPER); put(t, x + w - 3, y + h + 1, PAPER); }); draw?.(x, y); };
const confetti = (d, f, x, y, k0, c) => { const k = f - k0; if (k < 0 || k > 16) return; for (let i = 0; i < 12; i++) { const a = i * TAU / 12, z = Math.sqrt(k) * 3.4; put(d, x + Math.cos(a) * z, y + Math.sin(a) * z * .85 + k * k * .025, k > 12 ? L0 : i % 2 ? c : GEM[2]); if (k < 12) put(d, x + Math.cos(a) * z * .6, y + Math.sin(a) * z * .5, k < 6 ? GEM[3] : c); } if (k < 2) star(d, x, y, 2); };
const hexRock = (d, x, y, w = 3, top = ROCK[3], h = 5, hot = 0) => part(d, t => { rect(t, x - w, y - h, w * 2 + 1, h + 1, ROCK[1]); rect(t, x - w, y - h, w, h + 1, ROCK[2]); rect(t, x - w + 1, y - h - 1, w * 2 - 1, 2, top); if (hot) for (let j = 1; j < h; j += 2) put(t, x + (j % 4 > 1 ? 1 : 0), y - j, L1); });

/* What can come out of the hat, or back from a walk. (x, y) is the middle of its bottom edge. */
const ITEMS = {
  book: (d, x, y) => part(d, t => { rect(t, x - 4, y - 9, 8, 10, '#8a3b22'); rect(t, x + 3, y - 8, 1, 8, PAPER); rect(t, x - 4, y - 9, 1, 10, '#c8683a'); put(t, x - 1, y - 6, L2); put(t, x, y - 5, L2); put(t, x + 1, y - 4, L2); put(t, x - 1, y - 4, L2); put(t, x + 1, y - 6, L2); }),
  glass: (d, x, y) => part(d, t => { line(t, [[x, y - 4], [x, y]], WOOD[1]); line(t, [[x + 1, y - 4], [x + 1, y]], WOOD[1]); ell(t, x + .5, y - 9, 4.5, 4.5, GEM[1]); ell(t, x + .5, y - 9, 3, 3, '#a8dcea'); put(t, x - 1, y - 11, WHITE); put(t, x - 1, y - 10, WHITE); }),
  scroll: (d, x, y) => part(d, t => { rect(t, x - 2, y - 9, 5, 10, PAPER); rect(t, x - 3, y - 9, 7, 2, '#c9ad7f'); rect(t, x - 3, y - 1, 7, 2, '#c9ad7f'); put(t, x, y - 5, L0); put(t, x + 1, y - 5, L0); }),
  mug: (d, x, y, f = 0) => { part(d, t => { rect(t, x - 3, y - 6, 6, 7, '#7b8fa6'); rect(t, x - 3, y - 6, 1, 7, '#a9bccf'); rect(t, x + 3, y - 4, 2, 1, '#7b8fa6'); rect(t, x + 4, y - 4, 1, 3, '#7b8fa6'); rect(t, x + 3, y - 2, 2, 1, '#7b8fa6'); rect(t, x - 2, y - 6, 4, 1, L1); }); put(d, x - 1 + (f % 12 < 6), y - 9, L2); put(d, x + 1 - (f % 12 < 6), y - 11, L1); },
  marsh: (d, x, y, f = 0, brown = 0) => part(d, t => { line(t, [[x, y - 5], [x, y]], WOOD[2]); rect(t, x - 1, y - 10, 4, 5, mix('#fff6ea', '#a8642c', brown)); put(t, x - 1, y - 10, WHITE); }),
  stick: (d, x, y) => part(d, t => line(t, [[x, y - 9], [x, y]], WOOD[2])),
  star: (d, x, y) => part(d, t => art(t, x - 4, y - 8, ['....#....', '....#....', '...###...', '#########', '.#######.', '..#####..', '..##.##..', '.##...##.'], { '#': L2 })),
  gift: (d, x, y) => part(d, t => { rect(t, x - 4, y - 7, 9, 8, '#d4531f'); rect(t, x, y - 7, 1, 8, GEM[2]); rect(t, x - 4, y - 5, 9, 1, GEM[2]); for (const i of [-2, -1, 1, 2]) put(t, x + i, y - 8 - (Math.abs(i) > 1), GEM[2]); }),
  shroom: (d, x, y) => part(d, t => { rect(t, x - 1, y - 3, 3, 4, PAPER); ell(t, x, y - 5, 5, 3.4, '#5fd0c0'); put(t, x - 2, y - 6, WHITE); put(t, x + 2, y - 5, WHITE); put(t, x, y - 7, WHITE); }),
  pebble: (d, x, y, f = 0, awake = 0) => { part(d, t => { poly(t, [[x - 3, y - 6], [x + 3, y - 6], [x + 5, y - 3], [x + 4, y], [x - 4, y], [x - 5, y - 3]], ROCK[2]); line(t, [[x - 3, y - 6], [x - 5, y - 3]], ROCK[4]); line(t, [[x + 4, y], [x + 5, y - 3]], ROCK[1]); }); put(d, x + 3, y - 1, L1); put(d, x + 2, y, L1); for (const i of [-2, 1]) if (awake) { rect(d, x + i, y - 4, 2, 2, INK); put(d, x + i, y - 4, WHITE); } else rect(d, x + i, y - 3, 2, 1, INK); },
};
const FINDS = ['star', 'mug', 'gift', 'shroom', 'pebble'];

/* Fetching something out of the hat: he lifts it, reaches under, and it comes out. */
const pull = (a, k, P) => {                             // k 0 → 1 over the whole move
  const lift = bump(k, .08, .35, .62, .82), up = bump(k, .02, .22, .6, .9), out = ease(ramp(k, .3, .95)), [tx, ty] = a.at;
  Object.assign(P, { hy: P.hy - 8 * lift, tilt: P.tilt - 1.2 * lift, ax: lerp(P.ax, 42, up), ay: lerp(P.ay, 23, up) });
  return { x: lerp(33, tx, out), y: lerp(29, ty, out) - 2 * arc(out), under: k < .62, k };
};
const walkFeet = (f, v, n, lift) => { // the foot on the ground slides back exactly as fast as he moves on
  const foot = k => { k = ((k % n) + n) % n; const h = n / 2; return k < h ? [v * (h / 2 - k), 0] : [v * (-h / 2 + (k - h) * 1), -lift * arc((k - h + .5) / h)]; };
  const [a, b] = foot(f), [c, e] = foot(f + n / 2); return [a, b, c, e];
};
const gait = (f, dir, v, n, lift) => {
  const [a, b, c, e] = walkFeet(f, v, n, lift), up = (f % (n / 2)) / (n / 2);
  return { l1x: a * dir, l1y: b, l2x: c * dir, l2y: e, toe: 2 * dir, tx: 4 * dir, lx: 1.4 * dir, br: up < .4 ? 1 : 0, dy: up > .4 && up < .8 ? -1 : 0, tilt: -dir * .8, tipx: -2 * dir, tipy: up < .5 ? 0 : 1, ax: 42 - (a * dir) * .6, ay: 38, ...staff(3 * dir * (f % n < n / 2 ? 1 - (f % n) / (n / 4) : -1 + ((f % n) - n / 2) / (n / 4)), f % n < n / 2 ? 0 : -2, 2 * dir) };
};

/* ---- the animations ----
   pose(f)   numbers from REST to change, plus eye / mouth / hold / sit
   bg, fx    what is drawn behind and in front of him
   item, at  something he takes out of his hat first, and puts back after
   once      plays a single time, then he goes back to waiting */
const A = {};
const add = (id, group, name, def) => { A[id] = { group, name, len: LOOP, ...def }; };

// waiting
add('idle', 'Waiting', 'Breathes', { pose: f => ({ track: 1, br: wave(f, 2) > .2 ? 1 : 0, tipy: wave(f, 2, -.1) > .2 ? 1 : 0, glow: 1 + .35 * wave(f, 1), gem: 1 + .2 * wave(f, 1, .3) }) });
add('sway', 'Waiting', 'Hums a tune', { pose: f => ({ track: 1, tilt: wave(f), tipx: 2.4 * wave(f, 1, -.1), hx: wave(f), br: wave(f, 2) > 0 ? 1 : 0, l2y: f % 12 < 4 ? -1 : 0, mouth: 'dot', eye: f < 30 ? 'happy' : 'open' }), fx: (d, f) => { const k = f % 24; if (k < 20) art(d, 45 + k / 5 + wave(k, 4), 22 - k / 1.8, ['.##', '.#.', '.#.', '##.', '##.'], { '#': k > 14 ? L0 : f < 24 ? L2 : L1 }); } });
add('stars', 'Waiting', 'Watches the stars', { pose: f => ({ lx: f < 24 ? 1.4 : -1.4, ly: -1, tilt: f < 24 ? 1 : -1, tipx: f < 24 ? 1 : -1, br: wave(f, 2) > .2 ? 1 : 0, mouth: f % 24 > 8 ? 'smile' : 'o' }), fx: (d, f) => { for (const [x, y, t] of [[48, 2, 0], [55, 10, 14], [-6, -4, 26], [14, -12, 36], [-11, 8, 8]]) { const k = (f + t) % 48; if (k < 22) star(d, x, y, k > 5 && k < 15 ? 2 : k > 2 && k < 19 ? 1 : 0); } } });

// small moments
add('hatslip', 'Small moments', 'Hat slips down', { once: 1, pose: f => ({ hy: f < 34 ? 7 * ease(ramp(f, 4, 9)) - 1.5 * arc(ramp(f, 9, 13)) : 7 - 8 * ease(ramp(f, 34, 38)) + ease(ramp(f, 40, 43)), tilt: f > 14 && f < 28 ? wave(f, 6) : 0, tipy: f > 8 && f < 13 ? 2 : 0, ax: lerp(43, 42, bump(f, 26, 31, 40, 46)), ay: 39 - 12 * bump(f, 26, 31, 40, 46) - 3 * bump(f, 34, 38, 40, 46), mouth: f > 8 && f < 36 ? 'o' : 'smile', eye: f < 7 ? 'wide' : f > 37 && f < 45 ? 'happy' : 'open' }) });
add('relight', 'Small moments', 'Relights the crystal', { once: 1, pose: f => { const hit = [22, 31].map(s => f >= s && f < s + 7 ? f - s : -1).find(k => k >= 0) ?? -1, on = f > 34; return { ...staff(0, hit < 0 ? 0 : hit < 4 ? -2 * hit : hit < 5 ? 1 : 0), br: hit > 3 ? 1 : 0, gem: f < 3 ? 1 : f < 10 ? (f % 3 ? .15 : .8) : on ? 1.9 - .9 * ramp(f, 38, 47) : .1, tx: f > 6 && f < 42 ? -2 : 0, lx: f > 6 && f < 42 ? -1 : 0, ly: f > 6 && f < 42 ? -1 : 0, eye: f > 9 && f < 16 ? 'wide' : f > 21 && f < 35 ? 'cross' : f > 37 ? 'happy' : 'open', mouth: f > 9 && f < 20 ? 'o' : f > 19 && f < 35 ? 'flat' : 'smile' }; }, fx: (d, f, P) => { const [x, y] = gemAt(P); if (f > 9 && f < 22) smoke(d, f, x, y - 3, 1); dust(d, f - 26, 8); dust(d, f - 35, 8); if (f > 34 && f < 44) flare(d, P, f - 34, 1); } });
add('chip', 'Small moments', 'Loses a chip', { once: 1, pose: f => ({ lx: f > 8 && f < 40 ? 1.6 : 0, ly: f > 8 && f < 30 ? 1 : 0, tx: 2 * bump(f, 8, 12, 38, 44), ax: 43 + 2 * bump(f, 16, 20, 24, 30) - 3 * bump(f, 26, 31, 36, 42), ay: 39 + 5 * bump(f, 16, 20, 22, 28) - 4 * bump(f, 26, 31, 36, 42), by: 2 * bump(f, 15, 19, 22, 27), mouth: f > 6 && f < 30 ? 'o' : f > 31 && f < 44 ? 'grin' : 'smile', eye: f > 5 && f < 16 ? 'wide' : f > 33 && f < 44 ? 'happy' : 'open' }), fx: (d, f) => { if (f < 4 || f > 32) return; let x = 43, y; if (f < 10) y = 32 + (f - 4) ** 2 * .42; else if (f < 13) { y = 46 - 3 * arc((f - 10) / 3); } else y = 46; x += Math.min(4, (f - 4) * .7); if (f > 20) { const k = ease(ramp(f, 20, 32)); x = lerp(47, 41, k); y = lerp(46, 34, k); } part(d, t => { rect(t, x - 1, y - 1, 3, 2, ROCK[3]); put(t, x, y, L1); }); if (f > 30) star(d, 41, 34, 2); } });
add('yawn', 'Small moments', 'Yawns', { once: 1, pose: f => { const k = bump(f, 6, 14, 30, 40); return { br: -2 * k, tipy: -2 * k, ax: 43 + 4 * k, ay: 39 - 15 * k, eye: f > 7 && f < 38 ? 'shut' : 'half', mouth: f > 9 && f < 34 ? 'yawn' : 'flat', glow: 1 - .4 * k }; }, fx: (d, f) => { if (f > 16 && f < 34) put(d, 38, 33 + (f - 16) / 4, '#a8dcea'); } });
add('firefly', 'Small moments', 'Follows a spark', { once: 1, pose: f => { const a = TAU * f / 40; return { tx: 3 * Math.cos(a) * bump(f, 2, 6, 38, 44), lx: 1.8 * Math.cos(a), ly: Math.sin(a), tilt: Math.cos(a), mouth: f > 38 ? 'smile' : 'o', eye: f > 40 ? 'happy' : 'open', gem: 1 + (f > 38 ? .6 : 0) }; }, fx: (d, f, P) => { const a = TAU * f / 40, [gx, gy] = gemAt(P), k = ease(ramp(f, 32, 40)), j = 1 - ease(ramp(f, 0, 6)), m = Math.max(k, j); if (f < 41) { const x = lerp(26 + 27 * Math.cos(a), gx, m), y = lerp(18 + 17 * Math.sin(a), gy, m); star(d, x, y, 1, L2); put(d, x - 2 * Math.sin(a) * -1, y - 2 * Math.cos(a), L1); } } });

// getting a model ready
add('load', 'Loading a model', 'Raises basalt columns', { pose: f => { const t = f % 12, hit = f < 36 ? (t < 7 ? -5 * ease(t / 6) : t < 9 ? 1 : 0) : 0; return { ...staff(0, hit, 0), br: t > 6 && t < 9 && f < 36 ? 1 : 0, dy: 0, tx: 2, lx: 1.6, ly: f > 36 ? 0 : 1, mouth: f > 36 ? 'smile' : 'flat', gem: 1 + (f < 36 && t > 6 ? .8 : 0), ay: 37, ax: 44 }; }, bg: (d, f) => { [[62, 11], [56, 17], [50, 9]].forEach(([x, h], i) => { const s = i * 12 + 7, k = f < 42 ? ease(ramp(f, s, s + 5)) : 1 - ease(ramp(f, 42, 47)); if (k > .02) hexRock(d, x, FLOOR - 1, 2, f - s < 9 ? L1 : ROCK[4], Math.max(1, Math.round(h * k)), 1); }); }, fx: (d, f) => { if (f < 36) dust(d, f % 12 - 7, 8); } });
add('charge', 'Loading a model', 'Warms up', { pose: f => ({ glow: f < 40 ? .1 + 1.7 * ramp(f, 2, 34) : 1.8 - 1.7 * ramp(f, 40, 47), heat: .5 * bump(f, 14, 34, 40, 47), gem: .2 + 1.6 * bump(f, 6, 34, 40, 47), br: f > 22 && f < 40 ? (f % 4 < 2 ? 0 : -1) : 0, eye: f < 38 ? 'shut' : 'open', mouth: 'flat', tipy: -2 * bump(f, 24, 34, 40, 47), ax: 41, ay: 38 }), fx: (d, f) => { if (f > 16 && f < 44) embers(d, f, 26, 46, 7, 14, 17); } });

// thinking
add('think', 'Thinking', 'Sparks go round', { pose: f => ({ lx: 1.3 * Math.cos(TAU * f / 24), ly: -1, mouth: 'flat', ax: 34, ay: 40, br: wave(f, 2) > .2 ? 1 : 0, gem: 1.2, glow: 1 + .5 * wave(f, 2), tilt: .5 * wave(f), tipx: wave(f) }), fx: (d, f, P) => { const [x, y] = gemAt(P); for (let i = 0; i < 3; i++) { const a = TAU * (f / 24 + i / 3); for (let j = 0; j < 3; j++) put(d, x + Math.cos(a - j * .28) * 9, y + Math.sin(a - j * .28) * 5, [GEM[3], L2, L1][j]); } } });
add('ponder', 'Thinking', 'Thinks out loud', { pose: f => ({ ax: 32 + wave(f, 4), ay: 41, lx: f < 24 ? 1.6 : -1.6, ly: -1, tx: f < 24 ? 1 : -1, tilt: f < 24 ? .8 : -.8, mouth: 'side', eye: 'open' }), fx: (d, f) => bubble(d, 45, 6, 15, 8, (x, y) => { for (let i = 0; i < 3; i++) rect(d, x + 3 + i * 4, y + 3 - (Math.floor(f / 6) % 4 === i ? 1 : 0), 2, 2, Math.floor(f / 6) % 4 === i ? L1 : '#b39a80'); }) });
add('deep', 'Thinking', 'Thinks it through', { pose: f => ({ sit: 1, by: 2, eye: 'shut', mouth: 'flat', dy: -5 + 1.4 * wave(f), ...staff(-2, 3 - 1.4 * wave(f)), hold: 0, bx: 15, bz: 42, ax: 38, ay: 42, tipy: wave(f, 1, -.15), glow: 1.4 + .5 * wave(f, 2), gem: 1.4 }), fx: (d, f) => { for (let i = 0; i < 4; i++) { const a = TAU * (f / 48 + i / 4), y = 34 + Math.sin(a) * 5; if (Math.sin(a) > -.2) part(d, t => { rect(t, 26 + Math.cos(a) * 24 - 1, y - 1, 3, 3, ROCK[3]); put(t, 26 + Math.cos(a) * 24, y, L1); }); } }, bg: (d, f) => { for (let i = 0; i < 4; i++) { const a = TAU * (f / 48 + i / 4), y = 34 + Math.sin(a) * 5; if (Math.sin(a) <= -.2) part(d, t => rect(t, 26 + Math.cos(a) * 24 - 1, y - 1, 3, 2, ROCK[2])); } } });

// writing the answer
add('work', 'Writing the answer', 'Sends out tokens', { pose: f => ({ ...staff(1 + 2 * wave(f, 2), -3 + wave(f, 4), 3 + 2 * wave(f, 2)), tx: 1, lx: 1.4, ly: -.6, mouth: 'smile', br: f % 12 < 6 ? 1 : 0, gem: 1.5, glow: 1 + .5 * (f % 12 < 3), tilt: .6 * wave(f, 2), ax: 44, ay: 35 + wave(f, 2) }), fx: (d, f, P) => { const [x, y] = gemAt(P); for (let i = 0; i < 6; i++) { const k = ((f + i * 8) % 48) / 48, u = lerp(x + 4, 62, k), v = lerp(y, -8 + (i % 3) * 6, ease(Math.min(1, k * 1.6))) - 7 * arc(Math.min(1, k * 1.3)); if (k > .02 && k < .96) part(d, t => rect(t, u, v, [4, 6, 3][i % 3], 3, [L1, L2, PAPER][i % 3])); } } });
add('scribe', 'Writing the answer', 'Writes on a scroll', { item: 'scroll', at: [47, 38], pose: f => ({ tx: 2, lx: 1.6, ly: 1, mouth: 'side', ax: 43 + 2 * wave(f, 6), ay: 36 + (f % 24) / 6, tilt: .8 }), fx: (d, f) => { part(d, t => { rect(t, 45, 27, 13, 17, PAPER); rect(t, 44, 26, 15, 2, '#c9ad7f'); rect(t, 44, 43, 15, 2, '#c9ad7f'); }); for (let i = 0; i < 5; i++) { const n = Math.max(0, Math.min([9, 8, 9, 6, 7][i], (f - i * 9) * 1.2)); if (n) rect(d, 47, 30 + i * 2.6, Math.round(n), 1, i % 3 ? '#8d7358' : L0); } } });
add('turbo', 'Writing the answer', 'Flat out', { pose: f => ({ dir: 1, ...gait(f, 1, 2, 6, 3), tipx: -3, tipy: f % 2, ...staff(3, -4 + f % 2, 7), heat: .55, glow: 1.9, gem: 1.8, eye: 'cross', mouth: 'grin', tilt: -1 }), fx: (d, f) => { for (let i = 0; i < 7; i++) { const k = (f * 5 + i * 17) % 60; if (k < 34) rect(d, 6 - k, 20 + i * 4, 5, 1, i % 2 ? L1 : L0); } embers(d, f * 2, 12, 44, 5, 12, 6); } });
add('juggle', 'Writing the answer', 'Four at once', { pose: f => ({ hold: 0, bx: 6 + 1.5 * wave(f, 4), bz: 30 + 2 * wave(f, 4), ax: 46 - 1.5 * wave(f, 4), ay: 30 - 2 * wave(f, 4), lx: 1.6 * wave(f, 2), ly: -1, ...staff(-7, 0), tilt: .5 * wave(f, 2), mouth: 'open', br: f % 12 < 6 ? 1 : 0 }), fx: (d, f) => { for (let i = 0; i < 4; i++) { const k = ((f + i * 12) % 48) / 48, right = k < .5, t = (k % .5) * 2, x = right ? lerp(6, 46, t) : lerp(46, 6, t), y = 26 - (right ? 36 : 30) * arc(t); part(d, l => ell(l, x, y, 2, 2, [L1, L2, '#5fd0c0', PAPER][i])); put(d, Math.round(x) - 1, Math.round(y) - 1, WHITE); } } });

// using tools
add('read', 'Using tools', 'Looks it up', { item: 'book', at: [26, 47], pose: f => ({ hold: 0, bx: 15, bz: 41, ax: 38, ay: 41, ly: 1, lx: f % 24 < 12 ? -1 : 1, mouth: 'flat', eye: f > 38 && f < 41 ? 'shut' : 'open', ...staff(-3, 0) }), fx: (d, f) => { part(d, t => { poly(t, [[15, 38], [26, 40], [37, 38], [37, 47], [26, 49], [15, 47]], '#8a3b22'); poly(t, [[16, 37], [26, 39], [26, 47], [16, 45]], PAPER); poly(t, [[27, 39], [36, 37], [36, 45], [27, 47]], '#fff8e8'); }); for (let i = 0; i < 3; i++) { rect(d, 18, 40 + i * 2, 6, 1, '#b39a80'); rect(d, 29, 40 + i * 2, 5 - i, 1, i ? '#b39a80' : L0); } const k = f % 24; if (k > 17) { const u = lerp(35, 17, (k - 18) / 5); part(d, t => poly(t, [[26, 39], [u, 34 + Math.abs(u - 26) / 5], [u, 42 + Math.abs(u - 26) / 5], [26, 47]], '#fff8e8')); } } });
add('search', 'Using tools', 'Has a closer look', { item: 'glass', at: [47, 40], pose: f => ({ tx: 3 * wave(f), lx: 1.6 * wave(f), ax: 41 + 8 * (wave(f) + 1) / 2, ay: 36, mouth: 'flat', tilt: wave(f), eye: 'open', by: 1 }), fx: (d, f, P) => { const x = P.ax, y = P.ay; ITEMS.glass(d, x, y + 1); } });
add('cast', 'Using tools', 'Casts a tool call', { pose: f => { const k = f % 48, up = bump(k, 2, 12, 14, 18), out = bump(k, 15, 18, 28, 38); return { ...staff(2 * up - 3 * out, -6 * up, -3 * up + -8 * out), tx: -3 * out, lx: -1.6, eye: k > 10 && k < 30 ? 'cross' : 'open', mouth: k > 14 && k < 28 ? 'open' : k > 36 ? 'smile' : 'flat', gem: 1 + up + .6 * out, glow: 1 + .8 * up, br: up > .5 ? -1 : out > .5 ? 1 : 0, tipx: 3 * out, ax: 43 + 3 * out, ay: 39 - 8 * up, tilt: -out }; }, fx: (d, f, P) => { const [x, y] = gemAt(P); if (f < 16) { for (let i = 0; i < 5; i++) { const r = (15 - f) * 1.1, a = i * TAU / 5 + f * .2; put(d, x + Math.cos(a) * r, y + Math.sin(a) * r, i % 2 ? L2 : L1); } } else if (f < 26) { const u = x - 2 - (f - 16) * 2, v = y - (f - 16) * 1.2; star(d, u, v, 2, L2); for (let i = 1; i < 5; i++) put(d, u + i * 2, v + i * 1.2, i > 2 ? L0 : L1); } else if (f > 30 && f < 44) { const k = ease(ramp(f, 30, 42)); star(d, lerp(-14, x, k), lerp(-10, y, k), 1, '#8fe3d6'); } if (f > 41 && f < 46) flare(d, P, f - 41, .8); } });

// needs you
add('wave', 'Needs you', 'Waves at you', { pose: f => ({ ax: 47 + 2.4 * wave(f, 6), ay: 21 - Math.abs(wave(f, 6)), tilt: -.8, tipx: wave(f, 6), eye: f > 24 && f < 36 ? 'happy' : 'open', mouth: 'grin', br: f % 8 < 4 ? 1 : 0 }) });
add('ask', 'Needs you', 'Has a question', { pose: f => { const p = f < 24 ? (f % 12) / 12 : 0, j = f < 24 ? arc(p) : 0; return { dy: -5 * j, br: f < 24 && (p < .1 || p > .85) ? 1 : 0, tipy: -2 * j, hy: -1.5 * j, ly: -.4, mouth: 'o', ax: 44, ay: 38 - 3 * j }; }, fx: (d, f) => { const y = f < 24 ? -Math.round(2 * arc((f % 12) / 12)) : 0; bubble(d, 45, 1 + y, 11, 11, (x, v) => art(d, x + 3, v + 2, ['.###.', '#...#', '...#.', '..#..', '.....', '..#..'], { '#': L0 })); } });
add('tap-foot', 'Needs you', 'Taps a foot', { pose: f => ({ l2y: f % 12 < 5 ? -2 : 0, toe: 1, lx: f < 30 ? 1.6 : 0, ax: 36, ay: 40, mouth: 'flat', eye: f > 34 ? 'half' : 'open', tilt: .8, tx: f < 30 ? 2 : 0 }), fx: (d, f) => { if (f % 12 > 4 && f % 12 < 8) { put(d, 41 + f % 12 - 5, 46, '#8a8494'); put(d, 42 + f % 12 - 5, 44, '#6b6675'); } } });

// done
add('fireworks', 'Done', 'Fireworks', { once: 1, len: 60, pose: f => { const s = [6, 18, 30].some(t => f >= t && f < t + 3), k = bump(f, 0, 5, 46, 56); return { ...staff(k, -5 * k - (s ? 2 : 0), 0), br: s ? 1 : 0, lx: f < 18 ? -1 : f < 30 ? 1 : 0, ly: -1, eye: f > 40 && f < 56 ? 'happy' : 'open', mouth: 'grin', gem: 1.3 + (s ? .7 : 0), ay: 39 - 12 * k, ax: 43 + 3 * k }; }, fx: (d, f, P) => { const [x, y] = gemAt(P); [[6, -8, -8, L1], [18, 50, -8, '#5fd0c0'], [30, 24, -10, L2]].forEach(([t, u, v, c]) => { const k = f - t; if (k >= 0 && k < 6) { const j = k / 6; put(d, lerp(x, u, j), lerp(y - 5, v, j), GEM[3]); put(d, lerp(x, u, j - .12), lerp(y - 5, v, j - .12), L1); } confetti(d, f, u, v, t + 6, c); }); } });
add('hattoss', 'Done', 'Tosses the hat', { once: 1, pose: f => { const t = ramp(f, 10, 30), up = f >= 10 && f <= 30; return { hy: up ? -19 * arc(t) : f > 30 && f < 34 ? 1.5 : 0, tipy: up ? 4 * (t - .5) * -2 : f > 30 && f < 35 ? 2 : 0, tilt: up ? 2 * Math.sin(t * TAU) : 0, br: f > 5 && f < 10 ? 2 : f > 29 && f < 33 ? 2 : 0, ay: f > 6 && f < 34 ? 24 : 39, ax: f > 6 && f < 34 ? 46 : 43, ly: up ? -1 : 0, eye: f > 32 ? 'happy' : 'open', mouth: 'grin' }; }, fx: (d, f) => { if (f > 30 && f < 40) for (const s of [-1, 1]) star(d, 26 + s * (18 + (f - 30)), 20 - (f - 30) / 2, 1); } });
add('dance', 'Done', 'Little dance', { once: 1, len: 60, pose: f => { const s = Math.floor(f / 6) % 2 ? 1 : -1, k = bump(f, 0, 3, 54, 60); return { dx: 2 * s * k, tilt: -1.4 * s * k, tipx: -3 * s * k, l1y: s > 0 ? -3 * k : 0, l2y: s < 0 ? -3 * k : 0, ax: 45, ay: 39 - (s > 0 ? 15 : 3) * k, ...staff(0, s < 0 ? -5 * k : 0), br: f % 6 < 2 ? 1 : 0, eye: 'happy', mouth: 'grin', glow: 1.5 }; }, fx: (d, f) => { for (let i = 0; i < 2; i++) { const k = (f + i * 15) % 30; if (k < 24) art(d, (i ? 48 : -4) + wave(k, 3) * 2, 14 - k / 2, ['.##', '.#.', '##.', '##.'], { '#': i ? L2 : L1 }); } } });

// something went wrong
add('cold', 'Something failed', 'Fire goes out', { pose: f => ({ glow: .05 + .12 * Math.max(0, wave(f, 1)), gem: f % 20 < 2 ? .7 : .1, cold: .8, by: 1, br: 1, tipy: 3, tilt: 1, ly: 1, eye: 'half', mouth: 'sad', ax: 42, ay: 41 }), fx: (d, f, P) => { const [x, y] = gemAt(P); smoke(d, f, x, y - 3); } });
add('dizzy', 'Something failed', 'Sees stars', { pose: f => ({ eye: 'dizzy', mouth: 'wavy', dx: Math.round(1.5 * wave(f, 2)), tilt: 1.5 * wave(f, 2, .1), tipx: 2 * wave(f, 2), ...staff(0, 0, -2 * wave(f, 2)), glow: .5, ax: 43 + wave(f, 2), ay: 39 }), fx: (d, f) => { for (let i = 0; i < 4; i++) { const a = TAU * (f / 24 + i / 4); star(d, 26 + 22 * Math.cos(a), 1 + 4 * Math.sin(a), Math.sin(a) > 0 ? 1 : 0, L2); } } });
add('grumpy', 'Something failed', 'Lets off steam', { pose: f => ({ eye: 'cross', mouth: 'flat', heat: .35 + .25 * wave(f, 2), glow: 1.6, dx: f % 24 > 16 ? (f % 2 ? 1 : 0) : 0, hy: f % 24 > 16 ? -2 - f % 2 : 0, ax: 37, ay: 41, tilt: f % 24 > 16 ? .5 : 0 }), bg: (d, f) => { const k = f % 24; if (k > 15) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const j = k - 15 - i; if (j > 0) ell(d, 26 + s * (17 + j * 2), 23 - j * 1.4 - i, 1.6 + j / 5, 1.4 + j / 6, j > 6 ? '#6b6675' : '#c9c2cf'); } } });

// asleep and waking
add('sleep', 'Asleep', 'Hat over the eyes', { pose: f => ({ sit: 1, by: 2, br: wave(f) > 0 ? 1 : 0, hy: 6, tipy: 2 + (wave(f, 1, -.1) > 0 ? 1 : 0), eye: 'shut', mouth: wave(f) > 0 ? 'o' : 'dot', glow: .45 + .25 * wave(f), gem: .5, ax: 38, ay: 43 }), fx: (d, f) => zz(d, f, 46, 18) });
add('campfire', 'Asleep', 'Dozes by a fire', { len: 96, pose: f => ({ sit: 1, by: 2, br: wave(f) > 0 ? 1 : 0, tilt: 1.4, tipy: 2, eye: 'shut', mouth: 'dot', glow: .7, gem: .4, ax: 40, ay: 43 }), always: (d, g, P, k) => { const h = Math.round(9 * k); if (h < 1) return; for (const s of [-1, 1]) part(d, t => line(t, [[53 - s * 5, 47], [53 + s * 5, 45]], WOOD[1])); for (let i = -3; i <= 3; i++) { const z = Math.max(1, h - Math.abs(i) * 2 + Math.round(1.5 * Math.sin(g * 1.05 + i * 2))); rect(d, 53 + i, 45 - z, 1, z, L1); if (Math.abs(i) < 2) rect(d, 53 + i, 45 - Math.ceil(z / 2), 1, Math.ceil(z / 2), L2); } embers(d, g, 53, 36, 3, 14, 4); }, fx: (d, f, P, o, g) => { if (g < 10) { const [x, y] = gemAt(P), k = g / 10; star(d, lerp(x, 53, k), lerp(y, 45, k) - 16 * arc(k), 1, L2); } zz(d, f, 32, 0); } });
add('wake', 'Waking up', 'Pops up', { once: 1, pose: f => f < 8 ? { sit: 1, by: 2, hy: 6, tipy: 2, eye: 'shut', mouth: 'dot', glow: .4, gem: .5, ax: 38, ay: 43 } : f < 22 ? { dy: -9 * arc((f - 8) / 14), hy: -5 * arc((f - 8) / 14), tipy: -3, eye: 'wide', mouth: 'o', ay: 28, ax: 46, glow: 1.6 } : { br: f < 25 ? 2 : 0, dx: f > 26 && f < 34 && f % 2 ? 1 : 0, eye: f < 38 ? 'open' : 'happy', mouth: 'smile', lx: f < 30 ? -1 : 1, gem: 1.3 }, fx: (d, f) => { dust(d, f - 22, 26); if (f > 8 && f < 20) for (const s of [-1, 0, 1]) line(d, [[26 + s * 14, -8 + Math.abs(s) * 4], [26 + s * 17, -12 + Math.abs(s) * 5]], L2); } });
add('stretch', 'Waking up', 'Has a stretch', { once: 1, pose: f => { const k = bump(f, 10, 18, 32, 40), s = 1 - ramp(f, 4, 12); return { by: 2 * s, hy: 6 * s, br: -2 * k, tipy: 2 * s - 2 * k, ax: 43 + 5 * k, ay: 39 - 17 * k, ...staff(-2 * k, -7 * k), eye: f < 12 || k > .3 ? 'shut' : f < 40 ? 'half' : 'open', mouth: k > .4 ? 'yawn' : 'smile', glow: .4 + .6 * ramp(f, 8, 40), gem: .5 + .5 * ramp(f, 20, 40), dx: k > .9 && f % 2 ? 1 : 0 }; } });

// when you touch him
add('hearts', 'You click', 'Ember hearts', { once: 1, pose: f => ({ dy: f < 12 ? -4 * arc(f / 12) : 0, br: f > 11 && f < 14 ? 1 : 0, eye: f < 40 ? 'happy' : 'open', mouth: 'smile', blush: 2, gem: 1.6, glow: 1.5, tipy: f < 12 ? -2 * arc(f / 12) : 0, tilt: f > 12 && f < 40 ? wave(f, 3) : 0 }), fx: (d, f, P) => { const [x, y] = gemAt(P); [[2, 0, L1], [9, 14, '#ff8f5a'], [16, 5, L2], [22, 22, L1]].forEach(([t, u, c]) => { const k = f - t; if (k > 0 && k < 24) (k < 5 ? heart : bigHeart)(d, x + u * ease(Math.min(1, k / 12)) + Math.sin(k / 3), y - 4 - k * .7, k > 19 ? L0 : c); }); } });
add('bow', 'You click', 'Tips the hat', { once: 1, pose: f => { const k = bump(f, 5, 12, 26, 36), g = bump(f, 0, 6, 30, 40); return { ax: lerp(43, 43 + 3 * k, g), ay: lerp(39, 25 - 6 * k, g), hy: -7 * k, hx: 4 * k, tilt: -2.4 * k, by: k, eye: k > .4 ? 'happy' : 'open', mouth: 'smile', blush: 2 }; }, fx: (d, f) => { if (f > 12 && f < 24) star(d, 22, 10 - (f - 12) / 3, f < 20 ? 2 : 1); } });
add('giggle', 'You keep clicking', 'Gets the giggles', { once: 1, pose: f => ({ dx: f < 42 ? (f % 4 < 2 ? 1 : -1) : 0, br: f % 6 < 3 ? 1 : 0, hy: f % 6 < 3 ? 0 : -2, tipx: 2 * wave(f, 6), l1y: f % 8 < 4 ? -2 : 0, l2y: f % 8 < 4 ? 0 : -2, ax: 40, ay: 37, eye: 'happy', mouth: f % 6 < 3 ? 'grin' : 'open', blush: 2, glow: 1.8 }), fx: (d, f) => embers(d, f, 26, 24, 8, 26, 20) });
add('pop', 'You keep clicking', 'Erupts', { once: 1, len: 56, pose: f => { const k = ramp(f, 2, 18), go = f > 18 && f < 36; return { heat: f < 20 ? .9 * k : .9 * (1 - ramp(f, 24, 44)), glow: f < 20 ? 1 + k : 2 - ramp(f, 24, 44), dx: f > 6 && f < 19 && f % 2 ? 1 : 0, br: f < 19 ? 2 * k : go ? -2 : 0, hy: go ? -20 * arc(ramp(f, 18, 36)) : 0, tilt: go ? Math.sin(f / 3) : 0, eye: f < 19 ? 'shut' : go ? 'wide' : 'happy', mouth: f < 19 ? 'wavy' : go ? 'open' : 'grin', ax: 44, ay: go ? 26 : 39 }; }, bg: (d, f) => { if (f > 18 && f < 40) for (let i = 0; i < 22; i++) { const k = f - 18 - i % 5; if (k < 0) continue; const v = 3.1 + hash(i) * 1.6, x = 26 + (hash(i + 9) - .5) * 3.4 * k, y = 20 - v * k + .16 * k * k; if (y < FLOOR) rect(d, x, y, 2, 2, EMBER[i % 4]); } }, fx: (d, f) => { if (f > 38 && f < 54) smoke(d, f, 26, 0, 2); } });
add('drag', 'You pick it up', 'Kicks both feet', { pose: f => ({ dy: -2, l1x: 2 * wave(f, 4), l1y: 1 + 2 * wave(f, 4), l2x: -2 * wave(f, 4), l2y: 1 - 2 * wave(f, 4), hy: -3 + wave(f, 2), tipy: -3, eye: 'wide', mouth: 'o', ax: 47, ay: 27 + 2 * wave(f, 4), lx: f % 24 < 12 ? -1 : 1, ...staff(-1, -1, wave(f, 2)), air: 1 }) });
add('fall', 'You pick it up', 'Floats down', { pose: f => ({ dy: -2, hy: -5 + wave(f, 4), tipy: -4, tilt: .5 * wave(f, 4), eye: 'happy', mouth: 'open', ax: 47, ay: 24, l1y: 1, l2y: 1, gem: 1.7, ...staff(-1, -5), air: 1 }), fx: (d, f) => embers(d, f, 26, 52, 5, 10, 12, 12) });
add('land', 'You pick it up', 'Lands', { once: 1, len: 14, pose: f => ({ br: f < 4 ? 3 : f < 8 ? 1 : 0, by: f < 3 ? 1 : 0, hy: f < 2 ? -3 : f < 6 ? 1 : 0, tipy: f < 5 ? 3 : 0, eye: f < 5 ? 'shut' : 'open', mouth: 'smile' }), fx: (d, f) => dust(d, f, 26) });

// getting around
add('walk', 'Getting around', 'Strolls', { speed: 1, pose: (f, o) => gait(f, o.dir || 1, 1, 12, 2) });
add('run', 'Getting around', 'Hurries', { speed: 2, pose: (f, o) => ({ ...gait(f, o.dir || 1, 2, 8, 3), mouth: 'open' }) });
add('fly', 'Getting around', 'Rides the staff', { pose: (f, o) => { const s = o.dir || 1; return { air: 1, hold: 0, dy: -8 + 1.6 * wave(f, 2), s0x: 26 + 21 * s, s0y: 44 - 1, s1x: 26 - 19 * s, s1y: 45, l1x: -s, l1y: 2 + (f % 16 < 8 ? 0 : 1), l2x: -s, l2y: 2 + (f % 16 < 8 ? 1 : 0), toe: s, tx: 3 * s, lx: 1.4 * s, bx: s > 0 ? 14 : 10, bz: 42, ax: s > 0 ? 42 : 38, ay: 42, tipx: -4 * s, tipy: wave(f, 4), tilt: -s, gem: 1.7, mouth: 'grin' }; }, bg: (d, f, P, o) => { const s = o.dir || 1; for (let i = 0; i < 9; i++) { const k = (f * 2 + i * 5) % 45; if (k < 22) put(d, 26 - 20 * s - s * k * .8, 45 + P.dy + (hash(i) - .5) * (3 + k / 3), k > 14 ? L0 : EMBER[i % 3]); } } });
add('carry', 'Getting around', 'Brings you something', { speed: 2, pose: (f, o) => ({ ...gait(f, o.dir || 1, 2, 8, 2), ax: 46, ay: 25, mouth: 'smile', eye: 'open' }), fx: (d, f, P, o) => ITEMS[o.item || FINDS[Math.floor(f / 48 * 5) % 5]](d, 46 + P.dx, 21 + P.dy + (f % 6 < 3 ? 0 : -1), f) });
add('give', 'Getting around', 'Puts it down for you', { once: 1, len: 30, pose: f => { const k = bump(f, 2, 12, 15, 24); return { ax: lerp(46, 44, k), ay: f < 15 ? lerp(25, 43, k) : lerp(39, 43, k), by: 2 * k, tx: 2 * k, lx: 1.4 * k, ly: k, eye: f > 18 ? 'happy' : 'open', mouth: 'smile' }; }, fx: (d, f, P, o) => { const k = ease(ramp(f, 2, 12)); ITEMS[o.item || 'gift'](d, lerp(46, 50, k), lerp(21, 47, k), f); } });
add('peek', 'Getting around', 'Peeks over', { pose: f => ({ air: 1, tilt: f < 24 ? 1 : -1, lx: f < 12 ? -2 : f < 24 ? 2 : f < 36 ? 0 : 1, ly: f < 24 ? 0 : -.6, eye: f > 40 && f < 43 ? 'shut' : 'open', track: 1, mouth: 'dot', tipx: wave(f), ...staff(-6, 0) }) });

// little stories
add('hello', 'Little stories', 'Says hello', { once: 1, len: 60, pose: f => { const w = bump(f, 4, 12, 44, 54); return { ax: 43 + 4 * w + (w > .9 ? 2 * wave(f, 7) : 0), ay: 39 - 18 * w, dy: f > 12 && f < 24 ? -4 * arc((f - 12) / 12) : 0, tipy: f > 12 && f < 24 ? -2 : 0, tilt: -w, eye: f > 26 && f < 42 ? 'happy' : 'open', mouth: w > .4 ? 'grin' : 'smile' }; }, fx: (d, f) => { if (f > 10 && f < 50) bubbleR(d, -11, -9, 15, 10, (x, y) => art(d, x + 3, y + 2, ['#..#.#..#', '#..#....#', '####.#..#', '#..#.#...', '#..#.#..#'], { '#': L0 })); } });
add('fishing', 'Little stories', 'Goes lava fishing', { len: 144, pose: f => {
  const cast = bump(f, 10, 18, 128, 138), t1 = bump(f, 48, 51, 56, 62), t2 = bump(f, 100, 103, 112, 122), sad = f > 58 && f < 80;
  return { ...staff(0, f < 6 ? -3 * arc(f / 6) : 0, -10 * cast + 7 * t1 + 9 * t2), tx: -2 * cast, lx: -1.6 * cast, ly: cast > .5 && t2 < .3 ? .8 : -.4, heat: sad ? .4 : 0, glow: sad ? 1.8 : 1 + t2 * .7, eye: sad ? 'cross' : f > 26 && f < 46 && f % 20 > 8 ? 'half' : f > 104 && f < 134 ? 'happy' : f > 94 && f < 104 ? 'wide' : 'open', mouth: sad ? 'flat' : f > 102 && f < 134 ? 'grin' : f > 46 && f < 56 ? 'o' : 'flat', hy: sad && f % 4 < 2 ? -1 : 0, br: f % 24 < 12 ? 1 : 0, l2y: sad && f % 8 < 4 ? -2 : 0, ay: 39 - 10 * t2, ax: 43 + 2 * t2 };
}, bg: (d, f) => { const k = ease(ramp(f, 4, 12)) * (1 - ease(ramp(f, 134, 143))); if (k > .1) { ell(d, -8, 47, 9 * k, 2.4 * k, INK); ell(d, -8, 47, 8 * k, 1.7 * k, L1); if (k > .8) { rect(d, -12 + (f >> 3) % 4, 47, 3, 1, L2); rect(d, -5 - (f >> 3) % 3, 46, 2, 1, L2); } } }, fx: (d, f, P) => { const [x, y] = gemAt(P); if (f > 17 && f < 129) { const t1 = bump(f, 48, 51, 56, 64), t2 = bump(f, 100, 103, 122, 126), e = 46 - 14 * t1 - 26 * t2, bob = f > 92 && f < 100 ? f % 2 * 2 : f % 12 < 6 ? 0 : 1, u = -8 + 2 * t2; line(d, [[x, y + 3], [u, e - 2 + bob]], '#cfc6d6'); if (t2 < .1) { rect(d, u - 1, e - 1 + bob, 2, 2, '#e8374a'); put(d, u - 1, e - 1 + bob, WHITE); } else { const w = f % 4 < 2 ? 0 : 1; part(d, t => art(t, u - 3, e - 1, w ? ['..##...', '.#####.#', '########', '.#####.#', '..##....'] : ['..##....', '.#####.#', '#######.', '.#####.#', '..##....'], { '#': L2 })); put(d, u - 1, e, INK); if (f < 112) embers(d, f, -8, 44, 5, 14, 7, 12); } } if (f > 58 && f < 80) smoke(d, f, 26, 0, 2); } });
add('marshmallow', 'Little stories', 'Toasts a marshmallow', { item: 'marsh', back: 'stick', at: [46, 38], len: 96, pose: f => ({ sit: 1, by: 2, tx: 2, lx: 1.5, ly: .5, ax: 44, ay: 38 + wave(f, 2) * .7, mouth: f > 72 ? (f % 8 < 4 ? 'open' : 'dot') : 'smile', eye: f > 72 ? 'happy' : 'open', ...(f > 60 ? { ax: lerp(44, 36, ease(ramp(f, 60, 70)) * (1 - ramp(f, 88, 95))), ay: lerp(38, 42, ease(ramp(f, 60, 70))) } : {}), glow: 1.2 }), always: (d, g, P, k) => A.campfire.always(d, g, P, k), fx: (d, f, P) => { const b = ramp(f, 14, 56), x = P.ax, y = P.ay, up = ease(ramp(f, 60, 70)); if (f < 88) { part(d, t => line(t, [[x, y], [x + lerp(8, -1, up), y - lerp(5, 5, up)]], WOOD[2])); const u = x + lerp(8, -2, up), v = y - 8; if (f < 78) part(d, t => rect(t, u, v, f > 72 ? 2 : 4, 4, mix('#fff6ea', '#a8642c', b * .8))); } } });
add('drink', 'Little stories', 'Lava break', { item: 'mug', at: [45, 38], pose: f => { const k = bump(f, 8, 15, 26, 33); return { ax: lerp(45, 34, k), ay: lerp(37, 39, k), eye: k > .4 ? 'shut' : f > 33 ? 'happy' : 'open', mouth: k > .7 ? 'o' : 'smile', glow: 1 + .9 * bump(f, 18, 28, 40, 47), heat: .3 * bump(f, 18, 28, 40, 47), br: k > .7 && f % 6 < 3 ? 1 : 0, ly: -k }; }, fx: (d, f, P) => ITEMS.mug(d, P.ax + 1, P.ay + 2, f) });
add('glow', 'Little stories', 'Lights the runes', { once: 1, len: 60, pose: f => { const k = bump(f, 8, 20, 40, 54); return { glow: 1 + k, gem: 1 + k, dy: -4 * k, hold: 1, ly: -k, ...staff(0, 0), ax: 43 + 5 * k, ay: 39 - 10 * k, tipy: -3 * k, eye: k > .6 ? 'shut' : 'open', mouth: 'smile', l1y: k * 1, l2y: k * 1, air: k > .5 ? 1 : 0 }; }, bg: (d, f) => { const k = bump(f, 8, 20, 40, 54); if (k > .1) for (let i = 0; i < 6; i++) { const a = TAU * (i / 6 + f / 120), x = 26 + Math.cos(a) * 28 * k, y = 20 + Math.sin(a) * 24 * k; art(d, x - 1, y - 2, [['##', '#.', '##', '#.'], ['#.#', '.#.', '#.#'], ['.#.', '###', '.#.'], ['##.', '.#.', '.##'], ['#.#', '###', '#..'], ['###', '.#.', '.#.']][i], { '#': i % 2 ? L2 : L1 }); } } });

// switched off
add('stone', 'Switched off', 'Turns back to stone', { once: 1, hold: 1, pose: f => { const k = ease(ramp(f, 8, 34)); return { by: 2 * k, sit: k > .5 ? 1 : 0, glow: 1 - k, gem: 1 - .95 * k, cold: k, hy: 3 * k, tipy: 2 * k, ax: lerp(43, 38, k), ay: lerp(39, 43, k), eye: f > 24 ? 'shut' : f > 14 ? 'half' : 'open', mouth: f > 20 ? 'flat' : 'smile' }; }, fx: (d, f, P) => { if (f > 30) { const [x, y] = gemAt(P); smoke(d, f, x, y - 3, 1); } } });

const ANIMS = Object.keys(A), total = (id, cycles = 1, inHand) => (A[id].item ? PULL * (inHand ? 1 : 2) : 0) + A[id].len * cycles;

/* ---- one frame ----
   Returns the pose (numbers and words) at frame f of an animation. */
function poseAt(id, f, o = {}) {
  const a = A[id], L = a.len, n = o.cycles || 1, P = { ...REST, eye: undefined, mouth: 'smile', hold: 1 }; let phase = 'loop', g = f, it = null, k = 1;
  if (a.item && o.inHand) f += PULL;
  if (a.item) { if (f < PULL) { phase = 'in'; k = f / PULL; } else if (f >= PULL + L * n) { phase = 'out'; k = Math.max(0, 1 - (f - PULL - L * n + 1) / PULL); } else g = f - PULL; }
  if (phase === 'loop') { g = a.once ? Math.min(g, L - 1) : ((g % L) + L) % L; Object.assign(P, a.pose(g, o)); }
  else {
    const q = { ...REST, ...a.pose(phase === 'in' ? 0 : L - 1, o) }, m = ease(ramp(k, .7, 1)), s = ease(ramp(k, 0, .3)); for (const key in REST) P[key] = lerp(P[key], q[key], q.sit && key === 'by' ? s : m);
    P.sit = q.sit && k > .15; P.hold = q.hold === 0 && k > .9 ? 0 : 1; P.mouth = 'o'; P.ly = k < .6 ? -1 : P.ly; it = pull(a, k, P);
  }
  if (!P.eye) P.eye = phase === 'loop' && (g % 48 === 30 || g % 48 === 31) ? 'shut' : 'open';
  if (P.track && o.lx !== undefined) { P.lx = o.lx; P.ly = o.ly; P.tx = o.lx * .8; }
  P._ = { id, g, f, phase, it, k: ease(k) }; return P;
}
const fire = (id, f, o) => ramp(f, 8, 20) * (1 - ramp(f, total(id, o.cycles) - 10, total(id, o.cycles)));   // a fire is lit, and burns down
function render(P, o = {}) {
  const d = layer(), { id, g, f, phase, it, k } = P._, a = A[id]; ox = OX; oy = OY;
  if (!P.air && o.shadow !== false) { const w = 15 + P.dy * .5; for (let x = Math.round(26 - w); x <= 26 + w; x++) { put(d, x + P.dx, 48, '#0000004d'); if (Math.abs(x - 26) < w - 2) put(d, x + P.dx, 49, '#0000004d'); } }
  if (phase === 'loop') a.bg?.(d, g, P, o); a.always?.(d, f, P, a.item ? k : fire(id, f, o));
  const thing = () => { ITEMS[phase === 'out' && a.back || a.item](d, it.x, it.y, f); };
  figure(d, P, { ...o, sit: P.sit, hold: P.hold, eye: P.eye, mouth: P.mouth, blush: P.blush, f, behindHat: it?.under && it.k > .28 ? () => { const x = ox, y = oy; ox = OX; oy = OY; thing(); ox = x; oy = y; } : null });
  if (it && !it.under) thing(); if (phase === 'loop') a.fx?.(d, g, P, o, f);
  return d;
}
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
    this.end?.(false); this.from = this.pose; const was = A[this.id], p = this.pose?._; if (was.always && p && p.f > 8) this.dying = { draw: was.always, n: 10 }; if (was.item && p?.phase === 'loop' && p.f < total(this.id, this.o.cycles, this.o.inHand) - 1) this.poof = { at: was.at, n: 0 }; this.blend = this.pose ? 5 : 0; this.id = id; this.o = { cycles: 1, ...o }; this.forever = o.cycles === 0; if (this.forever) this.o.cycles = 1e6; this.t0 = performance.now(); this.last = -1;
    return new Promise(r => { this.end = ok => { this.end = null; r(ok); }; });
  }
  look(x, y) { this.lx = x; this.ly = y; }
  step(now) {
    let f = Math.floor((now - this.t0) / 1000 * FPS); if (f === this.last || f < 0) return; const n = f - this.last; this.last = f;
    const a = A[this.id], len = total(this.id, this.o.cycles, this.o.inHand);
    if (!this.forever && f >= len) { if (a.hold) f = len - 1; else { const end = this.end; if (end) { end(true); if (this.end || this.last === -1) return; } f = a.once ? len - 1 : f % len; } if (a.hold) this.end?.(true); }
    const o = { ...this.opts, ...this.o }; if (this.lx !== undefined) { o.lx = this.lx; o.ly = this.ly; }
    const P = poseAt(this.id, this.still ? (a.item ? PULL + 20 : a.once ? Math.min(20, a.len - 1) : 20) : f, o);
    if (this.blend > 0 && this.from && !this.still) { const t = 1 - this.blend / 6; for (const k in REST) P[k] = lerp(this.from[k], P[k], ease(t)); this.blend -= 1; }
    this.pose = P; const d = render(P, o);
    if (this.dying) { this.dying.draw(d, f, P, this.dying.n / 10); if (--this.dying.n < 1) this.dying = null; }        // the fire burns down
    if (this.poof) { const { at: [x, y], n: k } = this.poof; for (let i = 0; i < 9; i++) put(d, x + Math.cos(i * .7) * (2 + k), y - 5 + Math.sin(i * .7) * (2 + k) - k, EMBER[i % 4]); if (++this.poof.n > 8) this.poof = null; }   // what he held turns to sparks
    paint(this.canvas, d); this.onframe?.(n, f);
  }
  destroy() { cancelAnimationFrame(this.raf); }
}
if (typeof module !== 'undefined') module.exports = { A, ANIMS, ITEMS, FINDS, W, H, OX, OY, FPS, total, draw, layer };
