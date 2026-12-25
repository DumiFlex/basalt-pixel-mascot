/* What other plugins bring: everything of it is there on every mascot, and gone without a trace when the plugin is. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createMascots, packs } from '../dist/pixel-mascots.mjs';
import { cleanSettings } from '../player/rules.js';
import { hatsOf } from '../player/plays.js';
import { starter } from '../tools/starter.mjs';

const CAP = { rows: ['..kk...', '.krrk..', 'kkkkkkk'], colours: { k: '#17131f', r: '#e2495b' } },
  TAG = { rows: ['kkkkk', '.kyk.', '..k..'], colours: { k: '#17131f', y: '#ffd45e' } },
  BUN = { rows: ['kkkkk', 'kyyyk', 'kyyyk', 'kkkkk'], colours: TAG.colours },
  tones = ['#1c5a4a', '#2f9a7a', '#8fe0c0'],
  plug = (more = {}) => ({
    id: 'demo',
    name: 'Demo',
    pictures: { cap: CAP, tag: TAG },
    places: [{ id: 'tray', name: 'The tray', elements: () => [] }],
    outfits: [
      { id: 'cap', name: 'Cap', on: 'head', picture: 'cap', pin: [2, 2] },
      { id: 'tag', name: 'Tag', on: 'neck', picture: 'tag', rarity: 'rare' },
      { id: 'team', name: 'Team', on: 'full', head: 'cap', neck: { picture: 'tag' }, tones },
    ],
    colours: [{ id: 'leaf', name: 'Leaf', tones }],
    snacks: [{ id: 'bun', name: 'Bun', picture: BUN }],
    animations: [{ id: 'spin', frames: ['cap', 'tag'], fps: 4, for: ['gus'], moments: ['moment'] }],
    tricks: [
      {
        id: 'show',
        name: 'Show',
        steps: [
          { do: 'play', what: 'spin' },
          { do: 'play', what: 'tap', move: 'hop' },
        ],
      },
    ],
    ...more,
  }),
  make = async (more = {}) =>
    createMascots({
      packs: [...packs, (await starter()).pack],
      places: [{ id: 'box' }, { id: 'floor' }],
      defaults: { places: ['box'] },
      t: k => k,
      ...more,
    }),
  /* everything a plugin could leave behind */
  trace = s =>
    JSON.stringify(
      s.packs.map(p => [
        p.id,
        p.wear,
        p.colours,
        p.foods,
        p.slots,
        p.states,
        (p.acts || []).map(a => a.id),
        Object.keys(p.anims).filter(k => !k.includes('~')),
      ]),
    );
const drawn = (p, wear, colour, id = p.states.idle[0], o = {}) => [...p.draw(id, 6, { ...p.dress(wear, colour), ...o })].join();

test('everything a plugin brings is on every mascot, can be seen, and goes again', async () => {
  const s = await make(),
    before = trace(s),
    h = s.extend(plug());
  for (const p of s.packs) {
    const plain = p.wear[0].id,
      own = p.colours[0].id,
      bare = drawn(p, plain, own),
      of = (k, id) => p[k].find(x => x.id === `demo:${id}`);
    for (const id of ['cap', 'tag', 'team']) {
      assert.deepEqual(of('wear', id).from, { id: 'demo', name: 'Demo' });
      assert.ok(drawn(p, `demo:${id}`, own) !== bare, `${p.id} wears ${id}`);
    }
    assert.ok(drawn(p, 'demo:tag+demo:cap', own) !== drawn(p, 'demo:cap', own), p.id);
    /* only its own file knows what the colours of a mascot somebody made are for */
    assert.equal(!!of('colours', 'leaf'), !p.custom);
    if (!p.custom) assert.ok(drawn(p, plain, 'demo:leaf') !== bare, `${p.id} in another colour`);
    const food = of('foods', 'bun');
    const seen = Array.from({ length: p.total(food.eat) }, (_, f) =>
      p.draw(food.eat, f, { ...p.dress(plain, own), item: food.id, dir: p.turn === 'dir' ? 1 : p.faces }),
    );
    /* Cobble keeps food out of the colour of his lava by a hair */
    assert.ok(
      seen.some(px => ['#ffd45e', '#ffd45f'].some(c => px.includes(c))),
      `${p.id} eats what it was given`,
    );
    assert.equal(p.thing(food.id).w, 5);
    assert.ok(p.acts.some(a => a.id === 'demo:show' && typeof a.play === 'function'));
    assert.equal(!!p.anims['demo:spin'], p.id === 'gus');
    assert.ok(!hatsOf({ pack: p }).some(x => x.includes(':')), 'games only take its own hats');
  }
  const gus = s.pack('gus');
  assert.ok(gus.states.moment.includes('demo:spin'));
  assert.equal(gus.total('demo:spin', 3), 6);
  assert.equal(gus.draw('demo:spin', 0).length, gus.W * gus.H);
  assert.deepEqual(
    s.places.map(p => p.id),
    ['box', 'floor', 'demo:tray'],
  );
  assert.deepEqual(s.settings.places, ['box', 'demo:tray']);
  h.remove();
  h.remove();
  assert.equal(trace(s), before);
  assert.deepEqual(
    s.places.map(p => p.id),
    ['box', 'floor'],
  );
  assert.deepEqual(s.settings.places, ['box']);
  /* what was still on its way through the last frames can be drawn to the end */
  assert.ok(gus.draw('demo:spin', 1));
  s.extend(plug()).remove();
  assert.equal(trace(s), before);
});

