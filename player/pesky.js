/* What they do to annoy each other, one entry per scene, in the same shape as in plays.js. Nobody gets hurt, and whoever
   starts it doesn't always come off best: it depends on who it is done to. Its pack says so: `insulated` feels no shock,
   `loves: ['rain']` likes getting wet, the state `wet` is what rain does to it, `heavy` can't be pushed by the lighter ones,
   and `charges` can be unplugged. */
import { clamp, one } from './rules.js';
import { crisp, ease, hill, lerp, now } from './util.js';
import { come, until } from './plays.js';
import { aside } from './pranks.js';
import { carried } from './order.js';

const rnd = (a, b) => a + Math.random() * (b - a),
  has = (p, state) => !!p.pack.states[state],
  heavy = p => p.pack.heavy || 0,
  secs = (p, id) => p.pack.total(id) / p.pack.fps(id),
  runs = p => p.pack.moves.flee || p.pack.moves.run || p.pack.moves.walk,
  sneaks = p => p.pack.moves.sneak || p.pack.moves.walk,
  beside = (p, q, k = 0.95) => (p.half + q.half) * k,
  face = (p, x) => {
    p.dir = x < p.x ? -1 : 1;
  };
const grumble = p => p.act(has(p, 'snubbed') ? 'snubbed' : 'failed', { rate: 1.2 });
/* looks the other way and whistles, as if it had never been there */
const innocent = async (s, p, away, ms) => {
  p.dir = away;
  p.loop(p.pick('quiet'));
  for (let t = 0; t < ms; t += 380) {
    s.bit(p.x + p.dir * p.half * 0.8, p.y - p.high, {
      text: one(['♪', '♫']),
      color: one(['#ffd45e', '#6cc4ec', '#ff7f8f']),
      size: 12 + 4 * s.u,
      ms: 1000,
      to: [
        [p.dir * 6 * s.u, -12 * s.u, 1],
        [p.dir * 14 * s.u, -28 * s.u, 0],
      ],
    });
    await s.wait(Math.min(380, ms - t));
  }
};
/* a mark over somebody's head */
const mark = (s, p, text, color = '#ffd45e') =>
  s.bit(p.x, p.y - p.high - 6 * s.u, {
    text,
    color,
    size: 16 + 6 * s.u,
    ms: 900,
    to: [
      [0, -8 * s.u, 1],
      [0, -10 * s.u, 1],
      [0, -14 * s.u, 0],
    ],
  });
/* the side of q with more room */
const roomy = (q, [a, b]) => (q.x - a > b - q.x ? -1 : 1);

