import test from 'node:test';
import assert from 'node:assert/strict';
import { Shake } from '../player/shake.js';

/* a hand on a mascot, with a clock of its own */
const held = t => {
  let time = 1000;
  t.mock.method(performance, 'now', () => time);
  const log = [],
    pet = {
      pack: { colours: [], things: [], feet: { x: 0, y: 0 }, body: { w: 10, h: 10 } },
      world: { lucky: () => false, count() {}, standing: () => [], together: { gape: () => log.push('gape') } },
      has: () => true,
      pick: s => s,
      loop: s => log.push(s),
      player: {},
    },
    shake = new Shake(pet);
  return {
    log,
    shake,
    wait: ms => {
      time += ms;
      shake.step();
    },
    move: (x, y, ms = 16) => {
      time += ms;
      shake.move(x, y);
    },
  };
};
const swing = (h, times, ms = 16) => {
  for (let i = 0; i < times; i++) for (let k = 0; k <= 4; k++) h.move((i % 2 ? 4 - k : k) * 20, k, ms);
};

test('back and forth and fast is shaking, and the others look up once', t => {
  const h = held(t);
  swing(h, 12);
  assert.ok(h.shake.on && h.shake.dizzy);
  assert.deepEqual(h.log, ['shaken', 'gape']);
  h.wait(500);
  assert.equal(h.shake.on, false);
  assert.equal(h.log.at(-1), 'drag');
});

test('carrying it around is not', t => {
  const slow = held(t);
  swing(slow, 12, 120);
  assert.equal(slow.shake.n, 0);
  const round = held(t);
  for (let i = 0; i < 200; i++) round.move(Math.cos(i / 5) * 80, Math.sin(i / 5) * 80);
  assert.equal(round.shake.n, 0);
  const still = held(t);
  for (let i = 0; i < 60; i++) still.move(i % 2 ? 5 : 0, 0);
  assert.equal(still.shake.n, 0);
});

test('up and down counts as well, also after a way to the side', t => {
  const h = held(t);
  for (let i = 0; i < 10; i++) h.move(i * 20, 0);
  for (let i = 0; i < 8; i++) for (let k = 0; k <= 4; k++) h.move(180, (i % 2 ? 4 - k : k) * 20);
  assert.ok(h.shake.on);
});
