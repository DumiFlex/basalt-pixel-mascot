/* Mascots people make themselves: the check, the files they come in, and how they move in and out. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { deflateRawSync } from 'node:zlib';
import { mkdtemp, readdir, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { check, schema, tables } from '../player/format.js';
import { custom } from '../player/custom.js';
import { open, sizeOf, unzip, zip } from '../player/open.js';
import { cleanSave, cleanSettings, mergeSaves } from '../player/rules.js';
import { ROUTE, handler, isName } from '../plugin/files.js';
import { decode, starter } from '../tools/starter.mjs';

const enc = x => new TextEncoder().encode(typeof x === 'string' ? x : JSON.stringify(x)),
  least = (more = {}) => ({
    format: 1,
    id: 'dot',
    name: 'Dot',
    sheet: { file: 'dot.png', cell: [16, 16] },
    animations: { idle: { row: 0 }, walk: { row: 1 } },
    ...more,
  }),
  errors = r => r.problems.filter(p => p.level === 'error').map(p => p.at),
  /* a sheet with a block in each cell that is named */
  sheet = (w, h, cells, size = [16, 16]) => {
    const data = new Uint8ClampedArray(w * h * 4);
    for (const [cx, cy] of cells)
      for (let y = 4; y < size[1] - 2; y++)
        for (let x = 4; x < size[0] - 4; x++) data.set([200, 60, 60, 255], ((cy * size[1] + y) * w + cx * size[0] + x) * 4);
    return { width: w, height: h, data };
  };
/* only its header is real: enough for what looks at the size */
const fakePng = (w, h) => {
  const b = Buffer.alloc(40);
  b.write('\x89PNG\r\n\x1a\n', 0, 'latin1');
  b.write('IHDR', 12, 'latin1');
  b.writeUInt32BE(w, 16);
  b.writeUInt32BE(h, 20);
  return new Uint8Array(b);
};

