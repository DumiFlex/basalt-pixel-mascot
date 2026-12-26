/* What somebody wears may move by itself, and then no round is like the one before. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { calm, DRIFTS } from '../player/kept.js';

const same = (a, b) => a.every((c, i) => (c || null) === (b[i] || null));
for (const pack of packs)
  test(`${pack.name}: nothing they wear moves by itself, except what is known to`, () => {
    /* standing about, and something that takes another time to come round */
    const length = id => pack.total(id, 2) - pack.total(id, 1),
      other = Object.keys(pack.anims).find(
        id => !pack.intro(id) && !DRIFTS[pack.id]?.includes(id) && length(id) > 24 && length(id) < 110 && length(id) % 24,
      ),
      wrong = [];
    for (const { id: wear } of pack.wear) {
      const o = pack.dress(wear);
      if (!calm(pack, o)) continue;
      const moves = [pack.states.idle[0], other].some(id => {
        const loop = length(id),
          at = pack.intro(id) + loop;
        for (let k = 0; k < loop; k += 5)
          if (
            !same(
              pack.draw(id, at + k, { ...o, cycles: 1e6 }),
              pack.draw(id, at + (1 + (k % 7)) * loop + k, { ...o, cycles: 1e6 }),
            )
          )
            return true;
      });
      if (moves) wrong.push(wear);
    }
    assert.deepEqual(wrong, [], 'add these to LIVELY in player/kept.js');
  });
