/* Bruno's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const rnd = n => Math.random() * n, arch = t => 4 * t * (1 - t), smooth = t => t * t * (3 - 2 * t);
const HIGH = 36;                                                                     // from the middle of a picture down to his feet

const SCENES = {
  /* word gets round that he is a good place to sit */
  flock: async s => {
    const p = s.pet, u = s.u, on = s.ground; await s.walk(s.inside(p.x, 80)); s.set('roof'); const x = p.x, k = -p.dir, seats = p.wears === 'plain' ? [[4, 26], [22, 24], [13, 27], [9, 36], [18, 35]] : [[2, 26], [22, 24], [7, 35], [17, 34], [12, 44]], tones = ['sand', 'cocoa', 'slate', 'rose', 'brown']; let off = 0;
    seats.forEach(async ([a, b], i) => { await s.wait(500 + i * 620); const side = i % 2 ? 1 : -1, from = [side > 0 ? s.w + 40 : -40, 60 + rnd(on.y * .4)], to = [x + k * a * u, on.y - (b + 5) * u], land = .28, gone = side * (260 + rnd(200)), T = 9000 - i * 620; await s.actor('bird', T, t => { const tt = off ? Math.min(1, (performance.now() - off) / 900) : 0; if (off) return { x: to[0] + gone * tt, y: to[1] - 300 * smooth(tt) - 30 * tt, flip: side > 0, fade: tt > .95 ? 0 : 1, o: { fly: 1 } }; const e = Math.min(1, t / land), q = 1 - (1 - e) ** 2; return { x: lerp(from[0], to[0], q), y: lerp(from[1], to[1], q) - 20 * arch(e), flip: side < 0, o: { fly: e < 1 ? 1 : 0 } }; }, { colour: tones[i] }); });
    await s.wait(5600); const n = s.play('sneeze'); await s.wait(1250); off = performance.now(); s.shake(4); await n; await s.play('oops');
  },
  /* the water rises. He does not mind */
  flood: async s => {
    const p = s.pet, u = s.u, on = s.ground, top = on.y - 9 * u; await s.walk((on.x0 + on.x1) / 2); s.set('stare'); const sea = s.box(0, s.h, s.w, s.h, `background:linear-gradient(#a9e0eacc 0 ${u}px,#5b9becb0 ${u}px ${4 * u}px,#3568b8b0);`); let level = s.h; const to = async (y, ms) => { const a = level; await s.carry(ms, t => { level = lerp(a, y, smooth(t)); sea.at(0, level); }); };
    await to(top, 2600); s.set('float'); const crew = [0, 1, 2].map(i => s.actor('swim', 7000, t => ({ x: lerp(-60, s.w + 60 + 52 * u, t) - i * 26 * u, y: top - 5 * u + 1.5 * Math.sin(t * 50 + i), flip: true }), { look: i })), a = p.x; await s.wait(600); await s.walk(on.x0 + 60, 'float'); await s.walk(on.x1 - 60, 'float'); await s.all(crew); await s.walk(a, 'float'); s.set('stare'); await to(s.h, 1800); sea.away(0); await s.play('giggle');
  },
  /* it rains yuzus, and one of them is made of gold */
  rain: async s => {
    const p = s.pet, on = s.ground; s.set('stare'); let got = null; const n = 14, gold = 5 + rnd(6) | 0;
    for (let i = 0; i < n && !got; i++) { const x = 40 + rnd(s.w - 80), spin = rnd(6) - 3; s.actor('yuzu', i === gold ? 3800 : 2600, t => ({ x, y: lerp(-20, on.y - 6, t), turn: Math.round(spin * t / (Math.PI / 2)) * Math.PI / 2, fade: Math.min(1, (1 - t) * 12) }), { gold: i === gold, onclick: at => { if (i === gold) got = at; return true; } }); await s.wait(330); } for (let i = 0; i < 24 && !got; i++) await s.wait(150);
    if (!got) { await s.play('chew'); return; } s.found(); s.burst(got.x, got.y, ['#ffc94d', '#fff3c4', '#ffb02e'], 22, 90); await s.play('party');
  },
  /* he drives up, and the bird dances until he drives home */
  cruise: async s => {
    const p = s.pet, u = s.u, on = s.ground, x = p.x; if (s.still || on.x0 > 30 || on.x1 < s.w - 30) { await s.play('pullup'); return; }
    await s.duck(); s.show(s.w + 90 * u, on.y); p.dir = -1; s.set('cruise'); await s.carry(Math.max(1600, (s.w - x) * 4), t => { p.x = lerp(s.w + 90 * u, x, 1 - (1 - t) ** 2); }); s.land(on, x); await s.play('pullup', { item: 'here' });
  },
  /* every step shakes the window, and then it is only a little one */
  ripple: async s => { const r = s.play('ripple'); for (const [i, n] of [14, 20, 20, 18, 16, 16, 16].entries()) { await s.wait(n / 16 * 1000); s.shake(i < 5 ? 3 + i : 2); } await r; s.say('He is teething.', 3000); },
  wall: async s => { s.say('Good wall.', 3000); await s.play('idle', { cycles: 2 }); await s.play('hearts'); },
  space: async s => { s.say('He was up there too.', 4000); await s.play('ride'); },
};
