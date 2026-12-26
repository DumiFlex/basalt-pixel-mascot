/* Gus's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const rnd = n => Math.random() * n, arch = t => 4 * t * (1 - t), smooth = t => t * t * (3 - 2 * t), upTo = (a, b, t) => smooth(Math.min(1, Math.max(0, (t - a) / (b - a))));
const HIGH = 36;                                                                     // from the middle of a picture down to his feet

const SCENES = {
  /* he likes your pointer. It is his now */
  thief: async s => {
    const p = s.pet, on = s.ground, q = s.world.look, at = s.inside(q ? q.x : p.x + s.side(160) * 160, 50); s.set('stare'); await s.wait(500); await s.walk(at + Math.sign(p.x - at) * Math.min(60, Math.abs(p.x - at))); await s.walk(at, 'sneak'); await s.play('snap'); s.found();
    const left = at - on.x0 > on.x1 - at, far = left ? Math.max(on.x0 + 50, at - 230) : Math.min(on.x1 - 50, at + 230); await s.walk(far, 'mine'); await s.play('mine'); s.say('That one was a copy. Yours is boring.', 4000); await s.play('honk');
  },
  /* wild geese fly past, and he thinks he is one of them */
  migrate: async s => {
    const p = s.pet, u = s.u, on = s.ground, back = p.x, y = Math.max(80, on.y * .32), T = 6000, V = [[0, 0], [1, -1], [1, 1], [2, -2], [2, 2]];
    V.forEach(([a, b], i) => s.actor('fly', T, t => ({ x: s.w + 80 - (s.w + 460) * t + a * 30 * u, y: y + b * 13 * u + 5 * Math.sin(t * 20 + i) }), { colour: i ? 'grey' : 'brown', outfit: 'plain' }, .5));
    p.dir = -1; s.set('stare'); await s.wait(1300); await s.play('flap'); await s.walk(s.inside(p.x - 220, 40), 'run'); const x0 = p.x, y0 = p.y; s.show(x0, y0); s.set('fly'); await s.carry(1900, t => { p.x = lerp(x0, -90, t); p.y = lerp(y0, y, smooth(t)); }); s.hide(); await s.wait(1300);
    s.show(s.w + 90, y); p.dir = -1; s.set('glide'); await s.carry(Math.max(1500, (s.w - back) * 3), t => { p.x = lerp(s.w + 90, back, t); p.y = lerp(y, on.y, smooth(t)); }); s.land(on, back); await s.play('land'); s.say('Wrong flock.', 3500); await s.play('proud');
  },
  /* five goslings, one conductor and hardly any talent */
  choir: async s => {
    const p = s.pet, u = s.u, on = s.ground; await s.walk(lerp(on.x0, on.x1, .7)); p.dir = -1; s.set('idle'); const crew = [], here = [];
    for (let i = 0; i < 5; i++) { const x = p.x - 52 * u - i * 17 * u; if (x < on.x0 + 8 * u) break; const l = s.little({ look: i, x }); l.dir = 1; crew.push(l); here.push(l.rise().then(() => { l.dir = 1; })); await s.wait(160); } await s.all(here);
    const honk = (l, i) => { l.play('happy'); s.bit(l.x, on.y - 16 * u, { text: 'honk', color: ['#ffd166', '#8fdc95', '#ff9db0', '#8fd6ff', '#d6c6ff'][i % 5], size: 13, to: [[0, -14, 1], [0, -30, 0]], ms: 900 }); };
    s.set('flap'); for (let n = 0; n < 2; n++) for (let i = 0; i < crew.length; i++) { honk(crew[n ? crew.length - 1 - i : i], i); await s.wait(260); } await s.wait(400); crew.forEach(honk); await s.wait(700);
    const solo = s.play('honk'); await s.wait(520); s.shake(6); crew.forEach((l, i) => l.jump(s.inside(l.x - (16 + i * 7) * u, 8), 0, 24).then(() => { l.dir = 1; })); await solo; await s.play('proud');
  },
  /* one of his feathers comes down. Catch it */
  feather: async s => {
    const p = s.pet, u = s.u, sway = t => 46 * Math.sin(t * 16) * (1 - upTo(.6, .9, t)), x = s.inside(p.x + s.side(120) * 110, 60), top = p.view.y0 - 20, low = s.floor(x, s.ground.y - 4) - 3 * u; s.set('preen'); let got = null;
    /* it comes down in curves, and lies flat where it lands */
    await s.actor('feather', 8000, t => { const down = Math.min(1, t / .9), flat = upTo(.8, .9, t); return { x: x + sway(t), y: lerp(top, low, down), turn: lerp(.7 * Math.cos(t * 16), Math.PI / 2, flat), fade: Math.min(1, (1 - t) * 14) }; }, { ...p.player.dress, onclick: at => { got = at; return true; } });
    if (!got) { await s.play('sulk'); return; } s.found(); s.burst(got.x, got.y, [...kit.coat(p.player.dress).slice(1), '#ffd166'], 16, 60, 5); s.say('You can keep it. I have hundreds.', 4000); await s.play('hearts');
  },
  /* he picks a fight with the side of the window */
  wall: async s => { s.pet.dir = s.pet.x < s.w / 2 ? -1 : 1; await s.play('dizzy'); await s.play('snap'); await s.play('honk'); },
  space: async s => { s.say('Houston, honk.', 3500); await s.play('dizzy'); await s.play('proud'); },
  /* somebody rolled an egg over */
  clutch: async s => { const p = s.pet, u = s.u; await s.play('golden'); const l = s.little({ look: rnd(5) | 0, x: s.inside(p.x - p.dir * 26 * u), below: true }); l.dir = p.dir; await s._(l.rise()); await s._(l.play('happy', 2)); await s.play('hearts'); },
};
