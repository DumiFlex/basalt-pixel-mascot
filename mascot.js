/* A pixel version of the Basalt mascot. No images, no libraries: every frame is
   drawn here, one whole pixel at a time, so nothing blurs or tears.

   const rocky = new Mascot(document.querySelector('canvas'));
   rocky.play('think');            // see ANIMS for every name

   The figure is drawn on a 50 x 50 grid. The canvas is larger, so there is room
   around it for sparks and props; (0,0) of the grid sits at (OX, OY). */
const W = 100, H = 80, OX = 25, OY = 30, FLOOR = 47, FPS = 16, LOOP = 48, PULL = 14;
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
const snap = t => 1 + 2.3 * (t - 1) ** 3 + 1.3 * (t - 1) ** 2;                    // quick off the mark, a touch too far, then settled
const bump = (f, a, b, c, d) => snap(ramp(f, a, b)) * (1 - ease(ramp(f, c, d)));   // up between a and b, down between c and d
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const lerp = (a, b, t) => a + (b - a) * t;

/* ---- the pose: every number here glides from one animation to the next ---- */
const REST = {
  dx: 0, dy: 0,            // the whole figure
  by: 0, br: 0,            // body lower, body squashed by a pixel or so
  tx: 0, lx: 0, ly: 0,     // face turned, eyes looking
  hx: 0, hy: 0, tilt: 0, tipx: 0, tipy: 0,   // hat, its lean and its floppy tip
  ax: 43, ay: 39, bx: 8, bz: 38,             // free hand; staff hand when it lets go
  s0x: 6, s0y: 17, s1x: 8, s1y: 45, grip: .64,   // staff, top and bottom, and where he holds it
  l1x: 0, l1y: 0, l2x: 0, l2y: 0, toe: 0,    // feet
  crown: 0,                // crystals under the hat
  glow: 1, gem: 1, heat: 0, cold: 0,         // cracks, crystal, red hot, stone cold
};
const staff = (x = 0, y = 0, lean = 0) => ({ s0x: 6 + x + lean, s0y: 17 + y, s1x: 8 + x, s1y: 45 + y });
const gemAt = P => { const flat = Math.abs(P.s0x - P.s1x) > Math.abs(P.s0y - P.s1y), [u, v] = STAFF[P.outfit]?.tip || [0, -5]; return flat ? [P.s0x + P.dx - Math.sign(P.s0x - P.s1x) * v, P.s0y + P.dy + u] : [P.s0x + P.dx + u, P.s0y + P.dy + (P.s0y > P.s1y ? -v : v)]; };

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

/* ---- what he wears: the staff and the hat change together ---- */
const CANDY = '#d62f3f', ICE = ['#2f7fb8', '#6cc4ec', '#b9ecfb', '#ffffff'], WOOL = ['#174f58', '#227783', '#3a9da6'], SNOW = '#f7fbff', SHADE = '#b9cbe0';
const STAFF = {
  plain: { wood: WOOD, gem: GEM, top: ['..32...', '.3221..', '.32211.', '.32110.', '.22110.', 'w.110.w', 'ww.0.ww', '.wwwww.'] },
  santa: { wood: ['#b9aeb8', '#efe6e2', '#ffffff'], stripe: CANDY, gem: GEM, tip: [-4, -6], whole: (pl, g) => {
    const cane = (u, v, s) => pl(u, v, (((s + 60) / 2.6) | 0) % 2 ? CANDY : u === -1 || u === -9 ? '#d9cdd4' : '#fff8f4');
    for (let v = 0; v > -8; v--) for (let u = -1; u < 2; u++) cane(u, v, v + u);
    for (let v = -13; v < -7; v++) for (let u = -10; u < 3; u++) { const z = Math.hypot(u + 4, v + 7.5); if (z > 2.7 && z < 5.7) cane(u, v, -7.5 - 4.2 * Math.atan2(-(v + 7.5), u + 4)); }
    for (let v = -7; v < -3; v++) for (let u = -9; u < -6; u++) if (v < -4 || u === -8) cane(u, v, v + u + 9);
    [['.3.', '322', '321', '210', '.0.']].forEach(a => a.forEach((row, j) => [...row].forEach((k, i) => { if (g[k]) pl(i - 5, j - 8, g[k]); })));
    ['gg.gg', 'gGrGg', '.grg.', 'gg.gg'].forEach((row, j) => [...row].forEach((k, i) => { if (k !== '.') pl(i - 2, j - 1, { g: '#3f9b57', G: '#2c7040', r: L2 }[k]); })); } },
  frost: { wood: ['#34506e', '#5f86a8', '#a9cfe6'], gem: ICE, join: 1, tip: [0, -5], top: ['....3....', '.2..3..2.', '..2.2.2..', '...232...', '332323233', '...232...', '..1.2.1..', '.1..2..1.', '...www...'] },
  woolly: { wood: WOOD, gem: GEM, tip: [-7, -1], whole: (pl, g) => {
    for (let v = 0; v > -8; v--) for (let u = -1; u < 2; u++) pl(u, v, u < 0 ? WOOD[2] : WOOD[1]);
    for (let v = -12; v < -7; v++) for (let u = -9; u < 3; u++) { const z = Math.hypot(u + 3.5, v + 7.5); if (z > 2.4 && z < 4.9) pl(u, v, v < -10 || u < -5 ? WOOD[2] : WOOD[1]); }
    pl(-7, -7, WOOD[1]); pl(-7, -6, WOOD[0]);
    ['.ooo.', 'ooooo', 'o322o', 'o322o', 'o211o', 'o110o', 'ooooo'].forEach((row, j) => [...row].forEach((k, i) => { if (k !== '.') pl(i - 9, j - 5, k === 'o' ? '#5a3a22' : g[k]); })); } },
};
const OUTFITS = ['plain', 'santa', 'frost', 'woolly'];