test('the starter has nothing to complain about', async () => {
  const r = await starter();
  assert.deepEqual(r.problems, []);
  assert.equal(r.pack.id, 'morel');
  assert.equal(r.pack.scenes.length, 4);
  /* `sound` is left out for as long as people have plugin 1.1.0, which refuses a file with a step it doesn't know.
     It is there to show what the format can do, so nothing people can write may be missing from it */
  const text = readFileSync(new URL('../starter/mascot.json', import.meta.url), 'utf8');
  for (const t of tables()) {
    const step = /^Step `(.+)`$/.exec(t.title)?.[1];
    if (step && !['fly', 'sound'].includes(step)) assert.ok(text.includes(`"do": "${step}"`), `no step "${step}" in the starter`);
  }
  for (const f of tables()[0]
    .rows.map(x => x.name)
    .filter(x => x !== 'faces'))
    assert.ok(f in JSON.parse(text), f);
});
test('two animations are enough', () => {
  const { mascot, problems } = check(least());
  assert.deepEqual(problems, []);
  const { pack } = custom(mascot, {
    'dot.png': sheet(48, 32, [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
      [2, 1],
    ]),
  });
  assert.equal(pack.total('idle'), 2, 'counts what is drawn');
  assert.equal(pack.total('walk'), 3);
  assert.deepEqual([pack.body.w, pack.body.h], [8, 10]);
  assert.equal(pack.feet.y - pack.body.h, pack.feet.y - 10);
  assert.ok(pack.states.party.length && pack.states.faint.length);
});
test('says what is wrong and where', () => {
  const at = (more, taken) => errors(check(least(more), { taken }));
  assert.deepEqual(at({ id: 'rollo' }, ['rollo']), ['id']);
  assert.deepEqual(at({ id: 'constructor' }), ['id']);
  assert.deepEqual(at({ animations: { idle: { row: 0 } } }), ['animations.walk']);
  assert.deepEqual(at({ format: 2 }), ['format']);
  assert.deepEqual(at({ tricks: [{ id: 'a', name: 'A', steps: [{ do: 'jmp' }] }] }), ['tricks[0].steps[0].do']);
  assert.match(check(least({ nature: { weight: 'hevy' } })).problems[0].text, /Did you mean "heavy"/);
  assert.deepEqual(at({ tricks: [{ id: 'a', name: 'A', steps: [{ do: 'play', what: 'idel' }] }] }), ['tricks[0].steps[0].what']);
  assert.deepEqual(at({ tricks: [{ id: 'a', name: 'A', steps: [{ do: 'walk', to: 'them' }] }] }), ['tricks[0].steps[0]']);
  for (const raw of [null, 3, [], 'x', {}, { format: 1, animations: [] }]) assert.ok(errors(check(raw)).length);
});
test('an outfit without a usable name does not stop the check when something asks for an outfit', () => {
  for (const id of [undefined, null, 5, ''])
    assert.ok(
      errors(
        check(
          least({
            outfits: [{ id, name: 'Hat', on: 'head', picture: 'star' }],
            secrets: [{ id: 'a', name: 'A', hint: 'B', wear: 'hat', play: 'idle' }],
          }),
        ),
      ).length,
    );
});
test('lists that would never end are refused', () => {
  let steps = [{ do: 'wait', ms: 1 }];
  for (let i = 0; i < 4; i++) steps = [{ do: 'repeat', times: 20, steps }];
  assert.ok(errors(check(least({ tricks: [{ id: 'a', name: 'A', steps }] }))).length);
  for (let i = 0; i < 5000; i++) steps = [{ do: 'all', steps }];
  assert.ok(errors(check(least({ tricks: [{ id: 'a', name: 'A', steps }] }))).length);
});
test('whatever is wrong in a file, the check says so and never breaks', async () => {
  const text = readFileSync(new URL('../starter/mascot.json', import.meta.url), 'utf8'),
    paths = [],
    walk = (o, p) => {
      for (const k in o) {
        paths.push([...p, k]);
        if (o[k] && typeof o[k] === 'object') walk(o[k], [...p, k]);
      }
    };
  walk(JSON.parse(text), []);
  for (const p of paths)
    for (const v of [null, -1, 1e9, '', 'constructor', [], {}, [[]], { do: 'if' }, undefined]) {
      const j = JSON.parse(text),
        o = p.slice(0, -1).reduce((x, k) => x[k], j);
      if (v === undefined) delete o[p.at(-1)];
      else o[p.at(-1)] = v;
      const r = check(j);
      assert.ok(r.mascot || r.problems.length, `${p.join('.')}: ${JSON.stringify(v)}`);
    }
});
test('only known fields and safe values come out', () => {
  const { mascot } = check({
    ...least(),
    about: 'a\u202eb\u0000c',
    evil: 1,
    colours: [{ id: 'x', name: 'X', swatch: '#ABCDEF', swap: { '#000000': '#ffffff' } }],
  });
  assert.ok(!('evil' in mascot));
  assert.ok(!/[\u0000-\u001f\u202e]/.test(mascot.about));
  assert.equal(mascot.colours[0].swatch, '#abcdef');
  assert.deepEqual(errors(check(least({ sheet: { file: '../x.png', cell: [16, 16] } }))), ['sheet.file']);
});
test('a row that is not there, an empty one, a cell of the wrong size', () => {
  const at = (animations, more = {}) =>
    custom(check(least({ animations: { idle: { row: 0 }, walk: { row: 1 }, ...animations }, ...more })).mascot, {
      'dot.png': sheet(48, 48, [
        [0, 0],
        [0, 1],
      ]),
    }).problems.map(p => p.at);
  assert.deepEqual(at({ walk: { row: 9 } }), ['animations.walk.row']);
  assert.deepEqual(at({ walk: { row: 2 } }), ['animations.walk.row']);
  assert.deepEqual(at({}, { sheet: { file: 'dot.png', cell: [64, 64] } }), ['sheet.cell']);
  assert.deepEqual(
    custom(check(least()).mascot, {}).problems.map(p => p.at),
    ['sheet.file'],
  );
});
test('zip: what goes in comes out, also from other programs', async () => {
  const files = [
    { name: 'a.json', bytes: enc('{}') },
    { name: 'b.png', bytes: new Uint8Array(5000).fill(7) },
  ];
  assert.deepEqual(
    (await unzip(zip(files))).map(f => [f.name, f.bytes.length]),
    [
      ['a.json', 2],
      ['b.png', 5000],
    ],
  );
  /* packed, and in a folder */
  const z = Buffer.from(zip([{ name: 'x/a.json', bytes: deflateRawSync(Buffer.from('[1,2]')) }])),
    end = z.indexOf(Buffer.from('PK\x01\x02', 'latin1'));
  z.writeUInt16LE(8, 8);
  z.writeUInt16LE(8, end + 10);
  const [f] = await unzip(new Uint8Array(z));
  assert.equal(f.name, 'a.json');
  assert.equal(new TextDecoder().decode(f.bytes), '[1,2]');
});
test('zip: damaged ones and bombs are refused, not opened', async () => {
  const good = zip([{ name: 'a.json', bytes: enc('{}') }]);
  for (const n of [good.length - 5, 40, 23])
    assert.equal((await open([{ name: 'a.mascot', bytes: good.slice(0, n) }])).pack, null);
  const z = Buffer.from(zip([{ name: 'a.json', bytes: deflateRawSync(Buffer.alloc(30 * 1024 * 1024)) }])),
    end = z.indexOf(Buffer.from('PK\x01\x02', 'latin1'));
  z.writeUInt16LE(8, end + 10);
  const r = await open([{ name: 'a.mascot', bytes: new Uint8Array(z) }]);
  assert.match(r.problems[0].text, /unpacks to more/);
});
test('a picture that would fill the memory is never decoded', async () => {
  let asked = 0;
  const r = await open(
    [
      { name: 'mascot.json', bytes: enc(least()) },
      { name: 'dot.png', bytes: fakePng(60000, 60000) },
    ],
    { decode: async () => void asked++ },
  );
  assert.equal(asked, 0);
  assert.match(r.problems[0].text, /too large/);
  assert.equal(sizeOf(enc('GIF89a and some more text, longer than that')), null);
});
test('a Codex pet comes in', async () => {
  const cells = [6, 8, 8, 4, 5, 8, 6, 6, 6].flatMap((n, y) => Array.from({ length: n }, (_, x) => [x, y])),
    r = await open(
      [
        { name: 'spritesheet.webp', bytes: fakePng(1536, 1872) },
        { name: 'pet.json', bytes: enc({ id: 'Rollo', displayName: 'Rollo', spritesheetPath: 'spritesheet.webp' }) },
      ],
      { taken: ['rollo'], decode: async () => sheet(1536, 1872, cells, [192, 208]) },
    );
  assert.deepEqual(r.problems, []);
  assert.equal(r.from, 'codex');
  assert.equal(r.pack.id, 'rollo-pet', 'not the id of a built-in one');
  assert.ok(r.pack.body.w <= 128 && r.pack.drawn.includes('sad'));
  for (const id in r.pack.anims)
    for (let f = 0; f < r.pack.total(id); f += 2) assert.ok(r.pack.draw(id, f, {}).some(Boolean), `${id} ${f} is empty`);
  assert.equal((await unzip(r.file)).length, 2);
});
test('tags from Aseprite are animations', async () => {
  const frame = i => ({ frame: { x: i * 16, y: 0, w: 16, h: 16 }, duration: i ? 200 : 100 }),
    json = {
      frames: [0, 1, 2, 3].map(frame),
      meta: {
        image: 'C:\\art\\dot.png',
        frameTags: [
          { name: 'Idle', from: 0, to: 1, direction: 'forward' },
          { name: 'Walking', from: 1, to: 3, direction: 'pingpong' },
        ],
      },
    },
    files = [
      { name: 'dot.json', bytes: enc(json) },
      { name: 'dot.png', bytes: fakePng(64, 16) },
    ],
    o = {
      decode: async () =>
        sheet(64, 16, [
          [0, 0],
          [1, 0],
          [2, 0],
          [3, 0],
        ]),
    },
    r = await open(files, o);
  assert.deepEqual(r.problems, []);
  assert.equal(r.pack.total('idle'), 3, 'the second picture stays twice as long');
  assert.equal(r.pack.total('walk'), 4, 'there and back');
  assert.equal((await open([{ name: 'x.mascot', bytes: r.file }], o)).pack.id, 'dot');
  json.meta.frameTags.pop();
  files[0].bytes = enc(json);
  assert.deepEqual(errors(await open(files, o)), ['animations.walk']);
});
test('what is no mascot gets a sentence people can use', async () => {
  const say = async (...l) =>
    (
      await open(
        l.map(([name, bytes]) => ({ name, bytes })),
        { decode },
      )
    ).problems[0].text;
  assert.match(
    await say(['mascot.json', enc('{"format":1,\n"id":"x"\n"name":2}')]),
    /mascot\.json can’t be read, look at line 3/,
  );
  assert.match(await say(['a.png', fakePng(48, 48)]), /only a picture/);
  assert.match(await say(['a.txt', enc('hello there')]), /no mascot/);
  assert.match(await say(['a.mascot', new Uint8Array(0)]), /empty/);
});
test('settings and progress wait for a mascot that is still being read', () => {
  const s = cleanSettings({ pets: ['morel', 'a', '__proto__', '../x'] }, { ids: ['a'], places: ['p'] });
  assert.deepEqual(s.pets, ['a', 'morel']);
});
test('a bond with one that is not here is kept, and it takes no room', async () => {
  const { pack } = await starter(),
    a = { ...pack, custom: undefined, id: 'a' },
    raw = { met: ['a'], pets: { a: { xp: 5 }, morel: { xp: 90, secrets: ['ring'] } }, bonds: { 'a|morel': 6 } },
    without = cleanSave(raw, [a]);
  assert.equal(without.bonds['a|morel'], 6);
  assert.equal(without.away.morel.xp, 90);
  const both = cleanSave(without, [a, pack]);
  assert.deepEqual(both.pets.morel.secrets, ['ring']);
  assert.deepEqual(both.met, ['a']);
  assert.equal(mergeSaves(without, both, [a]).away.morel.xp, 90);
});
test('the schema and the guide know every field', () => {
  const s = schema();
  for (const t of tables()) assert.ok(t.rows.length && t.rows.every(r => r.about), t.id);
  assert.ok(s.properties.animations && s.$defs.steps.items.oneOf.length > 15);
});

