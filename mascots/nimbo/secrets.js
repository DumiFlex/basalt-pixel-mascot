/* Nimbo's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const rnd = n => Math.random() * n, smooth = t => t * t * (3 - 2 * t);
const DROPS = ['#8fd6ff', '#5b9bec', '#ffffff'];
/* the other one, when he is here and has nothing to do */
const other = (s, id) => { const q = s.world.together.others(s.pet, true).find(x => x.pack.id === id); return q && s.invite(true, q)[0]; };
/* there and back between 0 and l */
const fold = (v, l) => l - Math.abs((((v % (2 * l)) + 2 * l) % (2 * l)) - l);

/* whoever stands between a and b steps out of the way, and then watches. Answers who else is here */
const clear = (s, a, b) => { const l = s.invite(), [c, d] = [s.ground.x0, s.ground.x1]; for (const g of l) { const q = g.pet, h = q.half + 6 * s.u; if (q.key !== s.pet.key || q.x + h < a || q.x - h > b) continue; const left = a - h > c + h, right = b + h < d - h, x = left && (!right || q.x < (a + b) / 2) ? a - h : right ? b + h : q.x; g.do(async z => { await z.walk(x, 'run'); z.dir = x < (a + b) / 2 ? 1 : -1; z.loop(z.idle()); }); } return l; };

