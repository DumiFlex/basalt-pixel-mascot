/* A picture depends on what is asked for and never on what was drawn before. Something measured once and kept, or left over
   from the picture before, shows here: everything is drawn in one order, and once more from the back to the front */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const at = new URL('../mascots/', import.meta.url);
const fresh = name => {
  const all = {},
    files = readdirSync(new URL(name, at)),
    code = ['art', 'secrets', 'pack', 'acts']
      .filter(f => files.includes(`${f}.js`))
      .map(f => readFileSync(new URL(`${name}/${f}.js`, at), 'utf8'))
      .join('\n');
  new Function('globalThis', 'module', 'PIXEL_MASCOTS', code)({ PIXEL_MASCOTS: all }, undefined, all);
  return all[name];
};
const mark = px => {
  let n = 7;
  px.forEach((c, i) => {
    if (c) n = (Math.imul(n, 31) + parseInt(c.slice(1), 16) + i) | 0;
  });
  return n;
};

for (const name of ['cobble', 'rollo', 'bruno', 'gus', 'moby', 'brick', 'nimbo', 'nook'])
  test(`${name} looks the same whatever was drawn before`, () => {
    const pack = fresh(name),
      jobs = [],
      add = (id, f, o) => jobs.push([id, f, { cycles: 1, ...o }]);
    for (const id of Object.keys(pack.anims)) {
      const n = pack.total(id, 1);
      for (const f of new Set([2, 7, 14, n >> 1, n - 5].filter(f => f >= 0 && f < n))) add(id, f, { flip: f === 14 });
    }
    for (const id of ['carry', 'take', 'give'].filter(id => pack.anims[id]))
      for (const item of Object.keys(pack.kit?.ITEMS || {})) for (const f of [2, 9]) add(id, f, { item });
    for (const w of pack.wear) add(pack.moves.walk.id, 5, { outfit: w.id });
    const draw = order => {
      const p = fresh(name),
        out = [];
      for (const i of order) out[i] = mark(p.draw(...jobs[i]));
      return out;
    };
    const all = jobs.map((_, i) => i),
      there = draw(all),
      back = draw(all.toReversed());
    assert.deepEqual(
      jobs.filter((_, i) => there[i] !== back[i]).map(([id, f, o]) => `${id} ${f} ${o.item || ''}`),
      [],
    );
  });
