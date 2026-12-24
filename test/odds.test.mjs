/* How often things happen by themselves, measured: a day of mascots in fast time, with the clocks from player/odds.js. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { HOUR, Odds, RARE, SMALL, cleanPace, mergePace, pauseOf } from '../player/odds.js';

/* the same numbers every time */
const dice =
  (n = 7) =>
  () => {
    n = (n + 0x6d2b79f5) | 0;
    let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
/* so many mascots with nothing else to do: what each of them starts, and when. A big thing takes 20 seconds, a small one 6 */
function watch({ n = 1, hours = 100, wander = 'some', surprises = 'sometimes', save = {}, rnd = dice() } = {}) {
  const world = { save, settings: { wander, surprises }, pets: Array(n).fill({}) },
    odds = new Odds(world, rnd),
    next = Array(n).fill(0),
    log = { egg: [], scene: [], steal: [], small: [], walk: [] },
    from = odds.t;
  let show = 0;
  while (odds.t - from < hours * HOUR) {
    odds.step(1);
    const { t } = odds;
    for (let i = 0; i < n; i++) {
      if (t < next[i]) continue;
      let takes = 6;
      const big = t >= show && (odds.due('egg') ? 'egg' : n > 1 && odds.due('scene') ? 'scene' : '');
      if (big) {
        if (big === 'egg' && n > 1 && odds.due('steal')) {
          odds.took('steal');
          log.steal.push(t);
        }
        odds.took(big);
        log[big].push(t);
        takes = 20;
        show = t + takes;
      } else log[rnd() < SMALL.stroll ? 'walk' : 'small'].push(t);
      next[i] = t + takes + pauseOf(wander, n, rnd);
    }
  }
  return { odds, log, every: k => (hours * 60) / log[k].length };
}
const between = (n, a, b, what) => assert.ok(n >= a && n <= b, `${what}: ${n.toFixed(1)} minutes, meant to be ${a} to ${b}`);

test('beside your work: something small every minute or less, something big every ten minutes or so', () => {
  const one = watch();
  between(one.every('egg'), 13, 18, 'an easter egg, one mascot');
  between(60 / ((one.log.small.length + one.log.walk.length) / 100), 0.3, 1, 'something small, one mascot');
  const two = watch({ n: 2 });
  between(two.every('egg'), 11, 17, 'an easter egg, two mascots');
  between(two.every('scene'), 9, 14, 'a scene, two mascots');
  between(two.every('steal'), 80, 130, 'the show stolen, two mascots');
});
test('seven mascots are livelier than one, but not seven times', () => {
  const all = watch({ n: 7 });
  between(all.every('egg'), 6, 12, 'an easter egg');
  between(all.every('scene'), 5, 9, 'a scene');
  const big = [...all.log.egg, ...all.log.scene].sort((a, b) => a - b);
  assert.ok(
    big.every((t, i) => !i || t - big[i - 1] >= 120),
    'two quiet minutes after something big',
  );
});
test('the settings do what they say', () => {
  assert.equal(watch({ n: 2, surprises: 'never', hours: 20 }).log.egg.length, 0);
  const [rarely, sometimes, often] = ['rarely', 'sometimes', 'often'].map(surprises => watch({ surprises }).log.egg.length);
  assert.ok(rarely * 2 < sometimes && sometimes * 2 < often);
  const page = watch({ n: 7, wander: 'lots', hours: 20 });
  between(page.every('egg'), 1.2, 3.5, 'an easter egg on the page');
  between(page.every('scene'), 1, 2.5, 'a scene on the page');
});
test('a rare gag stays rare, also when the app is closed in between', () => {
  const save = {},
    rnd = dice(3);
  let seen = 0;
  /* ten weeks of five days with six hours each, the scene for it once an hour, saved and opened again every day */
  for (let day = 0; day < 50; day++) {
    const odds = new Odds({ save, settings: { wander: 'some', surprises: 'sometimes' }, pets: [{}, {}] }, rnd);
    for (let h = 0; h < 6; h++) {
      for (let i = 0; i < 60; i++) odds.step(60);
      if (odds.rare('early')) seen++;
    }
    odds.pace.t = Math.round(odds.t);
    save.pace = cleanPace(JSON.parse(JSON.stringify(save.pace)));
  }
  assert.ok(seen >= 10 && seen <= 300 / RARE.early.hours + 1, `${seen} times in ten weeks`);
});
test('opened again, everything goes on where it was, however long it was closed', () => {
  const { odds } = watch({ hours: 3 }),
    pace = JSON.parse(JSON.stringify({ ...odds.pace, t: Math.round(odds.t) })),
    again = new Odds({ ...odds.world, save: { pace } }, dice());
  assert.equal(again.t, pace.t);
  assert.equal(again.due('egg'), pace.t >= pace.due.egg);
  assert.equal(pace.due.egg, odds.pace.due.egg);
});
test('nothing comes twice in a row', () => {
  const { odds } = watch({ hours: 1 }),
    eggs = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'],
    seen = [];
  for (let i = 0; i < 60; i++) {
    const l = odds.fresh('egg:gus:', eggs, x => x);
    seen.push(l[i % l.length]);
    odds.took('egg', 'egg:gus:' + seen.at(-1));
  }
  assert.ok(seen.every((x, i) => !seen.slice(Math.max(0, i - 8), i).includes(x)));
  assert.deepEqual(
    odds.fresh('egg:gus:', ['a'], x => x),
    ['a'],
    'the only one there is may come again',
  );
});
test('two windows: time and gags are not counted twice or lost', () => {
  const a = cleanPace({ t: 5000, rare: { early: 100 }, due: { egg: 5100 } }),
    b = cleanPace({ t: 4000, rare: { early: 3900, plug: 5 }, due: { egg: 4100 } });
  assert.deepEqual(mergePace(a, b), mergePace(b, a));
  assert.deepEqual(mergePace(a, b), { t: 5000, due: { egg: 5100 }, rare: { early: 3900, plug: 5 }, past: [] });
  assert.deepEqual(cleanPace({ t: -4, due: { egg: 'x' }, rare: { nothing: 4 }, past: [3] }), {
    t: 0,
    due: {},
    rare: {},
    past: [],
  });
});
test('a short visit counts, but not every look at another window', () => {
  const o = new Odds({ save: { pace: cleanPace({ t: 100 }) }, settings: {}, pets: [1] });
  for (let i = 0; i < 90; i++) assert.equal(o.step(1), false);
  assert.equal(o.pause(), true);
  assert.equal(o.pace.t, 190);
  o.step(1);
  assert.equal(o.pause(), false);
});
