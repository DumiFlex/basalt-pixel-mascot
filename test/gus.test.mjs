/* What Gus does with his beak and his feathers */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { packs } from '../dist/pixel-mascots.mjs';
import { Scene } from '../player/scene.js';

const { A, COLOURS } = createRequire(import.meta.url)('../mascots/gus/art.js'),
  gus = packs.find(p => p.id === 'gus'),
  open = (id, f) => (A[id].pose(f, {}).beak || 0) >= 0.6;

test('his beak is shut when he runs', () => {
  for (let f = 0; f < A.run.len; f++) assert.equal(open('run', f), false, `frame ${f}`);
  assert.ok(!Object.values(gus.sounds.cues.run).includes('honk'), 'nobody honks with his beak shut');
});

test('he opens it when you hear him, and only then', () => {
  for (const id of ['chase', 'flee', 'scared', 'drag', 'hungry', 'ruffle', 'tantrum', 'shaken', 'cheer', 'puddle']) {
    const heard = Object.entries(gus.sounds.cues[id] || {})
      .filter(([, s]) => /honk|yelp|cross|glad|mutter/.test(s))
      .map(([f]) => +f);
    for (let f = 1; f < (A[id].len || 48); f++)
      if (open(id, f) && !open(id, f - 1))
        assert.ok(
          heard.some(h => Math.abs(h - f) <= 4),
          `${id} opens his beak at ${f} and nothing is heard`,
        );
  }
});

test('the feathers he loses have the colour you see on him', () => {
  const near = (px, c) => px.filter(q => q?.toLowerCase() === c.toLowerCase()).length,
    lost = dress => {
      const all = gus.draw('feather', 0, dress).filter(Boolean),
        most = [...new Set(all)].sort((a, b) => near(all, b) - near(all, a));
      return most.filter(c => !/^#(1|2)[0-9a-f]1/.test(c)).slice(0, 2);
    };
  const dresses = [
    ...Object.keys(COLOURS).map(colour => ({ colour, outfit: 'plain' })),
    ...['peacock', 'hen', 'flamingo', 'penguin', 'fox', 'daisy', 'berry', 'tree', 'ghost'].map(outfit => ({
      colour: 'white',
      outfit,
    })),
  ];
  for (const dress of dresses) {
    const him = gus.draw('idle', 0, { ...dress, shadow: false });
    for (const c of lost(dress)) assert.ok(near(him, c) > 0, `${dress.colour} ${dress.outfit}: ${c} is nowhere on him`);
  }
});

test('what falls stays on the edge it falls on', () => {
  const floors = [
      { key: 'left', x0: 0, x1: 800, y: 1400 },
      { key: 'window', x0: 900, x1: 1200, y: 500 },
      { key: 'main', x0: 800, x1: 2700, y: 1040 },
    ],
    world = { standing: () => floors, view: () => ({ y1: 1500 }) },
    floor = (x, y) => Scene.prototype.floor.call({ world, pet: {} }, x, y);
  assert.equal(floor(1000, 100), 500);
  assert.equal(floor(1000, 600), 1040, 'from below the top of a window it goes on, down to the taskbar');
  assert.equal(floor(400, 100), 1400, 'the other screen has a floor of its own');
  assert.equal(floor(1500, 1041), 1040);
});
