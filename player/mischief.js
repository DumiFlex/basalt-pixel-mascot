/* Mischief that needs nobody in particular, one entry per scene, in the same shape as in plays.js. It is meant well every
   time, or so they say. What a scene needs is in the pack: `rider` is somebody small who lives on it and can fly, `fishes`
   goes fishing, a head slot in `slots` wears hats. */
import { clamp, one } from './rules.js';
import { crisp, ease, hill, lerp, now } from './util.js';
import { paint } from './animator.js';
import { borrow, mouth } from './hands.js';
import { carried } from './order.js';
import { aside } from './pranks.js';
import { come, crown, facing, hatPic, headOf, jet, note, single, sketch, splash, until, without } from './plays.js';

const rnd = (a, b) => a + Math.random() * (b - a),
  has = (p, state) => !!p.pack.states[state],
  runs = p => p.pack.moves.flee || p.pack.moves.run || p.pack.moves.walk,
  secs = (p, id) => p.pack.total(id) / p.pack.fps(id),
  near = (p, q, k = 1) => (p.half + q.half) * k,
  face = (p, x) => {
    p.dir = x < p.x ? -1 : 1;
  };
const sulk = p => p.act(has(p, 'snubbed') ? 'snubbed' : 'failed', { rate: 1.2 });
/* the side of somebody with more room on it */
const roomy = (p, x = p.x) => {
  const [a, b] = p.range();
  return x - a > b - x ? -1 : 1;
};
/* Where two of them stand with `gap` between their middles: he on one side, whoever it is done to on the other, as close to
   the middle of the ground as he needs to come for that. to: the side he can only turn to */
const stage = (p, q, gap, to = 0) => {
  const [a, b] = p.range(),
    side = to || roomy(p),
    free = Math.max(0, b - a - gap) / 2,
    [lo, hi] = side > 0 ? [a, Math.max(a, b - gap)] : [Math.min(b, a + gap), b],
    edge = Math.min(free, 60 * p.world.unit);
  return [side, clamp(p.x, lo + Math.min(edge, (hi - lo) / 2), hi - Math.min(edge, (hi - lo) / 2))];
};
const says = (s, x, y, text, color = '#ffd23f', size = 15, ms = 900) =>
  s.bit(x, y, {
    text,
    color,
    size,
    ms,
    to: [
      [0, -8, 1],
      [0, -10, 1],
      [0, -14, 0],
    ],
  });
const over = p => [p.x, p.y - p.high - 14 * p.world.unit];
/* a cloud that something comes out of */
const poof = (s, x, y, size = 1, colours = ['#ffffff', '#e4d3ff', '#b496f5']) => {
  s.world.sounds.effect('pop', { x });
  for (let i = 0; i < 22; i++)
    s.bit(x + rnd(-9, 9) * s.u * size, y + rnd(-9, 9) * s.u * size, {
      color: one(colours),
      size: rnd(4, 9) * s.u,
      ms: rnd(420, 800),
      to: [[rnd(-20, 20) * s.u * size, rnd(-22, 8) * s.u * size, 0]],
    });
};
/* A picture on the page that is where `it` says: x and y its bottom middle, turn, flip, upside down, size. by: whom it
   belongs to right now */
const piece = (s, pic, by, k = by.cell) => {
  const p = s.prop(pic, -999, -999, '', { cell: k }),
    it = {
      x: -999,
      y: -999,
      turn: 0,
      flip: false,
      over: false,
      size: 1,
      by,
      pic,
      k,
      el: p.el,
      away: ms => ((it.gone = true), p.away(ms)),
    };
  s.tick(() => {
    if (it.gone) return false;
    it.follow?.();
    if (it.by) carried(p.el, it.by);
    p.el.style.transformOrigin = '50% 100%';
    p.el.style.transform =
      `translate(${crisp(it.x - (pic.w * k) / 2)}px,${crisp(it.y - pic.h * k)}px) rotate(${it.turn}rad)` +
      ` scale(${it.flip ? -it.size : it.size},${it.size})${it.over ? ` translateY(-100%) scaleY(-1)` : ''}`;
    return true;
  });
  return it;
};

