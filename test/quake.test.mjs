import test from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../player/world.js';
import { Pet } from '../player/pet.js';
import { packs } from '../dist/pixel-mascots.mjs';

const land = (shake, { asked = false, still = false } = {}) => {
  const log = [],
    pet = (id, x, key) => ({
      id,
      x,
      y: 0,
      key,
      half: 20,
      flat: 1,
      pack: {},
      go: (_, busy) => log.push(`${id} ${busy}`),
      wobble: () => log.push(`${id} wobbles`),
    }),
    from = { ...pet('cobble', 0, 'floor'), pack: { heavy: 1 } },
    world = {
      still,
      settings: { shake },
      pets: [from, pet('beside', 60, 'floor'), pet('elsewhere', 200, 'box'), pet('far', 770, 'box')],
      things: { set: [] },
      littles: [],
      toy: null,
      gone: true,
      sounds: { effect() {} },
      surface: () => ({ y: 0 }),
      quakes: at => ({ animate: () => log.push(`page ${at.on} ${at.force}`) }),
    };
  World.prototype.quake.call(world, from, 1, asked);
  return log;
};
const felt = ['beside thrown', 'elsewhere thrown', 'far wobbles'];
test('everybody near a heavy landing feels it, wherever they stand', () => assert.deepEqual(land(false), felt));
test('the page shakes only when you want it, also in a scene', () => {
  assert.deepEqual(land(true), ['page floor 1', ...felt]);
  assert.deepEqual(land(false, { asked: true }), felt);
});
test('nobody is thrown while they hold still', () => assert.deepEqual(land(true, { still: true }), []));
test('when Salty shakes the ground, the others feel it at the moment he hits it', () => {
  const salty = packs.find(p => p.id === 'cobble'),
    seen = [],
    pet = (id, o = {}) => ({ pack: salty, player: { id }, world: { quake: (_, force) => seen.push(force) }, ...o }),
    at = (p, a, b) => Pet.prototype.strikes.call(p, a, b);
  const f = salty.quakes.slam;
  assert.ok(f > 0 && f < salty.total('slam'));
  for (let i = 0; i < salty.total('slam'); i++) at(pet('slam'), i, i);
  assert.deepEqual(seen, [1], 'once');
  at(pet('slam'), f - 3, f + 3); // a slow browser leaves frames out
  assert.equal(seen.length, 2);
  at(pet('idle'), 0, 99);
  at(pet('slam', { roof: true }), f, f);
  assert.equal(seen.length, 2);
});
