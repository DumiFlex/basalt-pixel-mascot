/* What lies on the ground, what they pick up from there, and what they get out themselves */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { packs } from '../dist/pixel-mascots.mjs';
import { Animator } from '../player/animator.js';
import { spotOf } from '../player/hands.js';
import { Pet } from '../player/pet.js';

const used = p => [
  ...p.foods.map(f => [f.eat, f.id]),
  ...p.things.filter(t => typeof t.use === 'string' && p.anims[t.use]).map(t => [t.use, t.id]),
];
const dirOf = p => (p.turn === 'dir' ? 1 : p.faces);

for (const p of packs) {
  test(`${p.name} takes what lies there from where it lies`, () => {
    for (const f of p.foods)
      assert.ok(spotOf(p, f.eat, f.id, dirOf(p)) || p.states.take, `${f.id} would vanish and be taken out again`);
  });
  test(`${p.name} puts nothing of their own on the ground on the way to the hand`, () => {
    for (const [id, item] of used(p)) {
      const [into, last] = p.hold?.(id) || [],
        spot = into && spotOf(p, id, item, dirOf(p));
      if (!spot || (p.id === 'brick' && id === 'ball')) continue; // his arm hangs that low when he swings it up
      const w = p.thing(item).w,
        mid = p.feet.x + spot * (p.turn === 'dir' ? 1 : dirOf(p)),
        x0 = Math.round(mid - w / 2),
        /* the lowest three rows of where it would lie */
        there = px => {
          let n = 0;
          for (let y = p.feet.y - 3; y < p.feet.y; y++) for (let x = x0; x < x0 + w; x++) if (px[y * p.W + x]) n++;
          return n;
        },
        o = { item, dir: dirOf(p), shadow: false },
        lying = there(p.draw(id, p.intro(id), { ...o, lying: true }));
      const own = [];
      for (let f = 0; f < p.intro(id) + into; f += 2) own.push(f);
      for (let f = p.intro(id) + last; f < p.total(id); f += 2) own.push(f);
      for (const f of own) assert.ok(there(p.draw(id, f, o)) < lying / 2, `${id}: ${item} lies on the ground in picture ${f}`);
    }
  });
}

test('called away with something in the hand, they put it away from right there', () => {
  for (const p of packs.filter(p => p.hold))
    for (const id of Object.keys(p.anims)) {
      const [into, last] = p.hold(id) || [];
      if (!into || last > 900) continue;
      const a = Object.assign(Object.create(Animator.prototype), {
          pack: p,
          id,
          opts: {},
          f: p.intro(id) + into + 6,
          cycles: 1,
          rate: 1,
          holds: () => false,
        }),
        o = { dir: dirOf(p) },
        was = p.draw(id, a.f, o);
      assert.ok(a.finish(), id);
      const now = p.draw(id, a.f + 1, { ...o, ...a.opts }),
        moved = was.filter((c, i) => !c !== !now[i]).length;
      assert.ok(moved < was.filter(Boolean).length * 0.12, `${p.id} ${id}: ${moved} pixels leap`);
    }
});

/* there they are meant to fly about */
const quick = { nook: ['rave', 'rush', 'party'], brick: ['pinch'], nimbo: [] };
for (const [who, wild] of Object.entries(quick))
  test(`${who} has their hands under control`, () => {
    const pack = packs.find(p => p.id === who),
      /* the drawing itself, for only that knows where a hand is that nobody sees */
      { kit, A } = new Function(
        'module',
        readFileSync(new URL(`../mascots/${who}/art.js`, import.meta.url), 'utf8') + ';return module.exports',
      )({});
    for (const id of Object.keys(pack.anims)) {
      if (wild.includes(id) || !A[id]) continue;
      let was = [];
      for (let f = 0; f < pack.total(id); f++) {
        const now = kit.handsAt(id, f);
        now.forEach((h, i) => {
          if (!h || !was[i]) return;
          const far = Math.hypot(h[0] - was[i][0], h[1] - was[i][1]);
          assert.ok(far < 13, `${id}: hand ${i + 1} leaps ${Math.round(far)} pixels in picture ${f}`);
        });
        was = now;
      }
    }
  });

/* somebody with a ground to stand on, and everything he does over in a moment */
function hungry(snacks) {
  const log = [],
    pack = packs.find(p => p.id === 'nook'),
    things = {
      meals: new Set(),
      set: new Set(),
      drop: (pet, thing, o) => things.meals.add({ pet, thing, x: o.x, w: 8, surface: 'box', live: true, alt: 0 }),
      take: t => {
        t.live = false;
        things.meals.delete(t);
      },
    },
    p = Object.create(Pet.prototype),
    own = { snacks: { ...snacks } },
    props = {
      pack,
      run: 0,
      busy: '',
      x: 200,
      meals: 0,
      half: 20,
      world: {
        things,
        pets: [],
        unit: 2,
        still: true,
        store() {},
        surface: () => ({ key: 'box' }),
        count: (_, k) => log.push(k),
        earn: (_, k) => log.push(k),
      },
      player: { play: async (id, o) => log.push(o.skip ? `eats ${o.item}` : `takes out ${o.item}`) },
      own,
      key: 'box',
      cell: 2,
      peckish: false,
      dir: 1,
      range: () => [0, 400],
      down: async () => {},
      walk: async x => (p.x = x),
      wait: () => new Promise(ok => setTimeout(ok, 1)),
      act: async id => log.push(id),
      _: q => q,
      go(fn) {
        const r = ++p.run;
        p.busy = 'act';
        p.over = Promise.resolve()
          .then(fn)
          .then(() => r === p.run && (p.busy = ''));
      },
    };
  for (const [k, value] of Object.entries(props)) Object.defineProperty(p, k, { value, writable: true });
  return { p, log, own, things };
}
test('three snacks in a row lie there side by side, and every one is eaten and counts', async () => {
  const { p, log, own, things } = hungry({ cookie: 3 });
  for (let i = 0; i < 3; i++) assert.ok(p.feed('cookie'));
  await p.down();
  await null;
  const spots = [...things.meals].map(t => t.x);
  assert.equal(new Set(spots).size, 3, 'each has a place of its own');
  await p.over;
  assert.equal(log.filter(k => k === 'eats cookie').length, 3);
  assert.equal(log.filter(k => k === 'fed').length, 3);
  assert.equal(log.filter(k => k.startsWith('takes out')).length, 0);
  assert.deepEqual([own.snacks.cookie, things.meals.size, p.busy], [0, 0, '']);
});
test('one more while he eats waits on the ground until he gets to it', async () => {
  const { p, log } = hungry({ cookie: 1, pie: 1 });
  p.feed('cookie');
  while (!log.length) await new Promise(ok => setTimeout(ok, 1));
  p.feed('pie');
  await p.over;
  assert.deepEqual(
    log.filter(k => k.startsWith('eats')),
    ['eats cookie', 'eats pie'],
  );
});
test('a snack comes down on their own side of whoever stands beside them', () => {
  const { p, things } = hungry({ cookie: 1 });
  p.world.pets = [p, { key: 'box', x: 250, half: 20 }];
  p.serve(p.pack.foods.find(f => f.id === 'cookie'));
  const [{ x }] = things.meals;
  assert.ok(x < 230, `it lies at ${x}`);
});
