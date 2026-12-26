/* What the mascots do about the focus timer and the reminders. While you focus, one of them works beside you with an
   hourglass and the others sleep; in the break they all get up and have something. A reminder is a letter: somebody brings
   it, and it lies there until you have answered.
   Everything follows from what main/timer.js says and what is on the screen right now, looked at twice a second. So it goes on
   after a restart, after full screen, and whatever you do with the mascots meanwhile. */
import { paint } from '../../player/animator.js';
import { borrow } from '../../player/hands.js';
import { one } from '../../player/rules.js';
import { now } from '../../player/util.js';
import { leftOf } from '../main/timer.js';
import { glass } from './glass.js';
import { LETTER } from './letter.js';

const LOOK = 500, // ms from one look at everything to the next
  AGAIN = 6000, // ms until somebody else tries, when a thing got lost on the way
  STEPS = 24, // so many pictures of the hourglass from full to empty
  THERE = 60000, // ms since you last did something here: nobody shows a letter to an empty room
  /* ms from one time somebody points at a letter to the next. The last one goes on */
  POINTS = [60000, 240000, 600000, 1800000],
  TELLS = 20000, // ms its words stay
  /* how far what they do at work reaches behind them, in pixels of their drawing, where that is more than half of them. In front
     it is about as much as they are wide */
  BEHIND = { cobble: 34, rollo: 31, gus: 27, moby: 46, brick: 24, nimbo: 26 },
  TREATS = ['drink', 'long-coffee', 'marshmallow', 'snack'];
const between = (a, b) => a + Math.random() * (b - a);

