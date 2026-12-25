/* What happens when one of them is a house: somebody drops in, somebody rides along on the roof, somebody moves in by mistake.
   HOUSECALLS are scenes like the ones in pranks.js, for whoever has `housecall` in its `pranks`; MOVERS are turns an easter egg
   can take, like the ones in twists.js. The way in is where the pack says the `mouth` is: his window. */
import { clamp, one } from './rules.js';
import { ease, hill, lerp } from './util.js';
import { hop, until } from './plays.js';

const face = (p, q) => {
    p.dir = q.x < p.x ? -1 : 1;
  },
  /* the middle of the window, and the ridge of the roof, on the screen */
  sill = p => [p.x + p.dir * 2 * p.cell, p.y - (p.pack.mouth?.[1] ?? 14) * p.cell],
  roof = p => (p.pack.body.h - (p.pack.body.over || 0)) * p.cell,
  says = (s, p, text, ms = 2000) => {
    p.say(text, null, ms);
    s.voice(p);
  };
/* in through the window: smaller and smaller, and then it is gone */
const enters = async (s, x, p) => {
  const [a, b] = sill(p),
    x0 = x.x,
    y0 = x.y;
  face(x, p);
  x.air = true;
  x.on = '';
  x.loop(x.pick('leap'));
  await x.over(620, t => {
    x.x = lerp(x0, a, t);
    x.y = lerp(y0, b + x.pack.body.h * 0.1 * p.cell, t) - 26 * s.u * hill(t);
    x.size = 1 - 0.85 * ease(Math.max(0, t * 1.6 - 0.6));
  });
  x.gone = true;
  s.sound('gulp', { x: a });
};
/* and out again, in a bow, on the side d of the house */
const leaves = async (s, x, p, d) => {
  const [a, b] = sill(p),
    to = clamp(p.x + d * (p.half + x.half + 18 * s.u), ...x.range(s.ground));
  x.gone = false;
  x.dir = d;
  x.x = a;
  x.y = b;
  x.size = 0.15;
  x.loop(x.pick('leap'));
  s.sound('pop', { x: a });
  await x.over(680, t => {
    x.x = lerp(a, to, t);
    x.y = lerp(b, s.ground.y, t * t) - 24 * s.u * hill(t);
    x.size = 0.15 + 0.85 * ease(Math.min(1, t * 1.5));
  });
  x.size = 1;
  x.land(s.ground, to);
};
/* what it is like in there, from whoever has just been */
const NEWS = [
  'It has a cellar.',
  'There is a second kitchen.',
  'I took the wrong stairs.',
  'He has a piano in there.',
  'I counted nine doors.',
];

export const HOUSECALLS = {
  /* it is only a small house, from outside */
  housecall: {
    lead: p => !!p.pack.pranks?.housecall,
    play: async (s, q) => {
      const p = s.pet,
        [g] = s.invite(true, q);
      if (!g) return;
      await s.gather([g], 14);
      face(p, q);
      let inside = false,
        out = false;
      const side = p.dir,
        visit = g.do(async x => {
          face(x, p);
          await x.act('hello');
          s.sound('knock', { x: p.x });
          await x.wait(700);
          await enters(s, x, p);
          inside = true;
          await x.every(() => out);
          await leaves(s, x, p, side);
          face(x, p);
          says(s, x, one(NEWS));
          await x.act('done');
        }, 24000);
      await s.wait(900);
      says(s, p, 'It is open. Mind the step.');
      await s._(until(p, () => inside || !g.here, 9000));
      if (!inside) return;
      /* the light goes on, the floor shakes, and it can be heard down the road */
      p.loop(p.pick('party'));
      s.shake(3);
      for (let i = 0; i < 6; i++)
        s.bit(p.x + (i % 2 ? 9 : -9) * s.u, p.y - roof(p) * 0.7, {
          text: '♪',
          color: ['#ffd45e', '#ff9ec4', '#a6e2ff'][i % 3],
          size: 9 * s.u,
          delay: i * 420,
          ms: 1100,
          to: [[(i % 2 ? 12 : -12) * s.u, -24 * s.u, 0]],
        });
      s.react('notice');
      await s.wait(3000);
      out = true;
      p.loop(p.idle());
      await s._(visit);
      s.world.together.bond(p, q, 1);
      await s._(p.act('tap'));
    },
  },
};

export const MOVERS = {
  /* there is always one who rides without a ticket */
  passenger: {
    for: ['nook:train', 'nook:lighthouse'],
    by: q => (q.pack.heavy || 0) < 1,
    nice: true,
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet;
      let on = false,
        off = false;
      const rides = g.do(async x => {
        if (Math.abs(x.x - p.x) > p.half + x.half + 30 * s.u)
          await x.walk(clamp(p.x + Math.sign(x.x - p.x) * (p.half + x.half + 12 * s.u), ...x.range()), 'run');
        await hop(x, p.x, p.y - roof(p), 34 * s.u);
        s.sound('thump', { x: p.x });
        x.dir = p.dir;
        x.loop(x.pick('party'));
        on = true;
        /* the train takes him along as well, or he would be a moment late */
        s.rides = () => {
          if (off) return;
          x.x = p.x;
          x.y = p.y - roof(p);
          x.dir = p.dir;
        };
        await x.every(() => {
          s.rides();
          return off;
        });
        await hop(x, clamp(p.x - p.dir * (p.half + x.half + 8 * s.u), ...x.range(s.ground)), s.ground.y, 18 * s.u, 520);
        x.land(s.ground, x.x);
        await x.act('meet');
      }, 34000);
      await s._(until(p, () => on || !g.here, 9000));
      await (typeof id === 'function' ? id(s) : s.play(id));
      off = true;
      await s._(rides);
      face(p, q);
      if (on) says(s, p, 'That was two tickets.');
      await s.wait(2200);
    },
  },
  /* somebody follows the others in, and doesn't come out where it went in */
  lodger: {
    for: ['nook:rooms', 'nook:narnia'],
    by: q => (q.pack.heavy || 0) < 1,
    nice: true,
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        side = Math.sign(q.x - p.x) || 1;
      const show = s.play(id);
      let inside = false,
        out = false;
      const moves = g.do(async x => {
        await x.wait(2200);
        await x.walk(clamp(p.x + side * (p.half + x.half + 14 * s.u), ...x.range()), 'run');
        face(x, p);
        await x.act('thinking', { rate: 1.5 });
        await enters(s, x, p);
        inside = true;
        await x.every(() => out);
        await leaves(s, x, p, -side);
        says(s, x, 'That was not the bathroom.', 2400);
        await x.act('done');
      }, 30000);
      await show;
      await s._(until(p, () => inside || !g.here, 9000));
      if (!inside) return;
      await s.play(p.pick('scared'));
      says(s, p, 'There is somebody in here.', 2200);
      await s.wait(2300);
      out = true;
      await s._(moves);
      s.react('laugh');
      face(p, q);
      await s.play(p.pick('tap'));
    },
  },
};