export const PESKY = {
  /* wherever the other one wants to go, that is where it stands */
  block: {
    lead: p => has(p, 'block') && !!p.pack.pranks?.block,
    mood: -1,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q),
        [a, b] = p.range();
      if (!g) return;
      const d = q.x < p.x ? 1 : -1, // the way he wants to go
        room = Math.min((b - a) / 2, 130 * u),
        x0 = clamp(p.x, a + room, b - room),
        start = x0 - d * room,
        gap = q.half + 30 * u; // as far as its arms reach
      aside(s, Math.min(start - d * q.half, x0 + d * room), Math.max(start - d * q.half, x0 + d * room));
      const ready = g.do(x => come(x, s, start));
      await s.walk(x0, 'run');
      p.dir = -d;
      p.loop(p.pick('quiet'));
      await s._(ready);
      await s._(g.do(x => x.walk(x0 - d * (gap + 22 * u))));
      p.loop(p.pick('block'));
      await s._(g.do(x => x.walk(x0 - d * gap)));
      if (!g.here) return;
      g.do(x => ((x.dir = d), x.loop(x.pick('waiting'))));
      await s.wait(900);
      s.say('No.', 1400);
      await s.wait(1200);
      if (heavy(q) > heavy(p)) {
        /* that one doesn't stop for anybody */
        const far = x0 + d * Math.max(0, room - p.half);
        const m = { ...q.pack.moves.walk, rate: 0.7 };
        /* its arms give way first */
        p.loop(has(p, 'unmoved') ? p.pick('unmoved') : p.idle());
        let going = true;
        const goes = g.do(x => x.stride(far - d * beside(p, q, 1.12), m).then(() => (going = false)), 12000);
        await s._(
          until(
            p,
            () => {
              p.x = clamp(d > 0 ? Math.max(p.x, q.x + beside(p, q, 1.12)) : Math.min(p.x, q.x - beside(p, q, 1.12)), a, b);
              if (Math.random() < 0.25)
                s.bit(p.x + d * p.half * 0.6, p.y, { color: '#cfc8d4', size: 3 * u, to: [[d * 8 * u, -6 * u, 0]], ms: 400 });
              return !going || !g.here;
            },
            12000,
          ),
        );
        await s._(goes);
        g.do(x => x.act('done', { rate: 1.3 }));
        await s._(p.act('failed'));
        return;
      }
      /* over it, then. It has thought of that */
      const tall = p.pack.anims.tall ? 'tall' : p.pick('block'),
        crouch = g.do(async x => {
          await x.walk(x0 - d * (gap + 26 * u));
          x.dir = d;
          x.loop(x.idle());
          await x.wait(450);
        });
      await s._(crouch);
      if (!g.here) return;
      const grown = s.play(tall);
      const hits = g.do(async x => {
        await x.wait(260);
        const xa = x.x,
          ya = x.y;
        x.air = true;
        x.on = '';
        x.loop(x.pick('leap'));
        await x.over(430, t => {
          x.x = lerp(xa, x0 - d * beside(p, q, 0.8), t);
          x.y = ya - 46 * u * Math.sin((t * Math.PI) / 2);
        });
        s.burst(x.x + (d * x.half) / 2, x.y - x.high / 2, ['#ffd45e', '#ffffff'], 10, 34 * u, 2 * u);
        x.on = s.ground.key; // where it comes down again
        await x.fall(-d * 150, -120, s.ground.key);
        await x.act('failed', { rate: 1.2 });
      }, 14000);
      await s._(grown);
      p.dir = -d;
      p.loop(p.pick('block'));
      await s._(hits);
      /* it gives up, and nobody needs to stand here any more */
      if (g.here) g.do(x => x.walk(start - d * 40 * u));
      await s.wait(700);
      await s.walk(x0 + d * rnd(50, 110) * u);
    },
  },

  /* helps itself to the power bank somebody is charging from */
  unplug: {
    lead: p => has(p, 'snip') && !!p.pack.pranks?.unplug,
    with: p => !!p.pack.charges,
    mood: -2,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        C = q.pack.charges,
        [g] = s.invite(true, q),
        [a, b] = p.range();
      if (!g) return;
      const d = roomy(q, [a, b]),
        bank = C.at * q.cell,
        spot = bank + 30 * u, // from here the pincers reach the cable
        lurk = spot + 40 * u,
        x0 = clamp(q.x, d > 0 ? a : Math.min(b, a + lurk), d > 0 ? Math.max(a, b - lurk) : b);
      aside(s, Math.min(x0 - d * q.half, x0 + d * lurk), Math.max(x0 - d * q.half, x0 + d * lurk));
      const rate = 0.8,
        at = f => (f / q.pack.fps(C.play) / rate) * 1000,
        snip = p.pick('snip');
      const to = clamp(x0 + d * lurk, a, b);
      let t0 = 0,
        off = false,
        full = false;
      const charging = g.do(async x => {
        if (x.key !== p.key) await x.jump(p.ground, x0);
        await x.walk(x0);
        x.dir = d;
        x.loop(x.idle());
        await until(x, () => Math.abs(p.x - to) < 70 * u && !p.air, 6000);
        t0 = now();
        x.play(C.play, { rate });
        await until(x, () => off || now() - t0 > at(C.to), 20000);
        if (!off) {
          full = true;
          return;
        }
        await x.play(C.cut, { skip: true, rate: 1.6 });
        face(x, p.x);
      }, 40000);
      if (Math.abs(p.x - to) > 5) {
        /* round the back, or it would have to walk through him */
        if ((p.x - q.x) * d < 0) await s.jump(s.ground, to, { high: q.high + 20 * u });
        else await s.walk(to, 'run');
      }
      await s._(until(p, () => t0 || !g.here, 9000));
      if (!g.here) return;
      /* there on time, however far it is */
      const near = 1600;
      await innocent(s, p, d, Math.max(400, at(C.from) - (now() - t0) - near));
      p.dir = -d;
      p.loop(sneaks(p).id, { rate: 2 });
      const [from, close] = [p.x, clamp(x0 + d * spot, a, b)];
      await s.carry(near, t => (p.x = lerp(from, close, t)));
      p.loop(p.idle());
      await s._(until(p, () => now() - t0 > at(C.from + 4), 3000));
      const done = s.play(snip);
      await s.wait((17 / p.pack.fps(snip)) * 1000);
      if (!g.here) return;
      if (full) {
        /* too late, it was done */
        await s._(done);
        await s._(grumble(p));
        return;
      }
      off = true;
      /* the bank stays where it was, now as a thing of its own */
      const picture = q.pack.thing(C.item),
        it = s.prop(picture, x0 + d * bank, s.ground.y, 'pxm-front'),
        place = (x, y, tilt = 0) => {
          it.el.style.transformOrigin = '50% 100%';
          it.el.style.transform = `translate(${crisp(x - (picture.w * u) / 2)}px,${crisp(y - picture.h * u)}px) rotate(${tilt}rad) scaleX(${q.pack.faces * d})`;
        };
      let by = null, // whose hand it is in
        held = 0, // how far it has come up into it
        here = [x0 + d * bank, s.ground.y];
      const rest = [...here];
      place(...here);
      s.tick(() => {
        if (by) {
          carried(it.el, by);
          held = Math.min(1, held + 0.05);
          const k = ease(held);
          here = [lerp(rest[0], by.x + by.dir * (by.half + 5 * u), k), lerp(rest[1], by.y - by.pack.body.h * by.cell * 0.2, k)];
        }
        place(...here);
        return true;
      });
      s.burst(x0 + d * (bank - 10 * u), s.ground.y - 5 * u, ['#ffe168', '#ffffff'], 12, 30 * u, 2 * u);
      await s._(done);
      /* and now the rest of it: the same low reach, and it comes along */
      const got = s.play(snip, { rate: 1.3 });
      await s.wait((24 / p.pack.fps(snip) / 1.3) * 1000);
      by = p;
      await s._(got);
      await s._(p.stride(clamp(x0 + d * (lurk + 30 * u), a, b), { ...p.pack.moves.walk, rate: 1.5 }));
      p.dir = -d;
      p.loop(p.idle());
      await s._(charging);
      if (!g.here) return it.away();
      /* it is asked to give it back, loudly */
      await s._(
        g.do(async x => {
          await x.walk(p.x - d * (beside(p, x) + 34 * u), 'run');
          face(x, p.x);
          await x.act(has(x, 'shout') ? 'shout' : 'kick', { rate: 1.2 });
          x.loop(x.pick('waiting'));
        }),
      );
      s.say('It was blinking.', 1700);
      await s.wait(1400);
      const end = [q.x + d * q.reach, s.ground.y];
      s.play(snip, { rate: 1.6 });
      await s.wait((14 / p.pack.fps(snip) / 1.6) * 1000);
      by = null;
      const start = [...here];
      await s.carry(480, t => {
        here = [lerp(start[0], end[0], t), lerp(start[1], end[1], t) - 34 * u * hill(t)];
      });
      await s._(
        g.do(async x => {
          face(x, end[0]);
          const id = x.pick('take'),
            up = x.play(id, { item: C.item });
          await x.wait(60);
          it.away(0);
          await up;
        }),
      );
      g.do(x => grumble(x));
      await s._(p.act('done'));
    },
  },

  /* its own small rain cloud, right over somebody else's head */
  soak: {
    lead: p => has(p, 'pour') && !!p.pack.pranks?.soak,
    mood: -2,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q),
        likes = !!q.pack.loves?.includes('rain'),
        stays = likes || has(q, 'wet');
      if (!g) return;
      if (q.key !== p.key) await s._(g.do(x => x.jump(p.ground, x.x)));
      const [a, b] = q.range();
      if (stays) aside(s, q.x - q.half, q.x + q.half);
      let wet = false,
        soaked = false,
        over = false;
      const under = g.do(async x => {
        x.loop(x.idle());
        await until(x, () => wet || over, 8000);
        await x.wait(500);
        if (likes) {
          x.loop(x.pick('party'));
          await until(x, () => over, 12000);
          return;
        }
        if (stays) {
          x.loop(x.pick('unmoved' in x.pack.states ? 'unmoved' : 'quiet'));
          await x.wait(1500);
          await x.act('wet');
          soaked = true;
          return;
        }
        await x.act('scared', { rate: 1.4 });
        let d = roomy(x, [a, b]);
        for (let i = 0; i < 2; i++, d = -d) {
          await x.stride(clamp(x.x + d * rnd(130, 190) * u, a, b), runs(x));
          x.loop(x.pick('quiet'));
          await x.wait(700); // nothing. It must have been
        }
        soaked = true;
        await x.act('failed', { rate: 1.1 });
      }, 30000);
      /* up it goes */
      const top = () => Math.max(p.high + 4 * u, q.y - q.high - 20 * u),
        [xa, ya] = [p.x, p.y];
      face(p, q.x);
      p.air = true;
      p.on = '';
      p.loop(p.pack.moves.fly?.id || p.pick('leap'));
      await s.carry(1100, t => {
        const k = ease(t);
        p.x = lerp(xa, q.x, k);
        p.y = lerp(ya, top(), Math.min(1, k * 1.25));
      });
      p.loop(p.pick('pour'));
      s.every(45, () => {
        if (!wet || over) return;
        const x = p.x + rnd(-0.7, 0.7) * p.half,
          on = Math.abs(x - q.x) < q.half * 0.9,
          y1 = on && !q.air ? q.y - q.high * rnd(0.75, 0.95) : s.ground.y;
        s.bit(x, p.y - 2 * u, {
          color: one(['#5bb8ff', '#8fd4ff', '#3f8fe0']),
          size: 2 * u,
          ms: 330,
          to: [[0, y1 - p.y, 1]],
          easing: 'ease-in',
        });
        if (Math.random() < 0.4)
          s.bit(x, y1, { color: '#c8ecff', size: 1.6 * u, delay: 330, ms: 220, to: [[rnd(-6, 6) * u, -5 * u, 0]] });
      });
      wet = true;
      const t0 = now(),
        most = likes ? 3600 : 15000;
      await s._(
        p.each(n => {
          p.x += (q.x - p.x) * (1 - 0.86 ** Math.min(n, 4)); // always a little behind
          p.y += (top() - p.y) * 0.12;
          return !g.here || now() - t0 > most || (soaked && now() - t0 > 2600);
        }),
      );
      if (!likes) await s.wait(500);
      over = true;
      const side = roomy(q, [a, b]),
        [xb, yb, xc] = [p.x, p.y, clamp(q.x + side * beside(p, q, 1.4), a, b)];
      p.dir = side;
      p.loop(p.pack.moves.fly?.id || p.pick('leap'));
      await s.carry(800, t => {
        p.x = lerp(xb, xc, Math.min(1, ease(t) * 1.3));
        p.y = lerp(yb, s.ground.y, ease(t) ** 2);
      });
      p.land(s.ground, xc);
      p.loop(p.idle());
      face(p, q.x);
      if (likes) {
        /* that was not the idea */
        g.do(x => (face(x, p.x), x.act('done')));
        await s.wait(600);
        await s._(grumble(p));
      } else {
        g.do(x => (face(x, p.x), grumble(x)));
        await s._(p.act('done'));
      }
      await s._(under);
    },
  },

  /* rubs up some electricity, and shakes hands */
  shock: {
    lead: p => !!p.pack.pranks?.shock && has(p, 'kick'),
    mood: -2,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q),
        [a, b] = p.range();
      if (!g) return;
      if (q.key !== p.key) await s._(g.do(x => x.jump(p.ground, x.x)));
      const near = p.x < q.x ? -1 : 1,
        reach = q.half * 0.6 + 40 * u,
        side = q.x + near * reach < a || q.x + near * reach > b ? -near : near,
        spot = clamp(q.x + side * reach, a, b);
      aside(s, Math.min(q.x - side * q.half, spot + side * 60 * u), Math.max(q.x - side * q.half, spot + side * 60 * u));
      g.do(x => ((x.dir = -side), x.loop(x.idle())));
      if (side !== near) await s.jump(s.ground, clamp(spot + side * 60 * u, a, b), { high: q.high + 20 * u });
      else await s.walk(clamp(spot + side * 60 * u, a, b));
      p.dir = side;
      s.every(170, () => {
        if (!on) return;
        s.bit(p.x + rnd(-1, 1) * p.half, p.y - rnd(0.2, 1) * p.high, {
          color: one(['#ffe168', '#ffffff']),
          size: 2 * u,
          ms: 260,
          to: [[rnd(-7, 7) * u, rnd(-7, 7) * u, 0]],
        });
      });
      let on = true;
      await s.play(p.pack.anims.fluff ? 'fluff' : p.pick('tickle'), { rate: 2.2 });
      await s._(p.stride(spot, { ...sneaks(p), rate: 1.8 }));
      face(p, q.x);
      const met = g.do(async x => {
        face(x, p.x);
        await x.act('hello', { rate: 1.4 });
      });
      await s._(met);
      const zap = async () => {
        const id = p.pick('kick'),
          hit = s.play(id);
        await s.wait((13 / p.pack.fps(id)) * 1000);
        return hit;
      };
      const first = zap();
      await s.wait((13 / p.pack.fps(p.pick('kick'))) * 1000);
      on = false;
      if (!g.here) return;
      if (q.pack.insulated) {
        g.do(x => x.loop(has(x, 'unmoved') ? x.pick('unmoved') : x.pick('quiet')));
        await s._(first);
        await s.wait(700);
        await s._(zap());
        await s.wait(900);
        /* is it even switched on? */
        p.loop(p.pick('thinking'));
        await s.wait(1100);
        s.burst(p.x, p.y - p.high * 0.4, ['#ffe168', '#ffffff'], 18, 44 * u, 2 * u);
        await s._(p.fall(0, -520));
        await s._(p.act('failed', { rate: 1.1 }));
        return;
      }
      s.burst(q.x, q.y - q.high * 0.5, ['#ffe168', '#ffffff'], 18, 48 * u, 2 * u);
      const hurt = g.do(async x => {
        await x.fall(-side * 60, -640);
        await x.act('scared', { rate: 1.3 });
        face(x, p.x);
        await grumble(x);
      }, 14000);
      await s._(first);
      await s._(p.act('done', { rate: 1.1 }));
      p.loop(p.idle());
      await s._(hurt);
    },
  },

  /* taps somebody on the shoulder and is gone when he looks */
  behind: {
    lead: p => heavy(p) < 0.5,
    mood: -1,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q),
        [a, b] = p.range();
      if (!g) return;
      if (q.key !== p.key) await s._(g.do(x => x.jump(p.ground, x.x)));
      const gap = q.half + Math.max(p.half, p.reach) + 10 * u, // near enough, and no head behind the other's
        mid = clamp(q.x, a + gap, Math.max(a + gap, b - gap));
      let side = p.x < mid ? -1 : 1;
      aside(s, mid - gap - p.half, mid + gap + p.half);
      await s._(
        g.do(async x => {
          await x.walk(mid);
          x.dir = -side;
          x.loop(x.idle());
        }),
      );
      await s.walk(clamp(mid + side * (gap + 30 * u), a, b));
      await s._(p.stride(clamp(mid + side * gap, a, b), { ...sneaks(p), rate: 1.6 }));
      for (let i = 0; i < 3 && g.here; i++) {
        face(p, q.x);
        p.loop(p.idle());
        await s.wait(450);
        /* a nudge, and back again */
        const from = p.x;
        const tap = s.carry(420, t => (p.x = from - side * 14 * u * hill(t)));
        await s.wait(200);
        const x = q.x + side * q.half * 0.7;
        s.burst(x, q.y - q.pack.body.h * q.cell * 0.5, ['#ffffff'], 5, 14 * u, 2 * u);
        if (i === 2) {
          /* not again */
          g.do(z => ((z.dir = side), z.loop(z.pick(has(z, 'unmoved') ? 'unmoved' : 'quiet'))));
          await s._(tap);
          break;
        }
        await s._(tap);
        const back = side;
        g.do(async z => {
          z.loop(z.idle());
          await z.wait(330);
          z.dir = back; // nobody there
          mark(s, z, '?');
          z.loop(z.pick('thinking'));
        });
        await s.jump(s.ground, clamp(mid - side * gap, a, b), { high: q.high + 14 * u });
        side = -side;
        await innocent(s, p, side, 900);
      }
      if (!g.here) return;
      p.dir = -side;
      mark(s, p, '!', '#ff7f8f');
      await s._(p.act('scared', { rate: 1.3 }));
      g.do(async x => {
        await x.act(has(x, 'shout') ? 'shout' : 'kick', { rate: 1.3 });
        await x.act('done', { rate: 1.3 });
      });
      await s.wait(500);
      await s._(p.stride(clamp(p.x + side * 120 * u, a, b), runs(p)));
      await s._(p.act('done', { rate: 1.2 }));
    },
  },

  /* a little push, and another one, and it was never here */
  shove: {
    lead: () => true,
    mood: -2,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q),
        [a, b] = p.range();
      if (!g) return;
      if (q.key !== p.key) await s._(g.do(x => x.jump(p.ground, x.x)));
      const d = roomy(q, [a, b]), // the way he is pushed
        far = Math.min(3 * 44 * u, Math.abs((d > 0 ? b : a) - q.x) - p.half),
        gap = beside(p, q, 1.04),
        solid = heavy(q) > heavy(p) + 0.2;
      const x0 = clamp(q.x, a + (d > 0 ? gap : 0), b - (d > 0 ? 0 : gap));
      aside(s, Math.min(x0 - d * (gap + p.half), x0 + d * (far + gap)), Math.max(x0 - d * (gap + p.half), x0 + d * (far + gap)));
      await s._(
        g.do(async x => {
          await x.walk(x0);
          x.dir = d;
          x.loop(x.idle());
        }),
      );
      const at = () => q.x - d * gap;
      if ((q.x - p.x) * d < 0) await s.jump(s.ground, at(), { high: q.high + 16 * u });
      else await s.walk(at());
      const push = async (ms, way) => {
        const from = q.x;
        p.dir = d;
        p.loop(p.pack.moves.walk.id, { rate: 1.2 });
        await s.carry(ms, t => {
          if (!g.here) return;
          q.x = clamp(from + d * way * ease(t), a, b);
          p.x = clamp(at(), a, b);
          if (Math.random() < 0.3)
            s.bit(way ? q.x + d * q.half * 0.7 : p.x - d * p.half * 0.6, p.y, {
              color: '#cfc8d4',
              size: 3 * u,
              ms: 380,
              to: [[-d * 8 * u, -7 * u, 0]],
            });
        });
      };
      if (solid) {
        g.do(x => x.loop(x.pick(has(x, 'unmoved') ? 'unmoved' : 'quiet')));
        await push(1700, 0);
        g.do(x => ((x.dir = -d), x.loop(x.pick('quiet'))));
        p.loop(p.pick('quiet'));
        await s.wait(900);
        await push(1300, 0);
        await s._(p.act('failed'));
        g.do(x => x.act('done', { rate: 1.3 }));
        await s.wait(1200);
        return;
      }
      for (let i = 0; i < 2 && g.here; i++) {
        await push(700, far / 3);
        g.do(async x => {
          await x.wait(250);
          x.dir = -d;
          if (i) mark(s, x, '?');
          x.loop(x.pick('quiet'));
          await x.wait(1000);
          x.dir = d;
          x.loop(x.idle());
        });
        /* a step away, tail and all, and back again */
        await s._(p.stride(clamp(p.x - d * 30 * u, a, b), { ...p.pack.moves.walk, rate: 1.6 }));
        await innocent(s, p, -d, 900);
        await s._(p.stride(clamp(at(), a, b), { ...sneaks(p), rate: 2 }));
      }
      if (!g.here) return;
      /* he has been waiting for it: over it, and there is nothing left to lean on */
      const over = g.do(async x => {
        await x.jump(s.ground, clamp(p.x - d * beside(p, x, 1.3), a, b), { high: p.high + 18 * u });
        face(x, p.x);
        x.loop(x.idle());
      });
      await s.wait(180);
      const x1 = p.x;
      s.carry(700, t => (p.x = clamp(x1 + d * 54 * u * ease(t), a, b)));
      p.dir = d;
      await s._(p.act('slip'));
      await s._(over);
      g.do(x => x.act('done', { rate: 1.1 }));
      await s._(grumble(p));
    },
  },
};
