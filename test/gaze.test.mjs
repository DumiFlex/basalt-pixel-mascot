/* Looking at the pointer: who does it, for how long, and what a drawing does with it */
import test from 'node:test';
import assert from 'node:assert/strict';
import { Gaze, NEAR } from '../player/gaze.js';
import { starter } from '../tools/starter.mjs';
import { packs } from '../dist/pixel-mascots.mjs';

const run = (g, seconds, at, dir = 1) => {
  let turned = 0;
  for (let t = 0; t < seconds && !turned; t += 1 / 30) turned = g.step(1 / 30, at, 1, dir);
  return turned;
};

test('it looks at what is near, a moment later, and not at what is far', () => {
  const g = new Gaze();
  g.step(1 / 30, { dx: 200, dy: 0 }, 1, 1);
  assert.ok(g.k < 0.1, 'it starts slowly');
  run(g, 1.5, { dx: 200, dy: 0 });
  assert.ok(g.k > 0.9 && g.x > 0.9);
  assert.equal(g.view(true).x, -g.x, 'mirrored drawings look the other way');
  run(g, 2, { dx: NEAR + 10, dy: 0 });
  assert.equal(g.view(false), undefined);
});

test('what is quick by nature is there first', () => {
  const [gus, bruno] = ['gus', 'bruno'].map(id => new Gaze(packs.find(p => p.id === id).gaze));
  for (const g of [gus, bruno]) run(g, 0.25, { dx: 200, dy: 0 });
  assert.ok(gus.k > bruno.k * 2);
  assert.ok(bruno.qk > bruno.k * 2, 'the bird sees it before Bruno does');
});

test('after a while it has seen enough, and later it looks again', () => {
  const g = new Gaze({ patience: 5 }),
    at = { dx: 100, dy: -50 };
  run(g, 4, at);
  assert.ok(g.k > 0.9);
  run(g, 4, at);
  assert.ok(g.k < 0.05);
  run(g, 25, at);
  assert.ok(g.k > 0.9);
});

test('it turns round to what stays behind it, unless it can look there as it is', () => {
  const at = { dx: -150, dy: 0 };
  assert.equal(run(new Gaze(), 0.3, at), 0);
  assert.equal(run(new Gaze(), 3, at), -1);
  assert.equal(run(new Gaze(), 3, { dx: 150, dy: 0 }, -1), 1);
  assert.equal(run(new Gaze({ turns: false }), 3, at), 0);
});

test('every mascot shows where it looks', () => {
  for (const p of packs) {
    const id = p.states.idle[0],
      draw = o => p.draw(id, 24, { cycles: 1e6, dir: -1, flip: false, lx: 0, ly: 0, ...o }).join(),
      still = draw({});
    for (const [x, y] of [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ])
      // prettier-ignore
      assert.notEqual(draw({ lx: x, ly: y, gaze: { k: 1, x, y, qk: 1, qx: x, qy: y } }), still, `${p.id} ${x} ${y}`);
  }
});

test('an own mascot leans over and moves its eyes without losing any of its outline', async () => {
  const { pack } = await starter(),
    dark = px => px.filter(c => c === pick).length,
    draw = o => pack.draw(pack.states.idle[0], 0, { cycles: 1e6, dir: 1, flip: false, ...o }),
    still = draw({}),
    pick = still.find(c => c);
  for (const [x, y] of [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [1, 1],
    [-1, -1],
  ]) {
    // prettier-ignore
    const px = draw({ gaze: { k: 1, x, y, qk: 1, qx: x, qy: y } });
    assert.notDeepEqual(px, still);
    assert.ok(Math.abs(dark(px) - dark(still)) <= 6, `${x} ${y}: ${dark(px)} and ${dark(still)}`);
  }
});
