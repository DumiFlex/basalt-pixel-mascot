/* An easter egg can take another turn: somebody else walks into it and steals the show, and the end belongs to both.
     for      which easter eggs it can happen to, as 'mascot:easter egg'; none: any that is one drawing on one spot
     by       who can do it, a test on the other one
     nice     nobody minds afterwards
     play     s is the stage of the one whose easter egg it is, g the one who walks in, id the drawing that belongs to it
   The easter egg counts as found all the same. */
import { clamp, one } from './rules.js';
import { ease, hill, lerp, now } from './util.js';
import { hop, sketch, until } from './plays.js';

const rnd = (a, b) => a + Math.random() * (b - a),
  has = (p, state) => !!p.pack.states[state],
  can = (p, anim) => !!p.pack.anims[anim],
  shout = p => p.act(has(p, 'shout') ? 'shout' : 'hello', { rate: 1.3 }),
  sulk = p => p.act(has(p, 'snubbed') ? 'snubbed' : 'failed'),
  quick = p => p.pack.moves.flee || p.pack.moves.run || p.pack.moves.walk,
  face = (p, q) => {
    p.dir = q.x < p.x ? -1 : 1;
  },
  near = (p, q, k = 1) => (p.half + q.half) * k,
  secs = (p, id) => p.pack.total(id) / p.pack.fps(id);
/* where its mouth is */
const mouth = p => {
  const [x, y] = p.pack.mouth || [p.pack.body.w * 0.4, p.pack.body.h * 0.5];
  return [p.x + p.dir * x * p.cell, p.y - y * p.cell];
};
/* a free spot at one side of somebody: the side q comes from, unless there is no room */
const beside = (p, q, far) => {
  const [a, b] = p.range();
  let d = q.x < p.x ? -1 : 1;
  if (d > 0 ? p.x + far > b : p.x - far < a) d = -d;
  return [d, clamp(p.x + d * far, ...q.range())];
};
/* gets there, whatever stands in the way */
const over = async (x, s, to, kind = 'run') => {
  if (x.key !== s.pet.key) return x.jump(s.ground, to);
  if (Math.sign(to - s.pet.x) !== Math.sign(x.x - s.pet.x)) return x.jump(s.ground, to, { high: s.pet.high + 14 * s.u });
  return x.walk(to, kind);
};
/* a steady stream of drops from one to the other */
const spray = (s, from, to, ms, colours = ['#8fd8ff', '#5bb6f2', '#d8f3ff']) => {
  const t0 = now();
  let last = 0;
  s.tick(t => {
    if (t - last < 34) return t - t0 < ms;
    last = t;
    const [x, y] = from(),
      [a, b] = to(),
      dx = a - x + rnd(-14, 14) * s.u,
      dy = b - y;
    s.bit(x, y, {
      color: one(colours),
      size: 2 * s.u,
      ms: 620,
      to: [
        [dx * 0.3, Math.min(0, dy) - 16 * s.u],
        [dx * 0.7, Math.min(0, dy) - 14 * s.u],
        [dx, dy, 0.8],
      ],
    });
    return t - t0 < ms;
  });
};
const steam = (s, p, n = 16) => {
  for (let i = 0; i < n; i++)
    s.bit(p.x + rnd(-1, 1) * p.half, p.y - rnd(0, 0.5) * p.high, {
      color: one(['#ffffff', '#dfe6ee', '#c3ccd6']),
      size: rnd(3, 6) * s.u,
      delay: rnd(0, 900),
      ms: rnd(700, 1300),
      to: [[rnd(-10, 10) * s.u, -rnd(20, 44) * s.u, 0]],
    });
};
const K = { o: '#241822', s: '#dfe6ef', S: '#a9b6c6', g: '#f2b03a', r: '#c8433c' };
const SWORD = sketch(
  K,
  '..o..',
  '.ogo.',
  '.oro.',
  'ogggo',
  '.oso.',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
);
const DRAWN = sketch(
  K,
  '..o..',
  '.oso.',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  '.osSo',
  'ogggo',
  '.oro.',
  '.ogo.',
  '..o..',
);
const PLATE = sketch(
  { o: '#241822', w: '#f4f1ea', d: '#c9c2b6', y: '#f2c14e', Y: '#d99a2b', r: '#d8483f' },
  '......rryyrr......',
  '....yyYyyyYyyy....',
  '...yyyyYyyyYyyy...',
  'owwwwwwwwwwwwwwwwo',
  '.oddddddddddddddo.',
  '...oooooooooooo...',
);
const GLOVE = sketch(
  { o: '#5a3411', g: '#ffc53d', G: '#d98f1f', r: '#ff5f6d', b: '#5bb6f2', v: '#b58cff' },
  '.oooo.',
  'ogrgbo',
  'ogggvo',
  'ogGggo',
  '.oooo.',
);

