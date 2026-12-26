/* What was drawn once is shown again: it has to be the picture that would have been drawn. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { Album, DRIFTS, isKept, keep, round } from '../player/kept.js';

const ink = c => parseInt(c.slice(1).padEnd(8, 'f'), 16),
  flat = (px, w, h) => {
    const q = new Uint32Array(w * h);
    if (isKept(px)) px.fill(q);
    else for (let i = 0; i < q.length; i++) q[i] = px[i] ? ink(px[i]) : 0;
    return q;
  },
  same = (a, b) => a.length === b.length && a.every((c, i) => (c || null) === (b[i] || null));
const LOTS = 1e6; // as many rounds as something that goes on and on has

for (const pack of packs) {
  test(`${pack.name}: every round looks like the second one`, () => {
    const wrong = [];
    for (const id of Object.keys(pack.anims)) {
      const loop = pack.total(id, 2) - pack.total(id, 1),
        from = pack.intro(id) + loop;
      if (!(loop > 0) || DRIFTS[pack.id]?.includes(id)) continue;
      for (let k = 1; k < loop; k += Math.max(1, Math.round(loop / 5))) {
        const f = from + 3 * loop + k;
        assert.equal(round(pack, id, f, LOTS), from + k);
        const like = (a, b, cycles) => same(pack.draw(id, a, { cycles }), pack.draw(id, b, { cycles }));
        if (like(from + k, f, LOTS) && like(from + k, from + loop + k, 5)) continue;
        wrong.push(id);
        break;
      }
    }
    assert.deepEqual(wrong, [], 'add these to DRIFTS in player/kept.js');
  });
  test(`${pack.name}: a kept picture is the drawn one`, () => {
    const album = new Album(ink),
      { W, H } = pack,
      wear = [undefined, ...pack.wear.slice(0, 3).map(x => x.id)],
      ids = [pack.states.idle[0], pack.moves.walk.id, 'dance'].filter(id => pack.anims[id]);
    let again = 0;
    for (let turn = 0; turn < 2; turn++)
      for (const w of wear)
        for (const id of ids)
          for (let f = 0; f < 150; f += 7) {
            const o = { ...pack.dress(w), cycles: LOTS, room: [90, 60 + f, 200], flip: f % 2 > 0 },
              { drawn, kept } = album.get(pack, id, f, o);
            again += !drawn;
            if (kept) assert.deepEqual(flat(kept, W, H), flat(pack.draw(id, f, o), W, H), `${id} ${f} ${w}`);
          }
    assert.ok(again >= (wear.length * ids.length * 150) / 7, `${again} shown again`);
  });
}

const DOT = { id: 'dot', W: 4, H: 3, anims: { idle: {} }, intro: () => 0, outro: () => 0, total: (_, n = 1) => 10 * n };
const dot = draw => {
  let n = 0;
  const pack = { ...DOT, draw: (...a) => (n++, draw(...a)) };
  return { pack, times: () => n };
};
const px = c => [null, c, null, null, null, null, null, null, null, null, null, null];

test('pictures that look the same are one', () => {
  const { pack } = dot(() => px('#ff0000')),
    album = new Album(ink);
  assert.equal(album.get(pack, 'idle', 1, { cycles: 1 }).kept, album.get(pack, 'idle', 2, { cycles: 1 }).kept);
});
test('one that depends on the room is only shown where there is as much', () => {
  const { pack, times } = dot((id, f, o) => px(o.room[0] > 5 ? '#ff0000' : '#00ff00')),
    album = new Album(ink),
    at = n => album.get(pack, 'idle', 1, { cycles: 1, room: [n, 1, 1] }).kept;
  assert.notEqual(at(3), at(9));
  assert.equal(at(3), at(3));
  assert.equal(times(), 2);
});
test('and one that doesn’t is shown everywhere', () => {
  const { pack, times } = dot(() => px('#ff0000')),
    album = new Album(ink);
  for (let n = 0; n < 5; n++) album.get(pack, 'idle', 1, { cycles: 1, room: [n, 1, 1] });
  assert.equal(times(), 1);
});
test('something that draws itself, a glance and your own mascots are never kept', () => {
  const { pack, times } = dot(() => px('#ff0000')),
    album = new Album(ink);
  for (const o of [
    { item: { draw: () => {} } },
    { item: () => {} },
    { gaze: { k: 1 } },
    { lx: 0 },
    { from: px('#fff'), mix: 0.2 },
  ])
    for (let n = 0; n < 2; n++) assert.ok(album.get(pack, 'idle', 1, { cycles: 1, ...o }).drawn);
  assert.equal(times(), 10);
  pack.custom = true;
  assert.equal(album.get(pack, 'idle', 1, { cycles: 1 }).kept, undefined);
});
test('it never grows past what it may take, and the oldest go first', () => {
  const { pack } = dot((id, f) => px('#' + (f + 1048576).toString(16))),
    album = new Album(ink, 4000);
  for (let f = 0; f < 200; f++) {
    album.get(pack, 'idle', f, { cycles: 1 });
    album.get(pack, 'idle', 0, { cycles: 1 });
    assert.ok(album.bytes <= 4000);
  }
  assert.ok(album.get(pack, 'idle', 199, { cycles: 1 }).drawn === undefined);
  assert.ok(album.get(pack, 'idle', 0, { cycles: 1 }).drawn === undefined);
  assert.ok(album.get(pack, 'idle', 3, { cycles: 1 }).drawn);
  album.clear();
  assert.equal(album.bytes, 0);
});
test('too many colours for one byte: drawn anew', () => {
  const many = Array.from({ length: 300 }, (_, i) => '#' + (i + 1048576).toString(16));
  assert.equal(keep(many, 20, 15, ink), null);
});
