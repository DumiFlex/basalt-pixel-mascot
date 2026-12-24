/* Sounds: every one can be made, every cue is a frame there is, and the rules about when they are silent. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs, cleanSettings } from '../dist/pixel-mascots.mjs';
import { KIT, SHARED, Sounds, cuesIn, gainOf, recipe } from '../player/sound.js';

/* silent on purpose: standing still for quiet mode, hiding, and frozen stiff */
const QUIET = ['quiet', 'egg-freeze', 'sing'];

const gus = packs.find(p => p.id === 'gus');
const sane = (name, x) => {
  const most = name === 'dancepop' ? 6 : 3; // seconds
  const top = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  assert.ok(x.every(Number.isFinite), `${name} is broken`);
  assert.ok(top > 0.05 && top <= 0.85, `${name} peaks at ${top}`);
  assert.ok(x.length < most * 44100, `${name} goes on for too long`);
  assert.ok(Math.abs(x[0]) < 0.1 && Math.abs(x.at(-1)) < 0.01, `${name} clicks`);
};

test('what everybody shares can be made', () => {
  for (const [name, make] of Object.entries(SHARED)) sane(name, make(KIT));
});
for (const p of packs)
  test(`${p.id} sounds right`, () => {
    const { hello, little, cues, soft, make } = p.sounds,
      used = new Set([hello, little]);
    assert.ok(recipe(p, little), 'the little ones have no voice');
    for (const [name, fn] of Object.entries(make)) sane(name, fn(KIT));
    for (const [id, at] of [...Object.entries(cues), ...Object.entries(soft)]) {
      assert.ok(p.anims[id], `no animation called ${id}`);
      const long = p.total(id) - p.intro(id) - p.outro(id);
      for (const [f, name] of Object.entries(at)) {
        assert.ok(+f < long, `${id} has no frame ${f}`);
        assert.ok(recipe(p, name), `no sound called ${name}`);
        used.add(name);
      }
    }
    for (const name of Object.keys(make)) assert.ok(used.has(name), `nothing plays ${name}`);
    const all = Object.keys(p.anims),
      both = all.filter(id => cues[id] && soft[id]),
      none = all.filter(id => !cues[id] && !soft[id] && !QUIET.includes(id));
    assert.deepEqual(both, [], 'in cues and in soft');
    assert.deepEqual(none, [], 'these animations have no sound (or belong in QUIET)');
  });

test('a cue is heard when its frame goes by, and once however often it goes round', () => {
  assert.deepEqual(cuesIn(gus, 'honk', 0, 7), []);
  assert.deepEqual(cuesIn(gus, 'honk', 8, 8), ['honk']);
  assert.deepEqual(cuesIn(gus, 'honk', 5, 30), ['honk', 'honk']);
  assert.deepEqual(cuesIn(gus, 'honk', 56, 100), []);
  assert.deepEqual(cuesIn(gus, 'eat', 0, gus.intro('eat') + 8), ['munch'], 'taking it out first counts for nothing');
  assert.deepEqual(cuesIn(gus, 'think', 0, 30), [], 'what he does all day is silent');
  assert.deepEqual(cuesIn(gus, 'think', 0, 30, { rounds: 1, asked: true }), ['mutter'], 'unless you asked');
  assert.deepEqual(cuesIn({ ...gus, sounds: undefined }, 'honk', 0, 60), []);
});

test('sounds are off until somebody wants them, and odd volumes are put right', () => {
  const here = { ids: ['gus'], places: ['box'] };
  assert.equal(cleanSettings(null, here).sound, false);
  assert.equal(cleanSettings({ sound: 'yes', volume: 'loud' }, here).sound, false);
  assert.equal(cleanSettings({ volume: 99 }, here).volume, 10);
  assert.equal(cleanSettings({ sound: true, volume: -3 }, here).volume, 0);
  assert.equal(gainOf(0), 0);
  assert.ok(gainOf(3) < gainOf(7) && gainOf(10) <= 1);
});

