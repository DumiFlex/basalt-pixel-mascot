import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { Pet } from '../player/pet.js';
import { World } from '../player/world.js';

const as = o => Object.assign(Object.create(Pet.prototype), o);

test('whoever paces up and down gets somewhere', () => {
  for (const p of packs)
    if (Object.values(p.states).some(l => l.includes('pace'))) assert.ok(p.anims[p.pace?.id] && p.pace.speed > 0, p.id);
});
test('a tool call that is over already is still seen', () => {
  assert.equal(as({ status: 'thinking', tooled: true }).doing, 'tool');
  assert.equal(as({ status: 'thinking', tooled: false }).doing, 'thinking');
  assert.equal(as({ status: 'waiting', tooled: true }).doing, 'waiting');
});
test('they turn to the next thing soon, not only when the round is over', () => {
  let over = 0;
  const pet = as({ status: 'writing', busy: 'work', turned: 0, player: { finish: () => false, settle: () => over++ } });
  pet.round = { state: 'thinking', until: 2000 };
  pet.turnTo(1000);
  assert.equal(over, 0, 'there has to be time to see what it was');
  pet.turnTo(2100);
  pet.turnTo(2200);
  assert.equal(over, 1);
  pet.round = { state: 'writing', until: 0 };
  pet.turnTo(9000);
  assert.equal(over, 1, 'nothing new');
});
test('good news in the middle of a jump waits until it stands', () => {
  const pet = as({ air: true, pack: { states: { done: ['party'] } } });
  pet.moment('done', 'x');
  assert.deepEqual([pet.owed.kind, pet.owed.news], ['done', 'x']);
});
test('for chats you are not in, one of them for each', () => {
  const did = [],
    pets = [0, 1, 2].map(i => ({ react: s => (did[i] = s) }));
  World.prototype.share.call({ pets, state: { state: 'writing', crew: 2 } });
  assert.deepEqual(did, ['writing', 'writing', 'idle']);
  World.prototype.share.call({ pets, state: { state: 'tool' } });
  assert.deepEqual(did, ['tool', 'tool', 'tool']);
});
