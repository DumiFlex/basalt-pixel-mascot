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

/* What he holds is in front of what he wears. Each of these was covered by the thing named beside it. The same picture with
   nothing on says where the held thing is: of its pixels in a colour only it has, nearly all must still be there */
const COVERED = [
  ['brick', 'read', 13, 'moustache'],
  ['brick', 'read', 13, 'bowtie'],
  ['brick', 'eat', 24, 'medal'],
  ['brick', 'eat-cheese', 57, 'bowtie'],
  ['nimbo', 'eat', 68, 'bowtie'],
  ['bruno', 'give', 13, 'iron'],
  ['moby', 'dig', 90, 'monocle'],
];
for (const [name, id, f, outfit] of COVERED)
  test(`${name}'s ${outfit} is behind what is held in ${id}`, () => {
    const M = fresh(name),
      look = (what, on) => M.draw(what, f, { outfit: on, steady: true, cycles: 1, shadow: false }),
      own = new Set(['idle', 'walk', 'sleep', 'dizzy'].flatMap(q => [...look(q, 'plain'), ...look(q, outfit)])),
      bare = look(id, 'plain'),
      worn = look(id, outfit),
      thing = bare.flatMap((c, i) => (c && !own.has(c) ? [i] : [])),
      hidden = thing.filter(i => worn[i] !== bare[i]).length;
    assert.ok(thing.length > 8, 'there is something to see');
    assert.ok(hidden <= thing.length * 0.1, `${hidden} of ${thing.length} pixels are covered`);
  });

test("Nimbo's rain cloud is above his hat", () => {
  const M = fresh('nimbo'),
    top = outfit => M.draw('sulk', 101, { outfit, steady: true, cycles: 1, shadow: false }).findIndex(Boolean);
  assert.ok(Math.floor(top('tophat') / M.W) < Math.floor(top('plain') / M.W) - 5);
});
