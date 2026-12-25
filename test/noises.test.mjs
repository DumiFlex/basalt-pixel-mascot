/* The sounds of a mascot somebody made. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { INSTRUMENTS, partOf } from '../player/band.js';
import { castCarol } from '../player/carol.js';
import { NOISES, TUNES, check } from '../player/format.js';
import { auto, speech, voiceFor } from '../player/noises.js';
import { edit, open } from '../player/open.js';
import { PLAYED } from '../player/pictures.js';
import { KIT, SHARED, cuesIn, recipe } from '../player/sound.js';
import { VOICES, WORDS } from '../player/voices.js';
import { decode, starter } from '../tools/starter.mjs';

const at = name => new URL(`../starter/${name}`, import.meta.url),
  text = readFileSync(at('mascot.json'), 'utf8');
const change = async fn => {
  const m = JSON.parse(text);
  fn(m);
  return open(
    [
      { name: 'mascot.json', bytes: new TextEncoder().encode(JSON.stringify(m)) },
      ...['morel.png', 'bee.png', 'bits.png'].map(name => ({ name, bytes: new Uint8Array(readFileSync(at(name))) })),
    ],
    { decode },
  );
};

test('every sound the format offers can be made', () => {
  const pack = { id: 'x', sounds: speech('x') };
  for (const n of [...WORDS, ...Object.keys(NOISES), ...TUNES]) assert.equal(typeof recipe(pack, n), 'function', n);
  for (const n of Object.keys(SHARED).filter(n => n.startsWith('enter-'))) assert.ok(!TUNES.includes(n));
});
test('a voice can be higher and faster', () => {
  const low = recipe({ id: 'a', sounds: speech('a', { voice: 'robot' }) }, 'hello')(KIT),
    quick = recipe({ id: 'b', sounds: speech('b', { voice: 'robot', pitch: 12, speed: 1.5 }) }, 'hello')(KIT),
    turns = x => x.reduce((n, v, i) => n + (i > 0 && v > 0 !== x[i - 1] > 0), 0) / x.length;
  assert.ok(Math.abs(quick.length / low.length - 1 / 1.5) < 0.05);
  assert.ok(turns(quick) > turns(low) * 1.5);
  assert.notEqual(
    speech('a', { voice: 'robot' }).key,
    speech('a', { voice: 'robot', pitch: 1 }).key,
    'or you would hear the old one',
  );
});
test('without a word about it a mascot still has a voice, always the same', async () => {
  const { pack } = await change(m => delete m.sound);
  assert.equal(pack.sounds.voice, voiceFor('morel'));
  assert.ok(voiceFor('') in VOICES);
  const mute = (await change(m => (m.sound = { voice: 'none' }))).pack;
  assert.equal(mute.sounds.cues.wave, undefined, 'it says nothing');
  assert.deepEqual(mute.sounds.cues.run || {}, {}, 'and nobody hears its feet');
});
test('sounds find their picture by themselves', () => {
  const shot = (top, bottom = 20, mouth = 'aaaaaaaaa') => ({ top, bottom, mouth: [...mouth] });
  const walk = [shot(5), shot(4), shot(5), shot(5), shot(4), shot(5)];
  for (const name of ['walk', 'run', 'carry']) assert.deepEqual(auto(walk, { name, floor: 20 }), {}, 'no footsteps all day');
  assert.deepEqual(auto(walk, { name: 'sneak', floor: 20 }), { 2: 'step', 5: 'step' });
  const hop = [shot(5), shot(1, 15), shot(0, 14, 'abbbbaaaa'), shot(5)];
  assert.deepEqual(auto(hop, { name: 'happy', floor: 20 }), { 1: 'hop', 2: 'happy', 3: 'step' });
  assert.equal(auto(hop, { name: 'happy', floor: 20, heavy: true })[3], 'thump');
  assert.deepEqual(auto([shot(5), shot(5)], { name: 'idle', floor: 20 }), {});
  assert.deepEqual(auto([shot(5)], { name: 'polish', also: ['done'], floor: 20 }), { 0: 'happy' });
});
test('every drawing and stand-in of the starter that moves is heard, and only there', async () => {
  const { pack } = await starter(),
    { cues, soft, ends } = pack.sounds;
  for (const id of Object.keys(pack.anims)) {
    const l = { ...cues[id], ...soft[id] };
    for (const [f, n] of Object.entries(l)) {
      assert.ok(+f < pack.total(id) - pack.intro(id) - pack.outro(id), `${id} is over before ${f}`);
      assert.ok(recipe(pack, n), `${id} ${n}`);
    }
    if (pack.anims[id].group === 'Drawn' && !['idle', 'walk', 'run', 'carry'].includes(id))
      assert.ok(Object.keys(l).length || ends[id], `${id} is silent`);
  }
});
test('sounds that somebody put there stay there, also while it takes something out', async () => {
  const { pack, problems } = await change(m => {
    m.animations.work.sounds = { 0: 'pop', 3: 'key', 7: 'clink' };
    m.animations.wave.sounds = false;
  });
  assert.deepEqual(problems, []);
  const all = pack.total('work'),
    heard = [];
  for (let f = 0; f < all; f++) for (const n of cuesIn(pack, 'work', f, f, all)) heard.push([f, n]);
  assert.deepEqual(heard, [[0, 'pop'], [3, 'key'], [7, 'clink']]); // prettier-ignore
  assert.equal(pack.sounds.cues.wave, undefined);
});
test('says what is wrong with a sound', () => {
  const m = JSON.parse(text);
  m.sound = { voice: 'froog', plays: 'violin', pitch: 40 };
  m.animations.walk.sounds = { one: 'step', 2: 'stepp' };
  m.nature.starts.soak = 2;
  const l = check(m).problems,
    said = at => l.find(p => p.at === at)?.text;
  assert.match(said('sound.voice'), /Did you mean "frog"/);
  assert.match(said('sound.plays'), /guitar/);
  assert.match(said('sound.pitch'), /-12 to 12/);
  assert.match(said('animations.walk.sounds.one'), /number of a picture/);
  assert.match(said('animations.walk.sounds.2'), /Did you mean "step"/);
  assert.match(said('nature.starts.soak'), /needs an animation "pour"/);
});
test('every instrument can be seen and heard', async () => {
  for (const plays of INSTRUMENTS) {
    assert.ok(PLAYED[plays], plays);
    assert.ok(partOf(KIT, plays, false, VOICES.robot.sing).length, plays);
    const { pack } = await change(m => (m.sound = { plays }));
    for (const s of ['ready', 'music'])
      assert.notDeepEqual(pack.draw(pack.states[s][0], 0), pack.draw('idle', 0), `${plays} isn't there while it is ${s}`);
    assert.ok(pack.draw(pack.states.music[0], 0).length === pack.W * pack.H);
  }
});
test('a deep voice sings low in the carol, a high one high', () => {
  const ours = ['gus', 'brick', 'nimbo', 'cobble'],
    part = tone => castCarol([...ours, 'morel'], { morel: tone }).get('morel').part;
  assert.equal(castCarol(['gus', 'brick', 'morel', 'x'], { morel: 80, x: 40 }).get('x').part, 'bass');
  assert.ok(part(80) && part(40));
});
test('it can carry what belongs to somebody else', async () => {
  const { pack } = await starter(),
    { hands } = pack,
    red = '#ff0000';
  hands.items.stick = (d, x, y) => hands.rect(d, x - 1, y - 6, 2, 12, red);
  const px = pack.draw('carry', 0, { item: 'stick' });
  assert.equal(px.filter(c => c === red).length, 24);
});

test('its file can be changed and stays the same otherwise', async () => {
  const bytes = new Uint8Array(readFileSync(new URL('../site/morel.mascot', import.meta.url))),
    load = b => open([{ name: 'morel.mascot', bytes: b }], { decode }),
    before = await load(bytes),
    after = await load(await edit(bytes, raw => (raw.sound = { voice: 'frog', plays: 'tuba' })));
  assert.equal(after.pack.sounds.voice, 'frog');
  assert.equal(after.pack.sounds.plays, 'tuba');
  assert.deepEqual({ ...after.mascot, sound: 0 }, { ...before.mascot, sound: 0 });
});
