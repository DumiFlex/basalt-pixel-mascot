/* Brick's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const rnd = n => Math.random() * n, smooth = t => t * t * (3 - 2 * t);
const HIGH = 42;                                                                     // from the middle of a picture down to his feet, in drawn pixels
const DUST = ['#f2a283', '#d97757', '#b4553a'];
/* the other one, when he is here and has nothing to do */
const other = (s, id) => { const q = s.world.together.others(s.pet, true).find(x => x.pack.id === id); return q && s.invite(true, q)[0]; };

/* one of the pack's own drawings as a thing that stands there */
const thing = (id, f) => { const l = own.draw(id, f); return kit.crop(q => l.forEach((c, i) => { if (c) q[i] = c; })); };
/* a jump by hand, onto something that is no ground */
const leap = async (s, x, y, high, ms = 520) => { const p = s.pet, a = p.x, b = p.y; if (Math.abs(x - a) > 2) p.dir = x < a ? -1 : 1; s.show(a, b); s.set('diving'); await s.carry(ms, t => { p.x = lerp(a, x, t); p.y = lerp(b, y, t) - high * 4 * t * (1 - t); }); };

/* whoever stands between a and b steps out of the way, and then watches. Answers who else is here */
const clear = (s, a, b) => { const l = s.invite(), [c, d] = [s.ground.x0, s.ground.x1]; for (const g of l) { const q = g.pet, h = q.half + 6 * s.u; if (q.key !== s.pet.key || q.x + h < a || q.x - h > b) continue; const left = a - h > c + h, right = b + h < d - h, x = left && (!right || q.x < (a + b) / 2) ? a - h : right ? b + h : q.x; g.do(async z => { await z.walk(x, 'run'); z.dir = x < (a + b) / 2 ? 1 : -1; z.loop(z.idle()); }); } return l; };

