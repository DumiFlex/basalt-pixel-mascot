/* Rollo's secrets that need more than one animation. Each gets the stage described in player/scene.js.
   u is one drawn pixel, z one drawn pixel of the little ones, who are half his size. */
const TINTS = ['#22d3ee', '#fbbf24', '#f472b6', '#a78bfa', '#fb7a5b'], rnd = n => Math.random() * n, FROM = Math.PI * 2, smooth = t => t * t * (3 - 2 * t), arch = t => 4 * t * (1 - t);
const DOWN = 23;                                                                     // from the middle of a picture down to his feet
const away = async (s, show) => { const p = s.pet, on = s.ground, x = p.x; await s.duck(); await s.wait(400); await show(on); await s.wait(400); if (p.gone) { s.land(on, x); p.sink = 1; await s.rise(); } };
const loopFor = (s, id, n) => s.play(id, { cycles: n });
const littles = (s, list) => list.map(o => s.little(o));

const SCENES = {
  /* swings in, lets go and lands like a hero */
  spider: s => away(s, async on => {
    const p = s.pet, u = s.u, dir = rnd(1) < .5 ? -1 : 1, L = Math.min(s.w * .42, 330, s.h * .6), ax = p.x - dir * 40, ay = Math.max(-60, on.y - L - 90 * u), lx = s.inside(ax + dir * L, 60); let end = [ax, ay], tip = [ax, ay];
    s.line('#f3f6ff', u, () => (tip ? [ax, ay, ...tip] : null));
    await s.actor('egg-spider', 1900, t => { const a = -1.5 + 2.45 * (.5 - .5 * Math.cos(Math.PI * Math.min(1, t * 1.02))), x = ax + dir * L * 1.2 * Math.sin(a), y = ay + L * Math.cos(a), q = Math.atan2(x - ax, y - ay); tip = [x, y]; end = [x + 26 * u * Math.sin(q), y + 26 * u * Math.cos(q)]; return { x: end[0], y: end[1], turn: -q, flip: dir < 0 }; }); tip = null;
    await s.actor('egg-spin', 560, t => ({ x: lerp(end[0], lx, t), y: lerp(end[1], on.y - DOWN * u, t) - 45 * arch(t), flip: dir > 0 })); s.show(); s.land(on, lx); p.dir = dir; await s.play('egg-land');
  }).then(() => s.everybody('heroes')),
  /* off by rocket, back by parachute */
  rocket: s => away(s, async on => {
    const p = s.pet, u = s.u; let n = 0;
    await s.actor('egg-rocket', 1700, t => { const x = s.w + 90 - (s.w + 220) * t, y = s.h * .6 - s.h * .38 * t * t + 8 * Math.sin(t * 18); if (t * 34 > n) { n++; s.bit(x + 26 * u, y + 17 * u, { color: n % 3 ? '#6d679c' : '#ffb14a', size: n % 2 ? 8 : 6, to: [[0, -14, 0]], ms: 900 }); } return { x, y }; }); await s.wait(600);
    const x = s.inside(on.x0 + rnd(on.x1 - on.x0), 60), fall = Math.max(300, on.y + 20); s.show(x, -10); p.dir = -1; s.set('egg-chute'); await s.carry(fall / (2.6 * u * 12) * 1000, t => { p.y = -10 + (on.y + 10) * t; p.x = x + 16 * Math.sin(t * fall / 60) * Math.min(1, (1 - t) * 6); });
    const cx = p.x, cy = p.y - DOWN * u; s.land(on, cx); s.actor('egg-canopy', 2600, t => ({ x: cx + 90 * t * t + 10 * Math.sin(t * 12), y: cy - (cy + 90) * t * t })); await s.play('stuck-dizzy', { rate: 1.4 });
  }),
  /* two visitors borrow him for a moment */
  ufo: async s => {
    const p = s.pet, u = s.u, on = s.ground, x = p.x, y = Math.max(60, on.y - 95 * u), hover = t => ({ x: x + 4 * Math.sin(t * 11), y: y + 4 * Math.sin(t * 8) }); s.set('look');
    await s.actor('egg-saucer', 1300, t => { const e = 1 - (1 - t) ** 3; return { x: lerp(-90, x, e), y: lerp(40, y, e) }; });
    const high = on.y - y - 20 * u, beam = s.box(x - 26 * u, y + 20 * u, 52 * u, high, `clip-path:polygon(34% 0,66% 0,100% 100%,0 100%);background:repeating-linear-gradient(#d8ff8a66 0 ${4 * u}px,#d8ff8a30 ${4 * u}px ${8 * u}px)`), stay = s.actor('egg-saucer', 2100, hover);
    await s.wait(350); s.show(x, on.y); s.set('drag-paddle'); await s.carry(1300, t => { p.y = lerp(on.y, y + 34 * u, smooth(t)); }); s.hide(); beam.away(150); await stay;
    await s.actor('egg-ufo', 1900, t => ({ x: x + (s.w - x + 120) * t * t, y: y - 70 * t * t + 5 * Math.sin(t * 16) })); await s.wait(900); await s.actor('egg-ufo', 1500, t => { const e = 1 - (1 - t) ** 3; return { x: lerp(s.w + 90, x, e), y: lerp(30, y, e) }; });
    s.show(x, y + 36 * u); s.actor('egg-saucer', 1500, t => ({ x: x - (x + 120) * t * t, y: y - 60 * t * t })); await s._(p.fall()); await s.play('stuck-dizzy');
  },
  /* five little ones on an outing; the last one is always late */
  little: async s => {
    const { x0, x1 } = s.ground, a = x0 + 30, b = x1 - 30; s.set('idle-calm');
    await s.all(TINTS.map(async (c, i) => { await s.wait(i * 700 + (i === 4 ? 800 : 0)); const l = s.little({ look: i, x: a }); await l.rise(); if (i === 4) await l.play('wake-jump'); await l.walk(lerp(a, b, .62 - i * .09)); if (i === 1) await l.play('look'); if (i === 2) await l.jump(l.x + 30, 0, 34); if (i === 3) { await l.hop(20); await l.hop(20); } await l.walk(b); await l.leave(); }));
  },
  /* the little ones build a tower on his back, until it falls over */
  tower: async s => {
    const p = s.pet, u = s.u, z = u / 2; await s.walk(s.inside(p.x, 110)); s.set('idle-calm'); const x = p.x - p.dir * 6 * u, crew = [];
    for (let i = 0; i < 4; i++) { const l = s.little({ look: i, x: s.inside(x + (i % 2 ? 90 : -90)) }); crew.push(l); await s._(l.rise()); await s._(l.jump(x, 19 * u + i * 20 * z, 46)); l.dir = i % 2 ? 1 : -1; if (i === 1) s.set('look'); await s.wait(120); }
    await s.wait(500); await s.carry(1500, t => crew.forEach((l, i) => { l.x = x + Math.sin(t * 17) * i * 4 * t; }));
    crew.forEach((l, i) => l.jump(s.inside(x + (i % 2 ? 1 : -1) * (44 + i * 26)), 0, 18 + i * 10).then(() => l.play('tickle-giggle'))); await s.play('stuck-shrug'); await s.play('tap-hearts');
  },
  /* a very small ghost creeps up behind him. It is only one of the little ones under a sheet */
  ghost: async s => {
    const p = s.pet, z = s.u / 2, on = s.ground, k = s.side(130), x = s.inside(p.x + k * 92), y = on.y - DOWN * z, from = x + k * 170; p.dir = -k; s.set('idle-calm', { lx: -1, ly: 0 });
    const creep = t => { const q = t * 3, i = Math.min(2, Math.floor(q)); return (i + smooth(Math.min(1, (q - i) * 1.6))) / 3; }; await s.actor('egg-ghost', 3000, t => ({ x: lerp(from, x, creep(t)), y: y - 3 * Math.abs(Math.sin(t * 14)), fade: Math.min(.9, t * 4), flip: k < 0 }), {}, .5);
    s.bit(x + k * 10, y - 96, { text: 'BOO!', color: '#fff', size: 34, to: [[0, -4, 1], [0, -6, 1], [0, -22, 0]], ms: 1500 }); s.actor('egg-ghost', 1250, t => { const g = t < .12 ? t / .12 : t < .75 ? 1 : 1 - (t - .75) / .25; return { x, y: y - DOWN * z * g, size: 1 + g, flip: k < 0 }; }, {}, .5);
    const roof = p.pack.hang && s.over(); if (roof && roof.y < on.y - 60 * s.u) { await s.jump(roof, p.x, { anim: 'fright' }); s.set('hang-shiver'); await s.wait(900); } else await s.play('fright');
    const l = s.little({ look: rnd(5) | 0, x, sink: 0, surface: on.key }); l.dir = -k; s.actor('egg-ghost', 900, t => ({ x: x + 40 * k * t, y: y - 70 * t, turn: t * .6, fade: 1 - t }), {}, .5); l.play('tickle-giggle', 2); await s.wait(900); if (p.roof) await s.jump(on, x - k * 70); p.dir = k; await s.play('tap-nuzzle');
  },
  /* his tongue goes for the pointer. It was not a fly */
  lick: async s => {
    const p = s.pet, u = s.u, near = s.world.look && performance.now() - s.world.touched < 9000, still = { x: p.x + s.side(200) * 200, y: p.y - 120 }, aim = () => { const q = near ? s.world.look : still, d = Math.hypot(q.x - p.x, q.y - p.y), m = Math.min(1, 420 / d); return { x: p.x + (q.x - p.x) * m, y: p.y + (q.y - p.y) * m }; };
    p.dir = aim().x < p.x ? -1 : 1; s.set('idle-calm'); await s.wait(420); s.set('egg-lick'); await s.wait(260); let k = 0; const mouth = () => [p.x + p.dir * 16 * u, p.y - 12 * u], tip = () => { const [a, b] = mouth(), q = aim(); return [lerp(a, q.x, k), lerp(b, q.y, k)]; };
    s.line('#ff6b8f', 2 * u, () => (k < 0 ? null : [...mouth(), ...tip()])); const end = s.box(0, 0, 6 * u, 6 * u, `background:#ff6b8f;border-radius:${2 * u}px;box-shadow:inset ${u}px ${u}px 0 #ffc2d2`), put = () => { const [a, b] = tip(); end.at(a - 3 * u, b - 3 * u); };
    await s.carry(130, t => { k = t; put(); }); const q = aim(); for (let i = 0; i < 6; i++) s.bit(q.x, q.y, { color: '#9fdcf0', size: 5, to: [[rnd(60) - 30, 20 + rnd(40), 0]], ms: 600 }); await s.carry(770, put); await s.carry(250, t => { k = 1 - t; put(); }); k = -1; end.away(0); await s.play('egg-ew');
  },
  /* a strange egg rolls up to him, and someone is inside */
  egg: async s => {
    const p = s.pet, u = s.u, on = s.ground, k = s.side(110), x = s.inside(p.x + k * 78), y = on.y - 20 * u, look = rnd(5) | 0, o = { tone: TINTS[look] }, from = k < 0 ? on.x0 + 12 : on.x1 - 12; p.dir = k; s.set('look');
    await s.actor('egg-egg', 1500, t => { const e = 1 - (1 - t) ** 2; return { x: lerp(from, x, e), y: y - 60 * Math.max(0, 1 - t * 4) ** 2, turn: -(1 - e) * (x - from) / (9 * u), size: Math.min(1, .3 + t * 5) }; }, o);
    const sit = s.actor('egg-egg', 3600, t => ({ x, y, turn: t > .12 && (t * 6) % 1 < .4 ? .16 * Math.sin(t * 90) : 0, o: { crack: t < .3 ? 0 : t < .55 ? 1 : t < .8 ? 2 : 3 } }), o); s.play('egg-nose'); await sit; s.burst(x, on.y - 10 * u, ['#fff6e2', '#fff6e2', TINTS[look]], 14, 70, 7);
    const l = s.little({ look, x, sink: 0 }); l.dir = -k; l.play('wake-jump'); await s.play('fright'); await s._(l.play('tap-hearts')); await s.play('tap-nuzzle');
  },
  /* a ball of yarn gets loose; one of the little ones is on top of it */
  yarn: async s => {
    const p = s.pet, u = s.u, z = u / 2, on = s.ground, y = on.y - DOWN * u; await s.walk(s.inside(on.x1 - 230, 60)); p.dir = 1; s.set('look'); await s.wait(600); const a = on.x1 + 24 * u, b = on.x0 - 36 * u, T = (a - b) / (1.75 * u * 12 * 2.3) * 1000, cut = [on.x0, on.x1]; let mid = a; const at = t => ({ x: mid = lerp(a, b, t), y: y - (t < .16 ? 40 * arch(t / .16) : 0), cut });
    const ball = s.actor('egg-yarn', T, t => ({ ...at(t), turn: (b - a) * t / (23 * u), cut: undefined, fade: Math.min(1, t * 14, (1 - t) * 14) })), kid = s.actor('walk', T, t => { const q = at(t); return { x: q.x, y: q.y - 23 * u - DOWN * z - 3 * Math.abs(Math.sin(t * 40)), fade: Math.min(1, t * 14, (1 - t) * 14) }; }, { tint: TINTS[rnd(5) | 0] }, .5);
    s.danger(() => mid, 20 * u); await s.wait(300); s.play('wake-jump', { rate: 2 }); await s.wait(400); await s.walk(on.x0, 'flee'); await s.duck(); await s.all([ball, kid]); await s.wait(500); s.set('peek'); await s.rise(); await s.play('look');
  },
  /* the little ones throw snowballs */
  snowballs: async s => {
    const p = s.pet, u = s.u, z = u / 2, on = s.ground; await s.walk((on.x0 + on.x1) / 2); s.set('look'); const far = Math.min(190, (on.x1 - on.x0) / 2 - 30), up = [], crew = [-1, 1].map(k => { const l = s.little({ look: k > 0 ? 2 : 0, x: p.x + k * far }); up.push(l.rise().then(() => { l.dir = -k; })); return l; }); await s.all(up); await s.wait(300);
    for (let i = 0; i < 6; i++) { const l = crew[i % 2], x = l.x, y = on.y - 16 * z, tx = p.x + rnd(30) - 15, ty = on.y - (14 + rnd(16)) * u; l.hop(12); s.bit(x, y, { color: '#f3f6ff', size: 12, ms: 520, to: Array.from({ length: 8 }, (_, k) => { const t = (k + 1) / 8; return [(tx - x) * t, (ty - y) * t - 80 * arch(t)]; }) }); await s.wait(480); s.burst(tx, ty, ['#fff'], 7, 34, 5); p.dir = i % 2 ? 1 : -1; if (i < 5) s.play('egg-hit'); }
    crew.forEach(l => l.play('tickle-giggle')); await s.play('egg-snowed');
  },
  /* a fin goes round him. Look closer */
  shark: async s => {
    const p = s.pet, on = s.ground, l = s.little({ look: 0, x: on.x0 + 40 }), slide = async (x, ms) => { const a = l.x; l.dir = x > a ? 1 : -1; await s._(l.over(ms, t => { l.x = lerp(a, x, .5 - .5 * Math.cos(Math.PI * t)); l.sink = .42 + .03 * Math.sin(t * 20); p.dir = l.x < p.x ? -1 : 1; })); };
    await s.walk((on.x0 + on.x1) / 2); s.set('idle-calm'); l.set('egg-fin'); await s._(l.over(320, t => { l.sink = lerp(1, .42, t); })); await slide(on.x1 - 40, 2100); s.set('egg-worry'); await slide(on.x0 + 50, 1900); await slide(p.x - 60, 1100); await s.play('fright'); s.set('egg-worry'); await s._(l.over(450, t => { l.sink = .42 * (1 - t); })); await s.wait(900); l.play('tickle-giggle'); await s.play('stuck-shrug');
  },
  /* he pulls more and more of them out of a hat */
  magic: async s => {
    const p = s.pet, u = s.u; await s.walk(s.inside(p.x, 150)); p.dir = -1; const act = s.play('egg-magic', { cycles: 2 }); await s.wait(2400); const x = p.x - 24.5 * u, room = x - s.ground.x0;
    for (let i = 0; i < 4; i++) { const l = s.little({ look: i, x }); l.lift = 9 * u; await s._(l.rise()); await s._(l.jump(s.inside(x - 34 - i * Math.min(40, room / 5)), 0, 26)); l.dir = 1; l.play('done-cheer', 2); await s.wait(250); } await act; await s.play('stuck-shrug');
  },
  /* lights out, mirror ball down */
  disco: async s => {
    const p = s.pet, u = s.u, on = s.ground; await s.walk((on.x0 + on.x1) / 2); s.shade(.42); const x = p.x, y = Math.max(0, on.y - 105 * u), T = 9000, ball = s.actor('egg-disco', T, t => ({ x, y: y - 50 * u + 60 * u * Math.min(1, t * 9, (1 - t) * 9), fade: Math.min(1, t * 20, (1 - t) * 20) }));
    s.every(90, () => { const a = rnd(FROM); s.bit(x, y + 12 * u, { color: one(KINDS), size: 7, to: [[Math.cos(a) * 420, Math.sin(a) * 420, .1]], ms: 2200 }); }); [-120, -76, 76, 120].forEach((d, i) => { const l = s.little({ look: i, x: p.x + d }); if (l.x < on.x0 + 16 || l.x > on.x1 - 16) { l.remove(); return; } l.dir = -Math.sign(d); l.rise().then(() => l.set('groove')); });
    await loopFor(s, 'groove', 2); await s.play('done-flip'); await ball;
  },
  /* two of them take a paper plane */
  plane: async s => {
    s.set(s.pet.roof ? 'hang' : 'look'); const z = s.u / 2, T = 4200, at = t => ({ x: s.w + 110 - (s.w + 260) * t, y: s.h * .34 + Math.sin(t * 8.5) * 70 }), ride = (i, dx) => s.actor('jump', T, t => { const q = at(t); return { x: q.x + dx * z, y: q.y - 6 * s.u }; }, { tint: TINTS[i] }, .5); await s.all([ride(0, 2), ride(2, 34), s.actor('egg-plane', T, at)]);
  },
  /* a soap bubble carries him up, and pops */
  bubble: async s => {
    const p = s.pet, u = s.u, roof = s.over(), x = p.x, y0 = p.y, top = roof.y + 50 * u; await s.play('gum'); s.show(x, y0); s.set('egg-bubble'); await s.carry(Math.max(900, (y0 - top) / (2 * u * 12) * 1000), t => { p.y = lerp(y0, top, t); p.x = x + 18 * Math.sin(t * 9) * Math.min(1, t * 4); });
    const cx = p.x, cy = p.y - 24 * u; for (let i = 0; i < 22; i++) { const a = FROM * i / 22; s.bit(cx + Math.cos(a) * 25 * u, cy + Math.sin(a) * 23 * u, { color: ['#8fe3ff', '#f7a8d8', '#fff'][i % 3], size: 5, to: [[Math.cos(a) * 46, Math.sin(a) * 46 + 30, 0]], ms: 520 }); } s.land(roof, cx); await s.play('hang-front');
  },
  /* the little ones pull the sleigh */
  sleigh: s => away(s, async on => {
    const u = s.u, z = u / 2, gap = 62 * z, T = 5200, y0 = Math.max(110, on.y * .3), line = (t, i) => { const x = s.w + 60 - (s.w + 420) * t + i * gap; return { x, y: y0 + 22 * Math.sin(x / 90) }; }, at = t => { const p = line(t, 3.55); return { x: p.x, y: p.y - 6 }; }; let n = 0, now_ = 0;
    s.line('#c98a3a', u, () => { const p = at(now_), q = line(now_, 0); return now_ > .99 ? null : [q.x, q.y + 4 * z, p.x - 22 * u, p.y + 12 * u]; });
    await s.all([...[1, 0, 2].map((c, i) => s.actor('egg-rein', T, t => line(t, i), { tint: TINTS[c], nose: i === 0 }, .5)), s.actor('egg-sleigh', T, t => { now_ = t; const p = at(t); if (t * 46 > n) { n++; s.bit(p.x + 26 * u + rnd(20), p.y + 18 * u + rnd(12), { color: n % 3 ? '#ffc94d' : '#fff', size: 4, to: [[rnd(30), 50 + rnd(60), 0]], ms: 1300 }); } return p; })]);
  }),
  /* he turns invisible, and only his eyes turn up somewhere else */
  eyes: s => away(s, async on => {
    s.shade(.3); for (let i = 0; i < 3; i++) { const x = s.inside(on.x0 + rnd(on.x1 - on.x0), 50), y = i < 2 ? Math.max(60, on.y - 60 - rnd(Math.min(260, on.y * .5))) : on.y - DOWN * s.u; await s.actor('egg-eyes', 2400, () => { const q = s.world.look; return { x, y, o: q ? { lx: clamp((q.x - x) / 120, -1.4, 1.4), ly: clamp((q.y - y) / 120, -1, 1) } : {} }; }); await s.wait(500); } s.shade(0);
  }),
  /* for a while he is worth more */
  gold: async s => { const p = s.pet, u = s.u; s.play('done-cheer'); await s.wait(500); s.burst(p.x, p.y - 20 * u, ['#ffc94d', '#fff3c4'], 24, 90); p.player.dress = { ...p.player.dress, suit: '', colour: 'gold' }; s.every(260, () => s.bit(p.x + (rnd(36) - 18) * u, p.y - rnd(30) * u, { color: '#fff3c4', size: 5, to: [[0, -16, 0]], ms: 600 })); await s.play('idle-front', { cycles: 2 }); p.colour = null; p.dressUp(); await s.play('look'); },
  dodge: async s => {
    const p = s.pet, u = s.u, on = s.ground; await s.walk(lerp(on.x0, on.x1, .6)); p.dir = -1; const n = p.pack.intro('egg-dodge'), t0 = performance.now(), frame = () => (performance.now() - t0) / 1000 * 12 - n;
    [[19, 4, 4.9], [44, 18, 4.9], [35.5, 30, 2.4, 34.5]].forEach(async ([row, at, v, end = 1e9]) => { await s.wait(Math.max(0, (n + at - 60 / v) / 12 * 1000)); s.actor('egg-bullet', (s.w / u / v + 60) / 12 * 1000, () => { const f = frame(); return { x: p.x + ((f - at) * v - 36) * u, y: on.y + (row - 49) * u, cut: [on.x0, on.x1], fade: f > end ? 0 : 1 }; }); }); await s.play('egg-dodge', { solo: 1 });
  },
  /* something enormous walks past. It is only a shadow, and you will not believe whose */
  giant: async s => {
    const p = s.pet, u = s.u, on = s.ground, k = 6, half = 34 * u * k; await s.walk((on.x0 + on.x1) / 2); p.dir = 1; s.every(1000, () => s.shake(5)); s.set('look'); await s.wait(1000); s.shade(.4); s.set('egg-freeze'); const T = 5000, g = s.actor('walk', T, t => ({ x: s.w + half - (s.w + half * 2) * t, y: on.y - DOWN * u * k, fade: Math.min(.8, t * 6, (1 - t) * 6) }), { tint: '#0d0a1c' }, k);
    await s.wait(T / 2); p.dir = -1; await g; s.shade(0); await s.wait(500); p.dir = 1; const l = s.little({ x: on.x1 - 40 }); await s._(l.rise()); await s._(l.walk(p.x + 66)); await s._(l.play('tap-hearts')); await s.play('tap-nuzzle');
  },
  /* down one pipe, up another, and not quite the same size */
  pipe: async s => {
    const p = s.pet, u = s.u, on = s.ground, full = R.draw('egg-pipe', 0, { shadow: false }), pic = crop(full), H_ = pic.h * u, up = async (q, x, from, to) => { await s.carry(420, t => q.at(x, on.y, H_ * (1 - lerp(from, to, t)))); }, k = s.side(130), x = s.inside(p.x + k * 96), a = s.prop(pic, x, on.y, 'pxm-front'); a.at(x, on.y, H_); p.dir = k; s.set('look'); await up(a, x, 0, 1); await s.wait(400);
    const top = on.y - H_, hop = async (x1, y0, y1) => { const x0 = p.x; s.show(x0, y0); s.set('jump'); await s.carry(480, t => { p.x = lerp(x0, x1, t); p.y = lerp(y0, y1, t) - 50 * arch(t); }); }; await hop(x, on.y, top); s.set('idle-front'); await s.wait(900); await s.carry(500, t => { p.sink = t; }); s.hide(); await up(a, x, 1, 0); a.away(0);
    let x2 = x; for (let i = 0; i < 9 && Math.abs(x2 - x) < 130; i++) x2 = s.inside(on.x0 + rnd(on.x1 - on.x0), 70); const b = s.prop(pic, x2, on.y, 'pxm-front'); await up(b, x2, 0, 1); s.show(x2, top); p.sink = 1; s.set('idle-front'); [0, 1, 2].forEach(i => setTimeout(() => s.open && s.actor('egg-coin', 620, t => ({ x: x2 + (i - 1) * 26 * t, y: top - 20 * u - 60 * arch(t), fade: t > .85 ? 0 : 1 })), i * 170)); await s.carry(500, t => { p.sink = 1 - t; }); await s.wait(400);
    await hop(s.inside(x2 + s.side(90) * 90), top, on.y); s.land(on, p.x); up(b, x2, 1, 0).then(() => b.away(0)); s.set('idle-front'); await s.sizes([.75, 1, .6, .8, .5], 130); await s.play('fright'); s.set('grow'); await s.sizes([.7, .5, .8, .6, 1], 300);
  },
  /* round, hungry and chased; until he finds the big dot */
  chomp: async s => {
    const p = s.pet, u = s.u, on = s.ground; await s.walk(on.x1 - 40); p.dir = -1; const a = p.x, b = on.x0 + 50, D = a - b, y = on.y - 17 * u, dots = [], T = Math.max(5200, D * 9), h = .52, pos = t => (t < h ? a - D * t / h : b + D * (t - h) / (1 - h)), hit = new Set(); s.set('ball'); await s.wait(560); s.hide();
    for (let x = a - 60; x > b + 20; x -= 34) dots.push([x, s.box(x - 3, y + 4 * u, 6, 6, 'background:#ffe1d0')]); dots.push([b + 6, s.box(b - 8, y + 4 * u - 5, 16, 16, 'background:#ffe1d0;border-radius:8px')]);
    await s.all([s.actor('egg-chomp', T, t => { const x = pos(t); if (t < h + .02) for (const q of dots) if (q[1] && q[0] > x - 6 * u) { q[1].away(0); q[1] = null; } return { x, y, flip: t > h }; }), ...[.12, .21, .3].map((k, i) => s.actor('egg-spook', T, t => { const me = t < h ? pos(t) + D * k : b + D * k + .5 * D * (t - h) / (1 - h); if (t > h && pos(t) >= me - 4 && !hit.has(i)) { hit.add(i); s.bit(me, y - 20, { text: String(200 * 2 ** i), color: '#8fe3ff', size: 16, to: [[0, -34, 0]], ms: 1100 }); } return { x: me, y: y + 3 * u - 2 * Math.abs(Math.sin(t * 50)), flip: t > h, fade: hit.has(i) ? 0 : 1, o: { scared: t > h }, cut: [on.x0, on.x1] }; }, { tone: ['#fb7a5b', '#f472b6', '#22d3ee'][i] }, .5))]);
    s.show(); s.land(on, a); p.dir = 1; await s.play('full');
  },
  /* the connection is gone, so he plays the game */
  runner: async s => { s.pet.dir = -1; s.set('look'); s.say('No internet', 1500); await s.wait(1500); for (let i = 0; i < 3; i++) await s.play('egg-runner', { score: i * 96 }); s.say('Game over. 00288', 3000); await s.play('egg-over'); },
  /* down on a wire, the cookie, up again. Never touch the floor */
  wire: s => { const u = s.u, on = s.ground, roof = s.over(), cookie = R.item('cookie'), x = s.inside(s.pet.x, 40 * u); const c = s.prop(cookie, x - 13 * u, on.y); return away(s, async () => {
    const low = on.y - 34 * u, top = roof.y - 26 * u; let y = top, go = true; s.line('#f3f6ff', u, () => (go ? [x + 5.5 * u, roof.y, x + 5.5 * u, y + 5 * u] : null));
    await s.actor('egg-wire', 5600, t => { y = t < .2 ? lerp(top, low, .55 * smooth(t / .2)) : t < .32 ? lerp(top, low, .55) : t < .45 ? lerp(top, low, .55 + .45 * smooth((t - .32) / .13)) : t < .8 ? low : lerp(low, top, smooth((t - .8) / .2)); if (t > .68) c.away(0); return { x, y, o: { lick: t < .62 ? 0 : t < .68 ? 18 * (t - .62) / .06 : t < .76 ? 18 * (1 - (t - .68) / .08) : 0, got: t > .68 } }; }); go = false;
  }).then(() => s.play('eat', { item: 'cookie' })); },
  /* ---- what the things do ---- */
  radio: async (s, x) => { /* it plays where it stands, and afterwards he puts it away */
    const p = s.pet, u = s.u, r = s.prop(p.pack.thing('radio'), x, p.y), on = { air: true }; s.every(420, () => on.air && s.bit(x + rnd(8 * u) - 4 * u, p.y - 14 * u, { text: one(['♪', '♫']), color: one(KINDS), size: 16, to: [[rnd(30) - 15, -34, 1], [rnd(50) - 25, -64, 0]], ms: 1500 }));
    await s.play('groove', { cycles: 2 }); on.air = false; r.away(0); await s.play('take', { item: 'radio' }); s.set('hold', { item: 'radio', skip: true }); await s.wait(300); await s.play('done-flip'); },
  paint: async (s, x) => { /* the pot stays where it is, he comes closer and gets his easel out */
    const p = s.pet, dir = p.dir, u = p.cell, spot = p.x, pot = s.prop(p.pack.thing('paint'), x, p.y);
    await s.walk(x - dir * 13 * u); p.dir = dir; await s.play('art'); await s.walk(spot); p.dir = dir; s.stand(); await s.wait(450);
    pot.away(0); await s.play('take', { item: 'paint' }); s.set('hold', { item: 'paint', skip: true }); await s.wait(300); await s.play('done-cheer'); },
  dice: async s => { await s.play('dice', { skip: true, item: 'dice' }); s.say('A five!', 1800); await s.wait(900); },
  balloon: async s => { const p = s.pet, u = s.u, roof = s.over(), y = p.y; if (!roof || y - roof.y < 80 * u) { /* nothing to hold on to up there: it slips away from him */ const b = s.prop(p.pack.thing('balloon'), p.x, y), x = p.x + p.dir * p.reach * .75, from = y - 12 * u; s.used(); s.set('wait-wave'); await s.carry(2600, t => b.at(x + Math.sin(t * 9) * 5 * u, from - (from + 40 * u) * t * t)); b.away(0); return; } const top = roof.y + 48 * u; s.used(); s.show(p.x, y); s.set('float'); await s.carry((y - top) / (3 * u * 12) * 1000, t => { p.y = lerp(y, top, t); }); s.burst(p.x, roof.y + 10, ['#f472b6'], 10, 40); s.land(roof, p.x); await s.play('hang-front'); await s.wait(1200); },
  shroom: async s => { await s.play('eat', { item: 'shroom', skip: true }); s.used(); s.play('wake-jump'); await s.sizes([1.5, 1, 1.5, 2], 180); await s.play('idle-front', { cycles: 2 }); await s.sizes([1.5, 2, 1.25, 1.5, 1], 130); },
  leaf: async s => { await s.play('eat', { item: 'leaf', skip: true }); s.used(); await s.play('sneeze'); },
  globe: async s => { for (let i = 0; i < 60; i++) s.bit(rnd(s.w), -10, { color: '#f3f6ff', size: i % 3 ? 4 : 6, to: [[rnd(80) - 40, s.h + 20]], ms: 5000 + rnd(3500), delay: rnd(5000) }); await s.play('hold', { item: 'globe', skip: true, cycles: 1 }); await s.play('snowman'); },
  star: async s => { /* up it goes, and there it bursts into a shower of them */ const p = s.pet, u = s.u, q = s.prop(p.pack.thing('star'), p.x, p.y), x = p.x + p.dir * p.reach * .75, from = p.y - 12 * u, top = Math.max(30 * u, p.y - 150 * u); s.used(); s.set('wait-hop'); await s.carry(900, t => { q.at(x, lerp(from, top, 1 - (1 - t) ** 2)); q.el.style.transform += ` rotate(${Math.round(t * 12) / 12 * Math.PI * 2}rad)`; }); q.away(0); s.burst(x, top - 5 * u, ['#ffc94d', '#fff1a8', '#fff'], 24, 60 * u, 3 * u); for (let i = 0; i < 30; i++) s.bit(rnd(s.w), -10, { color: i % 2 ? '#ffc94d' : '#fff', size: 5, to: [[-60, 200 + rnd(400), 0]], ms: 1200 + rnd(1200), delay: rnd(1400) }); await s.play('done-party'); },
  card: async s => { const l = ['a fox in a red raincoat, foggy harbour at dawn', 'a librarian robot, warm lamp light, snow outside', 'a tiny dragon asleep in a teacup']; s.set('hold', { item: 'card', skip: true }); for (let i = 0; i < 3; i++) { s.say(l[i], i < 2 ? 900 : 3600); await s.wait(i < 2 ? 900 : 2600); } await s.play('done-cheer'); },
  fishing: async s => { await s.play('fishing', { cycles: 2, on: true }); const k = rnd(1); await s.play(k < .4 ? 'fish-catch' : k < .68 ? 'fish-boot' : 'fish-huff'); if (k < .4) await s.play('done-cheer'); },
};