/* ---- the whole figure ---- */
function figure(d, P, o) {
  ox = OX + Math.round(P.dx); oy = OY + Math.round(P.dy);
  const tone = i => mix(mix(ROCK[i], HOT[i], P.heat), '#6a6a70', P.cold * .5), R = [0, 1, 2, 3, 4].map(tone);
  const lava = P.glow <= 0 ? COLD : P.glow < 1 ? mix(COLD, L1, P.glow) : mix(L1, L2, P.glow - 1), core = P.glow < 1 ? mix(COLD, L2, P.glow) : mix(L2, WHITE, P.glow - 1);
  const r = Math.round, by = r(P.by), br = r(P.br), tx = r(P.tx), T = by + br;            // T: how far the top of the body has dropped
  const crack = (...ls) => { for (const l of ls) line(d, l, lava); for (const l of ls) put(d, ...l[l.length >> 1], core); };
  const S = [[P.s0x, P.s0y], [P.s1x, P.s1y]], flat = Math.abs(P.s0x - P.s1x) > Math.abs(P.s0y - P.s1y), side = Math.sign(P.s0x - P.s1x) || 1;

  // staff
  const pole = () => {
    const look = STAFF[o.outfit] || STAFF.plain, g = look.gem.map(c => P.gem < 1 ? mix('#5b5560', c, P.gem) : mix(c, WHITE, (P.gem - 1) * .7)), down = P.s0y > P.s1y ? -1 : 1;
    const pl = t => (u, v, c) => { if (flat) put(t, r(P.s0x) - side * v, r(P.s0y) + u, c); else put(t, r(P.s0x) + u, r(P.s0y) + down * v, c); };
    const stick = t => {
      const [[a, b], [c, e]] = S.map(p => p.map(r)); poly(t, flat ? [[a, b - 1], [a, b + 1], [c, e + 1], [c, e - 1]] : [[a - 1, b], [a + 1, b], [c + 1, e], [c - 1, e]], look.wood[1]);
      line(t, flat ? [[a, b - 1], [c, e - 1]] : [[a - 1, b], [c - 1, e]], look.wood[2]);
      if (look.stripe) { const n = Math.max(Math.abs(c - a), Math.abs(e - b)); for (let i = 0; i <= n; i++) for (const w of [-1, 0, 1]) pl2(t, lerp(a, c, i / n) + (flat ? 0 : w), lerp(b, e, i / n) + (flat ? w : 0), (((i + w + 60) / 2.6) | 0) % 2 ? look.stripe : w < 0 ? '#d9cdd4' : '#fff8f4'); }
    }, pl2 = put;
    const head = t => { const pal = { 0: g[0], 1: g[1], 2: g[2], 3: g[3], w: look.wood[1] }, up = look.top, h = up.length, w = up[0].length >> 1, q = pl(t); up.forEach((row, j) => [...row].forEach((k, i) => { if (pal[k]) q(i - w, j - h - 1 + (look.join || 0), pal[k]); })); };
    if (look.whole) part(d, t => { stick(t); look.whole(pl(t), g); }); else if (look.join) part(d, t => { stick(t); head(t); }); else { part(d, stick); part(d, head); }   // one piece, one outline
  };
  if (flat && !o.front) pole();

  // legs
  const legs = () => { for (const [x, lx, ly] of [[17, P.l1x, P.l1y], [29, P.l2x, P.l2y]]) {
    if (o.sit) { part(d, t => { ell(t, x + 2.5 + lx, 43 + ly, 3.6, 3.6, R[1]); ell(t, x + 2 + lx, 42.5 + ly, 2, 2, R[2]); }); put(d, x + 2 + lx, 42 + ly, lava); continue; }
    const a = r(lx), b = r(ly), q = r(P.toe);
    part(d, t => { poly(t, [[x + r(a / 2), 41 + by], [x + 5 + r(a / 2), 41 + by], [x + 6 + a + Math.max(0, q), 46 + b], [x - 1 + a + Math.min(0, q), 46 + b]], R[1]); line(t, [[x + r(a / 2), 42 + by], [x - 1 + a + Math.min(0, q), 45 + b]], R[3]); });
  } };
  if (!o.sit && !o.ball && !o.melt) legs();

  // body
  if (o.melt) puddle(d, o.melt, R); else if (o.ball) boulder(d, o.ball[0], R, lava, core); else {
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

  }

  // arms: shoulder, then a fist
  const arm = (x, y, u, v, light) => part(d, t => {
    u = r(u); v = r(v); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]]) line(t, [[x + i - (x < 26), y + j - 1], [u + i - 1, v + j - 1]], R[2]);
    rect(t, u - 2, v - 1, 5, 3, R[2]); rect(t, u - 1, v - 2, 3, 5, R[2]); line(t, [[u - 1, v - 2], [u + 1, v - 2]], light); put(t, r((x * 2 + u) / 3), r((y * 2 + v) / 3), lava);
  });
  if (o.front) pole();
  if (o.ball || o.melt) o.hold = 2;
  const holding = () => { if (o.hold === 2) return; if (o.hold) { const u = lerp(P.s0x, P.s1x, P.grip) + 1, v = lerp(P.s0y, P.s1y, P.grip); arm(13, 34 + by, u, v, R[4]); line(d, [[r(u) - 1, r(v)], [r(u) + 1, r(v)]], R[0]); } else arm(13, 33 + by, P.bx, P.bz, R[4]); };
  if (flat) holding();
  const raised = P.ay < 30 && !o.behindHat, free = () => { if (!o.ball && !o.melt) arm(40, 34 + by, P.ax, P.ay, R[3]); };
  if (!raised) free(); o.under?.(d);
  if (P.crown > .05) for (const [x, h, c] of [[16, 5, 0], [36, 6, 1], [21, 11, 1], [31, 9, 0], [26, 14, 2]]) { const z = h * P.crown, y = 25 + T; part(d, t => { poly(t, [[x - 2, y], [x - 2, y - z + 2], [x, y - z], [x + 2, y - z + 2], [x + 2, y]], ['#7a4fc0', '#9a6be0', '#c39bff'][c]); line(t, [[x - 1, y], [x - 1, y - z + 2]], '#ead9ff'); }); }
  o.behindHat?.(d);

  // hat
  const hatY = T + P.hy, q = ([x, y], tip = 0) => [x + P.hx + P.tilt * (22 - y) / 9 + P.tipx * tip, y + hatY + P.tilt * (x - 26) / 14 + P.tipy * tip], Q = (pts, w = []) => pts.map((p, i) => q(p, w[i]));
  if (o.outfit === 'santa') {
    const cone = Q([[11, 22], [14, 14], [19, 7], [26, 3], [33, 3], [40, 7], [44, 13], [45, 18], [41, 19], [39, 14], [36, 12], [38, 17], [41, 22]], [0, 0, .1, .2, .4, .8, 1, 1, 1, .9, .5, .1, 0]);
    part(d, t => { poly(t, cone, RED[2]); poly(t, Q([[31, 3], [40, 7], [44, 13], [45, 18], [41, 19], [39, 14], [35, 11], [38, 17], [41, 22], [33, 22], [34, 14], [31, 9]], [.4, .8, 1, 1, 1, .9, .5, .1, 0, 0, .1, .2]), RED[1]); line(t, Q([[14, 18], [17, 11], [21, 7], [26, 5]], [0, 0, .1, .2]), RED[3]); line(t, Q([[36, 12], [33, 10]], [.5, .3]), RED[0]); }, cone);
    part(d, t => { poly(t, Q([[9, 22], [43, 22], [43, 26], [9, 26]]), '#f6f1ec'); for (let i = 0; i < 7; i++) { const [x, y] = q([10.5 + i * 5.2, 24 + (i % 2) * .8]); ell(t, x, y, 3.6, 3.2, '#f6f1ec'); } for (let i = 0; i < 7; i++) { const [x, y] = q([10.5 + i * 5.2, 24 + (i % 2) * .8]); line(t, [[x - 2, y + 2], [x + 2, y + 2]], '#c6bfd0'); put(t, x + 1, y, '#e2dbe2'); } });
    const [x, y] = q([44, 20], 1); part(d, t => { ell(t, x, y, 3.7, 3.7, '#fffaf2'); line(t, [[x - 1, y + 3], [x + 2, y + 2]], '#c6bfd0'); put(t, x + 3, y + 1, '#c6bfd0'); put(t, x + 1, y - 1, '#e2dbe2'); });
  } else if (o.outfit === 'woolly') {
    const [px, py] = q([27, 3], 1); part(d, t => { ell(t, px, py, 4.6, 4.2, '#f3e3cf'); for (const [a, b] of [[-2, 1], [1, 2], [2, -1], [-1, -2], [3, 1]]) put(t, px + a, py + b, '#cfb798'); });
    for (const [x, s] of [[11, -1], [41, 1]]) { const [u, v] = q([x, 28]); part(d, t => { ell(t, u, v, 3, 4, WOOL[1]); line(t, [[u, v + 4], [u + s, v + 8]], '#f3e3cf'); }); }
    const dome = Q([[11, 22], [12, 14], [17, 8], [23, 6], [31, 6], [37, 8], [41, 14], [42, 22]]);
    part(d, t => { poly(t, dome, WOOL[1]); for (const [y, c] of [[10, '#f3e3cf'], [11, '#f3e3cf'], [14, HAT[2]], [15, HAT[2]], [16, HAT[2]]]) for (let x = 10; x < 43; x++) put(t, ...q([x, y + (y === 14 ? x % 2 : 0)]), c); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (t[y * W + x] && x - ox - P.hx > 34 + (y - oy - hatY) * .12) t[y * W + x] = mix(t[y * W + x], '#0b2a30', .32); }, dome);
    part(d, t => { poly(t, Q([[9, 20], [26, 19], [44, 20], [44, 26], [26, 25], [9, 26]]), WOOL[2]); for (let x = 10; x < 44; x += 3) line(t, Q([[x, 20], [x, 25]]), WOOL[0]); });
  } else {
    const cold = o.outfit === 'frost', brim = Q([[6, 25], [14, 21], [38, 21], [46, 25], [45, 28], [36, 26], [16, 26], [8, 28]]);
    if (cold) part(d, t => { for (const [x, h] of [[11, 4], [15, 2], [21, 3], [33, 2], [38, 4], [42, 3]]) line(t, [q([x, 27]), q([x, 27 + h])], h > 3 ? ICE[1] : ICE[2]); });
    part(d, t => { poly(t, brim, HAT[2]); poly(t, Q([[8, 27], [16, 25], [36, 25], [45, 27], [45, 28], [36, 27], [16, 27], [8, 28]]), HAT[0]); line(t, Q([[8, 24], [14, 22]]), HAT[3]); });
    const cone = Q([[12, 21], [17, 13], [22, 6], [28, 3], [33, 3], [37, 5], [41, 8], [42, 13], [39, 14], [37, 10], [34, 10], [36, 15], [40, 21]], [0, 0, .1, .3, .45, .7, 1, 1, 1, .8, .5, 0, 0]);
    part(d, t => {
      poly(t, cone, HAT[2]); poly(t, Q([[29, 3], [37, 5], [41, 8], [42, 13], [39, 14], [37, 9], [32, 9], [33, 15], [36, 21], [39, 21], [36, 10]], [.3, .7, 1, 1, 1, .8, .4, 0, 0, 0, .5]), HAT[1]);
      line(t, Q([[15, 18], [18, 12], [23, 6], [28, 4]], [0, 0, .1, .3]), HAT[3]); poly(t, Q([[13, 18], [39, 18], [40, 21], [12, 21]]), cold ? '#234a6b' : BAND);
    }, cone);
    const base = cold ? '#234a6b' : BAND, lit = cold ? ICE[2] : RUNE, rune = P.glow < 1 ? mix(base, lit, Math.max(.25, P.glow)) : mix(lit, '#fff0c0', P.glow - 1);
    [[16, 19], [17, 20], [20, 20], [21, 19], [24, 19], [25, 20], [28, 20], [29, 19], [32, 19], [33, 20]].forEach(p => put(d, ...q(p), rune));
    if (cold) {                                          // snow lies on whatever faces up
      const lay = (pts, w) => part(d, t => { for (let i = 0; i < pts.length; i++) { const [x, y, a] = pts[i], [u, v] = q([x, y], w[i]); ell(t, u, v, a, a * .62, SNOW); } for (let i = 0; i < pts.length; i++) { const [x, y, a] = pts[i], [u, v] = q([x, y], w[i]); line(t, [[u - a / 2, v + a * .5], [u + a / 2, v + a * .5]], SHADE); } });
      lay([[22, 7, 2.4], [26, 4, 3.2], [31, 3, 3.4], [36, 4, 2.6]], [.1, .2, .4, .7]); lay([[9, 24, 2.6], [13, 22, 3]], [0, 0]); lay([[38, 22, 3], [43, 24, 2.6]], [0, 0]);
    }
  }
  if (raised) free();
  if (!flat) { if (!o.front) pole(); holding(); }          // the staff is always held out in front, never tucked behind the hat
  ox = OX; oy = OY;
}

/* rolled up: the cracks and the closed eyes go round, the light stays where it is */
function boulder(d, a, R, lava, core) {
  const X = 26, Y = 34.5, at = (z, b) => [X + Math.cos(a + b) * z, Y + Math.sin(a + b) * z];
  part(d, t => { ell(t, X, Y, 13, 12.5, R[1]); ell(t, X - 1, Y - 1, 11.5, 11, R[2]); for (const b of [0, 1.7, 3.3, 4.9]) { const [x, y] = at(11, b); rect(t, x - 1, y - 1, 3, 3, R[1]); } line(t, [[X - 9, Y + 1], [X - 8, Y - 5], [X - 5, Y - 8]], R[4]); });
  for (const b of [.5, 2.4, 4.1]) { line(d, [at(12, b), at(9, b + .15), at(8, b - .2), at(5, b)], lava); put(d, ...at(8, b - .2), core); }
  for (const s of [-.42, .42]) { const [x, y] = at(6.5, -1.57 + s); rect(d, x - 1, y, 4, 1, INK); put(d, x - 1, y - 1, INK); put(d, x + 2, y - 1, INK); }
}
/* gone soft: a mound of lava with a hat on */
function puddle(d, k, R) {
  const ry = 12 - 7.2 * k, rx = 14 + 11 * k, y = 47 - ry; part(d, t => { ell(t, 26, y, rx, ry, mix(R[2], L1, k * 1.4)); ell(t, 26, y - ry * .25, rx * .8, ry * .6, mix(R[3], L2, k * 1.2)); }); const e = y + (k > .5 ? 0 : -1);
  for (const x of [20, 30]) { rect(d, x, e, 3, 1, INK); if (k < 2) { put(d, x - 1, e + 1, INK); put(d, x + 3, e + 1, INK); } } rect(d, 25, e + 3, 3, 1, INK);
}
/* things that come up through the floor: whatever is below it stays hidden */
const ground = (d, fn, y = FLOOR + OY) => { const t = layer(); fn(t); for (let i = 0; i < W * (y + 1); i++) if (t[i]) d[i] = t[i]; };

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
  cake: (d, x, y, f = 0, bites = 0, lit = 1) => { part(d, t => { rect(t, x - 6, y, 13, 1, '#a9bccf'); const w = 11 - bites * 3; if (w > 0) { rect(t, x - 5, y - 6, w, 6, '#8a4a2c'); rect(t, x - 5, y - 6, w, 2, '#ffd9e0'); rect(t, x - 5, y - 3, w, 1, L2); for (let i = 1; i < w; i += 3) put(t, x - 5 + i, y - 4, '#ffd9e0'); } if (!bites) rect(t, x, y - 10, 1, 4, '#8fe3d6'); }); if (lit && !bites) { put(d, x, y - 12, L2); put(d, x + (f % 6 < 3 ? 0 : 1), y - 13, L1); put(d, x, y - 11, GEM[3]); } },
  plate: (d, x, y) => ITEMS.cake(d, x, y, 0, 4),
  star: (d, x, y) => part(d, t => art(t, x - 4, y - 8, ['....#....', '....#....', '...###...', '#########', '.#######.', '..#####..', '..##.##..', '.##...##.'], { '#': L2 })),
  gift: (d, x, y) => part(d, t => { rect(t, x - 4, y - 7, 9, 8, '#d4531f'); rect(t, x, y - 7, 1, 8, GEM[2]); rect(t, x - 4, y - 5, 9, 1, GEM[2]); for (const i of [-2, -1, 1, 2]) put(t, x + i, y - 8 - (Math.abs(i) > 1), GEM[2]); }),
  shroom: (d, x, y) => part(d, t => { rect(t, x - 1, y - 3, 3, 4, PAPER); ell(t, x, y - 5, 5, 3.4, '#5fd0c0'); put(t, x - 2, y - 6, WHITE); put(t, x + 2, y - 5, WHITE); put(t, x, y - 7, WHITE); }),
  pebble: (d, x, y, f = 0, awake = 0) => { part(d, t => { poly(t, [[x - 3, y - 6], [x + 3, y - 6], [x + 5, y - 3], [x + 4, y], [x - 4, y], [x - 5, y - 3]], ROCK[2]); line(t, [[x - 3, y - 6], [x - 5, y - 3]], ROCK[4]); line(t, [[x + 4, y], [x + 5, y - 3]], ROCK[1]); }); put(d, x + 3, y - 1, L1); put(d, x + 2, y, L1); for (const i of [-2, 1]) if (awake) { rect(d, x + i, y - 4, 2, 2, INK); put(d, x + i, y - 4, WHITE); } else rect(d, x + i, y - 3, 2, 1, INK); },
};
const FINDS = ['shroom', 'mug', 'gift', 'pebble', 'scroll', 'marsh', 'cake', 'star'];

