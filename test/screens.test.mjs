/* A layer over several screens: what can be seen from where, which ends are a way out, and where a fall ends */
import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../player/world.js';

/* a large screen, a small one beside it that hangs higher, and one that stands on its own */
const left = { x0: 0, y0: 200, x1: 1000, y1: 900 },
  right = { x0: 1000, y0: 0, x1: 1800, y1: 600 },
  far = { x0: 2200, y0: 0, x1: 3000, y1: 900 };
const world = (screens, more = {}) =>
  Object.assign(Object.create(World.prototype), {
    layer: {
      clientWidth: 3000,
      clientHeight: 900,
      getBoundingClientRect: () => ({ left: 0, top: 0, right: 3000, width: 3000, height: 900 }),
    },
    screens: screens && (() => screens),
    ids: new WeakMap(),
    count_: 0,
    places: [],
    ...more,
  });
const thing = (x0, x1, y) => ({
  isConnected: true,
  getBoundingClientRect: () => ({ left: x0, right: x1, top: y, bottom: y, width: x1 - x0, height: 0 }),
});

test('without screens it is one page, as it always was', () => {
  const w = world();
  assert.deepEqual(w.view(500, 500), { x0: 0, y0: 0, x1: 3000, y1: 900 });
  assert.equal(w.bottom(500), 900);
  assert.equal(w.ledge({ place: 'floor', x0: 0, x1: 3000, y: 900 }, 1), false);
  assert.equal(w.ledge({ place: 'box', x0: 200, x1: 900, y: 400 }, 1), true);
  assert.equal(w.ledge({ place: 'box', x0: 200, x1: 2995, y: 400 }, 1), false);
});

test('screens that touch at this height are one view, others are not', () => {
  const w = world([left, right, far]);
  assert.deepEqual(w.view(500, 400), { x0: 0, y0: 200, x1: 1800, y1: 900 });
  assert.deepEqual(w.view(500, 800), { x0: 0, y0: 200, x1: 1000, y1: 900 });
  assert.deepEqual(w.view(1500, 100), { x0: 1000, y0: 0, x1: 1800, y1: 600 });
  assert.deepEqual(w.view(2100, 300), { x0: 2200, y0: 0, x1: 3000, y1: 900 }, 'in the gap: the nearest one');
});

test('the end of a floor is a way out only where nothing goes on', () => {
  const w = world([left, right, far]);
  assert.equal(w.ledge({ place: 'floor', x0: 1000, x1: 1800, y: 600 }, -1), true, 'onto the larger screen it is a step');
  assert.equal(w.ledge({ place: 'floor', x0: 1000, x1: 1800, y: 600 }, 1), false);
  assert.equal(w.ledge({ place: 'floor', x0: 0, x1: 1000, y: 900 }, 1), false, 'the other screen is higher up');
});

test('a fall ends at the bottom of the screens under it', () => {
  const w = world([left, right]);
  assert.equal(w.bottom(500), 900);
  assert.equal(w.bottom(1500), 600);
  assert.equal(w.bottom(2500), 900, 'past all of them: the layer');
});

test('each screen has a floor of its own, and what is covered is cut out of a window', () => {
  const floors = [thing(0, 1000, 900), thing(1000, 1800, 600)],
    window_ = thing(300, 500, 400),
    w = world([left, right], {
      last: 1,
      shown: () => true,
      places: [
        { id: 'floor', elements: () => floors, apart: true },
        { id: 'windows', elements: () => [window_], apart: true, of: () => ({ x0: 100, x1: 700 }) },
      ],
    });
  assert.equal(w.surfaces().filter(s => s.place === 'floor').length, 2);
  assert.equal(w.surface('floor', 1500).y, 600);
  assert.equal(w.surface('floor', 200).y, 900);
  const s = w.surfaces().find(q => q.place === 'windows');
  assert.ok(s.cut);
  assert.deepEqual([s.x0, s.x1], [300, 500]);
  assert.deepEqual([s.parts[0].x0, s.parts[0].x1], [100, 700]);
  assert.equal(w.surfaces().filter(q => q.place === 'ceiling').length, 1);
});

test('two windows side by side stay two', () => {
  const l = [thing(0, 500, 300), thing(505, 900, 302)],
    names = apart => {
      const w = world(null, { last: 1, shown: () => true, places: [{ id: 'windows', elements: () => l, apart }] });
      return w.surfaces().filter(s => s.place === 'windows').length;
    };
  assert.equal(names(true), 2);
  assert.equal(names(false), 1);
});

test('whoever goes down at the taskbar goes behind it, and walks out where the screens end', () => {
  const bar = s => ({ ...s, work: { ...s, y1: s.y1 - 40 } }),
    w = world([bar(left), bar(right)]),
    floor = { place: 'floor', x0: 1000, x1: 1800, y: 560 };
  assert.equal(w.bottom(1500), 560, 'a fall ends on the taskbar and not in front of it');
  assert.equal(w.behind(1500, 590), 30);
  assert.equal(w.behind(1500, 500), 0);
  assert.equal(world().behind(1500, 990), 0, 'a page has no taskbar');
  assert.equal(w.ledge(floor, -1), true);
  assert.equal(w.nearer(floor, 1010), 1, 'not off the taskbar onto the other screen');
  assert.equal(w.nearer({ ...floor, x0: 0, x1: 1000, y: 860 }, 10), -1);
});