/* a page with speakers that only write down what they are asked for */
function stage(settings = {}, slow = false) {
  let t = 0;
  const heard = [],
    made = [],
    node = () => ({ connect: () => node(), gain: { value: 0, setTargetAtTime() {} }, pan: {}, playbackRate: {} });
  class Context {
    constructor() {
      made.push(this);
    }
    state = slow ? 'suspended' : 'running';
    get currentTime() {
      return this.stopped ?? t / 1000;
    }
    destination = {};
    createGain = node;
    createBuffer = (_, n, rate) => ({ duration: n / rate, copyToChannel() {} });
    createBufferSource = () => ({ ...node(), start: () => heard.push(t), stop() {} });
    resume = async () => {
      if (slow) await new Promise(() => {});
    };
    suspend = async () => {};
    close = async () => {};
  }
  const world = {
      settings: { sound: true, volume: 5, ...settings },
      calm: () => world.quiet,
      quiet: false,
      pets: [],
      packs,
      layer: { clientWidth: 800 },
    },
    s = new Sounds(world, { Context, time: () => t });
  globalThis.document = { hidden: false, hasFocus: () => true };
  const pet = (id, x = {}) => ({ id, pack: packs.find(p => p.id === id), x: 100, player: { id: 'honk', t0: t }, ...x });
  return { s, world, heard, made, pet, wait: ms => (t += ms), end: () => s.close() };
}
test('nothing is heard before you touched the page, while it is quiet, or in another window', () => {
  const { s, world, heard, pet, end } = stage(),
    gus = pet('gus');
  s.frames(gus, 8, 8);
  assert.equal(heard.length, 0, 'nobody touched the page yet');
  s.touch({ isTrusted: false });
  s.frames(gus, 8, 8);
  assert.equal(heard.length, 0, 'a script is not a touch');
  s.touch({ isTrusted: true });
  world.quiet = true;
  s.frames(gus, 8, 8);
  world.quiet = false;
  document.hasFocus = () => false;
  s.frames(gus, 8, 8);
  document.hasFocus = () => true;
  world.settings.sound = false;
  s.frames(gus, 8, 8);
  assert.equal(heard.length, 0);
  world.settings.sound = true;
  s.frames(gus, 8, 8);
  assert.equal(heard.length, 1);
  end();
});
test('they take turns, but what you do is answered at once', () => {
  const { s, heard, pet, wait, end } = stage(),
    gus = pet('gus');
  s.touch();
  s.frames(gus, 8, 8);
  s.frames(gus, 26, 26);
  assert.equal(heard.length, 2, 'it finishes what it began');
  s.frames(pet('moby', { player: { id: 'horn', t0: 0 } }), 9, 9);
  assert.equal(heard.length, 2, 'the others wait');
  s.frames(pet('rollo', { player: { id: 'tap-blep', t0: 0 }, answers: true }), 0, 0);
  assert.equal(heard.length, 3, 'you tapped it');
  wait(8000);
  s.frames(pet('gus', { player: { id: 'honk', t0: 8000 } }), 8, 8);
  assert.equal(heard.length, 3, 'the same again so soon is too much');
  s.frames(pet('moby', { player: { id: 'horn', t0: 8000 } }), 9, 9);
  assert.equal(heard.length, 4);
  wait(40000);
  s.frames(pet('gus', { player: { id: 'honk', t0: 48000 } }), 8, 8);
  assert.equal(heard.length, 5);
  end();
});
test('speakers that take long to wake, or have died, lose no sound', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const slow = stage({}, true),
    gus = slow.pet('gus', { wanted: true, answers: true });
  slow.s.touch();
  slow.s.frames(gus, 8, 8);
  assert.equal(slow.heard.length, 1, 'begun while they still wake, so it is heard as soon as they are there');
  t.mock.timers.tick(2000);
  slow.s.frames(gus, 26, 26);
  assert.equal(slow.made.length, 2, 'these never woke, so there are new ones');
  slow.end();

  const { s, made, heard, pet, wait, end } = stage(),
    moby = pet('moby', { player: { id: 'horn', t0: 0 }, wanted: true, answers: true });
  s.touch();
  s.frames(moby, 9, 9);
  await Promise.resolve();
  await Promise.resolve();
  made[0].stopped = 0; // the computer was asleep: it says it is running, but its clock stands still
  wait(20000);
  s.frames(moby, 9, 9);
  assert.equal(made.length, 2);
  assert.equal(heard.length, 2);
  end();
});
test('typing makes them quiet, but not for what you click right after it', () => {
  const { s, world, heard, pet, end } = stage();
  world.calm = asked => !asked;
  s.touch();
  s.frames(pet('gus'), 8, 8);
  assert.equal(heard.length, 0);
  s.frames(pet('gus', { wanted: true, answers: true }), 8, 8);
  assert.equal(heard.length, 1);
  end();
});
test('what you ask to see is heard every time, also when you look at another window', () => {
  const { s, heard, pet, wait, end } = stage(),
    at = 50 + gus.intro('selfie');
  s.touch();
  for (let i = 1; i <= 5; i++) {
    s.frames(pet('gus', { player: { id: 'selfie', t0: i }, wanted: true, answers: true }), at, at);
    assert.equal(heard.length, i);
    wait(500);
  }
  document.hasFocus = () => false;
  s.frames(pet('gus', { player: { id: 'selfie', t0: 9 }, wanted: true, answers: true }), at, at);
  assert.equal(heard.length, 6);
  end();
});
test('the little ones have a voice, and answer one after another', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { s, world, heard, pet, wait, end } = stage(),
    kid = look => ({ look, x: 200, pet: pet('gus') }),
    pass = ms => (wait(ms), t.mock.timers.tick(ms));
  s.touch();
  for (let i = 0; i < 12; i++) s.small(kid(i));
  assert.equal(heard.length, 1, 'not all in the same moment');
  pass(160);
  assert.equal(heard.length, 2);
  pass(2000);
  assert.equal(heard.length, 5, 'a dozen of them is no choir');
  world.quiet = true;
  s.small(kid(2));
  assert.equal(heard.length, 5);
  end();
});