/* The pebble crew. (x, y) is between the feet; job is what it is busy with, hop how high it is off the ground. */
const KIDS = {
  chip: { c: ROCK, w: 5, h: 7, top: (t, x, y) => { rect(t, x - 4, y, 8, 1, HAT[2]); rect(t, x - 2, y - 3, 4, 3, HAT[2]); rect(t, x, y - 5, 2, 2, HAT[1]); } },
  moss: { c: ['#2f3a33', '#46544a', '#5f7163', '#7d9180', '#9db39f'], w: 5, h: 6, top: (t, x, y) => { rect(t, x - 4, y, 9, 2, '#5fae4a'); put(t, x - 3, y + 2, '#5fae4a'); put(t, x + 3, y + 2, '#5fae4a'); line(t, [[x, y - 1], [x, y - 3]], '#3f8038'); put(t, x - 1, y - 4, '#8fd86a'); put(t, x + 1, y - 3, '#8fd86a'); } },
  spark: { c: ['#1c1a22', '#2b2832', '#3a3643', '#514c5c', '#6b6578'], w: 4, h: 6, hot: 1, top: (t, x, y, f) => { const k = f % 6 < 3; rect(t, x - 1, y - 2, 3, 2, L1); put(t, x + (k ? 0 : 1), y - 3, L2); put(t, x + (k ? 1 : 0), y - 4, L0); } },
  geode: { c: ['#3b3150', '#544872', '#6f6194', '#8f82b4', '#b0a4d0'], w: 5, h: 6, top: (t, x, y) => { for (const [i, h, c] of [[-3, 2, '#9a6be0'], [-1, 4, '#c39bff'], [1, 3, '#9a6be0'], [3, 2, '#c39bff']]) line(t, [[x + i, y], [x + i, y - h]], c); } },
  sandy: { c: ['#6e4f34', '#94704a', '#bd9463', '#dab684', '#f0d4a8'], w: 4, h: 8, top: (t, x, y) => { rect(t, x - 3, y - 1, 7, 2, L2); rect(t, x - 4, y + 1, 9, 1, '#ee9a27'); } },
  slate: { c: ['#26384a', '#38536b', '#4d7190', '#6e95b3', '#97bcd6'], w: 6, h: 5, top: (t, x, y) => { rect(t, x - 2, y - 1, 4, 1, '#4d7190'); } },
};
const CREW = Object.keys(KIDS);
function kid(d, x, y, kind, f = 0, { job, hop = 0, face = 0, mood } = {}) {
  const { c, w, h, top, hot } = KIDS[kind]; x = Math.round(x); y = Math.round(y - hop); const step = job === 'walk' || job === 'carry' || job === 'star' ? f % 6 < 3 : 0, busy = job === 'hammer' && f % 8 < 3 ? 1 : 0, b = y - 1 + busy, up = Math.round(b - h);
  part(d, t => { rect(t, x - 3, y - (step ? 1 : 0) - (hop ? -1 : 0), 2, 1, c[1]); rect(t, x + 2, y - (step ? 0 : 1) + (hop ? 1 : 0), 2, 1, c[1]); poly(t, [[x - w + 2, up], [x + w - 2, up], [x + w, up + 3], [x + w - 1, b], [x - w + 1, b], [x - w, up + 3]], c[2]); line(t, [[x - w + 2, up], [x - w, up + 3]], c[4]); line(t, [[x + w, up + 3], [x + w - 1, b]], c[1]); top(t, x, up, f); });
  if (hot) { put(d, x - 3, b - 1, L1); put(d, x + 3, b - 2, L1); put(d, x + 2, b - 1, L2); }
  const ey = up + (h > 6 ? 4 : 3), blink = f % 41 < 2;
  for (const i of [-2, 1]) if (mood === 'happy') { put(d, x + i + face, ey, INK); put(d, x + i + 1 + face, ey, INK); put(d, x + i + face + (i < 0 ? -1 : 2), ey + 1, INK); } else if (blink) rect(d, x + i + face, ey + 1, 2, 1, INK); else { rect(d, x + i + face, ey, 2, 2, INK); put(d, x + i + face + (face > 0 ? 1 : 0), ey, WHITE); }
  const lid = up - (kind === 'slate' ? 2 : 5);
  if (job === 'star') ITEMS.star(d, x, lid - 1, f);
  if (job === 'carry') part(d, t => { rect(t, x - 3, lid - 4, 7, 4, L2); rect(t, x - 3, lid - 4, 7, 1, '#ffe9b0'); rect(t, x - 1, lid - 2, 3, 1, INK); });
  if (job === 'hammer') { const s = face < 0 ? -1 : 1, hit = f % 8 < 3; part(d, t => { line(t, hit ? [[x + s * w, b - 2], [x + s * (w + 4), b - 2]] : [[x + s * w, b - 3], [x + s * (w + 2), b - 8]], WOOD[2]); rect(t, x + s * (w + (hit ? 4 : 2)) - 1, hit ? b - 3 : b - 10, 3, hit ? 4 : 3, '#a9bccf'); }); if (hit) { put(d, x + s * (w + 6), b - 2, L2); put(d, x + s * (w + 5), b - 5 - f % 8, L1); } }
  if (job === 'read') { part(d, t => { rect(t, x - 4, b - 2, 9, 4, PAPER); }); for (let i = 0; i < 2; i++) rect(d, x - 3, b - 1 + i * 2, 3 + (f >> 2) % 4, 1, i ? '#b39a80' : L0); }
  if (job === 'think') for (let i = 0; i < 3; i++) if ((f >> 2) % 4 > i) put(d, x + w + 1 + i * 2, up - 1 - i, GEM[2]);
}

/* Fetching something out of the hat: he lifts it, reaches under, and it comes out. */
const pull = (a, k, P) => {                             // k 0 → 1 over the whole move
  const lift = bump(k, .1, .42, .62, .86), up = bump(k, .02, .4, .6, .95), out = ease(ramp(k, .3, .95)), [tx, ty] = a.at;
  Object.assign(P, { hy: P.hy - 8 * lift, tilt: P.tilt - 1.2 * lift, ax: lerp(P.ax, 42, up), ay: lerp(P.ay, 23, up) });
  return { x: lerp(33, tx, out), y: lerp(29, ty, out) - 2 * arc(out), under: k < .62, k };
};
const walkFeet = (f, v, n, lift) => { // the foot on the ground slides back exactly as fast as he moves on
  const foot = k => { k = ((k % n) + n) % n; const h = n / 2; return k < h ? [v * (h / 2 - k), 0] : [v * (-h / 2 + (k - h) * 1), -lift * arc((k - h + .5) / h)]; };
  const [a, b] = foot(f), [c, e] = foot(f + n / 2); return [a, b, c, e];
};
const gait = (f, dir, v, n, lift) => {
  const [a, b, c, e] = walkFeet(f, v, n, lift), up = (f % (n / 2)) / (n / 2);
  const swing = Math.sin(TAU * f / n), left = dir < 0;   // walking left he carries the staff well ahead, walking right it swings behind him
  return { l1x: a * dir, l1y: b, l2x: c * dir, l2y: e, toe: 2 * dir, tx: left ? -2 : 4, lx: 1.4 * dir, br: up < .3 ? 1 : 0, dy: up > .35 && up < .85 ? -1 : 0, tilt: -dir * .8, tipx: -2 * dir, tipy: up < .5 ? 0 : 1, ax: 43 - (a * dir) * .5, ay: 38, grip: .72, ...(left ? staff(-6 + swing, up < .4 ? 0 : -2, -2) : staff(-3 + swing, up < .4 ? 0 : -2, 1)) };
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
add('work', 'Writing the answer', 'Sends out tokens', { pose: f => ({ ...staff(-3 + 2 * wave(f, 2), -3 + wave(f, 4), 1 + 2 * wave(f, 2)), tx: 1, lx: 1.4, ly: -.6, mouth: 'smile', br: f % 12 < 6 ? 1 : 0, gem: 1.5, glow: 1 + .5 * (f % 12 < 3), tilt: .6 * wave(f, 2), ax: 44, ay: 35 + wave(f, 2) }), fx: (d, f, P) => { const [x, y] = gemAt(P); for (let i = 0; i < 6; i++) { const k = ((f + i * 8) % 48) / 48, u = lerp(x + 4, 62, k), v = lerp(y, -8 + (i % 3) * 6, ease(Math.min(1, k * 1.6))) - 7 * arc(Math.min(1, k * 1.3)); if (k > .02 && k < .96) part(d, t => rect(t, u, v, [4, 6, 3][i % 3], 3, [L1, L2, PAPER][i % 3])); } } });
add('scribe', 'Writing the answer', 'Writes on a scroll', { item: 'scroll', at: [47, 38], pose: f => ({ tx: 2, lx: 1.6, ly: 1, mouth: 'side', ax: 43 + 2 * wave(f, 6), ay: 36 + (f % 24) / 6, tilt: .8 }), fx: (d, f) => { part(d, t => { rect(t, 45, 27, 13, 17, PAPER); rect(t, 44, 26, 15, 2, '#c9ad7f'); rect(t, 44, 43, 15, 2, '#c9ad7f'); }); for (let i = 0; i < 5; i++) { const n = Math.max(0, Math.min([9, 8, 9, 6, 7][i], (f - i * 9) * 1.2)); if (n) rect(d, 47, 30 + i * 2.6, Math.round(n), 1, i % 3 ? '#8d7358' : L0); } } });
add('turbo', 'Writing the answer', 'Flat out', { pose: f => ({ dir: 1, ...gait(f, 1, 2, 6, 3), tipx: -3, tipy: f % 2, ...staff(-4, -3 + f % 2, 4), heat: .55, glow: 1.9, gem: 1.8, eye: 'cross', mouth: 'grin', tilt: -1 }), fx: (d, f) => { for (let i = 0; i < 7; i++) { const k = (f * 5 + i * 17) % 60; if (k < 34) rect(d, 6 - k, 20 + i * 4, 5, 1, i % 2 ? L1 : L0); } embers(d, f * 2, 12, 44, 5, 12, 6); } });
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
add('fall', 'You pick it up', 'Drops like a rock', { pose: f => ({ dy: -2, hy: -8 + wave(f, 8), tipy: -5, tilt: .8 * wave(f, 6), eye: 'wide', mouth: 'open', ax: 47 + wave(f, 8), ay: 22 + 2 * wave(f, 8, .2), l1x: -1, l1y: -1 + wave(f, 8), l2x: 1, l2y: -1 - wave(f, 8), gem: 1.4, ...staff(-3, -7), air: 1 }), fx: (d, f) => { for (let i = 0; i < 4; i++) { const k = (f * 6 + i * 13) % 40; line(d, [[8 + i * 12, 4 - k / 2], [8 + i * 12, -2 - k / 2]], '#8a8494'); } } });
add('land', 'You pick it up', 'Lands with a thud', { once: 1, len: 20, pose: f => ({ by: f < 3 ? 3 : f < 6 ? 1 : 0, br: f < 3 ? 3 : f < 5 ? 1 : f > 6 && f < 10 ? -1 : 0, hy: f < 2 ? -9 : f < 4 ? -4 : f < 7 ? 2 : 0, tipy: f < 3 ? -4 : f < 8 ? 3 : 0, dy: f > 5 && f < 10 ? -2 * arc((f - 5) / 5) : 0, l1x: f < 5 ? -2 : 0, l2x: f < 5 ? 2 : 0, glow: 2 - ramp(f, 0, 12), eye: f < 6 ? 'shut' : 'open', mouth: f < 6 ? 'flat' : 'smile' }), fx: (d, f) => { dust(d, f / 1.6, 26); if (f < 12) for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, v = 1.4 + hash(i) * 1.6, y = 46 - f * (2.6 - i * .25) + f * f * .3; if (y < 47) rect(d, 26 + s * (14 + v * f), y, 2, 2, i % 3 ? ROCK[3] : L1); } } });

