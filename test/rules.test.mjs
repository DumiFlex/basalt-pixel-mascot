import test from 'node:test';
import assert from 'node:assert/strict';
import { packs, cleanSave, cleanSettings, mergeSaves, levelOf, achievementsOf, createMascots } from '../dist/pixel-mascots.mjs';
import {
  HUNGRY,
  KINDS,
  SEASONS,
  along,
  carriedAlong,
  called,
  coinsOf,
  coloured,
  easter,
  festive,
  gifts,
  greet,
  hungry,
  inQuietHours,
  isOn,
  levelCoins,
  levelXp,
  priceOf,
  RARITY,
  putOn,
  roomAt,
  roomFor,
  dayOf,
  wearing,
  RIVALS,
  bondOf,
} from '../player/rules.js';
import { achievementsFor, collect } from '../player/book.js';
import { cellOf, crisp, density, unitOf } from '../player/util.js';
import { World } from '../player/world.js';

const here = { ids: ['cobble', 'rollo'], places: ['box', 'floor'] };
const fresh = () => cleanSave(null, packs);
const cobble = packs.find(p => p.id === 'cobble');

test('odd settings fall back to their defaults', () => {
  const s = cleanSettings(
    { size: 'gigantic', things: 999, helpers: -4, pets: ['no body', 7, 'rollo'], places: ['moon'], quietFrom: '25:00' },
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
    xmas = new Date(2026, 11, 12),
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
test('all sizes differ, also on a screen with scaling', () => {
  for (const ratio of [1, 1.25, 1.5, 2, 3]) {
    globalThis.devicePixelRatio = ratio;
    const l = ['small', 'medium', 'large', 'huge'].map(unitOf);
    for (let i = 1; i < 4; i++) assert.ok((l[i] - l[i - 1]) * ratio > 0.99, `${ratio}: ${l}`);
    const half = unitOf('compact');
    assert.ok(Math.abs(half - l[0] - (l[1] - half)) < 1e-9 && half > l[0], 'half way between the two smallest');
    assert.equal(cellOf(half), half);
    assert.ok(Math.abs((cellOf(half, 0.5) * ratio) % 1) < 1e-9);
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

test('the boulder is called Salty, and saves still know him as cobble', () => {
  assert.equal(packs.find(p => p.id === 'cobble').name, 'Salty');
  const { cobble } = cleanSave({ pets: { cobble: { xp: 900, name: 'Pebbles' } } }, packs).pets;
  assert.deepEqual([cobble.xp, cobble.name], [900, 'Pebbles']);
});

test('Salty wears one of each: a hat, something round the neck and a staff', () => {
  const cobble = packs.find(p => p.id === 'cobble'),
    all = ['tophat', 'scarf', 'moon'].reduce((now, id) => putOn(cobble, now, id), 'plain');
  assert.equal(all, 'scarf+tophat+moon');
  assert.equal(putOn(cobble, all, 'cane'), 'scarf+tophat+cane');
  assert.equal(putOn(cobble, all, 'plain'), 'scarf+moon', 'his own hat again, the rest stays');
  assert.ok(isOn(cobble, 'scarf+moon', 'plain'));
  assert.ok(!isOn(cobble, all, 'plain'));
  assert.equal(putOn(cobble, putOn(cobble, 'scarf+moon', 'scarf'), 'moon'), 'plain');
  assert.equal(cleanSave({ pets: { cobble: { wear: all } } }, packs).pets.cobble.wear, all);
});

test('each season has its days, and Easter is on the right Sunday', () => {
  for (const [y, m, d] of [
    [2024, 3, 31],
    [2025, 4, 20],
    [2026, 4, 5],
    [2027, 3, 28],
    [2038, 4, 25],
  ])
    assert.equal(+easter(y), +new Date(y, m - 1, d));
  const on = (m, d) => Object.keys(SEASONS).filter(k => SEASONS[k].is(new Date(2026, m - 1, d, 12)));
  assert.deepEqual(on(12, 31), ['newyear', 'christmas', 'winter']);
  assert.deepEqual(on(2, 14), ['valentine', 'winter']);
  assert.deepEqual(on(3, 21), ['spring']);
  assert.deepEqual(on(3, 22), ['easter', 'spring']);
  assert.deepEqual(on(4, 7), ['spring']);
  assert.deepEqual(on(10, 31), ['halloween', 'autumn']);
  for (let i = 0; i < 366; i++) assert.ok(on(1, 1 + i).length, `day ${i} has no season`);
});
test('every mascot has something for every season, at a fair price', () => {
  for (const p of packs) {
    for (const k in SEASONS) assert.ok(k === 'winter' || p.wear.some(w => w.season === k), `${p.id} ${k}`);
    assert.equal(priceOf(p.wear[0]), 0);
    assert.ok(!p.achievements.some(a => a.when.each?.some(k => p.wear.some(w => w.season && k === 'wear:' + w.id))));
  }
});
test('everything is as rare as what it is allows, and costs what that costs', () => {
  const tiers = Object.keys(RARITY);
  assert.deepEqual(
    tiers.map(k => priceOf({ rarity: k })),
    [1, 2, 3, 5, 8],
  );
  for (const p of packs) {
    const whole = p.slots?.full || [];
    assert.ok(whole.length > 1, `${p.id} has no costumes`);
    assert.ok(whole.includes(p.costume) && whole.every(id => p.wear.some(w => w.id === id)), p.id);
    for (const k of KINDS)
      for (const x of p[k]) {
        if (!x.rarity) continue;
        const n = tiers.indexOf(x.rarity),
          [low, high] = k !== 'wear' ? [0, 3] : whole.includes(x.id) ? [3, 4] : [0, 2];
        assert.ok(n >= low && n <= high, `${p.id} ${k} ${x.id} ${x.rarity}`);
        assert.ok(!('price' in x), x.id);
      }
  }
});
test('a season gives its clothes once, for good, and festivals are worn by themselves', () => {
  const own = fresh().pets.cobble,
    pumpkin = new Date(2026, 9, 20),
    later = new Date(2026, 10, 20);
  assert.equal(wearing(cobble, own, { season: true }, pumpkin), 'pumpkin');
  assert.deepEqual(
    gifts(cobble, own, pumpkin).map(x => x.id),
    ['maple', 'pumpkin', 'acorn', 'cauldron'].sort(
      (a, b) => cobble.wear.findIndex(w => w.id === a) - cobble.wear.findIndex(w => w.id === b),
    ),
  );
  assert.deepEqual(gifts(cobble, own, pumpkin), []);
  assert.equal(wearing(cobble, own, { season: true }, later), 'plain');
  own.wear = 'pumpkin';
  assert.equal(wearing(cobble, own, {}, later), 'pumpkin');
});
test('small things through the season, the whole costume on the day itself', () => {
  const pack = {
      wear: [
        { id: 'plain' },
        { id: 'bat', season: 'halloween', rarity: 'common' },
        { id: 'web', season: 'halloween', rarity: 'common' },
        { id: 'ghost', season: 'halloween', rarity: 'epic' },
        { id: 'hearts', season: 'valentine', rarity: 'epic' },
      ],
      slots: { full: ['ghost', 'hearts'] },
    },
    on = (m, d) => festive(pack, { season: true }, new Date(2027, m - 1, d))?.id;
  assert.deepEqual([on(10, 20), on(10, 21)].sort(), ['bat', 'web']);
  assert.equal(on(10, 31), 'ghost');
  assert.equal(on(2, 8), 'hearts');
  assert.equal(on(11, 5), undefined);
  const moby = packs.find(p => p.id === 'moby'),
    his = d => festive(moby, { season: true }, new Date(2027, 11, d))?.id;
  assert.deepEqual([his(12), his(24)], ['winter', 'ginger']);
  assert.equal(
    festive(
      packs.find(p => p.id === 'bruno'),
      { season: true },
      new Date(2027, 0, 20),
    ),
    undefined,
  );
  assert.equal(festive(pack, {}, new Date(2027, 9, 31)), undefined);
});
test('what a level had opened before there were coins stays open', () => {
  const s = cleanSave({ pets: { cobble: { xp: levelXp(6), wear: 'tophat' } } }, packs);
  assert.equal(s.pets.cobble.bought['wear:tophat'], 0);
  assert.equal(s.pets.cobble.wear, 'tophat');
  assert.ok(!('wear:clay' in s.pets.cobble.bought));
  assert.equal(coinsOf(s), levelCoins(6));
  assert.deepEqual(cleanSave(s, packs), s);
});
test('two windows never make or lose coins', () => {
  const a = fresh();
  a.pets.cobble.xp = levelXp(8);
  const b = structuredClone(a);
  a.pets.cobble.bought['wear:crown'] = 5;
  b.purse.found = 2;
  for (const m of [mergeSaves(a, b, packs), mergeSaves(b, a, packs)]) assert.equal(coinsOf(m), levelCoins(8) + 2 - 5);
});
test('a mascot that is not here right now keeps what it has', () => {
  const s = fresh();
  s.pets.gus.xp = 500;
  s.pets.gus.bought['wear:bow'] = 1;
  s.met = ['cobble', 'gus'];
  const without = packs.filter(p => p.id !== 'gus'),
    coins = coinsOf(s),
    away = mergeSaves(cleanSave(s, without), cleanSave(null, without), without);
  assert.deepEqual(away.met, ['cobble']);
  assert.equal(coinsOf(away), coins);
  const back = cleanSave(JSON.parse(JSON.stringify(away)), packs);
  assert.equal(back.pets.gus.xp, 500);
  assert.equal(back.pets.gus.bought['wear:bow'], 1);
  assert.ok(back.met.includes('gus'));
});

/* a browser's storage, enough for a store that is not on a page */
const store = (o = {}) => {
  const kept = {};
  globalThis.localStorage = { getItem: k => kept[k] ?? null, setItem: (k, v) => (kept[k] = v) };
  for (const k in o.kept) kept['t.' + k] = JSON.stringify(o.kept[k]);
  return createMascots({ packs, key: 't', places: [{ id: 'floor' }], t: k => k, starter: true, ...o });
};
test('you start with the one you choose, and the others wait for levels', () => {
  const s = store();
  assert.deepEqual([s.met, s.settings.pets, s.room], [[], [], true]);
  s.choose('gus');
  assert.deepEqual([s.met, s.settings.pets, s.room], [['gus'], ['gus'], false]);
  s.choose('rollo');
  assert.deepEqual(s.met, ['gus']);
  s.set({ pets: ['gus', 'rollo'] });
  assert.deepEqual(s.settings.pets, ['gus']);
  s.save.pets.gus.xp = levelXp(3);
  assert.equal(s.room, true);
  s.choose('rollo');
  assert.deepEqual(
    [s.settings.pets, s.room, s.next],
    [['rollo', 'gus'].sort((a, b) => ids.indexOf(a) - ids.indexOf(b)), false, { n: 4, of: 7 }],
  );
});
test('the panel stays when the last one goes out, and moves on to another one before that', () => {
  const s = store();
  s.set({ unlocked: true });
  s.set({ pets: ['gus', 'rollo'] });
  s.show('gus', 'settings');
  s.set({ pets: ['rollo'] });
  assert.equal(s.open, 'rollo');
  s.set({ pets: [] });
  s.set({ snacks: false });
  assert.equal(s.open, 'rollo');
  s.show(null);
  s.set({ snacks: true });
  assert.equal(s.open, null);
});
const ids = packs.map(p => p.id);
test('people from before the choice keep everybody', () => {
  const old = fresh();
  old.pets.cobble.xp = 40;
  delete old.met;
  const s = store({ kept: { save: old, settings: { pets: ids } } });
  assert.deepEqual([s.met, s.settings.pets], [ids, ids]);
});
test('everything open means every mascot, and starting over lets you choose again', () => {
  const s = store({ kept: { settings: { pets: ids } } });
  s.choose('cobble');
  s.set({ unlocked: true, pets: ids });
  assert.deepEqual(s.settings.pets, ids);
  s.set({ unlocked: false });
  assert.deepEqual(s.settings.pets, ['cobble']);
  const before = structuredClone(s.save);
  s.restart();
  assert.deepEqual([s.met, s.settings.pets], [[], []]);
  s.receive('save', before); // an old copy from another window
  assert.deepEqual(s.met, []);
});
test('without a starter everybody is there', () => {
  assert.deepEqual(store({ starter: false, defaults: { pets: ids } }).settings.pets, ids);
});
test('there is a next room for any number of mascots', () => {
  for (let n = 1; n < 12; n++) assert.ok(roomAt(n + 1) > roomAt(n));
  const v = fresh();
  assert.equal(roomFor(v), 1);
});
test('what stands on something that moves goes along', () => {
  const was = { x0: 100, x1: 700 };
  assert.equal(along(400, was, { x0: 0, x1: 600 }, 40), 300);
  assert.equal(along(660, was, { x0: 0, x1: 300 }, 40), 260); // right at the end, and still there when it is narrower
  assert.equal(along(260, { x0: 0, x1: 300 }, was, 40), 660);
  assert.equal(along(750, was, { x0: 0, x1: 300 }, 40), 350); // on its way out
  const there = { x0: 30, x1: 390 };
  for (const x of [150, 333, 640]) assert.ok(Math.abs(along(along(x, was, there, 40), there, was, 40) - x) < 1e-9);
});

test('friends and rivals are kept, held in bounds, and survive two windows', () => {
  const a = cleanSave(
    { bonds: { 'cobble|rollo': 40, 'rollo|cobble': 3, 'gus|gus': 4, nobody: 2, 'gus|moby': 'x', 'bruno|gus': -5 } },
    packs,
  );
  assert.deepEqual(a.bonds, { 'cobble|rollo': 12, 'bruno|gus': -5 });
  const b = cleanSave({}, packs);
  b.pets.gus.xp = 50;
  b.bonds = { 'bruno|gus': 2 };
  assert.equal(mergeSaves(a, b, packs).bonds['cobble|rollo'], 12);
});

test('switched off secrets: kept in the settings, nonsense is not', () => {
  const rules = { ids: packs.map(p => p.id), places: ['floor'] };
  assert.deepEqual(cleanSettings({}, rules).muted, []);
  assert.deepEqual(cleanSettings({ muted: ['bruno:flood', 'bruno:flood', 3, 'x y', null] }, rules).muted, ['bruno:flood']);
});

test('buying: once, only with enough coins, and starting over never leaves a debt', () => {
  const s = store();
  s.choose('cobble');
  assert.equal(s.buy('cobble', 'wear', 'moss'), false);
  s.save.pets.cobble.xp = levelXp(5);
  assert.equal(s.coins, 6);
  assert.equal(s.owns('cobble', 'wear', 'moss'), false);
  assert.equal(s.buy('cobble', 'wear', 'moss'), true);
  assert.equal(s.buy('cobble', 'wear', 'moss'), false);
  assert.equal(s.buy('cobble', 'wear', 'nonsense'), false);
  assert.deepEqual([s.coins, s.owns('cobble', 'wear', 'moss')], [1, true]);
  s.choose('gus');
  s.save.pets.gus.xp = levelXp(5);
  assert.equal(s.coins, 7);
  assert.equal(s.buy('gus', 'wear', 'bee'), true);
  s.restart('cobble');
  assert.deepEqual([s.coins, s.owns('cobble', 'wear', 'moss'), s.owns('gus', 'wear', 'bee')], [1, false, true]);
  s.restart('gus');
  assert.ok(s.coins >= 0);
  const gus = s.pack('gus'),
    own = s.save.pets.gus,
    [day] = dayOf(new Date()).split('-'),
    santa = new Date(`${day}-12-20T12:00`);
  assert.equal(wearing(gus, { ...own, bare: '' }, { season: true }, santa) === gus.wear[0].id, false);
  assert.equal(
    wearing(gus, { ...own, bare: `${day}-12-20` }, { season: true }, santa),
    gus.wear[0].id,
    'nothing on after starting over',
  );
  assert.equal(
    wearing(gus, { ...own, bare: `${day}-06-01` }, { season: true }, santa) === gus.wear[0].id,
    false,
    'until next season',
  );
  assert.equal(cleanSave(s.save, packs).pets.gus.bare, own.bare);
  assert.ok(own.bare);
  s.restart();
  assert.deepEqual([s.coins, s.met], [0, []]);
});
test('somebody new comes with the levels, or for coins before that', () => {
  const s = store();
  s.choose('cobble');
  assert.equal(s.roomPrice, 5);
  s.choose('gus');
  assert.deepEqual(s.met, ['cobble']);
  s.save.purse.found = 6;
  s.choose('gus');
  assert.deepEqual([s.met, s.coins, s.roomPrice], [['cobble', 'gus'], 1, 5]);
  s.save.pets.cobble.xp = levelXp(6);
  assert.equal(s.roomPrice, 0);
});

test('a legendary piece stays paid in full when it is loaded again', () => {
  const s = fresh(),
    dear = packs.flatMap(p => p.wear.filter(w => w.rarity === 'legendary').map(w => [p.id, w]))[0];
  s.purse.found = 20;
  s.pets[dear[0]].bought[`wear:${dear[1].id}`] = priceOf(dear[1]);
  assert.equal(coinsOf(cleanSave(s, packs)), coinsOf(s));
});
test('everybody has the star postie costume for something shared, whole and never for sale', () => {
  for (const p of packs) {
    const x = p.wear.find(w => w.id === 'postie');
    assert.ok(x?.reward === 'shared' && !x.season && p.slots.full.includes('postie'), p.id);
    assert.equal(priceOf(x), 0);
  }
});
test('a reward comes only with its award, and stays', () => {
  const wear = { id: 'postbag', name: 'Postbag', rarity: 'epic', reward: 'shared' },
    list = packs.map(p => ({ ...p, wear: [...p.wear, wear] })),
    has = (save, id = 'rollo') => 'wear:postbag' in save.pets[id].bought,
    make = (packs, kept = {}) => {
      globalThis.localStorage = { getItem: k => kept[k] ?? null, setItem: (k, v) => (kept[k] = v) };
      return createMascots({ packs, key: 't', places: [{ id: 'floor' }], t: k => k, starter: true });
    },
    m = make(list);
  m.edit(v => (v.purse.found = 50));
  m.set({ unlocked: true });
  assert.equal(priceOf(wear), 0);
  assert.equal(m.owns('rollo', 'wear', 'postbag'), false);
  assert.equal(m.buy('rollo', 'wear', 'postbag'), false);
  assert.equal(has(cleanSave({ pets: { rollo: { xp: 1e6 } } }, list)), false);
  assert.ok(!achievementsFor(list[0]).some(a => a.when.each?.includes('wear:postbag')));
  assert.equal(m.award('No such thing'), false);
  assert.equal(m.award('shared'), true);
  assert.equal(m.award('shared'), false);
  assert.ok(list.every(p => m.owns(p.id, 'wear', 'postbag')));
  assert.equal(m.coins, 50);
  m.restart();
  assert.ok(has(m.save));
  /* two windows, from either side, also when the other one started over since */
  const later = { ...cleanSave(null, list), anew: 9 };
  assert.ok(has(mergeSaves(later, m.save, list)) && has(mergeSaves(m.save, later, list)));
  const other = make(list);
  other.receive('save', m.save);
  assert.ok(other.owns('gus', 'wear', 'postbag'));
  assert.equal(other.award('shared'), false);
  /* drawn, or added, only after the award */
  const early = make(packs.map(p => ({ ...p, wear: p.wear.filter(w => !w.reward) })));
  assert.equal(early.award('shared'), false);
  assert.ok(has(cleanSave(early.save, list)));
});

test('two of them start as rivals, and can still make up', () => {
  assert.ok(bondOf({ bonds: {} }, 'brick|nimbo') <= RIVALS);
  assert.equal(bondOf({ bonds: { 'brick|nimbo': 6 } }, 'brick|nimbo'), 6);
  assert.equal(bondOf({ bonds: {} }, 'bruno|gus'), 0);
});

test('words with a name in them use the one you gave', () => {
  assert.equal(called('Dear Brick, please get off my foot.', 'Brick', 'Max'), 'Dear Max, please get off my foot.');
  assert.equal(called('GUS!', 'Gus', 'Al'), 'AL!');
  assert.equal(called('Also Gus', 'Gus', 'Al'), 'Also Al'); // the name is in another word too
  assert.equal(called('Gustav!', 'Gus', 'Gustav'), 'Gustav!'); // said already
  assert.equal(called('Hi Gus', 'Gus', '$& <b>'), 'Hi $& <b>');
  assert.equal(called('', 'Gus', 'Al'), '');
});

test('a card that rises under the pointer moves nobody on the row', () => {
  const card = (i, y = 200, wide = 0) => {
      const p = { key: `card#${i}`, x0: i * 300 - wide, x1: i * 300 + 280 + wide, y };
      return { ...p, place: 'card', parts: [p] };
    },
    row = (...l) => (World.prototype.join(l), l),
    [was, ...others] = row(card(0), card(1), card(2), card(3));
  assert.equal(others.length, 0);
  for (const up of [0, 1, 2, 3]) {
    const l = row(...[0, 1, 2, 3].map(i => (i === up ? card(i, 197, 3) : card(i))));
    assert.equal(l.length, 1);
    assert.deepEqual([l[0].key, l[0].y], ['card#0', 200]);
    for (const x of [100, 450, 600, 1100]) assert.ok(Math.abs(carriedAlong(x, was, l[0], 40) - x) <= 3);
  }
  /* one leaves the row for good: the rest stay where they are, and nobody hangs over the end */
  const [less] = row(card(0), card(1), card(2), card(3, 260));
  assert.equal(carriedAlong(450, was, less, 40), 450);
  assert.equal(carriedAlong(1100, was, less, 40), 840);
  /* a sidebar opens: everybody goes with the card they stand on */
  const moved = [0, 1, 2, 3].map(i => {
      const p = { key: `card#${i}`, x0: 100 + i * 200, x1: 280 + i * 200, y: 200 };
      return { ...p, place: 'card', parts: [p] };
    }),
    [is] = row(...moved);
  assert.equal(carriedAlong(740, was, is, 40), 590);
});

test('the screen loses its scaling: the last one still counts', () => {
  const was = globalThis.devicePixelRatio;
  globalThis.devicePixelRatio = 1.25;
  assert.equal(density(), 1.25);
  delete globalThis.devicePixelRatio;
  assert.equal(density(), 1.25);
  assert.equal(crisp(1.3), 1.6);
  globalThis.devicePixelRatio = 1;
  assert.equal(density(), 1);
  if (was === undefined) delete globalThis.devicePixelRatio;
  else globalThis.devicePixelRatio = was;
});
test('a mistake of one stops nobody else, and the page hears of it once', () => {
  const said = [],
    was = globalThis.reportError,
    w = { told: new Set(), last: 10000 },
    safely = (f, p) => World.prototype.safely.call(w, f, p);
  let went = 0;
  const pet = { go: async () => went++, back: async () => {} },
    fail = () => {
      throw new Error('no such thing');
    };
  globalThis.reportError = e => said.push(e.message);
  for (let i = 0; i < 100; i++) {
    w.last += 16;
    safely(fail, pet);
  }
  assert.deepEqual([said, went], [['no such thing'], 1]);
  w.last += 5000;
  safely(fail, pet);
  safely(fail, { ...pet, held: {} }); // nobody drops what you hold
  assert.equal(went, 2);
  if (was) globalThis.reportError = was;
  else delete globalThis.reportError;
});
test('they are shown unless you switch them off, and that is kept', () => {
  assert.equal(cleanSettings({}, here).on, true);
  assert.equal(cleanSettings({ on: false }, here).on, false);
  const s = store();
  s.set({ unlocked: true, pets: ['gus', 'rollo'] });
  s.set({ on: false });
  assert.deepEqual([s.settings.on, s.settings.pets.length], [false, 2]);
});
test('stereo stays when you chose it, and starting over forgets that', () => {
  const s = store();
  s.set({ volume: 3 });
  assert.deepEqual([s.settings.ears, s.settings.ownEars], ['single', undefined]);
  s.set({ ears: 'stereo' });
  s.set({ volume: 4 });
  assert.equal(s.settings.ears, 'stereo');
  s.receive('settings', JSON.parse(JSON.stringify(s.settings)));
  assert.equal(s.settings.ears, 'stereo', 'also in another window');
  s.receive('settings', { ...s.settings, ownEars: undefined });
  assert.equal(s.settings.ears, 'single', 'from before it was asked');
  s.set({ ears: 'stereo' });
  s.reset();
  assert.deepEqual([s.settings.ears, s.settings.ownEars], ['single', undefined]);
});