/* ---- the one that lives on somebody ---- */
/* the part of a drawing with something on it, over a few frames */
const bounds = (P, l) => {
  let [x0, y0, x1, y1] = [P.W, P.H, 0, 0];
  for (const px of l)
    px.forEach((c, i) => {
      if (!c) return;
      const x = i % P.W,
        y = Math.floor(i / P.W);
      [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x), Math.max(y1, y)];
    });
  return [x0, y0, x1 - x0 + 1, y1 - y0 + 1];
};
/* It takes off, and he is drawn without it until it is home again, or until the scene is over */
const release = (s, p) => {
  const P = p.pack,
    { id, without: bare } = P.rider,
    dress = P.dress(p.wears, p.colour),
    base = { ...dress, shadow: false },
    idle = P.states.idle[0],
    a = P.draw(idle, 0, base),
    b = P.draw(idle, 0, { ...base, [bare]: 1 }),
    [hx, hy, hw, hh] = bounds(P, [a.map((c, i) => c !== b[i] && (c || b[i]))]),
    [x0, y0, w, h] = bounds(
      P,
      [0, 2, 4].flatMap(f => [P.draw(id, f, { ...base, fly: 1 }), P.draw(id, f, { ...base, open: 1, eye: 'mad' })]),
    ),
    cut = o =>
      P.draw(id, Math.floor(now() / 60), { ...base, ...o }).filter((_, i) => {
        const x = i % P.W,
          y = Math.floor(i / P.W);
        return x >= x0 && x < x0 + w && y >= y0 && y < y0 + h;
      });
  const home = () => [p.x + facing(p) * (hx + hw / 2 - P.feet.x) * p.cell, p.y - (P.feet.y - hy - hh) * p.cell];
  const it = piece(s, { w, h, px: cut({}) }, p),
    way = P.faces || 1;
  Object.assign(it, { dir: p.dir, fly: 0, eye: 'open', open: 0 });
  [it.x, it.y] = home();
  const wear = on => {
    p.player.dress = on ? { ...P.dress(p.wears, p.colour), [bare]: 1 } : P.dress(p.wears, p.colour);
    p.player.redraw = true;
  };
  wear(true);
  s.risks.push(() => wear(false));
  let last = '';
  s.tick(() => {
    if (it.gone) return false;
    it.flip = it.dir !== way;
    const key = [it.fly && Math.floor(now() / 60), it.eye, it.open].join();
    if (key !== last) {
      last = key;
      paint(it.el, w, h, cut({ fly: it.fly, eye: it.eye, open: it.open }));
    }
    return true;
  });
  /* to: [x, y] or something that knows it, while it moves */
  it.to = async (to, ms = 500, high = 14) => {
    if (ms > 250) s.sound('flap', { x: it.x, loud: 0.5 });
    const at = typeof to === 'function' ? to : () => to,
      [xa, ya] = [it.x, it.y];
    it.fly = 1;
    if (Math.abs(at()[0] - xa) > 4) it.dir = at()[0] < xa ? -1 : 1;
    await s.carry(ms, t => {
      const [x, y] = at(),
        k = ease(t);
      it.x = lerp(xa, x, k);
      it.y = lerp(ya, y, k) - high * s.u * hill(t);
    });
  };
  it.tweet = (text = 'TWEET!') => {
    it.open = 1;
    s.sound(text === '♪' ? 'song' : 'alarm', { x: it.x, by: p });
    says(s, it.x, it.y - h * p.cell - 6 * s.u, text);
    s.wait(420).then(() => (it.open = 0));
  };
  it.back = async () => {
    it.eye = 'open';
    await it.to(home, 700, 22);
    wear(false);
    it.away(0);
  };
  return it;
};
/* a peck: it goes back a little, and then right at it */
const peck = async (s, bird, at, d) => {
  const [x, y] = at();
  bird.dir = d;
  bird.eye = 'mad';
  await bird.to([x - d * 16 * s.u, y - 8 * s.u], 200, 0);
  bird.dir = d;
  await bird.to(at, 110, 0);
  s.world.sounds.effect('knock', { x });
  s.burst(x + d * 5 * s.u, y - 6 * s.u, ['#ffd23f', '#ffffff'], 7, 16 * s.u, 2 * s.u);
};

/* the hat somebody has on, or gets on for this, and what is left without it */
const hatted = q => {
  let on = q.wears;
  if (!single(q) || !headOf(q)) on = one(q.pack.slots.head.filter(x => x !== q.pack.bald && x !== q.pack.wear[0].id));
  const bare = without(q, on);
  return { on, bare, hat: hatPic(q, on, bare), wear: x => q.costume(x === q.wears ? undefined : x) };
};
const headAt = (q, hat) => [q.x + facing(q) * hat.dx * q.cell, q.y - hat.dy * q.cell];