// getting around
add('walk', 'Getting around', 'Strolls', { speed: 1.5, pose: (f, o) => gait(f, o.dir || 1, 1.5, 12, 3) });
add('run', 'Getting around', 'Hurries', { speed: 3, pose: (f, o) => ({ ...gait(f, o.dir || 1, 3, 8, 4), mouth: 'open' }), bg: (d, f, P, o) => { const s = o.dir || 1, k = f % 4; for (const j of [0, 4]) { const z = k + j; put(d, 26 - s * (10 + z * 3), 46 - z / 2, z < 4 ? '#8a8494' : '#5d5967'); put(d, 26 - s * (12 + z * 3), 47 - z / 3, '#6b6675'); } } });
add('fly', 'Getting around', 'Rides the staff', { pose: (f, o) => { const s = o.dir || 1; return { air: 1, hold: 0, dy: -8 + 1.6 * wave(f, 2), s0x: 26 + 21 * s, s0y: 44 - 1, s1x: 26 - 19 * s, s1y: 45, l1x: -s, l1y: 2 + (f % 16 < 8 ? 0 : 1), l2x: -s, l2y: 2 + (f % 16 < 8 ? 1 : 0), toe: s, tx: 3 * s, lx: 1.4 * s, bx: s > 0 ? 14 : 10, bz: 42, ax: s > 0 ? 42 : 38, ay: 42, tipx: -4 * s, tipy: wave(f, 4), tilt: -s, gem: 1.7, mouth: 'grin' }; }, bg: (d, f, P, o) => { const s = o.dir || 1; for (let i = 0; i < 9; i++) { const k = (f * 2 + i * 5) % 45; if (k < 22) put(d, 26 - 20 * s - s * k * .8, 45 + P.dy + (hash(i) - .5) * (3 + k / 3), k > 14 ? L0 : EMBER[i % 3]); } } });
add('carry', 'Bringing you things', 'Brings you something', { speed: 3, pose: (f, o) => ({ ...gait(f, o.dir || 1, 3, 8, 3), ax: 46, ay: 25, mouth: 'smile', eye: 'open' }), fx: (d, f, P, o) => ITEMS[o.item || FINDS[Math.floor(f / 48 * 5) % 5]](d, 46 + P.dx, 21 + P.dy + (f % 6 < 3 ? 0 : -1), f) });
add('give', 'Bringing you things', 'Puts it down for you', { once: 1, len: 30, pose: f => { const k = bump(f, 2, 12, 15, 24); return { ax: lerp(46, 44, k), ay: f < 15 ? lerp(25, 43, k) : lerp(39, 43, k), by: 2 * k, tx: 2 * k, lx: 1.4 * k, ly: k, eye: f > 18 ? 'happy' : 'open', mouth: 'smile' }; }, fx: (d, f, P, o) => { const k = ease(ramp(f, 2, 12)); ITEMS[o.item || 'gift'](d, lerp(46, 50, k), lerp(21, 47, k), f); } });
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

// working with subagents: the pebble crew
const TEAM = [[-11, 'moss', 'hammer', 1], [51, 'chip', 'read', 0], [62, 'spark', 'hammer', -1], [-1, 'geode', 'think', 0]];
add('call', 'Using subagents', 'Calls the pebble crew', { once: 1, len: 56, pose: f => { const hit = [8, 20].find(s => f >= s - 4 && f < s + 4), k = hit === undefined ? 0 : f - hit; return { ...staff(0, hit === undefined ? 0 : k < 0 ? -5 : k < 1 ? 1 : 0), br: hit !== undefined && k >= 0 && k < 3 ? 1 : 0, lx: f > 24 ? (f % 16 < 8 ? 1.4 : -1.4) : 0, ly: f > 24 ? .6 : 0, mouth: f > 26 ? 'grin' : 'flat', eye: f > 42 ? 'happy' : 'open', ax: f > 24 ? 46 : 43, ay: f > 24 ? 28 : 39, gem: 1 + (hit !== undefined && k >= 0 ? .9 : 0) }; }, bg: (d, f) => TEAM.forEach(([x, n], i) => { const s = 22 + i * 5, k = snap(ramp(f, s, s + 6)), j = f - s - 6; if (k > .02) ground(d, t => kid(t, x, FLOOR + 14 * (1 - k), n, f, { hop: j > 0 && j < 7 ? 5 * arc(j / 7) : 0, mood: j > 0 ? 'happy' : 0 })); if (f - s < 6 && f > s) dust(d, f - s, x); }), fx: (d, f) => { dust(d, f - 8, 8); dust(d, f - 20, 8); } });
add('crew', 'Using subagents', 'Runs the crew', { pose: f => { const s = wave(f, 2); return { ...staff(-1 + 2 * s, -3 - 2 * Math.abs(s), 3 * s), lx: f < 24 ? -1.4 : 1.4, ly: .8, tx: f < 24 ? -2 : 2, ax: f < 24 ? 42 : 47, ay: f < 24 ? 38 : 31 + 2 * wave(f, 6), tilt: f < 24 ? -.7 : .7, br: f % 12 < 5 ? 1 : 0, gem: 1.6, glow: 1.3, mouth: f % 24 < 12 ? 'open' : 'smile' }; }, bg: (d, f) => TEAM.forEach(([x, n, job, face], i) => kid(d, x, FLOOR, n, f + i * 5, { job, face, hop: job === 'think' && f % 24 < 6 ? 3 * arc(f % 24 / 6) : 0 })) });
add('thanks', 'Using subagents', 'Thanks the crew', { once: 1, len: 60, pose: f => ({ dy: f < 40 ? -3 * arc(f % 10 / 10) : 0, br: f < 40 && f % 10 > 7 ? 1 : 0, ax: 47, ay: f < 42 ? 23 + 2 * wave(f, 5) : 39, eye: 'happy', mouth: 'grin', blush: 2, gem: 1.5, glow: 1.4 }), bg: (d, f) => ground(d, t => TEAM.forEach(([x, n], i) => { const k = (f + i * 3) % 9, away = ease(ramp(f, 46 + i * 2, 54 + i * 2)) * 16; kid(t, x, FLOOR + away, n, f, { hop: away ? 0 : 6 * arc(k / 9), mood: 'happy' }); })), fx: (d, f) => { TEAM.forEach(([x], i) => { const k = f - 6 - i * 7; if (k > 0 && k < 18) heart(d, x + 1, 32 - k * .8, i % 2 ? L2 : L1); }); } });

// with the things it brings
add('take', 'Bringing you things', 'Picks it up', { once: 1, len: 22, pose: f => { const k = bump(f, 1, 6, 9, 16), up = ease(ramp(f, 9, 17)); return { by: 2 * k, tx: 2, lx: 1.4, ly: f < 10 ? 1 : 0, ax: lerp(44 + k, 45, up), ay: f < 9 ? lerp(39, 44, k) : lerp(44, 38, up), mouth: 'smile', eye: f > 15 ? 'happy' : 'open' }; }, fx: (d, f, P, o) => { const u = ease(ramp(f, 9, 17)); ITEMS[o.item || 'shroom'](d, lerp(50, 47, u), lerp(47, 38, u), f); } });
add('eat', 'Bringing you things', 'Eats a mushroom', { once: 1, len: 60, pose: f => { const bite = [12, 22, 32].some(s => f >= s && f < s + 4), k = bump(f, 2, 9, 36, 42), chew = f > 11 && f < 48 && !bite; return { ax: lerp(45, 35, k), ay: lerp(37, 41, k), tx: 1, ly: f < 40 ? .6 : 0, br: chew && f % 4 < 2 ? 1 : 0, mouth: f < 12 || bite ? 'open' : f < 48 ? (f % 4 < 2 ? 'flat' : 'dot') : 'grin', eye: f > 14 && f < 58 ? 'happy' : 'open', blush: f > 14 ? 2 : 0, glow: 1 + .8 * ramp(f, 40, 56), gem: 1 + .6 * ramp(f, 40, 56), hy: f > 46 && f < 52 ? -3 * arc((f - 46) / 6) : 0 }; }, fx: (d, f, P) => { const n = [12, 22, 32].filter(s => f >= s).length, x = P.ax + 1, y = P.ay + 1; if (n < 3) { const t = layer(); ITEMS.shroom(t, x, y); const cut = x + OX - 6 + n * 4; for (let i = 0; i < t.length; i++) if (t[i] && i % W >= cut) d[i] = t[i]; } for (const s of [12, 22, 32]) { const k = f - s; if (k >= 0 && k < 8) for (let i = 0; i < 4; i++) put(d, 31 + (hash(i + s) - .5) * 3 * k, 39 + k * k * .12 - k * .6, i % 2 ? '#5fd0c0' : PAPER); } if (f > 46) for (let i = 0; i < 6; i++) { const k = (f + i * 4) % 14; line(d, [[8 + i * 7, 46 - k * 2], [8 + i * 7, 43 - k * 2]], i % 2 ? '#5fd0c0' : GEM[2]); } } });
add('toss', 'Bringing you things', 'Throws a star into the sky', { once: 1, len: 40, pose: f => { const wind = bump(f, 2, 10, 11, 14), up = bump(f, 11, 14, 24, 32); return { by: 2 * wind, br: wind - up, ax: lerp(lerp(45, 47, wind), 46, up), ay: 38 + 5 * wind - 18 * up, dy: -3 * up, ly: f > 12 && f < 34 ? -1 : 0, lx: .5, mouth: f > 12 ? 'grin' : 'flat', eye: f > 30 ? 'happy' : 'open' }; }, fx: (d, f, P) => { if (f < 13) ITEMS.star(d, P.ax + 1, P.ay + P.dy - 2); else { const k = f - 13, y = 16 - k * 5; if (y < -12) { if (y > -40) star(d, 47, -20, y > -30 ? 2 : 1, L2); } else { ITEMS.star(d, 47, y); for (let i = 1; i < 5; i++) put(d, 47 + (i % 2), y + i * 4, i > 2 ? L1 : L2); } } } });
add('unwrap', 'Bringing you things', 'Opens a present', { once: 1, len: 56, pose: f => ({ tx: 2, lx: 1.5, ly: f < 24 ? 1 : 0, ax: f > 6 && f < 22 ? 46 + (f % 4 < 2 ? 1 : 0) : f > 23 && f < 48 ? 46 : 44, ay: f > 6 && f < 22 ? 40 : f > 23 && f < 48 ? 26 : 38, by: f > 4 && f < 22 ? 1 : 0, br: f > 22 && f < 26 ? -2 : 0, hy: f > 22 && f < 32 ? -6 * arc((f - 22) / 10) : 0, eye: f > 21 && f < 32 ? 'wide' : f > 32 ? 'happy' : 'open', mouth: f > 21 && f < 32 ? 'o' : f > 32 ? 'grin' : 'smile', blush: f > 32 ? 2 : 0 }), fx: (d, f) => { const gone = ease(ramp(f, 42, 52)) * 11; if (f < 22) ITEMS.gift(d, 51 + (f > 14 ? f % 2 : 0), 47); else ground(d, t => { part(t, l => { rect(l, 47, 42 + gone, 9, 6, '#d4531f'); rect(l, 51, 42 + gone, 1, 6, GEM[2]); }); const k = f - 22; if (k < 14) part(t, l => { rect(l, 46 + k * 1.2, 38 - k * 3 + k * k * .22, 11, 2, '#f07a35'); }); }); confetti(d, f, 51, 32, 23, '#5fd0c0'); confetti(d, f, 48, 22, 29, L1); } });

