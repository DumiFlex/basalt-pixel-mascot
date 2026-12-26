/* Looking at the pointer: who does it, for how long, and what a drawing does with it */
import test from 'node:test';
import assert from 'node:assert/strict';
import { Gaze, NEAR } from '../player/gaze.js';
import { Pet } from '../player/pet.js';
import { starter } from '../tools/starter.mjs';
import { eyeAt } from '../site/eyes.mjs';
import { packs } from '../dist/pixel-mascots.mjs';

const run = (g, seconds, at) => {
  for (let t = 0; t < seconds; t += 1 / 30) g.step(1 / 30, at, 1);
};

test('it looks at what is near, a moment later, and not at what is far', () => {
  const g = new Gaze();
  g.step(1 / 30, { dx: 200, dy: 0 }, 1);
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

test('its body keeps the direction it has, however long the pointer stays behind it', () => {
  for (const pack of packs) {
    const pet = Object.assign(Object.create(Pet.prototype, { cell: { value: 1 }, half: { value: 45 } }), {
      world: { still: false, calm: () => false, surface: () => ({ x0: 0, x1: 1000, y: 300 }) },
      pack,
      x: 500,
      y: 300,
      dir: 1,
      status: 'idle',
      player: { id: pack.states.idle[0] },
    });
    for (const at of [-150, 150, -20, 20, -300])
      for (let t = 0; t < 2; t += 1 / 30) {
        pet.watch(1 / 30, { x: 500 + at, y: 250 });
        assert.equal(pet.dir, 1, `${pack.id}, ${at}`);
      }
    assert.ok(pet.gaze.k > 0.8 && pet.gaze.x < -0.8, `${pack.id} looks behind it`);
  }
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

/* a face of 24 by 16: s skin, w white, d dark */
const face = (...dots) => {
  const px = Array.from({ length: 24 * 16 }, () => '#e0b080');
  for (const [x, y, w, h, c] of dots) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px[(y + j) * 24 + x + i] = c;
  return { w: 24, h: 16, px };
};
test('a click finds the place an eye can move in', async () => {
  const dot = face([6, 5, 2, 3, '#201820']);
  assert.deepEqual(eyeAt(dot, 6, 6), [5, 4, 4, 5], 'a rim round a dot');
  assert.deepEqual(eyeAt(dot, 9, 6), [5, 4, 4, 5], 'also from a little beside it');
  const white = face([10, 4, 5, 6, '#ffffff'], [12, 6, 2, 2, '#201820']);
  for (const at of [
    [12, 6],
    [10, 4],
  ])
    assert.deepEqual(eyeAt(white, ...at), [10, 4, 5, 6], 'the white of the eye');
  const glint = face([6, 5, 3, 4, '#201820'], [6, 5, 1, 1, '#ffffff']);
  assert.deepEqual(eyeAt(glint, 7, 7), [5, 4, 5, 6], 'a dot with a glint');
  assert.deepEqual(eyeAt(face(), 12, 8).slice(2), [3, 3], 'and a place to start with where nothing is');
  const [x, y, w, h] = eyeAt(face([0, 0, 2, 2, '#201820']), 0, 0);
  assert.ok(x >= 0 && y >= 0 && w <= 4 && h <= 4, 'inside the picture');
  /* the starter's own eyes, as its file has them */
  const { pack, mascot } = await starter();
  for (const [l, t, wide, high] of mascot.looks.eyes) assert.deepEqual(eyeAt(pack.standing, l + 1, t + 1), [l, t, wide, high]);
});
/* what it wears on its head goes along: it never slides over the beak or the eyes */
test('a hat stays where it belongs while its wearer looks round', () => {
  const by = id => packs.find(p => p.id === id),
    at = (p, wear, x, y) =>
      p.draw('idle', 10, {
        ...p.dress(wear, p.colours[0].id),
        dir: p.turn === 'dir' ? 1 : -1,
        steady: true,
        gaze: { k: 1, x, y, qk: 1, qx: x, qy: y },
      }),
    count = (px, colours) => px.filter(c => colours.includes(c)).length,
    [gus, cobble] = [by('gus'), by('cobble')],
    beak = ['#d2601f', '#f78f35', '#ffb766'],
    dots = [];
  for (const x of [-1, -0.6, 0.6, 1])
    for (const y of [-1, 0, 1]) {
      for (const hat of ['tophat', 'santa', 'crown', 'shell', 'cap']) {
        const bare = at(gus, 'plain', x, y);
        dots.push(count(bare, beak));
        assert.ok(count(at(gus, hat, x, y), beak) >= count(bare, beak), `Gus, ${hat}, ${x} ${y}`);
      }
      const eyes = px => px.filter((c, i) => c === '#ffffff' && i > 48 * cobble.W && i < 64 * cobble.W).length;
      if (y > 0) assert.ok(eyes(at(cobble, 'tophat', x, y)) >= eyes(at(cobble, 'none', x, y)), `Salty, ${x} ${y}`);
    }
  assert.ok(Math.min(...dots) > 5, 'his beak is there');
});
