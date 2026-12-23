/* Brick's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
const rnd = n => Math.random() * n, smooth = t => t * t * (3 - 2 * t);
const HIGH = 42;                                                                     // from the middle of a picture down to his feet, in drawn pixels
const DUST = ['#f2a283', '#d97757', '#b4553a'];
/* the other one, when he is here and has nothing to do */
const other = (s, id) => { const q = s.world.together.others(s.pet, true).find(x => x.pack.id === id); return q && s.invite(true, q)[0]; };

const SCENES = {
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