// being a rock
add('roll', 'Being a rock', 'Rolls along', { speed: TAU * 12.5 / 24, pose: (f, o) => { const s = o.dir || 1, a = TAU * f / 24; return { ball: [a * s], dy: f % 6 < 2 ? -1 : 0, hy: -3 - (f % 12 < 6 ? 1 : 0), tilt: -.8 * s, tipx: -3 * s, tipy: wave(f, 4), ...staff(s < 0 ? -7 : -5, -4 + wave(f, 2)), gem: 1.5 }; }, bg: (d, f, P, o) => { const s = o.dir || 1; for (let i = 0; i < 5; i++) { const k = (f + i * 3) % 15; put(d, 26 - s * (12 + k * 2), 46 - arc(k / 15) * 5, i % 2 ? '#8a8494' : L1); } } });
add('slam', 'Being a rock', 'Shakes the ground', { once: 1, len: 60, pose: f => { const up = ease(ramp(f, 8, 16)), fall = ramp(f, 20, 23) ** 2, hit = f >= 23; return { by: f < 8 ? 2 * ease(ramp(f, 1, 6)) : hit && f < 28 ? 3 : 0, br: f < 8 ? 2 * ease(ramp(f, 1, 6)) : f < 23 ? -1 : f < 28 ? 3 : f < 31 ? 1 : 0, dy: hit ? 0 : -15 * up * (1 - fall), air: f > 9 && !hit ? 1 : 0, hy: f > 20 && f < 25 ? -7 : f < 30 && hit ? 2 : 0, l1x: hit && f < 30 ? -2 : 0, l2x: hit && f < 30 ? 2 : 0, ax: 46, ay: f > 8 && !hit ? 24 : 40, ...staff(-2, f > 8 && !hit ? -4 : 0), eye: f > 6 && f < 30 ? 'cross' : f > 34 ? 'happy' : 'open', mouth: f > 34 ? 'grin' : 'flat', glow: hit ? 2 - ramp(f, 30, 50) : 1.3, gem: hit ? 1.8 - .8 * ramp(f, 30, 50) : 1 }; }, bg: (d, f) => ground(d, t => [[-3, 9], [-10, 14], [-15, 7], [55, 9], [61, 15], [67, 8]].forEach(([x, h], i) => { const s = 23 + (i % 3) * 2, k = snap(ramp(f, s, s + 4)) * (1 - ease(ramp(f, 44, 54))); if (k > .05) hexRock(t, x, FLOOR, 2, f < s + 10 ? L1 : ROCK[4], Math.round(h * k), 1); })), fx: (d, f) => { dust(d, f - 23, 26); if (f > 22 && f < 36) embers(d, f, 26, 46, 8, 20, 22, 14); } });
add('sneeze', 'Being a rock', 'Sneezes sparks', { once: 1, len: 50, pose: f => { const w = f < 20 ? ease(ramp(f, 3, 18)) : 0, out = f >= 20 && f < 26; return { br: out ? 3 : -2 * w - (f > 9 && f < 13 ? -1 : 0), by: out ? 1 : 0, tilt: 1.4 * w - (out ? 1.6 : 0), hy: -2 * w - (f > 19 && f < 34 ? 11 * arc(ramp(f, 19, 34)) : 0), tx: out ? 2 : 0, eye: f > 4 && f < 27 ? 'shut' : f < 32 ? 'wide' : 'open', mouth: out ? 'open' : f < 20 && f > 5 ? 'o' : f < 36 ? 'dot' : 'smile', ax: lerp(43, 37, bump(f, 5, 12, 26, 32)), ay: 39, glow: 1 + w - (out ? 1 : 0), blush: f > 28 ? 2 : 0 }; }, fx: (d, f) => { const k = f - 20; if (k >= 0 && k < 14) for (let i = 0; i < 16; i++) { const a = -.5 + hash(i) * 1.1, z = k * (1.6 + hash(i + 40) * 1.6); const y = 38 + Math.sin(a) * z + k * k * .06; if (y < 47) put(d, 29 + Math.cos(a) * z, y, k > 9 ? L0 : EMBER[i % 4]); } } });
add('crystals', 'Being a rock', 'Shows the crystals inside', { once: 1, len: 60, pose: f => { const k = bump(f, 5, 12, 44, 52); return { hy: -15 * k, hx: 3 * k, tilt: -1.6 * k, ax: lerp(43, 45, k), ay: lerp(39, 20, k), crown: snap(ramp(f, 9, 18)) * (1 - ramp(f, 42, 46)), eye: f > 16 && f < 44 ? 'happy' : 'open', ly: f < 16 ? -1 : 0, mouth: k > .5 ? 'grin' : 'smile', gem: 1 + .6 * k }; }, fx: (d, f) => { if (f > 16 && f < 44) [[17, 18, 0], [31, 11, 7], [24, 9, 14]].forEach(([x, y, o]) => { const k = (f + o) % 20; if (k < 8) star(d, x + 1, y, k > 1 && k < 6 ? 2 : 1, '#ead9ff'); }); } });
add('cairn', 'Being a rock', 'Stacks stones', { once: 1, len: 100, pose: f => { const lift = [6, 20, 34].some(s => f >= s && f < s + 8), oops = f > 62; return { tx: 2, lx: 1.5, ly: f < 62 ? .4 : f < 76 ? 1 : 0, ...staff(lift ? 1 : 0, lift ? -4 : 0), gem: lift ? 1.8 : 1, br: [14, 28, 42].some(s => f >= s && f < s + 3) ? 1 : 0, ax: f > 52 && f < 62 ? 45 : oops && f < 88 ? 46 : 42, ay: f > 52 && f < 62 ? 33 : oops && f < 88 ? 30 : 38, eye: f > 44 && f < 54 ? 'happy' : f > 60 && f < 76 ? 'wide' : f > 80 ? 'happy' : 'open', mouth: lift ? 'flat' : f > 60 && f < 78 ? 'o' : 'smile' }; }, bg: (d, f) => ground(d, t => { const z = [[2, 4], [4, 5], [6, 6]], n = [6, 20, 34].map(s => snap(ramp(f, s, s + 8))); let y = FLOOR; for (let i = 2; i >= 0; i--) { const [w, h] = z[i], own = y + (1 - n[i]) * (h + 2); y -= h * n[i]; const k = Math.max(0, f - 60 - (2 - i) * -1), x = 56, fall = i < 2 && f > 60, u = fall ? x + (i ? 1.2 : -1.3) * Math.min(k, 6) : x, v = fall ? Math.min(FLOOR, own + k * k * .35) : own, sink = ease(ramp(f, 82, 94)) * 9; if (n[i] > .02) part(t, l => { rect(l, u - w, v - h + 1 + sink, w * 2 + 1, h - 1, ROCK[2]); rect(l, u - w + 1, v - h + sink, w * 2 - 1, 1, ROCK[4]); rect(l, u - w + 1, v + sink, w * 2 - 1, 1, ROCK[1]); put(l, u, v - 2 + sink, L1); put(l, u + 1, v - 1 + sink, L1); }); } }), fx: (d, f) => { if (f > 67 && f < 74) dust(d, f - 67, 56); } });
add('solo', 'Being a rock', 'Plays a rock solo', { pose: f => { const b = f % 8, s = Math.floor(f / 8) % 2; return { front: 1, hold: 0, s0x: 0, s0y: 32, s1x: 37, s1y: 43, bx: 7 + 3 * Math.round(wave(f, 4)), bz: 35, ax: 30, ay: b < 4 ? 38 : 44, br: b < 3 ? 1 : 0, tilt: s ? 1 : -1, hy: b < 3 ? -1 : -3, l2y: b < 4 ? -2 : 0, eye: f < 32 ? 'happy' : 'cross', mouth: f < 24 ? 'smile' : 'open', glow: b < 3 ? 1.9 : 1.2, gem: b < 3 ? 1.8 : 1.1 }; }, fx: (d, f, P) => { const [x, y] = gemAt(P); for (let i = 0; i < 3; i++) { const k = (f + i * 8) % 24; if (k < 20) art(d, 42 + i * 5 + wave(k, 4), 24 - k * 1.2, i % 2 ? ['.##', '.#.', '##.', '##.'] : ['####', '#..#', '#..#', '#.##'], { '#': k > 15 ? L0 : [L1, L2, '#5fd0c0'][i] }); } if (f % 8 < 3) line(d, [[x - 2, y - 5], [x, y - 9], [x - 3, y - 10], [x, y - 15]], GEM[2]); } });

