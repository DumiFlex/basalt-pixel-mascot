/* Between two pictures nobody needs a step, unless something moves. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { listen, nap } from '../player/nap.js';

const pet = (fps, t0, o = {}) => ({
  moves: [],
  gaze: { k: 0, qk: 0, mid: { k: 0 }, back: 0 },
  player: { pack: { fps: () => fps }, id: 'idle', rate: 1, t0, f: 5 },
  ...o,
});
const world = (pets, o = {}) => ({
  stirred: 0,
  parting: new Set(),
  littles: new Set(),
  tag: {},
  together: { dangers: new Set(), ice: { list: new Set() } },
  things: { all: [] },
  pets,
  ...o,
});
const NOW = 10000,
  still = (o = {}) => pet(16, NOW - 5.2 * 62.5, o);

test('it lasts until the next picture is due', () => {
  const p = still(),
    ms = nap(world([p]), NOW);
  assert.ok(ms > 20 && ms <= 100, ms);
  const { t0, f } = p.player;
  assert.ok(Math.abs(NOW + ms - (t0 + (f + 1) * 62.5)) < 1);
});
test('those with the same pace change together, and that costs one picture a blink at most', () => {
  const pets = [3, 17, 41, 60].map(x => pet(16, NOW - 330 - x)),
    was = pets.map(p => p.player.t0);
  nap(world(pets), NOW);
  const due = pets.map(p => (p.player.t0 + 6 * 62.5) % 62.5);
  for (const d of due) assert.ok(Math.min(d, 62.5 - d) < 1.1, `${due}`);
  pets.forEach((p, i) => assert.ok(p.player.t0 >= was[i] && p.player.t0 - was[i] < 62.5));
  const again = pets.map(p => p.player.t0);
  nap(world(pets), NOW);
  assert.deepEqual(
    pets.map(p => p.player.t0),
    again,
    'and only once',
  );
});
test('nobody naps while anything moves', () => {
  const none = (w, what) => assert.equal(nap(w, NOW), 0, what);
  for (const o of [
    { moves: [{}] },
    { held: true },
    { air: true },
    { side: 1 },
    { scene: {} },
    { shake: {} },
    { leaving: true },
    { busy: 'group' },
    { gaze: { k: 0.3, qk: 0, mid: { k: 0 }, back: 0 } },
  ])
    none(world([still(), still(o)]), Object.keys(o)[0]);
  none(world([still()], { stirred: NOW - 100 }), 'just moved');
  none(world([still()], { toy: {} }), 'a ball');
  none(world([still()], { water: {} }), 'water');
  none(world([still()], { littles: new Set([1]) }), 'little ones');
  none(world([still()], { parting: new Set([1]) }), 'somebody leaves');
  none(world([still()], { tag: { on: {} } }), 'the pointer is on something');
  none(world([still()], { things: { all: [{ alt: 4 }] } }), 'something falls');
  assert.ok(nap(world([still()], { things: { all: [{ alt: 0, vx: 0 }] } }), NOW) > 0, 'something lies there');
});

test('a page wakes them when it scrolls, glides or grows under them, and not for what is their own', () => {
  const fns = {},
    had = {};
  let sizes;
  const put = (k, v) => {
    had[k] = Object.getOwnPropertyDescriptor(globalThis, k);
    Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
  };
  class Box {}
  put('Element', Box);
  put('addEventListener', (k, f) => (fns[k] = f));
  put('removeEventListener', k => delete fns[k]);
  put(
    'ResizeObserver',
    class {
      constructor(f) {
        this.f = f;
        this.on = new Set();
        sizes = this;
      }
      observe(e) {
        this.on.add(e);
      }
      unobserve(e) {
        this.on.delete(e);
      }
      disconnect() {
        this.on.clear();
      }
    },
  );
  try {
    const own = new Box(),
      card = new Box();
    let woken = 0,
      steps = 0;
    const w = { layer: { contains: e => e === own }, stirred: 0, dozed: true, step: () => steps++, wake: () => woken++ },
      ears = listen(w);
    const wakes = (n, f, what) => {
      woken = 0;
      f();
      assert.equal(woken, n, what);
    };
    wakes(1, () => fns.scroll({ target: card }), 'scrolling');
    assert.ok(w.stirred > 0, 'and for a moment every frame counts');
    wakes(1, () => fns.transitionrun({ target: card }), 'something glides');
    wakes(0, () => fns.transitionrun({ target: own }), 'their own gliding');
    wakes(0, () => fns.pointermove({ buttons: 0 }), 'the pointer passes');
    wakes(1, () => fns.pointermove({ buttons: 1 }), 'something is dragged');
    ears.see([card, { pad: 1 }]);
    assert.deepEqual([...sizes.on], [card]);
    wakes(0, () => sizes.f([{ target: card }]), 'the first report says nothing new');
    wakes(1, () => sizes.f([{ target: card }]), 'it grew');
    assert.equal(steps, 1, 'in the same picture of the screen');
    ears.see([]);
    assert.equal(sizes.on.size, 0);
    ears.stop();
    assert.deepEqual(fns, {});
  } finally {
    for (const k in had) had[k] ? Object.defineProperty(globalThis, k, had[k]) : delete globalThis[k];
  }
});