const SCENES = {
  /* he is only the foreman, and nobody asked who lives there */
  pyramid: async s => {
    const p = s.pet, u = s.u, on = s.ground, y = on.y, W = on.x1 - on.x0, N = W > 230 * u ? 4 : 3, half = N * 9 * u, side = p.x > (on.x0 + on.x1) / 2 ? 1 : -1, c = s.inside((on.x0 + on.x1) / 2 - side * 10 * u, half + 14 * u), spots = [], built = [];
    for (let r = 0; r < N - 1; r++) for (let i = 0; i < N - r; i++) spots.push([c + (i - (N - r - 1) / 2) * 18 * u, y - r * 10 * u]);
    const all = clear(s, c - half - 70 * u, c + half + 60 * u); await s.walk(s.inside(c + side * (half + 38 * u), p.half + 4)); p.dir = -side; s.set('clang'); s.say('Left a bit. No, the other left.', 2600);
    const pic = thing('stone'), from = -side, lay = async ([x, foot], i) => {
      await s.wait(i * 430); const x0 = from < 0 ? Math.min(on.x0 - 24 * u, c - half - 60 * u) : Math.max(on.x1 + 24 * u, c + half + 60 * u), x1 = c + from * (half + 14 * u), low = y - 6 * u, back = from < 0;
      await s.actor('haul', Math.max(700, (Math.abs(x1 - x0) / (95 * u)) * 1000), t => ({ x: lerp(x0, x1, t), y: low, flip: back, fade: Math.min(1, t * 8) }));
      s.actor('mate', 1500, t => ({ x: lerp(x1 + from * 15 * u, x0, t), y: low, flip: !back, fade: Math.min(1, (1 - t) * 8) }));
      await s.actor('stone', 360, t => ({ x: lerp(x1, x, t), y: lerp(low + u, foot - 5 * u, t) - 26 * u * 4 * t * (1 - t) })); built.push([s.prop(pic, x, foot, 'pxm-back'), x, foot]); s.shake(2);
    };
    await s.all(spots.map(lay)); const top = y - (N - 1) * 10 * u; s.set('proud'); await s.wait(700); await leap(s, c, top, 34 * u); s.shake(4); s.burst(c, top, DUST, 12, 50, 2 * u); s.set('proud'); s.say('And I am the last stone.', 2600); await s.wait(2500);
    /* there is a knock from inside */
    s.set('stare'); for (let i = 0; i < 3; i++) { s.shake(3); await s.wait(330); }
    const door = built[Math.floor(N / 2) - (N % 2 ? 0 : 1)], dx = door[1]; door[0].away(0); s.box(dx - 8 * u, y - 10 * u, 16 * u, 10 * u, 'background:#2a2230').el.classList.add('pxm-back'); s.burst(dx, y - 5 * u, ['#b98f55', '#e3bd80', '#f6dcaa'], 18, 60, 2 * u);
    for (const g of all) g.do(x => x.act('scared')); s.set('scared'); const out = c - side * (half + 16 * u); await s.actor('mummy', 1700, t => ({ x: lerp(dx, out, t), y: y - 9 * u, flip: out > dx, size: Math.min(1, .7 + t) }));
    s.say('Nobody told me that it was taken.', 2600); const flees = (async () => { await leap(s, c + side * (half + 30 * u), y, 26 * u, 460); s.land(on, p.x); await s.walk(s.inside(p.x + side * 50 * u, p.half + 4), 'flee'); p.dir = -side; s.set('scared'); })();
    await s.actor('mummy', 700, t => ({ x: lerp(out, c, t), y: lerp(y - 9 * u, top - 9 * u, t) - 30 * u * 4 * t * (1 - t), flip: out < c })); const king = s.prop(thing('throne'), c, top); s.shake(3); await flees; await s.wait(1500);
    /* and down it goes again, for another four thousand years */
    s.set('stare'); s.quake(.5); const H = (N - 1) * 10 * u + 20 * u; let low = 0; await s.carry(2200, t => { low = H * t; for (const [q, x, foot] of built) q.at(x, foot + low, Math.max(0, foot + low - y)); king.at(c, top + low, Math.max(0, top + low - y)); }); s.say('Four thousand years, and he still pays no rent.', 3200); await s.play('stare');
  },
  /* click, and it comes down where it is. It also comes down by itself */
  claw: async s => {
    const p = s.pet, u = s.u, on = s.ground, y = on.y, side = s.side(110 * u); p.dir = side; if ((side > 0 ? on.x1 - p.x : p.x - on.x0) < 110 * u) await s.walk(s.inside((on.x0 + on.x1) / 2 - side * 50 * u, p.half));
    clear(s, Math.min(p.x - 24 * u, p.x + side * 92 * u), Math.max(p.x + 24 * u, p.x + side * 92 * u)); const small = [0, 1].map(i => s.little({ x: s.inside(p.x + side * (44 + i * 30) * u, 12 * u), look: i + 1 })); s.set('stare'); await s.all(small.map(l => l.rise())); for (const l of small) { l.dir = -side; l.set('happy'); }
    const high = Math.max(y - 118 * u, 30 * u), mid = p.x + side * 40 * u, jaws = [thing('clawopen'), thing('clawshut')], at = { x: mid, y: high, lies: 0 }; let shut = 0, now2 = -1, tool, click = null, on2 = true;
    s.line('#3a3f55', 1.5 * u, () => (on2 ? [at.x, -4, at.x, at.y - 24 * u] : null));
    s.tick(() => { if (!on2) return false; if (now2 !== shut) { now2 = shut; tool?.away(0); tool = s.prop(jaws[shut], at.x, at.y, 'pxm-front'); tool.el.classList.add('pxm-press'); tool.el.onclick = () => click?.(); } tool.at(at.x, at.y); return true; });
    s.say('It is coming. Look happy.', 2400); let caught = [], goes = 0;
    const slide = async (ms, x1, y1) => { const a = at.x, b = at.y; await s.carry(ms, t => { at.x = lerp(a, x1, smooth(t)); at.y = lerp(b, y1, smooth(t)); }); };
    for (; goes < 3 && caught.length < 2; goes++) {
      let picked = false; const aim = small.find(l => !caught.includes(l)), t0 = performance.now(), chosen = new Promise(ok => { click = () => { picked = true; ok(); }; });
      const swing = t => mid + 62 * u * Math.sin((t - t0) / 620 + goes); let going = true; s.tick(t => { if (!going) return false; at.x = swing(t); if (t - t0 > 3600 && Math.abs(at.x - aim.x) < 3 * u) click(); return !picked; });
      await s._(chosen); going = false; click = null; const x = at.x, hit = small.find(l => !caught.includes(l) && Math.abs(l.x - x) < 13 * u); if (hit) at.x = hit.x; await slide(560, hit ? hit.x : x, y - 3 * u); shut = 1; s.shake(2); await s.wait(260);
      if (!hit) { s.say(Math.abs(x - p.x) < 24 * u ? 'Careful. I am not a prize. Not yet.' : 'It has chosen the floor.', 2200); await slide(600, x, high); shut = 0; continue; }
      caught.push(hit); hit.set('happy'); const a = at.y; await s.carry(900, t => { at.y = lerp(a, -30 * u, smooth(t)); hit.lift = Math.max(0, y - at.y - 3 * u); }); hit.canvas.style.visibility = 'hidden'; await s.wait(200); shut = 0; at.x = mid; await slide(500, mid, high); if (caught.length < 2) s.say('He goes to a better place.', 2200);
    }
    /* and now him */
    s.set('proud'); s.say('My turn.', 1800); await s.wait(700); const t = y - 14 * u; await slide(700, p.x, high); await slide(620, p.x, t); s.shake(3); s.set('diving'); await s.wait(350);
    s.show(p.x, y); for (const k of [7, 3, 11]) { const a = at.y - t; await s.carry(330, q => { const v = lerp(a, -k * u, q); at.y = t + v; p.y = y + v; }); await s.wait(120); } s.set('scared'); { const a = at.y - t; await s.carry(180, q => { const v = lerp(a, 0, q * q); at.y = t + v; p.y = y + v; }); } s.land(on, p.x);
    /* he is heavier than the machine */
    s.quake(1.1); shut = 0; const x2 = p.x + side * 36 * u; on2 = false; tool.away(0); const wreck = s.prop(jaws[0], p.x, t, 'pxm-front'); await s.carry(420, q => wreck.at(lerp(p.x, x2, q), lerp(t - 10 * u, y, q * q) - 20 * u * 4 * q * (1 - q))); s.burst(x2, y - 8 * u, ['#a9b0c6', '#e0393f', '#ffd84d'], 24, 90, 2 * u); s.set('stare'); await s.wait(500);
    await s.all(caught.map(async (l, i) => { await s.wait(i * 260); l.x = s.inside(p.x - side * (40 + i * 26) * u, 12 * u); l.canvas.style.visibility = ''; await s._(l.over(520, q => { l.lift = lerp(y, 0, q * q); })); l.lift = 0; l.set('happy'); s.shake(2); })); s.say(caught.length ? 'I weigh more than the machine. Everybody is free.' : 'I weigh more than the machine.', 3600); await s.play('proud');
  },
  /* everybody dances, until the music stops. Nearly everybody */
  rave: async s => {
    const p = s.pet, u = s.u, on = s.ground, y = on.y, W = on.x1 - on.x0, side = s.side(60 * u); s.shade(.55); let lit = true; const H = Math.min(y, 230 * u), hues = ['#ff3d9a', '#4de3ff', '#ffe14d', '#7dff5b'];
    const beams = hues.map((c, i) => { const b = s.box(0, 0, 46 * u, H * 1.15, `background:linear-gradient(${c}aa,${c}00);clip-path:polygon(47% 0,53% 0,100% 100%,0 100%);transform-origin:50% 0;mix-blend-mode:screen;opacity:0;transition:opacity .4s`); b.el.classList.add('pxm-back'); return b; }), t0 = performance.now();
    s.tick(t => { beams.forEach((b, i) => { b.el.style.opacity = lit && Math.floor((t - t0) / 480 + i) % 4 !== 3 ? 1 : 0; b.el.style.transform = `translate(${on.x0 + ((i + .5) / 4) * W - 23 * u}px,${y - H}px) rotate(${.5 * Math.sin((t - t0) / 700 + i * 1.7)}rad)`; }); return true; });
    const guests = s.invite(), n = Math.max(2, Math.min(7, Math.floor(W / (46 * u)))), small = []; for (let i = 0; i < n; i++) { const x = on.x0 + ((i + .5) / n) * W; if (Math.abs(x - p.x) > 38 * u && !guests.some(g => Math.abs(g.pet.x - x) < g.pet.half + 12 * u)) small.push(s.little({ x, look: i })); }
    for (const g of guests) g.do(x => x.loop(x.pick('party'))); s.all(small.map(async (l, i) => { await s.wait(i * 160); await s._(l.rise()); l.set('happy'); })); await s.play('rave');
    /* and then the plug comes out */
    lit = false; s.shade(.3); for (const g of guests) g.do(x => x.loop(x.idle())); const last = small.sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0]; for (const l of small) if (l !== last) l.set('resting'); if (!last) return s.play('sulk'); s.set('stare'); p.dir = last.x < p.x ? -1 : 1; const spot = s.box(last.x - 24 * u, y - 70 * u, 48 * u, 70 * u, 'background:linear-gradient(#fff6c800,#fff6c866);clip-path:polygon(40% 0,60% 0,100% 100%,0 100%)');
    await s.wait(1300); for (const l of small) if (l !== last) { l.duck(); await s.wait(140); } s.say('The music has stopped.', 2300); await s.wait(2500); s.say('He has not noticed.', 2000); await s.wait(1900); s.say('Fine. One more.', 2000); s.shade(0); spot.away(400); await s.play('dance');
  },
  /* they stand from one end of the room to the other, and he stands in the row */
  dominos: async s => {
    const p = s.pet, u = s.u, on = s.ground, y = on.y, from = p.x > (on.x0 + on.x1) / 2 ? -1 : 1, start = from < 0 ? on.x0 : on.x1, gap = 17 * u, pic = thing('domino'), row = [], d = -from; p.dir = -d; s.set('stare');                  // d: which way they fall
    const near = p.x + from * (p.half + 5 * u), n = Math.min(26, Math.max(3, Math.floor((Math.abs(near - start) - 8 * u) / gap))), first = near + from * (n - 1) * gap, after = Math.min(22, Math.max(0, Math.floor((Math.abs((from < 0 ? on.x1 : on.x0) - p.x) - p.high * 1.05) / gap)));
    const guests = s.invite().filter(g => g.pet.key === p.key), taken = x => guests.some(g => Math.abs(g.pet.x - x) < g.pet.half + 7 * u), put = x => { if (taken(x)) return null; const it = s.prop(pic, x, y, 'pxm-back'); it.x = x; row.push(it); it.el.style.transformOrigin = (d > 0 ? 100 : 0) + '% 100%'; const pose = a => { it.el.style.transform = `translate(${it.x - pic.w * u / 2}px,${y - pic.h * u}px) rotate(${d * a}rad)`; }; it.pose = pose; pose(0); return it; };
    const before = [], behind = []; for (let i = 0; i < n; i++) { before.push(put(first - from * i * gap)); if (n + after > 12 ? i % 2 : 1) await s.wait(70); } for (let i = 0; i < after; i++) { behind.push(put(p.x + d * (p.high * 1.02 + i * gap))); if (i % 2) await s.wait(60); }
    s.say('Do not touch anything.', 2200); await s.wait(1700); const small = s.little({ x: s.inside(first + from * 16 * u, 10 * u), look: 1 }); await s._(small.rise()); small.dir = d; await s.wait(400); small.set('happy'); await s.wait(500);
    const LEAN = 1.13, down = new Set(), tip = (it, x, end) => { for (const g of guests) if (!down.has(g) && (x - g.pet.x) * d > -g.pet.half) { down.add(g); if (Math.abs(g.pet.x - x) < 60 * u) g.do(z => z.act('faint')); } if (!it) return; const t0 = performance.now(); s.tick(t => { const k = Math.min(1, (t - t0) / 330); it.pose(end * k * k); return k < 1; }); };
    for (let i = 0; i < n; i++) { tip(before[i], first - from * i * gap, i === n - 1 ? .5 : LEAN); if (i % 3 === 0) s.world.sounds.effect('knock', { x: p.x }); await s.wait(i > n - 4 ? 150 : 95); }
    const falls = s.play('dominos'); await s.wait(1150); s.shake(5);
    for (let i = 0; i < after; i++) { tip(behind[i], p.x + d * (p.high * 1.02 + i * gap), i === after - 1 ? 1.57 : LEAN); if (i % 3 === 0) s.world.sounds.effect('knock', { x: p.x }); await s.wait(85); }
    await falls; p.dir = from; s.set('stare'); await s.wait(500); s.say('Who was that?', 1800); await s.wait(1200); small.set('resting'); await s.wait(700); small.duck(); await s.wait(900); s.say('It was never anybody.', 2600); await s.play('sulk');
  },
  /* two thousand years under a field, and not one of them has moved. Nearly */
  army: async s => {
    const p = s.pet, u = s.u, on = s.ground, back = p.x, T = 6400; s.shade(.35); s.set('stare'); await s.wait(300);
    const n = Math.max(3, Math.min(7, Math.floor(s.w / (64 * u)))), odd = 1 + Math.floor(rnd(n - 2));
    for (const [row, z] of [[1, .8], [0, 1]]) for (let i = 0; i < n; i++) {
      const x = ((i + .5 + (row ? .5 : 0)) / (n + .5)) * s.w; if (Math.abs(x - p.x) < (row ? 38 : 52) * u) continue; const mine = !row && i === odd;
      s.actor(mine ? 'peek' : 'off', T, t => ({ x, y: on.y - (HIGH + row * 16) * u * z + 60 * u * (1 - smooth(Math.min(1, t * 9))) + 60 * u * smooth(Math.max(0, t * 9 - 8)), fade: (row ? .75 : 1) * Math.min(1, t * 12, (1 - t) * 12) }), { colour: 'sand', outfit: 'plain' }, z);
    }
    await s.wait(1500); s.set('sneak'); await s.walk(s.inside(back + s.side() * 9 * u), 'sneak'); s.set('stare'); await s.wait(700); s.say('One of them moved.', 2600); await s.play('scared'); await s.wait(600); s.shade(0); await s.walk(back);
  },
  /* click when it hangs in the right place */
  stack: async s => {
    const p = s.pet, u = s.u, on = s.ground, side = s.side(130 * u); let hits = 0, mid = s.inside(p.x + side * 78 * u, 40 * u); p.dir = side; s.set('stare'); s.say('Click, and it falls. Stack them straight.', 3200); await s.wait(500);
    const TALL = 13, n = 5, ends = []; let foot = mid;
    for (let i = 0; i < n; i++) {
      let at = null, done; const got = new Promise(ok => { done = ok; }), y = on.y - (74 + i * 8) * u, home = mid, swing = t => home + 46 * u * Math.sin(t * 28 + i);
      s.actor('slab' + i % 3, 8000, t => (at = { x: swing(t), y }), { onclick: q => { done(q.x); return true; } }).then(() => done(null));
      const x = await s._(got); if (x === null) break;
      const good = Math.abs(x - home) < 19 * u, floor = on.y - (TALL * hits + 6.5) * u, low = good ? floor : on.y - 6.5 * u;
      const fall = s.actor('slab' + i % 3, 420, t => ({ x, y: lerp(y, low, t * t), turn: good ? 0 : .6 * t }), {}); await fall;
      if (good) { if (!hits) foot = x; hits++; mid = x; ends.push(s.actor('slab' + i % 3, 8000 * (n - i) + 2600, t => ({ x, y: floor, fade: Math.min(1, (1 - t) * 16) }), {})); s.shake(3); } else { s.burst(x, on.y - 6 * u, DUST, 14, 60, 2 * u); }
    }
    if (hits < 4) { s.say(hits ? `${hits} of ${n}. I would not live in it.` : 'That is not a tower. That is gravel.', 3500); await s.play('sulk'); return; }
    s.found(); s.burst(mid, on.y - TALL * hits * u, ['#ffd45e', '#ffffff', '#f2a283'], 24, 80, 2 * u); s.say(hits < n ? 'Good enough to live in.' : Math.abs(mid - foot) < 14 * u ? 'Straight. I am moving in.' : 'It leans. People will come and take pictures.', 4000); await s.play('proud');
  },
  /* they settle it. When the other one isn't here, he comes by for it */
  rival: async s => {
    const p = s.pet, u = s.u, here = other(s, 'nimbo'), g = here || await s.visit('nimbo');
    if (!g) { s.set('stare'); await s.wait(900); s.say('He is not even here. That is so like him.', 3500); await s.play('sulk'); return; }
    const q = g.pet; if (here) await s.gather([g], 20); p.dir = q.x < p.x ? -1 : 1; const both = (a, b) => s.all([s.play(a), g.do(x => x.play(b))]);
    s.set('stare'); g.do(x => x.loop('stare')); await s.wait(1200); s.say('I was here first.', 1700); await s.wait(1100); g.do(async x => { x.say('I was here first.', null, 1700); }); await s.wait(1500);
    await both('stomp', 'thunder'); await both('tall', 'storm'); s.say('Same time?', 1500); await s.wait(1100); s.burst((p.x + q.x) / 2, p.y - 30 * u, ['#d97757', '#8196f3', '#ffffff'], 18, 60, 2 * u); await both('dance', 'dance'); s.say('This changes nothing.', 3000);
  },
  wall: async s => { s.pet.dir = s.pet.x < s.w / 2 ? -1 : 1; s.burst(s.pet.x, s.pet.y - 20 * s.u, DUST, 16, 60, 2 * s.u); await s.play('stare'); s.say('Hello, wall. You look well.', 3500); await s.play('knock'); },
  space: async s => { s.say('From up there you can see one thing that people built. It was me.', 4500); await s.play('dizzy'); await s.play('proud'); },
};