test('what people picked is kept while the plugin is away', async () => {
  const s = await make();
  let h = s.extend(plug());
  s.set({ unlocked: true });
  s.edit(v => {
    v.pets.gus.wear = 'bow+demo:cap';
    v.pets.gus.colour = 'demo:leaf';
    v.pets.gus.snacks['demo:bun'] = 4;
    v.pets.gus.bought['wear:demo:tag'] = 3;
    v.pets.rollo.wear = 'demo:team';
  });
  const [gus, rollo] = ['gus', 'rollo'].map(s.pack);
  const kept = JSON.parse(JSON.stringify(s.save));
  h.remove();
  assert.equal(s.wears(gus), 'bow');
  assert.equal(s.wears(rollo), rollo.wear[0].id);
  /* as if the page had been opened without it */
  s.receive('save', kept);
  assert.equal(s.save.pets.gus.wear, 'bow+demo:cap');
  assert.equal(s.save.pets.gus.snacks['demo:bun'], 4);
  assert.equal(s.save.pets.gus.bought['wear:demo:tag'], 3);
  h = s.extend(plug());
  assert.equal(s.wears(gus), 'bow+demo:cap');
  assert.equal(s.wears(rollo), 'demo:team');
  assert.equal(s.save.pets.gus.colour, 'demo:leaf');
  h.remove();
});

test('a switch of your own beats what a plugin wants', async () => {
  const s = await make(),
    h = s.extend(plug());
  s.set({ places: ['box'] });
  h.remove();
  const again = s.extend(plug());
  assert.deepEqual(s.settings.places, ['box'], 'switched off, it stays off');
  s.set({ places: ['demo:tray'] });
  again.remove();
  assert.deepEqual(s.settings.places, ['box'], 'they need somewhere to be');
  s.set({ size: 'large' });
  const third = s.extend(plug());
  assert.ok(s.settings.places.includes('demo:tray'));

  s.set({ without: ['demo'] });
  assert.ok(!s.pack('gus').wear.some(x => x.from));
  assert.equal(s.places.length, 2);
  assert.equal(s.addons.length, 1, 'it can be switched on again');
  assert.equal(third.react('show'), false);
  s.set({ without: [] });
  assert.ok(s.pack('gus').wear.some(x => x.from));
  third.remove();
  assert.equal(s.addons.length, 0);

  const c = cleanSettings(
    { without: ['a', 'a', 3, 'no way'], places: ['x:y', 'junk', 'box'] },
    { ids: ['gus'], places: ['box'] },
  );
  assert.deepEqual([c.without, c.places], [['a'], ['box', 'x:y']]);
});

test('a mistake says where it is, and nothing of it is left', async () => {
  const s = await make(),
    before = trace(s);
  for (const [more, says] of [
    [
      { outfits: [{ id: 'cap', name: 'Cap', on: 'hed', picture: 'cap' }] },
      /outfits\[0\]\.on can't be "hed"\. Did you mean "head"/,
    ],
    [{ outfits: [{ id: 'cap', name: 'Cap', on: 'head', picture: 'cup' }] }, /no such picture/],
    [{ outfits: [{ id: 'x', name: 'X', on: 'full' }] }, /needs `head`, `neck` or `tones`/],
    [{ snacks: [{ id: 'x', name: 'X', picture: { w: 40, h: 1, px: Array(40).fill('#ffffff') } }] }, /largest is 16 by 16/],
    [{ tricks: [{ id: 'x', name: 'X', steps: [{ do: 'dance' }] }] }, /tricks\[0\]\.steps\[0\]\.do/],
    [{ pictures: { cap: { rows: ['ab'], colours: { a: '#ffffff' } }, tag: TAG } }, /no colour for "b"/],
    [{ places: [{ id: 'a', name: 'A' }] }, /elements is missing/],
    [{ name: undefined }, /name/],
  ])
    assert.throws(() => s.extend(plug(more)), says);
  assert.equal(trace(s), before);
  const h = s.extend(plug());
  assert.throws(() => s.extend(plug()), /taken already/);
  assert.throws(() => h.react('dance'), /no trick/);
  h.remove();
});

test('a plugin can bring a mascot of its own', async () => {
  const s = createMascots({ packs, places: [{ id: 'floor' }], t: k => k }),
    h = s.extend({
      id: 'demo',
      name: 'Demo',
      mascots: [new Uint8Array(readFileSync(new URL('../site/morel.mascot', import.meta.url)))],
    });
  for (let i = 0; i < 100 && !s.pack('morel'); i++) await new Promise(ok => setTimeout(ok, 20));
  /* without a browser there is nothing that could read its pictures */
  if (!s.pack('morel')) return h.remove();
  assert.deepEqual(s.pack('morel').from, { id: 'demo', name: 'Demo' });
  h.remove();
  assert.equal(s.pack('morel'), undefined);
});
