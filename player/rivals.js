/* What becomes of Brick's and Nimbo's easter eggs when somebody else walks into them. Works like the rest of twists.js, which
   takes these in: s is the stage of the one whose easter egg it is, g the one who walks in, id the drawing that belongs to it. */
import { clamp } from './rules.js';
import { ease, hill, lerp } from './util.js';
import { hop, until } from './plays.js';
import { at, beside, face, holds, lend, near, over, quick, sulk } from './twists.js';

const says = async (s, p, text, ms = 1900) => {
  p.say(text, null, ms);
  s.voice(p);
  await s.wait(ms);
};
const stands = x => x.loop(x.pick('quiet'));
/* how high the drawing of somebody is right now, over its feet: where one can stand on it */
const topOf = p => {
  const { W, feet } = p.pack,
    pic = p.player.pic;
  for (let y = 0; pic && y < feet.y; y++) if (pic[y * W + feet.x]) return (feet.y - y - 2) * p.cell;
  return p.high;
};
/* down to the ground again, at the side with room for it */
const down = async (x, s, to, ms = 460) => {
  await hop(x, clamp(to, ...x.range()), s.ground.y, 16 * s.u, ms);
  x.land(s.ground, x.x);
};

export const RIVALS = {
  /* a bridge is there to be used */
  bridge: {
    nice: true,
    for: ['brick:bridge'],
    play: async (s, g) => {
      const p = s.pet,
        q = g.pet,
        deck = 33 * p.cell,
        end = 36 * p.cell,
        off = 47 * p.cell + q.half;
      await s.walk(s.inside(p.x, off + q.half));
      const d = q.x < p.x ? -1 : 1,
        show = s.play('bridge', { stay: [76, 98], closed: true });
      await s._(
        g.do(async x => {
          await over(x, s, clamp(p.x + d * off, ...x.range()), 'walk');
          x.dir = -d;
          stands(x);
        }),
      );
      await at(s, 74);
      let across = false;
      const crossing = g.do(async x => {
        await hop(x, p.x + d * end, p.y - deck, 24 * s.u);
        x.dir = -d;
        const walks = async to => {
          const x0 = x.x;
          x.loop(x.pack.moves.walk.id);
          await x.over((Math.abs(to - x0) / (26 * s.u)) * 1000, t => {
            x.x = lerp(x0, to, t);
          });
        };
        await walks(p.x);
        /* does it hold? */
        stands(x);
        await x.wait(500);
        for (let i = 0; i < 2; i++) {
          await x.over(380, t => {
            x.y = p.y - deck - 9 * s.u * hill(t);
          });
          s.shake(3);
          s.sound('thump', { x: x.x, loud: 0.8 });
          s.sound('creak', { x: p.x, loud: 0.5 });
        }
        await x.wait(700);
        await walks(p.x - d * end);
        await down(x, s, p.x - d * off);
        x.dir = d;
        across = true;
        stands(x);
      }, 24000);
      await s._(until(p, () => across, 20000));
      await s._(crossing);
      p.player.go(100);
      await s.wait(3700);
      await show;
      face(p, q);
      s.react('laugh');
      s.set(p.pick('unmoved'));
      await says(s, p, 'That is two coins.');
      await s._(
        g.do(async x => {
          await x.act('scared', { rate: 1.3 });
          x.dir = -d;
          await x.stride(d < 0 ? x.range()[1] : x.range()[0], quick(x));
        }),
      );
    },
  },
  /* a statue is a good place to sit */
  statue: {
    for: ['brick:thinker'],
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        head = 34.5 * p.cell,
        [d, to] = beside(p, q, near(p, q, 1.4));
      const show = s.play(id, { stay: [78, 100], seat: true });
      await s._(
        g.do(async x => {
          await over(x, s, to, 'walk');
          x.dir = -d;
          stands(x);
        }),
      );
      await at(s, 78);
      await s._(
        g.do(async x => {
          await hop(x, p.x, p.y - head, 26 * s.u);
          x.dir = p.dir;
          stands(x);
          await x.wait(1100);
          await x.act('thinking');
          stands(x);
        }, 14000),
      );
      /* three dots, and then he has it */
      p.player.go(102);
      await at(s, 134);
      const falls = g.do(async x => {
        x.loop(x.pick('scared'));
        await x.wait(260);
        await down(x, s, to);
        x.dir = -d;
        stands(x);
      });
      await show;
      await s._(falls);
      s.react('ouch');
      face(p, q);
      s.set(p.pick('unmoved'));
      await says(s, p, 'I nearly had it. Since 1904.', 2300);
      await s._(g.do(x => x.act('tickle')));
    },
  },
  /* one dance, two dancers, and they stop when he says so */
  dance: {
    nice: true,
    for: ['brick:shuffle'],
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        far = near(p, q, 1) + 26 * p.cell;
      await s.walk(s.inside(p.x, p.half + 20 * p.cell));
      const [d, to] = beside(p, q, far),
        show = s.play(id, { stay: [44, 92], duel: true });
      await s._(
        g.do(async x => {
          await over(x, s, to, 'walk');
          x.dir = -d;
          stands(x);
          await x.wait(900);
          x.loop(x.pick('party'));
        }),
      );
      await s.wait(2200);
      /* over him, and on with it on the other side */
      const [a, b] = q.range(),
        there = p.x - d * far;
      if (there >= a && there <= b)
        await s._(
          g.do(async x => {
            await x.jump(s.ground, there, { high: p.high + 18 * s.u });
            x.dir = d;
            x.loop(x.pick('party'));
          }),
        );
      await s.wait(2000);
      await at(s, 88);
      p.player.go(93);
      await at(s, 97);
      g.do(stands);
      await show;
      face(p, q);
      await s.all([s._(p.act('done')), g.do(x => x.act('done'))]);
      s.world.together.bond(p, q, 2);
    },
  },
  /* he agrees with everybody. That can be used */
  agree: {
    for: ['brick:right'],
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        [d, to] = beside(p, q, near(p, q, 1.5));
      p.dir = d;
      const show = s.play(id, { stay: [26, 46], asked: true });
      await s._(
        g.do(async x => {
          await over(x, s, to, 'walk');
          x.dir = -d;
          stands(x);
        }),
      );
      p.player.opts = { ...p.player.opts, dir: undefined };
      await says(s, q, 'The moon is a lamp.');
      p.player.go(48);
      p.player.stay = [96, 114];
      await s.wait(3000);
      await says(s, q, 'You owe me ten coins.');
      p.player.go(117);
      await at(s, 160);
      p.player.go(94);
      p.player.stay = [96, 114];
      await s.wait(500);
      await says(s, q, 'You are always wrong.');
      /* this one takes him a moment */
      await s.wait(1700);
      s.react('laugh');
      p.player.go(117);
      await show;
      await s._(g.do(x => x.act('tickle')));
      s.set(p.pick('unmoved'));
      await s.wait(900);
    },
  },
  /* somebody who can count */
  count: {
    for: ['nimbo:strawberry'],
    by: q => !!q.pack.hands,
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        B = p.pack.props.berry,
        reach = 34.5 * p.cell,
        far = reach + 20 * p.cell + q.half; // room for its arms, so nothing lies in the berry
      const [a, b] = q.range();
      let d = q.x < p.x ? -1 : 1;
      if (d > 0 ? p.x + far > b : p.x - far < a) d = -d;
      if (d > 0 ? p.x + far > b : p.x - far < a) await s.walk(clamp(d > 0 ? b - far : a + far, ...p.range()));
      p.dir = d;
      const show = s.play(id, { stay: [203, 206], kept: true });
      await s.wait(4200);
      const comes = g.do(async x => {
        await over(x, s, clamp(p.x + d * far, ...x.range()), 'walk');
        x.dir = -d;
        stands(x);
      });
      await at(s, 203);
      await s._(comes);
      await says(s, q, 'Three.', 1700);
      /* and it comes along, so that nobody has to count it again */
      const bx = p.x + d * reach,
        by = p.y,
        inHand = q.pack.hands.at[1] > -3, // it stands on a hand, and hangs by its leaves from a mouth
        grip = inHand ? [8, B.h - 2] : [8, 3],
        mine = lend(q, 'berry', { ...B, grip }),
        berry = s.prop(B, bx, by, '', { of: [p, q], cell: p.cell });
      p.player.opts = { ...p.player.opts, taken: true };
      const takes = g.do(async x => {
        x.dir = -d;
        /* up to it, until its hand is right there */
        const arm = Math.abs(holds(x)[0] - x.x);
        await x.walk(clamp(bx + d * arm, ...x.range()));
        x.dir = -d;
        x.loop(x.pack.moves.carry.id, { item: 'nothing', stay: [0, 1] });
        await x.wait(320);
        await x.over(380, t => {
          const [mx, my] = holds(x),
            c = lerp(1, x.cell / p.cell, ease(t));
          berry.at(lerp(bx, mx, ease(t)), lerp(by, my + (B.h - grip[1] - 0.5) * p.cell, ease(t)), 0, 0, c);
        });
        if (mine) {
          x.item = 'berry';
          x.loop(x.pack.moves.carry.id, { item: 'berry', stay: [0, 1] });
        }
        berry.away(0);
        s.sound('pop', { x: x.x });
        await x.wait(500);
        x.say('And now there are none.', null, 2200);
        s.voice(x);
        await x.wait(900);
        x.dir = d;
        await x.stride(d > 0 ? x.range()[1] : x.range()[0], { ...x.pack.moves.carry, rate: 3 });
        await x.duck();
        x.item = null;
        await x.wait(700);
        await x.rise();
        await x.act('tickle');
      }, 26000);
      await s._(until(p, () => q.dir === d, 9000));
      p.player.go(207);
      await show;
      s.react('laugh');
      s.set(p.pick('thinking'));
      await s.wait(1900);
      s.set(p.idle());
      await says(s, p, 'Two.');
      await s._(takes);
    },
  },
  /* it carries everybody. Nearly everybody */
  ride: {
    nice: true,
    for: ['nimbo:kinto'],
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        [d, to] = beside(p, q, near(p, q, 1.3)),
        pure = s.world.together.mood(p, q) > -3 && (q.pack.heavy || 0) < 1;
      const show = s.play(id, { stay: [58, 118], rider: true });
      await s._(
        g.do(async x => {
          await over(x, s, to, 'walk');
          x.dir = -d;
          stands(x);
        }),
      );
      await at(s, 52);
      const up = () => p.y - topOf(p);
      await s._(
        g.do(async x => {
          await hop(x, p.x, up, 26 * u);
          x.dir = p.dir;
          x.loop(x.pick(pure ? 'party' : 'done'));
        }),
      );
      if (!pure) {
        /* only for the pure of heart */
        let y = q.y;
        await s.carry(420, t => {
          y = up();
          q.y = y;
          q.x = lerp(q.x, p.x, t);
        });
        await s._(
          g.do(async x => {
            s.sound('slide', { x: x.x });
            x.loop(x.pick('scared'));
            await x.over(520, t => {
              x.y = lerp(y, s.ground.y, t * t);
            });
            x.land(s.ground, x.x);
          }),
        );
        s.react('ouch');
        s.quake(0.5);
        const sits = g.do(async x => {
          await x.wait(700);
          await x.walk(to);
          x.dir = -d;
          await sulk(x);
        });
        await says(s, p, 'Only for the pure of heart.', 2300);
        p.player.go(120);
        await show;
        await s._(sits);
        s.world.together.bond(p, q, -1);
        return;
      }
      let on = true;
      s.tick(() => {
        if (!on) return false;
        q.x = p.x;
        q.y = up();
        q.dir = p.dir;
        return true;
      });
      /* once there and back again, he flies the way he looks */
      const [a, b] = p.range(),
        home = p.x;
      let e = p.dir;
      if (Math.abs((e > 0 ? b : a) - p.x) < 60 * u) e = -e;
      for (const x1 of [e > 0 ? b : a, clamp(home - e * 30 * u, a, b), home]) {
        const x0 = p.x;
        if (Math.abs(x1 - x0) < 4 * u) continue;
        p.dir = x1 < x0 ? -1 : 1;
        s.sound('wind');
        await s.carry(Math.max(700, (Math.abs(x1 - x0) / (95 * u)) * 1000), t => {
          p.x = lerp(x0, x1, ease(t));
        });
      }
      on = false;
      await s._(
        g.do(async x => {
          await down(x, s, beside(p, x, near(p, x, 1.25))[1]);
          face(x, p);
          stands(x);
        }),
      );
      p.player.go(120);
      await show;
      face(p, q);
      await s.all([s._(p.act('thanks')), g.do(x => x.act('done'))]);
      s.world.together.bond(p, q, 3);
    },
  },
  /* prove that you are no robot. Two of them, one question, and a red bin with a hat */
  hydrants: {
    nice: true,
    for: ['nimbo:captcha'],
    by: q => q.id === 'brick',
    play: async (s, g, id) => {
      const p = s.pet,
        q = g.pet,
        c = p.cell,
        page = p.pack.props.hydrants,
        gap = 36 * c,
        room = gap + 2 * Math.max(p.half, q.half),
        x0 = clamp(
          p.x + (q.x < p.x ? -1 : 1) * (gap + p.half),
          s.ground.x0 + room,
          Math.max(s.ground.x0 + room, s.ground.x1 - room),
        ),
        d = q.x < p.x ? -1 : 1, // the side Brick is on
        mine = clamp(x0 - d * (gap + p.half), ...p.range()),
        his = clamp(x0 + d * (gap + q.half), ...q.range());
      const watch = () => {
          p.dir = d;
          s.set(p.pick('quiet'));
          g.do(x => {
            x.dir = -d;
            stands(x);
          });
        },
        stare = () => {
          s.set('stare');
          g.do(x => x.loop('stare'));
        };
      /* it comes out of the ground, and there is always exactly one page up */
      let board = null;
      const show = o => {
        const was = board;
        board = s.prop(page(o), x0, s.ground.y, '', { of: [p, q], cell: c });
        was?.away(0);
        s.world.sounds.effect(o.on ? 'tick' : 'pop', { x: x0 });
      };
      await s.all([s.walk(mine), s._(g.do(async x => over(x, s, his, 'walk')))]);
      watch();
      board = s.prop(page({}), x0, s.ground.y, '', { of: [p, q], cell: c });
      board.at(x0, s.ground.y, board.h);
      await s.carry(700, t => board.at(x0, s.ground.y, board.h * (1 - ease(t))));
      await s.wait(900);
      const on = [];
      s.play(id, { at: 44, stay: [104, 105], board: true });
      for (const [n, i] of [6, 5, 4, 1].entries()) {
        if (n === 3) p.player.go(84);
        await at(s, [61, 79, 97, 97][n]);
        on.push(i);
        show({ on });
        await s.wait(120);
      }
      p.player.stay = [104, 105];
      await says(s, p, 'Four.', 1300);
      await says(s, q, 'Five.', 1300);
      await says(s, p, 'That one is a bin.', 1700);
      g.do(x => x.loop('knock', { side: true }));
      await s.wait(420);
      show({ on: [...on, 8] });
      await says(s, q, 'It has a hat.', 1500);
      /* no, yes, no, yes */
      p.player.play(id, { at: 90, stay: [92, 102], board: true, rate: 2 });
      g.do(x => x.loop('knock', { side: true, at: 5, stay: [5, 23], rate: 1.6 }));
      for (const [i, ms] of [600, 480, 340, 240, 180, 140, 120, 120].entries()) {
        show({ on: i % 2 ? [...on, 8] : on });
        await s.wait(ms);
      }
      show({ page: 'wrong' });
      s.sound('buzz', { x: x0 });
      s.shake(3);
      watch();
      await s.wait(900);
      stare();
      await s.wait(1500);
      await says(s, p, 'It was never three.', 1700);
      await says(s, q, 'Finally we agree.', 1700);
      show({ page: 'robot' });
      watch();
      await s.wait(1300);
      stare();
      s.sound('sting');
      s.wait(900).then(() => s.sound('cricket'));
      await s.wait(1900); // nobody says anything
      await says(s, q, 'I am a brick.', 1500);
      await says(s, p, 'I am the weather.', 1600);
      show({ page: 'ok' });
      s.sound('bell', { x: x0 });
      watch();
      await s.wait(1500);
      await s.carry(600, t => board.at(x0, s.ground.y, board.h * ease(t)));
      board.away(0);
      await s.all([s._(p.act('done')), g.do(x => x.act('done'))]);
      s.world.together.bond(p, q, 2);
    },
  },
  /* the lightning has met its match */
  bolt: {
    for: ['nimbo:zeus'],
    play: async (s, g) => {
      const p = s.pet,
        q = g.pet,
        u = s.u,
        far = 40 * p.cell + q.half * 0.3;
      const [a, b] = q.range();
      let d = q.x < p.x ? -1 : 1;
      if (d > 0 ? p.x + far > b : p.x - far < a) d = -d;
      if (d > 0 ? p.x + far > b : p.x - far < a) await s.walk(clamp(d > 0 ? b - far : a + far, ...p.range()));
      p.dir = d;
      const show = s.play('zeus', { stay: [38, 54], guest: true }),
        x1 = clamp(p.x + d * far, ...q.range());
      await s._(
        g.do(async x => {
          await over(x, s, x1, 'walk');
          x.dir = -d;
          stands(x);
        }),
      );
      await at(s, 38);
      for (let i = 0; i < 2; i++) {
        p.player.go(i ? 56 : undefined);
        if (q.pack.insulated) {
          await at(s, 87);
          s.sound('crackle', { x: q.x });
          s.burst(q.x, q.y - q.high * 0.5, ['#ffe168', '#ffffff'], 16, 48 * u, 2 * u);
          g.do(x => x.loop(x.pick('unmoved')));
          await s.wait(700);
          await says(s, q, i ? 'Was that the second one?' : 'That tickled.', 1600);
        } else {
          /* straight up, and it goes by underneath */
          await at(s, 78);
          await s._(
            g.do(async x => {
              x.loop(x.pick('leap'));
              x.air = true;
              x.on = '';
              s.sound('hop', { x: x.x });
              await x.over(900, t => {
                x.y = s.ground.y - 48 * u * Math.min(1, 1.5 * hill(t));
              });
              x.land(s.ground, x.x);
              x.loop(x.pick(i ? 'party' : 'quiet'));
            }),
          );
          await says(s, q, i ? 'Missed again.' : 'Missed.', 1300);
        }
        if (!i) await at(s, 104);
      }
      await show;
      s.react('laugh');
      await s._(p.act('failed'));
      await s._(g.do(x => x.act('tickle')));
    },
  },
};