test('the folder in the DSH home', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'mascots-')),
    peer = { principal: { kind: 'owner' } };
  let who = peer;
  const h = handler(() => join(dir, 'pixel-mascots')),
    server = createServer((q, r) => h(q, r, who)).listen(0, '127.0.0.1');
  await new Promise(ok => server.once('listening', ok));
  t.after(async () => {
    server.close();
    server.closeAllConnections();
    await rm(dir, { recursive: true });
  });
  const call = (path, o = {}) =>
      fetch(`http://127.0.0.1:${server.address().port}${ROUTE}${path}`, {
        ...o,
        headers: { 'x-pixel-mascots': '1', ...o.headers },
      }),
    file = zip([{ name: 'mascot.json', bytes: enc('{}') }]);
  assert.deepEqual(await (await call('')).json(), { files: [] });
  assert.equal((await call('/dot.mascot', { method: 'PUT', body: file })).status, 200);
  assert.deepEqual(await (await call('')).json(), { files: ['dot.mascot'] });
  assert.equal((await (await call('/dot.mascot')).arrayBuffer()).byteLength, file.length);
  assert.deepEqual(await readdir(join(dir, 'pixel-mascots')), ['dot.mascot'], 'nothing half written stays');
  assert.equal((await call('/dot.mascot', { method: 'PUT', body: 'no zip, only some text here' })).status, 400);
  assert.equal(
    (await call('/big.mascot', { method: 'PUT', body: Buffer.alloc(9 * 1024 * 1024) }).catch(() => ({ status: 413 }))).status,
    413,
  );
  for (const p of ['/..%2f..%2fx.mascot', '/x.txt', '/con.mascot', '/a%00.mascot']) assert.equal((await call(p)).status, 400, p);
  assert.equal((await call('', { headers: { 'x-pixel-mascots': '' } })).status, 403);
  assert.equal((await call('', { headers: { 'sec-fetch-site': 'cross-site' } })).status, 403);
  who = { principal: { kind: 'guest' } };
  assert.equal((await call('')).status, 403);
  who = peer;
  assert.equal((await call('/dot.mascot', { method: 'DELETE' })).status, 200);
  assert.equal((await call('/dot.mascot')).status, 404);
  assert.ok(isName('_con.mascot') && !isName('.x.mascot'));
});
