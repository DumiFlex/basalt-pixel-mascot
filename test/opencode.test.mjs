import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { inflateSync } from 'node:zlib';
import { beat } from '../opencode/server.mjs';
import { SHARED } from '../player/sound.js';
import { createSheet, quarters } from '../opencode/src/blocks.js';
import { filled, held, stamp } from '../opencode/src/cut.js';
import { createGround, depths, messagesOf, pageOf, sidebarOf, under } from '../opencode/src/ground.js';
import { feedAll } from '../opencode/src/menu.js';
import { png } from '../opencode/src/png.js';
import { reuse, thrift } from '../opencode/src/reuse.js';
import { createGlide } from '../opencode/src/glide.js';
import { createSidebar } from '../opencode/src/sidebar.js';
import { createSlide, ride } from '../opencode/src/slide.js';
import { createShelf, nameOf } from '../opencode/src/shelf.js';
import { createSignals } from '../opencode/src/signals.js';
import { createSlots } from '../opencode/src/slots.js';
import { sign, straight, turned } from '../opencode/src/view.js';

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
test('fine blocks show all eight pixels of a cell', () => {
  const cell = bits =>
      quarters(
        [0, 1, 2, 3, 4, 5, 6, 7].map(i => (bits & (1 << i) ? RED : 0)),
        NIGHT,
        true,
      ),
    code = bits => cell(bits)[0].codePointAt(0);
  assert.equal(cell(0), null);
  assert.deepEqual(cell(255), ['█', RED, 0]);
  /* the first and the last of the octants, and some that Unicode had before */
  assert.deepEqual([4, 6, 7, 8, 254].map(code), [0x1cd00, 0x1cd01, 0x1cd02, 0x1cd03, 0x1cde5]);
  assert.deepEqual(
    [5, 15, 85, 192, 3].map(code),
    ['▘', '▀', '▌', '▂', '🮂'].map(c => c.codePointAt(0)),
  );
  assert.equal(new Set(Array.from({ length: 254 }, (_, i) => code(i + 1))).size, 254);
});
test('a picture takes only the cells that hold something', () => {
  /* a cell is 10 by 20, a pixel 5 by 5: 2 by 4 of them in a cell */
  const w = 12,
    px = new Uint32Array(w * 8),
    at = (x, y) => (px[y * w + x] = RED);
  at(0, 0);
  at(0, 5);
  at(9, 7);
  assert.deepEqual(held({ w, h: 8, px }, 5, [10, 20]), [
    [0, 0, 1, 2],
    [4, 1, 1, 1],
  ]);
  assert.deepEqual(held({ w, h: 8, px }, 5, [10, 20], 15)[0], [0, 0, 1, 1], 'it starts further down');
  at(2, 5);
  at(6, 5);
  assert.deepEqual(
    held({ w, h: 8, px }, 5, [10, 20]).map(q => q[2]),
    [1, 5],
    'one free cell in between is taken along, and never one of the next row',
  );
});
test('a picture is enlarged, and half steps are mixed', () => {
  const on = { w: 4, h: 4, px: new Uint32Array(16).fill(NIGHT) };
  stamp(on, { w: 1, h: 2, px: [RED, 0] }, 1, 1, 2);
  assert.deepEqual(
    [...on.px].map(v => +(v === RED)),
    [0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0],
  );
  const half = { w: 3, h: 1, px: new Uint32Array(3).fill(NIGHT) };
  stamp(half, { w: 2, h: 1, px: ['red', 0] }, 0, 0, 1.5, () => RED);
  assert.equal(half.px[0], RED);
  assert.equal(half.px[2], NIGHT);
  assert.ok(half.px[1] !== RED && half.px[1] !== NIGHT);
});
test('a sheet in halves and in quarters', () => {
  for (const small of [false, true]) {
    const sheet = createSheet({ straight: () => true, turned: () => null, ink: () => RED }),
      cells = [];
    sheet.clear(3, 2, small ? [2, 4] : [1, 2]);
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
test('letters built out of blocks are known', () => {
  const quarters = c => [filled(c, 0.2, 0.2), filled(c, 0.8, 0.2), filled(c, 0.2, 0.8), filled(c, 0.8, 0.8)].map(Number).join('');
  const all = {
    '█': '1111',
    '▀': '1100',
    '▄': '0011',
    '▌': '1010',
    '▐': '0101',
    '▖': '0010',
    '▘': '1000',
    '▚': '1001',
    '▟': '0111',
  };
  for (const [c, is] of Object.entries(all)) assert.equal(quarters(c.codePointAt(0)), is, c);
  assert.equal(filled('a'.codePointAt(0), 0, 0), null);
});
test('no picture goes across the edge of the sidebar', () => {
  const px = new Uint32Array(8 * 2).fill(1);
  assert.deepEqual(held({ w: 8, h: 2, px }, 1, [1, 1], 0, 5), [
    [0, 0, 5, 2],
    [5, 0, 3, 2],
  ]);
  assert.deepEqual(held({ w: 8, h: 2, px }, 1, [1, 1]), [[0, 0, 8, 2]]);
});
test('the places in the terminal are found in what OpenCode draws', () => {
  const box = (at, o = {}, ...kids) => {
    const [x, y, width, height] = at,
      b = { x, y, width, height, visible: true, getChildren: () => kids, ...o };
    if (o.grey) b.backgroundColor = { toInts: () => [20, 20, 20, 255] };
    for (const k of kids) k.parent = b;
    return b;
  };
  const host = box([2, 37, 114, 1]),
    foot = box([120, 42, 38, 1]),
    asked = box([2, 2, 114, 3], { grey: true }),
    list = box(
      [2, 1, 114, 35],
      { overflow: 'hidden' },
      box([2, 2, 114, 40], {}, box([2, 2, 114, 3], { id: 'msg_1' }, asked), box([2, 6, 114, 3], { id: 'msg_2' })),
    ),
    bar = box([118, 1, 42, 43], { grey: true }, foot);
  box(
    [0, 0, 160, 44],
    { grey: true },
    box([0, 0, 160, 1]),
    box([0, 1, 160, 43], {}, box([0, 1, 118, 43], {}, list, box([2, 37, 114, 6], {}, host)), bar),
  );
  assert.deepEqual(pageOf(host, 160, 44), { x: 0, y: 1, w: 160, h: 43 });
  assert.equal(messagesOf(host).list, list);
  assert.deepEqual(messagesOf(host).cards, [asked], 'an answer has no edge to stand on');
  assert.equal(sidebarOf(foot), bar);
  const page = { x: 0, y: 1, w: 160, h: 43 },
    ground = createGround({ size: () => [3, 5], page: () => page });
  assert.equal(ground.of(asked), ground.of(asked), 'the same one every time');
  assert.equal(ground.of(asked).getBoundingClientRect().top, 5);
  asked.y = 12;
  assert.equal(ground.of(asked).getBoundingClientRect().top, 55, 'it scrolled');
});
test('the three dots are in the middle of their button', () => {
  for (const size of [9, 14, 19, 24]) {
    const sheet = createSheet({ straight: () => true, turned: () => null, ink: () => RED });
    sheet.clear(20, 10, [2, 4]);
    sheet.scene([{ kind: 'dots', x: 5, y: 5, size }], true);
    const { px, w } = sheet.painted,
      at = [];
    px.forEach((v, i) => v && at.push([i % w, Math.floor(i / w), v]));
    const [xs, ys] = [at.map(a => a[0]), at.map(a => a[1])],
      [x, y] = [Math.min(...xs) + Math.max(...xs), Math.min(...ys) + Math.max(...ys)];
    assert.ok(at.length > 60);
    for (const [i, j, v] of at) {
      assert.equal(px[j * w + x - i], v, `${size}: the same left and right`);
      assert.equal(px[(y - j) * w + i], v, `${size}: the same above and below`);
    }
  }
});
test('they glide in steps smaller than a drawn pixel', () => {
  const sheet = createSheet({ straight, turned, ink: () => RED }),
    e = { width: 2, height: 1, px: Uint32Array.from([RED, BLUE]) };
  e.whole = e.px;
  const at = (x, steps) => {
    sheet.clear(4, 1, [2, 4], steps);
    sheet.scene([{ kind: 'picture', e, m: [1, 0, 0, 1, x, 1], w: 2, h: 1, o: 1 }], true);
    const { px, w, rows } = sheet.painted;
    return [px.findIndex(Boolean) % w, px.filter(v => v === RED).length, rows];
  };
  assert.deepEqual(at(1, 3), [3, 9, [3, 6]], 'three by three on the screen');
  assert.deepEqual(at(4 / 3, 3), [4, 9, [3, 6]], 'one third further');
  assert.deepEqual(at(4 / 3, 1), [1, 1, [1, 2]], 'and in whole ones where there is nothing finer');
  const scene = x => [{ kind: 'picture', e, m: [1, 0, 0, 1, x, 1], w: 2, h: 1, o: 1 }];
  assert.equal(sign(scene(1), 3), sign(scene(1.1), 3), 'nothing to be seen');
  assert.notEqual(sign(scene(1), 3), sign(scene(4 / 3), 3));
  const was = sign(scene(1), 3);
  e.px = e.whole = Uint32Array.from([BLUE, RED]);
  assert.notEqual(sign(scene(1), 3), was, 'another picture');
});
test('nobody stands at the edge of the window', () => {
  const page = { x: 0, y: 1, w: 120, h: 29 },
    ground = createGround({ size: () => [2, 4], page: () => page, edge: 5 });
  assert.deepEqual(ground.element(() => ({ x: 2, y: 22, w: 90, h: 3 })).pad, [6, 0]);
  assert.equal(ground.element(() => null).pad, null);
});
test('in the sidebar they stand on what comes next', () => {
  const host = { y: 40, height: 1 },
    flat = { height: 0, parent: null },
    card = { y: 34, height: 6 };
  host.parent = flat;
  flat.parent = { height: 9, getChildren: () => [flat, { y: 30, height: 3, visible: false }, card] };
  assert.equal(under(host), 34);
  flat.parent.getChildren = () => [flat];
  assert.equal(under(host), 40);
});
test('feeding everybody gives each what there is most of', () => {
  const eaten = [],
    pack = { foods: [{ id: 'a' }, { id: 'b' }] },
    s = {
      settings: { pets: ['one', 'two'] },
      save: { pets: { one: { snacks: { a: 1, b: 3 } }, two: { snacks: {} } } },
      pack: () => pack,
      pet: id => ({ feed: f => eaten.push([id, f.id ?? f]) }),
      feed: (id, f) => eaten.push([id, f.id ?? f]),
    };
  feedAll(s);
  assert.deepEqual(eaten, [['one', 'b']]);
});
test('whoever falls in the terminal lands where you can see it', () => {
  const page = { x: 0, y: 1, w: 160, h: 43 };
  assert.deepEqual(
    depths(page, { x: 45, y: 22, w: 75 }, null, 20),
    [
      { x: 0, y: 44, w: 45 },
      { x: 45, y: 22, w: 75 },
      { x: 120, y: 44, w: 40 },
    ],
    'beside the box at the start, down to the bottom',
  );
  assert.deepEqual(
    depths(page, { x: 2, y: 37, w: 114 }, { x: 118, y: 42 }, 20),
    [
      { x: 0, y: 37, w: 118 },
      { x: 118, y: 42, w: 42 },
    ],
    'in a session, on the box or in the sidebar',
  );
});
test('who is here is always listed in the same order', async () => {
  const list = async pets => {
    const kept = { save: { met: ['cobble', 'rollo', 'gus'] }, settings: { pets } },
      say = { w: 800, h: 300, dpr: 2, state: { state: 'idle', helpers: [], waiting: null }, moments: [], panel: { pet: '' } };
    for (let i = 0; i < 20; i++) {
      const x = beat({ window: pets.join(), kept, ...say });
      if (x.menu) return x.menu.all;
      await new Promise(r => setTimeout(r, 30));
    }
  };
  const all = await list(['gus', 'rollo']);
  assert.ok(all.length >= 7, 'those who are out as well');
  assert.deepEqual(await list(['rollo']), all);
  assert.deepEqual(await list(['cobble', 'gus', 'rollo']), all);
});
test('they go beside the message box, and wake up when somebody is back', async () => {
  const ids = ['cobble', 'rollo', 'gus'],
    { createPlay, packs } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
    /* saved before there was more than the message box */
    settings = { pets: ids, places: ['box'], knows: ['box', 'floor'], sound: true },
    play = createPlay({ kept: { save: { met: ids }, settings } }),
    land = { box: [150, 850, 500], beside: [[0, 150, 600], [850, 1000, 600]], top: [0, 1000, 0] }, // prettier-ignore
    heard = [],
    sent = [],
    beats = async (n, more = {}) => {
      for (let i = 0; i < n; i++) {
        const x = play.beat({ w: 1000, h: 600, dpr: 2, land, state: { state: 'idle', helpers: [], waiting: null }, ...more });
        for (const [, , file] of Object.values(x.pictures || {})) sent.push(file);
        if (x.sound && play.stage.arriving) heard.push(x.sound.k);
        await new Promise(r => setTimeout(r, 25));
      }
    };
  await beats(60);
  const { world } = play.stage.store;
  assert.deepEqual(world.settings.places, ['box', 'beside', 'ceiling']);
  const at = Object.groupBy(world.surfaces(), s => s.place);
  assert.deepEqual(at.beside.map(s => [s.x0, s.x1, s.y]), [[0, 150, 600], [850, 1000, 600]]); // prettier-ignore
  assert.equal(at.box[0].y, 500);
  assert.ok(at.ceiling[0].hang);
  assert.ok(heard.length && heard.every(k => packs.some(p => k === `${p.id} ${p.sounds.hello}`)), `their hellos: ${heard}`);
  for (const p of world.pets) p.sleep();
  await beats(4);
  assert.ok(world.pets.some(p => p.asleep));
  /* one goes to bed first, and is still on the way when somebody comes back */
  const random = Math.random;
  Math.random = () => 0.1;
  world.pets[0].sleep();
  await beats(3);
  Math.random = random;
  assert.ok(world.pets[0].busy === 'sleep' && !world.pets[0].asleep);
  await beats(1, { awake: true });
  await beats(110);
  assert.ok(!world.pets.some(p => p.busy === 'sleep'));
  /* something in the message box changed: they look at the box */
  await beats(1, { typed: true });
  const { company } = world;
  assert.ok(performance.now() - company.last < 500);
  assert.deepEqual([company.place.x0, company.place.x1, company.place.y0], [at.box[0].x0, at.box[0].x1, 500]);
  assert.ok(sent.length > 20);
  assert.equal(new Set(sent).size, sent.length, 'each picture goes over once');
  play.stop();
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

/* An app whose pictures are decoded after a while, and drawn only a while after that */
const app = (decode = 20) => {
  Uint8Array.fromBase64 ||= s => new Uint8Array(Buffer.from(s, 'base64')); // the app has it, an older Node hasn't
  let t = 1000,
    ids = 0;
  const loaded = new Map(),
    painted = new Map(),
    drawn = [], // everything it was told to draw, as [id, how clear]
    shelf = createShelf(
      {
        FromEncoded: () => (loaded.set(++ids, t + decode), ids),
        State: id => ({ status: t >= loaded.get(id) ? 'loaded' : 'loading' }),
        Release: id => (loaded.delete(id), painted.delete(id)),
      },
      () => t,
    );
  const file = n => ({ [n]: [10, 10, 'AAAA'] });
  /* draws picture n and gives what is really seen of it, as [id, place] */
  const look = (n, place) => {
    t += 28;
    return shelf.show('gus', n, place).flatMap(([id, at, opacity]) => {
      drawn.push([id, opacity]);
      if (!painted.has(id) && t >= loaded.get(id)) painted.set(id, t + 38);
      return opacity === 1 && t >= painted.get(id) ? [[id, at]] : [];
    });
  };
  return { shelf, file, look, drawn };
};

test('a mascot gets on without waiting for its next picture', () => {
  const { shelf, file, look } = app(600);
  shelf.take({ ...file(1), ...file(2) });
  for (let i = 0; i < 40; i++) look(1, [100, 50, 20, 20]);
  /* the next one is on its way, and wider: the old one goes along, with its feet where they belong */
  assert.deepEqual(look(2, [110, 40, 30, 30]), [[1, [115, 50, 20, 20]]]);
  assert.deepEqual(look(2, [900, 40, 30, 30]), [[1, [100, 50, 20, 20]]], 'nobody walks that far in one go');
});

test('new clothes whose size nobody knows yet leave the old picture where it is', () => {
  const { shelf, file, look } = app();
  shelf.take(file(1));
  for (let i = 0; i < 10; i++) look(1, [20, 20]);
  assert.deepEqual(look('santa', null), [[1, [20, 20]]]);
  shelf.take(file('2:santa'));
  let seen;
  for (let i = 0; i < 10; i++) seen = look('2:santa', [30, 30]);
  assert.deepEqual(seen, [[2, [30, 30]]]);
});

test('between two beats they are seen on the way', () => {
  let t = 1000;
  const glide = createGlide(() => t);
  for (const x of [0, 0, 0]) (glide.news([['gus', x, 5]]), (t += 33));
  assert.ok(!glide.moving);
  glide.news([['gus', 10, 5]]);
  assert.ok(glide.moving);
  assert.deepEqual(glide.behind('gus'), [-10, 0]);
  t += 16;
  const [x] = glide.behind('gus');
  assert.ok(x > -6 && x < -4, `${x}`);
  t += 40;
  assert.deepEqual(glide.behind('gus'), [0, 0]);
  glide.news([['gus', 500, 5]]);
  assert.deepEqual(glide.behind('gus'), [0, 0], 'a jump is no walk');
});

test('the app hears whom the pointer carries, and Rollo hangs where he is put', async () => {
  const ids = ['rollo', 'gus'],
    { createPlay } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
    settings = { pets: ids, places: ['box', 'ceiling'], knows: ['box', 'beside', 'ceiling', 'floor'], sound: false },
    play = createPlay({ kept: { save: { met: ids }, settings } }),
    land = { box: [0, 1000, 500], beside: [], top: [0, 1000, 60] };
  let last = {},
    things = [];
  const beats = async (n, events = []) => {
    for (let i = 0; i < n; i++) {
      last = play.beat({
        w: 1000,
        h: 500,
        dpr: 2,
        land,
        state: { state: 'idle', helpers: [], waiting: null },
        events: i ? [] : events,
      });
      if (last.things) things = last.things;
      await new Promise(r => setTimeout(r, 20));
    }
  };
  await beats(80);
  const { world } = play.stage.store,
    rollo = world.pets.find(p => p.id === 'rollo');
  /* above the edge, far above it, and well under it */
  for (const y of [70, 0, 150]) {
    rollo.go(async () => rollo.loop(rollo.idle()));
    if (rollo.side) Object.assign(rollo, { side: 0, x: 500 }); // it may still be looking round the corner
    await beats(2);
    const [x0, y0] = [rollo.x, rollo.y + (rollo.roof ? 30 : -20)];
    await beats(3, [['move', x0, y0, 0], ['down', x0, y0, 0], ['move', x0 + 10, y0, 0], ['move', 500, y, 0]]); // prettier-ignore
    assert.ok(rollo.held);
    const [from, to] = last.carry,
      before = things[from];
    assert.ok(to > from);
    await beats(2, [['move', 540, y, 0]]);
    assert.equal(things[last.carry[0]][3] - before[3], 40, 'it is where the pointer is');
    await beats(60, [['up', 540, y, 0]]);
    assert.equal(last.carry, undefined);
    assert.ok(rollo.roof && rollo.ground.hang, `dropped at ${y}`);
  }
  play.stop();
});

test('a mascot never blinks away while its next picture is on the way', () => {
  const { shelf, file, look } = app(),
    seen = [];
  for (let i = 0; i < 90; i++) {
    const n = 1 + Math.floor(i / 2); // quicker than a picture gets there
    shelf.take(file(n));
    seen.push(look(n, [n]));
  }
  const first = seen.findIndex(l => l.length);
  assert.ok(first > 0 && first < 8, `the first after ${first}`);
  for (const l of seen.slice(first)) assert.equal(l.length, 1);
  assert.ok(new Set(seen.flat().map(l => l[0])).size > 30, 'and it still moves');
  /* each lies where it belongs, also when somebody else is next */
  for (const [id, [n]] of seen.flat()) assert.equal(id, n);
});

test('a mascot keeps moving while its pictures take long to load', () => {
  const { shelf, file, look } = app(600),
    seen = [];
  for (let i = 0; i < 200; i++) {
    const n = 1 + Math.floor(i / 2);
    shelf.take(file(n));
    seen.push(look(n, [n]).map(l => l[0])[0]);
  }
  let since = 0,
    longest = 0;
  seen.slice(30).forEach((n, i, l) => {
    if (n !== l[i - 1]) since = i;
    longest = Math.max(longest, i - since);
  });
  assert.ok(longest * 28 < 1000, `stood still for ${longest * 28} ms`);
});

test('a picture that comes back after a while is painted unseen first', () => {
  const { shelf, file, look } = app();
  shelf.take(file(1));
  shelf.take(file(2));
  for (let i = 0; i < 9; i++) look(1, [1]);
  assert.equal(look(2, [2]).length, 1);
  for (let i = 0; i < 9; i++) look(2, [2]);
  /* the app forgot what the first looks like, so the second stays until the first is there again */
  const back = shelf.show('gus', 1, [1]);
  assert.deepEqual(
    back.map(([, [n], opacity]) => [n, opacity]),
    [
      [2, 1],
      [1, 0.01],
    ],
  );
});

test('what the app draws of a picture never changes how clear it is, for it would fade that', () => {
  const { shelf, file, look, drawn } = app(),
    clear = {};
  for (let i = 0; i < 90; i++) {
    const n = 1 + Math.floor(i / 30);
    shelf.take(file(n));
    look(n, [n]);
  }
  for (const [image, seen] of drawn) assert.equal((clear[nameOf(image, seen)] ??= seen), seen);
  assert.equal(Object.values(clear).filter(o => o === 1).length, 3, 'all three were seen');
});

test('a place of the app is gone only when it misses something new', () => {
  let t = 0;
  const slots = createSlots(() => t);
  slots.drew('box');
  t = 60000;
  slots.all();
  assert.ok(slots.has('box'), "nothing new, so it needn't be drawn");
  slots.news();
  t += 900;
  assert.ok(slots.has('box'), 'the window is hidden, so nothing is drawn');
  slots.all();
  slots.drew('box');
  slots.news();
  t += 200;
  slots.all();
  assert.ok(slots.has('box'));
  t += 300;
  slots.all();
  assert.ok(!slots.has('box'), 'the window is drawn again and again without it');
});
test('with sounds off, at no volume or in quiet mode the app gets no sound, also not when they jump to the ceiling and back', async () => {
  const { createPlay } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
    settings = { pets: ['rollo'], places: ['box'], knows: ['box', 'floor'], sound: true, volume: 5 },
    play = createPlay({ kept: { save: { met: ['rollo'] }, settings } }),
    land = { box: [150, 850, 500], beside: [[0, 150, 600], [850, 1000, 600]], top: [0, 1000, 0] }, // prettier-ignore
    beats = async n => {
      const heard = [];
      for (let i = 0; i < n; i++) {
        const x = play.beat({
          w: 1000,
          h: 600,
          dpr: 2,
          land,
          focused: true,
          state: { state: 'idle', helpers: [], waiting: null },
        });
        if (x?.sound?.k) heard.push(x.sound.k);
        await new Promise(r => setTimeout(r, 20));
      }
      return heard;
    };
  await beats(120);
  const { store } = play.stage,
    { world } = store,
    { sounds } = world,
    rollo = world.pets[0],
    trip = async asked => {
      const heard = [];
      for (const place of ['ceiling', 'box']) {
        rollo.go(() =>
          rollo.jump(
            world.surfaces().find(s => s.place === place),
            400,
          ),
        );
        rollo.asked = asked;
        heard.push(...(await beats(55)));
      }
      return heard;
    };
  assert.ok((await trip(true)).length, 'with sounds on you hear him jump');
  for (const [what, change, back] of [
    ['off', { sound: false }, { sound: true }],
    ['no volume', { volume: 0 }, { volume: 5 }],
    ['quiet', { quiet: 'calm' }, { quiet: 'off' }],
  ]) {
    store.set(change);
    await beats(8); // what was made before that is still on its way, one with each beat
    const heard = await trip(what !== 'off');
    for (const name of [...Object.keys(SHARED), ...Object.keys(rollo.pack.sounds.make)]) {
      sounds.cue(rollo, name);
      sounds.effect(name, { by: rollo, asked: true });
      sounds.score(name, { asked: true });
    }
    store.hello('rollo');
    heard.push(...(await beats(3)));
    assert.deepEqual(heard, [], what);
    store.set(back);
    await beats(15);
  }
  play.stop();
});

test('a mascot that opens the panel between two beats is heard with the next one', () => {
  const { createPlay } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
    play = createPlay({ kept: { save: { met: ['rollo'] }, settings: { pets: ['rollo'] } } }),
    beat = () => play.beat({ w: 1000, h: 600, dpr: 2, focused: true, state: { state: 'idle', helpers: [], waiting: null } });
  beat();
  play.stage.store.world.onPanel('rollo', 'care');
  assert.deepEqual(beat().open, ['rollo', 'care']);
  assert.equal(beat().open, undefined);
  play.stop();
});

test('they come and go at the edge of the window, never at the one of the message box', async () => {
  const { createPlay } = createRequire(import.meta.url)('../opencode/packs/stage.cjs'),
    ids = ['rollo', 'gus'], // one that walks and one that flies
    settings = {
      pets: ids,
      places: ['box', 'beside'],
      knows: ['box', 'beside', 'ceiling', 'floor'],
      wander: 'none',
      sound: false,
    };
  const sides = (a, b) => [[0, a, 700], [b, 1000, 700]]; // prettier-ignore
  const lands = {
    'a small window': { box: [12, 988, 600], gaps: sides(12, 988) },
    'a little room beside it': { box: [50, 950, 600], gaps: sides(50, 950) },
    'before the first message': { box: [100, 900, 300], gaps: sides(100, 900) },
    'a large window': { box: [200, 800, 600], beside: sides(200, 800) },
    'a narrow page and the side panel': { box: [12, 588, 600], gaps: [[0, 12, 700]], beside: [[588, 1000, 700]] },
  };
  /* they share one clock: a beat of one land moves all of them on, so all of them are looked at after each */
  const looks = new Set();
  let lag = 0,
    before = performance.now();
  await Promise.all(
    Object.entries(lands).map(async ([name, land]) => {
      const play = createPlay({ kept: { save: { met: ids }, settings } });
      const beats = async (done, most = 700) => {
        for (let i = 0; i < most; i++) {
          const t = performance.now();
          lag = Math.min(50, t - before); // no step is longer than that
          before = t;
          play.beat({ w: 1000, h: 700, dpr: 2, land, state: { state: 'idle', helpers: [], waiting: null } });
          for (const look of looks) look();
          if (done()) return;
          await new Promise(r => setTimeout(r, 15));
        }
        assert.fail(`${name}: that took too long`);
      };
      let start = 0;
      await beats(() => ++start > 10);
      const { world } = play.stage.store,
        places = world.surfaces().filter(s => s.place === 'box' || s.place === 'beside');
      assert.equal(places.length, 1 + (land.beside?.length || 0));
      /* nothing else comes in between */
      const go = world.pets.map(p => p.go.bind(p));
      for (const p of world.pets) p.go = async () => {};
      /* less than a step of it is still to be seen; on a busy machine the steps are longer */
      const seen = q => {
        const step = 14 * Math.max(1, lag / 12);
        return q.x + q.half > step && q.x - q.half < 1000 - step && q.y - q.high < 700 - step;
      };
      for (const place of land.beside ? ['box', 'beside'] : ['box']) {
        const at = world.pets.map(() => []),
          last = [];
        world.pets.forEach((p, i) =>
          go[i](async () => {
            const l = places.filter(s => s.place === place),
              s = l[i] || l[0],
              [a, b] = p.range(s);
            Object.assign(p, { air: false, side: 0, sink: 0, gone: false, on: s.key, y: s.y });
            /* one at each end of the box, and beside it nearer to the box, where it is no way out */
            p.x = place === 'box' ? [a, b][i] : (s.x0 + s.x1) / 2 + [5, -5][i];
            await p.exit();
            at[i].push(seen(last[i]) && `gone at ${last[i].x}, ${last[i].y}`);
            p.enter();
            at[i].push(seen(p) && `back at ${p.x}, ${p.y}`);
          }, 'test'),
        );
        const look = () =>
          world.pets.forEach((p, i) => {
            if (!p.gone) last[i] = { x: p.x, y: p.y, half: p.half, high: p.high };
          });
        looks.add(look);
        await beats(() => at.every(l => l.length > 1));
        looks.delete(look);
        assert.deepEqual(at.flat(), [false, false, false, false], `${name}: ${place}`);
      }
      play.stop();
    }),
  );
});

test('while the side panel slides they stay where they are on the message box and beside it', () => {
  let t = 1000;
  const slide = createSlide(() => t);
  assert.equal(slide.to(0, 'a'), 0);
  assert.equal(slide.on, false, 'nothing moves at first');
  assert.equal(slide.to(400, 'a'), 0, 'it starts where it was');
  const seen = [];
  for (; t < 1700; t += 16) seen.push(slide.to(400, 'a'));
  assert.ok(
    seen.every((x, i) => !i || x > seen[i - 1]),
    'and goes one way',
  );
  assert.ok(seen.at(-1) > 399.9 && !slide.on, 'until it is there');
  slide.to(0, 'a');
  t += 50;
  const half = slide.to(0, 'a');
  assert.ok(half > 100 && half < 390);
  assert.equal(slide.to(400, 'a'), half, 'it turns round where it is');
  assert.equal(slide.to(0, 'b'), 0, 'another session is there at once');

  const wide = { left: 300, right: 1000, w: 1300 },
    narrow = { left: 12, right: 512, w: 1300 },
    at = (was, is, x, w) => {
      const [share, off] = ride(was, is, x, w);
      return is.left + share * (is.right - is.left) + off;
    };
  assert.equal(at(wide, narrow, 625, 50), 237, 'in the middle of the box');
  assert.equal(at(wide, narrow, 300, 0), 12, 'at its end');
  assert.equal(at(wide, narrow, 125, 50), -19, 'halfway in the room beside it');
  assert.equal(at(narrow, wide, at(wide, narrow, 1100, 60), 60), 1100, 'there and back');
  for (const x of [0, 150, 299, 301, 999, 1200])
    assert.equal(Math.round(at(wide, wide, x, 40)), x, 'nothing slides, nothing moves');
});

test('a shut sidebar is no sidebar, though the app draws what is in it', () => {
  const at = (look, window, side, more) => look({ window, side, drawn: true, like: 'a', ...more });
  let look = createSidebar();
  assert.equal(at(look, 1500, 876), 0, 'shut from the start');
  assert.equal(at(look, 1500, 636), 240, 'it opens');
  assert.equal(at(look, 1500, 636, { drawn: false }), 0, 'the tabs are at the top');
  look = createSidebar();
  assert.equal(at(look, 1500, 636), 240, 'open from the start');
  assert.equal(at(look, 1500, 876), 0, 'it shuts');
  /* a chat somebody dragged wider */
  look = createSidebar();
  assert.equal(at(look, 1920, 1056), 240);
  assert.equal(at(look, 1920, 1024), 240, 'the chat is being dragged');
  assert.equal(at(look, 1920, 903), 240);
  assert.equal(at(look, 1920, 1143), 0, 'and the sidebar shuts');
  assert.equal(at(look, 1920, 843), 300, 'and opens again, wider');
  assert.equal(at(look, 1920, 1000, { like: 'b' }), 300, 'another session has another chat');
  assert.equal(at(look, 700, 100), 0, 'no room for one');
  assert.equal(at(createSidebar(), 1200, 480), 240, 'nobody can tell in a narrow window');
});

test('in a small window the sidebar is known from the first look', () => {
  /* as the app shares out what is left beside the sidebar. The chat gets less of it once somebody dragged it */
  const side = (window, bar, dragged) => {
    const room = window - bar - 24,
      least = dragged ? 400 : 450;
    if (room < least + 320) return (room * 320) / (least + 320);
    return room - Math.min(600, Math.max(least, room - (dragged ? 320 : 480)));
  };
  const look = (window, bar, dragged, sidebar = createSidebar()) =>
    sidebar({ window, side: side(window, bar, dragged), drawn: true, like: 'a' });
  for (const window of [768, 775, 850, 930]) {
    assert.equal(look(window, 0), 0, `${window}, shut`);
    assert.equal(look(window, 240), 240, `${window}, open`);
  }
  for (const window of [768, 850, 930]) assert.equal(look(window, 0, true), 0, `a dragged chat, ${window}, shut`);
  for (const window of [768, 800, 900]) assert.equal(look(window, 240, true), 240, `a dragged chat, ${window}, open`);
  /* a sidebar somebody made wider keeps its width in a smaller window */
  const sidebar = createSidebar();
  assert.equal(look(1500, 300, false, sidebar), 300);
  assert.equal(look(900, 300, true, sidebar), 300);
  /* another size of the window, and for a moment still the old side panel */
  for (const [from, to] of [
    [1500, 768],
    [768, 1500],
  ])
    for (const bar of [0, 240]) {
      const sidebar = createSidebar(),
        at = (window, side) => sidebar({ window, side, drawn: true, like: 'a' });
      at(from, side(from, bar, true));
      at(to, side(from, bar, true));
      assert.equal(at(to, side(to, bar, true)), bar, `from ${from} to ${to}, ${bar}`);
    }
});

test('a side panel that gave way to the chat still tells whether there is a sidebar', () => {
  const at = (look, window, side, more) => look({ window, side, drawn: true, like: 'a', ...more });
  let look = createSidebar();
  assert.equal(at(look, 1280, 656), 0, 'shut');
  assert.equal(at(look, 1280, 480), 240, 'it opens, and the panel gives way by less than that');
  assert.equal(at(look, 1280, 656), 0, 'and shuts');
  assert.equal(at(createSidebar(), 1100, 480), 0, 'shut from the start');
  look = createSidebar();
  assert.equal(at(look, 1500, 576), 300, 'a wider one');
  assert.equal(at(look, 1280, 480), 300, 'in a smaller window');
});

test('beside a chat dragged as wide as it goes the sidebar is a guess, until the pointer tells', () => {
  /* as measured in the app: the side panel stays at 320, whether the sidebar is open or shut */
  const look = createSidebar(),
    at = (window, side, bar) => look({ window, side, drawn: true, like: 'a', bar });
  assert.equal(at(1280, 320), 240, 'not 486');
  assert.equal(look.sure(), false);
  assert.equal(at(1280, 320, 0), 0, 'the message box is too wide for one');
  assert.equal(at(1280, 320), 0);
  assert.equal(look.sure(), false, 'it can open and nobody hears of it');
  assert.equal(at(1280, 320, 240), 240);
  assert.equal(at(1280, 320), 240);
  assert.equal(at(1500, 636), 240);
  assert.equal(look.sure(), true);
});

test('the pointer tells how wide the sidebar is, whatever was guessed', () => {
  /* somebody dragged the chat to 536 */
  const look = createSidebar(),
    at = (side, bar) => look({ window: 1280, side, drawn: true, like: 'a', bar });
  at(720);
  assert.equal(at(720, 0), 0, 'there is none');
  assert.equal(at(720), 0, 'and it stays that way');
  assert.equal(at(480), 240, 'it opens');
  assert.equal(at(420, 300), 300, 'one that is wider');
  assert.equal(at(420), 300);
});

test('a drawing is used again wherever they stand, unless it asks how much room there is', () => {
  let drawn = 0;
  const pack = reuse({
      id: 'one',
      anims: { walk: {}, speak: {} },
      moves: { walk: { id: 'walk' } },
      intro: () => 0,
      outro: () => 0,
      total: (id, n = 1) => 12 * n,
      draw: (id, f, { room }) => [++drawn, id, f, id === 'speak' ? room[0] : 0],
    }),
    at = (id, f, left) => pack.draw(id, f, { cycles: 1e6, room: [left, 100, 50] });
  thrift.turn(1);
  const first = at('walk', 3, 10);
  assert.equal(at('walk', 3, 11), first, 'a step further');
  assert.equal(at('walk', 15, 12), first, 'the next round of a walk');
  assert.equal(drawn, 1);
  assert.equal(at('speak', 3, 10)[3], 10);
  assert.equal(at('speak', 3, 40)[3], 40, 'this one depends on the room');
  assert.equal(at('speak', 3, 10)[3], 10);
  assert.equal(drawn, 3);
});
test('the last in line has new pictures too, and whoever walks has one for every step', () => {
  const slow = id =>
      reuse({
        id,
        anims: { idle: {}, walk: {} },
        moves: { walk: { id: 'walk' } },
        intro: () => 0,
        outro: () => 0,
        total: (_, n = 1) => 1000 * n,
        draw(_, f) {
          for (const t = performance.now() + 5; performance.now() < t;);
          return [f];
        },
      }),
    all = ['a', 'b', 'c', 'd', 'e'].map(slow),
    seen = { last: new Set(), walk: new Set() };
  for (let f = 0; f < 30; f++) {
    thrift.turn(all.length);
    all.forEach((p, i) => {
      const px = p.draw(i === 3 ? 'walk' : 'idle', f, { cycles: 1e6 });
      if (i === 3) seen.walk.add(px[0]);
      if (i === 4) seen.last.add(px[0]);
    });
  }
  assert.equal(seen.walk.size, 30);
  assert.ok(seen.last.size > 5, `${seen.last.size} pictures of 30`);
});
