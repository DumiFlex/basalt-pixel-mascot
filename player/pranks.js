/* What they do to each other because of what they are like. Which of these somebody starts is in its pack (`pranks`), and so
   is how it takes it when it is done to him: `unmoved` doesn't move, `hide` can't be seen, `stomp` hits back.
   Nothing here knows who is who. `play` gets the stage of the one who starts it and the other one, or with `several` all
   the others, as guests. */
import { clamp, one } from './rules.js';
import { ease, el, hill, lerp, now, row } from './util.js';

const rnd = (a, b) => a + Math.random() * (b - a),
  has = (p, state) => !!p.pack.states[state],
  quick = p => p.pack.moves.chase || p.pack.moves.flee || p.pack.moves.run || p.pack.moves.walk,
  away = p => p.pack.moves.flee || p.pack.moves.run || p.pack.moves.walk,
  secs = (p, id) => p.pack.total(id) / p.pack.fps(id);
const beside = (p, q, k = 0.95) => (p.half + q.half) * k;
export const face = (p, q) => {
  p.dir = q.x < p.x ? -1 : 1;
};
/* it stands there and does something until the other one is ready */
export const until = (p, ok, most = 8000) => {
  const t0 = now();
  return p.every(() => ok() || now() - t0 > most);
};
export const shout = p => p.act(has(p, 'shout') ? 'shout' : 'hello', { rate: 1.3 });
/* goes after somebody who moves, until it is there or `stop` says so */
const after = (p, q, m, stop = () => false, k = 0.95) => {
  p.loop(m.id, { rate: m.rate });
  return p.each(n => {
    const d = q.x - p.x,
      gap = beside(p, q, k);
    if (stop() || Math.abs(d) <= gap + 1) return true;
    p.dir = Math.sign(d);
    p.x = clamp(p.x + p.dir * Math.min(Math.abs(d) - gap, m.speed * p.cell * Math.min(n, 4)), ...p.range());
    return p.x === p.range()[p.dir > 0 ? 1 : 0];
  });
};
/* one that is hit so hard that it flies, and gets up again */
export const flung = async (p, dir, force = 1) => {
  await p.fall(dir * 240 * force, -520 * force);
};

/* whoever else is there makes room between a and b, and watches */
export const aside = (s, a, b) => {
  const [x0, x1] = [s.ground.x0, s.ground.x1],
    ends = { '-1': a, 1: b },
    left = a - x0 > 60 * s.u,
    right = x1 - b > 60 * s.u;
  const all = s.invite(false),
    wide = all.reduce((n, g) => n + g.pet.half * 2.1, 0),
    /* a little air between them, where there is some to spare */
    air = all.length ? clamp(((left ? a - x0 : 0) + (right ? x1 - b : 0) - wide) / all.length, 0, 16 * s.u) : 0;
  for (const g of all.sort((p, q) => Math.abs(p.pet.x - (a + b) / 2) - Math.abs(q.pet.x - (a + b) / 2))) {
    s.crowd.add(g.pet);
    const p = g.pet,
      near = p.x < (a + b) / 2 ? -1 : 1,
      d = near < 0 ? (left ? -1 : right ? 1 : -1) : right ? 1 : left ? -1 : 1,
      to = clamp(ends[d] + d * (p.half + air), ...p.range());
    ends[d] = to + d * p.half * 1.05;
    g.do(async x => {
      await x.walk(to, 'run');
      x.dir = -d;
      x.loop(x.idle());
    });
    /* the scene can come its way later on: then it goes on, but not for somebody who only flies past */
    let since = 0;
    g.rest = async x => {
      const out = s.world.together.inMiddle(x);
      if (out === undefined) {
        since = 0;
        const to = s.eyes() - x.x; // its eyes follow what goes on
        if (Math.abs(to) > x.half) x.dir = Math.sign(to);
      } else if (!since) since = now();
      else if (now() - since > 500) {
        await x.walk(out);
        since = 0;
        x.dir = x.x < s.pet.x ? 1 : -1;
        x.loop(x.idle());
      }
    };
  }
};