const SCENES = {
  /* the little game gets out of the screen, and it is still hungry */
  snake: async s => {
    const p = s.pet, u = s.u, on = s.ground, G = 8 * u, y = on.y, half = Math.ceil((p.half + 6 * u) / G), top = Math.min(9, Math.floor(y / G) - 1); await s.walk(s.inside(p.x, Math.min((on.x1 - on.x0) / 2, 14 * G))); const wide = Math.min(16, Math.floor(Math.min(on.x1 - p.x, p.x - on.x0) / G) - 1); const x0 = p.x, d = p.dir, all = clear(s, x0 - (half + 6) * G, x0 + (half + 6) * G);
    s.set('snake'); await s.wait(3600); s.set('scared'); s.say('It got out.', 2200); for (const g of all) g.do(x => x.act('scared'));
    /* corners of its way, in squares from his feet. It starts at his screen and ends at his other side */
    const way = [[0, 3], [half + 1, 3], [half + 1, 0], [wide, 0], [wide, 4], [half + 2, 4], [half + 2, top], [-half - 2, top], [-half - 2, 5], [-wide, 5], [-wide, 0], [-half + 1, 0]], path = [way[0]]; for (const [a, b] of way.slice(1)) for (;;) { const [m, n] = path[path.length - 1]; if (m === a && n === b) break; path.push([m + Math.sign(a - m), n + Math.sign(b - n)]); }
    const box = ([a, b], css, k = 1) => { const e = s.box(0, 0, G * k, G * k, css); e.go = ([m, n]) => e.at(x0 + d * m * G - G / 2, y - (n + 1) * G); e.go([a, b]); return e; }, food = [path.length * .22, path.length * .45, path.length * .7].map(i => Math.floor(i)).map(i => [i, box(path[i], `background:#e0393f;border-radius:${3 * u}px;box-shadow:inset 0 0 0 ${u}px #241822`)]);
    const body = []; let long = 4; const grow = i => { while (body.length < Math.min(long, i + 1)) body.push(box(path[0], `background:${body.length ? '#7fc242' : '#4f9a2a'};box-shadow:inset 0 0 0 ${u}px #241822`)); };
    for (let i = 0; i < path.length; i++) {
      const hit = food.find(q => q[0] === i); if (hit) { hit[1].away(0); long += 4; s.burst(x0 + d * path[i][0] * G, y - (path[i][1] + .5) * G, ['#e0393f', '#ffffff'], 8, 30, 2 * u); s.world.sounds.effect('coin', { x: x0 }); }
      grow(i); body.forEach((e, k) => e.go(path[Math.max(0, i - k)])); if (i === Math.floor(path.length * .5)) { p.dir = -d; } await s.wait(66);
    }
    s.shake(5); s.burst(x0 - d * half * G, y - 6 * u, DROPS, 16, 50, 2 * u); const ouch = s.play('zap'); for (let i = 0; i < 6; i++) { for (const e of body) e.el.style.opacity = i % 2; await s.wait(210); } for (const e of body) e.away(0); s.bit(x0, y - p.high - 14 * u, { text: 'GAME OVER', color: '#7fc242', size: 11 * u, ms: 1900, to: [[0, -8 * u], [0, -12 * u, 0]] }); await ouch; p.dir = d; s.say('It bit me. New high score, though.', 3200); await s.play('proud');
  },
  /* without him, nothing runs */
  hamster: async s => {
    const p = s.pet, u = s.u, on = s.ground, y = on.y, d = -s.side(110 * u), low = y - 6 * u; p.dir = -d; s.set('hamster'); await s.wait(4200); const mid = [p.x, y - p.high * .5]; s.burst(...mid, ['#e8c88a', '#ffffff'], 10, 34, 2 * u);
    const far = -d > 0 ? on.x1 - 14 * u : on.x0 + 14 * u, a = p.x - d * 34 * u, run = (x, z, ms) => s.actor('hammy', ms, t => ({ x: lerp(x, z, t), y: low - Math.abs(Math.sin(t * ms / 90)) * u, flip: z > x }), { onclick: q => { s.burst(q.x, q.y - 8 * u, ['#ffd84d', '#ffffff'], 7, 26, 2 * u); s.world.sounds.effect('squeak', { x: q.x }); return false; } });
    s.set('sleep'); await s.actor('hammy', 420, t => ({ x: lerp(mid[0], a, t), y: lerp(mid[1], low, t) - 16 * u * 4 * t * (1 - t), flip: a > mid[0] })); const ms = z => Math.max(600, Math.abs(z) / (150 * u) * 1000);
    await run(a, far, ms(far - a)); await s.wait(500); const other = -d > 0 ? on.x0 + 14 * u : on.x1 - 14 * u; await run(far, other, ms(far - other)); await run(other, a, ms(other - a)); s.bit(a, low - 14 * u, { text: '!', color: '#ffd84d', size: 14 * u, ms: 800, to: [[0, -8 * u, 1]] });
    await s.actor('hammy', 900, () => ({ x: a, y: low, flip: d > 0 }), {}); await s.actor('hammy', 420, t => ({ x: lerp(a, mid[0], t), y: lerp(low, mid[1], t) - 16 * u * 4 * t * (1 - t), flip: d > 0, size: 1 - .5 * t }));
    /* he had coffee out there */
    await s.play('wake'); s.say('I feel fast today.', 2600); const back = p.x; for (const x of [Math.abs(far - back) > Math.abs(other - back) ? far : other, back]) await s._(p.stride(s.inside(x, p.half + 4), { ...p.pack.moves.flee, rate: 2 })); s.say('Do not ask who does the work.', 3200); await s.play('proud');
  },
  /* it used to fill the whole screen. Click and it closes */
  bsod: async s => {
    const p = s.pet, u = s.u, on = s.ground, y = on.y, side = s.side(118 * u); if ((side > 0 ? on.x1 - p.x : p.x - on.x0) < 112 * u) await s.walk(s.inside(side > 0 ? on.x1 - 118 * u : on.x0 + 118 * u, p.half)); p.dir = -1;
    const near = p.x + side * (p.half + 16 * u), far = near + side * 48 * u, all = clear(s, Math.min(p.x - p.half, far - 14 * u), Math.max(p.x + p.half, far + 14 * u)), W = 62 * u, H = 12 * u, runs = s.play('bsod'); await s.wait(1000); s.shake(4); for (const g of all) g.do(q => q.loop(q.pick('scared')));
    /* two small ones carry the progress in. There is not much of it */
    const l = [near, far].map((x, i) => s.little({ x: s.inside(x, 10 * u), look: i + 1 })); await s.all(l.map(async (q, i) => { await s.wait(i * 220); await s._(q.rise()); q.dir = i ? -side : side; q.set('happy'); }));
    const mid = (near + far) / 2, low = y - 17 * u - H, e = s.box(mid - W / 2, low, W, H, `box-sizing:border-box;border:${2 * u}px solid #17131f;border-radius:${2 * u}px;font:700 ${7 * u}px/${8 * u}px ui-monospace,Menlo,Consolas,monospace;text-align:center;color:#17131f;transform:scaleX(0);transition:transform .3s;pointer-events:auto;cursor:pointer`); let n = 0, over = false; const show = () => { e.el.textContent = n + ' %'; e.el.style.background = `linear-gradient(90deg,#5bb8ff ${n}%,#fbf5ea ${n}%)`; }; show(); await s.wait(30); e.el.style.transform = 'scaleX(1)'; e.el.onclick = () => { over = true; }; await s.wait(350);
    while (n < 99 && !over) { n = Math.min(99, n + 7 + Math.floor(rnd(6))); show(); e.at(mid - W / 2, low + (n % 2) * u); await s.wait(330); } e.at(mid - W / 2, low);
    for (let i = 0; i < 34 && !over; i++) { if (i === 6) for (const q of l) q.set('resting'); if (i === 12) s.bit(mid, low - 6 * u, { text: '...', color: '#ffffff', size: 13 * u, ms: 1300, to: [[0, -5 * u, 1]] }); await s.wait(90); }
    /* it has been 99 for a while now, so the near one does what everybody does */
    s.set('stare'); s.world.sounds.effect('knock', { x: mid }); const a = low; await s.carry(330, t => { e.at(mid - W / 2, lerp(a, y - H, t * t)); }); s.shake(2); l[0].dir = -side; await s._(l[0].walk(p.x + side * (p.half + 9 * u))); await s._(l[0].over(300, t => { l[0].lift = 9 * u * 4 * t * (1 - t); })); l[0].lift = 0;
    s.world.sounds.effect('click', { x: p.x }); s.burst(p.x + side * p.half, y - 12 * u, ['#fff0a0', '#ffffff'], 8, 30, 2 * u); await runs; s.set('sleep'); await s.wait(1100); e.away(300); for (const g of all) g.do(q => q.loop(q.idle())); await s.play('wake'); s.say('Turned me off and on again. A classic.', 3000); l[0].set('happy'); l[1].set('happy'); await s.play('proud');
  },
  /* one after the other, please */
  zeus: async s => {
    const p = s.pet, u = s.u, on = s.ground, side = s.side(125 * u); if ((side > 0 ? on.x1 - p.x : p.x - on.x0) < 118 * u) await s.walk(s.inside(side > 0 ? on.x1 - 125 * u : on.x0 + 125 * u, p.half)); p.dir = side; const at = i => s.inside(p.x + side * (50 + i * 24) * u, 10 * u), l = [0, 1, 2].map(i => s.little({ x: at(i), look: i + 1 })); clear(s, Math.min(p.x, at(3)), Math.max(p.x, at(3))); const show = s.play('zeus');
    for (const q of l) { s._(q.rise()).then(() => { q.dir = -side; }); await s.wait(500); } await s.wait(5440 - 1500 - 40); l[0].set('happy'); s.burst(l[0].x, on.y - 8 * u, ['#2a2230', '#ffd84d', '#ffffff'], 16, 50, 2 * u); s.shake(4); l[0].canvas.style.filter = 'brightness(.25)'; await s.wait(500); l[0].duck();
    await s.wait(900); await s.all([l[1].walk(at(0)), l[2].walk(at(1))]); for (const q of l) q.dir = -side; await s.wait(500); s.bit(l[1].x, on.y - 26 * u, { text: '!', color: '#ffd84d', size: 13 * u, ms: 700, to: [[0, -6 * u, 1]] }); l[1].duck(); await s.wait(500); await s._(l[2].walk(at(0))); l[2].dir = -side; await show;
    /* the last one has brought something */
    p.dir = side; s.set('stare'); s.say('And what do you want?', 1900); await s.wait(1900); l[2].set('happy'); const a = [l[2].x, on.y - 10 * u], b = [p.x + side * p.half * .6, p.y - p.high * .5]; let on2 = true; const m = [.33, .66].map(k => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]), pts = [a, [m[0][0], m[0][1] - 9 * u], [m[1][0], m[1][1] + 8 * u], b]; for (let i = 0; i < 3; i++) s.line('#ffd84d', 2.5 * u, () => (on2 ? [...pts[i], ...pts[i + 1]] : null)); s.shake(5); s.burst(...b, ['#ffd84d', '#ffffff'], 18, 60, 2 * u); const hit = s.play('zap'); await s.wait(260); on2 = false; await hit; s.say('Promoted.', 2400); l[2].set('happy'); await s.play('bow');
  },
  /* close them all before he runs out of patience */
  popups: async s => {
    const p = s.pet, u = s.u, on = s.ground, n = 7, all = [], places = [3, 0, 5, 1, 6, 2, 4]; let hits = 0; p.dir = p.x < s.w / 2 ? 1 : -1; await s.play('error'); s.say('I only clicked on one thing.', 3000); s.set('scared');
    for (let i = 0; i < n; i++) { const x = 34 * u + ((places[i] + .3 + rnd(.4)) / n) * Math.max(1, s.w - 68 * u), y = Math.max(24 * u, on.y - (62 + (i % 3) * 38 + rnd(14)) * u); all.push(s.actor('popup' + i % 4, 6500, t => ({ x, y, size: Math.min(1, .3 + t * 12), fade: Math.min(1, (1 - t) * 10) }), { onclick: at => { hits++; s.burst(at.x, at.y, ['#ffffff', '#5bb8ff', '#ffd84d'], 8, 34, 4); return true; } })); await s.wait(380); }
    await s.all(all); if (hits < n) { s.say(hits ? `${hits} of ${n}. I have a new toolbar now.` : 'I have won eleven telephones.', 3500); await s.play('sulk'); return; }
    s.found(); s.say('All closed. You are my firewall.', 4000); await s.play('proud');
  },
  /* everybody in the room is waiting for it */
  corner: async s => {
    const p = s.pet, u = s.u, on = s.ground, C = p.pack.colours.map(c => c.id), T = 7600; await s.play('takeoff'); s.shade(.5);
    const L = s.w - 2 * p.half, H = Math.max(1, on.y - p.high - 4), x0 = p.x - p.half, y0 = 0; let turns = -1; const look = n => { if (n === turns) return; turns = n; s.set('fly', n ? { colour: C[n % C.length] } : undefined); }; s.show(p.x, p.y); look(0); const left = x0 > L / 2;
    /* he ends exactly in the upper corner: twice across, three times up */
    const X = t => fold(left ? lerp(x0, 2 * L, t) : lerp(x0, -L * 2, t), L), Y = t => fold(lerp(y0, 3 * H, t), H); let last = X(0);
    await s.carry(T, t => { const x = X(t); p.dir = x < last ? -1 : x > last ? 1 : p.dir; last = x; p.x = p.half + x; p.y = on.y - Y(t); look(Math.floor(lerp(0, 2.99, t)) + (t > .5 ? 1 : 0)); });
    s.shake(5); s.burst(p.x, p.y - p.high / 2, ['#ff5d73', '#ffd84d', '#5de08a', '#5bb8ff'], 40, 140, 3 * u); s.say('The corner!', 2600); await s.wait(700); s.shade(0); const y = p.y, a = p.x, b = s.inside(a, p.half + 6); await s.carry(1500, t => { p.y = lerp(y, on.y, smooth(t)); p.x = lerp(a, b, smooth(t)); }); s.land(on, b); await s.play('touchdown'); await s.play('proud');
  },
  rival: async s => {
    const p = s.pet, u = s.u, here = other(s, 'brick'), g = here || await s.visit('brick');
    if (!g) { s.set('stare'); await s.wait(900); s.say('He is offline. Typical.', 3500); await s.play('sulk'); return; }
    const q = g.pet; if (here) await s.gather([g], 20); p.dir = q.x < p.x ? -1 : 1; const both = (a, b) => s.all([s.play(a), g.do(x => x.play(b))]);
    s.set('stare'); g.do(x => x.loop('stare')); await s.wait(1100); s.say('Nice corners.', 1700); await s.wait(1300); g.do(async x => { x.say('Nice weather.', null, 1700); }); await s.wait(1700);
    await both('rainon', 'stare'); g.do(async x => { x.say('That tickled.', null, 1700); }); await both('zap', 'click'); await s.wait(300); s.burst((p.x + q.x) / 2, p.y - 30 * u, ['#d97757', '#8196f3', '#ffffff'], 18, 60, 2 * u); await both('dance', 'dance'); s.say('We never speak of this.', 3000);
  },
  wall: async s => { s.pet.dir = s.pet.x < s.w / 2 ? -1 : 1; s.burst(s.pet.x, s.pet.y - 26 * s.u, DROPS, 18, 60, 2 * s.u); await s.play('dizzy'); s.say('My screen is fine. Nobody asked, but it is fine.', 3500); await s.play('drizzle'); },
  space: async s => { s.say('Up there I am just fog.', 4000); await s.play('signal'); await s.play('fluff'); },
};
