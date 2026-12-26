/* What somebody carries looks the same whatever he did before. Gus's things come out from under his wing bit by bit, and a
   picture kept from that moment left him with a slice of a book in his beak */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const need = createRequire(import.meta.url),
  fresh = name => {
    const file = need.resolve(`../mascots/${name}/art.js`);
    delete need.cache[file];
    return need(file);
  };

for (const name of ['bruno', 'gus', 'moby', 'brick', 'nimbo', 'nook'])
  test(`${name} carries whole things, also after getting them out`, () => {
    const used = fresh(name),
      items = Object.keys(used.ITEMS);
    for (const id of Object.keys(used.A).filter(id => used.A[id].item || used.A[id].speed))
      for (const item of used.A[id].item ? [used.A[id].item] : items)
        for (let f = 0; f < 24; f += 5) used.draw(id, f, { item, outfit: 'plain' });
    const clean = fresh(name);
    for (const item of items) {
      const o = { item, inHand: 1, had: true, steady: true, outfit: 'plain' };
      assert.deepEqual(used.draw('carry', 4, o), clean.draw('carry', 4, o), item);
    }
  });