/* the ways to take being chased. Each gets the stage, the one who chases, the guest and what to tell him */
const TAKES = {
  /* looks at him until he gives up */
  unmoved: async (s, p, g) => {
    const q = g.pet;
    g.do(async x => {
      face(x, p);
      x.loop(x.pick('unmoved'));
      await x.wait(20000);
    }, 100);
    await s._(after(p, q, quick(p)));
    await s._(shout(p));
    await s.wait(700);
    await s._(p.walk(p.x + (Math.sign(p.x - q.x) || 1) * 26 * s.u));
    face(p, q);
    await s._(p.act(has(p, 'snubbed') ? 'snubbed' : 'failed'));
  },
  /* isn't there, or so it looks */
  hide: async (s, p, g) => {
    const q = g.pet,
      d = Math.sign(q.x - p.x) || 1,
      id = q.pick('hide');
    let there = false;
    const gone = g.do(async x => {
      there = true;
      await x.play(id);
      await x.act('tickle');
    }, 14000);
    await until(p, () => there, 1500);
    await s.wait(500);
    const m = quick(p),
      [a, b] = p.range(),
      far = d > 0 ? b : a;
    await s._(p.stride(clamp(q.x + d * beside(p, q, 1.6), Math.min(a, far), Math.max(b, far)), m));
    p.loop(p.pick('thinking'));
    await s.wait(1100);
    p.dir = -d;
    await s.wait(900);
    await s._(gone);
    await s._(p.act('scared', { rate: 1.4 }));
  },
  /* has had enough, turns round, and hits the ground */
  stomp: async (s, p, g) => {
    const q = g.pet;
    await flight(s, p, g, 1);
    const id = q.pick('stomp');
    let hit = false;
    g.do(async x => {
      face(x, p);
      x.loop(id);
      await x.wait(secs(x, id) * 400);
      hit = true;
      if (!x.pack.quakes?.[id]) x.world.quake(x, Math.max(0.5, x.pack.heavy || 0)); // else the drawing does it by itself
      await x.wait(secs(x, id) * 600);
      await x.act('tickle');
    }, 100);
    p.loop(p.pick('scared'));
    await s._(until(p, () => hit, 2500));
    await s._(flung(p, Math.sign(p.x - q.x) || 1));
    await s._(p.act('failed'));
  },
  /* runs, and gets pecked */
  run: async (s, p, g) => {
    await flight(s, p, g, 2 + Math.round(Math.random()));
    if (!g.here) return;
    face(p, g.pet);
    g.do(x => x.act('scared', { rate: 1.3 }));
    await s._(p.act('kick', { rate: 1.4 }));
    await s._(p.act('done'));
  },
};
/* from one end to the other: at the end it jumps over whoever is after it */
async function flight(s, p, g, legs) {
  const q = g.pet,
    u = s.u;
  let run = true,
    d = Math.sign(q.x - p.x) || 1;
  const fled = g.do(async x => {
    const [a, b] = x.range();
    if (d > 0 ? b - x.x < 60 * u : x.x - a < 60 * u) {
      /* with its back to the wall */
      d = -d;
      x.loop(x.pick('scared'));
      await x.wait(350);
      await x.jump(x.ground, x.x + d * beside(x, p, 2.4), { high: p.high + 14 * u });
    }
    for (let i = 0; i < legs; i++) {
      const [c, e] = x.range(),
        to = (d > 0 ? e : c) - d * rnd(0, 40) * u;
      await x.stride(clamp(to, c, e), away(x));
      if (i === legs - 1) break;
      face(x, p);
      x.loop(x.pick('scared'));
      await until(x, () => Math.abs(p.x - x.x) < beside(x, p, 1.5), 2500);
      d = -d;
      await x.jump(x.ground, x.x + d * beside(x, p, 2.6), { high: p.high + 14 * u });
    }
    face(x, p);
    x.loop(x.pick('scared'));
  }, 16000);
  fled.then(() => (run = false));
  const m = quick(p);
  while (run && g.here) {
    await s._(after(p, q, m, () => !run || q.air, 1.15));
    if (!run) break;
    /* it is out of reach for a moment: nobody runs on the spot */
    p.loop(p.idle());
    await s._(until(p, () => !run || (!q.air && Math.abs(q.x - p.x) > beside(p, q, 1.3)), 1500));
  }
  if (g.here) await s._(after(p, q, m));
}
export const take = q => {
  const l = ['unmoved', 'hide', 'stomp'].filter(k => has(q, k));
  return l.length && (l[0] === 'unmoved' || Math.random() < 0.6) ? one(l) : 'run';
};

