/* Every mascot's page has the same kinds of animations, and about as many of each as the others. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { KINDS, byKind, pieces } from '../site/kinds.mjs';

/* Still to be drawn: how many there are now. Take a line out once they are there. */
const SHORT = {
  gus: { 'Using tools': 2 },
  rollo: { 'Using subagents': 1, Hungry: 1 },
};

for (const pack of packs) {
  test(`${pack.name} has every kind of animation`, () => {
    const has = byKind(pack),
      of = name => has.find(x => x.name === name)?.ids.length || 0,
      short = SHORT[pack.id] || {};
    assert.deepEqual(
      has.map(x => x.name),
      KINDS.map(x => x.name),
      'the kinds in site/kinds.mjs, no other ones',
    );
    for (const { name, least, most } of KINDS) {
      const n = of(name);
      if (name in short) {
        assert.ok(n < least, `${name} is complete: take it out of SHORT`);
        assert.ok(n >= short[name], `${name}: ${n}, there were ${short[name]}`);
      } else assert.ok(n >= least && n <= most, `${name}: ${n}, should be ${least} to ${most}`);
    }
  });
  test(`${pack.name}: every animation is there once`, () => {
    const all = [...byKind(pack).flatMap(x => x.ids), ...pieces(pack)];
    assert.deepEqual(all.sort(), Object.keys(pack.anims).sort());
  });
}