// what only a model does
add('quantize', 'Loading a model', 'Quantizes itself', { once: 1, len: 72, pose: f => ({ eye: f > 6 && f < 12 ? 'shut' : f > 60 ? 'happy' : 'wide', mouth: f > 60 ? 'grin' : f > 10 ? 'o' : 'flat', ly: 0, br: [10, 26, 44, 56].some(s => f >= s && f < s + 3) ? 2 : 0, ax: 44, ay: f > 60 ? 28 : 38, gem: 1.4 }), post: (d, f) => { const n = f < 11 ? 1 : f < 27 ? 2 : f < 45 ? 3 : f < 57 ? 2 : 1, t = n < 2 ? d : layer(); if (n > 1) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = Math.min(W - 1, Math.floor((x - 1) / n) * n + 1 + (n >> 1)), v = Math.min(H - 1, Math.floor((y - 1) / n) * n + 1 + (n >> 1)); t[y * W + x] = d[Math.max(0, v) * W + Math.max(0, u)]; } if (f > 9 && f < 62) { const g = { 1: ['###..###', '#.#..#.#', '#.#..###', '###..#.#', '..#..###'], 2: ['###..#.#', '#.#..#.#', '#.#..###', '###....#', '..#....#'], 3: ['###..###', '#.#....#', '#.#..###', '###..#..', '..#..###'] }[n]; bubble(t, 47, 4, 14, 9, (x, y) => art(t, x + 3, y + 2, g, { '#': L0 })); } return t; } });
add('overload', 'Something failed', 'Runs out of memory', { once: 1, len: 80, pose: f => { const n = [10, 20, 30].filter(s => f >= s).length, hit = [10, 20, 30].some(s => f >= s && f < s + 3), gone = f > 47; return { by: gone ? 0 : n, br: gone ? (f < 52 ? -1 : 0) : n * .6 + (hit ? 2 : 0), dx: f > 34 && f < 47 ? (f % 4 < 2 ? 1 : -1) : 0, l1x: gone ? 0 : -n * .7, l2x: gone ? 0 : n * .7, ly: gone ? 0 : -1, eye: gone ? (f > 72 ? 'open' : 'dizzy') : n > 2 ? 'shut' : n ? 'wide' : 'open', mouth: gone ? (f > 72 ? 'smile' : 'wavy') : n > 1 ? 'wavy' : 'o', ax: 46, ay: gone ? 40 : 34 - n * 3, glow: gone ? .4 + .6 * ramp(f, 60, 78) : 1 + n * .3, tilt: f > 34 && f < 47 ? .6 * wave(f, 6) : 0 }; }, fx: (d, f, P) => { [[0, L1], [1, PAPER], [2, L2]].forEach(([i, c]) => { const s = [10, 20, 30][i], top = 3 + P.br + P.by + P.hy - i * 7; let x = 28 + P.dx, y; if (f < s - 9 || f > 66) return; if (f < s - 6) { star(d, x, -22, f - s + 9, GEM[2]); return; } if (f < s) y = lerp(-19, top, ((f - s + 6) / 6) ** 2); else if (f < 47) { y = top; x += f > 34 ? Math.round(wave(f, 6) * i) : 0; } else { const k = f - 47, v = [-2, 1.9, -1.1][i]; x += v * k; y = top - k * .8 + k * k * .22; if (y > 46) return; } part(d, t => { rect(t, x - 5, y - 6, 11, 6, c); rect(t, x - 5, y - 6, 11, 1, mix(c, WHITE, .5)); for (const j of [-3, 0, 3]) rect(t, x + j, y - 3, 2, 1, INK); }); }); if (f > 54 && f < 74) smoke(d, f, 26, 0, 2); } });
add('knock', 'Needs you', 'Knocks on the screen', { pose: f => { const k = f < 24 ? f % 12 : 99, on = k < 5; return { ax: f < 28 ? 46 : 43, ay: f < 28 ? 35 : 39, br: on ? 1 : 0, ly: 0, eye: f > 30 && f < 40 ? 'half' : 'open', mouth: f < 26 ? 'o' : 'smile', tilt: f > 28 ? 1 : 0, tx: f < 28 ? -1 : 0 }; }, fx: (d, f) => { if (f > 27) return; const k = f % 12, z = k < 5 ? 6.5 : k < 7 || k > 10 ? 5 : 3.6; part(d, t => { ell(t, 48, 34, z, z, ROCK[2]); ell(t, 47, 33, z - 1.6, z - 1.6, ROCK[3]); if (z > 4) for (const i of [-3, 0, 3]) line(t, [[48 + i, 32], [48 + i, 35]], ROCK[1]); }); if (k > 0 && k < 6) for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .4; line(d, [[48 + Math.cos(a) * (8 + k), 34 + Math.sin(a) * (8 + k)], [48 + Math.cos(a) * (10 + k), 34 + Math.sin(a) * (10 + k)]], L2); } } });
add('twirl', 'Small moments', 'Spins the staff', { once: 1, len: 44, pose: f => { const k = ease(ramp(f, 8, 32)), a = TAU * 2 * k, out = bump(f, 2, 8, 33, 40), cx = lerp(7, 2, out), cy = lerp(31, 26, out); return { s0x: cx + Math.sin(a) * (14 - out) - (1 - out), s0y: cy - Math.cos(a) * (14 - out), s1x: cx - Math.sin(a) * (14 - out) + (1 - out), s1y: cy + Math.cos(a) * (14 - out), grip: .5 + .14 * (1 - out), lx: f > 6 && f < 34 ? -1.4 : 0, eye: f > 33 ? 'happy' : 'open', mouth: f > 33 ? 'grin' : 'smile', br: f > 33 && f < 37 ? 2 : 0, ay: f > 33 ? 30 : 39, ax: 45, gem: 1.7 }; }, fx: (d, f, P) => { if (f > 9 && f < 34) { const [x, y] = gemAt(P); for (let j = 1; j < 5; j++) { const q = A.twirl.pose(f - j * .7), [u, v] = [q.s0x + (q.s0x - q.s1x) * .18, q.s0y + (q.s0y - q.s1y) * .18]; if (u < 9) put(d, u, v, [L2, L2, L1, L0][j - 1]); } if (x < 9) star(d, x, y, 1); } if (f > 33 && f < 40) flare(d, P, f - 33); } });

// surprises
add('melt', 'Surprises', 'Melts, then sets again', { once: 1, len: 80, pose: f => { const k = ease(ramp(f, 10, 28)) * (1 - ease(ramp(f, 50, 66))), top = 47 - 2 * (12 - 7.2 * k); return { melt: f > 9 && f < 67 ? Math.max(.02, k) : 0, heat: f < 10 ? .9 * ramp(f, 1, 9) : f > 66 ? .7 * (1 - ramp(f, 66, 78)) : 0, hy: f > 9 && f < 67 ? top - 23 + (k > .95 ? wave(f, 2) : 0) : 0, glow: f < 10 || f > 66 ? 1.6 : 1, eye: f < 10 ? 'wide' : f > 70 ? 'happy' : 'open', mouth: f < 10 ? 'o' : 'grin', br: f > 66 && f < 70 ? -2 : 0, gem: 1.4 }; }, fx: (d, f) => { if (f > 16 && f < 60) { embers(d, f, 26, 45, 5, 12, 18); const k = f % 14; if (k < 9) { const x = f % 28 < 14 ? 13 : 38; k < 7 ? part(d, t => ell(t, x, 45, k / 3, k / 3, L2)) : star(d, x, 43, 1); } } if (f > 58 && f < 78) smoke(d, f, 48, 30, 2); } });
add('dragon', 'Surprises', 'Something lives in the hat', { once: 1, len: 92, pose: f => { const k = bump(f, 14, 22, 70, 78); return { hy: f < 14 ? (f % 4 < 2 && f > 3 ? -2 : 0) : -17 * k, tilt: 1.2 * k, ly: -1, eye: f > 14 && f < 26 ? 'wide' : f > 56 ? 'happy' : 'open', mouth: f < 50 ? 'o' : 'grin', ax: 45, ay: f > 50 && f < 68 ? 28 : 38, br: f > 77 && f < 80 ? 2 : 0 }; }, under: (d, f) => { const k = snap(ramp(f, 16, 24)) * (1 - ease(ramp(f, 66, 74))); if (k < .05) return; const y = 26 - 13 * k, s = f < 36 ? -1 : 1, x = 26 + (f > 30 && f < 42 ? 0 : s), G = ['#2f7f62', '#49b184', '#8fe0b0']; const t = layer(); part(t, l => { rect(l, x - 3, y + 5, 7, 14, G[1]); rect(l, x - 1, y + 6, 4, 12, '#f0e2b0'); ell(l, x, y + 2, 5, 4, G[1]); rect(l, x + (s > 0 ? 2 : -7), y + 2, 6, 4, G[1]); line(l, [[x - 3, y - 2], [x - 4, y - 5]], '#f0e2b0'); line(l, [[x + 3, y - 2], [x + 4, y - 5]], '#f0e2b0'); rect(l, x - 3, y - 1, 5, 1, G[2]); }); rect(t, x + s, y + 1, 2, 2, INK); put(t, x + s, y + 1, WHITE); put(t, x + s * 7, y + 3, G[0]); const cut = 26 + oy; for (let i = 0; i < W * cut; i++) if (t[i]) d[i] = t[i]; }, fx: (d, f) => { if (f > 46 && f < 62) { const k = f - 46; for (let i = 0; i < 18; i++) { const z = (k * 2.2 + i * 1.7) % 22; if (z > k * 3) continue; put(d, 35 + z, 17 + (hash(i) - .5) * z * .7 - z * .12, z > 15 ? L0 : EMBER[i % 3]); put(d, 36 + z, 17 + (hash(i + 7) - .5) * z * .6 - z * .12, z > 13 ? L1 : GEM[2]); } } if (f > 61 && f < 70) smoke(d, f, 48, 14, 1); } });
add('scarves', 'Surprises', 'The endless scarf trick', { once: 1, len: 96, pose: f => { const tug = f > 10 && f < 62 ? (f - 10) % 13 / 13 : 0, out = f > 10 && f < 62, back = f > 72 && f < 84; return { hy: out || f < 80 && f > 9 ? -4 - (out && tug < .3 ? 2 : 0) : 0, tilt: f > 9 && f < 80 ? -.8 : 0, ax: out ? lerp(43, 53, ease(tug)) : f < 72 && f > 60 ? 52 : back ? 46 : 43, ay: out ? lerp(26, 38, ease(tug)) : f < 72 && f > 60 ? 30 : back ? 30 : 39, lx: f > 8 && f < 84 ? 1.5 : 0, ly: f < 62 ? 0 : 1, eye: f > 62 && f < 72 ? 'happy' : back ? 'wide' : f > 86 ? 'happy' : 'open', mouth: f > 50 && f < 72 ? 'grin' : back ? 'o' : 'smile', br: f > 83 && f < 87 ? 2 : 0 }; }, fx: (d, f) => { const n = f < 12 ? 0 : f < 62 ? Math.floor((f - 10) / 3) : f < 72 ? 17 : Math.max(0, 17 - (f - 72) * 1.7), C = [CANDY, L2, '#3f9b57', '#6cc4ec', '#9a6be0']; for (let i = 0; i < n; i++) { const k = i / 6, at = i => { const k = i / 6; if (k < 1) return [40 + 13 * k, 25 + 9 * k + 5 * arc(k)]; const m = i - 6; if (m < 3) return [53 + m * .7, 35 + m * 3.3]; const q = m - 3, row = q / 4 | 0, c = q % 4; return [row % 2 ? 63 - c * 4 : 51 + c * 4, 44 - row * 3]; }; const a = at(i), b = at(i + 1), c = C[(i + (f < 62 ? 60 - n : 0)) % 5]; part(d, t => { for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]]) line(t, [[a[0] + u, a[1] + v], [b[0] + u, b[1] + v]], v ? mix(c, INK, .18) : c); }); } } });
add('cake', 'Surprises', 'Has cake', { once: 1, item: 'cake', back: 'plate', at: [48, 38], len: 90, pose: f => { const blow = f > 12 && f < 24, bite = [38, 50, 62].some(s => f >= s && f < s + 5); return { ax: 48 - (bite ? 6 : 0), ay: 39, tx: 2, lx: 1.4, ly: .4, br: f < 13 ? -2 * ramp(f, 4, 12) : blow ? 1 : f > 36 && f < 74 && f % 4 < 2 ? 1 : 0, eye: f > 6 && f < 13 ? 'shut' : f > 26 && f < 36 || f > 40 ? 'happy' : 'open', mouth: blow ? 'o' : bite ? 'open' : f > 26 && f < 36 ? 'grin' : f > 40 && f < 72 ? (f % 4 < 2 ? 'flat' : 'dot') : 'smile', blush: f > 26 ? 2 : 0 }; }, fx: (d, f, P) => { const n = [40, 52, 64].filter(s => f >= s).length + (f > 64 ? 1 : 0), x = P.ax + 3, y = P.ay - 2; ITEMS.cake(d, x, y, f, n, f < 18); if (f > 13 && f < 19) for (let i = 0; i < 3; i++) put(d, 36 + (f - 13) * 2 + i * 2, 32 - i, '#a9bccf'); if (f > 18 && f < 34) smoke(d, f, x, y - 12, 1); if (f > 25) confetti(d, f, 16, 4, 26, L1); if (f > 29) confetti(d, f, 42, -4, 30, '#5fd0c0'); } });
add('bubble', 'Surprises', 'Blows a lava bubble', { once: 1, len: 74, pose: f => { const p = f > 47 && f < 60; return { eye: f < 40 ? 'half' : f < 48 ? 'wide' : p ? 'shut' : f > 62 ? 'happy' : 'open', mouth: f < 8 ? (f % 4 < 2 ? 'flat' : 'dot') : 'dot', br: f < 48 ? -1.5 * ramp(f, 10, 46) : f < 51 ? 3 : 0, hy: f > 47 && f < 58 ? -8 * arc((f - 47) / 11) : 0, lx: 0, ly: f < 48 ? .6 : 0, ax: f > 60 && f < 70 ? 36 : 43, ay: f > 60 && f < 70 ? 37 : 39 }; }, fx: (d, f) => { if (f > 9 && f < 48) { const z = 1.5 + 9 * ease(ramp(f, 9, 44)) + .5 * wave(f, 6), y = 36 + z * .2; part(d, t => { ell(t, 27, y, z, z, L1); ell(t, 27 - z * .1, y - z * .1, z * .8, z * .8, '#ff8f45'); if (z > 4) rect(t, 27 - z * .5, y - z * .55, 2, 2, GEM[3]); }); } if (f > 47 && f < 58) { const k = f - 47; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; rect(d, 27 + Math.cos(a) * (8 + k * 2), Math.min(46, 40 + Math.sin(a) * (7 + k) + k * k * .1), 2, 1, i % 2 ? L1 : L2); } } if (f > 47 && f < 66) for (const [x, y, w] of [[19, 36, 5], [30, 34, 6], [24, 39, 7], [34, 38, 3]]) rect(d, x, y + Math.max(0, f - 56) * .5, w * (1 - ramp(f, 58, 66)), 2, L1); } });
add('pushups', 'Being a rock', 'Does press-ups', { pose: f => { const k = .5 - .5 * Math.cos(TAU * f / 16), last = f > 32; return { hold: 0, by: 3 - 2 * k, dy: -4 * k, ax: 46, ay: 46 + 4 * k, bx: 6, bz: 46 + 4 * k, l1x: -3, l2x: 3, l1y: 4 * k, l2y: 4 * k, ...staff(-9, 4 * k), eye: last ? 'cross' : k > .5 ? 'open' : 'shut', mouth: k > .6 ? 'grin' : 'flat', heat: .15 + f / 48 * .3, glow: 1 + k * .8, air: 0 }; }, fx: (d, f) => { const n = Math.floor(f / 16); bubble(d, 48, 2, 9, 9, (x, y) => art(d, x + 3, y + 2, [['.#.', '##.', '.#.', '.#.', '###'], ['###', '..#', '###', '#..', '###'], ['###', '..#', '.##', '..#', '###']][n], { '#': L0 })); if (f % 16 < 8) { put(d, 12, 30 - f % 16, '#8fd4ee'); put(d, 41, 29 - f % 16, '#8fd4ee'); } } });
add('guess', 'Writing the answer', 'Guesses ahead', { once: 1, len: 84, pose: f => { const a = ease(ramp(f, 24, 30)), b = ease(ramp(f, 72, 80)); return { dx: 18 * (a - b), lx: f < 30 ? 1.5 : f < 62 ? -1.5 : -1, tx: f < 30 ? 2 : f < 62 ? -2 : 0, eye: f > 30 && f < 40 || f > 80 ? 'happy' : f > 58 && f < 68 ? 'half' : 'open', mouth: f > 18 && f < 40 ? 'grin' : f > 56 && f < 70 ? 'side' : 'smile', br: f > 29 && f < 33 ? 2 : 0, gem: 1.6, glow: 1.3, ...staff(0, f % 12 < 6 ? -1 : 0), ay: f > 56 && f < 68 ? 32 : 39 }; }, post: (d, f) => { const ghost = (by, c, n) => { const t = [...d]; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = x - by, i = y * W + x; if (u < 0 || u >= W || t[i] || !d[y * W + u] || y > FLOOR + OY || (d[y * W + u] === INK ? n > 2 && (x + y) % 2 : (x + y) % 2 || x % n)) continue; t[i] = d[y * W + u] === INK ? c : mix(c, INK, .45); } return t; }; if (f > 5 && f < 26) { const t = ghost(18, L2, f < 9 ? 3 : 2); if (f > 14) art(t, 56, -4, ['......#', '.....##', '#...##.', '##.##..', '.###...', '..#....'], { '#': '#5fd07a' }); return t; } if (f > 42 && f < 62) { const t = ghost(-22, f > 52 ? CANDY : L2, f < 46 || f > 56 ? 3 : 2); if (f > 50) art(t, 4, -4, ['##..##', '.####.', '..##..', '.####.', '##..##'], { '#': CANDY }); return t; } return d; } });
add('gauge', 'Writing the answer', 'Counts the tokens', { pose: f => { const k = f < 36 ? ramp(f, 0, 30) : 1 - ramp(f, 38, 47); return { ...staff(-2, -2 - (f % 4 < 2 ? 2 * k : 0), 1), lx: 1.5, ly: -.5, tx: 1, heat: .5 * k, glow: 1 + k, gem: 1 + k, br: f % 6 < 3 ? 1 : 0, dx: k > .9 && f % 2 ? 1 : 0, eye: k > .9 ? 'wide' : 'open', mouth: k > .6 ? 'grin' : 'smile', ax: 45, ay: 36 }; }, fx: (d, f) => { const k = Math.min(1, (f < 36 ? ramp(f, 0, 30) : 1 - ramp(f, 38, 47)) + (f > 28 && f < 38 ? (f % 2) * .06 : 0)); part(d, t => { ell(t, 62, 16, 10, 10, PAPER); rect(t, 52, 20, 21, 8, '#c9ad7f'); }); for (let i = 0; i <= 12; i++) { const a = Math.PI * (1 + i / 12); rect(d, 62 + Math.cos(a) * 8, 17 + Math.sin(a) * 8, 1, 1, i > 9 ? CANDY : i > 6 ? L1 : '#5fae4a'); } const a = Math.PI * (1 + k); line(d, [[62, 17], [62 + Math.cos(a) * 6, 17 + Math.sin(a) * 6]], INK); rect(d, 61, 16, 3, 2, INK); for (let i = 0; i < 5; i++) rect(d, 54 + i * 4, 22, 3, 4, i < k * 5 ? L1 : '#8d7358'); } });