export function createFocus({ store, time, say, desktop }) {
  const world = () => store.world,
    ask = (what, value) => desktop.say('time', what, value),
    kept = is => [...world().things.kept].find(t => is(t.thing.keeper)),
    letters = new Map(), // reminder: { n how often somebody pointed at it, at when next, by who did last }
    ways = new Map(), // keeper: { pet, run } who is busy with it
    beds = new WeakMap(); // when somebody goes to sleep
  let worker = null,
    was = null, // the part that was running at the last look
    fresh = false, // it began just now, and not before a restart
    tries = 0, // when somebody may try again to bring the hourglass
    task = 0, // when the worker is on to something else
    away = 0; // since when the hourglass stands somewhere else than the worker

  const run = () => time()?.run,
    due = () => (time()?.reminders || []).filter(r => r.due),
    focused = () => run()?.part === 'focus' && run().left === undefined,
    nameOf = r => `${r?.part} ${r?.round}`,
    minutes = ms => Math.max(1, Math.round(ms / 60000)),
    left = () => {
      const r = run();
      return !r || sand.turned !== nameOf(r) ? 0 : Math.ceil((leftOf(r, Date.now()) / r.long) * STEPS) / STEPS;
    };
  /* is somebody busy with this right now? */
  const busy = keeper => {
    const w = ways.get(keeper);
    if (w && (w.pet.dead || w.pet.run !== w.run)) ways.delete(keeper);
    return ways.has(keeper);
  };
  const fetching = p => [...ways.values()].some(w => w.pet === p && w.run === p.run);
  /* p does fn with it. Whatever ends that early is noticed at the next look */
  const with_ = (keeper, p, fn, what) => {
    p.go(async () => {
      await p.down();
      await fn();
      ways.delete(keeper);
      if (p.status !== 'idle') await p.back();
    }, what);
    ways.set(keeper, { pet: p, run: p.run });
  };
  const awake = p => world().free(p, true) && !p.scene && ['', 'work', 'sleep'].includes(p.busy);
  /* whoever has the least to do, and can hold something */
  const somebody = (l = world().pets.filter(awake)) => {
    const best = f => l.some(f) && (l = l.filter(f));
    best(p => p.pack.hands);
    best(p => p !== worker);
    best(p => !p.asleep);
    return one(l);
  };

  /* ---- the two things ---- */
  const open = () => world() && store.show(store.open || (worker || world().pets[0])?.id, 'time');
  const sand = {
    turned: '', // the part it was turned over for
    drawn: '',
    tip: () => say('glassTip'),
    open,
    toss: open,
  };
  const hourglass = () => ({
    id: 'hourglass',
    get name() {
      const r = run();
      return r ? say(r.part === 'rest' ? 'restLeft' : 'focusLeft', { n: Math.ceil(leftOf(r, Date.now()) / 60000) }) : say('time');
    },
    pic: glass(left(), 0),
    keeper: sand,
  });
  const envelopes = new Map();
  const envelope = r => {
    if (!envelopes.has(r.id))
      envelopes.set(r.id, {
        of: r.id,
        text: r.text,
        tip: () => say('letterTip'),
        open(t) {
          const p = world()
            .pets.filter(q => awake(q) && q.key === t.surface)
            .sort((a, b) => Math.abs(a.x - t.x) - Math.abs(b.x - t.x))[0];
          if (p && !world().still && !world().pets.some(q => q.asking === mark(r.id))) point(p, t, r.id);
          else open();
        },
        toss: () => ask('done', r.id),
      });
    return envelopes.get(r.id);
  };
  const letter = r => ({ id: 'letter', name: r.text, pic: LETTER, keeper: envelope(r) });
  const mark = id => `reminder ${id}`;
  /* the name its drawings know it by, '' for somebody without hands */
  const held = (p, thing) => {
    const id = thing.id === 'letter' ? 'letter' : `hourglass ${Math.round(left() * STEPS)}`,
      { pic } = thing;
    return borrow(p.pack, { id: 'time', thing: () => pic }, id);
  };

  /* ---- a place to work ----
     The hourglass stands behind whoever works, so nothing it does is in the way of it. Both need room beside the others */
  const wide = () => (glass(0).w / 2 + 1) * world().unit,
    beside = p => (BEHIND[p.pack.id] ?? p.pack.body.w / 2) * p.cell + wide(),
    /* what the hourglass at x and somebody at work on that side of it take up */
    takes = (p, x, side) => {
      const l = [x - side * wide(), x + side * (beside(p) + p.half * 2)];
      return [Math.min(...l), Math.max(...l)];
    },
    /* what it lacks in front of it there, up to the edge: with too little it would turn round, to the hourglass (see inwards) */
    short = (p, x, side) => {
      const at = x + side * beside(p);
      return Math.max(0, p.spread[0] - (side > 0 ? p.view.x1 - at : at - p.view.x0));
    },
    /* how much of that is taken: by the others, and by what lies there. The hourglass has the one who works beside it */
    within = (p, [a, b], s = p.ground, but = null) => {
      const w = world(),
        l = [
          ...w.pets
            .filter(q => q !== p && q.key === s.key && !q.gone)
            .map(q => [q.bound - q.half * 1.15, q.bound + q.half * 1.15]),
          ...[...w.things.kept, ...w.things.set]
            .filter(q => q !== but && !q.by && q.surface === s.key)
            .map(q =>
              q.thing.keeper === sand && worker && worker !== p
                ? takes(worker, q.x, Math.sign(worker.x - q.x) || 1)
                : [q.x - wide(), q.x + wide()],
            ),
        ];
      return l.reduce((n, [u, v]) => n + Math.max(0, Math.min(b, v) - Math.max(a, u)), 0);
    };
  /* where it stands when it puts something down, and from which side it comes with that: where nobody is, and not far.
     needs(x, k): what has to be free for it to lie at x, brought in from the side where k is 1 or -1, and what is missing there */
  function place(p, needs, sides = [true, false]) {
    const s = p.roof ? p.fallback() : p.ground,
      [a, b] = p.range(s);
    let best = null;
    for (const left of sides) {
      const k = p.lets(left);
      for (let x = a; x <= b; x += 8) {
        const at = x + k * p.lays,
          [u, v, lacks = 0] = needs(at, k),
          edge = left ? a : b,
          walk = Math.abs(p.x - edge) + Math.abs(x - edge),
          over = Math.max(0, s.x0 - u) + Math.max(0, v - s.x1) + lacks,
          cost = (within(p, [u, v], s) + over * 2) * 60 + Math.abs(x - p.x) + walk / 3;
        if (!best || cost < best.cost) best = { left, x, cost };
      }
    }
    /* the side is settled now, the spot when it is back: somebody may have sat down there meanwhile */
    const { left, x } = best;
    return { left, x: () => (sides.length > 1 ? place(p, needs, [left]).x() : x) };
  }
  /* beside it, with its back to it. side: where, seen from the hourglass */
  async function sit(p, t, side = Math.sign(p.x - t.x) || 1) {
    const s = world().surface(t.surface),
      [a, b] = p.range(s),
      at = k => t.x + k * beside(p),
      bad = k => (at(k) < a || at(k) > b ? 1e4 : 0) + short(p, t.x, k) * 2 + within(p, takes(p, t.x, k), s, t);
    if (bad(side) > bad(-side)) side = -side;
    if (p.key !== t.surface) await p.jump(s);
    await p.walk(at(side));
    p.dir = side;
  }
  /* somebody goes and gets it */
  function bring(p, thing, after, at) {
    if (world().still) {
      world().things.drop(p, thing);
      with_(thing.keeper, p, after);
    } else
      with_(thing.keeper, p, async () => {
        await p.bring(thing, held(p, thing), at?.());
        await after();
      });
  }
  /* takes it in its hands, from where it stands */
  async function take(p, t) {
    const w = world(),
      item = held(p, { ...t.thing, id: t.thing.id, pic: t.thing.id === 'letter' ? LETTER : glass(left(), 0) });
    if (!(await p.approach(t, item ? p.lays : p.half + 6))) return null;
    t.by = p;
    p.hush();
    if (item) {
      t.drawn = item;
      await p.act('take', { item });
      p.item = item;
    } else w.sounds.effect('squeak', { by: p, loud: 0.3 });
    return item;
  }
  const carry = (p, x, item) => p.stride(x, (item && p.pack.moves.carry) || p.pack.moves.walk);
  /* and out with it by the nearer side. It comes back without */
  function clear(p, t) {
    const w = world();
    if (w.still) return w.things.lift(t, true);
    return with_(t.thing.keeper, p, async () => {
      const item = await take(p, t);
      if (item === null) return;
      const [a, b] = p.range(),
        home = p.x;
      p.dir = home - a < b - home ? -1 : 1;
      await carry(p, p.dir < 0 ? a : b, item);
      await p.duck();
      w.things.lift(t);
      p.item = null;
      p.loop(p.idle());
      await p.wait(500);
      await p.rise();
      await p.walk(p.free(home));
    });
  }

  /* ---- a reminder ---- */
  function tell(p, id) {
    const r = due().find(x => x.id === id);
    if (!r) return;
    p.say(
      `${r.clock} ${r.text}`,
      [
        [say('answered'), () => ask('done', id)],
        [say('inTen'), () => ask('later', id)],
      ],
      TELLS,
      mark(id),
    );
  }
  /* goes there, makes it hop and says what it is about */
  function point(p, t, id) {
    with_(t.thing.keeper, p, async () => {
      if (!(await p.approach(t, p.pack.body.reach ? p.reach : p.half + 6))) return;
      world().things.kick(t, 0, 190);
      tell(p, id);
      await p.act('waiting');
    });
  }
  function post(t) {
    const w = world(),
      l = due();
    for (const [id] of letters) if (!l.some(r => r.id === id)) letters.delete(id);
    for (const p of w.pets) if (String(p.asking).startsWith('reminder') && !l.some(r => mark(r.id) === p.asking)) p.hush();
    /* answered: somebody takes it away */
    for (const it of w.things.kept) {
      const { keeper } = it.thing;
      if (!seen() || keeper === sand || l.some(r => r.id === keeper.of) || busy(keeper)) continue;
      keeper.over ??= t;
      const far = q => Math.abs(q.x - it.x) + (q === worker && focused() ? 1e4 : 0),
        p = w.pets.filter(q => awake(q) && q.key === it.surface).sort((a, b) => far(a) - far(b))[0];
      if (p) clear(p, it);
      else if (t - keeper.over > 8000) w.things.lift(it, true);
    }
    for (const id of envelopes.keys()) if (!l.some(r => r.id === id) && !kept(k => k.of === id)) envelopes.delete(id);
    for (const r of l) {
      if (!letters.has(r.id)) letters.set(r.id, { n: 0, at: t, since: t, by: null, told: false });
      const s = letters.get(r.id),
        keeper = envelope(r),
        lies = kept(k => k === keeper);
      /* nobody can be seen: then Windows says it, and they bring it when they are back */
      if (!s.told && !seen()) ask('note', r.id);
      s.told = true;
      if (!seen() || busy(keeper) || t < s.at || lies?.by) continue;
      if (lies && (w.still || t - w.touched > THERE)) continue;
      /* first somebody sits down to work, then there is room for a letter */
      if (!lies && run() && (busy(sand) || !kept(k => k === sand)) && t - s.since < 30000) continue;
      const here = w.pets.filter(p => awake(p) && !p.asking && (!lies || p.key === lies.surface)),
        near = lies && here.find(p => Math.abs(p.x - lies.x) < p.half * 3),
        p = near || somebody(here.length > 1 ? here.filter(q => q !== s.by) : here);
      if (!p) continue;
      s.by = p;
      s.at = t + (lies ? POINTS[Math.min(s.n++, POINTS.length - 1)] : AGAIN);
      if (lies) point(p, lies, r.id);
      else
        bring(
          p,
          letter(r),
          async () => {
            s.at = now() + POINTS[0];
            tell(p, r.id);
            await p.act('waiting');
          },
          () =>
            place(p, (x, k) => {
              const l = [x + k * wide(), x - k * (p.lays + p.half * 1.5)];
              return [Math.min(...l), Math.max(...l)];
            }),
        );
    }
  }

  /* ---- focus and break ---- */
  /* Is there anybody to be seen? In full screen the whole page is hidden */
  const seen = () => {
    const w = world();
    return (
      !!w &&
      !w.gone &&
      !globalThis.document?.hidden &&
      w.pets.some(p => p.on && w.surface(p.on)) &&
      ['off', 'still'].includes(w.mode())
    );
  };
  /* everything has run down: it hops, and is upside down when it lands */
  function turn(t) {
    sand.turned = nameOf(run());
    if (world().still) return;
    world().things.kick(t, 0, 330);
    t.c.animate?.([{ rotate: '-180deg' }, { rotate: '0deg' }], { duration: 250, easing: 'ease-in-out' });
  }
  /* the worker walks up to the hourglass, turns it over if it has to, and says something */
  function goTo(p, t, words, then) {
    with_(sand, p, async () => {
      await sit(p, t);
      if (!t.live || t.by) return;
      if (sand.turned !== nameOf(run())) turn(t);
      if (words) p.say(words, null, 4000);
      await p.wait(400);
      await then?.();
    });
  }
  const words = () => {
    const r = run();
    if (!fresh || !r) return '';
    fresh = false;
    if (r.part === 'rest') return say('restNow', { n: r.rest });
    return say(r.round > 1 ? 'focusAgain' : 'focusNow', { n: r.minutes });
  };
  /* gets up and has something */
  async function treat(p) {
    const l = [
        ...TREATS.filter(id => p.pack.anims[id]).map(id => [id]),
        ...p.pack.foods.filter(f => p.pack.anims[f.eat]).map(f => [f.eat, { item: f.id }]),
      ],
      it = one(l);
    if (it) await p.play(...it);
    else await p.act('happy' in p.pack.states ? 'happy' : 'moment');
  }
  function rest(p, i) {
    const slept = p.asleep; // then it stretches while it wakes up
    p.go(async () => {
      await p.down();
      await p.wait(i * 700);
      if (!slept && p.pack.anims.stretch) await p.play('stretch');
      await treat(p);
    });
  }
  function focus(t, r, lies) {
    const w = world();
    /* nobody starts anything of their own now, and whoever has nothing to do goes to sleep */
    for (const p of w.pets) {
      if (p.busy || p.held || p.air || p.asking || p.status !== 'idle' || w.things.meal?.pet === p) {
        if (!p.asleep) beds.delete(p);
        continue;
      }
      p.nextAt = Math.max(p.nextAt, t + 3000);
      if (p === worker) continue;
      /* not in front of the two */
      if (lies && !lies.by && p.key === lies.surface) {
        const side = Math.sign(worker.x - lies.x) || 1,
          [a, b] = takes(worker, lies.x, side);
        if (p.x + p.half * 0.8 > a && p.x - p.half * 0.8 < b && !busy(sand)) {
          const [l, z] = p.range(),
            to = [a - p.half, b + p.half].filter(x => x >= l && x <= z).sort((x, y) => Math.abs(x - p.x) - Math.abs(y - p.x))[0];
          if (to !== undefined && !beds.has(p)) {
            p.go(() => p.walk(to));
            beds.set(p, t);
            continue;
          }
        }
      }
      if (!beds.has(p)) beds.set(p, t + between(800, 5000));
      else if (t > beds.get(p)) p.sleep();
    }
    if (!lies || lies.by || busy(sand)) return;
    const p = worker;
    if (!awake(p)) return;
    if (sand.turned !== nameOf(r)) return goTo(p, lies, words(), () => p.react('writing'));
    if (p.status === 'idle') {
      if (p.key !== lies.surface || Math.abs(Math.abs(p.x - lies.x) - beside(p)) < 6) p.react('writing');
      else goTo(p, lies, '', () => p.react('writing'));
      return;
    }
    if (t > task) {
      if (task) p.react(p.status === 'writing' ? 'thinking' : 'writing');
      task = t + (p.status === 'writing' ? between(40000, 90000) : between(12000, 20000));
    }
    /* you put it somewhere else: it gets the hourglass, unless that is on another edge */
    if (p.key !== lies.surface || Math.abs(p.x - lies.x) < beside(p) + p.half) away = 0;
    else if (t - (away ||= t) > 3000) {
      away = 0;
      const to = p.x;
      with_(sand, p, async () => {
        const item = await take(p, lies);
        if (item === null) return;
        await carry(p, to, item);
        if (item) await p.act('give', { item });
        w.together.put(lies, true);
        await sit(p, lies);
      });
    }
  }
  function look() {
    const w = world(),
      t = now(),
      r = run();
    if (!w || w.gone || !time()) return;
    const part = r ? nameOf(r) : '';
    if (part !== was) {
      fresh = was !== null && !!r;
      was = part;
      tries = task = 0;
      if (r?.part !== 'focus') for (const p of w.pets) p.react('idle');
      if (r?.part === 'rest' && fresh && seen() && !w.still && !w.calm(true))
        /* a letter that is on its way comes first */
        w.pets.filter(p => p !== worker && awake(p) && !p.asking && !fetching(p)).forEach(rest);
    }
    if (!w.pets.includes(worker)) {
      worker?.react('idle');
      worker = null;
    }
    post(t);
    const lies = kept(k => k === sand);
    if (!r) {
      if (!lies || busy(sand) || lies.by || !seen()) return;
      const p = worker && awake(worker) && !worker.asking ? worker : somebody();
      if (p) clear(p, lies);
      return;
    }
    if (!seen()) return;
    worker ||= somebody() || null;
    if (!worker) return;
    draw(lies, r);
    if (!lies && !busy(sand) && t > tries && awake(worker) && !worker.asking) {
      tries = t + AGAIN;
      sand.turned = part;
      sand.drawn = '';
      const p = worker;
      const at = () => place(p, (x, k) => [...takes(p, x, -k), short(p, x, -k)]);
      bring(
        p,
        hourglass(),
        async () => {
          const it = kept(k => k === sand);
          if (it) await sit(p, it);
          const said = words();
          if (said) p.say(said, null, 5000);
          if (run()?.part === 'focus') p.react('writing');
          else if (run()) await treat(p);
        },
        at,
      );
    }
    const paused = r.left !== undefined;
    if (paused) {
      worker.react('idle');
      return;
    }
    if (r.part === 'focus') focus(t, r, lies);
    else if (lies && !lies.by && !busy(sand) && sand.turned !== part && awake(worker))
      goTo(worker, lies, words(), () => !w.still && treat(worker));
  }
  function draw(t, r) {
    if (!t || t.by) return;
    const f = r.left === undefined && !world().still ? Math.floor(now() / LOOK) % 3 : 0,
      is = `${left()} ${f}`;
    if (is === sand.drawn) return;
    sand.drawn = is;
    const p = glass(left(), f);
    paint(t.c, p.w, p.h, p.px);
    t.el.ariaLabel = t.thing.name;
  }
  const ticks = setInterval(look, LOOK);

  return {
    look,
    /* a part has ended by itself, and this comes now: 'rest', 'focus', 'over', or 'lost' when it ended while the computer was off */
    news(kind) {
      const w = world();
      if (!w || !['rest', 'over'].includes(kind)) return;
      /* what you did together is worth something for everybody */
      for (const p of w.pets) {
        w.count(p, 'done');
        w.earn(p, 'done');
      }
      const p = worker && w.pets.includes(worker) ? worker : w.pets[0];
      if (kind !== 'over' || !p) return;
      if (awake(p) && seen()) with_(sand, p, () => (p.say(say('focusOver'), null, 5000), p.act('done')));
      if (store.settings.snacks) w.news(p, w.snack(p));
    },
    /* nobody plays or dances meanwhile */
    get on() {
      return focused();
    },
    stop: () => clearInterval(ticks),
  };
}
