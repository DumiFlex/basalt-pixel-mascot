/* Cobble's secrets that need more than one animation. Each gets the stage described in player/scene.js. */
const one = l => l[Math.random() * l.length | 0];
const FIRE = [L0, L1, L2, '#ffe9b0'], PARTY = [L1, L2, '#5fd0c0', '#c39bff', '#ff8fa3'];
const JOKES = ['Why did the magma leave the volcano? It needed to vent.', 'I would tell you a joke about sediment, but it takes ages to settle.', 'What does a rock call its best friend? A boulder brother.', 'My favourite music? Rock. My second favourite? Slower rock.', 'I am not lazy. I am igneously resting.'];
const MOON = (() => {
  const n = 90, spots = [[28, 30, 8], [58, 24, 5], [62, 56, 10], [34, 62, 6], [20, 48, 4]];
  return { w: n, h: n, px: Array.from({ length: n * n }, (_, k) => { const i = k % n, j = Math.floor(k / n), q = Math.hypot(i - 44.5, j - 44.5); return q > 44 ? null : q > 42 ? '#d9c48a' : spots.some(([u, v, z]) => Math.hypot(i - u, j - v) < z) ? '#e2cf98' : '#f7ebc0'; }) };
})();
/* the end that is further off, and the one he is close to */
const ends = s => { const { x0, x1 } = s.ground; return s.pet.x - x0 > x1 - s.pet.x ? [x0, x1] : [x1, x0]; };

const SCENES = {
  /* he runs for it, all the way along */
  boulder: async s => { const [far, near] = ends(s); await s.walk(near, 'run'); await s.wait(300); const off = s.danger(() => s.pet.x, 14 * s.u); await s.walk(far, 'boulder'); off(); await s.play('giggle'); },
  /* a big moon comes up, and he goes past it with somebody on the front */
  moon: async s => {
    const p = s.pet, u = s.u, half = 60 * u, dir = p.x < s.w / 2 ? 1 : -1, y = Math.max(60 * u, s.h * .4), home = p.x, on = s.ground, moon = s.prop(MOON, s.w / 2, y + 45 * u, 'pxm-back');
    moon.el.animate([{ opacity: 0 }, { opacity: 1 }], 900); await s.duck(); await s.wait(500); const a = dir > 0 ? -half : s.w + half, b = dir > 0 ? s.w + half : -half; s.show(a, y); p.dir = dir; s.set('moonride');
    await s.carry(Math.abs(b - a) / (4 * u * 16) * 1000, t => { p.x = lerp(a, b, t); p.y = y + 27 * u - Math.sin(t * 14) * 4 * u; p.player.opts.dark = Math.abs(p.x - s.w / 2) < 34 * u; });
    moon.away(700); s.hide(); s.land(on, home); p.sink = 1; await s.rise();
  },
  /* one of the pebbles takes his star, and he wants it back */
  chase: async s => {
    const p = s.pet, dir = s.side(), k = s.little({ x: s.inside(p.x + dir * 45 * s.u) }); await k.rise(); p.dir = dir; k.dir = -dir; k.set('star'); await s.wait(900); await s.play('grumpy');
    const ends = [s.ground.x0 + 30, s.ground.x1 - 60]; if (dir > 0) ends.reverse(); for (const x of ends) { k.walk(x, 'star'); await s.wait(260); await s.walk(x + (x > p.x ? -1 : 1) * 34 * s.u, 'run'); } k.set('happy'); s.world.things.drop(p, THINGS.find(t => t.id === 'star'), { x: k.x }); await s.play('giggle');
  },
  pebbles: async s => {
    s.set('tapcall'); const n = Math.min(16, Math.round((s.ground.x1 - s.ground.x0) / 45)), l = []; for (let i = 0; i < n; i++) { const k = s.little({ x: s.inside(s.ground.x0 + Math.random() * (s.ground.x1 - s.ground.x0)), sink: 0 }), high = s.ground.y + 40; k.lift = high; k.over(620, t => { k.lift = high * (1 - t * t); }).then(() => k.hop(14)); l.push(k); await s.wait(110); }
    await s.wait(700); await s.play('giggle'); l.forEach((k, i) => setTimeout(() => k.alive && k.hop(), i * 60)); await s.play('dance');
  },
  party: async s => {
    await s.walk(s.inside(s.pet.x, 150 * s.u)); const crew = [-3, -2, -1, 1, 2, 3].map(i => s.little({ x: s.inside(s.pet.x + i * 26 * s.u + Math.sign(i) * 14 * s.u) })); crew.forEach(k => k.rise()); s.every(520, () => { const x = s.w * Math.random(), y = s.ground.y - (.2 + Math.random() * .5) * Math.min(300, s.ground.y); s.burst(x, y, PARTY, 18, 70); const k = one(crew); if (!k.moves.length) k.hop(); });
    await s.play('fireworks'); await s.play('dance'); await s.play('dance');
  },
  giant: async s => { await s.play('grumpy'); s.set('charge'); await s.sizes([1.2, 1.05, 1.4, 1.25, 1.7, 1.5, 2, 1.85, 2.2]); s.shake(9); s.say('WHO is small?'); await s.play('slam'); s.shake(12); await s.play('giggle'); await s.sizes([1.9, 1.6, 1.4, 1.2, 1], 60); await s.play('land'); },
  joke: async s => { await s.play('think'); s.say(one(JOKES), 7000); await s.wait(3200); await s.play('giggle'); },
  /* a falling star: catch it and you may wish for something */
  wish: async s => {
    const dir = s.pet.x < s.w / 2 ? 1 : -1, x = s.pet.x + dir * 40, y = s.ground.y; let got = false; s.set('stars'); const from = [x - dir * Math.min(s.w * .5, 420), Math.max(20, y - 380)], to = [x + dir * Math.min(s.w * .4, 320), Math.max(60, y - 160)];
    s.actor('star-alone', 6000, t => ({ x: lerp(from[0], to[0], t), y: lerp(from[1], to[1], t), fade: t > .92 ? (1 - t) * 12 : 1 }), { onclick: q => { got = true; s.burst(q.x, q.y, ['#fff', L2, L1], 30, 80); return true; } });
    for (let i = 0; i < 60 && !got; i++) await s.wait(100); if (!got) return; s.found(); s.world.things.drop(s.pet, THINGS.find(t => t.id === 'star'), { falls: true }); await s.play('hearts'); s.say(one(['Wish received. I put it at the top of the queue.', 'Granted. Allow three to five eons for delivery.']));
  },
  space: async s => { s.world.things.drop(s.pet, THINGS.find(t => t.id === 'star'), { falls: true }); await s.play('stars'); },
  wall: s => s.play('dizzy'),
  shroom: async s => { await s.play('eat'); s.used(); s.set('idle'); await s.sizes([1.25, 1, 1.25, 1, 1.25, 1.6, 1.25, 1.6, 1.25, 1.6], 90); s.shake(6); await s.play('slam'); await s.play('dance'); s.set('idle'); await s.sizes([1.25, 1.6, 1.25, 1, 1.25, 1], 90); await s.play('land'); },
  gift: async s => { await s.play('unwrap'); s.used(); await s.play('cheer'); },
};
