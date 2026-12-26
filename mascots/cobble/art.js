/* Salty, a pixel version of the Basalt mascot. No images, no libraries: every
   frame is drawn here, one whole pixel at a time, so nothing blurs or tears.

   const cobble = new Mascot(document.querySelector('canvas'));
   cobble.play('think');           // see ANIMS for every name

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
const flip = (f, n, w = 4) => { const s = Math.floor(f / n) % 2 ? 1 : -1; return lerp(-s, s, ease(ramp(f % n, 0, w))); };   // from one side to the other every n frames, never in one jump
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const lerp = (a, b, t) => a + (b - a) * t;

/* ---- the pose: every number here glides from one animation to the next ---- */
const REST = {
  sunk: 0,                 // how far he is down behind the edge he stands on, see peeping
  dx: 0, dy: 0,            // the whole figure
  by: 0, br: 0,            // body lower, body squashed by a pixel or so
  tx: 0, lx: 0, ly: 0,     // face turned, eyes looking
  hx: 0, hy: 0, tilt: 0, tipx: 0, tipy: 0,   // hat, its lean and its floppy tip
  ax: 43, ay: 39, bx: 8, bz: 38,             // free hand; staff hand when it lets go
  gx: 34, gy: 44,          // his guitar, when he has one
  s0x: 6, s0y: 17, s1x: 8, s1y: 45, grip: .64,   // staff, top and bottom, and where he holds it
  l1x: 0, l1y: 0, l2x: 0, l2y: 0, toe: 0,    // feet
  crown: 0,                // crystals under the hat
  glow: 1, gem: 1, heat: 0, cold: 0, clay: 0, // cracks, crystal, red hot, stone cold, orange stone
};
const staff = (x = 0, y = 0, lean = 0) => ({ s0x: 6 + x + lean, s0y: 17 + y, s1x: 8 + x, s1y: 45 + y });
const gemAt = P => { const flat = Math.abs(P.s0x - P.s1x) > Math.abs(P.s0y - P.s1y), [u, v] = STAFF[P.staff]?.tip || [0, -5]; return flat ? [P.s0x + P.dx - Math.sign(P.s0x - P.s1x) * v, P.s0y + P.dy + u] : [P.s0x + P.dx + u, P.s0y + P.dy + (P.s0y > P.s1y ? -v : v)]; };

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
/* His guitar: from (gx, gy), where he strums, the neck goes up to his other hand */
const guitar = (d, P) => {
  const x = P.gx + P.dx, y = P.gy + P.dy + P.guitar;
  part(d, l => { poly(l, [[x - 4, y - 2], [x - 31, y - 9], [x - 31, y - 7], [x - 4, y + 1]], '#8a5230'); line(l, [[x - 5, y - 2], [x - 30, y - 9]], '#d79a5b'); poly(l, [[x - 30, y - 10], [x - 36, y - 13], [x - 37, y - 9], [x - 31, y - 6]], '#2c2735'); });
  for (let i = 0; i < 3; i++) { put(d, x - 31 - i * 2, y - 12 - Math.round(i * .7), '#f3e9c8'); put(d, x - 32 - i * 2, y - 6 - Math.round(i * .7), '#f3e9c8'); }
  part(d, l => { poly(l, [[x - 4, y - 3], [x - 8, y - 6], [x - 3, y - 5], [x + 1, y - 4], [x + 7, y - 4], [x + 10, y - 1], [x + 9, y + 4], [x + 5, y + 6], [x, y + 4], [x - 5, y + 5], [x - 8, y + 3], [x - 5, y]], '#ef4256'); poly(l, [[x + 9, y + 1], [x + 9, y + 4], [x + 5, y + 6], [x + 1, y + 4], [x + 6, y + 3]], '#a3213c'); line(l, [[x - 2, y - 4], [x + 1, y - 3], [x + 6, y - 3]], '#ff9a9a'); });
  poly(d, [[x - 3, y - 1], [x + 4, y], [x + 3, y + 3], [x - 3, y + 2]], '#fff4e0'); rect(d, x, y, 1, 3, '#4a4657'); rect(d, x + 3, y, 1, 3, '#4a4657'); put(d, x + 7, y + 3, L2); put(d, x + 6, y + 5, L2);
  line(d, [[x + 4, y + 1], [x - 30, y - 8]], '#fdf3cf');
};
/* when he strums, in every bar, and how far he is through it */
const STRUM = [0, 6, 12, 16, 22, 28, 32], strum = f => { const b = f % 32, i = STRUM.findLastIndex(n => b >= n); return [i, (b - STRUM[i]) / (STRUM[i + 1] - STRUM[i])]; };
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
/* staffs you can pick by themselves; without one, the staff goes with the hat */
Object.assign(STAFF, {
  oak: STAFF.plain, cane: STAFF.santa, flake: STAFF.frost, crook: STAFF.woolly,
  moon: { wood: ['#2b2733', '#4a4455', '#7b7490'], gem: GEM, tip: [0, -7], whole: (pl, g) => {
    for (let v = -2; v < 2; v++) for (let u = -2; u < 3; u++) if (v > -2 || Math.abs(u) < 2) pl(u, v, v === 1 ? '#a8721c' : u < 0 ? '#ffe08a' : '#e0a52a');
    for (let v = -14; v < -1; v++) for (let u = -6; u < 7; u++) if (Math.hypot(u, v + 7.5) < 6 && Math.hypot(u, v + 9.6) > 4.6) pl(u, v, u < -2 ? '#ffe08a' : u > 3 ? '#a8721c' : '#e0a52a');
    ['.3.', '322', '321', '.1.'].forEach((row, j) => [...row].forEach((k, i) => { if (g[k]) pl(i - 1, j - 10, g[k]); })); } },
  amethyst: { wood: ['#3a3340', '#5d5366', '#8a7f94'], gem: ['#5b3a9e', '#8a5fd6', '#b995f5', '#efe4ff'], tip: [0, -6], top: ['....3....', '...322...', '...322...', '3..322..2', '32.3211.1', '322321.21', '.3232111.', '..w211w..', '..wwwww..'] },
  sprout: { wood: ['#4d3a1c', '#7d5f2b', '#ab8a43'], gem: ['#3f8f3a', '#7fd46a', '#c9f5a8', '#f4ffe6'], tip: [-1, -8], whole: (pl, g) => {
    for (let v = 0; v > -6; v--) for (let u = -1; u < 2; u++) pl(u, v, u < 0 ? '#ab8a43' : '#7d5f2b');
    for (let v = -12; v < -5; v++) { const w = Math.round(3.4 * Math.sin((v + 13) / 7 * Math.PI)); for (const s of [-1, 1]) { pl(s * w, v, s < 0 ? '#ab8a43' : '#7d5f2b'); pl(s * w + s, v, s < 0 ? '#ab8a43' : '#4d3a1c'); } }
    ['.3.', '322', '321', '.1.'].forEach((row, j) => [...row].forEach((k, i) => { if (g[k]) pl(i - 1, j - 10, g[k]); }));
    for (const [x, y, s] of [[4, -4, 1], [-4, -13, -1], [3, -13, 1]]) ['.LLd', 'LLd.', 'd...'].forEach((row, j) => [...row].forEach((k, i) => { if (k !== '.') pl(x + s * (i - (s < 0 ? 0 : 0)), y - 1 + j, k === 'L' ? '#7cc05a' : '#3f8a3a'); })); } },
  heart: { wood: ['#7a3550', '#b05a7c', '#e39ab4'], gem: ['#a81f4b', '#e8456f', '#ff8fa8', '#fff0f3'], tip: [0, -6], whole: (pl, g) => {
    ['.11...11.', '1322.2221', '132222221', '122222221', '.1222221.', '..12220..', '...120...', '....0....'].forEach((row, j) => [...row].forEach((k, i) => { if (g[k]) pl(i - 4, j - 10, g[k]); }));
    for (const [u, v, c] of [[-2, -2, 1], [-3, -3, 2], [2, -2, 0], [3, -3, 1], [-1, -1, 1], [0, -1, 1], [1, -1, 0], [-1, 0, 1], [0, 0, 1], [1, 0, 0]]) pl(u, v, ['#a8721c', '#e0a52a', '#ffd45e'][c]); } },
  lolly: { solid: 1, wood: ['#b98a4e', '#dcb377', '#f3d9a8'], gem: ['#d0456f', '#ff6f91', '#ffa3b8', '#ffe3ea'], tip: [0, -9], whole: (pl, g) => {
    for (let v = -15; v < 0; v++) for (let u = -4; u < 5; u++) { if (v < -13 && Math.abs(u) > 2 || v < -14 && Math.abs(u) > 1 || v === -1 && Math.abs(u) > 3) continue; if (u > 1 && v < -12 || u > 2 && v < -10) continue;      // a bite is gone
      const c = v < -10 ? ['#c98a1c', '#ffc23d', '#ffe08a'] : v < -5 ? [g[0], g[1], g[2]] : ['#2f8fa8', '#4fc3d9', '#a3e8f2']; pl(u, v, u < -2 ? c[2] : u > 2 ? c[0] : u === 0 && v > -12 && v < -2 ? c[0] : c[1]); }
    pl(-2, -12, '#fff6dc'); pl(-2, -9, g[3]); pl(-2, -8, g[3]); } },
});
/* these belong to a costume. solid: it isn't a light, so it doesn't go dim with him */
Object.assign(STAFF, {
  lamp: { wood: ['#23262e', '#4a505e', '#8b93a5'], gem: ['#c98a1c', '#ffc23d', '#ffe08a', '#fffbe6'], tip: [0, -6], whole: (pl, g) => {      // a street lamp. Somebody will miss it
    ['....0....', '...010...', '..01110..', '.0111110.', '.0gGGGg0.', '.0gGWGg0.', '..0gGg0..', '..0ggg0..', '..00000..', '...010...'].forEach((row, j) => [...row].forEach((k, i) => { const c = { 0: '#23262e', 1: '#8b93a5', g: g[1], G: g[2], W: g[3] }[k]; if (c) pl(i - 4, j - 10, c); })); } },
  blade: { solid: 1, wood: ['#1f5fd0', '#8fc8ff', '#ffffff'], gem: ['#2f8fff', '#7db8ff', '#c4e2ff', '#ffffff'], tip: [0, -3], hilt: .58, whole: (pl, g) => { for (const [u, v, k] of [[0, -4, 2], [-1, -3, 2], [0, -3, 3], [1, -3, 1], [-1, -2, 2], [0, -2, 3], [1, -2, 1], [-1, -1, 2], [0, -1, 3], [1, -1, 1]]) pl(u, v, g[k]); } },
});
Object.assign(STAFF, {
  mic: { solid: 1, wood: ['#23262e', '#4a505e', '#8b93a5'], gem: ['#59607a', '#8f99b8', '#c9d3ee', '#ffffff'], tip: [0, -5], top: ['..222..', '.23212.', '2321212', '2212121', '1121210', '.12120.', '.wwwww.', '..www..'] },
  egg: { solid: 1, wood: ['#7d4b8f', '#b07cc6', '#e0bdf0'], gem: ['#2f9e8f', '#5fd0c0', '#b9f2e6', '#ffffff'], tip: [0, -6], whole: (pl, g) => { ['..322..', '.32221.', '.pypyp.', '3222221', '2w2w2w1', '2222221', '.ypypy.', '.11110.', '..000..'].forEach((row, j) => [...row].forEach((k, i) => { const c = { p: '#ff7fa3', y: '#ffd45e', w: '#ffffff' }[k] || g[k]; if (c) pl(i - 3, j - 9, c); })); for (const [u, v] of [[-3, 1], [-2, 0], [2, 0], [3, 1], [-3, 0], [3, 0], [0, 0], [-1, 0], [1, 0]]) pl(u, v, '#ff7fa3'); } },
  leaf: { solid: 1, wood: WOOD, gem: ['#a8341f', '#dc5a2e', '#ff9b4a', '#ffd67a'], tip: [0, -7], whole: (pl, g) => { ['.....3.....', '.2...2...1.', '.22.222.11.', '..2222211..', '32222222110', '.222232211.', '..2223221..', '.22.232.10.', '.....3.....', '.....w.....'].forEach((row, j) => [...row].forEach((k, i) => { const c = k === 'w' ? WOOD[1] : g[k]; if (c) pl(i - 5, j - 10, c); })); } },
  broom: { solid: 1, wood: WOOD, gem: ['#a87a2c', '#d9a945', '#f0cb6e', '#fbe6a4'], tip: [0, -7], whole: (pl, g) => { ['.3..2..2.', '32.32.21.', '322322211', '322322211', '.3223221.', '.3222211.', '..rrrrr..', '..rrrrr..', '...www...'].forEach((row, j) => [...row].forEach((k, i) => { const c = k === 'r' ? RED[2] : k === 'w' ? WOOD[1] : g[k]; if (c) pl(i - 4, j - 9, c); })); } },
  ladle: { solid: 1, wood: WOOD, gem: ['#2f8a2c', '#57c23a', '#9cf062', '#e4ffc2'], tip: [0, -4], whole: (pl, g) => { ['.3......', '...2..3.', '.223222.', 'w222221w', 'WwwwwwwD', 'WwwwwwDD', '.WwwwDD.', '..wwDD..'].forEach((row, j) => [...row].forEach((k, i) => { const c = { w: WOOD[1], W: WOOD[2], D: WOOD[0] }[k] || g[k]; if (c) pl(i - 4, j - 8, c); })); } },
});
/* a whole costume: what is on his head and in his hand with it */
const FULL = { moss: { head: 'moss', hand: 'sprout' }, hood: { head: 'hood', hand: 'blade' }, clay: { head: 'none', hand: 'lamp' },
  disco: { head: 'disco', hand: 'mic' }, quartz: { head: 'quartz', hand: 'heart' }, cactus: { head: 'cactus', hand: 'sprout' }, chick: { head: 'chick', hand: 'egg' }, beach: { head: 'beach', hand: 'lolly' }, acorn: { head: 'acorn', hand: 'leaf' }, cauldron: { head: 'cauldron', hand: 'ladle' }, snow: { head: 'snow', hand: 'broom' }, pudding: { head: 'pudding', hand: 'cane' } };
/* the colours of his stone in a costume, dark to light, and what shines out of it instead of lava */
const SKIN = {
  disco: [['#4b5270', '#7480a6', '#a6b3d6', '#cbd6f2', '#f4f8ff'], '#7480a6'], quartz: [['#7c2f5c', '#b04a82', '#e279ac', '#f7a8cb', '#ffe0ee'], '#ffd3e6'], cactus: [['#1f5a3a', '#2f8049', '#4faa58', '#82cf72', '#c4f0a4'], '#2f8049'],
  chick: [['#b8741a', '#e6a52a', '#ffd34d', '#ffe588', '#fff6c8'], '#e6a52a'], beach: [['#8f9ac0', '#c3cbe6', '#f6f8ff', '#ffffff', '#ffffff'], '#c3cbe6'], acorn: [['#6b3d1c', '#9a5c2a', '#c98544', '#e6ad6c', '#ffd9a0'], '#9a5c2a'], snow: [['#8fa3c9', '#c3d2ee', '#f2f7ff', '#ffffff', '#ffffff'], '#c3d2ee'], pudding: [['#3a1f1a', '#5a3226', '#7d4a34', '#a56a4a', '#cf9a74'], '#5a3226'], cauldron: [['#15161f', '#262835', '#3a3d4f', '#565b73', '#8289a6'], '#7be04a'],
};
/* what goes where. The hat he came with is 'plain'; one of each kind can be on, as 'scarf+tophat+moon' */
const SLOTS = { neck: ['scarf', 'bow', 'amulet', 'beard'], head: ['plain', 'woolly', 'frost', 'santa', 'blue', 'grey', 'straw', 'party', 'tophat', 'miner', 'flowers', 'crown', 'midnight', 'meadow', 'bunny', 'maple', 'pumpkin', 'none'], hand: ['oak', 'crook', 'cane', 'flake', 'sprout', 'amethyst', 'moon', 'heart', 'lolly'], full: ['moss', 'hood', 'clay', 'disco', 'quartz', 'cactus', 'chick', 'beach', 'acorn', 'cauldron', 'snow', 'pudding', 'postie'] };
const OPEN_TOP = ['none', 'party', 'flowers', 'crown', 'postie'];   // the stone shows round it
const clothes = o => { const l = String(o.outfit || 'plain').split('+'), of = k => l.find(x => SLOTS[k].includes(x)); const full = of('full'); return full === 'postie' ? { head: 'postcap', neck: 'satchel' } : full ? { full, ...FULL[full] } : { head: of('head') || 'plain', neck: of('neck'), hand: of('hand') }; };
const OUTFITS = ['plain', 'santa', 'frost', 'woolly'];

/* costumes for the easter eggs */
const HATS = { grey: ['#4a4852', '#6b6975', '#92909c', '#bab8c4'], blue: ['#1b2a5e', '#263d86', '#3559b5', '#6f93e6'], midnight: ['#0b0d22', '#171b40', '#262d63', '#5d6cc0'], meadow: ['#2b5a2c', '#417f38', '#5fa848', '#a4da78'], bunny: ['#7f6299', '#a88bc4', '#cdb4e4', '#efe2fa'], maple: ['#6e2412', '#9c3c1a', '#c75f26', '#ee9b45'] };
const SABER = ['#2f8fff', '#9fd4ff'];
function moai(d, look, o) {
  const G = ['#4a4944', '#6d6b63', '#8c8a80', '#adaba0'];
  part(d, t => { poly(t, [[14, 15], [38, 15], [39, 26], [38, 40], [34, 47], [18, 47], [14, 40], [13, 26]], G[2]); poly(t, [[34, 15], [38, 15], [39, 26], [38, 40], [34, 47], [30, 47], [34, 38]], G[1]); line(t, [[14, 16], [13, 26], [14, 40]], G[3]); rect(t, 10, 25, 4, 11, G[1]); rect(t, 38, 25, 4, 11, G[0]); });
  rect(d, 15, 21, 22, 3, G[3]); rect(d, 15, 24, 9, 4, G[0]); rect(d, 28, 24, 9, 4, G[0]); for (const x of [18, 31]) { rect(d, x + look, 25, 3, 2, WHITE); rect(d, x + 1 + look, 25, 1, 2, INK); }
  poly(d, [[25, 22], [27, 22], [30, 35], [22, 35]], G[3]); line(d, [[28, 23], [30, 35], [22, 35]], G[0]); rect(d, 19, 38, 14, 2, G[3]); rect(d, 19, 40, 14, 1, INK); rect(d, 20, 41, 12, 2, G[1]); for (const [x, y] of [[17, 31], [34, 33], [18, 45], [24, 18], [32, 44]]) put(d, x, y, G[0]);
}

/* hats he can put on instead of his own. q turns a point of the hat into a point of the drawing, so they lean and jump like it */
const GOLD = ['#a8721c', '#e0a52a', '#ffd45e', '#fff0b8'];
const STAR7 = ['...w...', '..wyy..', 'wwyyyyy', '.yyyyy.', '..yyy..', '.yy.yy.'];
const NEW_HATS = {
  tophat(d, q, Q) {
    const C = ['#17141c', '#2b2733', '#453f52', '#6f6880'], tube = Q([[15, 23], [14, 3], [38, 3], [37, 23]], [0, .25, .25, 0]);
    part(d, t => { poly(t, Q([[7, 22], [45, 22], [46, 25], [40, 27], [12, 27], [6, 25]]), C[1]); line(t, Q([[8, 22], [14, 22]]), C[3]); line(t, Q([[12, 26], [40, 26]]), C[0]); });
    part(d, t => { poly(t, tube, C[1]); poly(t, Q([[32, 3], [38, 3], [37, 23], [31, 23]], [.25, .25, 0, 0]), C[0]); poly(t, Q([[16, 4], [18, 4], [19, 18], [17, 18]], [.25, .25, 0, 0]), C[2]); line(t, Q([[15, 3], [37, 3]], [.25, .25]), C[2]); poly(t, Q([[15, 18], [37, 18], [37, 22], [15, 22]]), RED[1]); line(t, Q([[15, 18], [30, 18]]), RED[2]); }, tube);
  },
  straw(d, q, Q) {
    const C = ['#a87a2c', '#d9a945', '#f0cb6e', '#fbe6a4'], dome = Q([[13, 22], [15, 13], [20, 9], [32, 9], [37, 13], [39, 22]]);
    part(d, t => { poly(t, Q([[2, 25], [13, 21], [39, 21], [50, 25], [46, 28], [36, 26], [16, 26], [6, 28]]), C[2]); line(t, Q([[6, 28], [16, 26], [36, 26], [46, 28]]), C[0]); for (let x = 6; x < 47; x += 4) put(t, ...q([x, 24]), C[1]); for (const [x, y] of [[3, 26], [49, 26]]) put(t, ...q([x, y]), C[0]); });
    part(d, t => { poly(t, dome, C[2]); poly(t, Q([[33, 9], [37, 13], [39, 22], [34, 22], [34, 14]]), C[1]); line(t, Q([[16, 15], [20, 10], [25, 10]]), C[3]); for (let y = 11; y < 18; y += 2) for (let x = 17 + y % 4; x < 36; x += 4) put(t, ...q([x, y]), C[1]); poly(t, Q([[14, 18], [38, 18], [39, 21], [13, 21]]), '#3a7fb8'); line(t, Q([[14, 18], [30, 18]]), '#6cb3e0'); }, dome);
  },
  /* the star postie's cap */
  postcap(d, q, Q) {
    const top = Q([[12, 20], [9, 14], [12, 10], [19, 7], [33, 7], [40, 10], [43, 14], [40, 20]]), [x, y] = q([26, 14]).map(Math.round);
    part(d, t => { poly(t, top, '#33479c'); poly(t, Q([[36, 8], [40, 10], [43, 14], [40, 20], [36, 20], [38, 14]]), '#22306e'); line(t, Q([[11, 13], [13, 10], [19, 8], [30, 8]]), '#6b82d6'); }, top);
    part(d, t => { poly(t, Q([[12, 19], [40, 19], [40, 22], [12, 22]]), RED[1]); line(t, Q([[12, 19], [32, 19]]), RED[2]); });
    part(d, t => { poly(t, Q([[11, 24], [41, 24], [37, 26], [15, 26]]), '#2b2a38'); line(t, Q([[14, 24], [30, 24]]), '#6a697c'); });
    art(d, x - 3, y - 3, STAR7, { y: '#ffc83d', w: '#fff0b0' });
  },
  party(d, q, Q) {
    const cone = Q([[15, 23], [26, 2], [37, 23]], [0, .3, 0]);
    part(d, t => { poly(t, cone, '#3fa7a0'); for (let y = 2; y < 24; y++) for (let x = 14; x < 39; x++) { const [u, v] = q([x, y], (23 - y) / 70).map(Math.round), i = (v + oy) * W + u + ox; if (t[i]) t[i] = ((x + y * 1.4 | 0) % 9 < 4) ? (x > 28 ? '#d9992e' : '#ffd45e') : (x > 28 ? '#8f3f9e' : '#c25fd0'); } for (let i = 1; i < t.length; i++) if (t[i] === '#3fa7a0') t[i] = t[i - W] || t[i - 1] || '#c25fd0'; }, cone);
    const [x, y] = q([26, 2], .3); part(d, t => { ell(t, x, y, 3.6, 3.2, '#fffaf2'); put(t, x + 2, y + 1, '#c6bfd0'); put(t, x - 1, y + 2, '#c6bfd0'); });
    part(d, t => { for (let i = 0; i < 6; i++) ell(t, ...q([15 + i * 4.4, 23 + (i % 2)]), 2.4, 2, i % 2 ? '#ff8fa3' : '#ff5f6d'); });
  },
  miner(d, q, Q, P) {
    const C = ['#a8721c', '#e0a52a', '#ffc94a', '#ffe9a0'], dome = Q([[11, 22], [12, 14], [18, 8], [25, 6], [33, 8], [39, 14], [41, 22]]), [x, y] = q([26, 14]), on = Math.max(0, Math.min(1, P.gem));
    part(d, t => { poly(t, dome, C[2]); poly(t, Q([[33, 8], [39, 14], [41, 22], [35, 22], [35, 15]]), C[1]); line(t, Q([[14, 15], [18, 10], [23, 8]]), C[3]); for (const z of [19, 33]) line(t, Q([[z, 9], [z + (z < 26 ? -2 : 2), 20]]), C[1]); }, dome);
    part(d, t => { poly(t, Q([[7, 22], [45, 22], [46, 25], [43, 26], [9, 26], [6, 25]]), C[2]); line(t, Q([[9, 26], [43, 26]]), C[0]); line(t, Q([[8, 22], [20, 22]]), C[3]); });
    part(d, t => { ell(t, x, y, 5, 5, '#6b6675'); ell(t, x, y, 3.4, 3.4, mix('#7d7888', '#ffd97a', on)); ell(t, x - .5, y - .5, 1.8, 1.8, mix('#9a94a5', '#fffbe6', on)); });
  },
  flowers(d, q) {
    const F = [['#ff8fa3', '#ffd45e'], ['#ffffff', '#ffb545'], ['#b995f5', '#ffe08a'], ['#ffd45e', '#c25a28']];
    part(d, t => { for (let x = 11; x < 42; x++) rect(t, ...q([x, 23 + Math.round(1.5 * Math.sin((x - 11) / 31 * Math.PI))]), 1, 3, x % 3 ? '#4f9a45' : '#7cc05a'); });
    [12, 19, 26, 33, 40].forEach((x, i) => part(d, t => { const [u, v] = q([x, 23.5 + 1.5 * Math.sin((x - 11) / 31 * Math.PI)]).map(Math.round), [c, m] = F[i % 4]; rect(t, u - 1, v - 2, 3, 5, c); rect(t, u - 2, v - 1, 5, 3, c); rect(t, u, v, 1, 1, m); put(t, u - 1, v, m); put(t, u, v - 1, m); }));
  },
  crown(d, q, Q) {
    const rim = Q([[11, 26], [10, 14], [16, 19], [19, 12], [23, 18], [26, 10], [29, 18], [33, 12], [36, 19], [42, 14], [41, 26]]);
    part(d, t => { poly(t, rim, GOLD[1]); poly(t, Q([[33, 12], [36, 19], [42, 14], [41, 26], [34, 26]]), GOLD[0]); line(t, Q([[11, 16], [12, 22]]), GOLD[3]); line(t, Q([[19, 14], [19, 20]]), GOLD[2]); line(t, Q([[26, 12], [26, 18]]), GOLD[2]); poly(t, Q([[11, 23], [41, 23], [41, 26], [11, 26]]), GOLD[2]); line(t, Q([[11, 26], [41, 26]]), GOLD[0]); }, rim);
    for (const [x, c, l] of [[17, '#3f8fd0', '#b9ecfb'], [26, '#d62f3f', '#ffb0ba'], [35, '#3f9b57', '#c9f5a8']]) { const [u, v] = q([x, 22]).map(Math.round); rect(d, u - 1, v - 1, 3, 3, c); put(d, u - 1, v - 1, l); }
  },
};
/* a carved pumpkin: his own light shines out of it */
NEW_HATS.pumpkin = (d, q, Q, P) => {
  const C = ['#9c4312', '#d46a1a', '#f08c2c', '#ffbb66'], on = Math.max(0, Math.min(1, P.glow)), lit = mix('#3a1a0c', '#ffd45e', on), shell = Q([[10, 25], [8, 17], [12, 9], [19, 5], [33, 5], [40, 9], [44, 17], [42, 25], [36, 27], [16, 27]], [0, 0, .1, .2, .2, .1, 0, 0, 0, 0]);
  part(d, t => { poly(t, Q([[24, 6], [24, 1], [28, -2], [31, -1], [28, 2], [29, 6]], [.2, .5, 1, 1, .5, .2]), '#5d8a3a'); line(t, Q([[25, 5], [25, 1], [28, -1]], [.2, .5, 1]), '#9cc466'); });
  part(d, t => {
    poly(t, shell, C[2]); poly(t, Q([[34, 5], [40, 9], [44, 17], [42, 25], [36, 27], [38, 17]], [.2, .1, 0, 0, 0, 0]), C[1]); line(t, Q([[11, 14], [13, 10], [18, 7]], [0, .1, .2]), C[3]);
    for (const [a, b] of [[20, 15], [26, 26], [32, 37]]) line(t, Q([[a, 6], [b, 16], [a, 26]], [.2, 0, 0]), C[b > 30 ? 0 : 1]);
  }, shell);
  for (const x of [15, 29]) poly(d, Q([[x, 16], [x + 4, 11], [x + 7, 16]]), lit);
  poly(d, Q([[13, 19], [17, 21], [35, 21], [39, 19], [36, 24], [16, 24]]), lit); for (const [x, y] of [[20, 21], [31, 21], [25, 23]]) rect(d, ...q([x, y]).map(Math.round), 3, 2, C[2]);
};
/* what is on his own hat in a season. back: behind it, front: on it, plain: no runes on the band under it */
const TRIMS = {
  midnight: { front(d, q) {
    const [x, y] = q([26, 13], .05).map(Math.round);
    for (const [u, v, n] of [[34, 17, 0], [18, 16, 0], [31, 5, 0], [38, 9, 1]]) star(d, ...q([u, v], v < 10 ? .6 : 0).map(Math.round), n, '#ffe08a');
    part(d, t => { ell(t, x, y, 5, 5, GOLD[1]); line(t, [[x - 4, y - 2], [x - 2, y - 4]], GOLD[3]); ell(t, x, y, 3.6, 3.6, '#fff6e2'); for (const [u, v] of [[0, -3], [3, 0], [0, 3], [-3, 0]]) put(t, x + u, y + v, GOLD[0]); });
    line(d, [[x, y], [x, y - 2]], INK); line(d, [[x, y], [x - 1, y - 2]], INK); put(d, x, y, '#d62f3f');          // a minute to twelve
  } },
  meadow: { plain: 1, front(d, q) {
    for (const [x, c, m] of [[13, '#ffffff', '#ffd45e'], [20, '#ff8fa3', '#ffe08a'], [27, '#ffe08a', '#e0752a'], [34, '#ffffff', '#ffd45e'], [40, '#c9a3ff', '#ffe08a']]) { const [u, v] = q([x, 20]).map(Math.round); part(d, t => { rect(t, u - 1, v - 2, 3, 5, c); rect(t, u - 2, v - 1, 5, 3, c); rect(t, u, v, 1, 1, m); }); }
    const [x, y] = q([26, 10], .15).map(Math.round); part(d, t => { rect(t, x - 2, y - 1, 5, 3, '#e23b32'); rect(t, x - 1, y - 2, 3, 1, '#e23b32'); rect(t, x + 3, y - 1, 1, 3, INK); put(t, x - 1, y - 1, INK); put(t, x + 1, y - 1, '#ffb0a8'); put(t, x + 1, y + 1, INK); put(t, x - 2, y + 1, INK); });
  } },
  bunny: { plain: 1, back(d, q, Q) {
    for (const [pts, inn] of [[[[14, 21], [10, 8], [9, -4], [12, -9], [16, -6], [19, 6], [20, 18]], [[14, 15], [12, 5], [12, -4], [14, -4], [16, 6], [17, 15]]], [[[33, 18], [38, 6], [41, -3], [46, -5], [48, 0], [45, 10], [40, 21]], [[37, 15], [41, 6], [44, -1], [45, 1], [43, 9], [39, 16]]]]) {
      const w = pts.map(p => (20 - p[1]) / 55); part(d, t => { poly(t, Q(pts, w), '#f6f0ea'); poly(t, Q(inn, inn.map(p => (20 - p[1]) / 55)), '#ffb3c4'); });
    } },
  front(d, q) { [['#ffd45e', '#e8a52a'], ['#8fe3d6', '#4fb8a8'], ['#ff9fb8', '#e8688c']].forEach(([c, e], i) => { const [x, y] = q([17 + i * 9, 20]).map(Math.round); part(d, t => { rect(t, x - 2, y - 1, 5, 4, c); rect(t, x - 1, y - 3, 3, 6, c); rect(t, x - 2, y, 5, 1, WHITE); put(t, x + 2, y + 1, e); put(t, x + 1, y + 2, e); }); }); } },
  maple: { front(d, q) {
    const LEAF = ['...#...', '.#.#.#.', '#######', '.#####.', '##.#.##', '...#...'];
    for (const [x, y, c, v] of [[10, 23, '#e0a52a', '#a8721c'], [42, 23, '#e0a52a', '#a8721c'], [17, 21, '#d6402a', '#8f1f16'], [35, 21, '#d6402a', '#8f1f16'], [26, 21, '#f08c2c', '#a8481a']]) { const [a, b] = q([x, y]).map(Math.round); part(d, t => LEAF.forEach((row, j) => [...row].forEach((k, i) => { if (k === '#') put(t, a - 3 + i, b - 3 + j, i === 3 && j > 1 ? v : c); }))); }
    const [x, y] = q([41, 14], 1).map(Math.round); part(d, t => { rect(t, x - 2, y + 1, 5, 4, '#c98a4a'); rect(t, x - 1, y + 5, 3, 1, '#c98a4a'); put(t, x - 1, y + 2, '#f0c080'); rect(t, x - 3, y - 1, 7, 2, '#6b4a2a'); rect(t, x - 2, y - 2, 5, 1, '#8a6238'); put(t, x, y - 3, '#6b4a2a'); });
  } },
};
/* the tops of the costumes. They lift like a hat does */
const BLOW = ['#2f8a2c', '#57c23a', '#9cf062', '#e4ffc2'];
Object.assign(NEW_HATS, {
  /* an old wanderer's hat: far too tall, bent twice, patched once, with a brim as wide as a cartwheel */
  grey(d, q, Q, P) {
    const [K, S, G, L] = HATS.grey;
    part(d, t => { poly(t, Q([[3, 27], [8, 23], [16, 20.6], [36, 20.6], [44, 23], [50, 28], [47, 29.6], [37, 26], [15, 26], [6, 29]]), G); poly(t, Q([[5, 28], [15, 25], [37, 25], [48, 28.6], [47, 29.6], [37, 26.4], [15, 26.4], [6, 29.2]]), K); line(t, Q([[6, 24.6], [12, 22]]), L); });
    const cone = Q([[13, 21], [16, 14], [19, 8], [18, 2.8], [21, -2], [27, -5.2], [34, -6], [40, -3.6], [42, 0.4], [39, -0.4], [35, -2.8], [31, -2], [29, 1.2], [32, 6], [36, 13], [39, 21]], [0, 0, .1, .2, .4, .7, .9, 1, 1, 1, .8, .6, .4, .2, 0, 0]);
    part(d, t => {
      poly(t, cone, G); poly(t, Q([[31, -2], [29, 1.2], [32, 6], [36, 13], [39, 21], [32, 21], [30, 12], [26, 5.2], [25, 1.2], [28, -2.8]], [.6, .4, .2, 0, 0, 0, 0, .1, .2, .5]), S); poly(t, Q([[34, -6], [40, -3.6], [42, 0.4], [39, -0.4], [35, -2.8]], [.9, 1, 1, 1, .8]), S);
      line(t, Q([[16, 17], [20, 9], [19.4, 3.6], [22, -1.2]], [0, .1, .2, .4]), L); line(t, Q([[19, 8], [23, 9.4], [28, 8]], [.1, .1, .1]), K); line(t, Q([[19, 3.6], [23, 4.4], [26, 3.1]], [.2, .2, .2]), K);
      poly(t, Q([[13, 17], [38, 17], [39, 21], [12.4, 21]]), '#5a3b26'); line(t, Q([[13, 17], [38, 17]]), '#8a6038');
    }, cone);
    part(d, t => poly(t, Q([[22, 16.4], [28, 16.4], [28, 21.6], [22, 21.6]]), '#e8b84a')); const [x, y] = q([24, 18]); rect(d, Math.round(x), Math.round(y), 3, 2, '#5a3b26');
    const [u, v] = q([29, 11]).map(Math.round); rect(d, u, v, 5, 4, '#7d8a6a'); for (const [i, j] of [[-1, 0], [5, 2], [1, -1], [3, 4]]) put(d, u + i, v + j, '#e3dcc8');
  },
  disco(d, q, Q, P, f) {
    part(d, t => { rect(t, ...q([24, 12]), 5, 5, GOLD[1]); rect(t, ...q([24, 12]), 1, 5, GOLD[3]); rect(t, ...q([28, 12]), 1, 5, GOLD[0]); }); part(d, t => { const [x, y] = q([26, 9]).map(Math.round); for (const [i, j] of [[-1, 2], [-2, 1], [-2, 0], [-1, -1], [0, -1], [1, -1], [2, 0], [2, 1], [1, 2]]) put(t, x + i, y + j, GOLD[2]); });
    [[10, 14, 0], [42, 16, 16], [14, 38, 32], [45, 33, 8]].forEach(([x, y, z]) => { const k = (f + z) % 48; if (k < 12) star(d, ...q([x, y]).map(Math.round), k > 3 && k < 9 ? 1 : 0, ['#ffffff', '#ff9ad0', '#8fe8ff', '#ffe08a'][z % 5 % 4]); });
  },
  quartz(d, q, Q, P, f) {
    for (const [x, h, w, l] of [[15, 9, 2.5, -4], [38, 10, 2.5, 5], [20, 14, 3, -2], [33, 13, 3, 3], [26, 19, 4, 0]]) { const y = 23, a = Q([[x - w, y], [x - w + l * .7, y - h + 4], [x + l, y - h], [x + w + l * .7, y - h + 4], [x + w, y]]), m = Q([[x, y], [x + l * .7, y - h + 5]]);
      part(d, t => { poly(t, a, '#f58fc0'); poly(t, [a[0], a[1], a[2], m[1], m[0]], '#ffc2de'); poly(t, [m[0], m[1], a[3], a[4]], '#d8609c'); line(t, [a[1], m[1], a[3]], '#fff0f7'); line(t, [m[1], a[2]], '#fff0f7'); }, a); }
    const k = f % 40; if (k < 10) star(d, ...q([[27, 7], [15, 14], [39, 13]][(f / 40 | 0) % 3]).map(Math.round), k > 2 && k < 8 ? 1 : 0, '#ffffff');
  },
  cactus(d, q) {
    const [x, y] = q([26, 14]).map(Math.round);
    part(d, t => { for (const [i, j] of [[-5, 0], [5, 0], [-4, -4], [4, -4], [0, -6]]) ell(t, x + i, y + j, 2.6, 2.6, i < 0 ? '#ff9cc4' : '#f0609a'); }); part(d, t => { for (const [i, j] of [[-3, 1], [3, 1], [0, -2]]) ell(t, x + i, y + j, 2.4, 2.2, i > 0 ? '#ff85b4' : '#ffc4dc'); }); part(d, t => rect(t, x - 1, y - 1, 3, 3, '#ffd45e'));
  },
  chick(d, q, Q) {
    const shell = Q([[11, 24], [12, 15], [17, 8], [23, 5], [29, 5], [35, 8], [40, 15], [41, 24], [37, 20], [33, 25], [29, 20], [25, 25], [21, 20], [16, 25]]);
    part(d, t => { poly(t, shell, '#f8f1e4'); poly(t, Q([[33, 7], [36, 9], [40, 15], [41, 24], [37, 20], [36, 13]]), '#d9cbb8'); line(t, Q([[14, 14], [18, 9], [23, 6]]), '#ffffff'); for (const [x, y, c] of [[20, 13, '#8fd8cf'], [28, 10, '#ffb0c4'], [33, 15, '#8fd8cf'], [25, 17, '#ffd98a'], [16, 18, '#ffb0c4']]) { const [u, v] = q([x, y]).map(Math.round); rect(t, u - 1, v - 1, 3, 3, c); rect(t, u, v - 1, 1, 1, c); } }, shell);
  },
  beach(d, q) { part(d, t => { const [x, y] = q([26, 17]).map(Math.round); ell(t, x, y, 4.4, 1.8, '#ffffff'); rect(t, x - 1, y - 2, 3, 2, '#c3cbe6'); }); },
  acorn(d, q, Q) {
    const C = ['#4a2f1c', '#6e4a2c', '#94693f', '#c39763'], cup = Q([[8, 23], [9, 17], [14, 11], [21, 7], [31, 7], [38, 11], [43, 17], [44, 23], [40, 26], [26, 27], [12, 26]]);
    part(d, t => { poly(t, Q([[24, 9], [23, 3], [25, 0], [29, 1], [28, 9]]), C[1]); line(t, Q([[24, 7], [24, 3], [26, 1]]), C[3]); });
    part(d, t => { poly(t, cup, C[2]); poly(t, Q([[34, 9], [38, 11], [43, 17], [44, 23], [40, 26], [33, 26], [38, 19]]), C[1]); for (let j = 0; j < 5; j++) for (let i = -1; i < 9; i++) { const [x, y] = q([9 + i * 5 + (j % 2) * 2.5, 11 + j * 4]).map(Math.round); for (const [u, v, k] of [[0, 1, 0], [1, 2, 0], [2, 2, 0], [3, 1, 0], [1, 0, 3], [2, 0, 3]]) { const n = (y + v + oy) * W + x + u + ox; if (t[n]) t[n] = k && x > 34 ? C[2] : C[k]; } } }, cup);
    part(d, t => { const [x, y] = q([33, 4]).map(Math.round); poly(t, [[x - 4, y + 2], [x, y - 3], [x + 6, y - 4], [x + 5, y + 1], [x, y + 3]], '#dc5a2e'); line(t, [[x - 4, y + 2], [x + 4, y - 3]], '#ffb070'); });
  },
  snow(d, q0, Q0) {
    const q = ([x, y], t) => q0([x, y - 2], t), Q = p => Q0(p.map(([x, y]) => [x, y - 2]));
    const pail = Q([[14, 23], [18, 5], [35, 5], [39, 23]]);
    part(d, t => { for (const [x, y] of [[12, 21], [11, 24], [12, 27], [15, 30], [37, 30], [40, 27], [41, 24], [40, 21]]) { const [u, v] = q([x, y]).map(Math.round); if (y < 27) rect(t, u, v, 1, 3, '#aab2c2'); } });
    part(d, t => { poly(t, pail, '#e0505a'); poly(t, Q([[31, 5], [35, 5], [39, 23], [33, 23]]), '#a82f40'); poly(t, Q([[18, 6], [21, 6], [19, 22], [16, 22]]), '#ff8f8f'); poly(t, Q([[17, 10], [36, 10], [36, 12], [16, 12]]), '#fff1e6'); }, pail);
    part(d, t => { poly(t, Q([[12, 22], [41, 22], [42, 25], [11, 25]]), '#e0505a'); line(t, Q([[12, 22], [40, 22]]), '#ff8f8f'); line(t, Q([[12, 25], [41, 25]]), '#a82f40'); });
    part(d, t => { for (const [x, y, r] of [[20, 5, 2.6], [25, 4, 3], [31, 4.4, 2.8]]) ell(t, ...q([x, y]), r, r * .7, '#ffffff'); });
  },
  pudding(d, q, Q) {
    const ice = Q([[9, 23], [11, 16], [16, 10], [22, 7], [31, 7], [37, 10], [42, 16], [44, 23], [42, 28], [40, 24], [36, 23], [34, 27], [31, 23], [26, 22], [22, 23], [20, 26], [17, 23], [14, 25], [12, 29]]);
    part(d, t => { poly(t, ice, '#fff8ee'); poly(t, Q([[34, 9], [37, 10], [42, 16], [44, 23], [42, 28], [40, 23], [38, 15]]), '#dccfc9'); line(t, Q([[13, 16], [17, 11], [21, 9]]), '#ffffff'); }, ice);
    for (const s of [-1, 1]) part(d, t => { const [x, y] = q([26, 7]).map(Math.round); [[2, -1, 3], [4, -3, 4], [6, -2, 4], [8, -3, 3]].forEach(([i, j, h]) => rect(t, x + s * i - (s < 0 ? 1 : 0), y + j, 2, h, s < 0 ? '#56b05c' : '#2f8a45')); line(t, [[x + s * 2, y], [x + s * 8, y - 2]], '#1f5f32'); });
    part(d, t => { const [x, y] = q([26, 6]).map(Math.round); for (const [i, j] of [[-2, 0], [2, 0], [0, -3]]) ell(t, x + i, y + j, 2, 2, '#e23b4e'); for (const [i, j] of [[-3, -1], [1, -1], [-1, -4]]) put(t, x + i, y + j, '#ffc0c0'); });
  },
  cauldron(d, q, Q, P, f) {
    const K = SKIN.cauldron[0], b = i => Math.sin(f * TAU / 24 + i * 2.1);
    part(d, t => { poly(t, Q([[13, 20], [14, 14 + b(0)], [18, 11 + b(1)], [23, 13], [27, 9 + b(2)], [32, 12], [36, 11 + b(3)], [39, 15], [39, 20]]), BLOW[1]); poly(t, Q([[33, 13], [36, 12 + b(3)], [39, 15], [39, 20], [34, 20]]), BLOW[0]); line(t, Q([[15, 15 + b(0)], [18, 12 + b(1)]]), BLOW[3]); line(t, Q([[25, 11 + b(2)], [27, 10 + b(2)]]), BLOW[3]); });
    for (const [x, z, r] of [[20, 0, 2.6], [31, 17, 3.2], [26, 32, 2]]) { const k = ((f + z) % 48) / 48; if (k < .8) part(d, t => { const [u, v] = q([x + Math.sin(k * 9) * 1.4, 11 - k * 14]); ell(t, u, v, r * Math.min(1, k * 5), r * Math.min(1, k * 5), BLOW[2]); put(t, u - 1, v - 1, BLOW[3]); }); }
    part(d, t => { poly(t, Q([[7, 19], [45, 19], [46, 22], [44, 25], [8, 25], [6, 22]]), K[2]); line(t, Q([[8, 19], [44, 19]]), K[4]); line(t, Q([[8, 25], [44, 25]]), K[0]); poly(t, Q([[38, 20], [45, 20], [45, 24], [38, 24]]), K[1]); });
    part(d, t => { for (const [x, h] of [[13, 7], [16, 4], [34, 5], [39, 9]]) { const [u, v] = q([x, 18]).map(Math.round); rect(t, u - 1, v, 3, h, BLOW[1]); rect(t, u - 1, v, 1, h - 1, BLOW[2]); put(t, u, v + h, BLOW[1]); } });
  },
});
/* what is painted on his stone, before his face goes on. dome: his top is round, without a vent */
const TILE = ['#8fe8ff', '#ff9ad0', '#ffe08a', '#c4a6ff'];
const PAINT = {
  disco: { dome: 1, on(d, P, T, g, f) { dyed(d, 17 + T, 44 + g, (x, y, c) => { const v = y - T + 60, w = Math.max(6, 15.5 - ((y - 32 - T / 2) / 12.5) ** 2 * 7), u = Math.asin(Math.max(-1, Math.min(1, (x - 26) / w))) * 5.4 + 40; const face = Math.abs(x - 26.5 - P.tx) < 11 && y > 26 + T && y < 39 + g; if (v % 4 === 0) return face ? '#93a0c8' : '#5b6488'; const i = Math.floor(u / 1.9), j = Math.floor(v / 4); if (Math.floor((Math.asin(Math.max(-1, Math.min(1, (x - 27) / w))) * 5.4 + 40) / 1.9) !== i) return face ? '#93a0c8' : '#7480a6'; if (face) return hash(i + j * 9 + Math.floor(f / 16)) > .85 ? '#d3dcf4' : c; const n = hash(i * 7.3 + j * 3.1 + Math.floor((f + j * 5 + i * 3) / 16) * .37); return n > .86 ? '#ffffff' : n > .6 ? mix(c, TILE[(i * 3 + j) & 3], .75) : n < .2 ? mix(c, '#5b6488', .5) : c; }); } },
  quartz: { dome: 1, on(d, P, T, g) { for (const l of [[[11, 31 + T], [17, 26 + T], [16, 38 + g], [20, 43 + g]], [[17, 26 + T], [26, 23 + T], [36, 26 + T], [41, 31 + T]], [[36, 26 + T], [37, 38 + g], [31, 44 + g]], [[16, 38 + g], [11, 34 + g]], [[37, 38 + g], [41, 35 + g]], [[20, 43 + g], [26, 40 + g], [31, 44 + g]]]) line(d, l, '#ffd3e6'); dyed(d, 24 + T, 44 + g, (x, y, c) => (x > 37 && y > 28 + T && c !== '#ffd3e6' ? '#c65a92' : x < 16 && y < 36 + g && y > 28 + T && c !== '#ffd3e6' ? '#ffc4de' : null)); } },
  cactus: { dome: 1, on(d, P, T, g) { for (const x of [-12, -7, 0, 7, 12]) { const l = [[26 + x * .45, 19 + T], [26 + x * .95, 25 + T], [26 + x * 1.06, 33 + T], [26 + x * .8, 41 + g]]; if (Math.abs(x) > 6) line(d, l, '#2f8049'); } for (const [x, y] of [[14, 27], [13, 34], [16, 40], [22, 22], [30, 21], [37, 25], [39, 31], [38, 37], [33, 41], [25, 42], [19, 24], [34, 23]]) { const v = y + (y > 32 ? g : T); put(d, x, v, '#fffbe0'); put(d, x - 1, v - 1, '#fffbe0'); put(d, x + 1, v - 1, '#fffbe0'); } } },
  chick: { dome: 1, on(d, P, T, g) { dyed(d, 36 + g, 44 + g, (x, y) => (((x - 26) / 9) ** 2 + ((y - 43 - g) / 6) ** 2 < 1 ? '#ffe588' : null)); for (const [x, y] of [[14, 33], [16, 38], [36, 40], [38, 34], [21, 41], [31, 42]]) line(d, [[x, y + g], [x + 1, y + 1 + g], [x + 2, y + g]], '#e6a52a'); } },
  beach: { dome: 1, on(d, P, T, g) { dyed(d, 17 + T, 44 + g, (x, y, c) => { const w = Math.max(4, 15.5 * Math.sqrt(Math.max(.05, 1 - ((y - 31 - T / 2) / 15) ** 2))), u = Math.asin(Math.max(-1, Math.min(1, (x - 26) / w))) / Math.PI, dark = x > 37 || y > 42 + g || (x > 34 && y > 39 + g); const z = Math.max(0, Math.min(1, (y - 18 - T) / 11)), m = .09 + .13 * z, k = u < -m - .14 ? 0 : u < -m ? 1 : u < m ? 2 : u < m + .13 ? 3 : 4; return [dark ? '#b8323c' : '#f0505e', '#ffd34d', null, dark ? '#2a6fb0' : '#3f9be0', dark ? '#2f8a56' : '#46b874'][k]; }); } },
  snow: { dome: 1, on() {} },
  pudding: { dome: 1, on(d, P, T, g) { for (const [x, y, k] of [[14, 32, 0], [16, 38, 1], [20, 42, 0], [26, 41, 1], [32, 42, 0], [37, 37, 1], [39, 32, 0], [35, 40, 0], [23, 38, 0]]) { const v = y + (y > 33 ? g : T); rect(d, x, v, 2, 2, k ? '#d9992e' : '#2b1512'); put(d, x, v, k ? '#ffd98a' : '#8f5a44'); } } },
  acorn: { on(d, P, T, g, f, o) { for (const x of [15, 20, 33, 38]) line(d, [[x, 28 + T], [x + (x < 26 ? 1 : -1), 36 + g], [x + (x < 26 ? 4 : -4), 42 + g]], x > 26 ? '#9a5c2a' : '#e6ad6c'); if (!o.sit) part(d, t => poly(t, [[23, 43 + g], [29, 43 + g], [26, Math.min(46, 46 + g)]], '#6b3d1c')); } },
  cauldron: { on(d, P, T, g) { for (const [x, s] of [[10, -1], [42, 1]]) part(d, t => { for (const [i, j, h] of [[0, -3, 1], [s, -3, 1], [2 * s, -3, 1], [3 * s, -2, 4], [2 * s, 2, 1], [s, 2, 1], [0, 2, 1]]) rect(t, x + i, 30 + j + T, 1, h, i === 3 * s && s > 0 ? '#565b73' : '#8289a6'); }); line(d, [[13, 34 + g], [14, 39 + g], [17, 42 + g]], '#8289a6'); } },
};
/* a round top on his body, in the colours of his stone */
function dome(d, T, R) {
  part(d, t => { const o = [[12, 29 + T], [13, 24 + T], [16, 20 + T], [21, 17 + T], [31, 17 + T], [36, 20 + T], [39, 24 + T], [40, 29 + T]]; poly(t, o, R[2]); poly(t, [[12, 29 + T], [13, 24 + T], [16, 20 + T], [21, 17 + T], [24, 17 + T], [18, 22 + T], [16, 29 + T]], R[3]); poly(t, [[34, 19 + T], [36, 20 + T], [39, 24 + T], [40, 29 + T], [37, 29 + T], [36, 23 + T]], R[1]); });
  rect(d, 13, 27 + T, 27, 4, R[2]); rect(d, 12, 27 + T, 4, 4, R[3]); rect(d, 37, 27 + T, 4, 4, R[1]);
}
/* the round top of a costume while he melts: it goes down with him, flatter and wider, and what sits on it with it */
function sunk(d, g, R) {
  const k = g.k, y = Math.round(g.top) + 4, h = 11, w = lerp(14, 11, k), m = i => mix(R[i], i > 1 ? L2 : L1, .95 * g.soft(0));
  part(d, t => { for (let j = 0; j <= h; j++) { const n = w * Math.sqrt(Math.max(0, 1 - (j / (h + .6)) ** 2.4)); for (let x = Math.round(26 - n); x <= Math.round(26 + n); x++) put(t, x, y - j, m(x < 26 - n * .55 ? 3 : x > 26 + n * .7 ? 1 : 2)); } });
  for (let x = Math.round(26 - w); x <= Math.round(26 + w); x++) for (const j of [1, 2]) put(d, x, y + j, m(x < 26 - w * .55 ? 3 : x > 26 + w * .7 ? 1 : 2));
}
/* round the neck, for somebody who hasn't got one: g is how low he sits, c where his face turned */
const NECK = {
  scarf(d, g, c, P, f) {
    const C = ['#1f3a72', '#3559b5', '#5f86dc', '#f3e3cf'], w = wave(f, 48) - P.dx * .3, e = Math.min(47 + g / 2, P.sit ? 45 : 47);   // sitting down, its end lies on the ground
    part(d, t => { poly(t, [[31 + c, 41 + g], [36 + c, 41 + g], [38 + c + w, e], [33 + c + w, e]], C[1]); line(t, [[33 + c + w, e - 3], [37 + c + w, e - 3]], C[3]); line(t, [[33 + c + w, e], [38 + c + w, e]], C[3]); });
    const band = [[12, 37 + g], [18, 39 + g], [26, 40 + g], [34, 39 + g], [41, 36 + g], [41, 40 + g], [35, 43 + g], [26, 44 + g], [17, 43 + g], [12, 41 + g]];
    part(d, t => { poly(t, band, C[1]); line(t, [[13, 38 + g], [19, 40 + g], [26, 41 + g]], C[2]); line(t, [[17, 43 + g], [26, 44 + g], [35, 43 + g], [40, 40 + g]], C[0]); for (const x of [17, 23, 30, 36]) line(t, [[x + c, 39 + g], [x - 1 + c, 43 + g]], C[3]); }, band);
  },
  /* a red bag with a star on it and a letter looking out */
  satchel(d, g, c, P, f) {
    const y = Math.min(39 + g, P.sit ? 38 : 40), x = 34 + Math.round(wave(f, 48) * .4 - P.dx * .1);
    part(d, t => { poly(t, [[12, 36 + g], [20, 39 + g], [x + 2, y + 2], [x + 2, y + 3], [20, 41 + g], [12, 38 + g]], RED[1]); line(t, [[12, 36 + g], [20, 39 + g]], RED[2]); });
    part(d, t => { poly(t, [[x + 3, y - 2], [x + 9, y - 3], [x + 10, y + 1], [x + 3, y + 1]], '#ffffff'); line(t, [[x + 4, y - 1], [x + 8, y - 1]], '#cfd6ea'); });
    part(d, t => { rect(t, x, y, 13, 8, RED[1]); line(t, [[x, y], [x + 11, y]], RED[3]); line(t, [[x, y + 1], [x, y + 6]], RED[2]); line(t, [[x + 1, y + 7], [x + 12, y + 7], [x + 12, y + 1]], RED[0]); line(t, [[x + 1, y + 4], [x + 11, y + 4]], RED[0]); });
    art(d, x + 4, y + 2, ['..w..', 'wyyyy', '.yyy.', 'yy.yy'], { y: '#ffc83d', w: '#fff0b0' });
  },
  bow(d, g, c) {
    const x = 26 + c, y = 41 + g;
    part(d, t => { poly(t, [[x - 1, y], [x - 7, y - 3], [x - 7, y + 3]], RED[2]); poly(t, [[x + 1, y], [x + 7, y - 3], [x + 7, y + 3]], RED[1]); line(t, [[x - 7, y - 3], [x - 3, y - 1]], RED[3]); rect(t, x - 1, y - 1, 3, 3, RED[2]); put(t, x - 1, y - 1, RED[3]); });
  },
  amulet(d, g, c, P) {
    const x = 26 + c, y = 43 + g, on = Math.max(.15, Math.min(1, P.glow));
    [[12, 37], [15, 39], [18, 40], [22, 41], [30, 41], [34, 40], [37, 39], [40, 37]].forEach(([u, v], i) => { rect(d, u + (i > 1 && i < 6 ? c : 0), v + g, 2, 1, GOLD[2]); put(d, u + 1 + (i > 1 && i < 6 ? c : 0), v + 1 + g, GOLD[0]); });
    part(d, t => { ell(t, x, y, 3.4, 3.4, GOLD[1]); line(t, [[x - 2, y - 2], [x, y - 3]], GOLD[3]); ell(t, x, y, 1.8, 1.8, mix('#5b5560', '#5fd0c0', on)); put(t, x - 1, y - 1, mix('#7d7888', '#dffcf5', on)); });
  },
};

/* ---- costumes: what covers his stone ---- */
const ROBE = ['#3b281e', '#5c4030', '#7a5842', '#241812'], LINEN = ['#a8977a', '#d8c9a8', '#efe4c8'], MOSS = ['#2f5a2a', '#4c8a3a', '#6fb04e', '#a4da78'];
/* what is stone in these rows of his body gets another colour */
const dyed = (d, y0, y1, of) => { for (let y = y0; y <= y1; y++) for (let x = 10; x < 43; x++) { const i = (y + oy) * W + x + ox, c = d[i]; if (c && c !== INK && c.length < 8) { const n = of(x, y, c); if (n) d[i] = n; } } };
const cap = (d, x, y, s = 1) => part(d, t => { rect(t, x, y - 2, s, 3, '#f3e3cf'); rect(t, x - 2, y - 3, 4 + s, 1, '#b3262f'); rect(t, x - 1, y - 4, 2 + s, 1, '#e23b32'); put(t, x - 1, y - 3, '#ffffff'); put(t, x + s, y - 4, '#ffffff'); });
/* it hangs round his face. When something is under it, it goes up like a hat, and when he melts it sinks into what is left */
function hood(d, P, T, by, melt) {
  const up = Math.abs(P.hy) > 2 || melt ? P.hy : 0, at = (x, y) => [x, Math.min(46, y + up)], low = 41 + by - (melt ? 12 * melt : 0), edge = Math.min(29 + T, low - 1);
  part(d, t => {
    poly(t, [at(9, low), at(9, 27 + T), at(14, 18 + T), at(22, 12 + T), at(27, 10 + T), at(34, 14 + T), at(40, 20 + T), at(43, 28 + T), at(43, low), at(39, low), at(38, edge), at(34, 25 + T), at(18, 25 + T), at(14, edge), at(13, low)], ROBE[1]);
    poly(t, [at(34, 14 + T), at(40, 20 + T), at(43, 28 + T), at(43, low), at(40, low), at(40, 28 + T), at(35, 21 + T)], ROBE[0]);
    line(t, [at(10, 30 + T), at(15, 19 + T), at(23, 13 + T)], ROBE[2]); line(t, [at(14, edge), at(18, 25 + T), at(34, 25 + T), at(38, edge)], ROBE[0]);
  });
}
function mossTop(d, T) {
  const top = [[12, 28 + T], [13, 23 + T], [17, 19 + T], [22, 18 + T], [30, 17 + T], [35, 19 + T], [39, 23 + T], [40, 28 + T]];
  part(d, t => { poly(t, top, MOSS[1]); poly(t, [[13, 25 + T], [14, 22 + T], [18, 19 + T], [30, 17 + T], [34, 19 + T], [24, 21 + T], [17, 24 + T]], MOSS[2]); for (const [x, y] of [[17, 21], [22, 19], [27, 18], [20, 23]]) put(t, x, y + T, MOSS[3]); for (const [x, y] of [[30, 22], [35, 23], [25, 23], [37, 26]]) put(t, x, y + T, MOSS[0]); });
  cap(d, 19, 20 + T); cap(d, 33, 19 + T, 2);
  part(d, t => { const x = 27, y = 14 + T; rect(t, x, y, 1, 4, MOSS[1]); rect(t, x - 1, y - 3, 3, 3, '#ffffff'); rect(t, x - 2, y - 2, 5, 1, '#ffffff'); put(t, x, y - 2, '#ffd45e'); });
}
const SUITS = {
  pudding() {},
  /* a carrot, and a scarf */
  snow: (d, P, T, g, o) => { const x = 26 + Math.round(P.tx), y = 34 + g + Math.round(P.br / 2); NECK.scarf(d, g, Math.round(P.tx / 2), P, o.f || 0); part(d, t => { rect(t, x - 1, y - 2, 3, 2, '#ff9a2e'); rect(t, x - 1, y - 1, 5, 1, '#ff9a2e'); rect(t, x - 1, y, 3, 1, '#e0701c'); }); },
  disco() {}, quartz() {}, cactus() {}, beach() {}, acorn() {}, cauldron() {},
  /* a beak where his mouth was */
  chick: (d, P, T, g, o) => { const x = 26 + Math.round(P.tx), y = 34 + g + Math.round(P.br / 2), b = ['open', 'o', 'yawn', 'grin'].includes(o.mouth) ? 2 : 0; rect(d, x - 3, y + 1, 8, 5, '#ffd34d'); if (b) part(d, t => { rect(t, x - 1, y + 2, 4, 2, '#8a2f1c'); rect(t, x - 1, y + 4, 4, 1, '#e07a1c'); }); part(d, t => { rect(t, x - 1, y - 1, 4, 1, '#ffb84a'); rect(t, x - 2, y, 6, 1, '#ff9a2e'); rect(t, x - 1, y + 1, 4, 1, '#e07a1c'); if (!b) rect(t, x, y + 2, 2, 1, '#c96414'); }); },
  /* nobody has moved him in a very long time */
  moss: (d, P, T, g) => {
    const u = T + Math.min(0, Math.round(P.hy));          // the fringe hangs from the cap, so it goes up with it
    dyed(d, 24 + u, 29 + u, (x, y) => { const low = 26 + u + [0, 1, 2, 1, 0, 0, 1, 3, 2, 0, 0, 1][x % 12]; return x > 16 && x < 37 && y > 26 + u || y > low ? null : x < 24 ? MOSS[2] : MOSS[1]; });
    dyed(d, 37 + g, 45, (x, y) => (x < 17 && y > 38 + g || x > 34 && y > 37 + g || (x * 7 + y * 3) % 23 < 2) && y < 45 ? (x < 17 ? MOSS[2] : MOSS[(x + y) % 5 ? 1 : 0]) : null);
    part(d, t => { put(t, 37, 40 + g, '#ffd45e'); rect(t, 36, 39 + g, 3, 1, '#ffb0c8'); rect(t, 36, 41 + g, 3, 1, '#ffb0c8'); put(t, 36, 40 + g, '#ffb0c8'); put(t, 38, 40 + g, '#ffb0c8'); });
  },
  /* a robe, crossed over his chest, and a belt */
  hood: (d, P, T, g) => {
    const c = Math.round(P.tx / 3);
    dyed(d, 38 + g, 45, (x, y) => { const v = y - 38 - g, z = Math.abs(x - 26 - c); return y > 45 - 1 ? null : v === 4 ? '#8a5a2c' : v === 5 ? (x === 26 + c ? GOLD[2] : '#5f3b1a') : v < 4 && z < 5 - v ? LINEN[z === 4 - v ? 0 : x < 26 + c ? 2 : 1] : x < 18 ? ROBE[2] : x > 35 ? ROBE[0] : ROBE[1]; });
  },
  /* orange stone in plates, and trunks */
  clay: (d, P) => { const Q = { ...P, dx: 0, dy: 0 }; trunks(d, Q); plates(d, Q); },
};

/* ---- the whole figure ---- */
/* A sleeve or the staff in front of the hat can leave a sliver of brim showing on its far side, cut off from
   the rest. That reads as a mistake, so what is left of a cut piece goes when it is that small. */
function slivers(hat, top) {
  const near = i => [i - 1, i + 1, i - W, i + W, i - W - 1, i - W + 1, i + W - 1, i + W + 1].filter(j => j >= 0 && j < hat.length);
  const islands = on => { const id = new Int32Array(hat.length), size = [0]; for (let s = 0; s < hat.length; s++) if (on(s) && !id[s]) { const n = size.length, q = [s]; id[s] = n; for (let h = 0; h < q.length; h++) for (const j of near(q[h])) if (on(j) && !id[j]) { id[j] = n; q.push(j); } size.push(q.length); } return { id, size }; };
  const cloth = i => hat[i] && hat[i] !== INK, all = islands(cloth), seen = islands(i => cloth(i) && !top[i]), gone = [];
  for (let i = 0; i < hat.length; i++) if (seen.id[i] && seen.size[seen.id[i]] < 18 && seen.size[seen.id[i]] < .6 * all.size[all.id[i]]) gone.push(i);
  for (const i of gone) hat[i] = null;
  for (const i of gone) for (const j of near(i)) if (hat[j] === INK && !near(j).some(k => cloth(k) && !top[k])) hat[j] = null;
}
/* Without a hat: a rough stone top instead of a flat cut, and a vent with a little flame where other people have hair. */
function bareTop(d, T, R, lava, P, f, cover) {
  const g = Math.max(0, Math.min(1, P.glow)), high = 7 * g + .8 * Math.sin(f * TAU / 12) * g, lean = 1.4 * Math.sin(f * TAU / 16) - P.dx * .2;
  if (g > .15 && !cover) part(d, t => {
    const x = 27, y = 19 + T;
    poly(t, [[x - 4, y], [x - 4, y - high * .45], [x - 2 + lean, y - high * .75], [x + lean * 1.6, y - high - 1], [x + 2 + lean, y - high * .6], [x + 4, y - high * .5], [x + 3, y]], L0);
    poly(t, [[x - 2, y], [x - 2, y - high * .4], [x + lean, y - high * .65], [x + 2, y - high * .35], [x + 2, y]], L1);
    line(t, [[x, y], [x + lean * .4, y - high * .3]], L2);
  });
  const top = [[13, 27 + T], [14, 23 + T], [18, 20 + T], [22, 21 + T], [24, 18 + T], [31, 18 + T], [34, 20 + T], [37, 22 + T], [39, 27 + T]];
  part(d, t => { poly(t, top, R[2]); poly(t, [[13, 27 + T], [14, 23 + T], [18, 20 + T], [21, 21 + T], [17, 24 + T], [16, 27 + T]], R[3]); poly(t, [[32, 18 + T], [34, 20 + T], [37, 22 + T], [39, 27 + T], [35, 27 + T], [34, 23 + T]], R[1]); line(t, [[18, 20 + T], [21, 21 + T]], R[4]); line(t, [[24, 18 + T], [26, 18 + T]], R[4]); });
  rect(d, 13, 26 + T, 26, 3, R[2]); rect(d, 13, 26 + T, 3, 3, R[3]); rect(d, 36, 26 + T, 3, 3, R[1]);          // no line where the two pieces meet
  rect(d, 25, 18 + T, 5, 1, INK); rect(d, 26, 18 + T, 3, 1, lava); line(d, [[27, 19 + T], [28, 21 + T], [30, 22 + T], [30, 24 + T]], lava);
}
/* what only sits on top of the head doesn't slip down over the eyes when he nods off, as a hat with a brim does */
/* What comes from outside (player/addons.js), worn like his own: { rows, pal, w, h, x, y }, x and y are the spot of it that sits on him. Without a picture it goes again */
const lentOn = (d, x, y, p) => part(d, t => art(t, Math.round(x) - p.x, Math.round(y) - p.y, p.rows, p.pal));
const tailor = {
  bite: ['eat', 'shroom'], // what he plays with a snack from outside, and what is drawn in it that it stands in for
  head: (id, p) => { for (const l of [OPEN_TOP, ON_TOP]) if (p && !l.includes(id)) l.push(id); else if (!p && l.includes(id)) l.splice(l.indexOf(id), 1); if (p) NEW_HATS[id] = (d, q) => lentOn(d, ...q([26, 18]), p); else delete NEW_HATS[id]; },
  neck: (id, p) => { if (p) NECK[id] = (d, g, c) => lentOn(d, 26 + c, 41 + g, p); else delete NECK[id]; },
};
const ON_TOP = ['party', 'flowers', 'crown', 'disco', 'quartz', 'cactus', 'beach', 'pudding', 'snow'];
/* the tops that belong to the body: they don't fly up when he is dropped or shaken, only when something comes out of him */
const STUCK = ['disco', 'quartz', 'cactus', 'beach', 'cauldron', 'pudding'], OPENS = ['coin', 'hattoss', 'pop', 'crystals', 'dragon', 'scarves'];
function figure(d, P, o) {
  if (P.hy > 1.5 && !o.melt && ON_TOP.includes(P.hat || o.outfit)) P = { ...P, hy: 1.5 };
  ox = OX + Math.round(P.dx); oy = OY + Math.round(P.dy);
  const skin = SKIN[o.full], tone = i => mix(mix(mix(skin ? skin[0][i] : ROCK[i], HOT[i], P.heat), '#6a6a70', P.cold * .5), CLAY[i], P.clay), R = [0, 1, 2, 3, 4].map(tone);
  const cool = mix(COLD, CLAY[1], P.clay), lava = skin ? skin[1] : P.glow <= 0 ? cool : P.glow < 1 ? mix(cool, L1, P.glow) : mix(L1, L2, P.glow - 1), core = skin ? R[4] : P.glow < 1 ? mix(cool, L2, P.glow) : mix(L2, WHITE, P.glow - 1);
  const r = Math.round, by = r(P.by), br = r(P.br), tx = r(P.tx), T = by + br;            // T: how far the top of the body has dropped
  const crack = (...ls) => { for (const l of ls) line(d, l, lava); for (const l of ls) put(d, ...l[l.length >> 1], core); };
  const S = [[P.s0x, P.s0y], [P.s1x, P.s1y]], flat = Math.abs(P.s0x - P.s1x) > Math.abs(P.s0y - P.s1y), side = Math.sign(P.s0x - P.s1x) || 1;

  // staff
  const pole = () => {
    if (P.guitar) return guitar(d, P);
    if (P.rod === 'none') return; if (P.rod === 'saber') { const [a, b, c, e] = [P.s0x, P.s0y, P.s1x, P.s1y], n = Math.hypot(a - c, b - e) || 1, u = (a - c) / n, v = (b - e) / n; if (P.power > 2) { const at = [...Array(Math.max(1, Math.round(n - 7))).keys()].map(i => [c + u * (7 + i), e + v * (7 + i)]); for (const [z, w, k] of [[1, 4, SABER[0]], [0, 2, SABER[1]]]) for (const [x, y] of at) rect(d, Math.round(x) - z, Math.round(y) - z, w, w, k); for (const [x, y] of at) put(d, x, y, WHITE); } part(d, t => { for (const i of [0, 1]) line(t, [[c + i * Math.abs(v), e + i * Math.abs(u)], [c + u * 7 + i * Math.abs(v), e + v * 7 + i * Math.abs(u)]], i ? '#7b8fa6' : '#cfdbe8'); }); return; }
    const look = STAFF[P.staff] || STAFF.plain, g = look.gem.map(c => P.gem < 1 ? look.solid ? c : mix('#5b5560', c, P.gem) : mix(c, WHITE, (P.gem - 1) * .7)), down = P.s0y > P.s1y ? -1 : 1;
    const pl = t => (u, v, c) => { if (flat) put(t, r(P.s0x) - side * v, r(P.s0y) + u, c); else put(t, r(P.s0x) + u, r(P.s0y) + down * v, c); };
    const stick = t => {
      const [[a, b], [c, e]] = S.map(p => p.map(r)); poly(t, flat ? [[a, b - 1], [a, b + 1], [c, e + 1], [c, e - 1]] : [[a - 1, b], [a + 1, b], [c + 1, e], [c - 1, e]], look.wood[1]);
      line(t, flat ? [[a, b - 1], [c, e - 1]] : [[a - 1, b], [c - 1, e]], look.wood[2]);
      if (look.hilt) for (let i = 0, n = Math.max(Math.abs(c - a), Math.abs(e - b)); i <= n; i++) if (i > n * look.hilt) for (const w of [-1, 0, 1]) pl2(t, lerp(a, c, i / n) + (flat ? 0 : w), lerp(b, e, i / n) + (flat ? w : 0), i < n * look.hilt + 1 || i > n - 2 ? '#e0a52a' : i % 3 ? (w < 0 ? '#aab2c2' : '#6b7484') : '#23262e');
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
  if (!o.sit && !o.ball && !(o.melt > .45) && !P.moai) legs();
  if (o.melt && o.melt < .7) { const g = sag(P, o.f || 0), z = ease(ramp(o.melt, 0, .6)), [a, b] = g.at(40, 34), [u, v] = g.at(33, 41); part(d, t => { const x = lerp(P.ax, u, z), y = lerp(P.ay, v, z); for (const i of [-1, 0, 1]) line(t, [[a + i, b], [x + i, y]], R[2]); rect(t, x - 2, y - 1, 5, 3, R[2]); rect(t, x - 1, y - 2, 3, 5, R[2]); }); }

  // the inside of the hood, once it is up so far that you look into it
  if ((P.hat || o.outfit) === 'hood' && !o.ball && !o.melt && P.hy < -1) { const u = T + r(P.hy); poly(d, [[14, 32 + T], [14, 29 + u], [18, 24 + u], [34, 24 + u], [39, 29 + u], [39, 32 + T]], ROBE[3]); }

  // body
  if (P.moai) moai(d, P.look, o); else if (o.melt) { molten(d, P, R, lava, core, o.f || 0); const g = sag(P, o.f || 0), low = P.melt; if (skin && PAINT[o.full].dome) sunk(d, g, R); const n = low > .66 || o.eye === 'shut'; for (const [x, s] of [[21, 0], [32, 1]]) { const [u, v] = g.at(x, 31), y = lerp(v, 43, low); if (n) { rect(d, u - 1, y, 3, 1, INK); put(d, u - 2, y + 1, INK); put(d, u + 2, y + 1, INK); } else eye(d, r(u) - 3, r(y) - 3, low > .36 ? 'half' : o.eye, P.lx, P.ly, !!s, R[2]); } const [u, v] = g.at(27, 36); if (n) rect(d, u - 1, lerp(v + 1, 45, low), 3, 1, INK); else { const [mx, my, m] = MOUTH[o.mouth]; art(d, r(u) - 2 + mx, r(v) - 1 + my, m, { k: INK, w: WHITE, r: L0 }); } } else if (o.ball) boulder(d, o.ball[0], R, lava, core, o.full); else {
  const g = by, body = [[15, 24 + T], [37, 24 + T], [41, 30 + T], [41, 36 + g], [36, 42 + g], [28, 44 + g], [19, 43 + g], [12, 38 + g], [11, 30 + T]];
  part(d, t => {
    poly(t, body, R[2]); poly(t, [[12, 28 + T], [16, 27 + T], [15, 36 + g], [18, 43 + g], [12, 38 + g], [11, 31 + T]], R[3]);
    poly(t, [[36, 42 + g], [41, 36 + g], [41, 29 + T], [37, 31 + T], [37, 37 + g], [30, 40 + g], [24, 43 + g], [28, 44 + g]], R[1]); poly(t, [[19, 43 + g], [24, 40 + g], [30, 41 + g], [28, 44 + g]], R[0]);
  }, body);
  const c = r(P.tx / 3);
  if (!skin) crack([[41, 31 + T], [38 + c, 32 + T], [37 + c, 36 + g], [34 + c, 37 + g], [33 + c, 41 + g]], [[37 + c, 36 + g], [40, 38 + g]], [[11, 34 + g], [14 + c, 35 + g], [15 + c, 38 + g], [18 + c, 39 + g]], [[15 + c, 38 + g], [14, 40 + g]], [[26, 43 + g], [26, 41 + g], [24, 40 + g]]);
  if (skin && PAINT[o.full].dome) dome(d, T, R);
  else if ((P.bare || P.hat === 'none' || P.band || !P.hat && (P.hy < -3 || OPEN_TOP.includes(o.outfit))) && !o.under && !(P.crown > .05)) bareTop(d, T, R, lava, P, o.f || 0, P.plug || P.band || !P.hat && (o.outfit === 'crown' || String(o.outfit).includes(':')) && P.hy >= -3);
  if (skin) PAINT[o.full].on(d, P, T, by, o.f || 0, o);
  if (o.sit) legs();

  // face
  const fy = by + r(P.br / 2), lx = P.lx, ly = P.ly;
  eye(d, 18 + tx, 28 + fy, o.eye, lx, ly, false, R[2]); eye(d, 29 + tx, 28 + fy, o.eye2 || o.eye, lx, ly, true, R[2]);
  const [mx, my, m] = MOUTH[o.mouth]; art(d, 25 + tx + mx, 35 + fy + my, m, { k: INK, w: WHITE, r: L0 });
  for (const x of [16, 34]) { const b = o.blush ? 3 : 2; rect(d, x + tx + (x < 20 ? 1 : 3 - b), 36 + fy, b, o.blush || 1, o.blush ? '#ff8f5a' : skin ? '#ff8fa8' : lava); }

  }

  if (o.full && !o.ball && !(o.melt > .3)) SUITS[o.full](d, P, T, by, o);
  if (NECK[o.neck] && !o.ball && !o.melt) NECK[o.neck](d, by, r(P.tx / 2), P, o.f || 0);

  // arms: shoulder, then a fist
  const arm = (x, y, u, v, light) => part(d, t => {
    u = r(u); v = r(v); for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]]) line(t, [[x + i - (x < 26), y + j - 1], [u + i - 1, v + j - 1]], R[2]);
    rect(t, u - 2, v - 1, 5, 3, R[2]); rect(t, u - 1, v - 2, 3, 5, R[2]); line(t, [[u - 1, v - 2], [u + 1, v - 2]], light); put(t, r((x * 2 + u) / 3), r((y * 2 + v) / 3), lava);
    if (o.full === 'clay') { rect(t, u - 3, v - 2, 7, 5, R[2]); rect(t, u - 2, v - 3, 5, 7, R[2]); line(t, [[u - 2, v - 3], [u + 2, v - 3]], light); for (const i of [-1, 1]) rect(t, u + i, v - 1, 1, 3, R[0]); }
    if (o.full === 'hood') for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (t[j * W + i] && Math.hypot(i - ox - u, j - oy - v) > 3.6) t[j * W + i] = j - oy < y ? ROBE[2] : ROBE[1];          // a sleeve
  });
  if (o.front === 1) pole();
  if (o.ball || o.melt > .5) o.hold = 2;
  const holding = () => { if (o.hold === 2) return; if (o.hold) { const slip = o.melt ? ease(ramp(o.melt, 0, .5)) : 0, u = lerp(P.s0x, P.s1x, P.grip + (.93 - P.grip) * slip) + 1, v = lerp(P.s0y, P.s1y, P.grip + (.93 - P.grip) * slip); arm(...(o.melt ? sag(P, o.f || 0).at(13, 34) : [13, 34 + by]), u, v, R[4]); line(d, [[r(u) - 1, r(v)], [r(u) + 1, r(v)]], R[0]); } else arm(13, 33 + by, P.bx, P.bz, R[4]); if (P.gloves) glove(d, r(P.bx), r(P.bz)); };
  if (flat && o.front !== 2) holding();
  const raised = (P.ay < 30 || o.full === 'hood') && !o.behindHat, free = () => { if (!o.ball && !o.melt && !P.moai) arm(40, 34 + by, P.ax, P.ay, R[3]); if (P.gloves) glove(d, r(P.ax), r(P.ay)); };
  if (!raised) free(); o.under?.(d);
  if (P.crown > .05) hollow(d, t => { for (const [x, h, w, c] of [[18, 6, 1, 0], [34, 7, 1, 1], [22, 11, 1, 1], [30, 10, 1, 0], [26, 15, 2, 2]]) { const z = h * P.crown, y = 27; if (z > 2) part(t, l => { poly(l, [[x - w, y], [x - w, y - z + w], [x, y - z], [x + w, y - z + w], [x + w, y]], ['#7a4fc0', '#9a6be0', '#c39bff'][c]); line(l, [[x - w, y], [x - w, y - z + w]], '#ead9ff'); }); } });
  o.behindHat?.(d);

  if (P.beard || o.neck === 'beard' && !o.ball && !o.melt) { const y = by, m0 = P.beard ? 0 : 3, q = P.beard ? 0 : r(P.tx / 2);          // worn as a piece it stays under the eyes
    part(d, t => { poly(t, [[14 + q, 34 + m0 + y], [22 + q, 33 + m0 + y], [26 + q, 35 + (m0 && 2) + y], [30 + q, 33 + m0 + y], [38 + q, 34 + m0 + y], [36, 41 + y], [30, Math.min(47 + y, 45)], [26, Math.min(50 + y, 47)], [22, Math.min(46 + y, 45)], [16, 41 + y]], '#c9c6d2'); for (const x of [19, 24, 28, 33]) line(t, [[x, 38 + y], [x + (x < 26 ? 2 : -2), Math.min(45 + y, 45)]], '#9c99a8'); }); const [mx, my, m] = MOUTH[o.mouth]; art(d, 25 + tx + mx, 35 + y + my, m, { k: INK, w: WHITE, r: L0 }); }
  if (P.band) { part(d, t => { rect(t, 13, 24 + T, 27, 3, RED[2]); rect(t, 13, 24 + T, 27, 1, RED[3]); }); part(d, t => { line(t, [[41, 25 + T], [45, 27 + T + wave(o.f || 0, 4)], [48, 26 + T]], RED[2]); line(t, [[41, 26 + T], [44, 30 + T], [46, 31 + T + wave(o.f || 0, 4)]], RED[1]); }); }

  // hat, on a layer of its own
  const under = d; d = layer();
  const hatY = T + P.hy, q = ([x, y], tip = 0) => [x + P.hx + P.tilt * (22 - y) / 9 + P.tipx * tip, y + hatY + P.tilt * (x - 26) / 14 + P.tipy * tip], Q = (pts, w = []) => pts.map((p, i) => q(p, w[i]));
  const hat_ = P.hat || o.outfit;
  if (hat_ === 'none') { /* bare rock */ } else if (skin && o.ball) { /* rolled up, there is no top */ } else if (NEW_HATS[hat_]) NEW_HATS[hat_](d, q, Q, P, o.f || 0); else if (hat_ === 'moss') { if (!o.ball) mossTop(d, T + Math.round(P.hy) - (o.melt ? 1 : 0)); } else if (hat_ === 'hood') { if (!o.ball) hood(d, P, T, by, o.melt); }
  else if (hat_ === 'santa') {
    const cone = Q([[11, 22], [14, 14], [19, 7], [26, 3], [33, 3], [40, 7], [44, 13], [45, 18], [41, 19], [39, 14], [36, 12], [38, 17], [41, 22]], [0, 0, .1, .2, .4, .8, 1, 1, 1, .9, .5, .1, 0]);
    part(d, t => { poly(t, cone, RED[2]); poly(t, Q([[31, 3], [40, 7], [44, 13], [45, 18], [41, 19], [39, 14], [35, 11], [38, 17], [41, 22], [33, 22], [34, 14], [31, 9]], [.4, .8, 1, 1, 1, .9, .5, .1, 0, 0, .1, .2]), RED[1]); line(t, Q([[14, 18], [17, 11], [21, 7], [26, 5]], [0, 0, .1, .2]), RED[3]); line(t, Q([[36, 12], [33, 10]], [.5, .3]), RED[0]); }, cone);
    part(d, t => { poly(t, Q([[9, 22], [43, 22], [43, 26], [9, 26]]), '#f6f1ec'); for (let i = 0; i < 7; i++) { const [x, y] = q([10.5 + i * 5.2, 24 + (i % 2) * .8]); ell(t, x, y, 3.6, 3.2, '#f6f1ec'); } for (let i = 0; i < 7; i++) { const [x, y] = q([10.5 + i * 5.2, 24 + (i % 2) * .8]); line(t, [[x - 2, y + 2], [x + 2, y + 2]], '#c6bfd0'); put(t, x + 1, y, '#e2dbe2'); } });
    const [x, y] = q([44, 20], 1); part(d, t => { ell(t, x, y, 3.7, 3.7, '#fffaf2'); line(t, [[x - 1, y + 3], [x + 2, y + 2]], '#c6bfd0'); put(t, x + 3, y + 1, '#c6bfd0'); put(t, x + 1, y - 1, '#e2dbe2'); });
  } else if (hat_ === 'woolly') {
    const [px] = q([27, 3], 1), up = Math.max(-3, Math.min(3, P.tipy)), py = q([27, 3])[1] + up / 2; part(d, t => { ell(t, px, py, 4.6 + up / 8, 4.2 - up / 5, '#f3e3cf'); for (const [a, b] of [[-2, 1], [1, 2], [2, -1], [-1, -2], [3, 1]]) put(t, px + a, py + b, '#cfb798'); });
    for (const [x, s] of [[11, -1], [41, 1]]) { const [u, v] = q([x, 28]); part(d, t => { ell(t, u, v, 3, 4, WOOL[1]); line(t, [[u, v + 4], [u + s, v + 8]], '#f3e3cf'); }); }
    const dome = Q([[11, 22], [12, 14], [17, 8], [23, 6], [31, 6], [37, 8], [41, 14], [42, 22]]);
    part(d, t => { poly(t, dome, WOOL[1]); for (const [y, c] of [[10, '#f3e3cf'], [11, '#f3e3cf'], [14, HAT[2]], [15, HAT[2]], [16, HAT[2]]]) for (let x = 10; x < 43; x++) put(t, ...q([x, y + (y === 14 ? x % 2 : 0)]), c); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (t[y * W + x] && x - ox - P.hx > 34 + (y - oy - hatY) * .12) t[y * W + x] = mix(t[y * W + x], '#0b2a30', .32); }, dome);
    part(d, t => { poly(t, Q([[9, 20], [26, 19], [44, 20], [44, 26], [26, 25], [9, 26]]), WOOL[2]); for (let x = 10; x < 44; x += 3) { const [u, v] = q([x, 20]).map(Math.round); rect(t, u, v, 1, 6, WOOL[0]); } });
  } else {
    const HAT_ = HATS[hat_] || HAT, BAND_ = HATS[hat_] ? HAT_[0] : BAND, cold = hat_ === 'frost', brim = Q([[6, 25], [14, 21], [38, 21], [46, 25], [45, 28], [36, 26], [16, 26], [8, 28]]);
    if (cold) part(d, t => { for (const [x, h] of [[11, 4], [15, 2], [21, 3], [33, 2], [38, 4], [42, 3]]) line(t, [q([x, 27]), q([x, 27 + h])], h > 3 ? ICE[1] : ICE[2]); });
    TRIMS[hat_]?.back?.(d, q, Q);
    part(d, t => { poly(t, brim, HAT_[2]); poly(t, Q([[8, 27], [16, 25], [36, 25], [45, 27], [45, 28], [36, 27], [16, 27], [8, 28]]), HAT_[0]); line(t, Q([[8, 24], [14, 22]]), HAT_[3]); });
    const cone = Q([[12, 21], [17, 13], [22, 6], [28, 3], [33, 3], [37, 5], [41, 8], [42, 13], [39, 14], [37, 10], [34, 10], [36, 15], [40, 21]], [0, 0, .1, .3, .45, .7, 1, 1, 1, .8, .5, 0, 0]);
    part(d, t => {
      poly(t, cone, HAT_[2]); poly(t, Q([[29, 3], [37, 5], [41, 8], [42, 13], [39, 14], [37, 9], [32, 9], [33, 15], [36, 21], [39, 21], [36, 10]], [.3, .7, 1, 1, 1, .8, .4, 0, 0, 0, .5]), HAT_[1]);
      line(t, Q([[15, 18], [18, 12], [23, 6], [28, 4]], [0, 0, .1, .3]), HAT_[3]); poly(t, Q([[13, 18], [39, 18], [40, 21], [12, 21]]), cold ? '#234a6b' : BAND_);
    }, cone);
    const base = cold ? '#234a6b' : BAND, lit = hat_ === 'grey' ? HAT_[1] : cold ? ICE[2] : RUNE, rune = P.glow < 1 ? mix(base, lit, Math.max(.25, P.glow)) : mix(lit, '#fff0c0', P.glow - 1);
    [[16, 19], [17, 20], [20, 20], [21, 19], [24, 19], [25, 20], [28, 20], [29, 19], [32, 19], [33, 20]].forEach(p => TRIMS[hat_]?.plain || put(d, ...q(p), rune));
    if (hat_ === 'blue') { for (const [x, y, n] of [[21, 13, 1], [32, 16, 1], [27, 8, 1], [18, 16, 0], [36, 12, 0]]) star(d, ...q([x, y]).map(Math.round), n, '#ffe08a'); }
    TRIMS[hat_]?.front?.(d, q, Q);
    if (cold) {                                          // snow lies on whatever faces up
      const lay = (pts, w) => part(d, t => { for (let i = 0; i < pts.length; i++) { const [x, y, a] = pts[i], [u, v] = q([x, y], w[i]); ell(t, u, v, a, a * .62, SNOW); } for (let i = 0; i < pts.length; i++) { const [x, y, a] = pts[i], [u, v] = q([x, y], w[i]); line(t, [[u - a / 2, v + a * .5], [u + a / 2, v + a * .5]], SHADE); } });
      lay([[22, 7, 2.4], [26, 4, 3.2], [31, 3, 3.4], [36, 4, 2.6]], [.1, .2, .4, .7]); lay([[9, 24, 2.6], [13, 22, 3]], [0, 0]); lay([[38, 22, 3], [43, 24, 2.6]], [0, 0]);
    }
  }
  const hat = d; d = layer();
  if (raised) free();
  if (o.front === 2 || !flat && !o.front) pole(); if (!flat || o.front === 2) holding();          // the staff is always held out in front, never tucked behind the hat
  slivers(hat, d); for (let i = 0; i < d.length; i++) { const c = d[i] || hat[i]; if (c) under[i] = c; }
  ox = OX; oy = OY;
}

/* rolled up: the cracks and the closed eyes go round, the light stays where it is */
function boulder(d, a, R, lava, core, full) {
  const X = 26, Y = 34.5, at = (z, b) => [X + Math.cos(a + b) * z, Y + Math.sin(a + b) * z];
  part(d, t => { ell(t, X, Y, 13, 12.5, R[1]); ell(t, X - 1, Y - 1, 11.5, 11, R[2]); for (const b of [0, 1.7, 3.3, 4.9]) { const [x, y] = at(11, b); rect(t, x - 1, y - 1, 3, 3, R[1]); } line(t, [[X - 9, Y + 1], [X - 8, Y - 5], [X - 5, Y - 8]], R[4]); });
  if (full === 'moss') for (const [b, z] of [[-1.57, 7.5], [-.7, 4], [-2.5, 4.5], [1.2, 3.5]]) { const [x, y] = at(12 - z / 2, b); ell(d, x, y, z, z * .62, MOSS[1]); ell(d, x - 1, y - 1, z * .6, z * .35, MOSS[2]); }
  if (full === 'disco' || full === 'beach') for (let y = -12; y < 13; y++) for (let x = -13; x < 14; x++) { const i = (Math.round(Y) + y + oy) * W + X + x + ox, c = d[i], z = Math.hypot(x, y); if (!c || c === INK || z > 12.6) continue; const b = Math.atan2(y, x) - a + TAU * 4, k = Math.floor(b / TAU * 6) % 6;
    if (full === 'beach') d[i] = z < 3 ? '#ffffff' : ['#f0505e', '#ffffff', '#3f9be0', '#ffd34d', '#ffffff', '#46b874'][k]; else { const u = x * Math.cos(a) + y * Math.sin(a) + 60, v = y * Math.cos(a) - x * Math.sin(a) + 60, n = hash(Math.floor(u / 4) * 7.3 + Math.floor(v / 4) * 3.1); d[i] = u % 4 < 1 || v % 4 < 1 ? '#7480a6' : n > .8 ? '#ffffff' : n > .5 ? mix(c, TILE[Math.floor(n * 40) & 3], .7) : c; } }
  else for (const b of [.5, 2.4, 4.1]) { line(d, [at(12, b), at(9, b + .15), at(8, b - .2), at(5, b)], lava); put(d, ...at(8, b - .2), core); }
  for (const s of [-.42, .42]) { const [x, y] = at(6.5, -1.57 + s); rect(d, x - 1, y, 4, 1, INK); put(d, x - 1, y - 1, INK); put(d, x + 2, y - 1, INK); }
}
/* Going soft. It is the same body all the way: every row of it sinks and spreads, the bottom rows first, and
   whatever is on it (cracks, eyes, cheeks) goes along. Setting again, the top comes up first. */
const EDGE = [[0, 15, 37], [.3, 11, 41], [.6, 11.6, 41], [.7, 12, 40], [.9, 16, 36], [1, 19, 28]];           // v from top to bottom, left and right
const sag = (P, f) => {
  const k = P.melt, soft = v => ease(ramp(k * 1.35 - (P.rise ? v : 1 - v) * .35, 0, 1)), top = lerp(24, 37, k), foot = lerp(44, 47, ramp(k, 0, .3)), wob = arc(k) * 1.3 + (k > .9 ? .4 : 0);
  const side = v => { let i = 0; while (i < EDGE.length - 2 && v > EDGE[i + 1][0]) i++; const [a, l, r] = EDGE[i], [b, l2, r2] = EDGE[i + 1], t = ramp(v, a, b), m = soft(v), h = Math.sqrt(Math.max(0, 1 - (1 - v) ** 2)) * (v > .94 ? 23.6 : 25); return [lerp(lerp(l, l2, t), 26 - h - 1, m) + wob * Math.sin(v * 9 + f * .45), lerp(lerp(r, r2, t), 26 + h + 1, m) + wob * Math.sin(v * 8 + 2 - f * .4)]; };
  const at = (x, y) => { const v = Math.max(0, Math.min(1, (y - 24) / 20)); let i = 0; while (i < EDGE.length - 2 && v > EDGE[i + 1][0]) i++; const [a, l, r] = EDGE[i], [b, l2, r2] = EDGE[i + 1], t = ramp(v, a, b), L = lerp(l, l2, t), Z = lerp(r, r2, t), [q, w] = side(v); return [q + Math.max(0, Math.min(1, (x - L) / (Z - L))) * (w - q), lerp(top, foot, v)]; };
  return { k, top, foot, side, at, soft };
};
function molten(d, P, R, lava, core, f) {
  const { k, top, foot, side, at, soft } = sag(P, f), a = Math.round(top), b = Math.round(foot);
  part(d, t => { for (let y = a; y <= b; y++) { const v = (y - top) / (foot - top), [l, r] = side(Math.max(0, Math.min(1, v))), m = soft(Math.max(0, v)), n = r - l; for (let x = Math.round(l); x <= Math.round(r); x++) { const u = (x - l) / n; put(t, x, y, mix(u < .16 + .1 * m ? R[3] : u > .84 - .06 * m || v > .92 ? R[1] : R[2], v < .5 && u > .2 && u < .75 ? L2 : L1, m * .95)); } } });
  for (const c of [[[41, 31], [38, 32], [37, 36], [34, 37], [33, 41]], [[11, 34], [14, 35], [15, 38], [18, 39]], [[26, 43], [26, 41], [24, 40]]]) if (k < .75) { const q = c.map(p => at(...p)); line(d, q, lava); put(d, ...q[2], core); }
  for (let i = 0; i < 4; i++) { const u = [17, 23, 30, 35][i], q = (f * .7 + i * 5) % 14 / 14; if (k > .08 && k < .85) { const [x, y] = at(u, 26 + q * 17); rect(d, x, y, 2, 2, L2); put(d, x, y - 1, L1); } }        // it runs down him
}
/* fn drawn at size k (0 to 1, or [across, down]) around (x, y): how a thing arrives and leaves without popping */
const grow = (d, k, x, y, fn) => {
  const [a, b] = Array.isArray(k) ? k : [k, k]; if (a >= 1 && b >= 1) return fn(d); if (a < .08 || b < .08) return;
  const t = layer(); fn(t); const cx = Math.round(x) + ox, cy = Math.round(y) + oy;
  for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) { const p = Math.round(cx + (u - cx) / Math.min(1, a)), q = Math.round(cy + (v - cy) / Math.min(1, b)), c = p >= 0 && q >= 0 && p < W && q < H && t[q * W + p]; if (c) d[v * W + u] = c; }
};
/* every loose piece of layer t, each shrunk to size k towards the middle of its own bottom edge */
const pieces = (d, t, k, free) => {
  const seen = new Uint8Array(W * H);
  for (let s = 0; s < t.length; s++) if (t[s] && !seen[s]) {
    const q = [s]; seen[s] = 1; let l = W, r = 0, b = 0; for (let h = 0; h < q.length; h++) { const x = q[h] % W, y = q[h] / W | 0; l = Math.min(l, x); r = Math.max(r, x); b = Math.max(b, y); for (let v = y - 1; v < y + 2; v++) for (let u = x - 1; u < x + 2; u++) { const i = v * W + u; if (u >= 0 && v >= 0 && u < W && v < H && t[i] && !seen[i]) { seen[i] = 1; q.push(i); } } }
    const mine = new Set(q), m = (l + r) / 2, w = Math.ceil((r - l) / 2 * k), top = Math.min(...q) / W | 0;
    for (let y = b - Math.ceil((b - top) * k); y <= b; y++) for (let x = Math.round(m - w); x <= m + w; x++) { const i = Math.round(b + (y - b) / k) * W + Math.round(m + (x - m) / k), j = y * W + x; if (mine.has(i) && !(free && d[j])) d[j] = t[i]; }
  }
};
/* things that come up through the floor: whatever is below it stays hidden */
const ground = (d, fn, y = FLOOR + OY) => { const t = layer(); fn(t); for (let i = 0; i < W * (y + 1); i++) if (t[i]) d[i] = t[i]; };

/* ---- sparks and things ---- */
const star = (d, x, y, n, c = GEM[2]) => { for (let i = -n; i <= n; i++) { put(d, x + i, y, c); put(d, x, y + i, c); } put(d, x, y, WHITE); };
const heart = (d, x, y, c) => art(d, x - 2, y - 2, ['#.#.', '###.', '###.', '.#..'].map(s => s), { '#': c });
const bigHeart = (d, x, y, c) => art(d, x - 3, y - 3, ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'], { '#': c });
/* a and b: the frames between which new ones leave; whatever is on its way still finishes */
const embers = (d, f, x, y, n = 5, up = 18, w = 5, every = 24, a = -1e9, b = 1e9) => { for (let i = 0; i < n; i++) { const p = (f + i * every / n) % every, k = p / every; if (f - p < a || f - p > b) continue; put(d, x + (hash(i) - .5) * w * 2 + Math.sin(k * 5 + i * 2) * 2, y - k * up, k > .75 ? L0 : EMBER[i % 3]); } };
const smoke = (d, f, x, y, n = 3, a = -1e9, b = 1e9) => { for (let i = 0; i < n; i++) { const p = (f + i * 24 / n) % 24, k = p / 24; if (f - p < a || f - p > b) continue; const z = k < .55 ? 1 + k * 3 : .4 + 2.3 * (1 - k) / .45; ell(d, x + Math.sin(k * 4 + i) * 2, y - k * 15, z, z, k > .6 ? '#3a3742' : '#5d5967'); } };
const flare = (d, P, f, n = 1) => { const [x, y] = gemAt(P); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .5, k = 6 + (f + i * 2) % 6 * n; put(d, x + Math.cos(a) * k, y + Math.sin(a) * k, i % 2 ? L2 : GEM[2]); } };
const zz = (d, f, x, y) => { for (const o of [0, 24]) { const k = (f + o) % 48; if (k < 42) art(d, x + k / 7 + Math.sin(k / 6) * 1.5, y - k / 4, k > 20 ? ['####', '..#.', '.#..', '####'] : ['###', '.#.', '###'], { '#': k > 32 ? '#7a5a4a' : '#ffd9a0' }); } };
const dust = (d, k, x, y = FLOOR) => { if (k >= 0 && k < 6) for (const s of [-1, 1]) { put(d, x + s * (8 + k * 2), y - k / 2, '#8a8494'); put(d, x + s * (6 + k * 2), y - 1 - k / 3, '#6b6675'); } };
let ROOM = null;                                         // how far the page goes to each side of his feet and up, in pixels of the drawing
/* where a bubble w x h has to go so that the edge of the page doesn't cut it off */
const onPage = (x, y, w, h) => { if (!ROOM) return [x, y]; const lo = 26 - ROOM[0] + 2, hi = 26 + ROOM[1] - w - 2; return [Math.max(lo, Math.min(x, Math.max(lo, hi))), Math.max(y, FLOOR - ROOM[2] + 2)]; };
const bubble = (d, x0, y0, w, h, draw, k = 1) => { const [x, y] = onPage(x0, y0, w, h + 2); return grow(d, k, x + 2, y + h + 2, d => { part(d, t => { rect(t, x + 1, y, w - 2, h, PAPER); rect(t, x, y + 1, w, h - 2, PAPER); rect(t, x + 2, y + h, 3, 1, PAPER); put(t, x + 2, y + h + 1, PAPER); }); draw?.(x, y, d); }); };
const bubbleR = (d, x0, y0, w, h, draw, k = 1) => { const [x, y] = onPage(x0, y0, w, h + 2); return grow(d, k, x + w - 3, y + h + 2, d => { part(d, t => { rect(t, x + 1, y, w - 2, h, PAPER); rect(t, x, y + 1, w, h - 2, PAPER); rect(t, x + w - 5, y + h, 3, 1, PAPER); put(t, x + w - 3, y + h + 1, PAPER); }); draw?.(x, y, d); }); };
const confetti = (d, f, x, y, k0, c) => { const k = f - k0; if (k < 0 || k > 16) return; for (let i = 0; i < 12; i++) { const a = i * TAU / 12, z = Math.sqrt(k) * 3.4; put(d, x + Math.cos(a) * z, y + Math.sin(a) * z * .85 + k * k * .025, k > 12 ? L0 : i % 2 ? c : GEM[2]); if (k < 12) put(d, x + Math.cos(a) * z * .6, y + Math.sin(a) * z * .5, k < 6 ? GEM[3] : c); } if (k < 2) star(d, x, y, 2); };
const hexRock = (d, x, y, w = 3, top = ROCK[3], h = 5, hot = 0) => part(d, t => { rect(t, x - w, y - h, w * 2 + 1, h + 1, ROCK[1]); rect(t, x - w, y - h, w, h + 1, ROCK[2]); rect(t, x - w + 1, y - h - 1, w * 2 - 1, 2, top); if (hot) for (let j = 1; j < h; j += 2) put(t, x + (j % 4 > 1 ? 1 : 0), y - j, L1); });

/* the top of his head without the lid on: hollow, with a rim all the way round */
const bowl = (d, deep) => { part(d, t => { ell(t, 26, 24.4, 12, 3.6, ROCK[3]); line(t, [[15, 24], [18, 22], [26, 21], [33, 22]], ROCK[4]); }); ell(d, 26, 24.6, 9.6, 2.3, '#1d1418'); ell(d, 26, 25.4, 7, 1.2, deep); };
/* what fn draws stands in that hollow: the near lip hides its foot */
const hollow = (d, fn) => { const t = layer(); fn(t); for (let v = 0; v < H; v++) for (let u = 0; u < W; u++) { const c = t[v * W + u], g = u - ox - 26, lip = Math.abs(g) < 9.6 ? 24.6 + 2.3 * Math.sqrt(1 - (g / 9.6) ** 2) : 22; if (c && v - oy <= lip) d[v * W + u] = c; } };

/* What can come out of the hat, or back from a walk. (x, y) is the middle of its bottom edge. */
/* his book of runes, held up; o 0 shut to 1 open, turn 0 to 1 is a page on its way over. The cover goes over column by column
   and the back moves to the middle, so shut or open it is the same book */
const tome = (d, x, y, o, turn = 0) => {
  const w = 10, h = 10, s = Math.round(x) - 5 + Math.round(5 * o), INKED = '#b39a80'; y = Math.round(y);
  const leaf = (u, v, n, b, body, edge) => { const m = Math.round(Math.abs(u)), up = c => (m ? Math.round(v * c / m) : 0), g = Math.sign(u); part(d, t => { if (m < 2) rect(t, s, y - b - n + 1 - v, 1, n + v, edge); else for (let c = 0; c <= m; c++) rect(t, s + g * c, y - b - n + 1 - up(c), 1, n, c === (g > 0 ? 0 : m) ? edge : body); }); return (from, to, j, c) => { for (let i = from; i <= Math.min(to, m - 1); i++) rect(d, s + g * i, y - b - j - up(i), 1, 1, c); }; };
  const page = (on, right) => { for (let j = 1; j < h; j++) on(1, w - 1, j, right ? '#fff8e8' : PAPER); for (let j = h - 2, i = 0; j > 2; j -= 2, i++) on(2, 7 - i % 2 * 2, j, right && !i ? L0 : INKED); };
  const rune = (on, u) => { for (const [i, j] of [[.4, 6], [.6, 6], [.5, 5], [.4, 4], [.6, 4]]) on(Math.round(u * i), Math.round(u * i), j, L2); };
  const cover = (u, v) => leaf(u, v, h, 0, '#8a3b22', '#c8683a');
  if (o < .04) return rune(cover(w, 0), w);
  page(cover(w, 0), 1); const u = Math.cos(Math.PI * o) * w, on = cover(u, Math.round(Math.sin(Math.PI * o) * 4)); if (u < -2) page(on); else if (u > 3) rune(on, u);
  rect(d, s, y - h + 1, 1, h, '#cdbfa3'); if (turn > 0 && turn < 1) { const a = Math.PI * turn, u = Math.cos(a) * (w - 1), on = leaf(u, Math.round(Math.sin(a) * 4), h - 2, 1, '#fff8e8', '#e3d5b8'); if (Math.abs(u) > 5) for (const j of [2, 4]) on(3, 6, j, INKED); }
};
const ITEMS = {
  lavafish: (d, x, y) => { part(d, t => art(t, x - 3, y - 4, ['..##...', '.#####.#', '########', '.#####.#', '..##....'], { '#': L2 })); put(d, x - 1, y - 3, INK); },   // the one from `fishing`
  book: (d, x, y) => tome(d, x, y, 0),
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
/* a thing always stands on whole pixels, or it would change its outline on the way */
for (const k in ITEMS) { const fn = ITEMS[k]; ITEMS[k] = (d, x, y, ...a) => fn(d, Math.round(x), Math.round(y), ...a); }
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
function kid(d, x, y, kind, f = 0, { job, hop = 0, face = 0, mood, gear } = {}) {
  const { c, w, h, top, hot } = KIDS[kind]; x = Math.round(x); y = Math.round(y - hop); const step = job === 'walk' || job === 'carry' || job === 'star' ? f % 6 < 3 : 0, busy = job === 'hammer' && f % 8 < 3 ? 1 : 0, b = y - 1 + busy, up = Math.round(b - h);
  part(d, t => { rect(t, x - 3, y - (step ? 1 : 0) - (hop ? -1 : 0), 2, 1, c[1]); rect(t, x + 2, y - (step ? 0 : 1) + (hop ? 1 : 0), 2, 1, c[1]); poly(t, [[x - w + 2, up], [x + w - 2, up], [x + w, up + 3], [x + w - 1, b], [x - w + 1, b], [x - w, up + 3]], c[2]); line(t, [[x - w + 2, up], [x - w, up + 3]], c[4]); line(t, [[x + w, up + 3], [x + w - 1, b]], c[1]); top(t, x, up, f); });
  if (hot) { put(d, x - 3, b - 1, L1); put(d, x + 3, b - 2, L1); put(d, x + 2, b - 1, L2); }
  const ey = up + (h > 6 ? 4 : 3), blink = f % 41 < 2;
  for (const i of [-2, 1]) if (mood === 'happy') { put(d, x + i + face, ey, INK); put(d, x + i + 1 + face, ey, INK); put(d, x + i + face + (i < 0 ? -1 : 2), ey + 1, INK); } else if (blink) rect(d, x + i + face, ey + 1, 2, 1, INK); else { rect(d, x + i + face, ey, 2, 2, INK); put(d, x + i + face + (face > 0 ? 1 : 0), ey, WHITE); }
  const lid = up - (kind === 'slate' ? 2 : 5);
  if (gear) part(d, t => { if (gear === 'fedora') { rect(t, x - 6, up - 1, 13, 1, '#7a5232'); rect(t, x - 3, up - 5, 7, 4, '#96683f'); rect(t, x - 3, up - 2, 7, 1, '#3b281e'); put(t, x, up - 5, '#7a5232'); } else if (gear === 'crown') { rect(t, x - 3, up - 3, 7, 2, L2); for (const i of [-3, 0, 3]) put(t, x + i, up - 4, L2); put(t, x, up - 3, CANDY); } else if (gear === 'helm') { rect(t, x - 4, up - 3, 9, 4, '#a9bccf'); rect(t, x - 4, up - 3, 9, 1, '#e3edf6'); rect(t, x, up - 7, 2, 4, CANDY); } else if (gear === 'blanket') { poly(t, [[x - 6, y], [x - 6, up + 1], [x - 2, up - 2], [x + 2, up - 2], [x + 6, up + 1], [x + 6, y], [x + 5, y], [x + 5, up + 1], [x - 5, up + 1], [x - 5, y]], '#f1ece6'); } });
  if (job === 'star') ITEMS.star(d, x, lid - 1, f);
  if (job === 'carry') part(d, t => { rect(t, x - 3, lid - 4, 7, 4, L2); rect(t, x - 3, lid - 4, 7, 1, '#ffe9b0'); rect(t, x - 1, lid - 2, 3, 1, INK); });
  if (job === 'hammer') { const s = face < 0 ? -1 : 1, hit = f % 8 < 3; part(d, t => { line(t, hit ? [[x + s * w, b - 2], [x + s * (w + 4), b - 2]] : [[x + s * w, b - 3], [x + s * (w + 2), b - 8]], WOOD[2]); rect(t, x + s * (w + (hit ? 4 : 2)) - 1, hit ? b - 3 : b - 10, 3, hit ? 4 : 3, '#a9bccf'); }); if (hit) { put(d, x + s * (w + 6), b - 2, L2); put(d, x + s * (w + 5), b - 5 - f % 8, L1); } }
  if (job === 'read') { part(d, t => { rect(t, x - 4, b - 2, 9, 4, PAPER); }); for (let i = 0; i < 2; i++) rect(d, x - 3, b - 1 + i * 2, 3 + (f >> 2) % 4, 1, i ? '#b39a80' : L0); }
  if (job === 'think') for (let i = 0; i < 3; i++) if ((f >> 2) % 4 > i) put(d, x + w + 1 + i * 2, up - 1 - i, GEM[2]);
}

/* Fetching something out of the hat: he lifts it, reaches under, and it comes out. */
/* a thing somebody handed him is there already (o.joined); otherwise it comes from under his hat, in the first frames */
const fromHat = (f, o) => o.joined ? 1 : ease(ramp(f, 1, 7));
const taking = (p, u) => (u >= 1 ? p : { ...p, ax: lerp(36, p.ax ?? 43, u), ay: lerp(27, p.ay ?? 39, u), hy: (p.hy || 0) - 7 * arc(Math.min(1, u * .8 + .1)), ly: -1, mouth: 'o' });
const pull = (a, k, P) => {                             // k 0 → 1 over the whole move
  const lift = bump(k, .1, .42, .62, .86), up = bump(k, .02, .4, .6, .95), out = ease(ramp(k, .3, .95)), [tx, ty] = a.at;
  Object.assign(P, { hy: P.hy - 8 * lift, tilt: P.tilt - 1.2 * lift, ax: lerp(P.ax, 42, up), ay: lerp(P.ay, 23, up) });
  const x = lerp(33, tx, out), y = lerp(29, ty, out) - 2 * arc(out);
  if (a.fist) { const on = ease(ramp(k, .36, .6)); P.ax = lerp(P.ax, x + MUG, on); P.ay = lerp(P.ay, y - 3, on); }   // by the handle, all the way
  return { x, y, under: k < .62, k };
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
   once      plays a single time, then he goes back to waiting
   keep      what he holds stays the same size at both ends (held: only at the start)
   curl      he tucks himself in before he rolls, and unrolls after */
const A = {};
const add = (id, group, name, def) => { A[id] = { group, name, len: LOOP, ...def }; };

/* how far a scroll or a book is open: it opens once it is out of the hat, and closes before it goes back */
const open = P => ease(Math.min(ramp(P._.age, 0, 7), ramp(P._.left, 0, 7)));

// waiting
add('idle', 'Waiting', 'Breathes', { pose: f => ({ track: 1, br: wave(f, 2) > .2 ? 1 : 0, tipy: wave(f, 2, -.1) > .2 ? 1 : 0, glow: 1 + .35 * wave(f, 1), gem: 1 + .2 * wave(f, 1, .3) }) });
add('sway', 'Waiting', 'Hums a tune', { pose: f => ({ track: 1, tilt: wave(f), tipx: 2.4 * wave(f, 1, -.1), hx: wave(f), br: wave(f, 2) > 0 ? 1 : 0, l2y: f % 12 < 4 ? -1 : 0, mouth: 'dot', eye: f < 30 ? 'happy' : 'open' }), fx: (d, f) => { const k = f % 24; if (k < 20) art(d, 45 + k / 5 + wave(k, 4), 22 - k / 1.8, ['.##', '.#.', '.#.', '##.', '##.'], { '#': k > 14 ? L0 : f < 24 ? L2 : L1 }); } });
add('stars', 'Waiting', 'Watches the stars', { pose: f => ({ lx: -1.4 * flip(f, 24), ly: -1, tilt: -flip(f, 24, 7), tipx: -flip(f, 24, 9), br: wave(f, 2) > .2 ? 1 : 0, mouth: f % 24 > 8 ? 'smile' : 'o' }), fx: (d, f) => { for (const [x, y, t] of [[48, 2, 0], [55, 10, 14], [-6, -4, 26], [14, -12, 36], [-11, 8, 8]]) { const k = (f + t) % 48; if (k < 22) star(d, x, y, k > 5 && k < 15 ? 2 : k > 2 && k < 19 ? 1 : 0); } } });

// small moments
/* quiet hours: only a hat lies there. Then it lifts, and somebody looks out from under it */
add('over', 'Small moments', 'Just a hat on the edge', { len: 224, about: 'Quiet hours: nobody under it, really', pose: f => { const lift = bump(f, 58, 70, 150, 154), up = bump(f, 52, 66, 158, 176), turn = bump(f, 78, 86, 96, 104) - bump(f, 104, 112, 122, 130), hop = bump(f, 18, 22, 22, 28) + bump(f, 30, 34, 34, 40); return { sunk: 18 - 5 * up, hold: 0, hy: 7 - 9 * lift - 1.5 * hop + 1.5 * bump(f, 154, 156, 158, 164), ax: lerp(43, 41, lift), ay: 39 - 17 * lift, tx: 3 * -turn, lx: -1.6 * turn, eye: f > 136 && f < 150 ? 'wide' : f % 70 > 66 ? 'shut' : 'open', mouth: 'flat', glow: 1 + .4 * lift, tilt: 1.2 * turn, shadow: 0 }; } });
add('hatslip', 'Small moments', 'Hat slips down', { once: 1, pose: f => ({ hy: f < 34 ? 7 * ease(ramp(f, 4, 9)) - 1.5 * arc(ramp(f, 9, 13)) : 7 - 8 * ease(ramp(f, 34, 38)) + ease(ramp(f, 40, 43)), tilt: f > 14 && f < 28 ? wave(f, 6) : 0, tipy: f > 8 && f < 13 ? 2 : 0, ax: lerp(43, 42, bump(f, 26, 31, 40, 46)), ay: 39 - 12 * bump(f, 26, 31, 40, 46) - 3 * bump(f, 34, 38, 40, 46), mouth: f > 8 && f < 36 ? 'o' : 'smile', eye: f < 7 ? 'wide' : f > 37 && f < 45 ? 'happy' : 'open' }) });
add('relight', 'Small moments', 'Relights the crystal', { once: 1, pose: f => { const hit = [22, 31].map(s => f >= s && f < s + 7 ? f - s : -1).find(k => k >= 0) ?? -1, on = f > 34; return { ...staff(0, hit < 0 ? 0 : hit < 4 ? -2 * hit : hit < 5 ? 1 : 0), br: hit > 3 ? 1 : 0, gem: f < 3 ? 1 : f < 10 ? (f % 3 ? .15 : .8) : on ? 1.9 - .9 * ramp(f, 38, 47) : .1, tx: f > 6 && f < 42 ? -2 : 0, lx: f > 6 && f < 42 ? -1 : 0, ly: f > 6 && f < 42 ? -1 : 0, eye: f > 9 && f < 16 ? 'wide' : f > 21 && f < 35 ? 'cross' : f > 37 ? 'happy' : 'open', mouth: f > 9 && f < 20 ? 'o' : f > 19 && f < 35 ? 'flat' : 'smile' }; }, fx: (d, f, P) => { const [x, y] = gemAt(P); smoke(d, f, x, y - 3, 1, 10, 13); dust(d, f - 26, 8); dust(d, f - 35, 8); if (f > 34 && f < 44) flare(d, P, f - 34, 1); } });
add('chip', 'Small moments', 'Loses a chip', { once: 1, pose: f => ({ lx: f > 8 && f < 40 ? 1.6 : 0, ly: f > 8 && f < 30 ? 1 : 0, tx: 2 * bump(f, 8, 12, 38, 44), ax: 43 + 2 * bump(f, 16, 20, 24, 30) - 3 * bump(f, 26, 31, 36, 42), ay: 39 + 5 * bump(f, 16, 20, 22, 28) - 4 * bump(f, 26, 31, 36, 42), by: 2 * bump(f, 15, 19, 22, 27), mouth: f > 6 && f < 30 ? 'o' : f > 31 && f < 44 ? 'grin' : 'smile', eye: f > 5 && f < 16 ? 'wide' : f > 33 && f < 44 ? 'happy' : 'open' }), fx: (d, f) => { if (f < 4 || f > 32) return; let x = 43, y; if (f < 10) y = 32 + (f - 4) ** 2 * .42; else if (f < 13) { y = 46 - 3 * arc((f - 10) / 3); } else y = 46; x += Math.min(4, (f - 4) * .7); if (f > 20) { const k = ease(ramp(f, 20, 32)); x = lerp(47, 41, k); y = lerp(46, 34, k); } part(d, t => { rect(t, x - 1, y - 1, 3, 2, ROCK[3]); put(t, x, y, L1); }); if (f > 30) star(d, 41, 34, 2); } });
add('yawn', 'Small moments', 'Yawns', { once: 1, pose: f => { const k = bump(f, 6, 14, 30, 40); return { br: -2 * k, tipy: -2 * k, ax: 43 + 4 * k, ay: 39 - 15 * k, eye: f > 7 && f < 38 ? 'shut' : 'half', mouth: f > 9 && f < 34 ? 'yawn' : 'flat', glow: 1 - .4 * k }; }, fx: (d, f) => { if (f > 16 && f < 34) put(d, 38, 33 + (f - 16) / 4, '#a8dcea'); } });
add('firefly', 'Small moments', 'Follows a spark', { once: 1, pose: f => { const a = TAU * f / 40; return { tx: 3 * Math.cos(a) * bump(f, 2, 6, 38, 44), lx: 1.8 * Math.cos(a), ly: Math.sin(a), tilt: Math.cos(a), mouth: f > 38 ? 'smile' : 'o', eye: f > 40 ? 'happy' : 'open', gem: 1 + (f > 38 ? .6 : 0) }; }, fx: (d, f, P) => { const a = TAU * f / 40, [gx, gy] = gemAt(P), k = ease(ramp(f, 32, 40)), j = 1 - ease(ramp(f, 0, 6)), m = Math.max(k, j); if (f < 41) { const x = lerp(26 + 27 * Math.cos(a), gx, m), y = lerp(18 + 17 * Math.sin(a), gy, m); star(d, x, y, 1, L2); put(d, x - 2 * Math.sin(a) * -1, y - 2 * Math.cos(a), L1); } } });

// getting a model ready
add('load', 'Loading a model', 'Raises basalt columns', { pose: f => { const t = f % 12, hit = f < 36 ? (t < 7 ? -5 * ease(t / 6) : t < 9 ? 1 : 0) : 0; return { ...staff(0, hit, 0), br: t > 6 && t < 9 && f < 36 ? 1 : 0, dy: 0, tx: 2, lx: 1.6, ly: f > 36 ? 0 : 1, mouth: f > 36 ? 'smile' : 'flat', gem: 1 + (f < 36 && t > 6 ? .8 : 0), ay: 37, ax: 44 }; }, bg: (d, f) => { [[62, 11], [56, 17], [50, 9]].forEach(([x, h], i) => { const s = i * 12 + 7, k = f < 42 ? ease(ramp(f, s, s + 5)) : 1 - ease(ramp(f, 42, 47)); if (k > .02) hexRock(d, x, FLOOR - 1, 2, f - s < 9 ? L1 : ROCK[4], Math.max(1, Math.round(h * k)), 1); }); }, fx: (d, f) => { if (f < 36) dust(d, f % 12 - 7, 8); } });
add('charge', 'Loading a model', 'Warms up', { pose: f => ({ glow: f < 40 ? .1 + 1.7 * ramp(f, 2, 34) : 1.8 - 1.7 * ramp(f, 40, 47), heat: .5 * bump(f, 14, 34, 40, 47), gem: .2 + 1.6 * bump(f, 6, 34, 40, 47), br: f > 22 && f < 40 ? (f % 4 < 2 ? 0 : -1) : 0, eye: f < 38 ? 'shut' : 'open', mouth: 'flat', tipy: -2 * bump(f, 24, 34, 40, 47), ax: 41, ay: 38 }), fx: (d, f) => { embers(d, f, 26, 46, 7, 14, 17, 24, 17, 30); } });

// thinking
add('think', 'Thinking', 'Sparks go round', { pose: f => ({ lx: 1.3 * Math.cos(TAU * f / 24), ly: -1, mouth: 'flat', ax: 34, ay: 40, br: wave(f, 2) > .2 ? 1 : 0, gem: 1.2, glow: 1 + .5 * wave(f, 2), tilt: .5 * wave(f), tipx: wave(f) }), fx: (d, f, P) => { const [x, y] = gemAt(P); for (let i = 0; i < 3; i++) { const a = TAU * (f / 24 + i / 3); for (let j = 0; j < 3; j++) put(d, x + Math.cos(a - j * .28) * 9, y + Math.sin(a - j * .28) * 5, [GEM[3], L2, L1][j]); } } });
add('ponder', 'Thinking', 'Thinks out loud', { pose: f => ({ ax: 32 + wave(f, 4), ay: 41, lx: f < 24 ? 1.6 : -1.6, ly: -1, tx: -flip(f, 24, 6), tilt: -.8 * flip(f, 24, 7), mouth: 'side', eye: 'open' }), fx: (d, f) => bubble(d, 45, 6, 15, 8, (x, y, d) => { for (let i = 0; i < 3; i++) rect(d, x + 3 + i * 4, y + 3 - (Math.floor(f / 6) % 4 === i ? 1 : 0), 2, 2, Math.floor(f / 6) % 4 === i ? L1 : '#b39a80'); }) });
add('deep', 'Thinking', 'Thinks it through', { pose: f => ({ sit: 1, by: 2, eye: 'shut', mouth: 'flat', dy: -5 + 1.4 * wave(f), ...staff(-2, 3 - 1.4 * wave(f)), hold: 0, bx: 15, bz: 42, ax: 38, ay: 42, tipy: wave(f, 1, -.15), glow: 1.4 + .5 * wave(f, 2), gem: 1.4 }), fx: (d, f) => { for (let i = 0; i < 4; i++) { const a = TAU * (f / 48 + i / 4), y = 34 + Math.sin(a) * 5; if (Math.sin(a) > -.2) part(d, t => { rect(t, 26 + Math.cos(a) * 24 - 1, y - 1, 3, 3, ROCK[3]); put(t, 26 + Math.cos(a) * 24, y, L1); }); } }, bg: (d, f) => { for (let i = 0; i < 4; i++) { const a = TAU * (f / 48 + i / 4), y = 34 + Math.sin(a) * 5; if (Math.sin(a) <= -.2) part(d, t => rect(t, 26 + Math.cos(a) * 24 - 1, y - 1, 3, 2, ROCK[2])); } } });

// writing the answer
add('work', 'Writing the answer', 'Sends out tokens', { pose: f => ({ ...staff(-3 + 2 * wave(f, 2), -3 + wave(f, 4), 1 + 2 * wave(f, 2)), tx: 1, lx: 1.4, ly: -.6, mouth: 'smile', br: f % 12 < 6 ? 1 : 0, gem: 1.5, glow: 1 + .5 * (f % 12 < 3), tilt: .6 * wave(f, 2), ax: 44, ay: 35 + wave(f, 2) }), fx: (d, f, P) => { const [x, y] = gemAt(P); for (let i = 0; i < 6; i++) { const k = ((f + i * 8) % 48) / 48, u = lerp(x + 4, 62, k), v = lerp(y, -8 + (i % 3) * 6, ease(Math.min(1, k * 1.6))) - 7 * arc(Math.min(1, k * 1.3)); if (k > .02 && k < .96 && P._.age >= k * 48) part(d, t => rect(t, u, v, [4, 6, 3][i % 3], 3, [L1, L2, PAPER][i % 3])); } } });
add('scribe', 'Writing the answer', 'Writes on a scroll', { item: 'scroll', at: [47, 38], pose: f => ({ tx: 2, lx: 1.6, ly: 1, mouth: 'side', ax: 43 + 2 * wave(f, 6), ay: 36 + (f % 24) / 6, tilt: .8 }), fx: (d, f, P) => { const e = open(P), w = Math.round(lerp(5, 13, e)), y = Math.round(lerp(29, 26, e)), z = Math.round(lerp(38, 43, e)); part(d, t => { rect(t, 45, y + 1, w, z - y, PAPER); rect(t, 44, y, w + 2, 2, '#c9ad7f'); rect(t, 44, z, w + 2, 2, '#c9ad7f'); }); if (e > .95) for (let i = 0; i < 5; i++) { const n = Math.max(0, Math.min([9, 8, 9, 6, 7][i], (f - i * 9) * 1.2)); if (n) rect(d, 47, 30 + i * 2.6, Math.round(n), 1, i % 3 ? '#8d7358' : L0); } } });
add('turbo', 'Writing the answer', 'Flat out', { pose: f => ({ dir: 1, ...gait(f, 1, 2, 6, 3), tipx: -3, tipy: f % 2, ...staff(-4, -3 + f % 2, 4), heat: .55, glow: 1.9, gem: 1.8, eye: 'cross', mouth: 'grin', tilt: -1 }), fx: (d, f) => { for (let i = 0; i < 7; i++) { const k = (f * 5 + i * 17) % 60; if (k < 34) rect(d, 6 - k, 20 + i * 4, 5, 1, i % 2 ? L1 : L0); } embers(d, f * 2, 12, 44, 5, 12, 6); } });
add('juggle', 'Writing the answer', 'Four at once', { pose: f => ({ hold: 0, bx: 6 + 1.5 * wave(f, 4), bz: 30 + 2 * wave(f, 4), ax: 46 - 1.5 * wave(f, 4), ay: 30 - 2 * wave(f, 4), lx: 1.6 * wave(f, 2), ly: -1, ...staff(-7, 0), tilt: .5 * wave(f, 2), mouth: 'open', br: f % 12 < 6 ? 1 : 0 }), fx: (d, f, P) => { for (let i = 0; i < 4; i++) { const k = ((f + i * 12) % 48) / 48, right = k < .5, t = (k % .5) * 2, wait = (i % 2 ? 12 : 24) - P._.age, rest = P._.left - (i % 2 ? 11 : 23), n = Math.max(wait, rest > 0 ? 0 : -rest); let x = right ? lerp(6, 46, t) : lerp(46, 6, t), y = 26 - (right ? 36 : 30) * arc(t); if (n > 9) continue; if (n > 0) { const to = wait > 0 ? (i > 1 ? 6 : 46) : i > 1 ? 46 : 6; x = lerp(to, 25, n / 9); y = lerp(26, 4, n / 9) - 16 * arc(n / 9); } part(d, l => ell(l, x, y, 2, 2, [L1, L2, '#5fd0c0', PAPER][i])); put(d, Math.round(x) - 1, Math.round(y) - 1, WHITE); } } });

// using tools
add('read', 'Using tools', 'Looks it up', { item: 'book', at: [26, 47], pose: f => ({ hold: 0, bx: 15, bz: 41, ax: 38, ay: 41, ly: 1, lx: f % 24 < 12 ? -1 : 1, mouth: 'flat', eye: f > 38 && f < 41 ? 'shut' : 'open', ...staff(-3, 0) }), fx: (d, f, P) => tome(d, 26, 47, open(P), open(P) > .97 ? ramp(f, 14, 23) % 1 : 0) });
add('search', 'Using tools', 'Has a closer look', { item: 'glass', at: [47, 40], pose: f => ({ tx: 3 * wave(f), lx: 1.6 * wave(f), ax: 41 + 8 * (wave(f) + 1) / 2, ay: 36, mouth: 'flat', tilt: wave(f), eye: 'open', by: 1 }), fx: (d, f, P) => { const x = P.ax, y = P.ay; ITEMS.glass(d, x, y + 1); } });
add('cast', 'Using tools', 'Casts a tool call', { pose: f => { const k = f % 48, up = bump(k, 2, 12, 14, 18), out = bump(k, 15, 18, 28, 38); return { ...staff(2 * up - 3 * out, -6 * up, -3 * up + -8 * out), tx: -3 * out, lx: -1.6, eye: k > 10 && k < 30 ? 'cross' : 'open', mouth: k > 14 && k < 28 ? 'open' : k > 36 ? 'smile' : 'flat', gem: 1 + up + .6 * out, glow: 1 + .8 * up, br: up > .5 ? -1 : out > .5 ? 1 : 0, tipx: 3 * out, ax: 43 + 3 * out, ay: 39 - 8 * up, tilt: -out }; }, fx: (d, f, P) => { const [x, y] = gemAt(P); if (f < 16) { for (let i = 0; i < 5; i++) { const r = (15 - f) * 1.1, a = i * TAU / 5 + f * .2; put(d, x + Math.cos(a) * r, y + Math.sin(a) * r, i % 2 ? L2 : L1); } } else if (f < 26) { const u = x - 2 - (f - 16) * 2, v = y - (f - 16) * 1.2; star(d, u, v, 2, L2); for (let i = 1; i < 5; i++) put(d, u + i * 2, v + i * 1.2, i > 2 ? L0 : L1); } else if (f > 30 && f < 44) { const k = ease(ramp(f, 30, 42)); star(d, lerp(-14, x, k), lerp(-10, y, k), 1, '#8fe3d6'); } if (f > 41 && f < 46) flare(d, P, f - 41, .8); } });

// needs you
add('wave', 'Needs you', 'Waves at you', { pose: f => ({ ax: 47 + 2.4 * wave(f, 6), ay: 21 - Math.abs(wave(f, 6)), tilt: -.8, tipx: wave(f, 6), eye: f > 24 && f < 36 ? 'happy' : 'open', mouth: 'grin', br: f % 8 < 4 ? 1 : 0 }) });
add('ask', 'Needs you', 'Has a question', { pose: f => { const p = f < 24 ? (f % 12) / 12 : 0, j = f < 24 ? arc(p) : 0; return { dy: -5 * j, br: f < 24 && (p < .1 || p > .85) ? 1 : 0, tipy: -2 * j, hy: -1.5 * j, ly: -.4, mouth: 'o', ax: 44, ay: 38 - 3 * j }; }, fx: (d, f) => { const y = f < 24 ? -Math.round(2 * arc((f % 12) / 12)) : 0; bubble(d, 45, 1 + y, 11, 11, (x, v, d) => art(d, x + 3, v + 2, ['.###.', '#...#', '...#.', '..#..', '.....', '..#..'], { '#': L0 })); } });
add('tap-foot', 'Needs you', 'Taps a foot', { pose: f => ({ l2y: f % 12 < 5 ? -2 : 0, toe: 1, lx: f < 30 ? 1.6 : 0, ax: 36, ay: 40, mouth: 'flat', eye: f > 34 ? 'half' : 'open', tilt: .8, tx: f < 30 ? 2 : 0 }), fx: (d, f) => { if (f % 12 > 4 && f % 12 < 8) { put(d, 41 + f % 12 - 5, 46, '#8a8494'); put(d, 42 + f % 12 - 5, 44, '#6b6675'); } } });

// done
add('fireworks', 'Done', 'Fireworks', { once: 1, len: 60, pose: f => { const s = [6, 18, 30].some(t => f >= t && f < t + 3), k = bump(f, 0, 5, 46, 56); return { ...staff(k, -5 * k - (s ? 2 : 0), 0), br: s ? 1 : 0, lx: f < 18 ? -1 : f < 30 ? 1 : 0, ly: -1, eye: f > 40 && f < 56 ? 'happy' : 'open', mouth: 'grin', gem: 1.3 + (s ? .7 : 0), ay: 39 - 12 * k, ax: 43 + 3 * k }; }, fx: (d, f, P) => { const [x, y] = gemAt(P); [[6, -8, -8, L1], [18, 50, -8, '#5fd0c0'], [30, 24, -10, L2]].forEach(([t, u, v, c]) => { const k = f - t; if (k >= 0 && k < 6) { const j = k / 6; put(d, lerp(x, u, j), lerp(y - 5, v, j), GEM[3]); put(d, lerp(x, u, j - .12), lerp(y - 5, v, j - .12), L1); } confetti(d, f, u, v, t + 6, c); }); } });
/* Something rattles up there. He lifts the hat, out jumps a coin, and it comes to rest in front of him. */
const COIN = ['..kkkkk..', '.khhhyyk.', 'khyyyyydk', 'khydydydk', 'khyyyyydk', 'kyydddydk', 'kyyyyyydk', '.kyyyddk.', '..kkkkk..'], COINS = { k: '#6d3f17', h: '#fff1a8', y: '#ffd34d', d: '#d99526' };
const coin = (d, x, y, turn = 1) => {                   // (x, y) is the middle of its bottom row; turn 0 is edge on
  const w = Math.max(1, Math.round(4 * Math.abs(turn)));
  COIN.forEach((row, j) => { for (let i = -w; i <= w; i++) { const k = Math.abs(i) === w && row[4 + Math.round(i / w * 4)] === '.' ? '.' : w < 4 && Math.abs(i) === w ? (j && j < 8 ? 'k' : '.') : row[4 + Math.round(i / w * 4)]; if (COINS[k]) put(d, Math.round(x) + i, y - 8 + j, COINS[k]); } });
};
add('coin', 'Bringing you things', 'Finds a coin in the hat', { once: 1, len: 52, pose: f => {
  const rattle = f > 3 && f < 13, up = ease(ramp(f, 13, 18)) * (1 - ease(ramp(f, 27, 31))), after = ramp(f, 31, 35);
  return { hy: -9 * up + (f > 30 && f < 34 ? 1.5 : 0), hx: rattle ? (f % 4 < 2 ? 1 : -1) : -2 * up, tilt: rattle ? (f % 4 < 2 ? .8 : -.8) : -2.5 * up, ax: lerp(43, 42, up), ay: lerp(39, 21, ease(ramp(f, 11, 16)) * (1 - ease(ramp(f, 29, 34)))), br: f > 30 && f < 34 ? 2 : f > 10 && f < 14 ? 1 : 0,
    tx: f > 20 ? 2.5 : 0, lx: f < 18 ? 0 : 1.6, ly: f < 20 ? -1 : f < 26 ? 0 : 1, eye: f > 40 ? 'happy' : f > 17 && f < 30 ? 'wide' : 'open', mouth: f > 34 ? 'grin' : f > 3 && f < 30 ? 'o' : 'smile', blush: after ? 2 : 0 };
}, always: (d, f) => {
  if (f < 17) return;
  const a = ramp(f, 17, 27), b = ramp(f, 27, 32), c = ramp(f, 32, 35), x = a < 1 ? lerp(37, 54, a) : b < 1 ? lerp(54, 59, b) : lerp(59, 60, c), y = a < 1 ? lerp(27, 47, a) - 12 * arc(a) : b < 1 ? 47 - 7 * arc(b) : 47 - 2 * arc(c);
  coin(d, x, Math.round(y), c < 1 ? Math.cos((f - 17) * .85) : 1); if (f > 37 && f < 46) star(d, 64, 38, f > 39 && f < 44 ? 1 : 0, '#fff1a8');
} });
add('hattoss', 'Done', 'Tosses the hat', { once: 1, pose: f => { const t = ramp(f, 10, 30), up = f >= 10 && f <= 30; return { hy: up ? -19 * arc(t) : f > 30 && f < 34 ? 1.5 : 0, tipy: up ? 4 * (t - .5) * -2 : f > 30 && f < 35 ? 2 : 0, tilt: up ? 2 * Math.sin(t * TAU) : 0, br: f > 5 && f < 10 ? 2 : f > 29 && f < 33 ? 2 : 0, ay: f > 6 && f < 34 ? 24 : 39, ax: f > 6 && f < 34 ? 46 : 43, ly: up ? -1 : 0, eye: f > 32 ? 'happy' : 'open', mouth: 'grin' }; }, fx: (d, f) => { if (f > 30 && f < 40) for (const s of [-1, 1]) star(d, 26 + s * (18 + (f - 30)), 20 - (f - 30) / 2, 1); } });
add('dance', 'Done', 'Little dance', { once: 1, len: 60, pose: f => { const s = flip(f, 6, 3), k = bump(f, 0, 3, 54, 60); return { dx: 2 * s * k, tilt: -1.4 * s * k, tipx: -3 * s * k, l1y: -3 * Math.max(0, s) * k, l2y: -3 * Math.max(0, -s) * k, ax: 45, ay: 39 - (9 + 6 * s) * k, ...staff(0, -5 * Math.max(0, -s) * k), br: f % 6 < 2 ? 1 : 0, eye: 'happy', mouth: 'grin', glow: 1.5 }; }, fx: (d, f) => { for (let i = 0; i < 2; i++) { const k = (f + i * 15) % 30; if (k < 24) art(d, (i ? 48 : -4) + wave(k, 3) * 2, 14 - k / 2, ['.##', '.#.', '##.', '##.'], { '#': i ? L2 : L1 }); } } });

// something went wrong
add('cold', 'Something failed', 'Fire goes out', { pose: f => ({ glow: .05 + .12 * Math.max(0, wave(f, 1)), gem: f % 20 < 2 ? .7 : .1, cold: .8, by: 1, br: 1, tipy: 3, tilt: 1, ly: 1, eye: 'half', mouth: 'sad', ax: 42, ay: 41 }), fx: (d, f, P) => { const [x, y] = gemAt(P); smoke(d, f, x, y - 3); } });
add('dizzy', 'Something failed', 'Sees stars', { pose: f => ({ eye: 'dizzy', mouth: 'wavy', dx: Math.round(1.5 * wave(f, 2)), tilt: 1.5 * wave(f, 2, .1), tipx: 2 * wave(f, 2), ...staff(0, 0, -2 * wave(f, 2)), glow: .5, ax: 43 + wave(f, 2), ay: 39 }), fx: (d, f) => { for (let i = 0; i < 4; i++) { const a = TAU * (f / 24 + i / 4); star(d, 26 + 22 * Math.cos(a), 1 + 4 * Math.sin(a), Math.sin(a) > 0 ? 1 : 0, L2); } } });
add('grumpy', 'Something failed', 'Lets off steam', { pose: f => ({ eye: 'cross', mouth: 'flat', heat: .35 + .25 * wave(f, 2), glow: 1.6, dx: f % 24 > 16 ? (f % 2 ? 1 : 0) : 0, hy: -(2.4 + f % 2) * bump(f % 24, 14, 17, 20, 24), ax: 37, ay: 41, tilt: f % 24 > 16 ? .5 : 0 }), bg: (d, f) => { const k = f % 24; if (k > 15) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const j = k - 15 - i; if (j > 0) ell(d, 26 + s * (17 + j * 2), 23 - j * 1.4 - i, (1.6 + j / 5) * (1 - ramp(k, 19, 25) * .8), (1.4 + j / 6) * (1 - ramp(k, 19, 25) * .8), j > 6 ? '#6b6675' : '#c9c2cf'); } } });

// asleep and waking
add('sleep', 'Asleep', 'Hat over the eyes', { pose: f => ({ sit: 1, by: 2, br: wave(f) > 0 ? 1 : 0, hy: 6, tipy: 2 + (wave(f, 1, -.1) > 0 ? 1 : 0), eye: 'shut', mouth: wave(f) > 0 ? 'o' : 'dot', glow: .45 + .25 * wave(f), gem: .5, ax: 38, ay: 43 }), fx: (d, f) => zz(d, f, 46, 18) });
add('campfire', 'Asleep', 'Dozes by a fire', { len: 96, pose: f => ({ sit: 1, by: 2, br: wave(f) > 0 ? 1 : 0, tilt: 1.4, tipy: 2, eye: 'shut', mouth: 'dot', glow: .7, gem: .4, ax: 40, ay: 43 }), always: (d, g, P, k) => { const h = Math.round(9 * k); if (h < 1) return; grow(d, k * 3, 53, 47, d => { for (const s of [-1, 1]) part(d, t => line(t, [[53 - s * 5, 47], [53 + s * 5, 45]], WOOD[1])); }); for (let i = -3; i <= 3; i++) { const z = Math.max(1, h - Math.abs(i) * 2 + Math.round(1.5 * Math.sin(g * 1.05 + i * 2))); rect(d, 53 + i, 45 - z, 1, z, L1); if (Math.abs(i) < 2) rect(d, 53 + i, 45 - Math.ceil(z / 2), 1, Math.ceil(z / 2), L2); } embers(d, g, 53, 36, 3, 14, 4); }, fx: (d, f, P, o, g) => { if (g < 10) { const [x, y] = gemAt(P), k = g / 10; star(d, lerp(x, 53, k), lerp(y, 45, k) - 16 * arc(k), 1, L2); } zz(d, f, 32, 0); } });
add('wake', 'Waking up', 'Pops up', { once: 1, pose: f => f < 9 ? { sit: 1, by: 2 + 2 * ease(ramp(f, 3, 7)), br: 2 * ease(ramp(f, 3, 7)), hy: 6, tipy: 2, eye: f > 5 ? 'wide' : 'shut', mouth: 'dot', glow: .4, gem: .5, ax: 38, ay: 43 } : f < 22 ? { dy: -9 * arc((f - 8) / 14), hy: 6 * (1 - ramp(f, 8, 13)) - 5 * arc((f - 8) / 14), tipy: -3, eye: 'wide', mouth: 'o', ay: 28, ax: 46, glow: 1.6 } : { br: f < 25 ? 2 : 0, dx: f > 26 && f < 34 && f % 2 ? 1 : 0, eye: f < 38 ? 'open' : 'happy', mouth: 'smile', lx: f < 30 ? -1 : 1, gem: 1.3 }, fx: (d, f) => { dust(d, f - 22, 26); if (f > 8 && f < 20) for (const s of [-1, 0, 1]) line(d, [[26 + s * 14, -8 + Math.abs(s) * 4], [26 + s * 17, -12 + Math.abs(s) * 5]], L2); } });
add('stretch', 'Waking up', 'Has a stretch', { once: 1, pose: f => { const k = bump(f, 10, 18, 32, 40), s = 1 - ramp(f, 4, 12); return { sit: f < 8, by: 2 * s, hy: 6 * s, br: -2 * k, tipy: 2 * s - 2 * k, ax: 43 + 5 * k, ay: 39 - 17 * k, ...staff(-2 * k, -7 * k), eye: f < 12 || k > .3 ? 'shut' : f < 40 ? 'half' : 'open', mouth: k > .4 ? 'yawn' : 'smile', glow: .4 + .6 * ramp(f, 8, 40), gem: .5 + .5 * ramp(f, 20, 40), dx: k > .9 && f % 2 ? 1 : 0 }; } });

// when you touch him
add('hearts', 'You click', 'Ember hearts', { once: 1, pose: f => ({ dy: f < 12 ? -4 * arc(f / 12) : 0, br: f > 11 && f < 14 ? 1 : 0, eye: f < 40 ? 'happy' : 'open', mouth: 'smile', blush: 2, gem: 1.6, glow: 1.5, tipy: f < 12 ? -2 * arc(f / 12) : 0, tilt: f > 12 && f < 40 ? wave(f, 3) : 0 }), fx: (d, f, P) => { const [x, y] = gemAt(P); [[2, 0, L1], [9, 14, '#ff8f5a'], [16, 5, L2], [22, 22, L1]].forEach(([t, u, c]) => { const k = f - t; if (k > 0 && k < 24) (k < 5 ? heart : bigHeart)(d, x + u * ease(Math.min(1, k / 12)) + Math.sin(k / 3), y - 4 - k * .7, k > 19 ? L0 : c); }); } });
add('bow', 'You click', 'Tips the hat', { once: 1, pose: f => { const k = bump(f, 5, 12, 26, 36), g = bump(f, 0, 6, 30, 40); return { ax: lerp(43, 43 + 3 * k, g), ay: lerp(39, 25 - 6 * k, g), hy: -7 * k, hx: 4 * k, tilt: -2.4 * k, by: k, eye: k > .4 ? 'happy' : 'open', mouth: 'smile', blush: 2 }; }, fx: (d, f) => { if (f > 12 && f < 24) star(d, 22, 10 - (f - 12) / 3, f < 20 ? 2 : 1); } });
add('giggle', 'You keep clicking', 'Gets the giggles', { once: 1, pose: f => ({ dx: f < 42 ? (f % 4 < 2 ? 1 : -1) : 0, br: f % 6 < 3 ? 1 : 0, hy: f % 6 < 3 ? 0 : -2, tipx: 2 * wave(f, 6), l1y: f % 8 < 4 ? -2 : 0, l2y: f % 8 < 4 ? 0 : -2, ax: 40, ay: 37, eye: 'happy', mouth: f % 6 < 3 ? 'grin' : 'open', blush: 2, glow: 1.8 }), fx: (d, f) => embers(d, f, 26, 24, 8, 26, 20) });
add('pop', 'You keep clicking', 'Erupts', { once: 1, len: 56, pose: f => { const k = ramp(f, 2, 18), go = f > 18 && f < 36; return { heat: f < 20 ? .9 * k : .9 * (1 - ramp(f, 24, 44)), glow: f < 20 ? 1 + k : 2 - ramp(f, 24, 44), dx: f > 6 && f < 19 && f % 2 ? 1 : 0, br: f < 19 ? 2 * k : go ? -2 : 0, hy: go ? -20 * arc(ramp(f, 18, 36)) : 0, tilt: go ? Math.sin(f / 3) : 0, eye: f < 19 ? 'shut' : go ? 'wide' : 'happy', mouth: f < 19 ? 'wavy' : go ? 'open' : 'grin', ax: 44, ay: go ? 26 : 39 }; }, bg: (d, f) => { if (f > 18 && f < 40) for (let i = 0; i < 22; i++) { const k = f - 18 - i % 5; if (k < 0) continue; const v = 3.1 + hash(i) * 1.6, x = 26 + (hash(i + 9) - .5) * 3.4 * k, y = 20 - v * k + .16 * k * k; if (y < FLOOR) rect(d, x, y, 2, 2, EMBER[i % 4]); } }, fx: (d, f) => { smoke(d, f, 26, 0, 2, 39, 42); } });
add('drag', 'You pick it up', 'Kicks both feet', { pose: f => ({ dy: -2, l1x: 2 * wave(f, 4), l1y: 1 + 2 * wave(f, 4), l2x: -2 * wave(f, 4), l2y: 1 - 2 * wave(f, 4), hy: -3 + wave(f, 2), tipy: -3, eye: 'wide', mouth: 'o', ax: 47, ay: 27 + 2 * wave(f, 4), lx: f % 24 < 12 ? -1 : 1, ...staff(-1, -1, wave(f, 2)), air: 1 }) });
add('shaken', 'You pick it up', 'Gets shaken', { len: 24, pose: f => { const s = f % 4 < 2 ? 1 : -1, w = f % 8 < 4 ? 1 : -1; return { dy: -2, dx: 2 * s, br: f % 4 === 0 ? 1 : 0, tilt: -2.4 * s, hx: -2 * s, hy: -4 - 2 * (f % 3 === 0), tipx: -5 * s, tipy: -3, l1x: 3 * s, l1y: 2 * (w > 0), l2x: 3 * s, l2y: 2 * (w < 0), eye: f % 12 < 8 ? 'dizzy' : 'shut', mouth: 'wavy', ax: 47 - 3 * s, ay: 28 + 5 * w, ...staff(-2 * s, -1, -4 * s), gem: f % 6 < 3 ? 1.4 : .5, glow: f % 6 < 3 ? .6 : 1.3, air: 1 }; } });
add('fall', 'You pick it up', 'Drops like a rock', { pose: f => ({ dy: -2, hy: -8 + wave(f, 8), tipy: -5, tilt: .8 * wave(f, 6), eye: 'wide', mouth: 'open', ax: 47 + wave(f, 8), ay: 22 + 2 * wave(f, 8, .2), l1x: -1, l1y: -1 + wave(f, 8), l2x: 1, l2y: -1 - wave(f, 8), gem: 1.4, ...staff(-3, -7), air: 1 }), fx: (d, f) => { for (let i = 0; i < 4; i++) { const k = (f * 6 + i * 13) % 40; line(d, [[8 + i * 12, 4 - k / 2], [8 + i * 12, -2 - k / 2]], '#8a8494'); } } });
add('land', 'You pick it up', 'Lands with a thud', { once: 1, len: 20, pose: f => ({ by: f < 3 ? 3 : f < 6 ? 1 : 0, br: f < 3 ? 3 : f < 5 ? 1 : f > 6 && f < 10 ? -1 : 0, hy: f < 2 ? -9 : f < 4 ? -4 : f < 7 ? 2 : 0, tipy: f < 3 ? -4 : f < 8 ? 3 : 0, dy: f > 5 && f < 10 ? -2 * arc((f - 5) / 5) : 0, l1x: f < 5 ? -2 : 0, l2x: f < 5 ? 2 : 0, glow: 2 - ramp(f, 0, 12), eye: f < 6 ? 'shut' : 'open', mouth: f < 6 ? 'flat' : 'smile' }), fx: (d, f) => { dust(d, f / 1.6, 26); if (f < 12) for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, v = 1.4 + hash(i) * 1.6, y = 46 - f * (2.6 - i * .25) + f * f * .3; if (y < 47) rect(d, 26 + s * (14 + v * f), y, 2, 2, i % 3 ? ROCK[3] : L1); } } });

// getting around
add('walk', 'Getting around', 'Strolls', { speed: 1.5, pose: (f, o) => gait(f, o.dir || 1, 1.5, 12, 3) });
add('run', 'Getting around', 'Hurries', { speed: 3, pose: (f, o) => ({ ...gait(f, o.dir || 1, 3, 8, 4), mouth: 'open' }), bg: (d, f, P, o) => { const s = o.dir || 1, k = f % 4; for (const j of [0, 4]) { const z = k + j; put(d, 26 - s * (10 + z * 3), 46 - z / 2, z < 4 ? '#8a8494' : '#5d5967'); put(d, 26 - s * (12 + z * 3), 47 - z / 3, '#6b6675'); } } });
add('fly', 'Getting around', 'Rides the staff', { pose: (f, o) => { const s = o.dir || 1; return { air: 1, hold: 0, dy: -8 + 1.6 * wave(f, 2), s0x: 26 + 21 * s, s0y: 44 - 1, s1x: 26 - 19 * s, s1y: 45, l1x: -s, l1y: 2 + (f % 16 < 8 ? 0 : 1), l2x: -s, l2y: 2 + (f % 16 < 8 ? 1 : 0), toe: s, tx: 3 * s, lx: 1.4 * s, bx: s > 0 ? 14 : 10, bz: 42, ax: s > 0 ? 42 : 38, ay: 42, tipx: -4 * s, tipy: wave(f, 4), tilt: -s, gem: 1.7, mouth: 'grin' }; }, bg: (d, f, P, o) => { const s = o.dir || 1; for (let i = 0; i < 9; i++) { const k = (f * 2 + i * 5) % 45; if (k < 22) put(d, 26 - 20 * s - s * k * .8, 45 + P.dy + (hash(i) - .5) * (3 + k / 3), k > 14 ? L0 : EMBER[i % 3]); } } });
add('carry', 'Bringing you things', 'Brings you something', { keep: 1, speed: 3, pose: (f, o) => ({ ...gait(f, o.dir || 1, 3, 8, 3), ax: 46, ay: 25, mouth: 'smile', eye: 'open' }), fx: (d, f, P, o) => ITEMS[o.item || 'gift'](d, 46 + P.dx, 21 + P.dy + (f % 6 < 3 ? 0 : -1), f) });
add('give', 'Bringing you things', 'Puts it down for you', { keep: 1, once: 1, len: 30, pose: f => { const k = bump(f, 2, 12, 15, 24); return { ax: lerp(46, 44, k), ay: f < 15 ? lerp(25, 43, k) : lerp(39, 43, k), by: 2 * k, tx: 2 * k, lx: 1.4 * k, ly: k, eye: f > 18 ? 'happy' : 'open', mouth: 'smile' }; }, fx: (d, f, P, o) => { const k = ease(ramp(f, 2, 12)); ITEMS[o.item || 'gift'](d, lerp(46, 50, k), lerp(21, 47, k), f); } });
add('peek', 'Getting around', 'Peeks over', { pose: f => ({ air: 1, tilt: -flip(f, 24, 7), lx: f < 12 ? -2 : f < 24 ? 2 : f < 36 ? 0 : 1, ly: f < 24 ? 0 : -.6, eye: f > 40 && f < 43 ? 'shut' : 'open', track: 1, mouth: 'dot', tipx: wave(f), ...staff(-6, 0) }) });

// little stories
add('hello', 'Little stories', 'Says hello', { once: 1, len: 60, pose: f => { const w = bump(f, 4, 12, 44, 54); return { ax: 43 + 4 * w + (w > .9 ? 2 * wave(f, 7) : 0), ay: 39 - 18 * w, dy: f > 12 && f < 24 ? -4 * arc((f - 12) / 12) : 0, tipy: f > 12 && f < 24 ? -2 : 0, tilt: -w, eye: f > 26 && f < 42 ? 'happy' : 'open', mouth: w > .4 ? 'grin' : 'smile' }; }, fx: (d, f) => { if (f > 8 && f < 53) bubbleR(d, -11, -9, 15, 10, (x, y, d) => art(d, x + 3, y + 2, ['#..#.#..#', '#..#....#', '####.#..#', '#..#.#...', '#..#.#..#'], { '#': L0 }), bump(f, 8, 13, 46, 53)); } });
add('fishing', 'Little stories', 'Goes lava fishing', { len: 144, pose: f => {
  const cast = bump(f, 10, 18, 128, 138), t1 = bump(f, 48, 51, 56, 62), t2 = bump(f, 100, 103, 112, 122), sad = f > 58 && f < 80;
  return { ...staff(0, f < 6 ? -3 * arc(f / 6) : 0, -10 * cast + 7 * t1 + 9 * t2), tx: -2 * cast, lx: -1.6 * cast, ly: cast > .5 && t2 < .3 ? .8 : -.4, heat: sad ? .4 : 0, glow: sad ? 1.8 : 1 + t2 * .7, eye: sad ? 'cross' : f > 26 && f < 46 && f % 20 > 8 ? 'half' : f > 104 && f < 134 ? 'happy' : f > 94 && f < 104 ? 'wide' : 'open', mouth: sad ? 'flat' : f > 102 && f < 134 ? 'grin' : f > 46 && f < 56 ? 'o' : 'flat', hy: sad && f % 4 < 2 ? -1 : 0, br: f % 24 < 12 ? 1 : 0, l2y: sad && f % 8 < 4 ? -2 : 0, ay: 39 - 10 * t2, ax: 43 + 2 * t2 };
}, bg: (d, f) => { const k = ease(ramp(f, 4, 12)) * (1 - ease(ramp(f, 134, 143))); if (k > .1) { ell(d, -8, 47, 9 * k, 2.4 * k, INK); ell(d, -8, 47, 8 * k, 1.7 * k, L1); if (k > .8) { rect(d, -12 + (f >> 3) % 4, 47, 3, 1, L2); rect(d, -5 - (f >> 3) % 3, 46, 2, 1, L2); } } }, fx: (d, f, P) => { const [x, y] = gemAt(P); if (f > 11 && f < 130) { const t1 = bump(f, 48, 51, 56, 64), t2 = bump(f, 100, 103, 122, 126), out = ease(ramp(f, 11, 18)) * (1 - ease(ramp(f, 122, 130))), e = lerp(y + 5, 46 - 14 * t1 - 26 * t2, out) - 10 * arc(out), bob = f > 92 && f < 100 ? f % 2 * 2 : f % 12 < 6 ? 0 : 1, u = lerp(x, -8 + 2 * t2, out); line(d, [[x, y + 3], [u, e - 2 + bob]], '#8d8496'); if (f < 101) { rect(d, u - 1, e - 1 + bob, 2, 2, '#e8374a'); put(d, u - 1, e - 1 + bob, WHITE); } else grow(d, 1 - ease(ramp(f, 124, 130)) * .8, u, e, d => { const w = f % 4 < 2 ? 0 : 1; part(d, t => art(t, u - 3, e - 1, w ? ['..##...', '.#####.#', '########', '.#####.#', '..##....'] : ['..##....', '.#####.#', '#######.', '.#####.#', '..##....'], { '#': L2 })); put(d, u - 1, e, INK); }); embers(d, f, -8, 44, 5, 14, 7, 12, 100, 106); } if (f > 128 && f < 134) star(d, x, y, 134 - f > 3 ? 2 : 1, L2); smoke(d, f, 26, 0, 2, 59, 66); } });
add('marshmallow', 'Little stories', 'Toasts a marshmallow', { item: 'marsh', back: 'stick', at: [46, 38], len: 96, pose: f => ({ sit: 1, by: 2, tx: 2, lx: 1.5, ly: .5, ax: 44, ay: 38 + wave(f, 2) * .7, mouth: f > 72 ? (f % 8 < 4 ? 'open' : 'dot') : 'smile', eye: f > 72 ? 'happy' : 'open', ...(f > 60 ? { ax: lerp(44, 36, ease(ramp(f, 60, 70)) * (1 - ramp(f, 88, 95))), ay: lerp(38, 42, ease(ramp(f, 60, 70))) } : {}), glow: 1.2 }), always: (d, g, P, k) => A.campfire.always(d, g, P, k), fx: (d, f, P) => { const b = ramp(f, 14, 56), x = P.ax, y = P.ay, up = ease(ramp(f, 60, 70)); if (f < 88) { part(d, t => line(t, [[x, y], [x + lerp(8, -1, up), y - lerp(5, 5, up)]], WOOD[2])); const u = x + lerp(8, -2, up), v = y - 8; if (f < 78) part(d, t => rect(t, u, v, f > 72 ? 2 : 4, 4, mix('#fff6ea', '#a8642c', b * .8))); } } });
/* sits at the fire and tells the one about the shadow: leans in, waves his free hand about, and stops now and then */
add('tale', 'Little stories', 'Tells a ghost story', { len: 96, pose: f => { const hush = f >= 58 && f < 80, k = ramp(f, 56, 62) * (1 - ramp(f, 78, 84)); return { sit: 1, by: 2, tilt: 1.2 * wave(f) + 1.5 * k, tx: 2 * k, lx: hush ? 1.5 : wave(f), ly: .3, ax: lerp(43 + 3 * wave(f, 2), 41, k), ay: lerp(31 + 5 * wave(f, 2, .25), 35, k), mouth: hush ? 'dot' : f % 8 < 4 ? 'open' : 'smile', eye: 'open', glow: 1.2, gem: .7 }; }, always: (d, g, P, k) => A.campfire.always(d, g, P, k) });
/* The mug in his fist, leaning over by a (radians, towards his mouth). He has it by the handle, so the elbow goes up as he drinks. */
const MUG = 4.5, mugAt = (d, x, y, a) => part(d, t => {
  const s = Math.sin(a), c = Math.cos(a), cx = x - MUG * c, cy = y + MUG * s;
  for (let v = Math.floor(cy) - 8; v <= cy + 8; v++) for (let u = Math.floor(cx) - 8; u <= cx + 8; u++) {
    const p = Math.round((u - cx) * c - (v - cy) * s + .5), q = Math.round((u - cx) * s + (v - cy) * c);   // back to how it stands upright
    if (p > -4 && p < 3 && q > -4 && q < 4) put(t, u, v, q === -3 && p > -3 && p < 2 ? L1 : p === -3 ? '#a9bccf' : '#7b8fa6');
    else if (p > 2 && p < 6 && q > -2 && q < 2 && (p === 5 || q)) put(t, u, v, '#7b8fa6');
  }
});
const knuckles = (d, x, y, c, ink) => { x = Math.round(x); y = Math.round(y); part(d, t => { rect(t, x - 1, y - 1, 4, 3, c[2]); rect(t, x, y - 2, 2, 5, c[2]); }); rect(d, x, y - 2, 2, 1, c[3]); rect(d, x - 1, y, 2, 1, ink); };   // his fist, closed over the handle
const SIPS = [16, 20, 24], sip = f => Math.max(...SIPS.map(s => bump(f, s, s + 1, s + 1, s + 4))), lean = f => .8 * ease(ramp(f, 10, 15)) * (1 - ease(ramp(f, 27, 32)));
add('drink', 'Little stories', 'Lava break', { item: 'mug', at: [44, 38], fist: 1, pose: f => {
  const k = ease(ramp(f, 3, 11)) * (1 - ease(ramp(f, 31, 38))), a = lean(f), warm = ease(ramp(f, 16, 26)) * (1 - ease(ramp(f, 38, 47)));
  return { ax: lerp(44 + MUG - .1, 30.5 + MUG * Math.cos(a), k), ay: lerp(35, 37 - MUG * Math.sin(a), k), eye: f > 6 && f < 31 ? 'shut' : f > 30 && f < 46 ? 'happy' : 'open', mouth: f > 8 && f < 32 ? 'o' : f > 35 && f < 43 ? 'open' : 'smile', lx: 1.4 * (1 - k), ly: .6 * (1 - k), tilt: -1.2 * a, tipx: 1.5 * a, br: f > 14 && f < 29 ? Math.round(1.4 * sip(f)) : f > 35 && f < 42 ? -1 : 0, glow: 1 + .8 * warm, heat: .28 * warm };
}, fx: (d, f, P) => {
  const a = lean(f), x = P.ax - MUG, y = P.ay; mugAt(d, P.ax, P.ay, a);
  if (P.ax > 46) { put(d, x - 1 + (f % 12 < 6), y - 6, L2); put(d, x + 1 - (f % 12 < 6), y - 8, L1); }
  for (const [n, z] of [[36, 0], [38, -1], [41, 1]]) { const q = f - n; if (q >= 0 && q < 8) rect(d, 24 - q * 1.2, 35 + z - q * .6, q > 1 && q < 6 ? 2 : 1, q > 1 && q < 6 ? 2 : 1, q < 3 ? L2 : '#d9d4dc'); }   // aah
} });
add('glow', 'Little stories', 'Lights the runes', { once: 1, len: 60, pose: f => { const k = bump(f, 8, 20, 40, 54); return { glow: 1 + k, gem: 1 + k, dy: -4 * k, hold: 1, ly: -k, ...staff(0, 0), ax: 43 + 5 * k, ay: 39 - 10 * k, tipy: -3 * k, eye: k > .6 ? 'shut' : 'open', mouth: 'smile', l1y: k * 1, l2y: k * 1, air: k > .5 ? 1 : 0 }; }, bg: (d, f) => { const k = bump(f, 8, 20, 40, 54); if (k > .1) for (let i = 0; i < 6; i++) { const a = TAU * (i / 6 + f / 120), x = 26 + Math.cos(a) * 28 * k, y = 20 + Math.sin(a) * 24 * k; art(d, x - 1, y - 2, [['##', '#.', '##', '#.'], ['#.#', '.#.', '#.#'], ['.#.', '###', '.#.'], ['##.', '.#.', '.##'], ['#.#', '###', '#..'], ['###', '.#.', '.#.']][i], { '#': i % 2 ? L2 : L1 }); } } });

// working with subagents: the pebble crew
const TEAM = [[-11, 'moss', 'hammer', 1], [51, 'chip', 'read', 0], [62, 'spark', 'hammer', -1], [-1, 'geode', 'think', 0]];
add('call', 'Using subagents', 'Calls the pebble crew', { once: 1, len: 56, pose: f => { const hit = [8, 20].find(s => f >= s - 4 && f < s + 4), k = hit === undefined ? 0 : f - hit; return { ...staff(0, hit === undefined ? 0 : k < 0 ? -5 : k < 1 ? 1 : 0), br: hit !== undefined && k >= 0 && k < 3 ? 1 : 0, lx: f > 24 ? (f % 16 < 8 ? 1.4 : -1.4) : 0, ly: f > 24 ? .6 : 0, mouth: f > 26 ? 'grin' : 'flat', eye: f > 42 ? 'happy' : 'open', ax: f > 24 ? 46 : 43, ay: f > 24 ? 28 : 39, gem: 1 + (hit !== undefined && k >= 0 ? .9 : 0) }; }, bg: (d, f) => TEAM.forEach(([x, n], i) => { const s = 22 + i * 5, k = snap(ramp(f, s, s + 6)), j = f - s - 6; if (k > .02) ground(d, t => kid(t, x, FLOOR + 14 * (1 - k), n, f, { hop: j > 0 && j < 7 ? 5 * arc(j / 7) : 0, mood: j > 0 ? 'happy' : 0 })); if (f - s < 6 && f > s) dust(d, f - s, x); }), fx: (d, f) => { dust(d, f - 8, 8); dust(d, f - 20, 8); } });
add('crew', 'Using subagents', 'Runs the crew', { pose: f => { const s = wave(f, 2); return { ...staff(-1 + 2 * s, -3 - 2 * Math.abs(s), 3 * s), lx: f < 24 ? -1.4 : 1.4, ly: .8, tx: 2 * flip(f, 24, 6), ax: 44.5 + 2.5 * flip(f, 24, 5), ay: 34.5 - 3.5 * flip(f, 24, 5) + (f < 24 ? 0 : 2 * wave(f, 6)), tilt: .7 * flip(f, 24, 7), br: f % 12 < 5 ? 1 : 0, gem: 1.6, glow: 1.3, mouth: f % 24 < 12 ? 'open' : 'smile' }; }, bg: (d, f) => TEAM.forEach(([x, n, job, face], i) => kid(d, x, FLOOR, n, f + i * 5, { job, face, hop: job === 'think' && f % 24 < 6 ? 3 * arc(f % 24 / 6) : 0 })) });
add('thanks', 'Using subagents', 'Thanks the crew', { once: 1, len: 60, pose: f => ({ dy: f < 40 ? -3 * arc(f % 10 / 10) : 0, br: f < 40 && f % 10 > 7 ? 1 : 0, ax: 47, ay: f < 42 ? 23 + 2 * wave(f, 5) : 39, eye: 'happy', mouth: 'grin', blush: 2, gem: 1.5, glow: 1.4 }), bg: (d, f) => ground(d, t => TEAM.forEach(([x, n], i) => { const k = (f + i * 3) % 9, away = ease(ramp(f, 46 + i * 2, 54 + i * 2)) * 16; kid(t, x, FLOOR + away, n, f, { hop: away ? 0 : 6 * arc(k / 9), mood: 'happy' }); })), fx: (d, f) => { TEAM.forEach(([x], i) => { const k = f - 6 - i * 7; if (k > 0 && k < 18) heart(d, x + 1, 32 - k * .8, i % 2 ? L2 : L1); }); } });

// with the things it brings
add('take', 'Bringing you things', 'Picks it up', { keep: 1, once: 1, len: 22, pose: f => { const k = bump(f, 1, 6, 9, 16), up = ease(ramp(f, 9, 17)); return { by: 2 * k, tx: 2, lx: 1.4, ly: f < 10 ? 1 : 0, ax: lerp(44 + k, 45, up), ay: f < 9 ? lerp(39, 44, k) : lerp(44, 38, up), mouth: 'smile', eye: f > 15 ? 'happy' : 'open' }; }, fx: (d, f, P, o) => { const u = ease(ramp(f, 9, 17)); ITEMS[o.item || 'shroom'](d, lerp(50, 47, u), lerp(47, 38, u), f); } });
/* the parts of it that the others need, for when somebody takes his fish */
const PIECE = 'Pieces of stories';
add('fish-bite', PIECE, 'Something bites', { once: 1, hold: 1, len: 106, pose: f => A.fishing.pose(f), bg: (...a) => A.fishing.bg(...a), fx: (...a) => A.fishing.fx(...a) });
add('fish-show', PIECE, 'Shows his lava fish', { len: 24, pose: f => ({ ...A.fishing.pose(106 + f % 4), ay: 29 + (f % 12 < 6 ? 0 : 1), mouth: 'grin', eye: 'happy' }), bg: (d, f) => A.fishing.bg(d, 106 + f), fx: (d, f, P) => A.fishing.fx(d, 107 + f % 4, P) });
add('fish-robbed', PIECE, 'His fish is gone', { once: 1, len: 78, pose: f => { const cast = 1 - ease(ramp(f, 58, 70)), jerk = arc(ramp(f, 0, 9)), mad = f > 28 && f < 62; return { ...staff(0, 0, -10 * cast + 9 * (1 - ease(ramp(f, 0, 8))) - 3 * jerk), tx: -2 * cast, lx: -1.6 * cast, ly: f < 28 ? .4 : -.4, ax: 43, ay: lerp(29, 39, ease(ramp(f, 0, 12))), br: jerk > .3 ? -1 : mad && f % 4 < 2 ? 1 : 0, hy: f < 10 ? -4 * jerk : mad && f % 4 < 2 ? -1.6 : 0, eye: f < 28 ? (f > 15 && f < 18 ? 'shut' : 'wide') : mad ? 'cross' : 'half', mouth: f < 28 ? 'o' : mad ? 'yawn' : 'flat', heat: mad ? .35 : 0, glow: mad ? 1.8 : 1, l2y: mad && f % 8 < 4 ? -2 : 0, dx: mad ? (f % 4 < 2 ? 1 : 0) : 0 }; }, bg: (d, f) => A.fishing.bg(d, f < 60 ? 100 : 134 + (f - 60) / 2), fx: (d, f, P) => { const [x, y] = gemAt(P), out = 1 - ease(ramp(f, 48, 58)), swing = 7 * Math.exp(-f / 14) * Math.sin(f / 2.2), u = lerp(x, -8 + swing, out), e = lerp(y + 5, 40, out); if (out > .02) { line(d, [[x, y + 3], [u, e]], '#8d8496'); rect(d, u - 1, e, 2, 2, '#e8374a'); } if (f > 12 && f < 28) { rect(d, 25, -3, 2, 4, L2); rect(d, 25, 2, 2, 2, L2); } if (f > 28 && f < 62) smoke(d, f, 26, 0, 3, 28, 62); } });
/* What flies about when he bites into something: a crystal he was given, or the mushroom he found. Another colour of lava
   doesn't turn his food into another one, so its colours are a hair off the ones that are turned. */
const BITS = { shroom: [PAPER, '#5fd0c0'], ember: [L2, L1], frost: [ICE[3], ICE[1]], amethyst: ['#e6d3ff', '#a77ae6'] };
const asIs = c => c.slice(0, -1) + (parseInt(c.at(-1), 16) ^ 1).toString(16);
add('eat', 'Bringing you things', 'Eats a mushroom', { held: 1, once: 1, len: 60, pose: (f, o = {}) => { const bite = [12, 22, 32].some(s => f >= s && f < s + 4), k = bump(f, 2, 9, 36, 42), chew = f > 11 && f < 48 && !bite; return taking({ ax: lerp(45, 35, k), ay: lerp(37, 41, k), tx: 1, ly: f < 40 ? .6 : 0, br: chew && f % 4 < 2 ? 1 : 0, mouth: f < 12 || bite ? 'open' : f < 48 ? (f % 4 < 2 ? 'flat' : 'dot') : 'grin', eye: f > 14 && f < 58 ? 'happy' : 'open', blush: f > 14 ? 2 : 0, glow: 1 + .8 * ramp(f, 40, 56), gem: 1 + .6 * ramp(f, 40, 56), hy: f > 46 && f < 52 ? -3 * arc((f - 46) / 6) : 0 }, fromHat(f, o)); }, fx: (d, f, P, o) => { const bits = BITS[o.item] || BITS.shroom, n = [12, 22, 32].filter(s => f >= s).length, x = P.ax + 1, y = P.ay + 1; if (n < 3) { const t = layer(); ITEMS[bits === BITS.shroom ? 'shroom' : o.item](t, x, y); const cut = x + OX - 6 + n * 4; for (let i = 0; i < t.length; i++) if (t[i] && i % W >= cut) d[i] = asIs(t[i]); } for (const s of [12, 22, 32]) { const k = f - s; if (k >= 0 && k < 8) for (let i = 0; i < 4; i++) put(d, 31 + (hash(i + s) - .5) * 3 * k, 39 + k * k * .12 - k * .6, asIs(bits[i % 2])); } if (f > 46) for (let i = 0; i < 6; i++) { const k = (f + i * 4) % 14; line(d, [[8 + i * 7, 46 - k * 2], [8 + i * 7, 43 - k * 2]], i % 2 ? asIs(bits[1]) : GEM[2]); } } });
add('toss', 'Bringing you things', 'Throws a star into the sky', { held: 1, once: 1, len: 40, pose: (f, o = {}) => { const wind = bump(f, 6, 11, 12, 14), up = bump(f, 11, 14, 24, 32); return taking({ by: 2 * wind, br: wind - up, ax: lerp(lerp(45, 47, wind), 46, up), ay: 38 + 5 * wind - 18 * up, dy: -3 * up, ly: f > 12 && f < 34 ? -1 : 0, lx: .5, mouth: f > 12 ? 'grin' : 'flat', eye: f > 30 ? 'happy' : 'open' }, fromHat(f, o)); }, fx: (d, f, P) => { if (f < 13) ITEMS.star(d, P.ax + 1, P.ay + P.dy - 2); else { const k = f - 13, y = 16 - k * 5; if (y < -12) { if (y > -40) star(d, 47, -20, y > -30 ? 2 : 1, L2); } else { ITEMS.star(d, 47, y); for (let i = 1; i < 5; i++) put(d, 47 + (i % 2), y + i * 4, i > 2 ? L1 : L2); } } } });
add('unwrap', 'Bringing you things', 'Opens a present', { held: 1, once: 1, len: 56, pose: (f, o = {}) => taking({ tx: 2, lx: 1.5, ly: f < 24 ? 1 : 0, ax: f > 6 && f < 22 ? 46 + (f % 4 < 2 ? 1 : 0) : f > 23 && f < 48 ? 46 : 44, ay: f > 6 && f < 22 ? 40 : f > 23 && f < 48 ? 26 : 38, by: f > 4 && f < 22 ? 1 : 0, br: f > 22 && f < 26 ? -2 : 0, hy: f > 22 && f < 32 ? -6 * arc((f - 22) / 10) : 0, eye: f > 21 && f < 32 ? 'wide' : f > 32 ? 'happy' : 'open', mouth: f > 21 && f < 32 ? 'o' : f > 32 ? 'grin' : 'smile', blush: f > 32 ? 2 : 0 }, fromHat(f, o)), fx: (d, f, P, o) => { const gone = ease(ramp(f, 42, 52)) * 11; if (f < 22) { const u = fromHat(f, o); if (f > 0 || o.joined) ITEMS.gift(d, lerp(36, 51, u) + (f > 14 ? f % 2 : 0), lerp(29, 47, u) - 4 * arc(u)); } else ground(d, t => { part(t, l => { rect(l, 47, 42 + gone, 9, 6, '#d4531f'); rect(l, 51, 42 + gone, 1, 6, GEM[2]); }); const k = f - 22; if (k < 14) part(t, l => { rect(l, 46 + k * 1.2, 38 - k * 3 + k * k * .22, 11, 2, '#f07a35'); }); }); confetti(d, f, 51, 32, 23, '#5fd0c0'); confetti(d, f, 48, 22, 29, L1); } });

// feeling peckish: never sad for long, and never your fault
const TREATS = [(d, x, y) => art(d, x, y, ['.aab.', 'aabbb', 'aabbb', '.abb.', '.abb.', '..b..'], { a: '#a77ae6', b: '#7a4fc0' }), (d, x, y) => art(d, x, y, ['.r...', 'ppppp', 'bbbbb', 'yyyyy', 'bbbbb'], { r: CANDY, p: '#ffb9c6', b: '#8a4a2c', y: L2 }), (d, x, y) => art(d, x, y, ['ooo..', 'mmmmm', 'mmm.m', 'mmmm.', 'mmm..'], { o: L1, m: '#7b8fa6' })];
const drool = (d, x, y, k) => { if (k <= 0) return; rect(d, x, y, 1, 1 + 3 * Math.min(1, k * 2), L1); put(d, x, y + 3 * Math.min(1, k * 2), L2); if (k > .6) put(d, x, y + 4 + (k - .6) * 14, L1); };   // his mouth waters, in lava
add('rumble', 'Peckish', 'His tummy rumbles', { once: 1, len: 60, pose: f => {
  const q = [[8, 20], [28, 38]].some(([a, b]) => f >= a && f < b), pat = bump(f, 14, 20, 50, 57);
  return { dx: q ? (f % 2 ? 1 : 0) : 0, by: q && f % 4 < 2 ? 1 : 0, ax: lerp(REST.ax, 31, pat), ay: lerp(REST.ay, 41, pat), glow: q ? .5 + (f % 4 < 2 ? .9 : 0) : 1, lx: f > 40 && f < 54 ? 1.5 : 0, ly: f > 9 && f < 40 ? 1.4 : 0, eye: f > 7 && f < 14 ? 'wide' : 'open', mouth: f < 8 ? 'smile' : f < 14 ? 'o' : f < 42 ? 'wavy' : 'side', blush: f > 39 && f < 56 ? 2 : 0, hy: q ? -(f % 3 === 0) : 0 };
}, fx: (d, f) => {
  for (const [a, b] of [[8, 20], [28, 38]]) { const k = f - a; if (k < 0 || f >= b + 3) continue; const big = Math.min(1, k / 3) * Math.min(1, (b + 3 - f) / 3);   // the ground feels it too
    for (const [x, s] of [[4, -1], [48, 1]]) for (let j = 0; j < 2; j++) { const u = x + s * (j * 4 + (f % 4 < 2 ? 0 : 1)); for (let y = 0; y < 5 + j * 2; y++) if (big > .5) put(d, u + (y % 4 < 2 ? 0 : 1), 38 - j + y, j ? '#8a8494' : L1); }
  }
  const q = Math.max(...[[8, 20], [28, 38]].map(([a, b]) => Math.min(1, ramp(f, a, a + 3), ramp(b + 4 - f, 0, 4))));
  for (const [x, z] of [[-3, 0], [1, 3], [53, 2], [58, 5]]) part(d, t => rect(t, x, 46 - Math.abs(Math.sin((f + z) * .8)) * 5 * q, 2 + z % 2, 2, ROCK[3]));
} });
add('crave', 'Peckish', 'Dreams of a snack', { len: 72, pose: f => ({ lx: 1.4, ly: -1, tx: 1, tilt: .6 * wave(f, 2), tipx: wave(f, 2), ax: 34, ay: 41 + (f % 24 < 12 ? 0 : 1), br: wave(f, 2) > .2 ? 1 : 0, eye: f % 24 > 8 && f % 24 < 19 ? 'happy' : 'open', mouth: f % 24 > 6 && f % 24 < 20 ? 'open' : 'smile', glow: .75 }),
  fx: (d, f) => { drool(d, 27, 38, (f % 24 - 8) / 14); const n = Math.floor(f / 24), k = f % 24; bubble(d, 46, 2, 13, 11, (x, y, d) => grow(d, Math.min(1, ramp(k, 0, 5), ramp(24 - k, 0, 4)), x + 6, y + 8, d => TREATS[n](d, x + 4, y + 3 - (k % 12 < 6 ? 0 : 1)))); } });
add('lowfire', 'Peckish', 'Runs low on lava', { once: 1, len: 72, pose: f => { const k = ease(ramp(f, 2, 22)) * (1 - ease(ramp(f, 60, 71))), puffed = bump(f, 26, 32, 36, 46); return { glow: lerp(1, 0, k), gem: lerp(1, .15, k), by: 2 * k, br: 2 * k - 2 * puffed * k, hy: k, tilt: -.6 * k, tipy: 2 * k, tipx: k, ly: k > .5 ? 1 : 0, ax: lerp(REST.ax, 42, k), ay: lerp(REST.ay, 42, k), eye: k > .55 ? 'half' : 'open', mouth: f > 33 && f < 44 ? 'o' : k > .4 ? 'sad' : 'flat' }; },
  fx: (d, f) => { for (const [a, x] of [[34, 0], [38, 2], [42, -1]]) { const q = f - a; if (q >= 0 && q < 16) { const r = q < 10 ? 2 : 1; rect(d, 30 + x + q * 1.7, 37 + x * .5 - q * .35, r, r, q < 8 ? '#a9a4b2' : '#7d7888'); } } } });   // a sigh of cold smoke
add('plate', 'Peckish', 'Finds an empty plate', { once: 1, item: 'plate', at: [47, 37], len: 60, pose: f => { const t = ease(ramp(f, 14, 20)) * (1 - ease(ramp(f, 36, 42))), sh = f > 20 && f < 32 ? (f % 4 < 2 ? 1 : -1) : 0; return { ax: 47 + sh * .8, ay: 39 - 3 * t, tx: 2, lx: 1.5, ly: f > 34 ? 1 : .4, br: f > 44 ? 1 : 0, eye: f < 8 ? 'happy' : f < 14 ? 'wide' : f > 46 ? 'half' : 'open', mouth: f < 8 ? 'grin' : f < 14 ? 'o' : f > 40 ? 'sad' : 'flat', glow: .8 }; },
  fx: (d, f, P) => { const t = ease(ramp(f, 14, 20)) * (1 - ease(ramp(f, 36, 42))), x = P.ax, y = P.ay - 2; part(d, l => line(l, [[x - 6, y - 4 * t], [x + 6, y + 5 * t]], '#a9bccf')); const k = f - 26; if (k >= 0) { const q = Math.min(46, y + 4 + k * k * .12); if (f < 52) put(d, 54, q, '#d9a066'); if (f < 50) put(d, 55 + Math.min(2, k * .2), q === 46 ? 47 - 2 * arc(ramp(k, 11, 17)) : q, '#8a4a2c'); } } });   // shaken: one crumb
add('tempted', 'Peckish', 'Eyes his own crystal', { once: 1, len: 84, pose: f => {
  const near = ease(ramp(f, 14, 32)) * (1 - ease(ramp(f, 50, 56))), no = f > 51 && f < 66, w = f > 66;
  return { ...staff(near, 0, 5 * near), tx: -2 * near + (no ? (f % 6 < 3 ? 2 : -2) : 0), tilt: -.8 * near, lx: f > 5 && f < 50 ? -1.6 : w ? 1.6 : 0, ly: f > 5 && f < 50 ? -1 : w ? -1 : 0, gem: 1 + (f > 36 && f < 52 ? .9 * (f % 4 < 2) : .5 * near), glow: .8, eye: f > 45 && f < 52 ? 'wide' : no ? 'shut' : 'open', mouth: f > 18 && f < 46 ? 'open' : f > 45 && f < 52 ? 'o' : no ? 'flat' : w ? 'dot' : 'smile', blush: f > 52 ? 2 : 0 };
}, fx: (d, f, P) => { if (f < 46) drool(d, 27 + P.tx, 38, (f - 20) / 22); if (f > 66) for (const [a, y] of [[67, 0], [74, -3]]) { const q = f - a; if (q >= 0 && q < 10) art(d, 31 + q * 1.4, 28 + y - q * .8, ['.##', '.#.', '##.'], { '#': L2 }); } } });   // whistles, saw nothing
add('stuffed', 'Peckish', 'Is full and happy', { once: 1, len: 64, pose: f => { const p = f % 12 < 6 ? 0 : 1, on = bump(f, 2, 8, 54, 62), b = f > 33 && f < 42; return { ax: lerp(REST.ax, 31 + p * 2, on), ay: lerp(REST.ay, 41 - p, on), br: b ? -2 : -on, tx: b ? 1 : 0, eye: b ? 'wide' : f > 5 ? 'happy' : 'open', mouth: b ? 'yawn' : f > 41 && f < 48 ? 'o' : 'grin', blush: f > 41 ? 2 : 0, glow: 1 + .8 * on, gem: 1 + .5 * on, hy: b ? -3 * arc((f - 33) / 9) : 0 }; },
  fx: (d, f) => { const k = f - 35; if (k >= 0 && k < 22) { const r = 2 + k * .35, x = 32 + k * 1.9, y = 36 - k * .8; for (let i = 0; i < 26; i++) { if (k > 14 && i % 3 < (k - 14) / 3) continue; const a = TAU * i / 26; put(d, x + Math.cos(a) * r, y + Math.sin(a) * r, k < 6 ? L2 : k < 12 ? '#d9d4dc' : '#a9a4b2'); } } } });   // a burp, as a smoke ring

// being a rock
add('roll', 'Being a rock', 'Rolls along', { curl: 1, speed: TAU * 12.5 / 24, pose: (f, o) => { const s = o.dir || 1, a = TAU * f / 24; return { ball: [a * s], dy: f % 6 < 2 ? -1 : 0, hy: -3 - (f % 12 < 6 ? 1 : 0), tilt: -.8 * s, tipx: -3 * s, tipy: wave(f, 4), ...staff(s < 0 ? -7 : -5, -4 + wave(f, 2)), gem: 1.5 }; }, bg: (d, f, P, o) => { const s = o.dir || 1; for (let i = 0; i < 5; i++) { const k = (f + i * 3) % 15; put(d, 26 - s * (12 + k * 2), 46 - arc(k / 15) * 5, i % 2 ? '#8a8494' : L1); } } });
add('slam', 'Being a rock', 'Shakes the ground', { once: 1, len: 60, pose: f => { const up = ease(ramp(f, 8, 16)), fall = ramp(f, 20, 23) ** 2, hit = f >= 23; return { by: f < 8 ? 2 * ease(ramp(f, 1, 6)) : hit && f < 28 ? 3 : 0, br: f < 8 ? 2 * ease(ramp(f, 1, 6)) : f < 23 ? -1 : f < 28 ? 3 : f < 31 ? 1 : 0, dy: hit ? 0 : -15 * up * (1 - fall), air: f > 9 && !hit ? 1 : 0, hy: f > 20 && f < 25 ? -7 : f < 30 && hit ? 2 : 0, l1x: hit && f < 30 ? -2 : 0, l2x: hit && f < 30 ? 2 : 0, ax: 46, ay: f > 8 && !hit ? 24 : 40, ...staff(-2, f > 8 && !hit ? -4 : 0), eye: f > 6 && f < 30 ? 'cross' : f > 34 ? 'happy' : 'open', mouth: f > 34 ? 'grin' : 'flat', glow: hit ? 2 - ramp(f, 30, 50) : 1.3, gem: hit ? 1.8 - .8 * ramp(f, 30, 50) : 1 }; }, bg: (d, f) => ground(d, t => [[-3, 9], [-10, 14], [-15, 7], [55, 9], [61, 15], [67, 8]].forEach(([x, h], i) => { const s = 23 + (i % 3) * 2, k = snap(ramp(f, s, s + 4)) * (1 - ease(ramp(f, 44, 54))); if (k > .05) hexRock(t, x, FLOOR, 2, f < s + 10 ? L1 : ROCK[4], Math.round(h * k), 1); })), fx: (d, f) => { dust(d, f - 23, 26); embers(d, f, 26, 46, 8, 20, 22, 14, 23, 26); } });
add('sneeze', 'Being a rock', 'Sneezes sparks', { once: 1, len: 50, pose: f => { const w = f < 20 ? ease(ramp(f, 3, 18)) : 0, out = f >= 20 && f < 26; return { br: out ? 3 : -2 * w - (f > 9 && f < 13 ? -1 : 0), by: out ? 1 : 0, tilt: 1.4 * w - (out ? 1.6 : 0), hy: -2 * w - (f > 19 && f < 34 ? 11 * arc(ramp(f, 19, 34)) : 0), tx: out ? 2 : 0, eye: f > 4 && f < 27 ? 'shut' : f < 32 ? 'wide' : 'open', mouth: out ? 'open' : f < 20 && f > 5 ? 'o' : f < 36 ? 'dot' : 'smile', ax: lerp(43, 37, bump(f, 5, 12, 26, 32)), ay: 39, glow: 1 + w - (out ? 1 : 0), blush: f > 28 ? 2 : 0 }; }, fx: (d, f) => { const k = f - 20; if (k >= 0 && k < 14) for (let i = 0; i < 16; i++) { const a = -.5 + hash(i) * 1.1, z = k * (1.6 + hash(i + 40) * 1.6); const y = 38 + Math.sin(a) * z + k * k * .06; if (y < 47) put(d, 29 + Math.cos(a) * z, y, k > 9 ? L0 : EMBER[i % 4]); } } });
add('crystals', 'Being a rock', 'Shows the crystals inside', { once: 1, len: 60, pose: f => { const k = bump(f, 5, 12, 44, 52); return { hy: -15 * k, hx: 3 * k, tilt: -1.6 * k, ax: lerp(43, 45, k), ay: lerp(39, 20, k), crown: snap(ramp(f, 9, 18)) * (1 - ramp(f, 42, 46)), eye: f > 16 && f < 44 ? 'happy' : 'open', ly: f < 16 ? -1 : 0, mouth: k > .5 ? 'grin' : 'smile', gem: 1 + .6 * k }; }, under: (d, f) => { if (f > 5 && f < 52) bowl(d, '#54307e'); }, fx: (d, f) => { if (f > 16 && f < 44) [[17, 18, 0], [31, 11, 7], [24, 9, 14]].forEach(([x, y, o]) => { const k = (f + o) % 20; if (k < 8) star(d, x + 1, y, k > 1 && k < 6 ? 2 : 1, '#ead9ff'); }); } });
add('cairn', 'Being a rock', 'Stacks stones', { once: 1, len: 100, pose: f => { const lift = [6, 20, 34].some(s => f >= s && f < s + 8), oops = f > 62; return { tx: 2, lx: 1.5, ly: f < 62 ? .4 : f < 76 ? 1 : 0, ...staff(lift ? 1 : 0, lift ? -4 : 0), gem: lift ? 1.8 : 1, br: [14, 28, 42].some(s => f >= s && f < s + 3) ? 1 : 0, ax: f > 52 && f < 62 ? 45 : oops && f < 88 ? 46 : 42, ay: f > 52 && f < 62 ? 33 : oops && f < 88 ? 30 : 38, eye: f > 44 && f < 54 ? 'happy' : f > 60 && f < 76 ? 'wide' : f > 80 ? 'happy' : 'open', mouth: lift ? 'flat' : f > 60 && f < 78 ? 'o' : 'smile' }; }, bg: (d, f) => ground(d, t => { const z = [[2, 4], [4, 5], [6, 6]], n = [6, 20, 34].map(s => snap(ramp(f, s, s + 8))); let y = FLOOR; for (let i = 2; i >= 0; i--) { const [w, h] = z[i], own = y + (1 - n[i]) * (h + 2); y -= h * n[i]; const k = Math.max(0, f - 60 - (2 - i) * -1), x = 56, fall = i < 2 && f > 60, u = fall ? x + (i ? 1.2 : -1.3) * Math.min(k, 6) : x, v = fall ? Math.min(FLOOR, own + k * k * .35) : own, sink = ease(ramp(f, 82, 94)) * 9; if (n[i] > .02) part(t, l => { rect(l, u - w, v - h + 1 + sink, w * 2 + 1, h - 1, ROCK[2]); rect(l, u - w + 1, v - h + sink, w * 2 - 1, 1, ROCK[4]); rect(l, u - w + 1, v + sink, w * 2 - 1, 1, ROCK[1]); put(l, u, v - 2 + sink, L1); put(l, u + 1, v - 1 + sink, L1); }); } }), fx: (d, f) => { if (f > 67 && f < 74) dust(d, f - 67, 56); } });
add('guitar', 'With the others', 'Plays the guitar', { len: 128, pose: f => { const [i, k] = f < 120 ? strum(f) : [0, 1], hit = k < .4, bar = Math.floor(f / 32), t = [.28, .5, .72, .42][bar] + (i % 2 ? .1 : 0), wild = bar === 3; return { front: 1, hold: 0, guitar: .01, gx: 34, gy: 44, bx: lerp(18, 4, t), bz: lerp(40, 36.4, t), ax: 37, ay: lerp(41, 47, hit ? k / .4 : 1 - (k - .4) / .6), br: hit ? 1 : 0, tilt: flip(f, 16, 5), hy: hit ? -1 : -2, l2y: f % 16 < 5 ? -2 : 0, eye: wild ? 'cross' : 'happy', mouth: wild ? 'open' : 'grin', glow: hit ? 1.7 : 1.1, gem: 1 }; }, fx: (d, f) => { for (let i = 0; i < 2; i++) { const k = (f + i * 16) % 32; if (k < 26) art(d, 48 + i * 5 + wave(k, 4), 24 - k, i % 2 ? ['.##', '.#.', '##.', '##.'] : ['####', '#..#', '#..#', '#.##'], { '#': k > 20 ? L0 : [L2, '#5fd0c0'][i] }); } } });
add('guitar-wait', 'With the others', 'Waits with his guitar', { len: 96, pose: f => ({ front: 1, hold: 0, guitar: .01, gx: 34, gy: 44, bx: 11, bz: 38.2, ax: 39, ay: 43 + (f % 16 < 4 ? 1 : 0), lx: f > 20 && f < 48 ? 1.5 : f > 60 && f < 84 ? -1.5 : 0, l2y: f % 16 < 4 ? -1 : 0, tilt: .4 * wave(f, 1), mouth: 'smile', eye: f % 48 > 44 ? 'shut' : 'open' }) });
add('solo', 'Being a rock', 'Plays a rock solo', { pose: f => { const b = f % 8, s = Math.floor(f / 8) % 2; return { front: 1, hold: 0, s0x: 0, s0y: 32, s1x: 37, s1y: 43, bx: 7 + 3 * Math.round(wave(f, 4)), bz: 35, ax: 30, ay: b < 4 ? 38 : 44, br: b < 3 ? 1 : 0, tilt: flip(f, 8, 4), hy: b < 3 ? -1 : -3, l2y: b < 4 ? -2 : 0, eye: f < 32 ? 'happy' : 'cross', mouth: f < 24 ? 'smile' : 'open', glow: b < 3 ? 1.9 : 1.2, gem: b < 3 ? 1.8 : 1.1 }; }, fx: (d, f, P) => { const [x, y] = gemAt(P); for (let i = 0; i < 3; i++) { const k = (f + i * 8) % 24; if (k < 20) art(d, 42 + i * 5 + wave(k, 4), 24 - k * 1.2, i % 2 ? ['.##', '.#.', '##.', '##.'] : ['####', '#..#', '#..#', '#.##'], { '#': k > 15 ? L0 : [L1, L2, '#5fd0c0'][i] }); } if (f % 8 < 3) line(d, [[x - 2, y - 5], [x, y - 9], [x - 3, y - 10], [x, y - 15]], GEM[2]); } });

// what only a model does
add('quantize', 'Loading a model', 'Quantizes itself', { once: 1, len: 72, pose: f => ({ eye: f > 6 && f < 12 ? 'shut' : f > 60 ? 'happy' : 'wide', mouth: f > 60 ? 'grin' : f > 10 ? 'o' : 'flat', ly: 0, br: [10, 26, 44, 56].some(s => f >= s && f < s + 3) ? 2 : 0, ax: 44, ay: f > 60 ? 28 : 38, gem: 1.4 }), post: (d, f) => { const n = f < 11 ? 1 : f < 27 ? 2 : f < 45 ? 3 : f < 57 ? 2 : 1, t = n < 2 ? d : layer(); if (n > 1) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const far = x > 51, e = far ? 102 - x : x, w = Math.min(W - 1, Math.floor((e - 1) / n) * n + 1 + (n >> 1)), u = Math.min(W - 1, far ? 102 - w : w), v = Math.min(H - 1, Math.floor((y - 1) / n) * n + 1 + (n >> 1)); t[y * W + x] = d[Math.max(0, v) * W + Math.max(0, u)]; } if (f > 7 && f < 66) { const g = { 1: ['###..###', '#.#..#.#', '#.#..###', '###..#.#', '..#..###'], 2: ['###..#.#', '#.#..#.#', '#.#..###', '###....#', '..#....#'], 3: ['###..###', '#.#....#', '#.#..###', '###..#..', '..#..###'] }[n]; bubble(t, 47, 4, 14, 9, (x, y, d) => art(d, x + 3, y + 2, g, { '#': L0 }), bump(f, 7, 12, 58, 66)); } return t; } });
add('overload', 'Something failed', 'Runs out of memory', { once: 1, len: 80, pose: f => { const n = [10, 20, 30].filter(s => f >= s).length, hit = [10, 20, 30].some(s => f >= s && f < s + 3), gone = f > 47; return { by: gone ? 0 : n, br: gone ? (f < 52 ? -1 : 0) : n * .6 + (hit ? 2 : 0), dx: f > 34 && f < 47 ? (f % 4 < 2 ? 1 : -1) : 0, l1x: gone ? 0 : -n * .7, l2x: gone ? 0 : n * .7, ly: gone ? 0 : -1, eye: gone ? (f > 72 ? 'open' : 'dizzy') : n > 2 ? 'shut' : n ? 'wide' : 'open', mouth: gone ? (f > 72 ? 'smile' : 'wavy') : n > 1 ? 'wavy' : 'o', ax: 46, ay: gone ? 40 : 34 - n * 3, glow: gone ? .4 + .6 * ramp(f, 60, 78) : 1 + n * .3, tilt: f > 34 && f < 47 ? .6 * wave(f, 6) : 0 }; }, fx: (d, f, P) => { [[0, L1], [1, PAPER], [2, L2]].forEach(([i, c]) => { const s = [10, 20, 30][i], top = 3 + P.br + P.by + P.hy - i * 7; let x = 28 + P.dx, y; if (f < s - 9) return; if (f < s - 6) { star(d, x, -22, f - s + 9, GEM[2]); return; } if (f < s) y = lerp(-19, top, ((f - s + 6) / 6) ** 2); else if (f < 47) { y = top; x += f > 34 ? Math.round(wave(f, 6) * i) : 0; } else { const k = f - 47, v = [-2, 1.9, -1.1][i]; x += v * k; y = top - k * .8 + k * k * .22; if (y > 60) return; } ground(d, g => part(g, t => { rect(t, x - 5, y - 6, 11, 6, c); rect(t, x - 5, y - 6, 11, 1, mix(c, WHITE, .5)); for (const j of [-3, 0, 3]) rect(t, x + j, y - 3, 2, 1, INK); })); }); smoke(d, f, 26, 0, 2, 55, 60); } });
const near = f => f < 30 ? 1 - ease(ramp(f, 23, 29)) : ease(ramp(f, 41, 48));   // the fist comes up to the glass and goes back
add('knock', 'Needs you', 'Knocks on the screen', { pose: f => { const k = f < 24 ? f % 12 : 99, on = k < 5; return { ax: 43 + 3 * near(f), ay: 39 - 4 * near(f), br: on ? 1 : 0, ly: 0, eye: f > 30 && f < 40 ? 'half' : 'open', mouth: f < 26 ? 'o' : 'smile', tilt: f > 28 ? 1 : 0, tx: f < 28 ? -1 : 0 }; }, fx: (d, f) => { const k = f % 12, g = near(f), z = (f > 23 ? 5 : k < 5 ? 6.5 : k < 7 || k > 10 ? 5 : 3.6) * (.45 + .55 * g); if (g > .1) part(d, t => { ell(t, lerp(44, 48, g), lerp(38, 34, g), z, z, ROCK[2]); ell(t, lerp(43, 47, g), lerp(37, 33, g), z - 1.6, z - 1.6, ROCK[3]); if (z > 4) for (const i of [-3, 0, 3]) line(t, [[48 + i, 32], [48 + i, 35]], ROCK[1]); }); if (f < 24 && k > 0 && k < 6) for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .4; line(d, [[48 + Math.cos(a) * (8 + k), 34 + Math.sin(a) * (8 + k)], [48 + Math.cos(a) * (10 + k), 34 + Math.sin(a) * (10 + k)]], L2); } } });
add('twirl', 'Small moments', 'Spins the staff', { once: 1, len: 44, pose: f => { const k = ease(ramp(f, 8, 32)), a = TAU * 2 * k, out = bump(f, 2, 8, 33, 40), cx = lerp(7, 1, out), cy = lerp(31, 22, out); return { front: 2, s0x: cx + Math.sin(a) * (14 - out) - (1 - out), s0y: cy - Math.cos(a) * (14 - out), s1x: cx - Math.sin(a) * (14 - out) + (1 - out), s1y: cy + Math.cos(a) * (14 - out), grip: .5 + .14 * (1 - out), lx: f > 6 && f < 34 ? -1.4 : 0, eye: f > 33 ? 'happy' : 'open', mouth: f > 33 ? 'grin' : 'smile', br: f > 33 && f < 37 ? 2 : 0, ay: f > 33 ? 30 : 39, ax: 45, gem: 1.7 }; }, fx: (d, f, P) => { if (f > 9 && f < 34) { const [x, y] = gemAt(P); for (let j = 1; j < 5; j++) { const q = A.twirl.pose(f - j * .7), [u, v] = [q.s0x + (q.s0x - q.s1x) * .18, q.s0y + (q.s0y - q.s1y) * .18]; if (u < 9) put(d, u, v, [L2, L2, L1, L0][j - 1]); } if (x < 9) star(d, x, y, 1); } if (f > 33 && f < 40) flare(d, P, f - 33); } });

// surprises
add('melt', 'Surprises', 'Melts, then sets again', { once: 1, len: 108, pose: f => { const k = f < 62 ? ease(ramp(f, 12, 48)) : 1 - ease(ramp(f, 62, 88)), on = f > 12 && f < 88, top = lerp(24, 36.4, k); return { melt: on ? Math.max(.01, Math.min(1, k)) : 0, rise: f > 62, heat: f < 60 ? .9 * ramp(f, 1, 13) : .9 * (1 - ramp(f, 84, 104)), hy: on ? top - 24 + (k > .95 ? .8 * wave(f, 3) : 0) : f > 87 && f < 94 ? -3 * arc((f - 88) / 6) : 0, tilt: on ? 1.3 * Math.sin(f * .3) * arc(Math.min(1, Math.max(0, k)) * .5 + .15) : 0, glow: 1.6 - .6 * ramp(f, 92, 106), eye: f < 14 ? 'wide' : f > 88 && f < 94 ? 'shut' : f > 96 ? 'happy' : 'open', mouth: f < 26 ? 'o' : f > 90 ? 'grin' : 'flat', br: f > 87 && f < 91 ? -2 : f > 90 && f < 94 ? 1 : 0, gem: 1.4, ax: 43, ay: 39 }; }, fx: (d, f) => { if (f < 16 && f > 3) for (let i = 0; i < 2; i++) { const k = (f + i * 5) % 9; put(d, [13, 40][i], 27 + k, '#8fd4ee'); put(d, [13, 40][i], 28 + k, '#dff5ff'); } if (f > 40 && f < 70) { embers(d, f, 26, 42, 5, 14, 18); const k = f % 14; if (k < 9) { const x = f % 28 < 14 ? 11 : 41; k < 7 ? part(d, t => ell(t, x, 45, k / 3, k / 3, L2)) : star(d, x, 43, 1); } } for (const x of [14, 38]) smoke(d, f + x, x, 26, 2, 86 + x, 92 + x); } });
add('dragon', 'Surprises', 'Something lives in the hat', { once: 1, len: 92, pose: f => { const k = bump(f, 14, 22, 70, 78); return { hy: f < 14 ? (f % 4 < 2 && f > 3 ? -2 : 0) : -17 * k, tilt: 1.2 * k, ly: -1, eye: f > 14 && f < 26 ? 'wide' : f > 56 ? 'happy' : 'open', mouth: f < 50 ? 'o' : 'grin', ax: 45, ay: f > 50 && f < 68 ? 28 : 38, br: f > 77 && f < 80 ? 2 : 0 }; }, under: (d, f) => { const k = snap(ramp(f, 16, 24)) * (1 - ease(ramp(f, 66, 74))); if (f > 13 && f < 79) bowl(d, k > .05 ? L0 : '#5a180c'); if (k < .05) return; const y = 26 - 13 * k, s = f < 36 ? -1 : 1, x = 26 + (f > 30 && f < 42 ? 0 : s), G = ['#2f7f62', '#49b184', '#8fe0b0']; hollow(d, t => { part(t, l => { rect(l, x - 3, y + 5, 7, 14, G[1]); rect(l, x - 1, y + 6, 4, 12, '#f0e2b0'); ell(l, x, y + 2, 5, 4, G[1]); rect(l, x + (s > 0 ? 2 : -7), y + 2, 6, 4, G[1]); line(l, [[x - 3, y - 2], [x - 4, y - 5]], '#f0e2b0'); line(l, [[x + 3, y - 2], [x + 4, y - 5]], '#f0e2b0'); rect(l, x - 3, y - 1, 5, 1, G[2]); }); rect(t, x + s, y + 1, 2, 2, INK); put(t, x + s, y + 1, WHITE); put(t, x + s * 7, y + 3, G[0]); }); }, fx: (d, f) => { if (f > 46 && f < 62) { const k = f - 46; for (let i = 0; i < 18; i++) { const z = (k * 2.2 + i * 1.7) % 22; if (z > k * 3) continue; put(d, 35 + z, 17 + (hash(i) - .5) * z * .7 - z * .12, z > 15 ? L0 : EMBER[i % 3]); put(d, 36 + z, 17 + (hash(i + 7) - .5) * z * .6 - z * .12, z > 13 ? L1 : GEM[2]); } } smoke(d, f, 48, 14, 1, 62, 65); } });
add('scarves', 'Surprises', 'The endless scarf trick', { once: 1, len: 96, pose: f => { const tug = f > 10 && f < 62 ? (f - 10) % 13 / 13 : 0, out = f > 10 && f < 62, back = f > 72 && f < 84; return { hy: out || f < 80 && f > 9 ? -4 - (out && tug < .3 ? 2 : 0) : 0, tilt: f > 9 && f < 80 ? -.8 : 0, ax: out ? lerp(43, 53, ease(tug)) : f < 72 && f > 60 ? 52 : back ? 46 : 43, ay: out ? lerp(26, 38, ease(tug)) : f < 72 && f > 60 ? 30 : back ? 30 : 39, lx: f > 8 && f < 84 ? 1.5 : 0, ly: f < 62 ? 0 : 1, eye: f > 62 && f < 72 ? 'happy' : back ? 'wide' : f > 86 ? 'happy' : 'open', mouth: f > 50 && f < 72 ? 'grin' : back ? 'o' : 'smile', br: f > 83 && f < 87 ? 2 : 0 }; }, fx: (d, f) => { const n = f < 12 ? 0 : f < 62 ? Math.floor((f - 10) / 3) : f < 72 ? 17 : Math.max(0, 17 - (f - 72) * 1.7), C = [CANDY, L2, '#3f9b57', '#6cc4ec', '#9a6be0']; for (let i = 0; i < n; i++) { const k = i / 6, at = i => { const k = i / 6; if (k < 1) return [40 + 13 * k, 25 + 9 * k + 5 * arc(k)]; const m = i - 6; if (m < 3) return [53 + m * .7, 35 + m * 3.3]; const q = m - 3, row = q / 4 | 0, c = q % 4; return [row % 2 ? 63 - c * 4 : 51 + c * 4, 44 - row * 3]; }; const a = at(i), b = at(i + 1), c = C[(i + (f < 62 ? 60 - n : 0)) % 5]; part(d, t => { for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]]) line(t, [[a[0] + u, a[1] + v], [b[0] + u, b[1] + v]], v ? mix(c, INK, .18) : c); }); } } });
add('cake', 'Surprises', 'Has cake', { once: 1, item: 'cake', back: 'plate', at: [48, 38], len: 90, pose: f => { const blow = f > 12 && f < 24, bite = [38, 50, 62].some(s => f >= s && f < s + 5); return { ax: 48 - (bite ? 6 : 0), ay: 39, tx: 2, lx: 1.4, ly: .4, br: f < 13 ? -2 * ramp(f, 4, 12) : blow ? 1 : f > 36 && f < 74 && f % 4 < 2 ? 1 : 0, eye: f > 6 && f < 13 ? 'shut' : f > 26 && f < 36 || f > 40 ? 'happy' : 'open', mouth: blow ? 'o' : bite ? 'open' : f > 26 && f < 36 ? 'grin' : f > 40 && f < 72 ? (f % 4 < 2 ? 'flat' : 'dot') : 'smile', blush: f > 26 ? 2 : 0 }; }, fx: (d, f, P) => { const n = [40, 52, 64].filter(s => f >= s).length + (f > 64 ? 1 : 0), x = P.ax + 3, y = P.ay - 2; ITEMS.cake(d, x, y, f, n, f < 18); if (f > 13 && f < 19) for (let i = 0; i < 3; i++) put(d, 36 + (f - 13) * 2 + i * 2, 32 - i, '#a9bccf'); smoke(d, f, x, y - 12, 1, 19, 22); if (f > 25) confetti(d, f, 16, 4, 26, L1); if (f > 29) confetti(d, f, 42, -4, 30, '#5fd0c0'); } });
add('bubble', 'Surprises', 'Blows a lava bubble', { once: 1, len: 74, pose: f => { const p = f > 47 && f < 60; return { eye: f < 40 ? 'half' : f < 48 ? 'wide' : p ? 'shut' : f > 62 ? 'happy' : 'open', mouth: f < 8 ? (f % 4 < 2 ? 'flat' : 'dot') : 'dot', br: f < 48 ? -1.5 * ramp(f, 10, 46) : f < 51 ? 3 : 0, hy: f > 47 && f < 58 ? -8 * arc((f - 47) / 11) : 0, lx: 0, ly: f < 48 ? .6 : 0, ax: f > 60 && f < 70 ? 36 : 43, ay: f > 60 && f < 70 ? 37 : 39 }; }, fx: (d, f) => { if (f > 9 && f < 48) { const z = 1.5 + 9 * ease(ramp(f, 9, 44)) + .5 * wave(f, 6), y = 36 + z * .2; part(d, t => { ell(t, 27, y, z, z, L1); ell(t, 27 - z * .1, y - z * .1, z * .8, z * .8, '#ff8f45'); if (z > 4) rect(t, 27 - z * .5, y - z * .55, 2, 2, GEM[3]); }); } if (f > 47 && f < 58) { const k = f - 47; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; rect(d, 27 + Math.cos(a) * (8 + k * 2), Math.min(46, 40 + Math.sin(a) * (7 + k) + k * k * .1), 2, 1, i % 2 ? L1 : L2); } } if (f > 47 && f < 66) for (const [x, y, w] of [[19, 36, 5], [30, 34, 6], [24, 39, 7], [34, 38, 3]]) rect(d, x, y + Math.max(0, f - 56) * .5, w * (1 - ramp(f, 58, 66)), 2, L1); } });
add('pushups', 'Being a rock', 'Does press-ups', { pose: f => { const k = .5 - .5 * Math.cos(TAU * f / 16), last = f > 32; return { hold: 0, by: 3 - 2 * k, dy: -4 * k, ax: 46, ay: 46 + 4 * k, bx: 6, bz: 46 + 4 * k, l1x: -3, l2x: 3, l1y: 4 * k, l2y: 4 * k, ...staff(-9, 4 * k), eye: last ? 'cross' : k > .5 ? 'open' : 'shut', mouth: k > .6 ? 'grin' : 'flat', heat: .15 + f / 48 * .3, glow: 1 + k * .8, air: 0 }; }, fx: (d, f) => { const n = Math.floor(f / 16); bubble(d, 48, 2, 9, 9, (x, y, d) => art(d, x + 3, y + 2, [['.#.', '##.', '.#.', '.#.', '###'], ['###', '..#', '###', '#..', '###'], ['###', '..#', '.##', '..#', '###']][n], { '#': L0 })); if (f % 16 < 8) { put(d, 12, 30 - f % 16, '#8fd4ee'); put(d, 41, 29 - f % 16, '#8fd4ee'); } } });
add('guess', 'Writing the answer', 'Guesses ahead', { once: 1, len: 84, pose: f => { const a = ease(ramp(f, 24, 30)), b = ease(ramp(f, 72, 80)); return { dx: 18 * (a - b), lx: f < 30 ? 1.5 : f < 62 ? -1.5 : -1, tx: f < 30 ? 2 : f < 62 ? -2 : 0, eye: f > 30 && f < 40 || f > 80 ? 'happy' : f > 58 && f < 68 ? 'half' : 'open', mouth: f > 18 && f < 40 ? 'grin' : f > 56 && f < 70 ? 'side' : 'smile', br: f > 29 && f < 33 ? 2 : 0, gem: 1.6, glow: 1.3, ...staff(0, f % 12 < 6 ? -1 : 0), ay: f > 56 && f < 68 ? 32 : 39 }; }, post: (d, f) => { const ghost = (by, c, n) => { const t = [...d]; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = x - by, i = y * W + x; if (u < 0 || u >= W || t[i] || !d[y * W + u] || y > FLOOR + OY || (d[y * W + u] === INK ? n > 2 && (x + y) % 2 : (x + y) % 2 || x % n)) continue; t[i] = d[y * W + u] === INK ? c : mix(c, INK, .45); } return t; }; if (f > 5 && f < 26) { const t = ghost(18, L2, f < 9 ? 3 : 2); if (f > 14) art(t, 56, -4, ['......#', '.....##', '#...##.', '##.##..', '.###...', '..#....'], { '#': '#5fd07a' }); return t; } if (f > 42 && f < 62) { const t = ghost(-22, f > 52 ? CANDY : L2, f < 46 || f > 56 ? 3 : 2); if (f > 50) art(t, 4, -4, ['##..##', '.####.', '..##..', '.####.', '##..##'], { '#': CANDY }); return t; } return d; } });
add('gauge', 'Writing the answer', 'Counts the tokens', { pose: f => { const k = f < 36 ? ramp(f, 0, 30) : 1 - ramp(f, 38, 47); return { ...staff(-2, -2 - (f % 4 < 2 ? 2 * k : 0), 1), lx: 1.5, ly: -.5, tx: 1, heat: .5 * k, glow: 1 + k, gem: 1 + k, br: f % 6 < 3 ? 1 : 0, dx: k > .9 && f % 2 ? 1 : 0, eye: k > .9 ? 'wide' : 'open', mouth: k > .6 ? 'grin' : 'smile', ax: 45, ay: 36 }; }, fx: (d, f) => { const k = Math.min(1, (f < 36 ? ramp(f, 0, 30) : 1 - ramp(f, 38, 47)) + (f > 28 && f < 38 ? (f % 2) * .06 : 0)); part(d, t => { ell(t, 62, 16, 10, 10, PAPER); rect(t, 52, 20, 21, 8, '#c9ad7f'); }); for (let i = 0; i <= 12; i++) { const a = Math.PI * (1 + i / 12); rect(d, 62 + Math.cos(a) * 8, 17 + Math.sin(a) * 8, 1, 1, i > 9 ? CANDY : i > 6 ? L1 : '#5fae4a'); } const a = Math.PI * (1 + k); line(d, [[62, 17], [62 + Math.cos(a) * 6, 17 + Math.sin(a) * 6]], INK); rect(d, 61, 16, 3, 2, INK); for (let i = 0; i < 5; i++) rect(d, 54 + i * 4, 22, 3, 4, i < k * 5 ? L1 : '#8d7358'); } });

/* ---- easter eggs: famous moments, played by a rock ----
   The costume goes on and off in a puff of smoke. */
const puff = (d, f, at, y = 14, big = 1) => { const k = f - at; if (k < -3 || k > 9) return; const g = k < 0 ? (k + 4) / 4 : 1 + k * .05, z = k < 2 ? 1 : 1 - (k - 2) / 8; for (const [u, v, s] of [[-12, 8, 6], [-5, -2, 7], [5, -5, 7], [12, 3, 7], [15, 11, 5], [0, 8, 8], [-17, 14, 4]]) { const q = s * z * g * big; if (q > .7) { ell(d, 26 + u * (1 + k * .04), y + v - k * .7, q, q, k > 4 ? '#8a8494' : '#cfc8d4'); ell(d, 25 + u * (1 + k * .04), y + v - 1 - k * .7, q * .6, q * .6, k > 4 ? '#a59fae' : '#ece7ef'); } } if (k >= 0) for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + .4; put(d, 26 + Math.cos(a) * (12 + k * 2), y + Math.sin(a) * (10 + k * 1.6), i % 2 ? L2 : GEM[3]); } };
const worn = (f, a, b, look) => f >= a && f < b ? look : {}, EGG = 'Easter eggs';
const WORD = { N: ['#..#', '##.#', '#.##', '#..#', '#..#'], O: ['###', '#.#', '#.#', '#.#', '###'], '!': ['#', '#', '#', '.', '#'], H: ['#.#', '#.#', '###', '#.#', '#.#'], M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'] };
const word = (d, x, y, t, c = L0) => { for (const k of t) { art(d, x, y, WORD[k], { '#': c }); x += WORD[k][0].length + 1; } };
const beast = (d, f, x, y, roar) => {
  const F = [L0, L1, L2]; for (let i = 0; i < 9; i++) { const h = 5 + 4 * hash(i + (f >> 1) * 9), u = x - 9 + i * 2.2; for (let j = 0; j < h; j++) rect(d, u + (j > h * .6 ? (f >> 1) % 2 : 0), y - 27 - j + Math.abs(i - 4), 2, 1, F[Math.min(2, j / h * 3 | 0)]); }
  part(d, t => { poly(t, [[x - 9, y - 24], [x - 13, y - 31], [x - 11, y - 36], [x - 5, y - 27]], '#6e5a52'); poly(t, [[x + 7, y - 24], [x + 12, y - 31], [x + 10, y - 36], [x + 4, y - 27]], '#6e5a52'); ell(t, x, y - 9, 12, 11, '#2b1a1d'); ell(t, x - 1, y - 21, 9, 8, '#3a2226'); });
  for (const s of [-5, 2]) { rect(d, x + s, y - 23, 3, 2, L2); put(d, x + s + (s < 0 ? 2 : 0), y - 22, WHITE); } const m = roar ? 4 : 1; rect(d, x - 4, y - 18, 7, m, L1); if (roar) { rect(d, x - 3, y - 17, 5, 2, L2); put(d, x - 3, y - 18, WHITE); put(d, x + 1, y - 18, WHITE); }
  line(d, [[x - 8, y - 8], [x - 4, y - 5], [x - 5, y - 1]], L1); line(d, [[x + 3, y - 11], [x + 7, y - 7], [x + 5, y - 3]], L1);
};
add('steal-wire', EGG, 'Had a closer look, with a light', { once: 1, len: 104, keep: 1, pose: f => { const k = bump(f, 4, 16, 66, 76), o = f > 64 && f < 92; return { ...staff(-3 * k, 0, -9 * k), tx: -3 * k, tilt: -1.2 * k, tipx: 2 * k, lx: -1.6, eye: o ? 'wide' : f % 40 > 35 ? 'shut' : 'open', mouth: o ? 'o' : k > .5 ? 'smile' : 'flat', br: o ? -1 : 0, gem: 1 + .9 * k + .2 * k * wave(f, 6), glow: 1 + .5 * k, ax: 43, ay: 39 - 4 * (o ? 1 : 0) }; } });
add('pass', EGG, 'You shall not pass', { once: 1, len: 122, pose: f => { const up = bump(f, 34, 42, 47, 50), hit = f > 48 && f < 74; return { ...worn(f, 9, 110, { hat: 'grey', beard: 1 }), ...staff(-3 * up, -9 * up), ax: lerp(43, 47, up), ay: lerp(39, 23, up), dy: -2 * up, br: hit && f < 53 ? 3 : 0, lx: f > 14 && f < 88 ? 1.5 : 0, eye: f > 16 && f < 30 ? 'wide' : f > 30 && f < 74 ? 'cross' : f > 80 && f < 90 ? 'half' : f > 110 ? 'happy' : 'open', mouth: f > 34 && f < 60 ? 'yawn' : f > 110 ? 'grin' : 'flat', gem: up > .2 || hit ? 2 : 1, glow: hit ? 1.8 : 1 }; },
  bg: (d, f) => { if (f < 16 || f > 78) return; const fall = Math.max(0, f - 60); ground(d, t => beast(t, f, 60 + (f > 50 && f < 60 ? f % 2 : 0), 48 + 40 * (1 - snap(ramp(f, 16, 30))) + fall * fall * .22, f > 24 && f < 60)); },
  fx: (d, f) => { puff(d, f, 9); puff(d, f, 110); if (f > 32 && f < 60) bubbleR(d, -22, -4, 18, 11, (x, y, d) => word(d, x + 4, y + 3, 'NO!'), bump(f, 32, 37, 54, 60)); if (f > 48 && f < 70) { const k = f - 49, h = 44 * snap(ramp(k, 0, 4)) * (1 - ease(ramp(k, 12, 20))); for (let j = 0; j < h; j++) { const x = 48 + 3 * Math.sin(j / 44 * Math.PI) | 0; put(d, x, 47 - j, WHITE); put(d, x + 1, 47 - j, GEM[3]); put(d, x - 1, 47 - j, L2); if ((j + f) % 5 === 0) put(d, x + 2 + (j + f) % 3, 47 - j, L2); } if (k < 5) for (let i = 0; i < 10; i++) { const a = i * TAU / 10; line(d, [[5 + Math.cos(a) * (4 + k * 2), 42 + Math.sin(a) * (3 + k)], [5 + Math.cos(a) * (7 + k * 3), 42 + Math.sin(a) * (5 + k * 2)]], GEM[2]); } } if (f > 50 && f < 88) { const w = 22 * ramp(f, 50, 56) * (1 - ramp(f, 80, 88)); for (let i = 0; i < w; i++) { put(d, 50 + i, 48 + (i % 5 < 2 ? 0 : 1), L1); if (i % 3 === 0) put(d, 50 + i, 47, L2); } } embers(d, f, 60, 46, 7, 26, 9, 24, 67, 72); } });

const glove = (d, x, y) => part(d, t => { ell(t, x, y, 4.4, 4, RED[2]); rect(t, x - 2, y - 3, 3, 1, RED[3]); rect(t, x - 3, y + 3, 6, 2, '#f6f1ec'); });
add('champ', EGG, 'Goes the distance', { once: 1, len: 136, pose: f => { const in_ = f > 9 && f < 126, jab = f > 14 && f < 46, k = jab ? (f - 14) % 16 : 0, L = jab && k < 8 ? arc(k / 8) : 0, Rr = jab && k >= 8 ? arc((k - 8) / 8) : 0, s = [50, 60, 70].reduce((n, a) => n + ease(ramp(f, a, a + 6)), 0) * (1 - ease(ramp(f, 112, 124))), hop = [50, 60, 70].reduce((n, a) => n + 5 * arc(ramp(f, a, a + 6)), 0), top = bump(f, 78, 84, 106, 114), b = f > 82 && f < 108 ? 3 * Math.abs(wave(f, 4)) : 0; return { ...worn(f, 9, 126, { hat: 'none', rod: 'none', band: 1, gloves: 1, hold: 0 }), dy: -4 * s - hop - b, dx: jab ? Math.round(wave(f, 6)) : 0, ax: lerp(44 + 9 * Rr, 46, top), ay: lerp(35 - 3 * Rr, 14, top), bx: lerp(8 - 9 * L, 5, top), bz: lerp(35 - 3 * L, 14, top), l1y: hop > 1 ? -2 : 0, l2y: hop > 1 ? -1 : 0, tx: jab ? (k < 8 ? -1 : 1) : 0, eye: jab ? 'cross' : top > .5 ? 'happy' : 'open', mouth: jab ? 'flat' : top > .5 ? 'grin' : 'smile', heat: in_ ? .25 : 0, glow: 1.4, air: 1 }; },
  bg: (d, f) => { const n = i => snap(ramp(f, 47 + i * 10, 53 + i * 10)) * (1 - ease(ramp(f, 112, 124))); ground(d, t => { for (let i = 0; i < 3; i++) { const h = 4 * n(i); if (h < .5) continue; const y = 48 - (n(0) * 4 * (i > 0) + n(1) * 4 * (i > 1)) - h; rect(t, 26 - 26 + i * 4, y, 53 - i * 8, 24, INK); rect(t, 26 - 25 + i * 4, y, 51 - i * 8, 24, '#6f6a78'); rect(t, 26 - 25 + i * 4, y, 51 - i * 8, 1, '#b5b0bd'); } }); },
  fx: (d, f, P) => { puff(d, f, 9); puff(d, f, 126); if (f > 14 && f < 46) { const k = (f - 14) % 16; if (k > 2 && k < 6) star(d, -7, 32, 2); if (k > 10 && k < 14) star(d, 60, 32, 2); if (f % 8 < 4) { put(d, 12, 26 - f % 8, '#8fd4ee'); put(d, 41, 25 - f % 8, '#8fd4ee'); } } if (f > 84) { confetti(d, f, 4, -8, 84, L1); confetti(d, f, 52, -10, 90, '#5fd0c0'); confetti(d, f, 26, -14, 97, '#c39bff'); } } });

const shades = (d, y) => { rect(d, 13, y, 27, 1, INK); for (const x of [15, 27]) { rect(d, x, y, 10, 5, INK); rect(d, x + 1, y + 5, 8, 1, INK); rect(d, x + 1, y + 1, 3, 1, '#7d8fb0'); put(d, x + 1, y + 2, '#7d8fb0'); } };
add('moai', EGG, 'Actually from an island', { once: 1, len: 112, pose: f => ({ ...worn(f, 9, 100, { moai: 1, rod: 'none', hold: 2 }), hy: f > 8 && f < 100 ? -9 + (f > 9 && f < 13 ? f % 2 : 0) : 0, look: f > 24 && f < 38 ? (f < 31 ? -1 : 1) : 0, eye: f > 102 ? 'happy' : 'open', mouth: f > 102 ? 'grin' : 'smile' }), fx: (d, f) => { puff(d, f, 9, 24, 1.5); puff(d, f, 100, 24, 1.5); if (f > 44 && f < 98) { const y = lerp(-38, 23, ramp(f, 45, 56) ** 2); shades(d, y); if (f > 58 && f < 66) star(d, 37, 23, f < 60 || f > 64 ? 1 : 3); } if (f > 12 && f < 26) dust(d, (f - 12) / 2, 26); if (f > 66 && f < 96) for (let i = 0; i < 3; i++) { const k = (f - 66 + i * 10) % 30; art(d, [50, -4, 56][i] + wave(k, 2) * 2, 32 - k, ['.##', '.#.', '##.', '##.'], { '#': [L2, '#8fe3d6', L1][i] }); } } });

const blade = (d, x, y, held) => { part(d, t => { if (held) { rect(t, x - 1, y - 20, 3, 14, '#cfdbe8'); rect(t, x - 1, y - 20, 1, 14, WHITE); put(t, x, y - 21, WHITE); rect(t, x - 4, y - 6, 9, 2, L2); rect(t, x - 1, y - 4, 3, 4, WOOD[1]); } else { rect(t, x - 1, y - 9, 3, 10, '#cfdbe8'); rect(t, x - 1, y - 9, 1, 10, WHITE); rect(t, x - 4, y - 11, 9, 2, L2); rect(t, x - 1, y - 15, 3, 4, WOOD[1]); rect(t, x - 1, y - 17, 3, 2, L2); put(t, x, y - 17, L0); } }); };
/* taken: the second kid never comes, somebody else pulls it out at frame 81 (o.to says at which side they are) */
add('sword', EGG, 'The sword in the stone', { once: 1, len: 150, pose: (f, o = {}) => { if (o.taken && f > 58) { const oh = f > 80 && f < 128; return { ...worn(f, 9, 138, { hat: 'none', plug: f < 82 }), br: oh ? (f < 84 ? 3 : 0) : f % 20 < 10 ? 0 : 1, lx: f < 132 ? 1.5 * (o.to || 0) : 0, ly: oh && f < 90 ? -1 : 0, eye: oh ? (f < 104 ? 'wide' : 'half') : f > 138 ? 'half' : 'open', mouth: oh ? (f < 104 ? 'o' : 'flat') : f > 80 ? 'side' : 'flat', ax: 43, ay: 39 }; } const tug = f > 24 && f < 44 || f > 66 && f < 80, out = f > 80 && f < 128; return { ...worn(f, 9, 138, { hat: 'none', plug: f < 82 }), br: tug ? (f % 4 < 2 ? 0 : -1) : f > 80 && f < 84 ? 3 : f > 44 && f < 48 ? 1 : 0, ly: f > 10 && f < 128 ? -1 : 0, lx: f > 10 && f < 24 ? -1 : f > 24 && f < 60 ? 1 : 0, eye: tug ? (f % 8 < 4 ? 'shut' : 'wide') : f > 46 && f < 58 ? 'half' : out && f > 90 ? 'happy' : f > 138 ? 'happy' : 'open', mouth: tug ? 'wavy' : f > 46 && f < 58 ? 'flat' : out ? 'grin' : 'smile', gem: out ? 1.8 : 1, glow: out ? 1.5 : 1, ax: f > 94 && f < 124 ? 46 : 43, ay: f > 94 && f < 124 ? 27 - (f % 8 < 4 ? 2 : 0) : 39 }; },
  fx: (d, f, P, o) => { const tug = f > 24 && f < 44 || f > 66 && f < 80 && !o.taken, w = tug ? (f % 4 < 2 ? 1 : 0) : 0; if (f > 80 && f < 126 && !o.taken) { const g = bump(f, 81, 88, 112, 124); for (let j = 0; j < 9; j++) { const a = -Math.PI / 2 + (j - 4) * .3; line(d, [[33 + Math.cos(a) * 13, 1 + Math.sin(a) * 11], [33 + Math.cos(a) * (13 + 11 * g), 1 + Math.sin(a) * (11 + 9 * g)]], j % 2 ? L2 : GEM[2]); } }
    if (f > 11 && f < 81) blade(d, 27 + w, 20);
    if (f > 8 && f < 60) { const j = ramp(f, 15, 23), off = Math.max(0, f - 45); const x = f < 24 ? lerp(56, 33, j) : 33 + off * 2.4, y = f < 24 ? lerp(47, 20, j) - 12 * arc(j) + 14 * (1 - ease(ramp(f, 9, 15))) : 20 - off * 2.4 + off * off * .52; ground(d, t => kid(t, x, y, 'slate', f, { face: -1, gear: 'helm' }));  }
    if (f > 50 && f < 138 && !o.taken) { const j = ramp(f, 57, 65), up = snap(ramp(f, 80, 86)), bye = ramp(f, 122, 137); const x = f < 66 ? lerp(60, 33, j) : lerp(33, 60, bye), y = f < 66 ? lerp(47, 20, j) - 12 * arc(j) + 14 * (1 - ease(ramp(f, 51, 57))) : lerp(20, 80, bye * bye) - 10 * arc(bye); ground(d, t => { if (f > 80) blade(t, x - 4, y - 3 - 4 * up, 1); kid(t, x, y, 'spark', f, { face: f < 80 ? -1 : 0, mood: f > 80 ? 'happy' : 0, gear: f > 88 ? 'crown' : null }); }); }
    puff(d, f, 9); puff(d, f, 138); if (f > 88 && !o.taken) { confetti(d, f, 6, 2, 90, L2); confetti(d, f, 56, 0, 96, L1); } } });

add('boulder', EGG, 'The temple of the boulder', { curl: 1, speed: 4.4, pose: (f, o) => ({ hat: 'none', rod: 'none', ball: [f * .34 * (o.dir || 1)], dy: -2 * Math.abs(wave(f, 6)), hold: 2, glow: 1.4 }), bg: (d, f, P, o) => { const s = o.dir || 1; for (let i = 0; i < 6; i++) { const k = (f * 2 + i * 5) % 20; put(d, 26 - s * (10 + k), 46 - arc(k / 20) * (3 + i % 3 * 2), i % 2 ? '#8a8494' : L1); } const x = 26 + s * (34 + 3 * wave(f, 2)); kid(d, x, FLOOR, 'sandy', f * 2, { job: 'walk', hop: 3 * arc((f % 6) / 6), face: f % 24 < 8 ? -s : s, gear: 'fedora' }); if (f % 12 < 6) { put(d, x - s * 6, 34 - f % 12, '#8fd4ee'); put(d, x - s * 8, 37 - f % 12, '#8fd4ee'); } } });

const broom = (d, x, f, k = 1) => { const s = f % 12 < 6 ? 1 : 0, y = 47 + 34 * (1 - k); ground(d, t => { part(t, l => { rect(l, x - 1, y - 30, 2, 20, WOOD[2]); rect(l, x - 1, y - 30, 1, 20, WOOD[1]); poly(l, [[x - 3, y - 12], [x + 2, y - 12], [x + 4, y - 4], [x + 4, y - 1 - s], [x + 1, y - 1 - s], [x, y - 4], [x - 2, y - 1 - (1 - s)], [x - 5, y - 1 - (1 - s)], [x - 5, y - 4]], '#d9a94e'); rect(l, x - 3, y - 12, 6, 1, RED[2]); for (const q of [-1, 1]) { line(l, [[x, y - 20], [x + q * 6, y - 17]], WOOD[1]); rect(l, x + q * 7 - 2, y - 15 + (q > 0 ? s : 1 - s), 5, 5, '#7b8fa6'); rect(l, x + q * 7 - 2, y - 15 + (q > 0 ? s : 1 - s), 5, 1, '#6cc4ec'); } }); if (k > .9 && f % 6 < 3) put(t, x + (s ? 7 : -7), y - 18, '#b9ecfb'); }); };
add('broom', EGG, 'The apprentice and the brooms', { once: 1, len: 144, pose: f => { const c = f > 16 && f < 78, oh = f > 78 && f < 108, fix = bump(f, 106, 111, 114, 117); return { ...worn(f, 9, 134, { hat: 'blue' }), ...staff(-1, (c ? -3 + 3 * wave(f, 4) : 0) - 8 * fix), ax: 47, ay: c ? 29 + 5 * wave(f, 4, .5) : oh ? 28 + (f % 4 < 2 ? 0 : 2) : 39, tilt: c ? wave(f, 2) : 0, hx: c ? wave(f, 2) : 0, br: c && f % 12 < 6 ? 1 : f > 114 && f < 119 ? 3 : 0, lx: oh ? (f % 12 < 6 ? -1.5 : 1.5) : c ? 1.4 * wave(f, 2) : 0, eye: c ? (f % 48 < 26 ? 'shut' : 'happy') : oh ? 'wide' : f > 120 ? 'half' : 'open', mouth: c ? 'smile' : oh ? 'o' : f > 118 && f < 134 ? 'wavy' : 'smile', gem: c || fix > .1 ? 1.8 : 1 }; },
  bg: (d, f) => { const gone = 1 - ease(ramp(f, 114, 122)); broom(d, 62, f, snap(ramp(f, 16, 28)) * gone); if (f > 40) broom(d, -13, f + 6, snap(ramp(f, 40, 50)) * gone); if (f > 58) broom(d, 50, f + 3, snap(ramp(f, 58, 68)) * gone); if (f > 58) broom(d, -3, f + 9, snap(ramp(f, 62, 72)) * gone); },
  fx: (d, f) => { puff(d, f, 9); puff(d, f, 134); const h = 9 * ease(ramp(f, 66, 100)) * (1 - ease(ramp(f, 115, 126))); if (h > .3) for (let x = -25; x < 75; x++) { if (Math.abs(x - 25) > 50 * Math.min(1, h / 3)) continue; const y = 48 - h + Math.sin(x / 5 + f / 3) * 1.2; for (let j = Math.round(y); j < 50; j++) if (j === Math.round(y) || (x + j) % 2) put(d, x, j, j === Math.round(y) ? '#b9ecfb' : '#2f7fb8'); } if (f > 18 && f < 76) for (let i = 0; i < 5; i++) { const k = (f + i * 5) % 24; star(d, 6 + i * 11 + wave(k, 2) * 3, 0 - arc(k / 24) * 10, k % 6 < 3 ? 1 : 0, i % 2 ? '#8fd4ee' : L2); } if (f > 114 && f < 122) star(d, 8, 44, 5); } });

/* duel: nobody shoots at him, he has somebody to fight */
add('saber', EGG, 'An elegant staff', { once: 1, len: 128, pose: f => { const n = f > 70 && f < 100 ? -1.35 * (1 - Math.cos(TAU * 2 * ramp(f, 71, 99))) / 1 : 0, hit = [32, 46, 60].some(a => f >= a - 2 && f < a + 5), i = f < 42 ? 0 : f < 56 ? 1 : 2, a = n + (hit ? [-.75, -1, -.45][i] : -.12), out = bump(f, 24, 30, 98, 106), spin = ease(ramp(f, 66, 73)) * (1 - ease(ramp(f, 97, 103))), x = lerp(6, 1, out) + 1.5 * spin, y = 34 - 9 * spin - (hit ? [2, -1, 5][i] : 0) * out, z = f < 118 ? 27 * ease(ramp(f, 16, 22)) * (1 - ease(ramp(f, 110, 115))) - 11 * spin : 27; return { front: f >= 9 && f < 118 ? 2 : 0, ...worn(f, 9, 118, { hat: 'hood', rod: 'saber' }), ...(f >= 9 && f < 118 ? { s0x: x + Math.sin(a) * (z + 3), s0y: y - Math.cos(a) * (z + 3), s1x: x - Math.sin(a) * 4, s1y: y + Math.cos(a) * 4, grip: .98 } : {}), power: z, lx: f > 26 && f < 70 ? -1.5 : 0, tx: f > 26 && f < 70 ? -1 : 0, eye: f > 26 && f < 70 ? (hit ? 'cross' : 'half') : f > 100 ? 'happy' : 'open', mouth: f > 98 ? 'grin' : 'flat', br: hit ? 1 : 0, ax: f > 24 && f < 70 ? 47 : 43, ay: f > 24 && f < 70 ? 31 : 39 }; },
  fx: (d, f, P, o) => { puff(d, f, 9); puff(d, f, 118); if (!o.duel) [[32, 20, -14], [46, 26, 6], [60, 14, -18]].forEach(([a, y, up]) => { const k = f - a; if (k >= -7 && k < 0) for (let j = 0; j < 6; j++) { put(d, -4 + k * 3.4 - j, y, '#ff4b5a'); put(d, -4 + k * 3.4 - j, y + 1, '#ff9aa2'); } if (k >= 0 && k < 3) star(d, -4, y, 4 - k); if (k >= 0 && k < 8) for (let j = 0; j < 5; j++) put(d, -5 - k * 3 - j, y + (k * 3 + j) * up / 24, '#ff4b5a'); }); if (f > 11 && f < 26) bubble(d, 14, -14, 23, 11, (x, y, d) => word(d, x + 4, y + 3, 'HMM'), bump(f, 11, 15, 21, 26)); } });

const STONES = ['#c39bff', '#6cc4ec', '#ff5f6d', '#ffb545', '#5fd07a', '#ffe08a'];
/* also what somebody else takes off his hand */
const mitt = (d, x, y) => part(d, t => { ell(t, x, y, 4.6, 4.4, '#e0a02c'); rect(t, x - 3, y + 4, 7, 4, '#b8791c'); rect(t, x - 3, y - 3, 4, 1, '#ffe08a'); rect(t, x - 4, y + 4, 9, 1, '#ffe08a'); });
const onMitt = (x, y, i) => i < 4 ? [x - 3 + i * 2, y - 2] : i < 5 ? [x, y + 1] : [x + 3, y + 1];
add('snap', EGG, 'All six stones', { once: 1, len: 140, pose: f => { const up = bump(f, 10, 18, 126, 134); return { ax: lerp(43, 49, up), ay: lerp(39, 24, up) - (f > 58 && f < 62 ? 2 : 0), gauntlet: bump(f, 9, 15, 126, 133), lx: f > 14 && f < 58 ? 1.5 : 0, ly: f > 14 && f < 58 ? -1 : 0, eye: f > 54 && f < 66 ? 'shut' : f > 66 && f < 100 ? 'wide' : f > 118 ? 'half' : 'open', mouth: f < 58 ? 'grin' : f < 118 ? 'o' : 'side', gem: 1.4 }; },
  fx: (d, f, P) => { if (P.gauntlet < .1) return; const x = P.ax, y = P.ay; grow(d, P.gauntlet, x, y, d => mitt(d, x, y)); if (f < 127) STONES.forEach((c, i) => { const at = 16 + i * 6, k = ramp(f, at, at + 7), [u, v] = onMitt(x, y, i); if (k > 0 && k < 1) { const p = lerp(28 + (i - 3) * 6, u, k), q = lerp(2, v, k) - 14 * arc(k); star(d, p, q, 1, c); } else if (k >= 1) { put(d, u, v, c); if (f - at < 11) star(d, u, v, 2, c); } }); if (f > 58 && f < 64) for (let i = 0; i < 12; i++) { const a = i * TAU / 12, z = (f - 58) * 4; line(d, [[x + Math.cos(a) * (5 + z), y + Math.sin(a) * (4 + z)], [x + Math.cos(a) * (9 + z), y + Math.sin(a) * (8 + z)]], STONES[i % 6]); } },
  post: (d, f) => { const k = f < 98 ? ramp(f, 68, 92) : 1 - ramp(f, 100, 116); if (k <= 0) return d; const t = layer(); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = d[y * W + x]; if (!c) continue; const i = y * W + x, u = k * 1.5 - hash(i) * .3 - (1 - x / W) * .8; if (u <= 0) { t[i] = c; continue; } if (u > .4 || c.length > 7) continue; const p = Math.round(x + u * 34 + hash(i + 3) * 6), q = Math.round(y - u * 26 - hash(i + 9) * 6); if (p < W && q >= 0 && hash(i + 5) > u) t[q * W + p] = mix(c, '#8d7b72', u * 2); } return t; } });

add('uphill', EGG, 'One must imagine it happy', { once: 1, len: 150, pose: f => { const k = ease(ramp(f, 14, 74)), go = f > 14 && f < 74, r = f > 98 ? 1 - ease(ramp(f, 116, 134)) : 1, m = 11 * k * (1 - ramp(f, 98, 103)) * r; return { ...staff(-2, 0, 0), dx: m, tilt: go ? .8 : 0, lx: 1.5, ly: f > 60 && f < 90 ? -1 : 0, ax: f > 8 && f < 78 ? 45 : f > 78 && f < 88 ? 45 : 43, ay: f > 8 && f < 78 ? 33 - 3 * k : f > 78 && f < 88 ? 26 : 39, ...(go ? walkGo(f) : {}), br: f > 97 && f < 104 ? 4 : f > 110 && f < 122 ? 2 : 0, heat: go ? .4 * k : 0, glow: go ? 1.5 : 1, eye: go ? (f % 20 < 10 ? 'cross' : 'shut') : f > 76 && f < 85 ? 'happy' : f > 84 && f < 98 ? 'wide' : f > 97 && f < 110 ? 'dizzy' : f > 110 && f < 126 ? 'half' : f > 136 ? 'happy' : 'open', mouth: go ? 'wavy' : f > 76 && f < 85 ? 'grin' : f > 84 && f < 104 ? 'o' : f > 110 && f < 128 ? 'flat' : 'smile' }; },
  bg: (d, f) => ground(d, t => { const h = ease(ramp(f, 0, 13)) * (1 - ease(ramp(f, 136, 148))); part(t, l => { poly(l, [[46, 48 + 22 * (1 - h)], [63, 32 + 34 * (1 - h)], [67, 33 + 34 * (1 - h)], [73, 48 + 22 * (1 - h)], [73, 70], [46, 70]], '#46303a'); line(l, [[46, 48 + 22 * (1 - h)], [63, 32 + 34 * (1 - h)], [67, 33 + 34 * (1 - h)]], '#8a6a5e'); }); }),
  fx: (d, f) => { const h = ease(ramp(f, 0, 13)) * (1 - ease(ramp(f, 136, 148))); const k = f < 86 ? ease(ramp(f, 14, 74)) : 1 - ramp(f, 86, 97) ** 2, x = 52 + 11 * k + (f > 97 && f < 106 ? 3 * arc((f - 97) / 9) : 0), y = 38 - 13 * k + 34 * (1 - h), a = x / 5; ground(d, t => { part(t, l => { ell(l, x, y, 7, 7, ROCK[2]); ell(l, x - 1, y - 1, 5, 5, ROCK[3]); }); line(t, [[x + Math.cos(a) * 5, y + Math.sin(a) * 5], [x + Math.cos(a + .5) * 2, y + Math.sin(a + .5) * 2]], ROCK[1]); line(t, [[x + Math.cos(a + 3) * 6, y + Math.sin(a + 3) * 6], [x + Math.cos(a + 3.6) * 3, y + Math.sin(a + 3.6) * 3]], ROCK[1]); }); if (f > 20 && f < 74 && f % 10 < 6) { put(d, 12, 22 - f % 10, '#8fd4ee'); put(d, 46, 20 - f % 10, '#8fd4ee'); } if (f > 97 && f < 101) star(d, 46, 34, 4); if (f > 99 && f < 112) for (let i = 0; i < 3; i++) star(d, 26 + 14 * Math.cos(f / 3 + i * 2.1), -2 + 3 * Math.sin(f / 3 + i * 2.1), 1); } });
function walkGo(f) { return { l1x: 2 * wave(f, 4), l2x: -2 * wave(f, 4), l1y: Math.min(0, -2 * wave(f, 4, .25)), l2y: Math.min(0, 2 * wave(f, 4, .25)) }; }

add('moonride', EGG, 'Phones home', { speed: 3, pose: (f, o) => ({ ...A.fly.pose(f, o) }), fx: (d, f, P, o) => { const s = o.dir || 1, x = 26 + P.dx + s * 22, y = 43 + P.dy; kid(d, x, y, 'moss', f, { face: s, gear: 'blanket' }); A.fly.fx?.(d, f, P, o); } });

// with the others
const CREWED = 'With the others', CLAY = ['#7c3512', '#ad541d', '#dc7a2e', '#f09a4a', '#ffc27c'], drops = (d, f, x, y, s = 1) => { for (const o of [0, 8]) { const k = (f + o) % 16; if (k < 10) { put(d, x + s * k * .7, y - 3 + k * k * .12 - k * .5, '#8fd4ee'); put(d, x + s * k * .7, y - 4 + k * k * .12 - k * .5, '#d6f2fb'); } } };
add('sing', CREWED, 'Sings along', { pose: f => ({ tilt: wave(f), hx: wave(f), dx: Math.round(wave(f)), mouth: f % 12 < 7 ? 'yawn' : 'dot', eye: 'happy', ax: 44, ay: 34 + 2 * wave(f, 2), br: f % 12 < 6 ? 1 : 0, ...staff(-1, f % 24 < 4 ? -2 : 0), glow: 1.4, gem: 1.5, blush: 2 }) });
add('scared', CREWED, 'Sees what is coming', { pose: (f, o) => { const s = o.dir || 1, t = f % 4 < 2 ? 1 : 0; return { dx: t, by: 1, br: t, hy: -3 + t, tipy: -3, tilt: -s, lx: 1.5 * s, tx: 2 * s, eye: 'wide', mouth: f % 24 < 14 ? 'wavy' : 'o', ax: 40, ay: 34 + t, ...staff(0, -1, wave(f, 12) * .8), glow: .6 + .3 * t, gem: .7 }; }, bg: (d, f, P, o) => drops(d, f, 26 - (o.dir || 1) * 23, 18, -(o.dir || 1)) });
add('flee', CREWED, 'Runs for his life', { speed: 3, pose: (f, o) => { const s = o.dir || 1, back = bump(f, 20, 24, 36, 40); return { ...gait(f, s, 3, 8, 5), ax: 47 + wave(f, 6), ay: 24 + 3 * wave(f, 6, .2), hy: -4 + 2 * wave(f, 6), tipx: -5 * s, tipy: -2, tx: lerp(4 * s, -3 * s, back), lx: lerp(1.5 * s, -1.5 * s, back), eye: 'wide', mouth: 'open', glow: 1.5 }; }, bg: (d, f, P, o) => { const s = o.dir || 1; for (const j of [0, 4, 8]) { const k = (f + j) % 12, z = 2.6 - k * .2; if (z > .5) ell(d, 26 - s * (12 + k * 2.4), 46 - k * .5, z, z * .8, k < 6 ? '#8a8494' : '#6b6675'); } drops(d, f, 26 - s * 26, 17, -s); } });
/* out cold: the fire goes out, and the hat comes down last */
add('ko', CREWED, 'Gets bowled over', { len: 60, once: 1, hold: 1, pose: f => {
  const t = ramp(f, 2, 15), up = f > 1 && f < 15, k = ease(ramp(f, 12, 16)), b = arc(ramp(f, 17, 22)), h = ramp(f, 3, 24), out = ease(ramp(f, 20, 40));
  return { bare: f < 22, dy: up ? -11 * arc(t) : -2 * b, dx: up ? (f % 2 ? 2 : -1) : 0, sit: k > .5 ? 1 : 0, by: 2 * k + (f > 15 && f < 18 ? 2 : 0), br: f > 14 && f < 18 ? 3 : out > .5 ? 1 : 0, hy: f < 24 ? -15 * arc(h) + 6 * ease(ramp(f, 14, 24)) : 6 + 1.5 * arc(ramp(f, 24, 28)), tilt: f < 24 ? 2.4 * Math.sin(h * TAU) : 1.4 * out, tipy: f < 24 ? -4 : 3, ax: lerp(47, 40, k), ay: lerp(24, 43, k), l1x: up ? -2 : 0, l2x: up ? 2 : 0, ...staff(-2 * k, up ? -4 * arc(t) : 0, -3 * out), eye: f < 24 ? 'dizzy' : 'shut', mouth: f < 24 ? 'open' : 'wavy', glow: 1 - .95 * out, gem: 1 - .85 * out, cold: out, air: up ? 1 : 0 };
}, fx: (d, f, P) => { if (f < 3) star(d, 26 - 14, 30, 4); dust(d, f - 15, 26); dust(d, f - 16, 26, 45); if (f > 24) { const n = 4; for (let i = 0; i < n; i++) { const a = TAU * (f / 24 + i / n); star(d, 27 + 18 * Math.cos(a), 6 + 3.4 * Math.sin(a), Math.sin(a) > 0 ? 1 : 0, L2); } } if (f > 32) { const [x, y] = gemAt(P); smoke(d, f, x, y - 3, 2, 32); } } });
add('slip', CREWED, 'Slips on the ice', { len: 74, once: 1, pose: f => {
  const run = f < 15, w = f * 1.9, up = f >= 15 && f < 27, t = ramp(f, 15, 27), sat = ease(ramp(f, 23, 28)) * (1 - ease(ramp(f, 52, 60))), hit = f > 26 && f < 31, s = f > 58 && f < 66 ? (f % 4 < 2 ? 1 : -1) : 0;
  return { dy: up ? -9 * arc(t) : 0, dx: run ? Math.round(1.5 * Math.sin(w / 2)) : s, sit: sat > .5 ? 1 : 0, by: 2 * sat + (hit ? 2 : 0), br: hit ? 3 : f > 51 && f < 57 ? -1.5 : sat > .5 ? 1 : 0, tilt: run ? 1.6 * Math.sin(w / 2) : up ? -2 + 3 * t : 1.2 * sat + s, tipx: 2 * s, tipy: up ? -4 : 2 * sat, hy: up ? -12 * arc(ramp(f, 17, 30)) : f < 31 && f > 26 ? -12 * arc(ramp(f, 17, 31)) : 4 * sat, bare: f > 16 && f < 30, ax: run ? 46 + Math.sin(w) : lerp(47, 41, sat), ay: run ? 27 + 3 * Math.sin(w) : lerp(25, 42, sat), l1x: run ? 5 * Math.sin(w) : up ? -4 : 0, l2x: run ? -5 * Math.sin(w) : up ? 4 : 0, l1y: run ? -2 * Math.max(0, Math.cos(w)) : up ? -4 : 0, l2y: run ? -2 * Math.max(0, -Math.cos(w)) : up ? -3 : 0, ...staff(run ? -2 * Math.sin(w) : -2 * sat, up ? -5 * arc(t) : 0, run ? 3 * Math.sin(w / 2) : -3 * sat), eye: f < 27 ? 'wide' : f < 46 ? 'dizzy' : s ? 'shut' : f > 65 ? 'half' : 'open', mouth: f < 27 ? 'open' : f < 48 ? 'wavy' : 'flat', air: up ? 1 : 0 };
}, fx: (d, f) => { dust(d, f - 27, 26); dust(d, f - 28, 26, 45); if (f > 29 && f < 48) for (let i = 0; i < 3; i++) { const a = TAU * (f / 24 + i / 3); star(d, 27 + 17 * Math.cos(a), 7 + 3.4 * Math.sin(a), Math.sin(a) > 0 ? 1 : 0, L2); } } });
add('getup', CREWED, 'Gets back up', { len: 52, once: 1, pose: f => { const lit = f < 8 ? 0 : f < 20 ? (f % 4 < 2 ? .7 : .15) : 1, u = ease(ramp(f, 22, 29)), s = f > 30 && f < 40 ? (f % 4 < 2 ? 1 : -1) : 0; return { sit: u < .5 ? 1 : 0, by: 2 * (1 - u), br: f < 22 ? 1 : f < 27 ? -2 * arc(ramp(f, 22, 27)) : 0, hy: 6 * (1 - ramp(f, 24, 30)) - 3 * arc(ramp(f, 24, 32)), tilt: 1.4 * (1 - u) + s, tipx: 2 * s, tipy: 3 * (1 - u), dx: s, ax: lerp(40, 43, u), ay: lerp(43, 39, u), ...staff(-2 * (1 - u), 0, -3 * (1 - u)), glow: .05 + .95 * lit * ramp(f, 6, 24), gem: .15 + .85 * ramp(f, 18, 30), cold: 1 - ease(ramp(f, 8, 24)), eye: f < 10 ? 'shut' : f < 22 ? 'half' : s ? 'shut' : f > 42 ? 'cross' : 'open', mouth: f < 24 ? 'wavy' : 'flat' }; }, fx: (d, f) => { if (f < 12) for (let i = 0; i < 4; i++) { const a = TAU * (f / 24 + i / 4); star(d, 27 + 18 * Math.cos(a), 6 + 3.4 * Math.sin(a), Math.sin(a) > 0 ? 1 : 0, L2); } embers(d, f, 26, 24, 6, 16, 12, 18, 18, 34); } });
add('leap', CREWED, 'Jumps off the edge', { len: 28, once: 1, pose: f => { const c = bump(f, 0, 6, 7, 10), t = ramp(f, 8, 24), e = ease(ramp(f, 16, 26)), go = f > 8; return { by: 3 * c, br: 3 * c - (f > 7 && f < 12 ? 2 : 0), dy: go ? -18 * arc(t * .62) + 9 * e : 0, hy: go ? -7 * ramp(f, 10, 20) : 2 * c, tipy: go ? -5 : 2 * c, ax: lerp(43, 48, ramp(f, 7, 11)), ay: lerp(39, 23, ramp(f, 7, 11)) + 4 * c, l1x: go ? -2 : -c, l2x: go ? 2 : c, l1y: go ? -1 : 0, l2y: go ? -2 : 0, ...staff(-2 * e, go ? -5 : 2 * c), eye: f < 9 ? 'cross' : 'wide', mouth: f < 9 ? 'flat' : f < 18 ? 'grin' : 'open', glow: 1.4, air: go ? 1 : 0 }; }, fx: (d, f) => dust(d, f - 8, 26) });
add('cheer-all', CREWED, 'Parties with everybody', { pose: f => { const h = Math.abs(Math.sin(TAU * f / 24)), s = flip(f, 12, 3); return { dy: -5 * h, br: h < .2 ? 2 : 0, hy: -3 * h, tilt: s, tipx: -3 * s, tipy: -2 * h, l1x: -h, l2x: h, ax: 46, ay: 26 - 4 * h, ...staff(0, -6 * h), eye: f % 24 < 14 ? 'happy' : 'open', mouth: 'grin', glow: 1.6, gem: 1.6, blush: 2 }; }, fx: (d, f, P) => { const [x, y] = gemAt(P); for (let i = 0; i < 8; i++) { const k = (f + i * 3) % 24, a = i * TAU / 8 + .4; if (k < 16) put(d, x + Math.cos(a) * k * .9, y + Math.sin(a) * k * .8 + k * k * .03, [L1, L2, '#5fd0c0', '#c39bff'][i % 4]); } } });
/* no hat, no staff, orange stone, and two very large fists */
const plates = (d, P) => { const T = Math.round(P.by + P.br), g = Math.round(P.by), c = mix(ROCK[1], CLAY[0], P.clay); for (const l of [[[14, 31], [19, 27], [24, 24]], [[28, 24], [31, 27], [38, 27]], [[12, 36], [16, 40], [22, 41]], [[22, 41], [27, 39], [33, 42]], [[37, 33], [36, 38], [33, 42]]]) line(d, l.map(([x, y]) => [x + P.dx, y + P.dy + (y < 33 ? T : g)]), c); };
const trunks = (d, P) => { const g = Math.round(P.by), X = P.dx, Y = P.dy + g; for (let y = 39; y < 46; y++) for (let x = 11; x < 42; x++) { const i = (y + Y + oy) * W + x + X + ox, c = d[i]; if (c && c !== INK && c.length < 8) put(d, x + X, y + Y, y === 39 ? '#6f93e6' : x > 33 ? '#263d86' : '#3559b5'); } };
const fist = (d, x, y, P) => part(d, t => { const c = i => mix(ROCK[i], CLAY[i], P.clay); rect(t, x - 4, y - 3, 9, 7, c(2)); rect(t, x - 3, y - 4, 7, 9, c(2)); rect(t, x - 3, y - 4, 6, 1, c(4)); rect(t, x - 4, y - 3, 1, 5, c(3)); for (const i of [-1, 2]) rect(t, x + i, y - 1, 1, 4, c(0)); rect(t, x - 3, y + 4, 7, 1, c(1)); });
const rays = (d, k, x, y, c = '#ffe08a') => { if (k > .05) for (let i = 0; i < 12; i++) { const a = i * TAU / 12, r = 27 + (i % 2 ? 4 : 0), u = Math.cos(a), v = Math.sin(a) * .85; line(d, [[x + u * r, y + v * r], [x + u * (r + 7 * k), y + v * (r + 7 * k)]], c); } };
const twinkle = (d, f, spots, c = '#ffe08a') => { for (const [x, y, t] of spots) { const k = (f + t) % 48; if (k < 20) star(d, x, y, k > 4 && k < 14 ? 2 : k > 2 && k < 18 ? 1 : 0, c); } };
add('hero', CREWED, 'Stands with the heroes', { len: 84, once: 1, pose: f => {
  const k = ease(ramp(f, 8, 16)) * (1 - ease(ramp(f, 68, 76))), hit = [26, 34].some(a => f >= a && f < a + 3), near = bump(f, 21, 26, 36, 42), big = f >= 9 && f < 72;
  return { ...worn(f, 9, 72, { hat: 'none', rod: 'none', bare: 1 }), clay: k, hold: big ? 0 : 1, big, bx: lerp(8, 19, near) - (near > .5 && !hit ? 4 : 0), bz: lerp(38, 38, near) + (f > 44 && f < 68 ? 1 : 0), ax: lerp(43, 33, near) + (near > .5 && !hit ? 4 : 0), ay: 38 + (f > 44 && f < 68 ? 1 : 0), l1x: -2 * k, l2x: 2 * k, br: f < 9 ? 2 * ramp(f, 2, 7) : hit ? 1 : f > 8 && f < 14 ? -2 : 0, glow: lerp(1, 1.3, k), eye: big ? 'cross' : 'open', mouth: hit ? 'open' : f > 44 && f < 68 ? 'grin' : 'flat', dx: hit ? (f % 2 ? 1 : 0) : 0 };
}, bg: (d, f) => rays(d, bump(f, 14, 20, 60, 68), 26, 30), fx: (d, f, P, o) => { if (f > 12 && f < 70) twinkle(d, f, [[-3, 10, 0], [52, 2, 16]]); if (P.big) { if (o.full !== 'clay') { trunks(d, P); plates(d, P); } fist(d, Math.round(P.bx + P.dx), Math.round(P.bz + P.dy), P); fist(d, Math.round(P.ax + P.dx), Math.round(P.ay + P.dy), P); } if (o.full !== 'clay') { puff(d, f, 9); puff(d, f, 72); } for (const a of [26, 34]) if (f >= a && f < a + 4) star(d, 26, 36, 6 - (f - a)); } });

// in winter
const flake = (d, x, y, n) => { const c = '#dff5ff'; if (n > 0) art(d, x - 3, y - 3, n > 1 ? ['...#...', '.#.#.#.', '..###..', '###.###', '..###..', '.#.#.#.', '...#...'] : ['.......', '...#...', '..#.#..', '.#.#.#.', '..#.#..', '...#...', '.......'], { '#': c }); };
add('flake', 'In winter', 'Catches a snowflake', { once: 1, len: 72, pose: f => ({ ax: 47, ay: 39 - 7 * bump(f, 6, 14, 48, 56), lx: f < 30 ? 1.5 : 1.2, ly: f < 24 ? -1 : f < 46 ? .3 : 0, tx: 2 * bump(f, 2, 8, 50, 58), eye: f > 26 && f < 34 ? 'happy' : f > 40 && f < 52 ? 'wide' : f > 58 ? 'happy' : 'open', mouth: f > 40 && f < 54 ? 'o' : 'smile', glow: 1 + .4 * bump(f, 30, 38, 44, 54) }), fx: (d, f) => { if (f < 28) flake(d, 48 + Math.sin(f / 4) * 5 * (1 - f / 28), lerp(-22, 27, f / 28), f < 3 ? 0 : f < 6 ? 1 : 2); else if (f < 42) flake(d, 48, 27, f < 36 ? 2 : 1); smoke(d, f, 48, 27, 2, 39, 46); if (f > 41 && f < 50) put(d, 48, 30 + (f - 41) * 1.8, ICE[1]); } });
add('snowman', 'In winter', 'Builds a snowman', { once: 1, len: 132, pose: f => { const cast = f > 4 && f < 46, melt = f > 74 && f < 104; return { tx: 2, lx: 1.5, ly: melt ? 1 : .3, ...staff(cast ? 2 : 0, cast ? -4 + Math.round(wave(f, 6)) : 0, cast ? 3 : 0), gem: cast ? 1.8 : 1, glow: cast ? .6 : melt ? 1.8 : 1, ax: f > 46 && f < 58 ? 47 : f > 58 && f < 74 ? 46 : 43, ay: f > 46 && f < 58 ? 30 : f > 58 && f < 74 ? 26 : 39, eye: f > 58 && f < 74 ? 'happy' : f > 76 && f < 96 ? 'wide' : f > 114 ? 'happy' : 'open', mouth: cast ? 'flat' : f > 58 && f < 74 ? 'grin' : f > 76 && f < 110 ? 'o' : 'smile', br: f > 58 && f < 74 && f % 8 < 4 ? 1 : 0, blush: f > 114 ? 2 : 0 }; }, bg: (d, f) => ground(d, t => { const a = snap(ramp(f, 12, 26)), b = snap(ramp(f, 26, 40)), m = ease(ramp(f, 76, 106)), pool = m * (1 - ease(ramp(f, 114, 128))); if (pool > .1) { ell(t, 57, 47, 8 * pool, 1.6, ICE[1]); ell(t, 56, 47, 5 * pool, .8, ICE[2]); } const r1 = 6 * a * (1 - m), r2 = 4.4 * b * (1 - m), y1 = 47 - r1, y2 = 47 - 2 * r1 - r2 + 1; if (r1 > .8) part(t, l => { ell(l, 57, y1, r1, r1, SNOW); ell(l, 58.5, y1 + 1, r1 * .6, r1 * .6, '#dbe8f4'); }); if (r2 > .8) { part(t, l => ell(l, 57, y2, r2, r2, SNOW)); if (f > 46) { const y = Math.round(y2); if (r2 > 2) { put(t, 55, y - 1, INK); put(t, 58, y - 1, INK); } rect(t, 52, y + 1, 4, 1, L1); } if (f > 40) { const y = y2 - r2 - 70 * (1 - ramp(f, 41, 48) ** .8); part(t, l => { rect(l, 53, y - 1, 9, 1, HAT[2]); rect(l, 55, y - 4, 5, 3, HAT[2]); rect(l, 57, y - 6, 3, 2, HAT[1]); }); } } else if (m > .8) part(t, l => { const s = 7 * ease(ramp(f, 116, 128)); rect(l, 53, 46 + s, 9, 1, HAT[2]); rect(l, 55, 43 + s, 5, 3, HAT[2]); rect(l, 57, 41 + s, 3, 2, HAT[1]); }); }), fx: (d, f, P) => { if (f > 6 && f < 44) { const [x, y] = gemAt(P); for (let i = 0; i < 6; i++) { const k = ((f + i * 3) % 18) / 18; put(d, lerp(x, 57, k), lerp(y, 40, k) - 14 * arc(k), i % 2 ? WHITE : ICE[2]); } } if (f > 47 && f < 52) star(d, 57, 27, f < 50 ? 2 : 1); smoke(d, f, 57, 34, 2, 81, 90); } });

add('snowball', 'In winter', 'Throws a snowball at you', { once: 1, len: 76, pose: f => { const w = bump(f, 14, 22, 23, 26); return { ax: lerp(45, 50, w), ay: f < 14 ? 38 : f < 23 ? lerp(38, 24, w) : f < 30 ? 40 : f > 40 && f < 66 ? 36 : 39, tilt: w - (f > 22 && f < 30 ? 1 : 0), br: f > 22 && f < 27 ? 2 : f > 44 && f % 6 < 3 ? 1 : 0, eye: f > 10 && f < 23 ? 'half' : f > 32 ? 'happy' : 'open', mouth: f > 10 && f < 23 ? 'side' : f > 30 ? 'grin' : 'smile', gem: f < 14 ? 1.7 : 1, blush: f > 40 ? 2 : 0 }; }, fx: (d, f, P) => { if (f < 14) { const [x, y] = gemAt(P); for (let i = 0; i < 6; i++) { const k = ((f + i * 2.3) % 14) / 14; put(d, lerp(x, 47, k), lerp(y, 35, k) - 12 * arc(k), i % 2 ? WHITE : ICE[2]); } } const ball = (x, y, z) => part(d, t => { ell(t, x, y, z, z, SNOW); ell(t, x + z * .25, y + z * .25, z * .6, z * .6, '#dbe8f4'); }); if (f > 3 && f < 24) ball(P.ax + 1, P.ay - 3, Math.min(3.4, f / 3)); else if (f > 23 && f < 31) { const k = (f - 23) / 7; ball(lerp(50, 27, k), lerp(24, 12, k), 3.4 + 15 * k * k); } else if (f > 30 && f < 66) { const s = ease(ramp(f, 40, 66)), y = 12 + 24 * s; for (const [u, v, z] of [[0, 0, 15], [-14, -6, 6], [13, -9, 7], [-11, 10, 7], [15, 7, 5], [2, -16, 5], [-20, 4, 3], [22, -2, 3]]) { const q = z * (1 - s) * (f < 33 ? 1.1 : 1); if (q > .6) { ell(d, 27 + u, y + v, q, q, SNOW); ell(d, 27 + u + q * .3, y + v + q * .3, q * .5, q * .5, '#dbe8f4'); } } for (const [u, l] of [[-9, 14], [3, 20], [12, 11]]) if (s > .05 && s < .8) rect(d, 27 + u, y + 6, 2, Math.min(40 - y, l * s * 1.6), '#c9def0'); } } });
add('lights', 'In winter', 'Puts up fairy lights', { once: 1, len: 100, pose: f => { const on = f > 44 && f < 84; return { ...staff(-1, f < 40 ? -3 - (f % 10 < 5 ? 1 : 0) : 0), ax: f < 40 ? lerp(43, 50, ramp(f, 4, 30)) : on ? 46 : 43, ay: f < 40 ? lerp(38, 26, ramp(f, 4, 20)) : on ? 27 : 39, lx: f < 40 ? 1.4 : on ? (f % 20 < 10 ? -1 : 1) : 0, ly: f < 84 ? -1 : 0, eye: f > 40 && f < 48 ? 'wide' : f > 60 && f < 90 ? 'happy' : 'open', mouth: f > 40 && f < 50 ? 'o' : on ? 'grin' : 'smile', gem: f > 42 && f < 48 ? 2 : 1.3, glow: 1.2 }; }, fx: (d, f, P) => { const [gx, gy] = gemAt(P), n = Math.round(30 * (f < 84 ? ramp(f, 6, 40) : 1 - ramp(f, 86, 97))), at = i => { const k = i / 30; const top = 4 + 0 * i, hx = P.ax + 1, hy = P.ay - 1; return k < .3 ? [lerp(gx, 25, k / .3), lerp(gy, top, k / .3) + 5 * arc(k / .3)] : k < .75 ? [lerp(25, hx, (k - .3) / .45), lerp(top, hy, ((k - .3) / .45)) + 5 * arc((k - .3) / .45)] : [hx + 7 * ((k - .75) / .25) + 1, lerp(hy, 45, ((k - .75) / .25))]; }; for (let i = 1; i <= n; i++) line(d, [at(i - 1), at(i)], '#2c7040'); for (let i = 2; i <= n; i += 3) { const [x, y] = at(i), c = [CANDY, L2, '#6cc4ec', '#5fd07a', '#c39bff'][(i / 3 | 0) % 5], lit = f > 43 && ((i / 3 | 0) + (f >> 2)) % 3; rect(d, x, y + 1, 2, 3, lit ? c : mix(c, INK, .55)); if (lit) { put(d, x, y + 1, WHITE); if ((i / 3 | 0) % 2) { put(d, x - 2, y + 2, mix(c, INK, .3)); put(d, x + 3, y + 2, mix(c, INK, .3)); } } } } });
add('carols', 'In winter', 'Sings carols with the crew', { pose: f => ({ tilt: wave(f), hx: wave(f), dx: Math.round(wave(f)), mouth: f % 12 < 7 ? 'yawn' : 'dot', eye: 'happy', ax: 44, ay: 34 + 2 * wave(f, 2), br: f % 12 < 6 ? 1 : 0, ...staff(-1, f % 24 < 4 ? -2 : 0), glow: 1.4, gem: 1.5, blush: 2 }), bg: (d, f) => TEAM.forEach(([x, n], i) => kid(d, x, FLOOR, n, f + i, { mood: 'happy', hop: (f + i * 12) % 24 < 8 ? 3 * arc((f + i * 12) % 24 / 8) : 0 })), fx: (d, f) => { TEAM.forEach(([x], i) => { if ((f + i * 6) % 12 < 6) rect(d, x, FLOOR - 3, 1, 1, INK); }); for (let i = 0; i < 5; i++) { const k = (f + i * 9.6) % 48; if (k < 40) art(d, [-12, 0, 48, 58, 64][i] + wave(k, 3) * 2, 28 - k * 1.1, i % 2 ? ['.##', '.#.', '##.', '##.'] : ['####', '#..#', '#..#', '#.##'], { '#': [L2, '#8fe3d6', L1, '#c39bff', GEM[2]][i] }); } } });
add('slide', 'In winter', 'Slides over the ice', { speed: 3.5, pose: (f, o) => { const s = o.dir || 1, w = wave(f, 3), oops = f > 26 && f < 40; return { tx: s > 0 ? 3 : -2, lx: 1.4 * s, tilt: -s * .8 + w * (oops ? 1 : .4), tipx: -4 * s, tipy: wave(f, 4), ...staff((s < 0 ? -7 : -4) + (oops ? 2 * w : 0), -2, s < 0 ? -2 : 1), grip: .72, ax: 48, ay: oops ? 27 + 3 * wave(f, 8) : 32 + 2 * w, l1x: -2 * s, l2x: 3 * s, l1y: s > 0 ? -2 : 0, l2y: s < 0 ? -2 : 0, toe: 2 * s, eye: oops ? 'wide' : 'open', mouth: oops ? 'o' : 'grin' }; }, bg: (d, f, P, o) => { const s = o.dir || 1; rect(d, 26 - 24, 48, 48, 1, ICE[1]); rect(d, 26 - 18, 49, 38, 1, ICE[2]); for (let i = 0; i < 7; i++) { const k = (f * 2 + i * 6) % 26; put(d, 26 - s * (12 + k), 46 - arc(k / 26) * (3 + i % 3 * 2), i % 2 ? WHITE : ICE[2]); } } });

// switched off
add('stone', 'Switched off', 'Turns back to stone', { once: 1, hold: 1, pose: f => { const k = ease(ramp(f, 8, 34)); return { by: 2 * k, sit: k > .5 ? 1 : 0, glow: 1 - k, gem: 1 - .95 * k, cold: k, hy: 3 * k, tipy: 2 * k, ax: lerp(43, 38, k), ay: lerp(39, 43, k), eye: f > 24 ? 'shut' : f > 14 ? 'half' : 'open', mouth: f > 20 ? 'flat' : 'smile' }; }, fx: (d, f, P) => { if (f > 30) { const [x, y] = gemAt(P); smoke(d, f, x, y - 3, 1); } } });

/* He is a rock: slow to doze and to brood, quick when something lands or has to be done. */
/* ---- five more, and the things in them ---- */
const DUCK = ['..yyy...', '.yykyoo.', '.yyyy...', 'y.yyyyy.', 'yyyyyyyy', '.yyYYYy.'], DUCKY = { y: '#ffd23f', Y: '#dd9f1c', k: INK, o: '#ee7f27' };
/* lava over the floor, flat at the ends, so that it is a pool and not a cut-out */
const pool = (d, f, high) => {
  if (high < .5) return;
  for (let x = -24; x <= 74; x++) {
    const h = Math.round(high * Math.min(1, 1.25 * (1 - Math.abs((x - 25) / 50) ** 3)) + (high > 3 ? .8 * Math.sin(x / 5 + f / 6) : 0)); if (h < 1) continue;
    const top = 49 - h; rect(d, x, top, 1, h, L1); put(d, x, top, L2); if (h > 3) put(d, x, top + 1, (x + (f >> 3)) % 9 < 3 ? L2 : L1); if (h > 5) rect(d, x, 47, 1, 3, L0);
  }
  if (high > 5) for (let i = 0; i < 4; i++) { const k = (f + i * 11) % 44 / 10; if (k < 1) { const x = [-9, 50, 5, 61][i]; ell(d, x, 41 - k, 1 + 1.6 * k, 1 + 1.4 * k, L2); } else if (k < 1.5) for (const s of [-1, 1]) put(d, [-9, 50, 5, 61][i] + s * 3, 38, L2); }
};
const tide = f => 6.4 * ease(ramp(f, 6, 34)) * (1 - ease(ramp(f, 128, 148)));
add('lava', EGG, 'The floor is lava', { once: 1, len: 156, pose: f => {
  const hop = [12, 20, 28].reduce((n, a) => n + 9 * arc(ramp(f, a, a + 8)), 0), sit = f >= 52 && f < 132, inn = bump(f, 50, 56, 128, 134);
  return { dy: -hop, sit: sit ? 1 : 0, by: 0, br: f > 36 && f < 39 ? 2 : sit ? (wave(f) > .3 ? 1 : 0) : 0, l1y: hop > 1 ? -2 : 0, l2y: hop > 1 ? -2 : 0, ly: f > 8 && f < 50 ? 1 : 0, lx: sit && f > 84 && f < 122 ? lerp(-1.4, 1.4, ramp(f, 86, 118)) : 0, hy: hop / 5, ax: lerp(43, 45, inn), ay: f > 10 && f < 36 ? 22 : 39 + 2 * inn, tilt: sit ? 1 * inn : 0, heat: .35 * bump(f, 38, 60, 126, 150), glow: 1 + .8 * inn, eye: f > 9 && f < 37 ? 'wide' : f < 50 && f > 36 ? 'half' : f > 55 && f < 84 || f > 122 && f < 130 ? 'happy' : f > 134 ? 'happy' : 'open', mouth: f > 9 && f < 37 ? 'open' : f > 36 && f < 52 ? 'flat' : f > 52 ? 'grin' : 'smile', blush: sit ? 2 : 0 };
}, bg: (d, f) => {                                        // the duck keeps out of his face
  const high = tide(f);
  if (f > 68 && f < 134) { const x = lerp(-22, 66, ramp(f, 68, 130)), y = 45 - high + wave(f, 2) * .8, in_ = Math.min(1, (f - 68) / 6, (134 - f) / 6); grow(d, in_, x + 4, 47, d => part(d, t => art(t, x, y, DUCK, DUCKY))); }
}, fx: (d, f) => {
  pool(d, f, tide(f)); if (f > 54) for (const [x, o] of [[4, 0], [48, 13], [-8, 24], [57, 31]]) { const k = f + o - 54, q = k % 36; if (k > o && f - q < 122) for (let j = 0; j < 7; j++) put(d, x + 1.5 * Math.sin((q / 2 + j) / 1.7), 37 - q * .55 - j, q > 27 || j < 1 || j > 5 ? '#9b95a6' : '#ded9e4'); }
} });

/* a mossy block with a fuse where others have a sprout. It only wanted to be asked */
const green = (d, x, step, hot, glad) => {
  const c = hot ? ['#cfe6c6', '#e8f5e0', '#fbfff8'] : ['#4f7a35', '#76a848', '#a3cf68'], y = 24;
  part(d, t => { for (const i of [0, 1, 2]) rect(t, x - 8 + i * 6, 43 - (step >= 0 && i % 2 === step ? 2 : 0), 4, 5, c[0]); });
  line(d, [[x, y - 1], [x + 1, y - 4], [x + 3, y - 6]], WOOD[2]); if (hot) star(d, x + 4, y - 7, 1, L2); else if (glad) heart(d, x + 4, y - 7, '#ff6b8f'); else put(d, x + 3, y - 7, L1);
  part(d, t => { rect(t, x - 9, y, 18, 19, c[1]); rect(t, x - 9, y, 18, 4, c[2]); for (const u of [-9, -4, 1, 5]) rect(t, x + u, y + 4, 3, 2 + (u + 9) % 3, c[2]); rect(t, x + 6, y + 7, 3, 12, c[0]); rect(t, x - 9, y + 16, 18, 3, c[0]); });
  if (glad) { for (const u of [-6, 2]) { rect(d, x + u, y + 8, 3, 1, INK); put(d, x + u - 1, y + 9, INK); put(d, x + u + 3, y + 9, INK); } put(d, x - 2, y + 12, INK); rect(d, x - 1, y + 13, 3, 1, INK); put(d, x + 2, y + 12, INK); }
  else { for (const u of [-6, 2]) { rect(d, x + u, y + 7, 4, 4, WHITE); rect(d, x + u, y + 8, 2, 2, INK); rect(d, x + u - (u < 0 ? 0 : 1), y + 6, 5, 1, INK); } put(d, x - 2, y + 14, INK); rect(d, x - 1, y + 13, 3, 1, INK); put(d, x + 2, y + 14, INK); }
};
const flower = (d, x, y) => { rect(d, x, y, 1, 6, '#3f9b57'); put(d, x + 1, y + 3, '#3f9b57'); part(d, t => { for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, -2], [0, 2], [-2, 0], [2, 0]]) put(t, x + u, y - 2 + v, RED[2]); rect(t, x - 1, y - 3, 3, 3, RED[3]); put(t, x, y - 2, L2); }); };
const HISS = f => f > 58 && f < 80 && f % 6 < 3;
add('green', EGG, 'Behind you', { once: 1, len: 160, pose: f => {
  const look = bump(f, 62, 66, 136, 142), give = bump(f, 80, 86, 98, 104);
  return { tilt: f < 56 ? .7 * wave(f, 2) : 0, br: f < 56 && wave(f, 4) > .5 ? 1 : f > 117 && f < 122 ? 2 : 0, tx: 2.4 * look, lx: 1.5 * look, ax: lerp(43, 44, give), ay: lerp(39, 32, give), hy: f > 62 && f < 66 ? -4 * arc((f - 62) / 4) : f > 117 && f < 125 ? -7 * arc((f - 117) / 8) : 0, eye: f < 56 ? 'happy' : f > 61 && f < 78 || f > 116 && f < 130 ? 'wide' : f > 82 && f < 106 || f > 138 ? 'happy' : 'open', mouth: f < 56 ? 'o' : f > 61 && f < 78 ? 'wavy' : f > 116 && f < 130 ? 'o' : 'smile', blush: f > 86 && f < 116 ? 2 : 0, gem: 1 + .8 * bump(f, 116, 118, 122, 136) };
}, bg: (d, f) => { if (f > 6 && f < 117) { const x = lerp(27, 57, ease(ramp(f, 12, 54))); green(d, x + (f > 106 ? (f % 4 < 2 ? 1 : -1) : 0), f > 12 && f < 54 ? (f >> 2) % 2 : -1, HISS(f) || f > 108 && f % 4 < 2, f > 88); } },
fx: (d, f) => {
  if (f < 54) for (const o of [0, 18, 36]) { const k = f - o; if (k > 0 && k < 18) art(d, 3 - k / 3, 22 - k, o === 18 ? ['.##', '.#.', '##.'] : ['.#', '.#', '##'], { '#': L2 }); }
  if (f > 58 && f < 80) word(d, 63, 10 - (f - 58) / 6, '!', RED[2]);
  if (f >= 80 && f < 112) { const k = ease(ramp(f, 86, 92)), x = lerp(45, 51, k), y = lerp(26, 19, k); grow(d, Math.min(1, (f - 79) / 5), x, y + 6, d => flower(d, x, y)); }
  if (f > 90 && f < 116) for (const o of [0, 9]) { const k = f - 90 - o; if (k > 0 && k < 16) heart(d, 57 + 2 * Math.sin(k / 3) + o / 3, 14 - k, '#ff6b8f'); }
  if (f > 114) { const k = f - 115; if (k < 12) for (const [u, v, r] of [[0, 0, 7], [-8, 3, 5], [8, 2, 5], [-4, -7, 5], [5, -8, 4], [0, 9, 5]]) { const z = r * (k < 3 ? (k + 1) / 3 : 1 - (k - 3) / 9); if (z > .6) { ell(d, 57 + u * (1 + k * .06), 32 + v * (1 + k * .06), z, z, '#dfe8d6'); ell(d, 56 + u * (1 + k * .06), 31 + v * (1 + k * .06), z * .6, z * .6, WHITE); } } for (const [x, y, c] of [[56, 28, '#a3cf68'], [52, 20, RED[2]], [62, 22, '#8fd3ff'], [57, 24, L2]]) confetti(d, f, x, y, 117, c); }
  if (f > 116) { const k = ramp(f, 117, 126), x = 57, y = lerp(26, 44, k * k) - 5 * arc(ramp(f, 126, 132)); part(d, t => { rect(t, x - 3, y - 3, 6, 6, '#6fd6e4'); rect(t, x - 3, y - 3, 6, 1, WHITE); rect(t, x + 2, y - 2, 1, 5, '#3aa3b8'); }); if (f > 132 && f < 150) star(d, x + 3, y - 4, f % 12 < 6 ? 1 : 2, '#dff8ff'); }
} });

/* rock, paper, scissors: what the other one shows */
const SIGN = {
  scissors: (d, x, y) => { for (const s of [-1, 1]) { line(d, [[x - s * 5, y - 7], [x + s * 2, y + 1]], '#8b9bb0'); line(d, [[x - s * 5 + 1, y - 7], [x + s * 2 + 1, y + 1]], '#5f6d82'); ell(d, x + s * 3.4, y + 4, 2.6, 2.6, RED[2]); ell(d, x + s * 3.4, y + 4, 1, 1, PAPER); } },
  rock: (d, x, y) => part(d, t => { ell(t, x, y, 6, 5, ROCK[3]); ell(t, x + 1, y + 1.4, 4.6, 3.4, ROCK[2]); line(t, [[x - 3, y - 3], [x, y - 4]], ROCK[4]); }),
  paper: (d, x, y) => part(d, t => { rect(t, x - 5, y - 6, 10, 12, WHITE); for (const v of [-3, 0, 3]) rect(t, x - 3, y + v, 6, 1, '#b9c4d6'); }),
};
const BEAT = [[8, 'scissors'], [44, 'rock'], [80, 'paper']];
add('rps', EGG, 'Always the same', { once: 1, len: 172, pose: f => {
  const at = BEAT.findLast(([a]) => f >= a)?.[0] ?? -99, k = f - at, pump = k < 18 ? 9 * arc((k % 6) / 6) : 0, show = f > 8 && f < 104, under = f > 104 && f < 140, won = f > 27 && f < 42, tie = f > 63 && f < 78, lost = f > 98 && f < 106;
  return { ax: show ? 45 : 43, ay: show ? 35 - pump : 39, br: show && k < 18 && k % 6 > 4 ? 1 : won ? (f % 6 < 3 ? 1 : 0) : under && f % 14 < 5 ? 2 : 0, dy: won ? -3 * arc((f % 6) / 6) : 0, tx: show ? 1.4 : 0, lx: show ? 1.3 : 0, ly: show && k > 17 ? -1 : lost ? -1 : 0, dx: under && f > 112 ? wave(f, 3) : 0, eye: won ? 'happy' : tie ? 'half' : lost ? 'wide' : f > 146 && f < 162 ? 'cross' : f > 161 ? 'happy' : 'open', mouth: won ? 'grin' : tie ? 'flat' : lost ? 'o' : f > 140 && f < 162 ? 'side' : 'smile', glow: won ? 1.5 : 1 };
}, fx: (d, f) => {
  for (const [i, [a, what]] of BEAT.entries()) { const k = f - a, end = i === 2 ? 24 : 34; if (k < 0 || k > end) continue; const z = Math.min(1, (k + 1) / 5, (end - k + 1) / 4); bubble(d, 50, -14, 21, 19, (x, y, d2) => { if (k < 18) for (let n = 0; n <= Math.floor(k / 6); n++) rect(d2, 55 + n * 5, -5, 2, 2, INK); else SIGN[what](d2, 60.5, -4.5); }, z); }
  if (f > 27 && f < 42) for (const [x, y] of [[-2, 8], [48, 12], [3, -4]]) star(d, x, y, f % 10 < 5 ? 1 : 2);
  if (f > 101) {                                         // the sheet comes out of the bubble and lies down on him
    const k = ease(ramp(f, 102, 114)), off = ease(ramp(f, 140, 152)); if (off >= 1) return; const x = lerp(60, 26, k) + 26 * off, y = lerp(-5, 2, k) + 45 * off * off, w = lerp(5, 23, k) * (1 - .45 * off), sway = f > 114 && f < 140 ? wave(f, 3) * 1.5 : 0, low = lerp(y + 6, 46, k) - (off ? 0 : 0);
    if (off) { part(d, t => poly(t, [[x - w, 45 - 12 * (1 - off)], [x + w, 43 - 16 * (1 - off)], [x + w, 47], [x - w, 47]], WHITE)); line(d, [[x - w + 3, 45], [x + w - 4, 44]], '#b9c4d6'); return; }
    part(d, t => { poly(t, [[x - w * .74 + sway, y], [x + w * .74 + sway, y], [x + w, low], [x + w * .7, low - 2 * k], [x + w * .35, low], [x, low - 2 * k], [x - w * .35, low], [x - w * .7, low - 2 * k], [x - w, low]], WHITE); poly(t, [[x + w * .45 + sway, y], [x + w * .74 + sway, y], [x + w, low], [x + w * .7, low - 2 * k]], '#d5dcea'); for (const v of [.24, .42, .6, .78]) if (v < .4 || v > .7 || k < 1) line(t, [[x - w * (.35 + .3 * v), lerp(y, low, v)], [x + w * (.3 + .3 * v), lerp(y, low, v)]], '#b9c4d6'); });
    if (k >= 1) for (const u of [-7, 6]) { const s = f > 128 && f < 131; rect(d, x + u - 1, s ? 31 : 28, 4, s ? 1 : 6, INK); if (!s) put(d, x + u, 29, WHITE); }
  }
} });

/* four heads in a mountain, and a gap in the middle that is just his size */
const mount = (d, y) => {
  part(d, t => {
    poly(t, [[-23, 49 + y], [-22, 12 + y], [-17, 2 + y], [-8, -3 + y], [0, -1 + y], [6, 4 + y], [12, 23 + y], [40, 23 + y], [45, 4 + y], [52, -2 + y], [60, -3 + y], [68, 3 + y], [72, 13 + y], [73, 49 + y]], '#8d8794');
    poly(t, [[62, 49 + y], [64, 20 + y], [68, 3 + y], [72, 13 + y], [73, 49 + y]], '#6f6a78'); poly(t, [[12, 23 + y], [40, 23 + y], [44, 29 + y], [8, 29 + y]], '#b3adb8');
    for (const [a, b, c, e] of [[-19, 30, -12, 40], [-6, 31, 0, 44], [50, 30, 56, 42], [60, 28, 66, 38], [12, 30, 16, 42], [36, 30, 40, 41]]) line(t, [[a, b + y], [(a + c) / 2 + 2, (b + e) / 2 + y], [c, e + y]], '#6f6a78');
  });
  [[-15, 4, 0], [1, 7, 1], [51, 6, 2], [65, 5, 3]].forEach(([x, v, kind]) => {
    v += y; const c = ['#6f6a78', '#a9a3b0', '#c4becb'];
    rect(d, x - 5, v, 11, 15, c[1]); rect(d, x - 5, v, 2, 15, c[2]); rect(d, x - 3, v + 15, 7, 2, c[1]); rect(d, x + 5, v + 1, 1, 14, c[0]);
    rect(d, x - 3, v + 5, 3, 1, c[0]); rect(d, x + 2, v + 5, 3, 1, c[0]); rect(d, x - 2, v + 7, 1, 1, c[0]); rect(d, x + 3, v + 7, 1, 1, c[0]); rect(d, x, v + 6, 2, 4, c[2]); rect(d, x, v + 10, 2, 1, c[0]); rect(d, x - 2, v + 12, 5, 1, c[0]);
    if (kind === 0) { rect(d, x - 6, v - 1, 13, 4, c[2]); rect(d, x - 7, v + 2, 2, 7, c[2]); } if (kind === 1) { rect(d, x - 5, v - 2, 11, 5, c[0]); rect(d, x - 5, v - 2, 11, 1, c[1]); }
    if (kind === 2) { rect(d, x - 3, v + 10, 7, 2, c[0]); rect(d, x - 5, v - 1, 11, 3, c[0]); } if (kind === 3) { rect(d, x - 5, v + 11, 11, 6, c[0]); rect(d, x - 1, v + 12, 3, 1, c[1]); rect(d, x - 5, v - 2, 11, 4, c[0]); }
  });
};
add('mount', EGG, 'The fifth one', { once: 1, len: 164, pose: f => {
  const up = ease(ramp(f, 48, 60)) * (1 - ease(ramp(f, 134, 144))), hop = 12 * (arc(ramp(f, 48, 60)) + .7 * arc(ramp(f, 134, 144))), still = f > 68 && f < 128, st = bump(f, 64, 72, 126, 132), look = f > 24 && f < 46;
  return { dy: -24 * up - hop, air: f > 47 && f < 145 ? 1 : 0, br: f > 43 && f < 48 || f > 59 && f < 63 || f > 143 && f < 148 ? 3 : 0, by: f > 43 && f < 48 ? 1 : 0, cold: st, glow: 1 - .95 * st, gem: 1 - .7 * st, lx: look ? (f < 35 ? -1.5 : 1.5) : still && f > 104 && f < 118 ? 1.5 : 0, ly: look ? -1 : still && f > 104 && f < 118 ? -1 : 0, tx: look ? (f < 35 ? -1.4 : 1.4) : 0, eye: still ? (f > 104 && f < 118 ? 'open' : 'half') : f > 144 ? 'happy' : 'open', mouth: still ? 'flat' : look ? 'o' : f > 144 ? 'grin' : 'smile' };
}, bg: (d, f) => { const y = Math.round(54 * (1 - ease(ramp(f, 4, 26)) * (1 - ease(ramp(f, 144, 160))))); ground(d, t => mount(t, y), 49 + OY); if (f > 4 && f < 26 || f > 144 && f < 160) for (let i = 0; i < 9; i++) { const k = (f * 3 + i * 7) % 12; ell(d, -20 + i * 11.5, 47 - k / 4, 3 - k / 6, 2.4 - k / 7, '#8a8494'); } },
fx: (d, f) => {
  if (f > 60 && f < 66) dust(d, f - 60, 26, 23);
  if (f > 80 && f < 134) {                               // a bird takes him for one of them
    const a = ease(ramp(f, 80, 94)), b = ease(ramp(f, 122, 133)), x = lerp(-20, 28, a) + 40 * b, y = lerp(-22, -22, a) - 8 * arc(a) - 5 * b, sit = a >= 1 && !b, w = f % 4 < 2;
    part(d, t => { ell(t, x, y, 3, 2.2, '#8fd3ff'); ell(t, x + 2.6, y - 1.8, 1.8, 1.8, '#8fd3ff'); rect(t, x - 5, y - 1, 2, 1, '#4f9fd6'); if (!sit) line(t, [[x, y], [x - 2, y + (w ? -4 : 3)]], '#4f9fd6'); }); put(d, x + 3, y - 2, INK); rect(d, x + 5, y - 2, 1, 1, '#ffb02e');
    if (sit && f > 98 && f < 112) art(d, x + 7, y - 4 - (f - 98) / 4, ['.##', '.#.', '##.'], { '#': L2 });
  }
} });

/* a press comes down. It meets its match */
const press = (d, y, bend, f, broke) => {
  if (y > -23) part(d, t => { rect(t, 22, -29, 9, y + 26, '#8d97a8'); rect(t, 22, -29, 2, y + 26, '#c4ccd8'); });
  part(d, t => { for (let x = -4; x <= 56; x++) { const v = Math.round(y - bend * (1 - ((x - 26) / 30) ** 2)); rect(t, x, v - 5, 1, 6, (x + 60 >> 2) % 2 ? '#e8b33a' : '#2b2a33'); rect(t, x, v - 5, 1, 1, '#ffd871'); rect(t, x, v + 1, 1, 2, '#6b7484'); } });
  if (broke) line(d, [[18, y - bend - 5], [21, y - bend - 2], [19, y - bend], [23, y - bend + 2]], INK);
};
add('press', EGG, 'Under pressure', { once: 1, len: 164, pose: f => {
  const down = ease(ramp(f, 14, 40)) * (1 - ease(ramp(f, 92, 100))), sq = ease(ramp(f, 32, 46)) * (1 - ease(ramp(f, 84, 92))), strain = f > 44 && f < 90, push = bump(f, 58, 64, 96, 104), show = bump(f, 116, 122, 146, 154), q = strain ? (f % 4 < 2 ? .6 : -.6) : 0;
  return { ly: f > 10 && f < 34 ? -1 : 0, br: 5 * sq + q, by: 1.5 * sq, hy: 5 * sq, tilt: strain ? q : 0, heat: .55 * bump(f, 46, 80, 92, 124), glow: 1 + bump(f, 46, 80, 96, 130), ax: lerp(lerp(43, 42, push), 44, show), ay: lerp(lerp(39, 16, push), 29, show), eye: f > 13 && f < 32 ? 'open' : strain ? (f % 16 < 8 ? 'shut' : 'cross') : f > 90 && f < 108 ? 'wide' : f > 118 ? 'happy' : 'open', mouth: f > 22 && f < 34 ? 'flat' : strain ? 'wavy' : f > 90 && f < 108 ? 'o' : f > 118 ? 'grin' : 'smile', shown: down };
}, bg: (d, f) => { const k = ease(ramp(f, 2, 12)) * (1 - ease(ramp(f, 150, 162))), y = Math.round(80 * (1 - k)); ground(d, t => { for (const x of [-9, 57]) part(t, l => { rect(l, x, -29 + y, 5, 78, '#565f70'); rect(l, x, -29 + y, 1, 78, '#8d97a8'); for (let v = -24; v < 46; v += 10) rect(l, x + 2, v + y, 1, 1, '#2b2a33'); }); part(t, l => { rect(l, -13, 44 + y, 13, 5, '#434b5a'); rect(l, 53, 44 + y, 13, 5, '#434b5a'); }); }, 49 + OY); },
fx: (d, f) => {
  const k = ease(ramp(f, 2, 12)) * (1 - ease(ramp(f, 150, 162))), strain = f > 44 && f < 90, up = ease(ramp(f, 90, 98)), y = lerp(-22, 2, ease(ramp(f, 14, 36))) + 6 * ease(ramp(f, 32, 46)) - 5 * ease(ramp(f, 72, 90)) - 26 * up + (strain ? (f % 4 < 2 ? .5 : -.5) : 0) - 40 * (1 - k), bend = 5 * ease(ramp(f, 62, 90)) * (f > 98 ? 1 : 1);
  press(d, y, bend, f, f > 76); if (f > 48 && f < 92) for (const s of [-1, 1]) { const g = (f + (s > 0 ? 6 : 0)) % 12; if (g < 8) line(d, [[26 + s * (20 + g), 12 - g / 2], [26 + s * (22 + g), 11 - g / 2]], '#8fd3ff'); }
  if (f > 88 && f < 104) for (let i = 0; i < 9; i++) { const a = i * TAU / 9, g = (f - 88) * 1.9; put(d, 26 + Math.cos(a) * (8 + g), 2 + Math.sin(a) * (4 + g * .6), i % 2 ? L2 : L1); } if (f > 96) { smoke(d, f, -6, -14, 2, 96, 146); smoke(d, f, 59, -14, 2, 96, 146); }
  if (f > 116 && f < 158) { const z = Math.min(1, (f - 116) / 6, (158 - f) / 6); grow(d, z, 47, 27, d => { part(d, t => { poly(t, [[42, 19], [45, 16], [50, 16], [53, 19], [47.5, 26]], '#8fe3f6'); poly(t, [[45, 16], [47, 19], [42, 19]], '#dff8ff'); poly(t, [[50, 19], [53, 19], [48, 26]], '#4fb4d2'); }); }); twinkle(d, f, [[54, 12, 0], [41, 14, 24]], '#dff8ff'); }
} });

Object.entries({ idle: 12, sway: 14, stars: 12, yawn: 15, charge: 18, load: 18, ponder: 13, deep: 12, work: 20, turbo: 24, juggle: 18, cold: 10, sleep: 9, campfire: 9, tale: 14, walk: 16, run: 20, carry: 20, roll: 20, crew: 18, call: 18, fall: 20, land: 20, drag: 18, shaken: 24, giggle: 20, dance: 18, fishing: 18, peek: 13, slam: 20, solo: 18, twirl: 20, pushups: 18, gauge: 20, slide: 20, snowball: 20, carols: 14, melt: 14, pass: 18, champ: 20, sword: 18, boulder: 22, scared: 18, flee: 20, ko: 20, slip: 20, 'fish-bite': 18, 'fish-show': 18, 'fish-robbed': 18, getup: 18, leap: 20, 'cheer-all': 18, hero: 18, broom: 18, saber: 20, snap: 18, uphill: 18, lava: 18, green: 18, rps: 18, mount: 18, press: 18 }).forEach(([k, v]) => { A[k].fps = v; });
const SOLO = { conduct: 'crew', tapcall: 'call', cheer: 'thanks' };   // the same, with a crew of its own to look after
for (const k in SOLO) Object.defineProperty(A, k, { value: { ...A[SOLO[k]], bg: null, fx: null } });
const fpsOf = id => A[id].fps || FPS;
/* ---- music: a beat is 8 frames, 120 a minute, so everybody keeps time with everybody. sway goes left and right once in four beats, for all of them ---- */
const kick = (f, n = 8) => (1 - ((f % n) + n) % n / n) ** 2, sway = f => Math.sin(TAU * f / 32), tapping = f => (f % 16 > 7 && f % 16 < 12 ? arc((f % 16 - 7) / 5) : 0);
/* Notes float up from behind what they come from, one every two beats, and each is gone before the round begins again. spots: [frame, x, y, which way, quavers joined, colour] */
const TONES = ['#ffd166', '#a9e0ff', '#ff9db0', '#c3a6ff'];
const tones = (d, f, spots) => { for (const [at, x, y, dir, two, c] of spots) { const k = f - at; if (k >= 0 && k < 31) art(d, Math.round(x + dir * k * .32 + 1.8 * Math.sin(k / 4.5)), Math.round(y - k * .7), two ? ['.####', '.#..#', '.#..#', '##.##', '##.##'] : ['.##', '.#.', '.#.', '##.', '##.'], { '#': TONES[c] + (k > 28 ? '55' : k > 25 ? 'aa' : '') }); } };
/* a gramophone, of course. In his hat it is a box with the horn folded flat on the lid; the horn swings up over its hinge (up 0 to 1) and opens like an umbrella (wide 0 to 1), away from his hat */
const gramophone = (d, x, y, f, up = 1, wide = 1) => { const k = f >= 0 ? kick(f, 16) : 0, z = k * 1.2 * wide;
  const horn = () => { const X = x + 6, Y = y - 9 + up, a = (-180 + 104 * up) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), at = (u, v) => [X + u * c - v * s, Y + u * s + v * c], half = 1 + (6 + z) * wide, r = 14;
    part(d, t => poly(t, [at(0, -.8), at(8, -1.4), at(r, -half), at(r, half), at(8, 1.4), at(0, .8)], '#ffc94d')); for (let i = 0; i <= 20; i++) { const [p, q] = at(r - 1 + .6 * Math.cos(i), -half + 1 + (half * 2 - 2) * i / 20); put(d, p, q, '#fff0b8'); } if (wide > .5) part(d, t => { for (let i = -20; i <= 20; i++) { const v = i / 20; line(t, [at(r - .4, v * (half - .6)), at(r + 1.6 * Math.sqrt(1 - v * v), v * (half - .6))], '#a8661a'); } }); };
  if (up >= .6) horn();
  part(d, t => rect(t, x - 7, y - 6, 15, 7, WOOD[1])); rect(d, x - 6, y - 5, 13, 1, WOOD[2]); rect(d, x - 5, y - 3, 11, 1, WOOD[0]); rect(d, x - 1, y - 3, 3, 2, '#ffc94d');
  part(d, t => rect(t, x - 7, y - 8, 11, 2, '#2b2836')); rect(d, x - (f >= 0 ? 6 - Math.floor(f / 4) % 8 : 4), y - 8, 2, 1, '#8f8bb8');
  if (up < .6) horn(); };
ITEMS.gramophone = (d, x, y) => gramophone(d, Math.round(x), Math.round(y), -1, 0, 0);
const HORN = [55, 47];
const standing = P => { const { age, left } = P._, k = Math.min(age, left); return [ease(ramp(k, 0, 6)), ease(ramp(k, 5, 11))]; };
add('tunes', 'Listening to music', 'Conducts his gramophone', { len: 64, keep: 1, item: 'gramophone', at: HORN, pose: f => { const s = sway(f), c = Math.sin(TAU * f / 16); return { sit: 1, by: 2, ax: 41 + 2.4 * s, ay: 37 - 4 * Math.abs(c), hx: Math.round(1.4 * s), hy: -Math.round(2.2 * kick(f, 16)), tilt: 1.4 * s, br: kick(f, 16) > .5 ? 1 : 0, eye: 'shut', mouth: f > 47 ? 'o' : 'smile', glow: .8 + 1.1 * kick(f, 16), gem: .8 + 1.2 * kick(f + 8, 16) }; }, bg: (d, f, P) => { const [u, w] = standing(P); if (w >= 1) tones(d, f, [[0, 62, 20, -.4, 0, 0], [16, 60, 21, .3, 1, 2], [32, 62, 20, -.6, 1, 1]]); gramophone(d, ...HORN, w < 1 ? -1 : f, u, w); } });
add('nod', 'Listening to music', 'Taps with his staff', { len: 64, pose: f => { const up = f % 16 > 8 ? arc((f % 16 - 8) / 8) : 0; return { ...staff(0, -Math.round(4 * up)), gem: .8 + 1.4 * kick(f, 16), glow: .9 + .4 * kick(f, 16), hx: Math.round(1.3 * sway(f)), tilt: 1.4 * sway(f), hy: f % 8 < 3 ? 1 : 0, br: f % 16 < 4 ? 1 : 0, eye: f > 40 ? 'happy' : 'shut' }; }, bg: (d, f) => tones(d, f, [[0, 19, 16, -1.3, 0, 0], [32, 34, 14, 1, 1, 1]]) });

/* ---- while you type ---- */
const YOURS = 'While you type', go = (f, a, b) => ease(ramp(f, a, b)), line2 = f => lerp(-1, 1, ramp(f % 48, 4, 40)) * (1 - go(f % 48, 42, 47)) - go(f % 48, 42, 47);
const lit = (d, x, y, k) => { for (let v = 0; v < 48 - y; v++) { const w = 1.5 + v * .42; for (let u = Math.ceil(-w); u <= w; u++) if (v > 3) put(d, x + u, y + v, '#ffc45a' + (Math.abs(u) > w - 1.5 ? '22' : Math.abs(u) > w * .55 ? '44' : '66')); } for (let u = -14; u <= 14; u++) { put(d, x + u, 48, '#ffe9b0' + (Math.abs(u) > 10 ? '66' : 'cc')); if (Math.abs(u) < 12) put(d, x + u, 49, '#ffe9b077'); } };
add('mind', YOURS, 'Holds a light for you', { len: 96, pose: (f, o = {}) => ({ ...(o.gaze ? { ...staff(0, 0), high: 1 } : staff(-2, 7, -10)), lx: -.3 + 1 * line2(f), ly: 1, tx: -2, hy: 0, tilt: -1, br: wave(f, 1) > .3 ? 1 : 0, gem: 1.5, glow: .7, mouth: f > 70 ? 'smile' : 'dot' }), bg: (d, f, P) => { if (P.high) return; const [x, y] = gemAt(P); lit(d, Math.round(x), Math.round(y) + 3, 1); } });
add('well', YOURS, 'Tips his hat', { len: 32, once: 1, pose: f => { const k = bump(f, 2, 9, 18, 27); return { ax: lerp(43, 44, k), ay: lerp(39, 23, k), hy: -5 * k, tilt: 1.6 * k, eye: k > .3 ? 'happy' : 'open', gem: 1 + k }; } });

/* a tablet with six runes; a rune he touches glows and cools down again. lit: how warm each one is */
const RUNES = [['#.#', '.#.', '#.#'], ['.#.', '###', '.#.'], ['#..', '##.', '#.#'], ['###', '..#', '###'], ['.#.', '#.#', '#.#'], ['##.', '.##', '##.']], TABLET = [50, 47];
const tablet = (d, x, y, lit = () => 0, up = 1) => { x = Math.round(x); y = Math.round(y); if (up < 1) { const w = Math.round(lerp(2, 8, up)); part(d, l => rect(l, x - w, y - 13, w * 2, 14, '#5d596b')); line(d, [[x - w + 1, y - 13], [x + w - 2, y - 13]], '#8f8a9c'); if (up > .4) for (let i = 0; i < 6; i++) rect(d, Math.round(x + (i % 3 - 1) * w * .6), y - 10 + (i > 2 ? 5 : 0), 1, 3, '#2c2933'); return; } part(d, l => poly(l, [[x - 8, y], [x + 8, y], [x + 8, y - 11], [x + 6, y - 14], [x - 5, y - 14], [x - 8, y - 12]], '#5d596b')); line(d, [[x - 6, y - 13], [x + 5, y - 13]], '#8f8a9c'); rect(d, x + 7, y - 10, 1, 10, '#45414f'); rect(d, x - 7, y - 1, 15, 1, '#45414f');
  RUNES.forEach((r, i) => { const k = lit(i), u = x - 6 + (i % 3) * 5, v = y - 11 + (i > 2 ? 5 : 0); if (k > .3) rect(d, u - 1, v - 1, 5, 5, mix('#5d596b', '#c2521f', k * .7)); art(d, u, v, r, { '#': mix('#2c2933', '#ffd27a', k) }); }); };
ITEMS.tablet = (d, x, y) => tablet(d, x, y, undefined, 0);
const RUNED = [[0, 0], [8, 4], [16, 2], [24, 3], [36, 1], [44, 5], [52, 0], [60, 4], [76, 3], [84, 2]], runeAt = i => [TABLET[0] - 5 + (i % 3) * 5, TABLET[1] - 8 + (i > 2 ? 5 : 0)];
const warmth = f => i => Math.max(0, ...RUNED.filter(r => r[1] === i).map(r => { const k = ((f - r[0] - 4) % 96 + 96) % 96; return k < 16 ? 1 - k / 16 : 0; }));
add('types', YOURS, 'Taps the runes', { len: 96, keep: 1, item: 'tablet', at: TABLET, pose: f => { let n = RUNED.length - 1; while (n && f < RUNED[n][0]) n--; const next = RUNED[(n + 1) % RUNED.length], a = runeAt(RUNED[n][1]), b = runeAt(next[1]), g = f - RUNED[n][0], t = go(g, 6, 9), len = ((next[0] - RUNED[n][0]) + 96) % 96, u = go(g, len - 4, len), down = bump(g, 1, 4, 5, 8); return { ax: lerp(a[0], b[0], u) - 3 + 2 * down, ay: lerp(a[1], b[1], u) - 2 + 2 * down, tx: 2, lx: 1.4, ly: .6, mouth: len > 9 && g > 6 ? 'smile' : 'side', gem: 1 + .8 * down, br: g < 5 ? 1 : 0 }; }, bg: (d, f, P) => tablet(d, ...TABLET, warmth(f), standing(P)[0]) });

const ANIMS = Object.keys(A), total = (id, cycles = 1, inHand) => (A[id].item ? PULL * (inHand ? 1 : 2) : 0) + A[id].len * cycles;

const JOIN = { call: ['crew', 'conduct'], crew: ['crew', 'thanks'], carry: ['give'], run: ['walk', 'carry'], walk: ['run'], take: ['eat', 'toss', 'unwrap'], fly: ['moonride'] };   // the second goes on with what is around the first
/* what is under the hat turns, and the hat tips after it. k: how much, x and y where (player/gaze.js) */
const GAZE = (P, { k, x, y }) => { P.tx = lerp(P.tx, 3 * x, k); P.lx = 1.8 * x * k; P.ly = 1.3 * y * k; P.tilt += (x < 0 ? 1.2 : 1.6) * x * k; P.hx += (x < 0 ? .3 : 1) * x * k; P.hy += (y < 0 ? 1.4 * y : -.6 * y) * k - .5 * Math.abs(x) * k; P.tipx += (y < 0 ? -1.6 * x : 1.2 * x) * k; };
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
  if (o.gaze) GAZE(P, o.gaze);
  const age = f - (a.item ? PULL : 0), left = total(id, n) - 1 - (a.item ? PULL : 0) - f; P._ = { id, g, f, phase, it, k: ease(k), age, left };
  if (a.curl && !o.steady && Math.min(age, left) < CURL) curl(P, Math.min(age, left) / CURL);
  return P;
}
/* tucked in, k 0 standing to 1 about to be a ball */
const CURL = 4, curl = (P, k) => { P.ball = null; P.sit = k > .4; P.by += 1 + 3 * k; P.br += 1 + 2 * k; P.hy = lerp(0, P.hy, k); P.eye = 'shut'; };
const fire = (id, f, o) => ramp(f, 8, 20) * (1 - ramp(f, total(id, o.cycles) - 10, total(id, o.cycles)));   // a fire is lit, and burns down
/* everything that much lower, cut off at the edge */
const peeping = (d, P) => { const l = layer(), k = Math.round(P.sunk) * W; for (let i = 0; i + k < (48 + OY) * W; i++) if (d[i]) l[i + k] = d[i]; return l; };
function render(P, o = {}) {
  ROOM = o.room;
  if (!o.outfit && o.santa) o = { ...o, outfit: 'santa' };
  const d = layer(), { id, g, f, phase, it, k } = P._, a = A[id]; ox = OX; oy = OY; const on = clothes(o), egg = P.hat || P.rod || P.moai; o = { ...o, outfit: on.head, neck: egg ? '' : on.neck }; P.staff = egg ? 'plain' : on.hand || on.head;
  const hero = id === 'hero' && on.full === 'clay'; o.full = hero || !egg ? on.full : null; if (hero) { P.hat = P.bare = undefined; P.rod = 'none'; P.hold = 0; P.big = true; } if (o.full === 'clay') P.clay = 1; else if (egg && on.full) o.outfit = 'plain';
  if (STUCK.includes(o.full) && phase === 'loop' && !a.under && !OPENS.includes(id)) Object.assign(P, { hy: Math.max(0, P.hy), hx: 0, tilt: 0, tipx: 0, tipy: 0 });
  if (!P.air && o.shadow !== false) { const w = 15 + P.dy * .5; for (let x = Math.round(26 - w); x <= 26 + w; x++) { put(d, x + P.dx, 48, '#0000004d'); if (Math.abs(x - 26) < w - 2) put(d, x + P.dx, 49, '#0000004d'); } }
  const size = a.item || o.steady || a.keep && !o.alone ? 1 : Math.min(1, (P._.left + 1) / 6, o.joined || a.held ? 1 : (P._.age + 1) / 6), props = fn => { if (size >= 1) return fn(d); const t = layer(); fn(t); pieces(d, t, size); };
  if (phase === 'loop' && a.bg) props(l => a.bg(l, g, P, o)); a.always?.(d, f, P, a.item ? k : fire(id, f, o));
  const tuck = phase === 'loop' && a.held && !o.joined && o.outfit !== 'hood' && g < 5;     // still under his hat
  const thing = () => { if (tuck) return a.fx(d, g, P, o, f); ITEMS[phase === 'out' && a.back || a.item](d, it.x, it.y, f); };
  figure(d, P, { ...o, sit: P.sit, hold: P.hold, eye: P.eye, mouth: P.mouth, blush: P.blush, ball: P.ball, melt: P.melt, under: phase === 'loop' && a.under ? l => { const x = ox, y = oy; a.under(l, g, P); ox = x; oy = y; } : null, front: P.front, f, behindHat: tuck || it?.under && it.k > .28 ? () => { const x = ox, y = oy; ox = OX; oy = OY; thing(); ox = x; oy = y; } : null });
  // a hood is open at the front, so things come out in front of it
  if (it && (!it.under || o.outfit === 'hood' && it.k > .42)) thing(); if (phase === 'loop' && a.fx && !tuck) props(l => a.fx(l, g, P, o, f));
  if (a.fist && !it?.under) { const c = ROCK.map((c, i) => mix(mix(c, HOT[i], P.heat), CLAY[i], P.clay)); knuckles(d, P.ax, P.ay, c, c[0]); }
  const all = phase === 'loop' && a.post ? a.post(d, g, P) : d, e = P.sunk > .4 ? peeping(all, P) : all; return o.dark ? e.map(c => c && (c.length > 7 ? null : '#1b1420')) : e;
}
/* only what is around him, in two layers: behind and in front */
const around = (P, o) => { const { id, g, f, phase, it, k } = P._, a = A[id], under = layer(), over = layer(); ox = OX; oy = OY; if (phase === 'loop') a.bg?.(under, g, P, o); a.always?.(under, f, P, a.item ? k : fire(id, f, o)); if (it) ITEMS[phase === 'out' && a.back || a.item](over, it.x, it.y, f); if (phase === 'loop') a.fx?.(over, g, P, o, f); return [under, over]; };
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
    this.end?.(false); this.from = this.pose; const p = this.pose?._, was = A[this.id], joined = JOIN[this.id]?.includes(id);
    if (p && p.left > 5 && id !== this.id && !joined) this.rest = { l: around(this.pose, { ...this.opts, ...this.o }), n: 5 };   // what was around him shrinks away
    const next = poseAt(id, 0, { ...this.opts, ...o }), worn = q => [q.hat, q.rod, q.moai, q.beard].join(); if (this.pose && worn(this.pose) !== worn(next)) this.smoke = 0; this.blend = this.pose ? 5 : 0; this.uncurl = was.curl && !A[id].curl; this.id = id; this.o = { cycles: 1, joined, ...o }; this.forever = o.cycles === 0; if (this.forever) this.o.cycles = 1e6; this.t0 = performance.now(); this.last = -1;
    return new Promise(r => { this.end = ok => { this.end = null; r(ok); }; });
  }
  look(x, y) { this.lx = x; this.ly = y; }
  step(now) {
    let f = Math.floor((now - this.t0) / 1000 * fpsOf(this.id) * (this.opts.speed || 1)); if (f === this.last || f < 0) return; const n = f - this.last; this.last = f;
    const a = A[this.id], len = total(this.id, this.o.cycles, this.o.inHand);
    if (!this.forever && f >= len) { if (a.hold) f = len - 1; else { const end = this.end; if (end) { end(true); if (this.end || this.last === -1) return; } f = a.once ? len - 1 : f % len; } if (a.hold) this.end?.(true); }
    const o = { ...this.opts, ...this.o }; if (this.lx !== undefined) { o.lx = this.lx; o.ly = this.ly; }
    const P = poseAt(this.id, this.still ? (a.item ? PULL + 20 : a.once ? Math.min(20, a.len - 1) : 20) : f, o);
    if (this.blend > 0 && this.from && !this.still) { const t = 1 - this.blend / 6; for (const k in REST) P[k] = lerp(this.from[k], P[k], ease(t)); if (this.uncurl && this.blend > 1) curl(P, (this.blend - 1) / 4); this.blend -= 1; }
    this.pose = P; const d = render(P, o);
    if (this.rest && !this.still) { const { l, n } = this.rest; pieces(d, l[0], n / 6, true); pieces(d, l[1], n / 6); if (--this.rest.n < 1) this.rest = null; }
    if (this.smoke >= 0 && !this.still) { puff(d, this.smoke, 0, 18, 1.2); if (++this.smoke > 9) this.smoke = -1; }                                 // a costume comes off in a puff
    paint(this.canvas, d); this.onframe?.(n, f);
  }
  destroy() { cancelAnimationFrame(this.raf); }
}
if (typeof module !== 'undefined') module.exports = { OUTFITS, CREW, kid, fpsOf, A, ANIMS, ITEMS, FINDS, W, H, OX, OY, FPS, total, draw, layer };
