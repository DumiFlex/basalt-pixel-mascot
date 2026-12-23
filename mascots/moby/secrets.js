/* Moby's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const rnd = n => Math.random() * n, smooth = t => t * t * (3 - 2 * t);
const HIGH = 36;                                                                     // from the middle of a picture down to his belly
const DROPS = ['#8fd6ff', '#5b9bec', '#fff'];

const SCENES = {
  /* he sings every night, and nobody ever answers. Tonight somebody does */
  lonely: async s => {
    const p = s.pet, u = s.u, on = s.ground, note = (x, y, big) => s.bit(x, y, { text: '♪', color: big ? '#b9c6ff' : '#8fd6ff', size: big ? 30 : 15, to: [[-10, -26, 1], [6, -60, 0]], ms: 1500 });
    await s.walk(s.inside(p.x, 60)); s.shade(.35); await s.play('song'); s.set('stare'); await s.wait(1300); await s.play('song'); s.set('sink'); await s.wait(2400);
    const T = 9500, y = Math.max(30 * u, on.y - 158 * u), big = s.actor('song', T, t => ({ x: lerp(s.w + 210 * u, -210 * u, t), y: y + 8 * Math.sin(t * 9), fade: .5 * Math.min(1, t * 6, (1 - t) * 6) }), { colour: 'abyss', outfit: 'plain' }, 3.4);
    await s.wait(T * .34); s.shake(4); for (let i = 0; i < 4; i++) { note(s.w * (.62 - i * .1), y + 20 * u, true); await s.wait(260); } s.set('knock'); await s.wait(900); const mine = s.play('song'); for (let i = 0; i < 3; i++) { note(p.x + p.dir * 24 * u, on.y - 26 * u); await s.wait(420); } await mine; await big; s.shade(0); await s.play('hearts');
  },
  /* he is never there when Captain Tide flies past */
  tide: async s => {
    const p = s.pet, u = s.u, on = s.ground, back = p.x, y = Math.max(70, on.y * .45); s.set('stare'); await s.wait(700); s.say('Excuse me. I have to do something.', 2500); await s.wait(1600); await s.duck(); await s.wait(900);
    const T = 2600; let at = null; s.every(70, () => { if (at) s.bit(at.x + 30 * u, at.y + rnd(16 * u), { color: DROPS[rnd(3) | 0], size: 5, to: [[40, 70, 0]], ms: 700 }); }); await s.actor('hero', T, t => (at = { x: lerp(s.w + 80, -120, t), y: y - 60 * Math.sin(t * Math.PI), turn: .12 * Math.cos(t * Math.PI) }), { colour: p.colour, outfit: 'plain' }); at = null;
    await s.wait(1000); await s.rise(); await s.walk(back); s.set('peek'); s.say('Did I miss anything?', 4000); await s.wait(2600);
  },
  /* pop every bubble before they get away */
  pop: async s => {
    const p = s.pet, u = s.u, on = s.ground, n = 6; let hits = 0; await s.walk(s.inside(p.x, 110)); const x0 = p.x + p.dir * 24 * u, all = [], air = s.play('bubbles');
    for (let i = 0; i < n; i++) { await s.wait(420); const dx = (rnd(2) - 1) * 130, r = i % 3; all.push(s.actor('bubble' + r, 7500, t => ({ x: s.inside(x0 + dx * smooth(t) + 12 * Math.sin(t * 14 + i), 24), y: on.y - 14 * u - (on.y + 20) * t * .96, fade: Math.min(1, t * 14, (1 - t) * 10) }), { onclick: at => { hits++; s.burst(at.x, at.y, DROPS, 9, 34, 4); return true; } })); }
    await air; s.set('stare'); await s.all(all); if (hits < n) { s.say(hits ? `${hits} of ${n}. The rest got away.` : 'Those were my best bubbles.', 3500); await s.play('sink'); return; }
    s.found(); s.say('All of them. I am a little bit proud.', 4000); await s.play('proud');
  },
  wall: async s => { s.pet.dir = s.pet.x < s.w / 2 ? -1 : 1; await s.play('dizzy'); s.say('There is glass here. There is always glass.', 3500); await s.play('knock'); },
  space: async s => { s.say('It is just like the sea. But nobody has shrimp.', 4000); await s.play('starry'); await s.play('balloon'); },
};