const CARROT = sketch(
  { o: '#5a2410', a: '#ff9a3d', b: '#e8702a', c: '#ffc27a' },
  '.....oooo',
  '..oooaaab',
  'ooaacabab',
  'oaaaababb',
  '.oobaaabb',
  '...oooooo',
);
const SPARKS = ['#ffe168', '#ff9a3d', '#ffffff', '#c39bff'];
/* what the spell can turn out to be. Each gets the stage, the guest and who it is, and gives back how to undo it */
const SPELLS = {
  tiny: async (s, x) => {
    s.sound('slide', { x: x.x });
    for (const k of [0.7, 1.1, 0.5, 0.8, 0.36]) {
      x.size = k;
      await x.wait(90);
    }
    x.act('scared', { rate: 1.4 }).then(() => x.size < 1 && x.loop(x.pick('scared')));
    return async () => {
      s.sound('whistle', { x: x.x });
      for (const k of [0.6, 0.45, 0.85, 0.7, 1.15, 1]) {
        x.size = k;
        await x.wait(80);
      }
    };
  },
  float: async (s, x) => {
    const y0 = x.y;
    x.air = true;
    x.on = '';
    x.loop(x.pick('scared'));
    s.sound('ufo', { x: x.x });
    let up = 0,
      on = true;
    x.over(900, t => (up = ease(t)));
    const t0 = now();
    x.every(() => {
      if (on) x.y = y0 - up * (46 + 5 * Math.sin((now() - t0) / 330)) * s.u;
      return !on;
    });
    await x.wait(900);
    return async () => {
      on = false;
      await x.fall(0, 0);
    };
  },
  carrot: async (s, x) => {
    const it = piece(s, CARROT, x, s.u * 1.15);
    it.follow = () => {
      const [a, b] = mouth(x);
      it.flip = x.dir > 0;
      it.x = a + x.dir * 5 * s.u;
      it.y = b;
    };
    it.size = 0;
    s.sound('boing', { x: x.x });
    await x.over(260, t => (it.size = 1.5 * hill(t * 0.7)));
    it.size = 1.2;
    x.act('scared', { rate: 1.4 }).then(() => x.loop(x.pick('thinking')));
    return async () => it.away(0);
  },
};

