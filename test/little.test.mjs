import test from 'node:test';
import assert from 'node:assert/strict';
import { Crew } from '../player/little.js';

/* a mascot 40 wide on a ground of 600, and little ones without a page to be drawn on */
const setup = n => {
  const pet = { x: 300, half: 20, key: 'box', on: 'box', ground: { x0: 0, x1: 600 } },
    crew = new Crew({ unit: 1, still: false }),
    kids = [...Array(n)].map((_, i) => ({
      pet,
      on: i % 2 ? -1 : 1,
      x: 300 + (i % 2 ? -1 : 1) * (35 + 22 * (i >> 1)),
      surface: 'box',
      state: 'resting',
      moves: [],
      pack: { gap: 22, speed: 24 },
      cell: 1,
      canvas: { classList: { toggle() {}, remove() {} } },
      tempo() {},
      set(state) {
        this.state = state;
      },
    }));
  kids.forEach((l, i) => crew.jobs.set(`h${i}`, l));
  let t = 1000;
  return {
    pet,
    kids,
    walk(v, seconds) {
      for (let i = 0; i < seconds * 60; i++) {
        pet.x = Math.max(20, Math.min(580, pet.x + v / 60));
        crew.step((t += 1000 / 60));
      }
    },
  };
};
const behind = (pet, l, dir) => (pet.x - l.x) * dir;

test('the little ones walk behind their mascot, and go round it when it turns', () => {
  const { pet, kids, walk } = setup(3);
  for (const dir of [1, -1, 1]) {
    walk(dir * 50, 4);
    for (const l of kids) assert.ok(behind(pet, l, dir) > pet.half, `${dir}: ${l.x} with the mascot at ${pet.x}`);
  }
  const at = kids.map(l => l.x);
  assert.ok(new Set(at.map(Math.round)).size === 3, 'one behind the other');
  walk(0, 2);
  const stood = kids.map(l => l.x);
  walk(0, 2);
  assert.deepEqual(
    kids.map(l => l.x),
    stood,
  ); // it stands, and so do they
  assert.ok(kids.every(l => l.state === 'working'));
});

test('at the end of the page nobody stands in anybody or outside', () => {
  const { pet, kids, walk } = setup(4);
  for (const dir of [1, -1]) {
    walk(dir * 80, 9);
    walk(0, 3);
    for (const l of kids) {
      assert.ok(l.x >= 0 && l.x <= 600);
      assert.ok(Math.abs(l.x - pet.x) > pet.half, `${l.x} with the mascot at ${pet.x}`);
    }
  }
});
