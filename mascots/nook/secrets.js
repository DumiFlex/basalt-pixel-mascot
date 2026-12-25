/* Nook's secrets that need more than one animation. Each gets the stage described in player/scene.js; u is one drawn pixel. */
/* once the drawing is at that frame */
const until = async (s, f) => { while (s.pet.player.f < f) await s.wait(30); };

const SCENES = {
  /* it is dark out there, and everybody who is awake looks at the light */
  lighthouse: async s => {
    s.shade(.45); const l = s.invite(); for (const g of l) g.do(async x => { await x.wait(1600 + Math.random() * 900); x.dir = x.x < s.pet.x ? 1 : -1; await x.act('meet'); x.loop(x.idle()); }, 12000);
    const show = s.play('lighthouse'); await until(s, 152); s.shade(0); await show;
  },
  /* the wolf blows, and everybody goes except the one he is blowing at */
  bigbad: async s => {
    const p = s.pet, u = s.u, on = s.ground, side = p.dir; // the wolf comes from where he looks, and the wind goes the other way
    const l = s.invite(), show = s.play('bigbad');
    const gust = (far, ms) => { for (const g of l) { const q = g.pet; if (q.key !== p.key || (q.x - p.x) * side > 0) continue; g.do(async x => { const a = x.x, b = x.pack.heavy > .9 ? a : Math.min(on.x1 - x.half, Math.max(on.x0 + x.half, a - side * far * u)); x.dir = side; x.loop(x.pick('scared')); await x.over(ms, t => { x.x = a + (b - a) * t * (2 - t); }); x.loop(x.idle()); }, 6000); }
      for (let i = 0; i < 16; i++) s.bit(p.x - side * (p.half + 4 * u), p.y - (4 + Math.random() * 40) * u, { color: i % 3 ? '#cdd8ff' : '#7fbf5a', size: 2 * u, delay: i * 70, to: [[-side * (90 + Math.random() * 90) * u, (Math.random() * 20 - 14) * u, 0]], ms: 900 }); };
    await until(s, 66); gust(26, 1700); await until(s, 118); gust(48, 2000); await until(s, 160); s.shake(4); s.react('laugh'); await show;
  },
  /* the lines on the ground stay where they are, so the house goes exactly as fast as they pass */
  train: async s => {
    const p = s.pet, on = s.ground, far = 148 * 3 * .8 * p.cell, m = p.half + 60 * s.u, [a, b] = p.range(), round = on.x1 - on.x0 > s.w * .85, look = p.dir, left = look < 0 ? p.x - a : b - p.x, back = look < 0 ? b - p.x : p.x - a;
    if (!round && left < far && back > left) p.dir = -look; const d = p.dir, x0 = p.x, off = s.danger(() => p.x, p.half * 1.1), show = s.play('train'); await until(s, 40);
    if (round || Math.max(left, back) >= far) await s.carry(148 / 16 * 1000, t => { let x = x0 + d * far * t; if (round) { const w = on.x1 - on.x0 + 2 * m, z = on.x0 - m; x = z + ((((x - z) % w) + w) % w); } p.x = x; s.rides?.(); });
    off(); const [c, e] = p.range(); if (p.x < c || p.x > e) await show, await s.walk(Math.max(c, Math.min(e, p.x))); else await show;
  },
  wall: async s => { const p = s.pet, u = s.u; p.dir = p.x < s.w / 2 ? -1 : 1; s.shake(6); s.burst(p.x + p.dir * p.half, p.y - 20 * u, ['#c98f56', '#8b8483', '#ffffff'], 18, 60, 2 * u); await s.play('dizzy'); s.say('Semi-detached. Very sought after.', 3500); await s.play('hammer'); },
  space: async s => { s.say('Lovely view up there. Terrible heating.', 4000); await s.play('sneeze'); s.say('And no neighbours at all.', 3000); await s.play('blinds'); },
};
