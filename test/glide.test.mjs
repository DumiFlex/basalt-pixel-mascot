/* Walking and running, a mascot is seen on an even way, although it only moves on with every new drawing. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { Pet } from '../player/pet.js';
import { World } from '../player/world.js';

const FPS = 16,
  STEP = 5.6, // px, how far a goose gets with one drawing when it runs
  MS = 1000 / FPS;
const pet = (o = {}) =>
  Object.assign(Object.create(Pet.prototype), {
    world: { glides: true, still: false, unit: 2 },
    pack: { fps: () => FPS },
    player: { id: 'run', rate: 1 },
    size: 1,
    trail: null,
    ...o,
  });

/* where it is seen in every picture of a screen with 180 of them a second */
function run(p) {
  const seen = [];
  let x = 0,
    f = 0;
  for (let i = 0; i < 180; i++) {
    const t = (i * 1000) / 180,
      from = x + p.behind(t);
    if (Math.floor(t / MS) > f) {
      f++;
      x += STEP;
      p.trail = p.follow(t, from - x);
    }
    seen.push(x + p.behind(t));
  }
  return seen.slice(24);
}
const furthest = l => Math.max(...l.slice(1).map((x, i) => x - l[i]));

test('it glides from one place to the next', () => {
  const seen = run(pet());
  assert.ok(furthest(seen) < 0.7, `${furthest(seen)} px in one go`);
  assert.ok(
    seen.every((x, i) => !i || x >= seen[i - 1] - 1e-9),
    'and never back',
  );
});
test('a host that fills in the way by itself gets the places as they are', () => {
  assert.equal(Math.round(furthest(run(pet({ world: { glides: false, still: false, unit: 2 } }))) * 10) / 10, STEP);
});
test('whoever is put somewhere else is there at once', () => {
  assert.equal(pet().follow(0, 300), null);
  const p = pet({ held: true });
  p.trail = { off: 5, since: 0, ms: MS };
  assert.equal(p.behind(10), 0, 'and in your hand it goes where you go');
});
test('only whoever hurries or is in the air makes the app draw more often', () => {
  const pace = (id, pace, air = false) => {
    const w = Object.create(World.prototype);
    return Object.assign(w, {
      pets: [{ pace, air, player: { id }, pack: { moves: { walk: { id: 'walk' } } } }],
      parting: new Set(),
    }).pace;
  };
  assert.equal(pace('walk', 84), 0);
  assert.equal(pace('run', 90), 90);
  assert.equal(pace('walk', 300, true), 300);
});