export const TWISTS = {
  /* the light follows whoever is more interesting */
  spotlight: {
    nice: true,
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        W = Math.max(p.half, q.half) * 3,
        H = Math.min(s.ground.y, Math.max(p.high, q.high) * 2.6),
        y = s.ground.y;
      s.shade(0.4);
      const cone = s.box(
          0,
          0,
          W,
          H,
          'background:linear-gradient(#fff6c800,#fff6c84d);clip-path:polygon(42% 0,58% 0,100% 96%,92% 100%,8% 100%,0 96%);transform-origin:50% 0',
        ),
        light = { x: p.x };
      let on = () => p.x;
      s.tick(() => {
        light.x += (on() - light.x) * 0.14;
        cone.at(light.x - W / 2, y - H);
        return true;
      });
      s.set(id);
      await s.wait(Math.min(3200, secs(p, id) * 450));
      const [d, to] = beside(p, q, near(p, q, 1.5));
      await s._(
        g.do(async x => {
          await over(x, s, to, 'walk');
          x.dir = -d;
          await x.act('hello', { rate: 1.3 });
        }),
      );
      on = () => q.x;
      await s.wait(350);
      g.do(x => x.loop(x.pick('party')));
      await s.wait(900);
      p.dir = d;
      await s.play(p.pick('scared'), { rate: 1.3 });
      /* he goes where the light is, and the light goes where the other one is */
      for (let i = 0; i < 2; i++) {
        const was = q.x;
        await s.walk(clamp(was - (i % 2 ? -d : d) * near(p, q, 0.75), ...p.range()), 'run');
        s.set(p.pick('done'));
        await s.wait(420);
        const e = i % 2 ? d : -d,
          [a, b] = q.range(),
          far = clamp(p.x + e * near(p, q, 1.5), a, b);
        await s._(
          g.do(async x => {
            await x.jump(s.ground, far, { high: p.high + 16 * u });
            x.dir = -e;
            x.loop(x.pick('party'));
          }),
        );
        s.set(p.idle());
        await s.wait(650);
        face(p, q);
      }
      const e = Math.sign(q.x - p.x) || 1;
      if (s.world.together.mood(p, q) > -3 && Math.random() < 0.6) {
        /* there is room for two */
        await s.walk(clamp(q.x - e * near(p, q, 0.9), ...p.range()), 'run');
        on = () => (p.x + q.x) / 2;
        p.dir = -e;
        await s.wait(300);
        s.burst(light.x, y - H * 0.6, ['#ffd45e', '#ffffff', '#ff9ec4'], 24, 100, 2 * u);
        await s.all([s.play(p.pick('done')), g.do(x => x.act('done'))]);
        s.world.together.bond(p, q, 2);
        return;
      }
      s.world.together.bond(p, q, -1);
      await s.walk(clamp(q.x - e * near(p, q, 0.6), ...p.range()), 'run');
      const off = g.do(async x => {
        x.dir = -e;
        await x.fall(e * 320, -320);
        await sulk(x);
      });
      await s.walk(q.x - e * near(p, q, 0.7), 'run');
      on = () => p.x;
      await s.all([s.play(p.pick('done')), off]);
    },
  },
  /* somebody else pulls it out, at the first try */
  sword: {
    for: ['cobble:sword'],
    play: async (s, g) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        y0 = () => p.y - (p.pack.body.h - (p.pack.body.over || 0)) * p.cell * 0.92;
      s.set('sword', { rate: 1.1 });
      await s.wait((secs(p, 'sword') * 1000 * 0.3) / 1.1);
      p.costume(p.pack.bald);
      s.set(p.idle());
      const sword = s.prop(SWORD, p.x, y0(), 'pxm-front');
      let hold = () => [p.x, y0()];
      s.tick(() => {
        if (hold) sword.at(...hold());
        return !!hold;
      });
      /* he tries it himself first */
      for (let i = 0; i < 2; i++) {
        s.set(p.pick('failed'));
        await s.carry(500, t => {
          const [x, y] = [p.x, y0()];
          hold = () => [x + Math.sin(t * 25) * u, y];
        });
        hold = () => [p.x, y0()];
        s.set(p.idle());
        await s.wait(400);
      }
      const [d, to] = beside(p, q, near(p, q, 1.25));
      await s._(
        g.do(async x => {
          await over(x, s, to, 'walk');
          x.dir = -d;
          await x.act('thinking');
          await hop(x, p.x + d * near(p, q, 0.72), s.ground.y - p.high * 0.35, 14 * u, 420);
        }, 14000),
      );
      s.set(p.pick('scared'));
      /* plop */
      sword.away(0);
      const mine = s.prop(DRAWN, ...mouth(q), 'pxm-front');
      s.tick(() => {
        if (!mine.el.isConnected) return false;
        const [x, y] = mouth(q);
        mine.at(x + q.dir * 2 * u, y + 5 * u);
        return true;
      });
      s.burst(p.x, y0() - 8 * u, ['#ffe08a', '#ffffff', '#ffc53d'], 26, 110, 2 * u);
      p.costume();
      const lands = g.do(async x => {
        await hop(x, clamp(to, ...x.range()), s.ground.y, 26 * u, 520);
        x.land(s.ground, x.x);
        x.dir = -d;
        await x.act('done');
      });
      await s._(lands);
      p.dir = d;
      await s.play(p.pick('scared'), { rate: 1.2 }); // that was his
      const [a, b] = q.range(),
        end = d > 0 ? b : a;
      const gone = g.do(async x => {
        x.dir = d;
        await x.stride(end, quick(x));
        x.dir = -d;
        await x.act('tickle');
      });
      if (Math.abs(end - q.x) > 60 * u) await s.walk(clamp(end - d * near(p, q, 1.3), ...p.range()), 'run');
      await s._(gone);
      mine.away(500);
      await s.play(p.pick('failed'));
    },
  },
  /* what he pulls out of the hat is no rabbit */
  hat: {
    for: ['rollo:magic'],
    by: q => (q.pack.heavy || 0) < 1,
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u;
      await s.walk(s.inside(p.x, 150));
      p.dir = -1;
      const hat = p.x - 24.5 * u,
        lip = s.ground.y - 9 * u;
      s.set('egg-magic');
      await s.wait(1500);
      const into = g.do(async x => {
        await over(x, s, clamp(hat - x.half - 26 * u, ...x.range()));
        face(x, p);
        await x.act('thinking', { rate: 1.6 });
        x.dir = 1;
        x.air = true;
        x.on = '';
        const x0 = x.x;
        x.loop(x.pick('leap'));
        await x.over(620, t => {
          x.x = lerp(x0, hat, t);
          x.y = lerp(s.ground.y, lip, t) - 46 * u * hill(t);
          x.size = 1 - 0.85 * ease(Math.max(0, t * 2 - 1));
        });
        x.gone = true;
      }, 14000);
      await s._(into);
      if (!q.gone) return;
      for (let i = 0; i < 8; i++)
        s.bit(hat, lip, { color: '#ffffff', size: 2 * u, delay: i * 30, to: [[rnd(-14, 14) * u, -rnd(8, 24) * u, 0]] });
      await s.wait(1700);
      /* here it comes, and it takes the applause as well */
      const out = g.do(async x => {
        x.gone = false;
        x.dir = -1;
        x.loop(x.pick('party'));
        await x.over(900, t => {
          x.x = hat;
          x.size = 0.15 + 0.85 * ease(t);
          x.y = lip - 6 * u * ease(t);
        });
        await x.over(1300, () => {});
        const x1 = clamp(hat - x.half * 1.3 - 14 * u, ...x.range());
        await hop(x, x1, s.ground.y, 22 * u, 480);
        x.land(s.ground, x1);
        x.size = 1;
        await x.act('done');
      }, 12000);
      s.burst(hat, lip - 10 * u, ['#ffd45e', '#ff9ec4', '#7fd46a', '#ffffff'], 30, 120, 2 * u);
      await s.play(p.pick('scared'));
      await s._(out);
      await s.play('stuck-shrug');
    },
  },
  /* so calm, until somebody can't stand it */
  zen: {
    for: ['bruno:zen', 'cobble:quantize'],
    by: q => has(q, 'shout'),
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        [d, to] = beside(p, q, near(p, q, 1.5));
      s.set(id);
      const comes = g.do(async x => {
        await over(x, s, to, 'walk');
        x.dir = -d;
        x.loop(x.pick('quiet'));
      });
      await s.wait(secs(p, id) * 1000 * 0.5);
      await s._(comes);
      await s.wait(500);
      const honk = g.do(shout);
      await s.wait(420);
      p.dir = d;
      await s._(p.fall(0, -260));
      s.quake(0.35);
      await s._(honk);
      if (has(p, 'unmoved')) await s.play(p.pick('unmoved'));
      else await s.play(p.pick('waking'));
      await s._(
        g.do(async x => {
          await x.act('scared');
          x.dir = d;
          await x.walk(clamp(x.x + d * 90 * s.u, ...x.range()), 'run');
        }),
      );
    },
  },
  /* a dance for two. One of them is no swan */
  ballet: {
    for: ['gus:ballet'],
    by: q => can(q, 'steal-ballet'),
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        [d, to] = beside(p, q, near(p, q, 1.35));
      s.set(id);
      await s.wait(1700);
      const ms = secs(q, 'steal-ballet') * 1000;
      const dance = g.do(async x => {
        await over(x, s, to, 'walk');
        x.dir = -d;
        await x.act('hello', { rate: 1.4 });
        await x.play('steal-ballet');
      }, 24000);
      await s.wait(3600);
      p.dir = d;
      s.set(id);
      await s.wait(ms * 0.55);
      /* round each other, as in the theatre */
      const c = (p.x + q.x) / 2,
        r = Math.abs(p.x - q.x) / 2;
      s.carry(1800, t => {
        p.x = clamp(c - d * r * Math.cos(Math.PI * ease(t)), ...p.range());
        q.x = clamp(c + d * r * Math.cos(Math.PI * ease(t)), ...q.range());
      });
      await s._(dance);
      face(p, q);
      s.set(p.pick('done'));
      /* and the big leap at the end */
      await s._(
        g.do(async x => {
          const back = Math.sign(x.x - p.x) || 1;
          await x.walk(clamp(p.x + back * near(p, q, 2), ...x.range()));
          await hop(x, p.x, s.ground.y, 60 * u, 760);
          x.land(s.ground, x.x);
        }),
      );
      s.quake(0.6);
      const up = s.play(p.pick(has(p, 'flat') ? 'flat' : 'faint'));
      await s._(
        g.do(async x => {
          await x.act('scared');
          const back = x.x > (x.range()[0] + x.range()[1]) / 2 ? -1 : 1;
          await x.walk(clamp(p.x + back * near(p, q, 1.2), ...x.range()));
          face(x, p);
        }),
      );
      await up;
      if (has(p, 'revive')) await s.play(p.pick('revive'));
    },
  },
  /* that is not how a mirror works */
  mirror: {
    for: ['gus:mirror'],
    by: q => can(q, 'steal-mirror'),
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        far = near(p, q, 1) + 30 * u,
        [a, b] = p.range();
      if (p.x - far < a) await s.walk(clamp(a + far, a, b));
      p.dir = -1;
      s.set(id);
      await s._(
        g.do(async x => {
          await over(x, s, clamp(p.x - far, ...x.range()), 'walk');
          x.dir = 1;
          x.loop(x.pick('quiet'));
        }),
      );
      await s.wait(900);
      /* whatever he does, the one behind the glass does it too */
      for (let i = 0; i < 2; i++) {
        await s._(p.player.finish() ? p.away() : null);
        s.set(p.pick(i ? 'party' : 'hello'));
        await s.wait(450);
        g.do(x => x.act(i ? 'party' : 'hello', { rate: 1.2 }));
        await s.wait(1700);
        s.set(p.pick('thinking'));
        await s.wait(350);
        g.do(x => x.loop(x.pick('thinking')));
        await s.wait(1100);
      }
      g.do(x => x.act('tickle'));
      await s.wait(500);
      await s.play(p.pick('scared'));
      await s._(p.fall(90, -300));
      await s.play(p.pick(has(p, 'shout') ? 'shout' : 'failed'));
    },
  },
  /* everything is fine, until it is put out */
  fire: {
    nice: true,
    for: ['bruno:fine', 'cobble:melt'],
    by: q => can(q, 'spout') || can(q, 'steal-fine'),
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        [d, to] = beside(p, q, near(p, q, can(q, 'spout') ? 1.7 : 1.3));
      s.set(id);
      await s.wait(2600);
      if (can(q, 'spout')) {
        const wet = g.do(async x => {
          await over(x, s, to);
          x.dir = -d;
          await x.act('scared');
          await x.play('spout');
        }, 20000);
        await s._(until(p, () => q.player.id === 'spout', 9000));
        await s.wait(900);
        spray(
          s,
          () => [q.x - d * 2 * u, q.y - q.high * 1.1],
          () => [p.x, p.y - p.high * 0.5],
          1700,
        );
        await s.wait(700);
        steam(s, p, 30);
        s.set(has(p, 'unmoved') ? p.pick('unmoved') : p.pick('failed'));
        await s._(wet);
        await s.wait(700);
        await s._(g.do(x => x.act('done')));
        p.dir = d;
        await s.play(p.pick('thanks'));
        s.world.together.bond(p, q, 2);
        return;
      }
      /* or there are two who think so */
      const sits = g.do(async x => {
        await over(x, s, to, 'walk');
        x.dir = -d;
        await x.play('steal-fine');
      }, 24000);
      await s.wait(6000);
      s.set(id);
      await s._(sits);
      await s.all([s.play(p.pick('tickle')), g.do(x => x.act('tickle'))]);
      s.world.together.bond(p, q, 2);
    },
  },
  /* somebody else has one, too */
  duel: {
    nice: true,
    for: ['cobble:saber'],
    by: q => can(q, 'steal-saber'),
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u;
      /* his blade is on the left */
      const far = near(p, q, 1) + 14 * u,
        d = -1;
      if (p.x - far < q.range()[0]) await s.walk(clamp(q.range()[0] + far, ...p.range()));
      const to = p.x - far;
      p.dir = d;
      const mine = s.play(id);
      const his = g.do(async x => {
        await over(x, s, to);
        x.dir = -d;
        await x.play('steal-saber');
      }, 20000);
      await s._(until(p, () => q.player.id === 'steal-saber', 6000));
      await s.wait(1300);
      const x0 = p.x,
        x1 = q.x;
      for (let i = 0; i < 6; i++) {
        const k = i % 2 ? 1 : -1;
        await s.carry(260, t => {
          p.x = clamp(x0 + d * k * 5 * u * hill(t), ...p.range());
          q.x = clamp(x1 + d * k * 5 * u * hill(t), ...q.range());
        });
        s.burst((p.x + q.x) / 2, s.ground.y - rnd(18, 30) * u, ['#ffffff', '#8fe3ff', '#ff9ec4', '#ffe08a'], 9, 46, 1.5 * u);
        await s.wait(170);
      }
      await s._(Promise.all([mine, his]));
      await s.all([s.play(p.pick('thanks')), g.do(x => x.act('done'))]);
    },
  },
  /* one noodle, two ends, and somebody at the other one */
  noodle: {
    nice: true,
    for: ['bruno:noodle', 'moby:noodle'],
    play: async (s, g) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        far = near(p, q, 1) + 26 * u;
      const [d, to] = beside(p, q, far);
      p.dir = d;
      const mid = (p.x + to) / 2,
        y = s.ground.y,
        plate = s.prop(PLATE, mid, y, 'pxm-front');
      s.set(p.idle());
      await s.carry(420, t => plate.at(mid, y, (1 - ease(t)) * plate.h));
      await s.wait(500);
      await s.walk(clamp(mid - d * (p.half + 10 * u), ...p.range()));
      p.dir = d;
      s.set(p.pick('quiet'));
      await s.wait(500);
      /* the other end */
      await s._(
        g.do(async x => {
          await over(x, s, clamp(mid + d * (x.half + 10 * u), ...x.range()), 'walk');
          x.dir = -d;
          x.loop(x.pick('quiet'));
        }),
      );
      p.dir = d;
      s.set(p.pick('quiet'));
      const sag = () => {
        const [a, b] = mouth(p),
          [c, e] = mouth(q);
        return [a, b, c, e];
      };
      let whole = true;
      const low = [0.25, 0.5, 0.75];
      const at = k => {
        const [a, b, c, e] = sag(),
          len = Math.abs(c - a);
        return [lerp(a, c, k), lerp(b, e, k) + hill(k) * Math.min(12 * u, len * 0.22)];
      };
      [0, ...low].forEach((k, i) => s.line('#f2c14e', 1.5 * u, () => (whole ? [...at(k), ...at([...low, 1][i])] : null)));
      await s.wait(700);
      plate.away(300);
      const x0 = p.x,
        x1 = q.x,
        meet = Math.max(0, Math.abs(mouth(q)[0] - mouth(p)[0]) / 2 - 1.5 * u);
      const fond = s.world.together.mood(p, q) > -3 && Math.random() < 0.65;
      if (fond) {
        for (let i = 1; i <= 4; i++) {
          await s.carry(420, t => {
            const k = ((i - 1 + ease(t)) / 4) * meet;
            p.x = clamp(x0 + d * k, ...p.range());
            q.x = clamp(x1 - d * k, ...q.range());
          });
          await s.wait(240);
        }
        whole = false;
        for (let i = 0; i < 7; i++)
          s.bit((p.x + q.x) / 2 + rnd(-10, 10) * u, s.ground.y - p.high * 0.8, {
            text: '♥',
            color: one(['#ff5f8a', '#ff9ec4']),
            size: rnd(8, 14) * u * 0.7,
            delay: i * 120,
            ms: 1300,
            to: [[rnd(-12, 12) * u, -rnd(22, 46) * u, 0]],
          });
        await s.wait(700);
        await s.all([s.play(p.pick('tickle')), g.do(x => x.act('tickle'))]);
        s.world.together.bond(p, q, 3);
        return;
      }
      /* or one of them is quicker, and the other one comes with it */
      const pulls = g.do(async x => {
        x.loop(x.pick('quiet'), { rate: 2 });
        await x.wait(520);
      });
      s.set(p.pick('scared'));
      await s.carry(520, t => {
        p.x = clamp(x0 + d * meet * 1.7 * ease(t), ...p.range());
      });
      whole = false;
      await s._(pulls);
      s.burst((p.x + q.x) / 2, s.ground.y - p.high * 0.5, ['#ffffff', '#ffe08a'], 12, 60, 2 * u);
      const full = g.do(x => x.act(has(x, 'full') ? 'full' : 'done'));
      await s._(p.fall(-d * 160, -240));
      await s.play(p.pick('failed'));
      await s._(full);
    },
  },
  /* king of the pond, and then of the sea */
  bow: {
    nice: true,
    for: ['bruno:bow'],
    by: q => (q.pack.heavy || 0) >= 0.4 && (q.pack.heavy || 0) < 1,
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        [d, to] = beside(p, q, near(p, q, 1.1));
      p.dir = d;
      s.set(id);
      await s.wait(2600);
      await s._(
        g.do(async x => {
          await over(x, s, to);
          x.dir = d;
        }),
      );
      const high = (q.pack.body.h - (q.pack.body.over || 0)) * q.cell * 0.86;
      p.air = true;
      p.on = '';
      s.set(p.pick('scared'));
      const x0 = p.x;
      await s.carry(560, t => {
        p.x = lerp(x0, q.x, ease(t));
        p.y = s.ground.y - high * ease(t) - 18 * u * hill(t);
      });
      p.dir = d;
      s.set(p.pick('party'));
      const [a, b] = q.range(),
        rides = g.do(async x => {
          let e = d > 0 ? b : a;
          if (Math.abs(e - x.x) < 120 * u) e = e === b ? a : b;
          await x.stride(e, x.pack.moves.run || x.pack.moves.walk);
          x.dir *= -1;
          await x.stride(clamp((a + b) / 2, a, b), x.pack.moves.run || x.pack.moves.walk);
          x.loop(x.idle());
        }, 20000);
      let on = true;
      s.tick(t => {
        if (!on) return false;
        p.x = q.x;
        p.dir = q.dir;
        p.y = s.ground.y - high - Math.abs(Math.sin(t / 130)) * 2 * u;
        return true;
      });
      await s._(rides);
      on = false;
      const side = q.x > (a + b) / 2 ? -1 : 1;
      await s._(hop(p, clamp(q.x + side * near(p, q, 1.1), ...p.range()), s.ground.y, 16 * u, 460));
      p.land(s.ground, p.x);
      face(p, q);
      await s.all([s.play(p.pick('thanks')), g.do(x => x.act('done'))]);
      s.world.together.bond(p, q, 3);
    },
  },
  /* it was this big, until somebody ate it */
  catch: {
    for: ['moby:caught'],
    by: q => has(q, 'snatch') && has(q, 'gobble'),
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        reach = 40 * u;
      const [a, b] = p.range(),
        d = p.x + reach + q.half * 2 > b ? -1 : p.x - reach - q.half * 2 < a ? 1 : p.dir;
      p.dir = d;
      s.set(id);
      const lurks = g.do(async x => {
        await over(x, s, clamp(p.x + d * (reach + x.half * 2.2), ...x.range()), 'walk');
        x.dir = -d;
        x.loop(x.pick('quiet'));
      });
      await s.wait(secs(p, id) * 1000 * 0.52);
      await s._(lurks);
      const eats = g.do(async x => {
        await x.walk(clamp(p.x + d * (reach + x.reach * 0.6), ...x.range()), 'sneak');
        x.dir = -d;
        await x.act('snatch', { item: 'fish' });
        x.dir = d;
        x.item = 'fish';
        await x.stride(d > 0 ? x.range()[1] : x.range()[0], { ...x.pack.moves.carry, rate: 1.8 });
        x.item = null;
        await x.act('gobble', { item: 'fish' });
      }, 20000);
      await s.wait(1500);
      await s.play(p.pick('robbed' in p.pack.states ? 'robbed' : 'scared'));
      await s.play(can(p, 'tantrum') ? 'tantrum' : p.pick('failed'));
      await s._(eats);
    },
  },
  /* the wrong hand */
  snap: {
    for: ['cobble:snap'],
    by: q => can(q, 'steal-snap') && !!q.pack.tongue,
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        T = q.pack.tongue;
      const [a, b] = p.range(),
        far = near(p, q, 1) + 34 * u;
      if (p.x + far > b) await s.walk(clamp(b - far, a, b));
      p.dir = 1;
      s.set(id);
      const stands = g.do(async x => {
        await over(x, s, clamp(p.x + far, ...x.range()), 'walk');
        x.dir = -1;
      });
      await s._(stands);
      await s.wait(500);
      const glove = [p.x + 24 * p.cell, p.y - 25 * p.cell];
      let k = 0,
        out = true;
      const tip = () => [q.x + q.dir * T.at[0] * q.cell, q.y - T.at[1] * q.cell];
      g.do(x => x.loop(T.open));
      s.line(T.colour, 3 * u, () => {
        if (!out) return null;
        const [x, y] = tip();
        return [x, y, lerp(x, glove[0], k), lerp(y, glove[1], k)];
      });
      await s.carry(150, t => (k = t));
      const prize = s.prop(GLOVE, glove[0], glove[1] + 3 * u, 'pxm-front');
      s.set(p.pick('scared'));
      await s.carry(230, t => {
        k = 1 - t;
        const [x, y] = tip();
        prize.at(lerp(glove[0], x, t), lerp(glove[1], y, t) + 3 * u);
      });
      out = false;
      prize.away(60);
      const his = g.do(x => x.play('steal-snap'), 20000);
      await s.wait(1000);
      p.dir = 1;
      s.set(p.pick('thinking'));
      await s._(until(p, () => q.player.id !== 'steal-snap', 16000));
      await s._(his);
      await s.play(p.pick('tickle'));
    },
  },
};
