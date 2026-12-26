/* An easter egg can take another turn: somebody else walks into it and steals the show, and the end belongs to both.
     for      which easter eggs it can happen to, as 'mascot:easter egg'; none: any that is one drawing on one spot
     by       who can do it, a test on the other one
     nice     nobody minds afterwards
     play     s is the stage of the one whose easter egg it is, g the one who walks in, id the drawing that belongs to it
   The easter egg counts as found all the same.
   A thing in a scene looks the same from start to end: it is drawn by the easter egg it comes from (`props` in the pack), whoever
   holds it draws that very picture (lend), and it lies as far to the front as whoever it belongs to (`of`). The easter egg itself
   goes on until the other one is there (`stay`, then player.go()), so nothing vanishes and nothing starts over. */
import { floorOf, holds, mouth } from './hands.js';
import { clamp, one } from './rules.js';
import { ease, hill, lerp, now } from './util.js';
import { hop, sketch, splash, until } from './plays.js';
import { RIVALS } from './rivals.js';
import { MOVERS } from './neighbours.js';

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
/* once its easter egg is at that frame */
const at = (s, f, p = s.pet) => s._(until(p, () => p.player.f >= f, 20000));
/* a thing of the pack's where it is in the drawing: its bottom middle on the screen */
const spot = (p, pic) => [p.x + pic.from[0] * p.cell, p.y - pic.from[1] * p.cell];
/* the same picture on its side, what was up is to the right now */
const onItsSide = ({ w, h, px, grip: [a, b] }) => ({
  w: h,
  h: w,
  px: Array.from({ length: w * h }, (_, i) => px[(h - 1 - (i % h)) * w + Math.floor(i / h)]),
  grip: [h - 1 - b, a],
});
/* the same picture upside down: the blade of a sword goes up from a hand */
const turnedOver = ({ w, h, px, grip: [a, b] }) => ({ w, h, px: [...px].reverse(), grip: [w - 1 - a, h - 1 - b] });
/* How somebody holds a sword: crosswise between the teeth, or upright in a hand */
const gripped = (q, pic) => (q.pack.hands?.up ? turnedOver(pic) : onItsSide(pic));
/* From now on it can carry this as if it were a thing of its own. False for one who can't: a mascot somebody made */
const lend = (q, id, pic) => {
  const h = q.pack.hands;
  if (!h) return false;
  h.items[id] ??= (d, x, y) => {
    const a = Math.round(x + h.at[0]) - pic.grip[0],
      /* in its hand by the grip, and on the ground once it is put down */
      b = Math.round(y) >= floorOf(q.pack) ? Math.round(y) - pic.h + 1 : Math.round(y + h.at[1]) - pic.grip[1],
      draw = () => {
        const fingers = (i, j) => h.cell && Math.abs(j - pic.grip[1]) < 3 && h.cell(d, a + i, b + j); // they close round it
        const l = pic.px.map((c, n) => c && !fingers(n % pic.w, Math.floor(n / pic.w)) && c);
        l.forEach((c, n) => c && h.rect(d, a + (n % pic.w), b + Math.floor(n / pic.w), 1, 1, c));
      };
    if (h.whole) h.whole(x, y, draw);
    else draw();
  };
  h.items[id].grip = h.at;
  return true;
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
  s.enter(x);
  if (x.key !== s.pet.key) return x.jump(s.ground, to);
  if (Math.sign(to - s.pet.x) !== Math.sign(x.x - s.pet.x)) return x.jump(s.ground, to, { high: s.pet.high + 14 * s.u });
  return x.walk(to, kind);
};
/* The fish has jumped out of the pond: he picks it up himself, and is as proud as can be. Now it is his, for everybody to see */
const landed = async (s, id) => {
  const p = s.pet;
  await at(s, 80);
  splash(s, p.x + p.dir * 36 * p.cell, s.ground.y - 2 * s.u, 14, 18); // that was the last of the pond
  lend(p, 'minnow', { ...MINNOW, grip: [4, 2] });
  await s.play(p.pick('take'), { item: 'minnow', dir: p.dir });
  p.loop(p.pack.moves.carry.id, { item: 'minnow', rate: 0.6 });
  s.says(p, 'Got it!', 1500);
  for (let i = 0; i < 2; i++) {
    const y = p.y;
    s.sound('hop');
    await s._(p.over(330, t => (p.y = y - 12 * s.u * hill(t))));
    p.y = y;
  }
  await s.wait(700);
  return o => s.play(id, { at: 80, stay: [84, 108], had: true, steady: true, dry: true, ...o });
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
/* what his wire is tied to */
const WIRE = '#8b97c9',
  DARK = '#241822',
  FIRE = ['#ffe168', '#ff9a3d', '#f0503c'],
  HOOK = sketch(
    { o: '#241822', m: '#9aa0b8', l: '#e4e7f4' },
    '...ooo...',
    '...o.o...',
    '...ooo...',
    '...olo...',
    'oo.olo.oo',
    'olooloolo',
    'omololomo',
    '.ommlmmo.',
    '..ooooo..',
  );
/* the big catch */
const MINNOW = sketch(
  { o: '#5a3a10', a: '#ffd23f', b: '#e8a02a', k: '#241822' },
  '.oooo.oo',
  'oaaaaoao',
  'oakaabbo',
  'obbbboao',
  '.oooo.oo',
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
export { at, beside, face, holds, lend, near, over, quick, sulk };
export const TWISTS = {
  ...RIVALS,
  ...MOVERS,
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
      cone.el.classList.add('pxm-back'); // over the dark, behind whoever stands in it
      let on = () => p.x;
      s.tick(() => {
        light.x += (on() - light.x) * 0.14;
        cone.at(light.x - W / 2, y - H);
        return true;
      });
      s.sound('key', { loud: 0.9 });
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
        s.sound('tada');
        s.burst(light.x, y - H * 0.6, ['#ffd45e', '#ffffff', '#ff9ec4'], 24, 100, 2 * u);
        await s.all([s._(p.act('done')), g.do(x => x.act('done'))]);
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
      await s.all([s._(p.act('done')), off]);
    },
  },
  /* somebody else pulls it out, at the first try */
  sword: {
    for: ['cobble:sword'],
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        S = p.pack.props.sword,
        held = gripped(q, S);
      const [d, to] = beside(p, q, near(p, q, 1.25));
      /* the first kid gives up, and there it is, still in the stone */
      const show = s.play(id, { stay: [60, 80], taken: true, to: d });
      await at(s, 34);
      await s._(
        g.do(async x => {
          await over(x, s, to, 'walk');
          x.dir = -d;
          await x.act('thinking');
        }, 14000),
      );
      await at(s, 60);
      /* one jump right over him, and it comes along */
      const [a, b] = q.range(),
        free = near(p, q, 1.25) + 14 * u, // the blade is in front of it
        e = p.x - d * free > a && p.x - d * free < b ? -d : d,
        end = clamp(p.x + e * free, a, b),
        [hx, hy] = spot(p, S),
        grip = [hx, hy - (S.h - S.grip[1] - 0.5) * p.cell];
      let sword = null;
      const leaps = g.do(async x => {
        const x0 = x.x,
          high = Math.max(20 * u, s.ground.y - grip[1] - (x.y - holds(x)[1])), // so its hand gets to the hilt
          top = e === d ? p.x + d * near(p, q, 0.5) : p.x;
        x.air = true;
        x.on = '';
        x.loop(x.pick('leap'));
        const mine = lend(x, 'sword', held);
        let t0 = 0;
        await x.over(900, t => {
          x.x = lerp(x0, end, t) + (e === d ? (top - x0) * hill(t) : 0);
          x.y = s.ground.y - high * hill(t);
          const [mx, my] = holds(x);
          if (!sword && (t > 0.5 || (t > 0.3 && Math.abs(mx - grip[0]) < 5 * u))) {
            /* plop */
            t0 = t;
            sword = s.prop(S, hx, hy, '', { of: [p, x], cell: p.cell });
            p.player.go(81);
            s.react('notice');
            s.sound('clang', { x: hx });
            s.burst(hx, grip[1], ['#ffe08a', '#ffffff', '#ffc53d'], 22, 90, 2 * u);
            if (x.pack.hands?.up) x.dir = -Math.sign(end - x0); // the hand on this side, or it goes right past its face
            if (mine) x.loop(x.pack.moves.carry.id, { item: 'nothing' }); // it holds out what it takes it with
          }
          if (!sword) return;
          /* Out of the stone and into its hand or its mouth, turning with it. What is moved here is the grip, and the picture
             hangs on that */
          const k = ease(Math.min(1, (t - t0) / 0.3)),
            side = x.mirrored ? -1 : 1,
            turn = side * Math.PI * (x.pack.hands?.up ? 1 : 0.5) * -k,
            c = lerp(1, x.cell / p.cell, k),
            ox = (S.w / 2 - S.grip[0] - 0.5) * p.cell * c,
            oy = (S.h / 2 - S.grip[1] - 0.5) * p.cell * c;
          const gx = lerp(grip[0], mx, k) + ox * Math.cos(turn) - oy * Math.sin(turn),
            gy = lerp(grip[1], my, k) + ox * Math.sin(turn) + oy * Math.cos(turn);
          sword.at(gx, gy + (S.h / 2) * p.cell, 0, turn, c);
          if (k === 1 && mine && !x.item) {
            x.item = 'sword';
            x.loop(x.pack.moves.carry.id, { item: 'sword' });
            sword.away(0);
          }
        });
        x.land(s.ground, x.x);
        x.dir = x.x < p.x ? 1 : -1;
        if (mine) {
          x.item = 'sword';
          x.loop(x.pack.moves.carry.id, { item: 'sword', rate: 0.01 });
          sword.away(0);
        } else {
          x.loop(x.pick('party'));
          s.tick(() => {
            if (!sword.el.isConnected || !x.pack) return false;
            const [mx, my] = mouth(x);
            sword.at(mx + (x.dir * S.h * x.cell) / 4, my + (S.h / 2) * p.cell, 0, (-x.dir * Math.PI) / 2, x.cell / p.cell);
            return !x.gone;
          });
        }
        await x.wait(500);
        /* look at that */
        s.sound('tada', { x: x.x });
        await x.over(420, t => (x.y = s.ground.y - 10 * u * hill(t)));
        x.y = s.ground.y;
        await x.wait(900);
        /* and out by the side with it */
        x.dir = e;
        await x.stride(e > 0 ? x.range()[1] : x.range()[0], x.pack.hands ? { ...x.pack.moves.carry, rate: 1.8 } : quick(x));
        await x.duck();
        x.item = null;
        sword.away(0);
        await x.wait(900);
        await x.rise();
        await x.act('tickle');
      }, 30000);
      await s._(until(p, () => !!sword, 9000));
      p.player.opts = { ...p.player.opts, to: e };
      await show;
      p.dir = e;
      if (!q.gone) await s.walk(clamp(q.x - e * near(p, q, 1.3), ...p.range()), 'run');
      await s._(p.act('failed'));
      await s._(leaps);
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
        s.sound('gulp', { x: hat });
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
      s.react('notice');
      s.sound('tada', { x: hat });
      s.burst(hat, lip - 10 * u, ['#ffd45e', '#ff9ec4', '#7fd46a', '#ffffff'], 30, 120, 2 * u);
      /* he waves his wand at it, the hat stays where it is until it is empty */
      await s._(until(p, () => !q.air && q.size === 1, 9000));
      await s.play(p.pick('scared'));
      await s._(out);
      s.react('laugh');
      await s.play('stuck-shrug');
    },
  },
  /* so calm, until somebody can't stand it */
  zen: {
    for: ['bruno:zen'],
    by: q => has(q, 'shout'),
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        [d, to] = beside(p, q, near(p, q, 1.5));
      /* he floats until it is there */
      s.play(id, { stay: [58, 106], waits: true });
      const comes = g.do(async x => {
        await over(x, s, to, 'walk');
        x.dir = -d;
        x.loop(x.pick('quiet'));
      });
      await at(s, 58);
      await s._(comes);
      await s.wait(500);
      const honk = g.do(shout);
      await s.wait(420);
      p.dir = d;
      await s._(p.fall(0, -260));
      s.react('ouch');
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
      /* he turns and turns, until there are two of them */
      const show = s.play(id, { stay: [24, 72] });
      await at(s, 24);
      const own = q.pack.intro('steal-ballet');
      const dance = g.do(async x => {
        await over(x, s, to, 'walk');
        x.dir = -d;
        await x.act('hello', { rate: 1.4 });
        await x.play('steal-ballet');
      }, 24000);
      await s._(until(p, () => q.player.id === 'steal-ballet' && q.player.f >= own + 28, 14000));
      /* round each other, as in the theatre */
      const c = (p.x + q.x) / 2,
        r = Math.abs(p.x - q.x) / 2;
      s.sound('waltz');
      await s.carry(1800, t => {
        p.x = clamp(c - d * r * Math.cos(Math.PI * ease(t)), ...p.range());
        q.x = clamp(c + d * r * Math.cos(Math.PI * ease(t)), ...q.range());
      });
      p.player.go();
      await show;
      s.set(p.pick('quiet'));
      await s._(dance);
      face(p, q);
      s.set(p.pick('done'));
      /* and the big leap at the end */
      await s._(
        g.do(async x => {
          const back = Math.sign(x.x - p.x) || 1;
          await x.walk(clamp(p.x + back * near(p, q, 2), ...x.range()));
          s.sound('whistle', { x: x.x });
          await hop(x, p.x, s.ground.y, 60 * u, 760);
          x.land(s.ground, x.x);
        }),
      );
      s.react('ouch');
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
        { mirror } = p.pack.props,
        full = mirror(p.player.dress, 82),
        far = -full.from[0] * p.cell,
        [a, b] = p.range(),
        room = Math.max(far + 14 * u, q.half + far);
      if (p.x - room < a - p.half) await s.walk(clamp(a - p.half + room, a, b));
      p.dir = -1;
      const show = s.play(id, { stay: [74, 89] });
      await at(s, 60);
      await s._(
        g.do(async x => {
          await over(x, s, clamp(p.x - far - x.half - 16 * u, ...x.range()), 'walk');
          x.dir = 1;
          x.loop(x.pick('quiet'));
        }, 14000),
      );
      await at(s, 74);
      await s.wait(500);
      /* the same mirror on its own, with nobody in it any more, so that somebody can stand behind it */
      const [mx, my] = [p.x - far, p.y],
        put = o =>
          s.prop(mirror({ ...p.player.dress, ...o }, 82), mx, my - full.from[1] * p.cell, '', { of: [p, q], cell: p.cell }),
        old = put(),
        clear = put({ empty: 2 }); // right behind it
      p.player.stay = null;
      s.set(p.pick('quiet'));
      void show;
      await s._(g.do(x => x.walk(clamp(mx, ...x.range()), 'sneak')));
      g.do(async x => {
        x.dir = 1;
        x.loop(x.pick('quiet'));
      });
      s.sound('twinkle', { x: mx });
      old.away(420);
      await s.wait(900);
      /* whatever he does, the one behind the glass does it too */
      for (let i = 0; i < 2; i++) {
        await s._(p.player.finish() ? p.away() : null);
        s.set(p.pick(i ? 'tickle' : 'hello'));
        await s.wait(450);
        g.do(x => x.act(i ? 'tickle' : 'hello', { rate: 1.2 }));
        await s.wait(1700);
        s.set(p.pick('thinking'));
        await s.wait(350);
        g.do(x => x.loop(x.pick('thinking')));
        await s.wait(1100);
      }
      s.react('laugh');
      const laughs = g.do(x => x.act('tickle'));
      await s.wait(500);
      await s.play(p.pick('scared'));
      await s._(p.fall(90, -300));
      await s._(laughs);
      s.sound('slide', { x: mx });
      await s.carry(420, t => clear.at(mx, my - full.from[1] * p.cell, clear.h * ease(t)));
      clear.away(0);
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
      /* it burns, or he is liquid, until something happens; then the rest of the drawing */
      const [stay, rest] = p.id === 'cobble' ? [[46, 64], 65] : [[63, 87], 112],
        show = s.play(id, { stay });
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
        s.sound('splash', { x: p.x });
        s.react('notice');
        spray(
          s,
          () => [q.x - d * 2 * u, q.y - q.high * 1.1],
          () => [p.x, p.y - p.high * 0.5],
          1700,
        );
        await s.wait(700);
        s.sound('fire', { x: p.x });
        steam(s, p, 30);
        await at(s, stay[0]);
        p.player.go(rest);
        await s.all([show, s._(wet)]);
        s.set(p.pick('quiet'));
        await s._(g.do(x => x.act('done')));
        p.dir = d;
        await s._(p.act('thanks'));
        s.world.together.bond(p, q, 2);
        return;
      }
      /* or there are two who think so */
      const sits = g.do(async x => {
        await over(x, s, to, 'walk');
        x.dir = -d;
        await x.play('steal-fine');
      }, 24000);
      await s._(sits);
      await at(s, stay[0]);
      p.player.go(rest);
      g.do(x => x.loop(x.pick('quiet')));
      await show;
      await s.all([s._(p.act('tickle')), g.do(x => x.act('tickle'))]);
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
      const mine = s.play(id, { stay: [38, 40], duel: true });
      let ready = false;
      const his = g.do(async x => {
        await over(x, s, to);
        x.dir = -d;
        ready = true;
        await x.play('steal-saber', { stay: [31, 33], duel: true });
        x.loop(x.pick('quiet'));
      }, 30000);
      await s._(until(p, () => ready && q.player.id === 'steal-saber' && q.player.f >= 31, 12000));
      await at(s, 38);
      await s.wait(300);
      s.sound('saber');
      const x0 = p.x,
        x1 = q.x,
        HIT = [
          [31, 27],
          [45, 37],
          [59, 47],
        ];
      /* both strike at once, and the sparks fly where the blades meet */
      for (let i = 0; i < 7; i++) {
        const k = i % 2 ? 1 : -1;
        p.player.go(HIT[i % 3][0]);
        q.player.go(HIT[i % 3][1]);
        s.wait(90).then(() => {
          s.sound('clang', { x: (p.x + q.x) / 2, loud: 0.6, pitch: 1.1 + (i % 3) * 0.18 });
          s.burst((p.x + q.x) / 2, s.ground.y - rnd(18, 30) * u, ['#ffffff', '#8fe3ff', '#ff9ec4', '#ffe08a'], 9, 46, 1.5 * u);
        });
        await s.carry(260, t => {
          p.x = clamp(x0 + d * k * 5 * u * hill(t), ...p.range());
          q.x = clamp(x1 + d * k * 5 * u * hill(t), ...q.range());
        });
        await s.wait(150);
      }
      /* enough, both put it away */
      s.react('laugh');
      p.player.go(98);
      q.player.go(66);
      await s._(Promise.all([mine, his]));
      await s.all([s._(p.act('thanks')), g.do(x => x.act('done'))]);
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
        plate = s.prop(PLATE, mid, y, '', { of: [p, q] });
      s.set(p.idle());
      await s.carry(420, t => plate.at(mid, y, (1 - ease(t)) * plate.h));
      s.sound('clink', { x: mid });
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
      const along = k => {
        const [a, b, c, e] = sag(),
          len = Math.abs(c - a);
        return [lerp(a, c, k), lerp(b, e, k) + hill(k) * Math.min(12 * u, len * 0.22)];
      };
      [0, ...low].forEach((k, i) =>
        s.line('#f2c14e', 1.5 * u, () => (whole ? [...along(k), ...along([...low, 1][i])] : null), [p, q]),
      );
      await s.wait(700);
      plate.down();
      const x0 = p.x,
        x1 = q.x,
        meet = Math.max(0, Math.abs(mouth(q)[0] - mouth(p)[0]) / 2 - 1.5 * u);
      const fond = s.world.together.mood(p, q) > -3 && Math.random() < 0.65;
      if (fond) {
        for (let i = 1; i <= 4; i++) {
          s.sound('slurp', { x: mid, pitch: 1 + i * 0.12 });
          await s.carry(420, t => {
            const k = ((i - 1 + ease(t)) / 4) * meet;
            p.x = clamp(x0 + d * k, ...p.range());
            q.x = clamp(x1 - d * k, ...q.range());
          });
          await s.wait(240);
        }
        whole = false;
        s.react('laugh');
        s.sound('twinkle', { x: mid });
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
        await s.all([s._(p.act('tickle')), g.do(x => x.act('tickle'))]);
        s.world.together.bond(p, q, 3);
        return;
      }
      /* or one of them is quicker, and the other one comes with it */
      const pulls = g.do(async x => {
        x.loop(x.pick('quiet'), { rate: 2 });
        await x.wait(520);
      });
      s.sound('creak', { x: mid });
      s.set(p.pick('scared'));
      await s.carry(520, t => {
        p.x = clamp(x0 + d * meet * 1.7 * ease(t), ...p.range());
      });
      whole = false;
      await s._(pulls);
      s.react('ouch');
      s.sound('twang', { x: mid });
      s.burst((p.x + q.x) / 2, s.ground.y - p.high * 0.5, ['#ffffff', '#ffe08a'], 12, 60, 2 * u);
      const full = g.do(x => x.act(has(x, 'full') ? 'full' : 'done'));
      await s._(p.fall(-d * 160, -240));
      await s._(p.act('failed'));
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
      const show = s.play(id, { stay: [36, 86] });
      await at(s, 40);
      await s._(
        g.do(async x => {
          await over(x, s, to);
          x.dir = d;
          x.loop(x.pick('quiet'));
        }),
      );
      /* something better is here: the ship sails on without him */
      p.player.go(100);
      await show;
      const high = (q.pack.body.h - (q.pack.body.over || 0)) * q.cell * 0.86;
      p.air = true;
      p.on = '';
      s.set(p.pick('scared'));
      const x0 = p.x;
      s.sound('hop');
      await s.carry(560, t => {
        p.x = lerp(x0, q.x, ease(t));
        p.y = s.ground.y - high * ease(t) - 18 * u * hill(t);
      });
      s.react('laugh');
      p.dir = d;
      s.set(p.pick('party'));
      const [a, b] = q.range(),
        rides = g.do(async x => {
          let e = d > 0 ? b : a;
          if (Math.abs(e - x.x) < 120 * u) e = e === b ? a : b;
          s.sound('waves', { x: x.x });
          await x.stride(e, x.pack.moves.run || x.pack.moves.walk);
          x.dir *= -1;
          s.sound('waves', { x: x.x });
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
      await s.all([s._(p.act('thanks')), g.do(x => x.act('done'))]);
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
      s.play(id);
      const lurks = g.do(async x => {
        await over(x, s, clamp(p.x + d * (reach + x.half * 2.2), ...x.range()), 'walk');
        x.dir = -d;
        x.loop(x.pick('quiet'));
      });
      const big = await landed(s, id);
      await s._(lurks);
      /* down it goes, so his fins are free to show how big it was */
      await s.play(p.pick('give'), { item: 'minnow', dir: p.dir });
      big();
      await s.wait(700);
      const eats = g.do(async x => {
        await x.walk(clamp(p.x + d * (reach + x.reach * 0.6), ...x.range()), 'sneak');
        x.dir = -d;
        await x.act('snatch', { item: 'minnow' });
        x.dir = d;
        x.item = 'minnow';
        await x.stride(d > 0 ? x.range()[1] - 24 * u : x.range()[0] + 24 * u, { ...x.pack.moves.carry, rate: 1.8 });
        x.item = null;
        await x.act('gobble', { item: 'minnow' });
      }, 20000);
      /* it lies there until he has it */
      await s._(until(p, () => q.player.id === q.pack.states.snatch[0] && q.player.f >= 14, 9000));
      s.react('warn', { most: 1 });
      await s.play(p.pick('robbed' in p.pack.states ? 'robbed' : 'scared'));
      await s.play(can(p, 'tantrum') ? 'tantrum' : p.pick('failed'));
      s.react('laugh');
      await s._(eats);
    },
  },
  /* he has it, he is so proud of it, and a tongue comes from far away. Then he shows the size of nothing */
  lash: {
    for: ['moby:caught'],
    by: q => !!q.pack.tongue,
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        T = q.pack.tongue,
        [a, b] = p.range(),
        far = 34 * p.cell,
        need = far + 60 * u + q.half * 2,
        d = p.x + need > b ? (p.x - need < a ? (b - p.x > p.x - a ? 1 : -1) : -1) : p.x - need < a ? 1 : p.dir;
      p.dir = d;
      s.play(id);
      const lurks = g.do(async x => {
        await over(x, s, clamp(p.x + d * (far + 96 * u), ...x.range()), 'walk');
        x.dir = -d;
        x.loop(x.pick('quiet'));
      });
      const big = await landed(s, id);
      await s._(lurks);
      const goal = holds(p),
        from = () => [q.x + q.dir * T.at[0] * q.cell, q.y - T.at[1] * q.cell];
      g.do(x => x.loop(T.open));
      await s.wait(420);
      let out = 0;
      s.line(
        T.colour,
        3 * u,
        () => {
          if (out < 0) return null;
          const [x, y] = from();
          return [x, y, lerp(x, goal[0], out), lerp(y, goal[1], out)];
        },
        q,
      );
      s.sound('whoosh', { x: q.x });
      await s.carry(200, t => (out = t));
      s.sound('splat', { x: goal[0], loud: 0.6 });
      await s.wait(160);
      /* stuck to it, and away */
      s.react('notice');
      s.sound('slurp', { x: q.x });
      s.set(p.pick('scared'));
      const fish = s.prop(MINNOW, ...goal, '', { of: q });
      if (d < 0) fish.el.style.scale = '-1 1';
      await s.carry(420, t => {
        out = 1 - ease(t);
        const [x, y] = from();
        fish.at(lerp(x, goal[0], out), lerp(y, goal[1], out) + 3 * u);
      });
      out = -1;
      fish.away(0);
      const enjoys = g.do(async x => {
        await x.play(can(x, 'tap-blep') ? 'tap-blep' : x.pick('tap'));
        x.loop(x.pick('quiet'));
      });
      /* and nobody will believe him now */
      s.says(p, '…?!', 1100);
      await s.wait(1200);
      big({ bare: 1 });
      s.says(p, 'It was THIS big!', 1700);
      await s._(enjoys);
      await s.wait(1500);
      const hides = g.do(async x => {
        await x.wait(300);
        await x.act(has(x, 'hide') ? 'hide' : 'tickle');
        x.loop(x.pick('quiet'));
      }, 14000);
      p.dir = -d;
      s.set(p.pick('quiet'));
      await s.wait(600);
      p.dir = d;
      await s.play(can(p, 'tantrum') ? 'tantrum' : p.pick('failed'));
      await s._(hides);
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
        far = near(p, q, 1) + 34 * u,
        tail = 14 * u;
      if (p.x + far + tail > b) await s.walk(clamp(b - far - tail, a, b));
      p.dir = 1;
      const G = p.pack.props.glove;
      s.play(id, { stay: [57, 58] });
      const stands = g.do(async x => {
        await over(x, s, clamp(p.x + far, ...x.range()), 'walk');
        x.dir = -1;
        x.loop(x.pick('quiet'));
      });
      await s._(stands);
      /* all six are in, and he is about to snap his fingers */
      await at(s, 57);
      await s.wait(250);
      const [gx, gy] = spot(p, G),
        glove = [gx, gy - (G.h / 2) * p.cell];
      let k = 0,
        out = true;
      const tip = () => [q.x + q.dir * T.at[0] * q.cell, q.y - T.at[1] * q.cell];
      g.do(x => x.loop(T.open));
      s.line(
        T.colour,
        3 * u,
        () => {
          if (!out) return null;
          const [x, y] = tip();
          return [x, y, lerp(x, glove[0], k), lerp(y, glove[1], k)];
        },
        [p, q],
      );
      s.sound('whoosh', { x: q.x });
      await s.carry(150, t => (k = t));
      s.sound('splat', { x: glove[0], loud: 0.6 });
      const prize = s.prop(G, gx, gy, '', { of: [p, q], cell: p.cell }),
        low = (G.h / 2) * p.cell;
      s.set(p.pick('scared'));
      await s.carry(230, t => {
        k = 1 - t;
        const [x, y] = tip();
        prize.at(lerp(glove[0], x, t), lerp(glove[1], y, t) + low);
      });
      out = false;
      /* from his mouth onto his hand, which is where his own drawing has it */
      const [a1, b1] = tip(),
        [hx, hy] = q.pack.gloved;
      await s.carry(220, t => prize.at(lerp(a1, q.x + q.dir * hx * q.cell, t), lerp(b1, q.y - hy * q.cell, t) + low));
      prize.away(0);
      const snaps = g.do(x => x.play('steal-snap', { skip: true }), 20000);
      await s.wait(1000);
      p.dir = 1;
      s.set(p.pick('thinking'));
      await s._(snaps);
      s.react('laugh');
      await s._(p.act('tickle'));
    },
  },
  /* Somebody cuts his wire. Each has a way of its own to do that (`cuts` in the pack), and whoever is `blamed` for everything gets
     the blame, for once without having done anything. Without him it is anybody else who is near, and when there is nobody: you */
  wire: {
    for: ['rollo:wire'],
    by: q => !!q.pack.cuts,
    play: async (s, g) => {
      const p = s.pet,
        q = g.pet,
        on = s.ground,
        c = p.cell,
        how = q.pack.cuts,
        [reach, high] = how.at,
        arm = reach * q.cell,
        gap = p.half + (how.eats ? 22 : 12) * s.u, // from him to where the other end is tied
        noise = (name, loud = 0.7, x = p.x) => s.world.sounds.effect(name, { x, loud }),
        [d, to] = how.side ? [how.side, clamp(p.x + how.side * (gap + arm), ...q.range())] : beside(p, q, gap + arm),
        x = clamp(to - d * (gap + arm), ...p.range()),
        hx = x + d * gap,
        roof = s.world.above(x)?.y ?? 0;
      let end = [hx, roof]; // of the wire that comes down on the other side
      const cookie = s.prop(p.pack.thing('cookie'), x - d * 13 * c, on.y, '', { of: p });
      s.set(p.idle());
      await cookie.up();
      await s.wait(400);
      await s.duck();
      /* whoever gets the blame has to be seen */
      let guest, fool;
      const finds = () => {
        const about = s.world.pets.filter(z => z !== p && z !== q && z.key === on.key && !z.gone && z.busy !== 'secret'),
          him = about.find(z => z.pack.blamed) || about.find(z => s.guests.some(o => o.pet === z)) || about[0];
        guest = him && (s.guests.find(z => z.pet === him) || s.invite(true, him)[0]); // busy or not
        fool = guest?.pet;
        if (!fool) return;
        s.crowd.delete(fool);
        s.apart = fool;
        guest.rest = null;
        guest.do(async z => {
          const k = Math.sign(z.x - x) || 1;
          /* the others are still on their way, so he looks again */
          for (let i = 0; i < 2; i++) {
            const apart = s.guests.filter(o => o !== guest).map(o => o.pet.x + k * (near(o.pet, z, 1) + 12 * s.u)),
              out = clamp(k > 0 ? Math.max(z.x, ...apart) : Math.min(z.x, ...apart), ...z.range());
            if (Math.abs(out - z.x) > 4) await z.walk(out);
            z.dir = -k;
            z.loop(z.pick('quiet'));
            await z.wait(700);
          }
        });
      };
      finds();
      await s.wait(300);
      /* first the hook, which holds the other end */
      const hook = s.prop(HOOK, hx, roof, '', { of: q });
      let tied = true;
      /* The wire that comes down on the other side, in three pieces: around the spot where it is cut it gets thinner. Three
         bites, and it is through */
      let left = 3,
        cutAt = null;
      const HIDE = [-99, -99, -99, -99],
        along = (from, to) => () => {
          if (!end) return null;
          const [a, b] = end,
            full = Math.hypot(a - hx, b - roof) || 1,
            at = cutAt ? (how.eats ? full - 9 * s.u : full * clamp((cutAt[1] - roof) / (b - roof), 0, 1)) : full,
            put = k => clamp(k === 0 ? 0 : k === 3 ? full : at + (k === 1 ? -3.5 : 3.5) * s.u, 0, full) / full,
            [i, j] = [put(from), put(to)];
          return j > i ? [lerp(hx, a, i), lerp(roof, b, i), lerp(hx, a, j), lerp(roof, b, j)] : HIDE;
        };
      s.line(WIRE, s.u, along(0, 1), q, DARK);
      s.line(WIRE, s.u, along(2, 3), q, DARK);
      const thin = along(1, 2);
      s.line(WIRE, s.u, () => (left > 2 ? thin() : end && HIDE), q, DARK);
      s.line(DARK, 2 * s.u, () => (left === 2 ? thin() : end && HIDE), q);
      s.line(DARK, s.u, () => (left === 1 ? thin() : end && HIDE), q);
      await s.carry(380, t => {
        end[1] = lerp(roof, on.y, t * t) - 5 * s.u;
        if (tied) hook.at(hx, end[1] + 5 * s.u);
      });
      noise('clink', 0.6, hx);
      await s.wait(150);
      /* and then he comes down */
      const low = on.y - 11 * c,
        top = Math.max(roof + 34 * c, on.y - 62 * c),
        out = roof - 4 * c;
      let up = null; // where his piece of the wire ends once it is loose
      p.dir = -d;
      s.show(x, out);
      p.dir = -d;
      s.set('egg-wire');
      s.line(WIRE, s.u, () => (up === false ? null : [x + d * 5.5 * c, up ?? roof, x + d * 5.5 * c, p.y - 18 * c]), p, DARK);
      s.react('notice', { most: 2 });
      await s.carry(800, t => (p.y = lerp(out, lerp(out, low, 0.6), ease(t))));
      const crowd = () => s.guests.filter(z => z !== guest && z !== g);
      /* somebody finds the other end */
      const comes = g.do(async z => {
        await over(z, s, clamp(hx + d * arm, ...z.range()), 'walk');
        z.dir = -d;
        z.loop(z.pick('quiet'));
      });
      await s.wait(350);
      const from = p.y;
      await s.carry(700, t => (p.y = lerp(from, low, ease(t))));
      await s.wait(250);
      const lick = (n, got) => {
        p.player.opts = { ...p.player.opts, lick: n, got };
        p.player.redraw = true;
      };
      await s.carry(260, t => lick(8 * t, false));
      cookie.away(0);
      await s.carry(320, t => lick(8 * (1 - t), true));
      lick(0, false);
      await s._(comes);
      const hand = () => [q.x + q.dir * reach * q.cell, q.y - high * q.cell];
      let tail = 0; // how much of it hangs out of a mouth
      if (how.eats) {
        /* a very long noodle: off the hook with it, and a little way back for a better grip */
        const [a, b] = end;
        await s.carry(300, t => {
          const [i, j] = hand();
          end[0] = lerp(a, i, t);
          end[1] = lerp(b, j, t);
        });
        tied = false;
        await s._(
          g.do(z => {
            const from = z.x,
              to = clamp(from + d * 16 * s.u, ...z.range());
            return z.over(500, t => {
              z.x = lerp(from, to, ease(t));
              end = hand();
            });
          }),
        );
      }
      if (!guest) finds(); // he was off somewhere
      await s.carry(900, t => (p.y = lerp(low, top, ease(t))));
      await s.wait(250);
      const chips = how.sparks ? ['#ffe168', '#ffffff', '#8ff0ff'] : how.burns ? FIRE : [WIRE, '#ffffff', DARK],
        where = () => (how.eats ? [lerp(end[0], hx, 0.1), end[1] - 9 * s.u] : [hx, hand()[1]]);
      /* snip, snip, snip */
      const cuts = g.do(z => z.play(how.play), 12000);
      await s._(until(q, () => q.player.id === how.play, 2000));
      cutAt = where();
      if (how.burns)
        s.every(60, () => {
          if (left > 2 && q.player.f < how.bites[0] - 14) return;
          if (left < 1) return;
          const [i, j] = where();
          for (let k = 0; k < 6 - left; k++)
            s.bit(i + rnd(-2, 2) * s.u, j + rnd(-2, 2) * s.u, {
              color: one(FIRE),
              size: (5 - left) * s.u,
              to: [[rnd(-3, 3) * s.u, -rnd(9, 20) * s.u, 0]],
              ms: 380,
            });
        });
      if (how.eats) s.tick(() => left > 0 && q.player.id === how.play && ((end = hand()), true));
      let hang = top;
      for (const [n, f] of how.bites.entries()) {
        await s._(until(q, () => q.player.f >= f, 3000));
        left = 2 - n;
        const [i, j] = where();
        s.bit(i + d * 16 * s.u, j - 16 * s.u, {
          text: left ? how.word : `${how.word}!`,
          color: '#ffd23f',
          size: 14,
          ms: 620,
          to: [
            [0, -8, 1],
            [0, -10, 1],
            [0, -14, 0],
          ],
        });
        for (let k = 0; k < 6; k++)
          s.bit(i, j, { color: one(chips), size: 1.5 * s.u, to: [[rnd(-11, 11) * s.u, rnd(-9, 9) * s.u, 0]], ms: 360 });
        if (n < 2) s.react(n ? 'warn' : 'notice', { most: n ? 2 : 1, gap: 250 });
        if (!left) break;
        if (n) {
          /* now he feels it too */
          p.player.play('egg-cut', { dir: p.dir, cycles: 0 });
          s.says(p, '!', 900);
        }
        /* a jerk down, or up to whoever eats at the other end */
        const from = hang;
        noise('creak', 0.5);
        hang += (how.eats ? -9 : 3) * c;
        await s.carry(how.eats ? 320 : 130, t => (p.y = lerp(from, hang, t) + (how.eats ? 0 : hill(t) * 2 * c)));
      }
      /* It snaps: one end whips up and away, the other falls over */
      const cut = where(),
        [sx, sy] = cut;
      noise('twang', 0.9, sx);
      noise('whoosh', 0.5, sx);
      s.burst(sx, sy, chips, 12, 20 * s.u, 2 * s.u);
      p.player.play('egg-cut', { dir: p.dir, cycles: 0 });
      up = roof;
      if (how.eats) {
        /* the long rest of it hangs from his mouth to the floor and trails along it; he slurps it in, all but the last bit */
        tail = 1;
        const noodle = part => () => {
          if (tail <= 0) return null;
          const [i, j] = hand(),
            floor = on.y - 1.5 * s.u,
            turn = i + q.dir * 4 * s.u;
          return part ? [turn, floor, turn + q.dir * 34 * s.u * tail, floor] : [i, j, turn, floor];
        };
        s.line(WIRE, s.u, noodle(0), q, DARK);
        s.line(WIRE, s.u, noodle(1), q, DARK);
        s.carry(2800, t => (tail = 1 - 0.8 * t));
      } else {
        const foot = on.y - 2.5 * s.u,
          long = foot - sy;
        let lean = 0;
        s.line(WIRE, s.u, () => [hx, foot, hx + d * long * Math.sin(lean), foot - long * Math.cos(lean)], q, DARK);
        s.carry(520, t => (lean = 1.57 * t * t + 0.12 * Math.sin(t * 9) * (1 - t)));
      }
      end = null;
      {
        let tip = [sx, sy];
        s.line(
          WIRE,
          s.u,
          () => tip && [hx, roof, lerp(hx, tip[0], 0.55) - (tip[0] - hx) * 0.3, lerp(roof, tip[1], 0.55)],
          q,
          DARK,
        );
        s.line(WIRE, s.u, () => tip && [lerp(hx, tip[0], 0.55) - (tip[0] - hx) * 0.3, lerp(roof, tip[1], 0.55), ...tip], q, DARK);
        s.carry(
          520,
          t => (tip = [hx + (sx - hx) * (1 - t) + Math.sin(t * 11) * 16 * s.u * (1 - t * 0.6), lerp(sy, roof, t * t)]),
        ).then(() => (tip = null));
      }
      /* he hangs there for a moment before he notices */
      await s.wait(600);
      const y0 = p.y;
      /* the cookie is out of his mouth, and rolls to whoever will be blamed */
      const [mx, my] = [p.x - d * 15 * c, y0 - 12 * c],
        goal = fool ? fool.x + Math.sign(p.x - fool.x) * (fool.half + 5 * s.u) : p.x - d * (p.half + 9 * s.u),
        loose = s.prop(p.pack.thing('cookie'), mx, my, '', { of: fool ? [p, fool] : p });
      await s.carry(clamp(((on.y - y0) / c) * 6.5, 160, 460), t => {
        p.y = lerp(y0, on.y, t * t);
        up = lerp(roof, on.y - 40 * c, t);
        loose.at(mx, lerp(my, on.y - 14 * c, t * t));
      });
      noise('rolling', 0.6, goal);
      let cx = mx,
        rolling = true;
      const rolls = s.carry(clamp(Math.abs(goal - mx) * 3, 420, 1500), t => {
        const k = 1 - (1 - t) ** 2;
        cx = lerp(mx, goal, k);
        rolling = t < 1;
        loose.at(
          lerp(mx, goal, k),
          lerp(on.y - 14 * c, on.y, Math.min(1, t * 5)) - Math.abs(Math.sin(t * Math.PI * 3)) * (1 - t) * 14 * c,
          0,
          ((goal - mx) / (5 * c)) * k,
        );
      });
      s.land(on, x);
      p.dir = -d;
      s.shake(4);
      const last = up;
      s.carry(260, t => (up = lerp(last, p.y - 18 * c, t))).then(() => (up = false));
      s.react('ouch', { gap: 160 });
      s.eyes = () => (rolling ? cx : p.x);
      await s.play('egg-cut-end', { skip: true, rate: 1.35 });
      await s._(rolls);
      await s._(cuts);
      /* everybody turns round, and somebody has an opinion */
      const look = async (at, what) => {
        s.eyes = () => at.x;
        for (const z of crowd()) {
          if (Math.abs(at.x - z.pet.x) > 4 && !z.doing) face(z.pet, at);
          await s.wait(120);
        }
        s.react(what, { most: 3, who: at });
      };
      if (fool) {
        /* who else */
        face(p, fool);
        s.set(p.pick('quiet'));
        s.says(p, `${fool.name}!`);
        const points = g.do(async z => {
          face(z, fool);
          z.loop(z.pick('quiet'));
        });
        await look(fool, 'blame');
        await s._(points);
        noise('sting', 0.9, fool.x);
        await s._(
          guest.do(async z => {
            face(z, p);
            z.loop(z.pick('quiet'));
            await z.wait(700); // everybody looks at him
            noise('cricket', 0.6, z.x);
            await z.wait(1000);
            if (z.pack.blamed) await shout(z);
            else {
              s.says(z, 'Me?!', 1300);
              await z.act('scared');
            }
            z.loop(z.pick('quiet'));
          }),
        );
        await s.wait(300);
      } else {
        /* nobody here but the two of them, and you */
        const stares = [
          z => (can(z, 'stare') ? 'stare' : can(z, 'idle-front') ? 'idle-front' : z.pick('quiet')),
          { stay: [20, 76] },
        ];
        face(p, q);
        s.set(p.pick('quiet'));
        s.says(p, '?!');
        await s.wait(1000);
        g.do(async z => z.loop(stares[0](z), stares[1]));
        await s.wait(500);
        s.says(q, 'It was YOU!', 1700);
        noise('knock', 0.7, q.x);
        await s.wait(900);
        s.set(stares[0](p), stares[1]);
        await s.wait(500);
        /* closer, both of them, right up to the glass */
        noise('sting', 0.9);
        const up = t => (p.size = q.size = 1 + 0.35 * t);
        s.risks.push(() => up(0));
        await s.carry(180, t => up(ease(t)));
        await s.wait(900);
        noise('cricket', 0.6);
        await s.wait(1500);
        await s.carry(320, t => up(1 - ease(t)));
      }
      /* and then it gives itself away */
      const tells = g.do(async z => {
        z.dir = -d;
        if (how.eats) await z.over(500, t => (tail = 0.2 * (1 - t))); // the last of it
        await z.play(can(z, how.tell) ? how.tell : z.pick('hello'), { rate: 1.35 });
        z.loop(z.pick('quiet'));
      }, 12000);
      await s.wait(700);
      face(p, q);
      s.set(p.pick('quiet'));
      guest?.do(z => {
        face(z, q);
        z.loop(z.pick('quiet'));
      });
      await look(q, 'gotcha');
      s.says(p, '?!');
      await s._(tells);
      const caught = g.do(async z => {
        face(z, p);
        await z.act('scared');
        z.dir = d; // nothing to see here
        z.loop(z.pick('quiet'));
      });
      await s.wait(500);
      if (fool) {
        /* he keeps the evidence */
        s.wait(1300).then(() => ((s.eyes = () => fool.x), s.react('laugh')));
        const laughs = s.wait(900).then(() => s._(p.act('tickle')));
        await s._(
          guest.do(async z => {
            z.dir = goal < z.x ? -1 : 1;
            z.loop(z.pick('quiet'));
            if (z.pack.blamed) z.play('snap');
            await z.wait(260);
            const [i, j] = mouth(z);
            await z.over(140, t => loose.at(lerp(goal, i, t), lerp(on.y, j + 4 * c, hill(t / 2)), 0, 0, 1 - t / 2));
            loose.away(0);
            noise('crack', 0.6, i);
            s.burst(i, j, ['#dba45c', '#5a3420'], 8, 14 * s.u, 1.5 * s.u);
            await z.wait(500);
            await z.act('thanks');
          }),
        );
        await laughs;
      } else {
        p.dir = -d;
        const { eat } = p.pack.foods.find(f => f.id === 'cookie'),
          far = p.apart('cookie', eat);
        await s.carry(200, t => loose.at(lerp(goal, p.x - d * far, t), on.y - hill(t) * 10 * c));
        loose.away(0);
        const got = await s._(p.grab('cookie', eat));
        await s.play(eat, { item: 'cookie', skip: got });
      }
      await s._(caught);
    },
  },
};