// in winter
const flake = (d, x, y, n) => { const c = '#dff5ff'; if (n > 0) art(d, x - 3, y - 3, n > 1 ? ['...#...', '.#.#.#.', '..###..', '###.###', '..###..', '.#.#.#.', '...#...'] : ['.......', '...#...', '..#.#..', '.#.#.#.', '..#.#..', '...#...', '.......'], { '#': c }); };
add('flake', 'In winter', 'Catches a snowflake', { once: 1, len: 72, pose: f => ({ ax: 47, ay: 39 - 7 * bump(f, 6, 14, 48, 56), lx: f < 30 ? 1.5 : 1.2, ly: f < 24 ? -1 : f < 46 ? .3 : 0, tx: 2 * bump(f, 2, 8, 50, 58), eye: f > 26 && f < 34 ? 'happy' : f > 40 && f < 52 ? 'wide' : f > 58 ? 'happy' : 'open', mouth: f > 40 && f < 54 ? 'o' : 'smile', glow: 1 + .4 * bump(f, 30, 38, 44, 54) }), fx: (d, f) => { if (f < 28) flake(d, 48 + Math.sin(f / 4) * 5 * (1 - f / 28), lerp(-22, 27, f / 28), f < 3 ? 0 : f < 6 ? 1 : 2); else if (f < 42) flake(d, 48, 27, f < 36 ? 2 : 1); if (f > 38 && f < 60) smoke(d, f, 48, 27, 2); if (f > 41 && f < 50) put(d, 48, 30 + (f - 41) * 1.8, ICE[1]); } });
add('snowman', 'In winter', 'Builds a snowman', { once: 1, len: 132, pose: f => { const cast = f > 4 && f < 46, melt = f > 74 && f < 104; return { tx: 2, lx: 1.5, ly: melt ? 1 : .3, ...staff(cast ? 2 : 0, cast ? -4 + Math.round(wave(f, 6)) : 0, cast ? 3 : 0), gem: cast ? 1.8 : 1, glow: cast ? .6 : melt ? 1.8 : 1, ax: f > 46 && f < 58 ? 47 : f > 58 && f < 74 ? 46 : 43, ay: f > 46 && f < 58 ? 30 : f > 58 && f < 74 ? 26 : 39, eye: f > 58 && f < 74 ? 'happy' : f > 76 && f < 96 ? 'wide' : f > 114 ? 'happy' : 'open', mouth: cast ? 'flat' : f > 58 && f < 74 ? 'grin' : f > 76 && f < 110 ? 'o' : 'smile', br: f > 58 && f < 74 && f % 8 < 4 ? 1 : 0, blush: f > 114 ? 2 : 0 }; }, bg: (d, f) => ground(d, t => { const a = snap(ramp(f, 12, 26)), b = snap(ramp(f, 26, 40)), m = ease(ramp(f, 76, 106)), pool = m * (1 - ease(ramp(f, 114, 128))); if (pool > .1) { ell(t, 57, 47, 8 * pool, 1.6, ICE[1]); ell(t, 56, 47, 5 * pool, .8, ICE[2]); } const r1 = 6 * a * (1 - m), r2 = 4.4 * b * (1 - m), y1 = 47 - r1, y2 = 47 - 2 * r1 - r2 + 1; if (r1 > .8) part(t, l => { ell(l, 57, y1, r1, r1, SNOW); ell(l, 58.5, y1 + 1, r1 * .6, r1 * .6, '#dbe8f4'); }); if (r2 > .8) { part(t, l => ell(l, 57, y2, r2, r2, SNOW)); if (f > 46) { const y = Math.round(y2); if (r2 > 2) { put(t, 55, y - 1, INK); put(t, 58, y - 1, INK); } rect(t, 52, y + 1, 4, 1, L1); part(t, l => { rect(l, 53, y2 - r2 - 1, 9, 1, HAT[2]); rect(l, 55, y2 - r2 - 4, 5, 3, HAT[2]); rect(l, 57, y2 - r2 - 6, 3, 2, HAT[1]); }); } } else if (m > .8) part(t, l => { const s = 7 * ease(ramp(f, 116, 128)); rect(l, 53, 46 + s, 9, 1, HAT[2]); rect(l, 55, 43 + s, 5, 3, HAT[2]); rect(l, 57, 41 + s, 3, 2, HAT[1]); }); }), fx: (d, f, P) => { if (f > 6 && f < 44) { const [x, y] = gemAt(P); for (let i = 0; i < 6; i++) { const k = ((f + i * 3) % 18) / 18; put(d, lerp(x, 57, k), lerp(y, 40, k) - 14 * arc(k), i % 2 ? WHITE : ICE[2]); } } if (f > 46 && f < 52) star(d, 57, 30, 2); if (f > 80 && f < 104) smoke(d, f, 57, 34, 2); } });

