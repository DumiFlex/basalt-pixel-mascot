import test from 'node:test';
import assert from 'node:assert/strict';
import { Tag } from '../player/tag.js';
import { World } from '../player/world.js';

/* two things on the ground and a pointer, with a clock of its own; the layer hands out elements that only remember */
const ground = (t, words = { thingTip: 'more' }) => {
  let time = 1000;
  t.mock.method(performance, 'now', () => time);
  const layer = { kids: [], append: e => layer.kids.push(e), getBoundingClientRect: () => ({ left: 0, top: 0 }) },
    was = globalThis.document;
  globalThis.document = {
    createElement: () => ({
      style: {},
      setAttribute() {},
      offsetWidth: 80,
      offsetHeight: 30,
      remove() {
        layer.kids = layer.kids.filter(k => k !== this);
      },
    }),
  };
  t.after(() => {
    globalThis.document = was;
  });
  const thing = (name, x, y = 200) => {
      const e = {
        style: {},
        isConnected: true,
        contains: q => q === e,
        getBoundingClientRect: () => ({ left: x, right: x + 20, top: y, bottom: y + 20, height: 20 }),
      };
      return { el: e, thing: { name }, pet: { name: 'Gus' }, live: true };
    },
    a = thing('Shell', 100),
    b = thing('Star', 200),
    w = {
      layer,
      toy: null,
      pointer: null,
      t: (k, v) => words[k] && `${words[k]} ${v?.name || ''}`,
      view: () => ({ x0: 0, y0: 0, x1: 400, y1: 300 }),
      things: { set: new Set([a, b]), coins: new Set(), meals: new Set() },
    },
    tag = new Tag(w);
  return {
    w,
    a,
    b,
    tag,
    thing,
    shown: () => layer.kids.map(k => k.textContent),
    top: () => layer.kids[0].style.transform,
    to(q, more) {
      const r = q?.el.getBoundingClientRect();
      w.pointer = { x: r ? r.left + 5 : 0, y: r ? r.top + 5 : 0, ...more };
      tag.point(q?.el || null);
    },
    wait(ms) {
      time += ms;
      tag.step(time);
    },
  };
};

test('the name comes after a moment, the next one right away, and both go with the pointer', t => {
  const g = ground(t);
  g.to(g.a);
  g.wait(300);
  assert.deepEqual(g.shown(), []);
  g.wait(300);
  assert.deepEqual(g.shown(), ['Shell\nmore Gus']);
  g.to(g.b);
  assert.deepEqual(g.shown(), []);
  g.wait(100);
  assert.deepEqual(g.shown(), ['Star\nmore Gus']);
  g.to(null);
  assert.deepEqual(g.shown(), []);
});
test('a click puts the tag away until you come back, and a finger never gets one', t => {
  const g = ground(t);
  g.to(g.a);
  g.wait(600);
  g.tag.press();
  g.to(g.a);
  g.wait(2000);
  assert.deepEqual(g.shown(), []);
  g.to(null);
  g.to(g.a);
  g.wait(600);
  assert.equal(g.shown().length, 1);
  g.to(null);
  g.to(g.b, { touch: true });
  g.wait(2000);
  assert.deepEqual(g.shown(), []);
});
test('it goes when the thing does, and stands below where there is no room above', t => {
  const g = ground(t);
  g.to(g.a);
  g.wait(600);
  assert.match(g.top(), /,162px/);
  g.a.live = false;
  g.wait(16);
  assert.deepEqual(g.shown(), []);
  const high = g.thing('Leaf', 0, 4);
  g.w.things.set.add(high);
  g.to(high);
  g.wait(600);
  assert.match(g.top(), /translate\(6px,32px\)/);
});
test('without words for it there is only the name, and a meal has only a name anyway', t => {
  const g = ground(t, {});
  g.to(g.a);
  g.wait(600);
  assert.deepEqual(g.shown(), ['Shell']);
  g.to(null);
  g.w.things.meals.add(g.thing('Ember crystal', 300));
  g.w.pointer = { x: 305, y: 205 };
  g.tag.point(null);
  g.wait(600);
  assert.deepEqual(g.shown(), ['Ember crystal']);
});

test('the three dots come up beside who is under the pointer, unless clicks go through them all', () => {
  const near = through => {
    const on = [],
      p = { x: 100, y: 100, half: 20, high: 40, root: { classList: { toggle: (k, v) => v && on.push(k) } } };
    World.prototype.yield.call({
      pointer: { x: 100, y: 80 },
      layer: { getBoundingClientRect: () => ({ left: 0, top: 0 }) },
      settings: { through },
      control: () => null,
      nest: { yield() {} },
      pets: [p],
    });
    return on;
  };
  assert.deepEqual(near(false), ['pxm-near']);
  assert.deepEqual(near(true), []);
});
