/* The desktop app: which edges and screens there are for them, and what it remembers. Without Windows. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { filling, name, survey } from '../desktop/main/places.js';
import { thief } from '../desktop/main/thief.js';
import { choose, cleanOwn, staysOff } from '../desktop/main/files.js';

const screen = (id, x0, y0, x1, y1, bar = 48) => ({ id, x0, y0, x1, y1, work: { x0, y0, x1, y1: y1 - bar } }),
  main = screen('main', 0, 0, 1920, 1080),
  side = screen('side', 1920, -200, 3200, 824, 0);
const win = (id, x0, y0, x1, y1, more) => ({ id, app: `${id}.exe`, x0, y0, x1, y1, ...more });
const spans = l => l.map(e => [e.win, e.x0, e.x1]);

test('a window behind another only has the edge you can see', () => {
  const { edges } = survey({ windows: [win('front', 500, 200, 900, 800), win('back', 300, 400, 1200, 900)], screens: [main] });
  assert.deepEqual(spans(edges), [
    ['front', 500, 900],
    ['back', 300, 500],
    ['back', 900, 1200],
  ]);
  assert.deepEqual(edges[1].all, [300, 1200]);
});

test('no edge at the very top, right above the taskbar, or too short to stand on', () => {
  const at = (x0, y0, x1) => survey({ windows: [win('a', x0, y0, x1, y0 + 400)], screens: [main] }).edges.length;
  assert.equal(at(100, 0, 900), 0);
  assert.equal(at(100, 1015, 900), 0);
  assert.equal(at(100, 300, 150), 0);
  assert.equal(at(100, 300, 900), 1);
  assert.equal(at(-300, 300, 40), 0, 'only a corner of it is on the screen');
});

test('a window over two screens has one edge, and a floor is above the taskbar of its screen', () => {
  const s = survey({ windows: [win('a', 1500, 300, 2500, 700)], screens: [main, side] });
  assert.deepEqual(spans(s.edges), [['a', 1500, 2500]]);
  assert.deepEqual(
    s.floors.map(f => f.y),
    [1032, 824],
  );
  assert.deepEqual(
    s.ceilings.map(f => f.y),
    [0, -200],
  );
});

test('a game takes its screen, a maximised window doesn’t', () => {
  const game = win('game', 0, 0, 1920, 1080),
    s = survey({ windows: [game, win('b', 2000, 200, 2600, 600)], screens: [main, side] });
  assert.deepEqual(
    s.free.map(m => m.id),
    ['side'],
  );
  assert.equal(s.full, true);
  assert.equal(survey({ windows: [{ ...game, maximised: true }], screens: [main] }).free.length, 1);
  assert.equal(survey({ windows: [game], screens: [main] }).free.length, 0);
  assert.equal(filling([win('note', 100, 100, 500, 500), game], main)?.id, 'game', 'a small window over a film changes nothing');
  assert.equal(filling([win('big', 100, 0, 1900, 1000), game], main), null, 'a large one over it does');
  assert.equal(filling([{ ...game, glass: true }], main), null);
});

test('nobody stands on, or in front of, a program that is to be left alone', () => {
  const stayOff = x => x === 'chat.exe',
    chat = win('chat', 400, 300, 1000, 1032),
    s = survey({ windows: [chat, win('b', 200, 700, 1500, 1000)], screens: [main], stayOff });
  assert.deepEqual(spans(s.edges), [
    ['b', 200, 400],
    ['b', 1000, 1500],
  ]);
  assert.deepEqual(
    s.floors.map(f => [f.x0, f.x1]),
    [
      [0, 400],
      [1000, 1920],
    ],
  );
  /* somebody on the window in front would stand in front of what is behind it */
  const front = survey({ windows: [win('b', 200, 700, 1500, 1000), chat], screens: [main], stayOff });
  assert.deepEqual(spans(front.edges), [
    ['b', 200, 400],
    ['b', 1000, 1500],
  ]);
  assert.equal(front.floors.length, 2, 'below b it shows again');
  /* it fills the screen: there is no place left on it */
  const full = survey({ windows: [win('chat', 0, 0, 1920, 1032, { maximised: true })], screens: [main, side], stayOff });
  assert.deepEqual(
    full.free.map(m => m.id),
    ['side'],
  );
  assert.equal(full.full, false);
});