add('snowball', 'In winter', 'Throws a snowball at you', { once: 1, len: 76, pose: f => { const w = bump(f, 14, 22, 23, 26); return { ax: lerp(45, 50, w), ay: f < 14 ? 38 : f < 23 ? lerp(38, 24, w) : f < 30 ? 40 : f > 40 && f < 66 ? 36 : 39, tilt: w - (f > 22 && f < 30 ? 1 : 0), br: f > 22 && f < 27 ? 2 : f > 44 && f % 6 < 3 ? 1 : 0, eye: f > 10 && f < 23 ? 'half' : f > 32 ? 'happy' : 'open', mouth: f > 10 && f < 23 ? 'side' : f > 30 ? 'grin' : 'smile', gem: f < 14 ? 1.7 : 1, blush: f > 40 ? 2 : 0 }; }, fx: (d, f, P) => { if (f < 14) { const [x, y] = gemAt(P); for (let i = 0; i < 6; i++) { const k = ((f + i * 2.3) % 14) / 14; put(d, lerp(x, 47, k), lerp(y, 35, k) - 12 * arc(k), i % 2 ? WHITE : ICE[2]); } } const ball = (x, y, z) => part(d, t => { ell(t, x, y, z, z, SNOW); ell(t, x + z * .25, y + z * .25, z * .6, z * .6, '#dbe8f4'); }); if (f > 3 && f < 24) ball(P.ax + 1, P.ay - 3, Math.min(3.4, f / 3)); else if (f > 23 && f < 31) { const k = (f - 23) / 7; ball(lerp(50, 27, k), lerp(24, 12, k), 3.4 + 15 * k * k); } else if (f > 30 && f < 66) { const s = ease(ramp(f, 40, 66)), y = 12 + 24 * s; for (const [u, v, z] of [[0, 0, 15], [-14, -6, 6], [13, -9, 7], [-11, 10, 7], [15, 7, 5], [2, -16, 5], [-20, 4, 3], [22, -2, 3]]) { const q = z * (1 - s) * (f < 33 ? 1.1 : 1); if (q > .6) { ell(d, 27 + u, y + v, q, q, SNOW); ell(d, 27 + u + q * .3, y + v + q * .3, q * .5, q * .5, '#dbe8f4'); } } for (const [u, l] of [[-9, 14], [3, 20], [12, 11]]) if (s > .05 && s < .8) rect(d, 27 + u, y + 6, 2, Math.min(40 - y, l * s * 1.6), '#c9def0'); } } });
add('lights', 'In winter', 'Puts up fairy lights', { once: 1, len: 100, pose: f => { const on = f > 44 && f < 84; return { ...staff(-1, f < 40 ? -3 - (f % 10 < 5 ? 1 : 0) : 0), ax: f < 40 ? lerp(43, 50, ramp(f, 4, 30)) : on ? 46 : 43, ay: f < 40 ? lerp(38, 26, ramp(f, 4, 20)) : on ? 27 : 39, lx: f < 40 ? 1.4 : on ? (f % 20 < 10 ? -1 : 1) : 0, ly: f < 84 ? -1 : 0, eye: f > 40 && f < 48 ? 'wide' : f > 60 && f < 90 ? 'happy' : 'open', mouth: f > 40 && f < 50 ? 'o' : on ? 'grin' : 'smile', gem: f > 42 && f < 48 ? 2 : 1.3, glow: 1.2 }; }, fx: (d, f, P) => { const [gx, gy] = gemAt(P), n = Math.round(30 * (f < 84 ? ramp(f, 6, 40) : 1 - ramp(f, 86, 97))), at = i => { const k = i / 30; const top = 4 + 0 * i, hx = P.ax + 1, hy = P.ay - 1; return k < .3 ? [lerp(gx, 25, k / .3), lerp(gy, top, k / .3) + 5 * arc(k / .3)] : k < .75 ? [lerp(25, hx, (k - .3) / .45), lerp(top, hy, ((k - .3) / .45)) + 5 * arc((k - .3) / .45)] : [hx + 7 * ((k - .75) / .25) + 1, lerp(hy, 45, ((k - .75) / .25))]; }; for (let i = 1; i <= n; i++) line(d, [at(i - 1), at(i)], '#2c7040'); for (let i = 2; i <= n; i += 3) { const [x, y] = at(i), c = [CANDY, L2, '#6cc4ec', '#5fd07a', '#c39bff'][(i / 3 | 0) % 5], lit = f > 43 && ((i / 3 | 0) + (f >> 2)) % 3; rect(d, x, y + 1, 2, 3, lit ? c : mix(c, INK, .55)); if (lit) { put(d, x, y + 1, WHITE); if ((i / 3 | 0) % 2) { put(d, x - 2, y + 2, mix(c, INK, .3)); put(d, x + 3, y + 2, mix(c, INK, .3)); } } } } });
add('carols', 'In winter', 'Sings carols with the crew', { pose: f => ({ tilt: wave(f), hx: wave(f), dx: Math.round(wave(f)), mouth: f % 12 < 7 ? 'yawn' : 'dot', eye: 'happy', ax: 44, ay: 34 + 2 * wave(f, 2), br: f % 12 < 6 ? 1 : 0, ...staff(-1, f % 24 < 4 ? -2 : 0), glow: 1.4, gem: 1.5, blush: 2 }), bg: (d, f) => TEAM.forEach(([x, n], i) => kid(d, x, FLOOR, n, f + i, { mood: 'happy', hop: (f + i * 12) % 24 < 8 ? 3 * arc((f + i * 12) % 24 / 8) : 0 })), fx: (d, f) => { TEAM.forEach(([x], i) => { if ((f + i * 6) % 12 < 6) rect(d, x, FLOOR - 3, 1, 1, INK); }); for (let i = 0; i < 5; i++) { const k = (f + i * 9.6) % 48; if (k < 40) art(d, [-12, 0, 48, 58, 64][i] + wave(k, 3) * 2, 28 - k * 1.1, i % 2 ? ['.##', '.#.', '##.', '##.'] : ['####', '#..#', '#..#', '#.##'], { '#': [L2, '#8fe3d6', L1, '#c39bff', GEM[2]][i] }); } } });
add('slide', 'In winter', 'Slides over the ice', { speed: 3.5, pose: (f, o) => { const s = o.dir || 1, w = wave(f, 3), oops = f > 26 && f < 40; return { tx: s > 0 ? 3 : -2, lx: 1.4 * s, tilt: -s * .8 + w * (oops ? 1 : .4), tipx: -4 * s, tipy: wave(f, 4), ...staff((s < 0 ? -7 : -4) + (oops ? 2 * w : 0), -2, s < 0 ? -2 : 1), grip: .72, ax: 48, ay: oops ? 27 + 3 * wave(f, 8) : 32 + 2 * w, l1x: -2 * s, l2x: 3 * s, l1y: s > 0 ? -2 : 0, l2y: s < 0 ? -2 : 0, toe: 2 * s, eye: oops ? 'wide' : 'open', mouth: oops ? 'o' : 'grin' }; }, bg: (d, f, P, o) => { const s = o.dir || 1; rect(d, 26 - 24, 48, 48, 1, ICE[1]); rect(d, 26 - 18, 49, 38, 1, ICE[2]); for (let i = 0; i < 7; i++) { const k = (f * 2 + i * 6) % 26; put(d, 26 - s * (12 + k), 46 - arc(k / 26) * (3 + i % 3 * 2), i % 2 ? WHITE : ICE[2]); } } });

// switched off
add('stone', 'Switched off', 'Turns back to stone', { once: 1, hold: 1, pose: f => { const k = ease(ramp(f, 8, 34)); return { by: 2 * k, sit: k > .5 ? 1 : 0, glow: 1 - k, gem: 1 - .95 * k, cold: k, hy: 3 * k, tipy: 2 * k, ax: lerp(43, 38, k), ay: lerp(39, 43, k), eye: f > 24 ? 'shut' : f > 14 ? 'half' : 'open', mouth: f > 20 ? 'flat' : 'smile' }; }, fx: (d, f, P) => { if (f > 30) { const [x, y] = gemAt(P); smoke(d, f, x, y - 3, 1); } } });

/* He is a rock: slow to doze and to brood, quick when something lands or has to be done. */
Object.entries({ idle: 12, sway: 14, stars: 12, yawn: 15, charge: 18, load: 18, ponder: 13, deep: 12, work: 20, turbo: 24, juggle: 18, cold: 10, sleep: 9, campfire: 9, walk: 16, run: 20, carry: 20, roll: 20, crew: 18, call: 18, fall: 20, land: 20, drag: 18, giggle: 20, dance: 18, fishing: 18, peek: 13, slam: 20, solo: 18, twirl: 20, pushups: 18, gauge: 20, slide: 20, snowball: 20, carols: 14, melt: 14 }).forEach(([k, v]) => { A[k].fps = v; });
const SOLO = { conduct: 'crew', tapcall: 'call', cheer: 'thanks' };   // the same, with a crew of its own to look after
for (const k in SOLO) Object.defineProperty(A, k, { value: { ...A[SOLO[k]], bg: null, fx: null } });
const fpsOf = id => A[id].fps || FPS;
const ANIMS = Object.keys(A), total = (id, cycles = 1, inHand) => (A[id].item ? PULL * (inHand ? 1 : 2) : 0) + A[id].len * cycles;

/* ---- one frame ----
   Returns the pose (numbers and words) at frame f of an animation. */
function poseAt(id, f, o = {}) {
  const a = A[id], L = a.len, n = o.cycles || 1, P = { ...REST, eye: undefined, mouth: 'smile', hold: 1 }; let phase = 'loop', g = f, it = null, k = 1;
  if (a.item && o.inHand) f += PULL;
  if (a.item) { if (f < PULL) { phase = 'in'; k = f / PULL; } else if (f >= PULL + L * n) { phase = 'out'; k = Math.max(0, 1 - (f - PULL - L * n + 1) / PULL); } else g = f - PULL; }
  if (phase === 'loop') { g = a.once ? Math.min(g, L - 1) : ((g % L) + L) % L; Object.assign(P, a.pose(g, o)); if (!a.speed) { const q = a.pose(a.once ? Math.max(0, g - 2) : (g - 2 + L) % L, o), up = z => (z.dy || 0) + (z.hy || 0) + (z.br || 0) + (z.by || 0), on = z => (z.dx || 0) + (z.hx || 0); P.tipy = Math.max(-5, Math.min(5, P.tipy + (up(q) - up(P)) * .45)); P.tipx = Math.max(-5, Math.min(5, P.tipx + (on(q) - on(P)) * .6)); const v = a.pose(a.once ? Math.max(0, g - 1) : (g - 1 + L) % L, o); for (const z of ['ax', 'ay', 'bx', 'bz']) P[z] = (P[z] + (v[z] ?? REST[z]) + (q[z] ?? REST[z])) / 3; } }   // the tip of the hat is always a moment late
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
  if (!o.outfit && o.santa) o = { ...o, outfit: 'santa' };
  const d = layer(), { id, g, f, phase, it, k } = P._, a = A[id]; ox = OX; oy = OY; P.outfit = o.outfit;
  if (!P.air && o.shadow !== false) { const w = 15 + P.dy * .5; for (let x = Math.round(26 - w); x <= 26 + w; x++) { put(d, x + P.dx, 48, '#0000004d'); if (Math.abs(x - 26) < w - 2) put(d, x + P.dx, 49, '#0000004d'); } }
  if (phase === 'loop') a.bg?.(d, g, P, o); a.always?.(d, f, P, a.item ? k : fire(id, f, o));
  const thing = () => { ITEMS[phase === 'out' && a.back || a.item](d, it.x, it.y, f); };
  figure(d, P, { ...o, sit: P.sit, hold: P.hold, eye: P.eye, mouth: P.mouth, blush: P.blush, ball: P.ball, melt: P.melt, under: phase === 'loop' && a.under ? l => { const x = ox, y = oy; a.under(l, g, P); ox = x; oy = y; } : null, front: P.front, f, behindHat: it?.under && it.k > .28 ? () => { const x = ox, y = oy; ox = OX; oy = OY; thing(); ox = x; oy = y; } : null });
  if (it && !it.under) thing(); if (phase === 'loop') a.fx?.(d, g, P, o, f);
  return phase === 'loop' && a.post ? a.post(d, g, P) : d;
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
    let f = Math.floor((now - this.t0) / 1000 * fpsOf(this.id) * (this.opts.speed || 1)); if (f === this.last || f < 0) return; const n = f - this.last; this.last = f;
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
if (typeof module !== 'undefined') module.exports = { OUTFITS, CREW, kid, fpsOf, A, ANIMS, ITEMS, FINDS, W, H, OX, OY, FPS, total, draw, layer };
