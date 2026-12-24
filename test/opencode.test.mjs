import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { beat } from '../opencode/server.mjs';
import { createSheet, quarters } from '../opencode/src/blocks.js';
import { png } from '../opencode/src/png.js';
import { createSignals } from '../opencode/src/signals.js';

const root = new URL('../opencode/', import.meta.url),
  read = f => readFileSync(new URL(f, root), 'utf8');
const RED = 0xff0000ff,
  BLUE = 0xffff0000,
  NIGHT = 0xff0a0a0a;

test('a cell of quarters keeps the two colours that come closest', () => {
  assert.equal(quarters([0, 0, 0, 0, 0, 0, 0, 0], NIGHT), null);
  assert.deepEqual(quarters(Array(8).fill(RED), NIGHT), ['█', RED, 0]);
  assert.deepEqual(quarters([RED, 0, RED, 0, 0, 0, 0, 0], NIGHT), ['▘', RED, 0]);
  const [char, over, under] = quarters([RED, BLUE, RED, BLUE, RED, BLUE, RED, BLUE], NIGHT);
  assert.deepEqual([char, over, under], ['▌', RED, BLUE]);
});
test('a sheet in halves and in quarters', () => {
  for (const small of [false, true]) {
    const sheet = createSheet({ straight: () => true, turned: () => null, ink: () => RED }),
      cells = [];
    sheet.clear(3, 2, small);
    const empty = sheet.sum();
    sheet.stamp({ w: small ? 2 : 1, px: Array(small ? 8 : 2).fill(BLUE) }, 0, 0);
    assert.notEqual(sheet.sum(), empty);
    sheet.show(
      (...a) => cells.push(a),
      () => {},
      NIGHT,
    );
    assert.equal(cells.length, 1);
    assert.deepEqual(cells[0].slice(0, 2), [0, 0]);
    assert.equal(cells[0][3], BLUE);
  }
});
test('a picture for the app: enlarged, mirrored, with holes', () => {
  const file = png([RED, 0, BLUE, RED], 2, 2, true),
    parts = {};
  for (let at = 8; at < file.length;) {
    const n = file.readUInt32BE(at);
    parts[file.toString('latin1', at + 4, at + 8)] = file.subarray(at + 8, at + 8 + n);
    at += 12 + n;
  }
  assert.deepEqual([parts.IHDR.readUInt32BE(0), parts.IHDR.readUInt32BE(4)], [4, 4]);
  const raw = inflateSync(parts.IDAT),
    colour = i => [...parts.PLTE.subarray(i * 3, i * 3 + 3), parts.tRNS[i]];
  assert.deepEqual(
    [...raw.subarray(1, 5)].map(i => colour(i)[3]),
    [0, 0, 255, 255],
    'the hole is on the left now',
  );
  assert.deepEqual(colour(raw[11]), [255, 0, 0, 255]);
  assert.equal(raw[5], 2, 'the second row is like the first');
});
test('what OpenCode says becomes a state', () => {
  const moments = [],
    s = createSignals({ current: () => 'a', parentOf: id => (id === 'kid' ? 'a' : null), onMoment: m => moments.push(m) }),
    hear = (type, sessionID = 'a') => (s.hear(`session.${type}`, { sessionID }), s.read().state);
  assert.equal(s.read().state, 'idle');
  assert.equal(hear('execution.started'), 'thinking');
  assert.equal(hear('tool.called'), 'tool');
  assert.equal(hear('text.started'), 'writing');
  assert.equal(hear('text.started', 'another'), 'writing');
  assert.equal(hear('execution.started', 'kid'), 'subagents');
  assert.equal(hear('execution.succeeded', 'kid'), 'writing');
  assert.equal(hear('compaction.started'), 'compacting');
  assert.equal(hear('execution.succeeded'), 'idle');
  assert.deepEqual(moments, ['done'], 'only the session on the screen, and not its helpers');
});

test('the server moves a window on, and asks again after a restart', async () => {
  const say = { w: 800, h: 300, dpr: 2, state: { state: 'idle', helpers: [], waiting: null }, moments: [] };
  assert.deepEqual(beat({ window: 'new', ...say }), { lost: true });
  const kept = { save: { met: ['rollo'] }, settings: { pets: ['rollo'] } };
  let things = 0,
    pictures = 0;
  for (let i = 0; i < 12; i++) {
    const x = beat({ window: 'new', kept, ...say });
    assert.ok(!x.error, x.error);
    things += x.things?.length || 0;
    pictures += Object.keys(x.pictures || {}).length;
    await new Promise(r => setTimeout(r, 30));
  }
  assert.ok(things && pictures, 'somebody is there');
});
test('every window has mascots of its own', async () => {
  const say = { w: 800, h: 300, dpr: 2, state: { state: 'idle', helpers: [], waiting: null }, moments: [] },
    here = { one: 'gus', two: 'moby' },
    seen = { one: '', two: '' };
  for (let i = 0; i < 8; i++) {
    for (const [window, id] of Object.entries(here)) {
      const x = beat({ window, kept: { save: { met: [id] }, settings: { pets: [id] } }, ask: [['menu', '']], ...say });
      seen[window] += JSON.stringify(Object.keys(x.pictures || {}));
    }
    await new Promise(r => setTimeout(r, 30));
  }
  assert.notEqual(seen.one, seen.two);
});
test('what OpenCode wants of the files', () => {
  const pack = JSON.parse(read('package.json'));
  for (const f of ['server.mjs', 'tui.mjs', 'gui', 'packs']) assert.ok(pack.files.includes(f), f);
  /* OpenCode only finds its own imports when a space follows `from` */
  assert.doesNotMatch(read('tui.mjs'), /from["']@op/);
  /* the app's interpreter has neither */
  assert.doesNotMatch(read('gui/init.js'), /\bglobalThis\b|\bperformance\b/);
  assert.match(read('gui/plugin.toml'), new RegExp(`^version = "${pack.version}"$`, 'm'));
});