test('a screen you switched off is left alone', () => {
  const s = survey({ windows: [win('a', 100, 300, 900, 700)], screens: [main, side], closed: ['main'] });
  assert.deepEqual([s.floors.length, s.edges.length, s.free.length], [1, 0, 1]);
});

test('at 150% everything is larger, distances too', () => {
  const at = scale => survey({ windows: [win('a', 100, 50, 900, 700)], screens: [main], scale }).edges.length;
  assert.equal(at(1), 1);
  assert.equal(at(1.5), 0);
});

test('an edge keeps its name when the window moves or is covered in part', () => {
  let n = 0;
  const next = () => `e${++n}`,
    look = (windows, was) => name(survey({ windows, screens: [main] }).edges, was, next),
    a = look([win('a', 100, 300, 900, 700)], []),
    moved = look([win('a', 700, 400, 1500, 800)], a),
    cover = look([win('b', 1000, 350, 1200, 900), win('a', 700, 400, 1500, 800)], moved);
  assert.equal(moved[0].key, a[0].key);
  const parts = cover.filter(e => e.win === 'a');
  assert.equal(parts.length, 2);
  assert.equal(parts.filter(e => e.key === a[0].key).length, 1);
  assert.equal(new Set(cover.map(e => e.key)).size, cover.length);
});

test('the choice for a program, and DeepSeek Harness left alone until you say otherwise', () => {
  let own = cleanOwn({ off: ['a.exe', 3, 'a.exe'], music: 'yes', closed: null });
  assert.deepEqual([own.off, own.music, own.closed, own.move], [['a.exe'], true, [], false]);
  assert.equal(staysOff(own, 'a.exe'), true);
  assert.equal(staysOff(own, 'deepseek harness.exe'), true);
  own = choose(choose(own, 'a.exe', false), 'deepseek harness.exe', false);
  assert.equal(staysOff(own, 'a.exe'), false);
  assert.equal(staysOff(own, 'deepseek harness.exe'), false);
  assert.equal(staysOff(choose(own, 'b.exe', true), 'b.exe'), true);
});

test('a floor keeps its name while something fills the other screen', () => {
  const left = { win: 'left', x0: 0, x1: 768, all: [0, 0] },
    right = { win: 'right', x0: 768, x1: 2688, all: [0, 0] };
  let n = 0;
  const next = () => `f${++n}`,
    both = name([left, right], [], next),
    one = name([right], both, next),
    again = name([left, right], one, next);
  assert.deepEqual([one[0].key, again[1].key], [both[1].key, both[1].key]);
  assert.notEqual(again[0].key, both[1].key, 'nobody is moved along to the screen that comes back');
});

test('Gus only has your pointer until you move it, use it, or for a few seconds', () => {
  let p = { x: 100, y: 100 },
    t = 0,
    used = false,
    freed = 0;
  const gus = thief({
    at: () => ({ ...p }),
    put: (x, y) => (p = { x, y }),
    busy: () => used,
    freed: () => freed++,
    now: () => t,
  });
  gus.carry(500, 500);
  assert.equal(p.x, 100, 'nothing moves before he has it');
  used = true;
  assert.equal(gus.take(), false, 'not while you drag something');
  used = false;
  assert.equal(gus.take(), true);
  gus.carry(110, 100);
  p.x += 3; // the table shook
  gus.carry(120, 100);
  assert.deepEqual([p.x, freed], [120, 0]);
  p.x += 60; // you want it back
  gus.carry(130, 100);
  gus.carry(140, 100);
  assert.deepEqual([p.x, freed], [180, 1]);
  assert.equal(gus.take(), true);
  used = true;
  gus.carry(150, 100);
  assert.deepEqual([p.x, freed], [180, 2]);
  used = false;
  gus.take();
  t = 5001;
  gus.carry(150, 100);
  assert.deepEqual([p.x, freed], [180, 3]);
});
