import test from 'node:test';
import assert from 'node:assert/strict';
import { packs, cleanSave, cleanSettings, mergeSaves, levelOf, achievementsOf } from '../dist/pixel-mascots.mjs';
import { HUNGRY, coloured, greet, hungry, inQuietHours, levelXp, putOn, wearing } from '../player/rules.js';
import { collect } from '../player/book.js';
import { unitOf } from '../player/util.js';

const here = { ids: ['cobble', 'rollo'], places: ['box', 'floor'] };
const fresh = () => cleanSave(null, packs);
const cobble = packs.find(p => p.id === 'cobble');

test('odd settings fall back to their defaults', () => {
  const s = cleanSettings(
    { size: 'gigantic', things: 999, helpers: -4, pets: ['nobody', 'rollo'], places: ['moon'], quietFrom: '25:00' },
    here,
  );
  assert.equal(s.size, 'medium');
  assert.equal(s.things, 8);
  assert.equal(s.helpers, 0);
  assert.deepEqual(s.pets, ['rollo']);
  assert.deepEqual(s.places, ['box']);
  assert.equal(s.quietFrom, '');
  for (const odd of [null, 7, 'x', []]) assert.equal(cleanSettings(odd, here).pets[0], 'cobble');
});
test('a place that came later starts as the host has it, one switched off stays off', () => {
  const at = { ids: ['cobble'], places: ['box', 'sidebar', 'chat'], defaults: { places: ['box', 'sidebar', 'chat'] } },
    places = (raw, o) => cleanSettings(raw, { ...at, ...o }).places;
  assert.deepEqual(places({ places: ['box'], knows: ['box', 'sidebar'] }), ['box', 'chat']);
  assert.deepEqual(places({ places: ['box'] }, { fresh: ['chat'] }), ['box', 'chat']);
  assert.deepEqual(places({ places: ['box'], knows: ['box', 'sidebar', 'chat'] }), ['box']);
  assert.deepEqual(places({ places: ['box'], knows: ['box'] }, { defaults: { places: ['box'] } }), ['box']);
});
test('no mascot at all is a valid choice', () => assert.deepEqual(cleanSettings({ pets: [] }, here).pets, []));
test('quiet hours can run past midnight', () => {
  const at = h => new Date(2026, 0, 5, h),
    s = { quietFrom: '22:00', quietTo: '07:00' };
  assert.equal(inQuietHours(s, at(23)), true);
  assert.equal(inQuietHours(s, at(6)), true);
  assert.equal(inQuietHours(s, at(7)), false);
  assert.equal(inQuietHours({ quietFrom: '', quietTo: '07:00' }, at(6)), false);
});
test('a level starts exactly at its number', () => {
  for (let l = 1; l <= 20; l++) assert.equal(levelOf(levelXp(l)), l);
  assert.equal(levelOf(levelXp(3) - 1), 2);
  assert.equal(levelOf(1e7), 20);
});
test('days in a row', () => {
  const own = fresh().pets.cobble;
  assert.equal(greet(own, new Date(2026, 1, 28)), true);
  assert.equal(greet(own, new Date(2026, 1, 28)), false);
  greet(own, new Date(2026, 2, 1));
  assert.equal(own.days, 2);
  greet(own, new Date(2026, 2, 3));
  assert.equal(own.days, 1);
});
test('peckish after a while, never when switched off', () => {
  assert.equal(hungry({ empty: HUNGRY }, { hunger: true }), true);
  assert.equal(hungry({ empty: HUNGRY - 1 }, { hunger: true }), false);
  assert.equal(hungry({ empty: HUNGRY }, { hunger: false }), false);
});
test('the winter outfit is only for the season, and your own pick wins', () => {
  const own = fresh().pets.cobble,
    on = { season: true },
    xmas = new Date(2026, 11, 24),
    may = new Date(2026, 4, 1);
  assert.equal(wearing(cobble, own, on, xmas), 'santa');
  assert.equal(wearing(cobble, own, on, may), 'plain');
  assert.equal(wearing(cobble, own, { season: false }, xmas), 'plain');
  own.wear = 'plain';
  assert.equal(wearing(cobble, own, on, xmas), 'plain');
});
test('everything can be opened at once', () => {
  const own = fresh().pets.cobble;
  own.colour = 'violet';
  assert.equal(coloured(cobble, own, { unlocked: false }), 'lava');
  assert.equal(coloured(cobble, own, { unlocked: true }), 'violet');
});
test('a broken save is still usable', () => {
  const s = cleanSave(
    {
      pets: {
        cobble: {
          xp: -5,
          name: '\u0007 Rocky  ',
          snacks: { ember: 1e9 },
          secrets: ['nope', 'pass'],
          n: { 'bad key!': 3, tap: 2 },
          at: 7,
        },
      },
    },
    packs,
  ).pets.cobble;
  assert.deepEqual([s.xp, s.name, s.snacks.ember, s.at], [0, 'Rocky', 99, 1]);
  assert.deepEqual(s.secrets, ['pass']);
  assert.deepEqual(s.n, { tap: 2 });
});
test('merging two windows loses nothing', () => {
  const a = fresh(),
    b = fresh();
  Object.assign(a.pets.cobble, { xp: 50, secrets: ['pass'], n: { tap: 9 } });
  Object.assign(b.pets.cobble, { xp: 80, secrets: ['moai'], n: { tap: 4, feed: 2 } });
  const m = mergeSaves(a, b, packs).pets.cobble;
  assert.equal(m.xp, 80);
  assert.deepEqual([...m.secrets].sort(), ['moai', 'pass']);
  assert.deepEqual(m.n, { tap: 9, feed: 2 });
});
test('an achievement is given once', () => {
  const own = fresh().pets.cobble;
  own.n.feed = 1;
  assert.ok(collect(cobble, own).some(a => a.id === 'fed-1'));
  assert.deepEqual(collect(cobble, own), []);
  assert.equal(achievementsOf(cobble, own).find(a => a.id === 'fed-1').got, true);
});
test('starting over survives a copy from before it, on either side', () => {
  const old = fresh(),
    again = fresh();
  old.pets.cobble.xp = 900;
  old.pets.cobble.secrets = ['moai'];
  again.pets.cobble.again = 1;
  for (const m of [mergeSaves(old, again, packs), mergeSaves(again, old, packs)]) {
    assert.equal(m.pets.cobble.xp, 0);
    assert.deepEqual(m.pets.cobble.secrets, []);
    assert.equal(m.pets.cobble.again, 1);
  }
});
test('all four sizes differ, also on a screen with scaling', () => {
  for (const ratio of [1, 1.25, 1.5, 2, 3]) {
    globalThis.devicePixelRatio = ratio;
    const l = ['small', 'medium', 'large', 'huge'].map(unitOf);
    for (let i = 1; i < 4; i++) assert.ok((l[i] - l[i - 1]) * ratio > 0.99, `${ratio}: ${l}`);
  }
  delete globalThis.devicePixelRatio;
});
test('every special move has a name and something that exists to play', () => {
  for (const p of packs)
    for (const a of p.acts || [])
      assert.ok(a.id && a.name && (typeof a.play === 'function' || p.anims[a.play]), `${p.id} ${a.id}`);
});
test('a hat and a scarf go together, a costume goes alone', () => {
  const gus = packs.find(p => p.id === 'gus');
  assert.equal(putOn(gus, 'plain', 'tophat'), 'tophat');
  assert.equal(putOn(gus, 'tophat', 'bow'), 'bow+tophat');
  assert.equal(putOn(gus, 'bow+tophat', 'winter'), 'winter+tophat');
  assert.equal(putOn(gus, 'bow+tophat', 'bow'), 'tophat');
  assert.equal(putOn(gus, 'tophat', 'tophat'), 'plain');
  assert.equal(putOn(gus, 'bow+tophat', gus.slots.full[0]), gus.slots.full[0]);
  const keep = wear => cleanSave({ pets: { gus: { wear } } }, packs).pets.gus.wear;
  assert.equal(keep('bow+tophat'), 'bow+tophat');
  assert.equal(keep('tophat+bow'), '');
  assert.equal(keep('bow+nonsense'), '');
});