export const PRANKS = {
  /* runs after somebody for no reason at all */
  chase: {
    lead: p => !!p.pack.pranks?.chase,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      if (q.key !== p.key) await s._(g.do(x => x.jump(p.ground, x.x)));
      face(p, q);
      g.do(async x => {
        x.loop(x.idle());
        await x.wait(700);
        face(x, p);
      });
      await s._(shout(p));
      await s._(TAKES[take(q)](s, p, g));
      s.world.count(p, 'chased');
    },
  },
  /* creeps up to somebody who is asleep */
  wake: {
    lead: p => !!p.pack.pranks?.wake,
    sleepers: true,
    play: async (s, q) => {
      const p = s.pet;
      if (!q.asleep) {
        /* it finishes its jump first, and comes over */
        await s._(until(p, () => !q.air, 3000));
        if (q.key !== p.key) {
          let here = false;
          q.go(async () => {
            await q.jump(p.ground, q.x);
            here = true;
          }, 'group');
          await s._(until(p, () => here, 4000));
          if (!here) return;
        }
        q.sleep(); // you want to see it now
        await s.wait(2200);
      }
      const d = Math.sign(p.x - q.x) || 1,
        [a, b] = p.range(),
        side = q.x + d * beside(p, q) > b ? -1 : q.x + d * beside(p, q) < a ? 1 : d;
      const there = q.x + side * beside(p, q, 1.05);
      const far = q.x + side * (q.half + p.half * 2 + 50 * s.u);
      aside(s, Math.min(q.x - side * q.half, far), Math.max(q.x - side * q.half, far));
      await s._(p.walk(there + side * 45 * s.u));
      await s._(p.walk(there, 'sneak'));
      face(p, q);
      p.loop(p.idle());
      await s.wait(900);
      if (!q.asleep) return;
      const id = p.pick(has(p, 'shout') ? 'shout' : 'hello'),
        call = s.play(id);
      await s.wait(secs(p, id) * 350);
      const [g] = q.asleep ? s.invite(true, q) : [];
      if (!g) return;
      const own = take(q);
      const up = g.do(async x => {
        if (own === 'unmoved') {
          face(x, p);
          return x.act('unmoved');
        }
        await x.fall(-side * 40, -560);
        await x.act('waking', { rate: 1.3 });
        face(x, p);
        if (own !== 'stomp') return x.act('scared', { rate: 1.3 });
      }, 12000);
      await s._(call);
      if (own !== 'unmoved') p.loop(p.pick('tickle'));
      await s._(up);
      if (own === 'unmoved') await s._(p.act(has(p, 'snubbed') ? 'snubbed' : 'failed'));
      else if (own === 'stomp') await s._(TAKES.stomp(s, p, g));
      else await s._(p.stride(p.x + side * 60 * s.u, away(p)));
      s.world.count(p, 'honked');
    },
  },
  /* helps itself to what somebody else has caught */
  fish: {
    lead: p => !!p.pack.pranks?.fish,
    with: p => !!p.pack.fishes,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        F = q.pack.fishes,
        [g] = s.invite(true, q),
        [a, b] = q.range();
      if (!g) return;
      /* where the fish will hang; in the pack it is for somebody who looks to the right */
      const turns = q.pack.turn !== 'dir',
        dir = turns ? (q.x > (a + b) / 2 ? -1 : 1) : 1,
        side = Math.sign(F.at) * (turns ? dir : 1),
        reach = Math.abs(F.at) * u,
        room = reach + p.half * 2 + 70 * u,
        x0 = clamp(side > 0 ? Math.min(q.x, b - room) : Math.max(q.x, a + room), a, b);
      aside(s, Math.min(x0 - side * q.half, x0 + side * room), Math.max(x0 - side * q.half, x0 + side * room));
      let caught = false,
        gone = false;
      const fishing = g.do(async x => {
        if (x.key !== p.key) await x.jump(p.ground, x0);
        await x.walk(x0);
        x.dir = dir;
        for (const id of F.first) await x.play(id, { on: !!x.pack.chains?.[id] });
        caught = true;
        x.loop(x.pick('catch'));
        await until(x, () => gone, 9000);
        if (gone) await x.act('robbed');
        else await x.act('done');
      }, 30000);
      /* it looks the other way as long as anybody is watching */
      const lurk = clamp(x0 + side * (reach + 66 * u), ...p.range());
      await s._(p.walk(lurk));
      p.dir = side;
      p.loop(p.idle());
      const t0 = now();
      while (!caught && g.here && now() - t0 < 24000) {
        await s.wait(1300);
        if (caught) break;
        p.dir = Math.random() < 0.5 ? side : -side;
      }
      if (!caught) return;
      await s.wait(500);
      const spot = x0 + side * (reach + p.reach * 0.8);
      p.dir = -side;
      const creep = p.pack.moves.sneak || p.pack.moves.walk,
        sneaky = s.music('tiptoe', { loop: true, loud: 0.6 }),
        loud = s.mute([p]);
      await s._(p.stride(spot + side * 14 * u, creep));
      await s._(p.stride(spot, quick(p)));
      p.dir = -side;
      /* until it has a drawing for it, it just takes it */
      const own = has(p, 'snatch'),
        item = own ? F.item : 'fish',
        grab = own ? p.pick('snatch') : p.pick('take'),
        got = s.play(grab, { item });
      await s.wait(secs(p, grab) * 1000 * (p.pack.grabs ?? 0.45));
      gone = true;
      sneaky.stop(true); // spotted
      loud();
      await s._(got);
      const after = s.music('chase', { loop: true, loud: 0.65 });
      p.item = item;
      await s._(p.stride(p.room(clamp(p.x + side * 80 * u, ...p.range())), { ...p.pack.moves.carry, rate: 2 }));
      p.item = null;
      p.dir = -side;
      after.stop();
      await s._(own ? p.act('gobble', { item }) : p.act('full'));
      s.world.count(p, 'fishes');
      if (F.item !== 'fish') {
        g.do(x => (face(x, p), x.act('tickle')));
        await s._(p.act(own ? 'burn' : 'failed'));
      } else await s._(p.act('done'));
      await s._(fishing);
    },
  },
  /* slides across, and the others come after it */
  ice: {
    lead: p => !!slider(p),
    several: true,
    play: async (s, l) => {
      const p = s.pet,
        m = slider(p),
        [a, b] = p.range(),
        left = p.x - a < b - p.x,
        from = left ? a : b,
        wide = Math.min(b - a, 320 * s.u),
        d = left ? 1 : -1,
        to = from + d * wide,
        all = l.map(g => g.pet),
        waits = row(all, from, d, wide * 0.6),
        ends = row([p, ...all], to, -d, wide * 0.85);
      for (const g of l) g.pet.clumsy = false; // not before it is their turn
      const ready = l.map(g =>
        g.do(async x => {
          if (x.key !== p.key) await x.jump(p.ground, from);
          await x.walk(clamp(waits.get(x), ...x.range()), 'run');
          x.dir = d;
          x.loop(x.idle());
        }),
      );
      await s._(p.walk(from, 'run'));
      await s.all(ready);
      await s.wait(300);
      await s._(p.stride(to, m));
      face(p, l[0].pet);
      p.loop(p.pick('party'));
      const falls = Math.floor(Math.random() * l.length);
      await s.all(
        l.map(async (g, i) => {
          await s.wait(300 + i * 900);
          g.pet.clumsy = i === falls || Math.random() < 0.5; // somebody always does
          await g.do(async x => {
            await x.stride(clamp(ends.get(x), ...x.range()), x.pack.moves.run || x.pack.moves.walk);
            x.clumsy = false;
            face(x, p);
            x.loop(x.idle());
          }, 14000);
        }),
      );
      await s._(p.act('tickle'));
    },
  },
  /* sings until everybody has nodded off, and then wants applause */
  lullaby: {
    lead: p => !!p.pack.pranks?.lullaby,
    several: true,
    play: async (s, l) => {
      const p = s.pet;
      await s.gather(l);
      p.loop('song');
      const box = s.music('musicbox', { loop: true, loud: 0.65 }),
        choir = l.map(g => g.pet),
        loud = s.mute([p, ...choir]);
      box.slow(0.45, 1500 + l.length * 1100 + 2600);
      const all = l.map((g, i) =>
        g.do(async x => {
          face(x, p);
          x.loop(x.idle());
          await x.wait(rnd(1800, 2600) + i * 1100);
          x.loop(x.pick('asleep'));
        }),
      );
      await s.all(all);
      await s.wait(2600);
      box.stop();
      /* and they snore, two and two against each other, for as long as they are left alone */
      let beat = 0,
        asleep = true;
      s.every(700, () => {
        beat++;
        if (!asleep) return;
        for (const [i, q] of choir.entries())
          if (beat % 2 === i % 2)
            s.sound('snooze', { by: q, x: q.x, loud: 0.55, pitch: 2 ** (((q.pack.sounds?.tone ?? 57) - 57) / 24) });
      });
      await s._(p.act('done'));
      p.loop(p.idle());
      await s.wait(1300); // nobody claps
      loud();
      const id = p.pick(has(p, 'shout') ? 'shout' : 'hello'),
        call = s.play(id);
      await s.wait(secs(p, id) * 400);
      asleep = false;
      await s.all(
        l.map(g =>
          g.do(async x => {
            await x.fall(0, -rnd(380, 520));
            await x.act('waking', { rate: 1.3 });
            await x.act('party', { rate: 1.1 });
          }),
        ),
      );
      await s._(call);
      s.world.count(p, 'sung');
    },
  },
  /* one on top of the other, the heaviest at the bottom, like the animals from Bremen */
  tower: {
    lead: p => !!p.pack.pranks?.tower,
    several: true,
    play: async (s, l) => {
      const guest = p => l.find(g => g.pet === p),
        size = p => (p.pack.heavy || 0) * 1e4 + p.pack.body.w * p.pack.body.h,
        all = [s.pet, ...l.map(g => g.pet)].sort((a, b) => size(b) - size(a)),
        tell = (p, fn, most) => (p === s.pet ? s._(fn(p)) : guest(p).do(fn, most)),
        [base] = all,
        [a, b] = s.pet.range(),
        room = Math.min(150 * s.u, (b - a) / 2);
      await s.walk(clamp(s.pet.x, a + room, b - room), 'run'); // it will come down on both sides
      await s.gather(l);
      if (base !== s.pet) await s._(tell(base, x => x.walk(clamp(x.x, a + room, b - room))));
      face(base, all[1]);
      const mid = base.x,
        tops = [0];
      for (const p of all) tops.push(tops.at(-1) + (p.pack.body.h - (p.pack.body.over || 0)) * p.cell * 0.86);
      const floor = base.y;
      let sway = 0,
        t0 = now(),
        down = false;
      const lean = i => Math.sin((now() - t0) / 230) * sway * i * i * 2.2 * s.u;
      const holding = [];
      for (let i = 1; i < all.length; i++) {
        const p = all[i];
        if (floor - tops[i + 1] < 10 || (p !== s.pet && !guest(p).here)) break;
        let on = false;
        const stays = async x => {
          const xa = x.x,
            ya = x.y;
          face(x, base);
          x.air = true;
          x.on = '';
          x.loop(x.pick('leap'));
          await x.over(620, t => {
            x.x = lerp(xa, mid + lean(i), t);
            x.y = lerp(ya, floor - tops[i], t) - 40 * s.u * hill(t);
          });
          x.dir = base.dir;
          x.loop(i === all.length - 1 ? x.pick('party') : x.idle());
          on = true;
          await x.every(() => {
            x.x = mid + lean(i);
            return down;
          });
          await x.wait((all.length - i) * 40);
          const d = (i % 2 ? 1 : -1) * base.dir;
          await x.fall(d * (90 + 70 * i), -160 - 60 * i);
        };
        holding.push(tell(p, stays, 20000));
        const t = now();
        while (!on && now() - t < 1500) await s.wait(60);
        await s.wait(260);
      }
      const top = all[holding.length];
      s.burst(mid, floor - tops[holding.length + 1], ['#ffd45e', '#ff5f6d', '#6cc4ec'], 18, 70, s.u * 2);
      if (has(top, 'shout')) top.loop(top.pick('shout'));
      await s.wait(1500);
      if (base !== s.pet) guest(base).do(async x => x.loop(x.pick('scared')));
      else base.loop(base.pick('scared'));
      t0 = now();
      s.carry(1700, t => (sway = ease(t)));
      await s.wait(1750);
      down = true;
      await s.all(holding);
      for (const p of all) s.world.count(p, 'tower');
      await s.wait(400);
      await s.all(
        all.map(p =>
          tell(
            p,
            async x => {
              if (x !== base) await x.walk(x.room());
              await x.act('tickle', { rate: 1.2 });
            },
            9000,
          ),
        ),
      );
    },
  },
  /* somebody has a fire, and everybody sits down with him */
  campfire: {
    lead: p => !!p.pack.pranks?.campfire,
    several: true,
    play: async (s, l) => {
      const p = s.pet,
        { x1 } = s.ground;
      await s.walk(Math.min(p.x, x1 - p.half - 56 * s.u), 'run'); // room for the fire
      await s.gather(l, 52 * s.u);
      p.dir = 1;
      s.shade(0.4);
      const dim = s.glow(p.x + 13 * s.u, s.ground.y, 0.8);
      l.forEach((g, i) =>
        g.do(async x => {
          face(x, p);
          x.loop(x.pick('quiet'));
          await x.wait(5200 + i * 1500);
          x.loop(x.pick('asleep'));
        }),
      );
      const kid = s.little({ x: s.inside(p.x + 42 * s.u) });
      kid.rise();
      await s.play('marshmallow');
      p.loop('campfire');
      await s.wait(6500);
      s.shade(0);
      dim();
      await s.wait(900);
      await s.all(l.map(g => g.do(x => x.act('waking', { rate: 1.2 }))));
      for (const x of [p, ...l.map(g => g.pet)]) s.world.count(x, 'campfire');
    },
  },
};
function slider(p) {
  return Object.values(p.pack.moves).find(m => m.ice);
}

