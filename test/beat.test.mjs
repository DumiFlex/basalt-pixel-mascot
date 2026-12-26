/* Listening to music together: everybody has room for what they take out, and all of them move in time */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { BAR, listen, nod, places, reach } from '../player/beat.js';

const stand = (pack, x, dir = 1) => ({
  pack,
  x,
  dir,
  cell: 2,
  player: { dress: {}, play: () => new Promise(() => {}) },
  has: s => !!pack.states[s],
  pick: s => pack.states[s][0],
  get mirrored() {
    return pack.turn === 'flip' && this.dir * pack.faces < 0;
  },
  loop(id) {
    this.player.id = id;
  },
});
/* where it begins and ends on the page */
const across = (p, x, dir, state) => {
  const [a, b] = reach(p, state),
    turned = p.pack.turn === 'flip' && dir !== p.pack.faces;
  return turned ? [x - b * p.cell, x + a * p.cell] : [x - a * p.cell, x + b * p.cell];
};
for (const [name, l] of [
  ['all of them', packs],
  ['all of them, the other way round', [...packs].reverse()],
  ['three', packs.slice(2, 5)],
  ['two', packs.slice(5, 7)],
])
  test(`${name} have room for their music`, () => {
    const all = l.map((p, i) => stand(p, 200 + i * 60));
    let before = Infinity;
    for (const wide of [2600, 1500, 1250]) {
      if (l.length < 4 && wide < 2600) break;
      const { spots, dirs, gear } = places(all, { x0: 0, x1: wide }, 2),
        row = all.map(p => across(p, spots.get(p), dirs.get(p), gear.has(p) ? 'listen' : 'nod'));
      row.forEach(([a, b], i) => {
        assert.ok(a >= -1 && b <= wide + 1, `${all[i].pack.id} is outside at ${wide}`);
        if (i) assert.ok(a >= row[i - 1][1], `${all[i].pack.id} is in front of ${all[i - 1].pack.id} at ${wide}`);
      });
      assert.ok(gear.size <= before, 'less room, less to take out');
      before = gear.size;
    }
  });
test('they keep clear of somebody who stands there and takes no part', () => {
  for (const other of packs) {
    const all = packs.filter(p => p !== other).slice(0, 3),
      row = all.map((p, i) => stand(p, 1200 + i * 90)),
      by = Object.assign(stand(other, 1290), { bound: 1290 }),
      { spots, dirs, gear } = places(row, { x0: 0, x1: 2600 }, 2, [by]),
      [a, b] = [by.x - Math.max(...reach(by, 'quiet')) * 2, by.x + Math.max(...reach(by, 'quiet')) * 2];
    assert.equal(gear.size, row.length);
    for (const p of row) {
      const [c, d] = across(p, spots.get(p), dirs.get(p), 'listen');
      assert.ok(d <= a || c >= b, `${p.pack.id} stands in front of ${other.id}`);
    }
  }
});
test('one alone takes nothing out where there is no room for it', () => {
  for (const pack of packs) {
    const p = stand(pack, 300),
      wall = x => Object.assign(stand(packs[0], x), { bound: x });
    assert.ok(places([p], { x0: 0, x1: 1500 }, 2).gear.has(p), `${pack.id} has room`);
    if (pack.id === 'gus') assert.ok(!places([p], { x0: 200, x1: 400 }, 2, [wall(200), wall(400)]).gear.has(p));
  }
});
test('whoever nods nods to the same beat, whenever it began, and to the same side', async () => {
  const l = [];
  for (const p of packs) {
    for (const dir of [1, -1]) {
      const q = stand(p, 0, dir);
      nod(q);
      l.push(q);
    }
    await new Promise(ok => setTimeout(ok, 37));
  }
  for (const p of l) {
    const at = (((-p.player.t0 % BAR) + BAR) % BAR) - (p.mirrored ? BAR / 2 : 0),
      off = Math.abs(at) > BAR / 2 ? Math.abs(Math.abs(at) - BAR) : Math.abs(at);
    assert.ok(off < 1, `${p.pack.id} is ${off} ms off`);
  }
});
test('what they take out is out on the first beat of a bar', async () => {
  for (const p of packs) {
    const q = stand(p, 0, p.faces || 1);
    q.wait = () => Promise.resolve();
    q.seen = () => {};
    let began;
    q.player.play = (id, o) => ((began = [id, o]), new Promise(() => {}));
    let n = 0;
    listen(q, performance.now() - 9000, performance.now() + 20000, () => n++ < 2);
    q.away = () => {};
    await new Promise(ok => setTimeout(ok, 5));
    const first = q.player.t0 + (p.intro(began[0]) / p.fps(began[0])) * 1000,
      off = first % BAR;
    assert.ok(Math.min(off, BAR - off) < 1, `${p.id} begins ${off} ms into the bar`);
    assert.ok(began[1].cycles >= 3);
  }
});