export const MISCHIEF = {
  /* The bird that lives on somebody chases somebody much bigger. He only notices when it is gone */
  peck: {
    lead: p => !!p.pack.pranks?.peck && !!p.pack.rider,
    mood: -1,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q);
      if (!g) return;
      const [a, b] = p.range(),
        side = q.x < p.x ? -1 : 1,
        room = near(p, q, 1.3),
        x0 = clamp(p.x, a + (side < 0 ? room : 0), Math.max(a, b - (side > 0 ? room : 0)));
      aside(s, x0 - p.half - (side < 0 ? q.half * 2 : 0), x0 + p.half + (side > 0 ? q.half * 2 : 0));
      const comes = g.do(async x => {
        await come(x, s, clamp(x0 + side * room, ...x.range()), 'walk');
        face(x, x0);
        await x.act('hello', { rate: 1.3 });
        x.loop(x.pick('quiet'));
      });
      await s.walk(x0);
      face(p, q.x);
      p.loop('idle' in p.pack.anims ? 'idle' : p.idle());
      await s._(comes);
      /* that is close enough */
      const bird = release(s, p),
        head = () => [q.x - Math.sign(q.x - bird.x || 1) * q.half * 0.5, q.y - q.high * 0.8];
      bird.eye = 'mad';
      await bird.to([bird.x, bird.y - 16 * u], 350, 0);
      await bird.to([q.x - side * (q.half + 12 * u), q.y - q.high * 0.95], 420, 6);
      bird.dir = side;
      bird.tweet();
      await s.wait(900);
      bird.tweet();
      await s.wait(700);
      s.eyes = () => q.x;
      s.react('notice');
      await peck(s, bird, head, side);
      g.do(x => x.loop(x.pick('scared')));
      await peck(s, bird, head, side);
      /* and off he goes, there and back, with the bird right behind him */
      let run = true;
      const flees = g.do(async x => {
        let d = side;
        for (let i = 0; i < 3; i++) {
          const [c, e] = x.range(),
            to = d > 0 ? e : c;
          if (i) await x.jump(x.ground, clamp(x.x + d * 70 * u, c, e), { high: 34 * u });
          if ((p.x - x.x) * d > 0) {
            await x.stride(p.x - d * near(p, x, 1.25), runs(x));
            await x.jump(x.ground, clamp(p.x + d * near(p, x, 1.25), c, e), { high: p.high + 16 * u });
          }
          await x.stride(to, runs(x));
          d = -d;
        }
        face(x, p.x);
        x.loop(x.pick('scared'));
      }, 22000);
      flees.then(() => (run = false));
      bird.fly = 1;
      let next = now() + 300;
      const goes = () => [q.x - q.dir * (q.half * 0.6 + 7 * u), q.y - q.high * 0.95];
      s.tick(() => {
        if (!run) return false;
        const [x, y] = goes(),
          k = 0.16;
        bird.dir = q.x < bird.x ? -1 : 1;
        bird.x += (x - bird.x) * k;
        bird.y += (y + Math.sin(now() / 70) * 4 * u - bird.y) * k;
        if (now() > next && Math.abs(x - bird.x) < 26 * u) {
          next = now() + 620;
          s.world.sounds.effect('knock', { x: bird.x });
          s.burst(bird.x + bird.dir * 8 * u, bird.y - 4 * u, ['#ffd23f', '#ffffff'], 6, 16 * u, 2 * u);
          if (Math.random() < 0.3) bird.tweet();
        }
        return true;
      });
      s.passes = true; // all over the place: whoever watches stays where they are
      await s._(flees);
      s.passes = false;
      s.react('laugh');
      /* up on his head: it has won */
      const top = crownOf(q);
      await bird.to(top, 420, 12);
      bird.follow = () => ([bird.x, bird.y] = top());
      bird.fly = 0;
      bird.eye = 'happy';
      for (let i = 0; i < 3; i++) {
        bird.tweet('♪');
        await s.wait(520);
      }
      /* something is missing */
      s.voice(p);
      says(s, ...over(p), '?', '#ffffff', 22, 1300);
      for (const d of [-1, 1]) {
        p.dir = d;
        p.loop(p.pick('quiet'));
        await s.wait(480);
      }
      face(p, q.x);
      s.voice(p);
      says(s, ...over(p), '!', '#ff5f6d', 24, 1000);
      await s.wait(650);
      await s.walk(q.x - Math.sign(q.x - p.x) * near(p, q, 1.02), 'run');
      face(p, q.x);
      g.do(x => (face(x, p.x), x.loop(x.pick('quiet'))));
      p.act('tap', { rate: 1.2 });
      await s.wait(900);
      s.voice(p);
      says(s, ...over(p), 'Sorry!', '#ffffff', 14, 1400);
      await s.wait(900);
      bird.follow = null;
      await bird.back();
      p.loop(p.idle());
      await s._(g.do(x => x.act('tap', { rate: 1.3 })));
    },
  },
  /* it moves into somebody's hat, and won't come out */
  nest: {
    lead: p => !!p.pack.pranks?.nest && !!p.pack.rider,
    with: p => !!p.pack.slots?.head,
    mood: -1,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q),
        { on, bare, hat, wear } = hatted(q);
      if (!g || !hat) return;
      const gap = near(p, q) + Math.max(hat.w, 20) * q.cell + 40 * u,
        [side, x0] = stage(p, q, gap),
        at = x0 + side * (p.half + 14 * u + (hat.w * q.cell) / 2);
      aside(
        s,
        Math.min(x0 - side * p.half, x0 + side * (gap + q.half)),
        Math.max(x0 - side * p.half, x0 + side * (gap + q.half)),
      );
      let taken = false;
      const comes = g.do(async x => {
        await come(x, s, clamp(x0 + side * gap, ...x.range()), 'walk');
        if (on !== x.wears) x.costume(on);
        face(x, x0);
        await x.act('done', { rate: 1.3 });
        x.loop(x.idle());
      });
      await s.walk(x0);
      face(p, at);
      p.loop('idle' in p.pack.anims ? 'idle' : p.idle());
      await s._(comes);
      await s.wait(300);
      const bird = release(s, p);
      const over1 = () => {
        const [x, y] = headAt(q, hat);
        return [x, y - hat.h * q.cell];
      };
      await bird.to(over1, 900, 22);
      bird.eye = 'happy';
      await s.wait(350);
      /* up with it. It is heavier than it looks */
      const it = piece(s, hat, q);
      it.flip = facing(q) < 0;
      [it.x, it.y] = headAt(q, hat);
      q.costume(bare);
      taken = true;
      const under = () => {
        it.x = bird.x;
        it.y = bird.y + hat.h * q.cell;
      };
      it.follow = under;
      s.eyes = () => it.x;
      s.react('notice');
      await bird.to([bird.x + 3 * u, bird.y - 22 * u], 520, 0);
      g.do(x => x.act('scared', { rate: 1.3 }));
      const ground = s.ground.y;
      await bird.to([at, ground - hat.h * q.cell - 20 * u], 900, 6);
      it.follow = null;
      it.by = p;
      s.sound('whoosh', { x: at, loud: 0.5 });
      await s.carry(240, t => {
        it.turn = Math.PI * t;
        it.y = lerp(ground - 20 * u, ground, t) - (t < 1 ? hat.h * q.cell * hill(t) : 0);
      });
      it.turn = 0;
      it.over = true;
      it.y = ground;
      s.world.sounds.effect('thump', { x: at, loud: 0.4 });
      /* in it goes: only its head looks out */
      it.el.before(bird.el);
      const inside = [at, ground - Math.max(3, hat.h - 9) * q.cell],
        peeps = [at, inside[1] - 7 * u];
      await bird.to([at, ground - (hat.h + 5) * q.cell], 300, 8);
      await bird.to(inside, 260, 0);
      bird.fly = 0;
      for (let i = 0; i < 3; i++) {
        bird.tweet('♪');
        await s.wait(480);
      }
      /* may I? No */
      const edge = at + side * ((hat.w / 2) * q.cell + q.half + 4 * u);
      for (let i = 0; i < 2; i++) {
        const tries = g.do(async x => {
          await x.walk(clamp(edge, ...x.range()));
          face(x, at);
          x.loop(x.pick('quiet'));
        });
        await s._(tries);
        await s.wait(300);
        bird.eye = 'mad';
        bird.dir = side;
        await bird.to(peeps, 120, 0);
        bird.fly = 0;
        bird.tweet('MINE!');
        const back = g.do(async x => {
          const x1 = x.x;
          x.loop(x.pick('scared'));
          await x.over(260, t => (x.x = clamp(x1 + side * 34 * u * ease(t), ...x.range())));
        });
        await s._(back);
        await s.wait(500);
        await bird.to(inside, 160, 0);
        bird.fly = 0;
        bird.eye = i ? 'shut' : 'happy';
        await s.wait(400);
      }
      s.react('laugh');
      await s._(g.do(x => sulk(x)));
      /* he has a word with it */
      await s.walk(at - side * ((hat.w / 2) * q.cell + p.half * 1.05));
      face(p, at);
      await s._(p.act('tap', { rate: 1.3 }));
      bird.eye = 'open';
      bird.fly = 1;
      await bird.back();
      const down = p.x;
      await s._(g.do(x => x.walk(clamp(edge, ...x.range()))));
      face(q, down);
      const [xa, ya] = [it.x, it.y];
      it.by = q;
      it.over = false;
      it.turn = 0;
      await s.carry(420, t => {
        const [x, y] = headAt(q, hat);
        it.x = lerp(xa, x, t);
        it.y = lerp(ya, y, t) - 16 * u * hill(t);
        it.turn = Math.PI * (1 - t);
      });
      it.away(0);
      s.sound('pop', { x: q.x });
      if (taken) wear(on);
      /* it left something behind */
      for (let i = 0; i < 4; i++)
        s.bit(q.x + rnd(-4, 4) * u, q.y - q.high, {
          color: one(['#ffd23f', '#fff0b0']),
          size: 2.5 * u,
          delay: i * 160,
          ms: 1500,
          to: [
            [9 * u, 14 * u, 1],
            [-7 * u, 28 * u, 1],
            [5 * u, 44 * u, 0],
          ],
        });
      await s._(g.do(x => x.act('tap', { rate: 1.3 })));
      p.loop(p.idle());
    },
  },
  /* he only wanted to magic somebody a snack */
  spell: {
    lead: p => !!p.pack.pranks?.spell && !!p.pack.spell,
    mood: 1,
    play: async (s, q, kind = one(Object.keys(SPELLS))) => {
      const p = s.pet,
        u = s.u,
        S = p.pack.spell,
        [g] = s.invite(true, q),
        food = one(q.pack.foods),
        plate = q.pack.thing(food.id);
      if (!g) return;
      const gap = near(p, q) + 62 * u,
        [side, x0] = stage(p, q, gap, S.side);
      aside(
        s,
        Math.min(x0 - side * p.half, x0 + side * (gap + q.half)),
        Math.max(x0 - side * p.half, x0 + side * (gap + q.half)),
      );
      const comes = g.do(async x => {
        await come(x, s, clamp(x0 + side * gap, ...x.range()), 'walk');
        face(x, x0);
        x.loop(x.pick('quiet'));
      });
      await s.walk(x0);
      face(p, x0 + side);
      p.loop(p.pick('quiet'));
      await s._(comes);
      /* what it is thinking of */
      const wish = piece(s, plate, q, u),
        [wx, wy] = [q.x, q.y - q.high - 12 * u],
        bubble = s.box(
          wx - 17 * u,
          wy - 28 * u,
          34 * u,
          32 * u,
          'background:#fff;border-radius:50%;box-shadow:0 0 0 2px #241822',
        );
      const dots = [
        [6, 5],
        [3, 9],
      ].map(([n, k]) =>
        s.box(wx - 10 * u, wy + k * u - 3 * u, n * u, n * u, 'background:#fff;border-radius:50%;box-shadow:0 0 0 2px #241822'),
      );
      bubble.el.after(wish.el);
      wish.by = null;
      wish.x = wx;
      wish.y = wy - 12 * u + (plate.h / 2) * u;
      s.sound('pop', { x: q.x, loud: 0.5 });
      await s.wait(1700);
      await s._(p.act('hello', { rate: 1.4 }));
      for (const x of [bubble, wish, ...dots]) x.away(200);
      /* a spell flies over */
      const cast = async () => {
        const turn = s.play(S.play);
        await s.wait((S.f / p.pack.fps(S.play)) * 1000 - 180);
        s.sound('magic'); // it goes off a moment later
        await s.wait(180);
        const [xa, ya] = [p.x + p.dir * S.at[0] * p.cell, p.y - S.at[1] * p.cell],
          to = [q.x, q.y - q.high * 0.55];
        for (let i = 0; i < 26; i++) {
          const w = rnd(-7, 7) * u;
          s.bit(xa, ya, {
            color: one(SPARKS),
            size: rnd(2, 4.5) * u,
            delay: i * 14,
            ms: 520,
            to: [
              [(to[0] - xa) * 0.35, (to[1] - ya) * 0.3 - 16 * u + w, 1],
              [(to[0] - xa) * 0.7, (to[1] - ya) * 0.7 - 12 * u - w, 1],
              [to[0] - xa, to[1] - ya, 1],
            ],
          });
        }
        await s.wait(560);
        return { done: turn }; // not the promise itself, that would wait for it
      };
      let undo = null,
        again = false;
      let turn = await cast();
      poof(s, q.x, q.y - q.high * 0.5, 1.3);
      const odd = g.do(async x => {
        x.loop(x.pick('scared'));
        undo = await SPELLS[kind](s, x);
        await until(x, () => again, 16000);
        poof(s, x.x, x.y - q.high * 0.5, 1.3);
        await undo();
        x.loop(x.pick('quiet'));
      }, 24000);
      await s._(turn.done);
      p.loop(p.pick('scared'));
      s.eyes = () => q.x;
      s.react('ouch');
      s.sound('sting');
      s.voice(p);
      says(s, ...over(p), 'Oops!', '#ffffff', 16, 1300);
      await s.wait(2600);
      p.loop(p.pick('thinking'));
      await s.wait(1300);
      turn = await cast();
      again = true;
      await s._(odd);
      /* and there it is, a little late */
      const fx = q.x + q.dir * q.reach,
        it = piece(s, plate, q, u);
      it.x = fx;
      poof(s, fx, s.ground.y - 78 * u, 0.8);
      await s.carry(430, t => (it.y = s.ground.y - 70 * u * (1 - t * t)));
      s.world.sounds.effect('thump', { x: fx, loud: 0.4 });
      await s.carry(200, t => (it.y = s.ground.y - 7 * u * hill(t)));
      await s._(turn.done);
      const eats = g.do(async x => {
        await x.wait(350);
        s.wait(60).then(() => it.away(0));
        await x.play(food.eat, { item: food.id, skip: food.skip, rate: 1.2 });
        await x.act('thanks');
      }, 16000);
      p.loop(p.pick('quiet'));
      await s.wait(900);
      await s._(p.act('done'));
      s.react('laugh');
      p.loop(p.pick('quiet'));
      await s._(eats);
    },
  },
  /* it is so small, and it wants to go home. He gives them something else for it */
  setfree: {
    lead: p => !!p.pack.pranks?.setfree && !!p.pack.foods.some(f => f.id === 'fish'),
    with: p => !!p.pack.fishes,
    mood: 1,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        F = q.pack.fishes,
        [g] = s.invite(true, q),
        [a, b] = q.range();
      if (!g) return;
      const turns = q.pack.turn !== 'dir',
        dir = turns ? (q.x > (a + b) / 2 ? -1 : 1) : 1,
        side = Math.sign(F.at) * (turns ? dir : 1),
        reach = Math.abs(F.at) * u,
        room = reach + p.half * 2 + 60 * u,
        x0 = clamp(side > 0 ? Math.min(q.x, b - room) : Math.max(q.x, a + room), a, b);
      aside(s, Math.min(x0 - side * q.half, x0 + side * room), Math.max(x0 - side * q.half, x0 + side * room));
      let caught = false,
        gone = false;
      const fishing = g.do(async x => {
        await come(x, s, x0, 'walk');
        x.dir = dir;
        for (const id of F.first) await x.play(id, { on: !!x.pack.chains?.[id] });
        caught = true;
        x.loop(x.pick('catch'));
        await until(x, () => gone, 14000);
        await x.act('robbed');
        face(x, p.x);
        x.loop(x.pick('quiet'));
      }, 40000);
      await s._(p.walk(clamp(x0 + side * (reach + 58 * u), ...p.range())));
      p.dir = -side;
      p.loop(p.pick('quiet'));
      await s._(until(p, () => caught || !g.here, 26000));
      if (!caught) return;
      /* no! */
      await s.wait(500);
      p.loop(p.pick('scared'));
      s.voice(p);
      says(s, ...over(p), 'Oh no!', '#ffffff', 15, 1200);
      await s.wait(1200);
      const pic = q.pack.thing(F.item),
        pond = [x0 + side * reach, s.ground.y];
      await s.walk(x0 + side * (reach + p.half * 1.15));
      p.dir = -side;
      /* gently, off the hook */
      if (p.pack.hands) p.pack.hands.items.nothing ??= () => {};
      const got = s.play(p.pick('take'), { item: 'nothing' });
      await s.wait(secs(p, p.pick('take')) * 340);
      const fish = piece(s, pic, p, u);
      fish.follow = () => {
        const [x, y] = mouth(p);
        fish.x = x + p.dir * 3 * u;
        fish.y = y + (pic.h / 2) * u + Math.sin(now() / 60) * u;
      };
      gone = true;
      await s._(got);
      p.loop(p.pick('quiet'));
      await s.wait(700);
      /* and back into the water with it */
      fish.follow = null;
      const [xa, ya] = [fish.x, fish.y];
      await s.carry(620, t => {
        fish.x = lerp(xa, pond[0], t);
        fish.y = lerp(ya, pond[1] + 2 * u, t) - 34 * u * hill(t);
        fish.turn = -side * t * 2.6;
      });
      fish.el.style.visibility = 'hidden';
      const wet = F.item === 'fish' ? undefined : ['#ff9a3d', '#ffe168', '#f0503c'];
      s.sound(wet ? 'fire' : 'splash', { x: pond[0] });
      if (wet) s.burst(...pond, wet, 16, 30 * u, 2 * u);
      else splash(s, ...pond, 16, 30);
      await s.wait(420);
      /* it jumps once more, to say thank you */
      s.sound('twinkle', { x: pond[0] });
      fish.el.style.visibility = '';
      s.bit(pond[0], pond[1] - 34 * u, {
        text: '♥',
        color: '#ff6f91',
        size: 20,
        ms: 1300,
        to: [
          [0, -12 * u, 1],
          [0, -20 * u, 0],
        ],
      });
      await s.carry(760, t => {
        fish.x = pond[0] + side * 6 * u * (t - 0.5);
        fish.y = pond[1] + 2 * u - 30 * u * hill(t);
        fish.turn = -side * lerp(-1.4, 1.4, t);
      });
      fish.away(0);
      s.sound(wet ? 'crackle' : 'drip', { x: pond[0] });
      if (wet) s.burst(...pond, wet, 10, 22 * u, 2 * u);
      else splash(s, ...pond, 10, 22);
      s.react('gotcha', { most: 1 });
      await s._(p.act('tickle', { rate: 1.3 }));
      await s._(fishing);
      /* something for it instead */
      await s.walk(x0 + side * (q.half + p.lays + 14 * u));
      face(p, q.x);
      await s._(p.play('give', { item: 'shell' }));
      const shell = piece(s, p.pack.thing('shell'), p, u);
      shell.x = p.x + p.dir * p.lays;
      shell.y = s.ground.y;
      p.loop(p.pick('quiet'));
      const own = borrow(q.pack, p.pack, 'shell');
      await s._(
        g.do(async x => {
          face(x, shell.x);
          await x.walk(shell.x - x.dir * x.lays);
          face(x, shell.x);
          if (own) {
            shell.away(0);
            await x.play(x.pick('take'), { item: own });
            x.item = own;
            x.loop(x.pack.moves.carry.id, { item: own, rate: 0.01 });
            await x.wait(500);
            says(s, ...over(x), '♥', '#ff6f91', 22, 1200);
            await x.wait(900);
            x.item = null;
          }
          await x.act('thanks');
        }, 16000),
      );
      await s._(p.act('done'));
    },
  },
  /* he only wants to say good morning */
  morning: {
    lead: p => !!p.pack.pranks?.morning && has(p, 'shout'),
    several: true,
    mood: -1,
    play: async (s, l) => {
      const p = s.pet;
      await s.gather(l);
      s.shade(0.42);
      l.forEach((g, i) =>
        g.do(async x => {
          face(x, p.x);
          await x.wait(200 + i * 260);
          x.loop(x.pick('asleep'));
        }),
      );
      await s.wait(500);
      p.loop(p.pick('asleep'));
      s.sound('cricket', { loud: 0.4 });
      await s.wait(2600);
      /* the sun is up, and so is he */
      s.shade(0);
      s.sound('bell', { loud: 0.5 });
      await s.wait(700);
      await s._(p.act('waking', { rate: 1.2 }));
      face(p, l[0].pet.x);
      await s._(p.act('done', { rate: 1.2 }));
      p.loop(p.pick('quiet'));
      s.voice(p);
      says(s, ...over(p), 'Good morning…', '#ffffff', 13, 1300);
      await s.wait(1300);
      const id = p.pick('shout'),
        call = s.play(id);
      await s.wait(secs(p, id) * 260);
      s.quake(0.8);
      s.shake(7);
      await s.all(
        l.map(g =>
          g.do(async x => {
            await x.fall(0, -rnd(560, 700));
            x.loop(x.pick('scared'));
          }),
        ),
      );
      await s._(call);
      p.loop(p.pick('quiet'));
      await s.wait(500);
      /* wide awake, all of them. And they know who it was */
      for (const g of l) {
        g.do(x => {
          face(x, p.x);
          x.loop(x.pick('quiet'));
        });
        await s.wait(180);
      }
      s.sound('sting');
      await s.wait(700);
      s.voice(p);
      says(s, ...over(p), '…is it early?', '#ffffff', 13, 1500);
      await s.wait(600);
      s.sound('cricket');
      await s.wait(900);
      p.loop(p.pick('asleep'));
      await s.wait(900);
      await s.all(l.map(g => g.do(x => sulk(x))));
      await s.wait(900);
      await s._(p.act('waking', { rate: 1.4 }));
    },
  },
  /* his fountain takes somebody's hat along, and it dances on top of it */
  hatjet: {
    lead: p => !!p.pack.pranks?.hatjet,
    with: p => !!p.pack.slots?.head,
    mood: -1,
    play: async (s, q) => {
      const p = s.pet,
        u = s.u,
        [g] = s.invite(true, q),
        { on, bare, hat, wear } = hatted(q);
      if (!g || !hat) return;
      const gap = near(p, q, 1.25),
        [side, x0] = stage(p, q, gap);
      aside(
        s,
        Math.min(x0 - side * p.half, x0 + side * (gap + q.half)),
        Math.max(x0 - side * p.half, x0 + side * (gap + q.half)),
      );
      const comes = g.do(async x => {
        await come(x, s, clamp(x0 + side * gap, ...x.range()), 'walk');
        if (on !== x.wears) x.costume(on);
        face(x, x0);
        await x.act('done', { rate: 1.3 });
        x.loop(x.idle());
      });
      await s.walk(x0);
      face(p, x0 + side);
      p.loop(p.pick('quiet'));
      await s._(comes);
      /* a deep breath, and over it goes: right at the hat */
      const water = jet(s, p, Math.min(50, (s.ground.y - p.high) / u - 34 - hat.h));
      const hits = s.play('spout');
      await s.wait(((15 / p.pack.fps('spout')) * 1000) | 0);
      const from = [p.x, water.foot() - 6 * u],
        to = headAt(q, hat);
      s.world.sounds.effect('splash', { x: p.x });
      for (let i = 0; i < 46; i++)
        s.bit(...from, {
          color: one(['#8fd8ff', '#5bb6f2', '#d8f3ff']),
          size: rnd(2, 4) * u,
          delay: i * 12,
          ms: 420,
          to: [
            [(to[0] - from[0]) * 0.35, -20 * u + rnd(-3, 3) * u, 1],
            [(to[0] - from[0]) * 0.75, -14 * u + rnd(-3, 3) * u, 1],
            [to[0] - from[0] + rnd(-4, 4) * u, to[1] - from[1] - (hat.h / 2) * q.cell, 0.9],
          ],
        });
      await s.wait(420);
      const it = piece(s, hat, q);
      it.flip = facing(q) < 0;
      [it.x, it.y] = to;
      q.costume(bare);
      splash(s, to[0], to[1], 16, 26);
      g.do(async x => {
        x.loop(x.pick('scared'));
      });
      s.eyes = () => it.x;
      s.react('ouch');
      it.by = p;
      s.carry(900, t => (water.level = ease(t)));
      const t0 = now(),
        lands = () => [p.x + Math.sin((now() - t0) / 240) * 4 * u, water.top() + 3 * u];
      await s.carry(900, t => {
        const [x, y] = lands();
        it.x = lerp(to[0], x, ease(t));
        it.y = lerp(to[1], y, ease(t)) - 34 * u * hill(t);
        it.turn = -side * Math.PI * 2 * ease(t);
      });
      /* it dances */
      it.follow = () => {
        const k = (now() - t0) / 1000;
        [it.x, it.y] = lands();
        it.y -= Math.abs(Math.sin(k * 7)) * 7 * u;
        it.turn = Math.sin(k * 5) * 0.45;
      };
      await s._(hits);
      p.loop(p.pack.anims.shower ? 'shower' : p.pick('party'));
      s.every(420, () => water.level > 0.5 && note(s, p));
      await s.wait(1300);
      s.react('laugh');
      /* so close */
      await s._(
        g.do(async x => {
          for (let i = 0; i < 2; i++) {
            const y0 = x.y;
            x.air = true;
            x.loop(x.pick('leap'));
            await x.over(620, t => (x.y = y0 - 38 * u * hill(t)));
            x.land(s.ground, x.x);
            await x.wait(260);
          }
          await sulk(x);
          x.loop(x.pick('quiet'));
        }, 14000),
      );
      await s.wait(300);
      /* down it comes, onto the wrong head */
      it.follow = null;
      const seat = crown(p),
        head = () => [p.x + facing(p) * seat.x * p.cell, p.y - seat.y * p.cell],
        [xa, ya, ta] = [it.x, it.y, it.turn];
      p.loop(p.pick('quiet'));
      s.carry(700, t => (water.level = 1 - ease(t)));
      s.sound('slide');
      await s.carry(760, t => {
        const [x, y] = head();
        it.x = lerp(xa, x, t);
        it.y = lerp(ya, y, t * t);
        it.turn = ta * (1 - t);
      });
      it.follow = () => ([it.x, it.y] = head());
      await s._(p.act('done', { rate: 1.2 }));
      p.loop(p.pick('quiet'));
      await s.wait(500);
      it.follow = null;
      s.sound('whoosh', { loud: 0.5 });
      const [xb, yb] = [it.x, it.y];
      it.by = q;
      await s.carry(520, t => {
        const [x, y] = headAt(q, hat);
        it.x = lerp(xb, x, t);
        it.y = lerp(yb, y, t) - 24 * u * hill(t);
        it.turn = side * Math.PI * 2 * t;
      });
      it.away(0);
      wear(on);
      s.sound('pop', { x: q.x });
      s.burst(...headAt(q, hat), ['#8fd8ff', '#d8f3ff'], 8, 14 * u, 2 * u);
      water.away();
      await s._(g.do(x => x.act('tap', { rate: 1.3 })));
      await s._(p.act('tickle', { rate: 1.2 }));
    },
  },
};
/* the top of somebody's head, whatever he wears */
const crownOf = q => {
  const c = crown(q);
  return () => [q.x + facing(q) * c.x * q.cell, q.y - Math.min(q.high, Math.max(c.y * q.cell, q.high * 0.72))];
};