/* ---- what somebody leaves behind who slides ----
   It lies there until it has melted, and whoever walks over it may lose his feet. */
const MELTS = 24000;
export class Ice {
  constructor(world) {
    this.world = world;
    this.list = new Set();
  }
  lay(p) {
    if (this.world.still || p.roof || !p.on) return;
    const s = p.ground;
    let i = [...this.list].find(q => q.by === p && q.key === s.key && !q.shut);
    const x = p.x - s.x0;
    if (!i) {
      i = { by: p, key: s.key, a: x, b: x, seen: new Map(), el: el('div', 'pxm-extra pxm-ice', this.world.layer) };
      this.list.add(i);
    }
    i.a = clamp(Math.min(i.a, x - p.half * 0.7), 0, s.x1 - s.x0);
    i.b = clamp(Math.max(i.b, x + p.half * 0.7), 0, s.x1 - s.x0);
    i.t = now();
  }
  /* is there ice at x? */
  at(s, x) {
    return [...this.list].some(i => i.key === s.key && x > s.x0 + i.a && x < s.x0 + i.b);
  }
  /* what comes off it when somebody lands on it or slides over it */
  spray(p, n, d = 0) {
    const u = this.world.unit;
    for (let i = 0; i < n; i++) {
      const e = el('div', 'pxm-extra', this.world.layer),
        x = p.x + rnd(-0.5, 0.5) * p.half,
        dx = (d * rnd(6, 26) + rnd(-10, 10)) * u;
      e.style.cssText = `width:${u}px;height:${u}px;background:${one(['#f4fbff', '#bfe4f8', '#8fc3e6'])}`;
      e.animate(
        [
          { transform: `translate(${x}px,${p.y - u}px)` },
          { transform: `translate(${x + dx * 0.6}px,${p.y - rnd(5, 14) * u}px)`, easing: 'ease-in' },
          { transform: `translate(${x + dx}px,${p.y}px)`, opacity: 0 },
        ],
        { duration: rnd(320, 600), easing: 'ease-out' },
      ).onfinish = () => e.remove();
    }
  }
  /* does it slip here? Once at most on the same ice */
  under(p) {
    if (p.roof || p.item || !p.on || p.side || p.asleep) return false;
    for (const i of this.list) {
      const x = p.x - p.ground.x0;
      if (i.by === p || i.key !== p.key || p.clumsy === false || x < i.a + 6 || x > i.b - 6) continue;
      /* where on it that will be, or nowhere */
      if (!i.seen.has(p))
        i.seen.set(
          p,
          p.clumsy || Math.random() < 0.45 ? x + p.dir * rnd(8, Math.min(140 * this.world.unit, (i.b - i.a) * 0.5)) : null,
        );
      const at = i.seen.get(p);
      if (at === null || (at - x) * p.dir > 0) continue;
      i.seen.set(p, null);
      return true;
    }
    return false;
  }
  async slip(p) {
    const own = has(p, 'slip'),
      x0 = p.x,
      far = 40 * this.world.unit * p.dir;
    p.over(1000, t => {
      p.x = clamp(x0 + far * ease(t), ...p.range());
    });
    await p.act(own ? 'slip' : has(p, 'faint') ? 'faint' : 'failed', { rate: 1.1 });
    if (!own && has(p, 'faint')) await p.act('revive', { rate: 1.3 });
    this.world.count(p, 'slipped');
  }
  step(t) {
    const u = this.world.unit;
    for (const i of this.list) {
      const s = this.world.surface(i.key),
        age = t - i.t;
      if (age > 400) i.shut = true;
      if (!s || age > MELTS) {
        i.el.remove();
        this.list.delete(i);
        continue;
      }
      const st = i.el.style;
      st.width = Math.max(0, i.b - i.a) + 'px';
      st.height = 2 * u + 'px';
      st.transform = `translate(${Math.round(s.x0 + i.a)}px,${Math.round(s.y - u)}px)`;
      st.opacity = String(clamp((MELTS - age) / 3000, 0, 1));
    }
  }
}
