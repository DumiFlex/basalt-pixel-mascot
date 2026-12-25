import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { cast, outline, room } from '../player/shadow.js';

const p = packs.find(q => q.pranks?.story),
  shape = outline(p, p.states.party[0], 8, p.dress('plain', 'lava')),
  size = room(shape, 3, 10),
  at = o => cast(shape, size, o),
  spots = px => px.flatMap((c, i) => (c ? [[i % size.w, Math.floor(i / size.w), c]] : []));

test('the shadow in the scary story is one piece, without sparks and drops around it', () => {
  const left = new Set([...shape.on.keys()].filter(i => shape.on[i])),
    todo = [[...left][0]];
  left.delete(todo[0]);
  for (const i of todo)
    for (const j of [i - shape.w, i + shape.w, ...(i % shape.w ? [i - 1] : []), ...((i + 1) % shape.w ? [i + 1] : [])])
      if (left.delete(j)) todo.push(j);
  assert.equal(left.size, 0);
});

test('it stands on the ground at every size, and grows a little at a time', () => {
  let last = shape.h;
  for (let z = 1; z <= 3; z += 0.05) {
    const l = spots(at({ size: z })),
      tall = size.h - Math.min(...l.map(q => q[1]));
    assert.equal(Math.max(...l.map(q => q[1])), size.h - 1);
    assert.ok(tall >= last && tall - last <= 4, `${last} to ${tall}`);
    last = tall;
  }
  assert.equal(last, Math.round(shape.h * 3));
});

test('it fits its picture, leaning or not, with both eyes', () => {
  for (const lean of [-10, 0, 10]) {
    const l = spots(at({ size: 3, lean, open: 1 })),
      lit = l.filter(q => q[2] !== '#05030c').map(q => q[0]),
      mid = size.w / 2 + lean / 2;
    assert.ok(Math.min(...l.map(q => q[0])) > 0 && Math.max(...l.map(q => q[0])) < size.w - 1);
    assert.ok(lit.some(x => x < mid - 10) && lit.some(x => x > mid + 10));
  }
  assert.ok(
    spots(at({ size: 3 })).every(q => q[2] === '#05030c'),
    'no face before it opens its eyes',
  );
});
