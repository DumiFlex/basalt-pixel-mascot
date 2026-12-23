/* Nimbo's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const rnd = n => Math.random() * n, smooth = t => t * t * (3 - 2 * t);
const DROPS = ['#8fd6ff', '#5b9bec', '#ffffff'];
/* the other one, when he is here and has nothing to do */
const other = (s, id) => { const q = s.world.together.others(s.pet, true).find(x => x.pack.id === id); return q && s.invite(true, q)[0]; };
/* there and back between 0 and l */
const fold = (v, l) => l - Math.abs((((v % (2 * l)) + 2 * l) % (2 * l)) - l);

const SCENES = {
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
