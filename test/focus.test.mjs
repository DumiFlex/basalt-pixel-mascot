/* The focus timer and the reminders on the screen: who brings what, who sleeps and who works. With mascots that only remember
   what they were told; how it looks is not to be tested here. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createFocus } from '../desktop/src/focus.js';
import { glass } from '../desktop/src/glass.js';
import { LETTER } from '../desktop/src/letter.js';
import * as timer from '../desktop/main/timer.js';

const tick = () => new Promise(r => setImmediate(r)),
  FLOOR = { key: 'floor', x0: 0, x1: 1000, y: 300 };

function stage(t, ids = ['a', 'b', 'c']) {
  let clock = 1e6;
  t.mock.timers.enable({ apis: ['setInterval'] });
  t.mock.method(performance, 'now', () => clock);
  t.mock.method(Date, 'now', () => 1.7e12 + clock);
  const kept = new Set(),
    said = [],
    w = {
      pets: [],
      unit: 2,
      still: false,
      gone: false,
      touched: clock,
      quiet: 'off',
      mode: () => w.quiet,
      calm: () => false,
      surface: k => (k === 'floor' ? FLOOR : null),
      free: p => !p.held,
      count() {},
      earn: p => p.earned++,
      snack: () => 'a snack',
      news: (p, x) => p.words.push(x),
      sounds: { effect() {} },
      together: { put: q => (q.by = null) },
      things: {
        kept,
        set: new Set(),
        drop: (p, thing) =>
          kept.add({ thing, x: p.x + 40, surface: 'floor', live: true, el: {}, c: { getContext: () => null, show() {} } }),
        lift: q => kept.delete(q),
        kick() {},
      },
    },
    pet = (id, i) => {
      const p = {
        pack: { id, hands: null, body: { w: 30 }, moves: { walk: {} }, states: { moment: [] }, anims: {}, foods: [] },
        x: 200 + i * 200,
        half: 30,
        spread: [60, 60],
        view: { x0: 0, x1: 1000 },
        cell: 2,
        lays: 40,
        key: 'floor',
        on: 'floor',
        ground: FLOOR,
        run: 0,
        busy: '',
        status: 'idle',
        nextAt: 0,
        earned: 0,
        words: [],
        did: [],
        lets: left => (left ? 1 : -1),
        range: () => [30, 970],
        free: x => x,
        react: s => (p.status = s),
        async go(fn, busy = 'act') {
          const run = ++p.run;
          p.asleep = false;
          p.busy = busy;
          await fn();
          if (run === p.run) p.busy = '';
        },
        sleep() {
          p.run++;
          p.asleep = true;
          p.busy = 'sleep';
        },
        say(text, act, ms, about) {
          p.words.push(text);
          p.asking = about || null;
          p.answers = act;
        },
        hush: () => (p.asking = null),
        async bring(thing) {
          p.did.push('bring ' + thing.id);
          w.things.drop(p, thing);
        },
        async approach(q) {
          p.did.push('goes to ' + q.thing.id);
          return true;
        },
        async act(x) {
          p.did.push(x);
        },
      };
      Object.defineProperty(p, 'bound', { get: () => p.x });
      for (const k of ['down', 'walk', 'wait', 'stride', 'duck', 'rise', 'back', 'play', 'jump']) p[k] = async () => {};
      p.loop = p.idle = () => {};
      return p;
    };
  w.pets = ids.map(pet);
  let time = timer.clean(null, Date.now());
  const focus = createFocus({
    store: { world: w, settings: { snacks: true }, show: (...x) => said.push(['show', ...x]) },
    time: () => time,
    say: (k, v) => (v ? `${k} ${v.n}` : k),
    desktop: { say: (...x) => said.push(x) },
  });
  t.after(() => focus.stop());
  return {
    w,
    kept,
    said,
    focus,
    time: () => time,
    ask: (what, value) => (time = timer.ask(time, what, value, Date.now())),
    async go(seconds) {
      for (let i = 0; i < seconds * 2; i++) {
        clock += 500;
        const [next, news] = timer.step(time, Date.now());
        time = next;
        for (const x of news) focus.news(x.kind);
        focus.look();
        await tick();
      }
    },
    lies: () => [...kept].map(q => q.thing.id),
  };
}

test('one of them brings the hourglass and works, the others sleep, and in the break everybody is up', async t => {
  const s = stage(t);
  await s.go(2);
  assert.deepEqual(s.lies(), []);
  s.ask('focus', { minutes: 15, rest: 5, rounds: 2 });
  s.ask('start');
  await s.go(10);
  assert.deepEqual(s.lies(), ['hourglass']);
  assert.ok(s.focus.on);
  const [worker] = s.w.pets.filter(p => p.status !== 'idle');
  assert.deepEqual(worker.did, ['bring hourglass']);
  assert.deepEqual(worker.words, ['focusNow 15']);
  for (const p of s.w.pets) assert.equal(!!p.asleep, p !== worker, p.pack.id);

  await s.go(15 * 60);
  assert.ok(!s.focus.on);
  assert.ok(worker.words.includes('restNow 5'));
  for (const p of s.w.pets) {
    assert.ok(!p.asleep && p.status === 'idle', `${p.pack.id} is up`);
    assert.equal(p.earned, 1);
  }
  await s.go(5 * 60);
  assert.ok(worker.words.includes('focusAgain 15'));
  assert.equal(worker.did.filter(x => x === 'bring hourglass').length, 1, 'it is still the same one');
  await s.go(15 * 60 + 10);
  assert.equal(s.time().run, null);
  assert.ok(worker.words.includes('focusOver'));
  assert.deepEqual(s.lies(), [], 'and it is taken away again');
});

test('after a restart it goes on, and nobody says that it begins', async t => {
  const s = stage(t);
  s.ask('start');
  await s.go(10);
  const worker = s.w.pets.find(p => p.status !== 'idle');
  assert.deepEqual(s.lies(), ['hourglass']);
  assert.deepEqual(worker.words, []);
});

test('somebody else goes on when whoever worked has left', async t => {
  const s = stage(t);
  s.ask('start');
  await s.go(10);
  const worker = s.w.pets.find(p => p.status !== 'idle');
  s.w.pets = s.w.pets.filter(p => p !== worker);
  await s.go(5);
  assert.equal(s.w.pets.filter(p => p.status !== 'idle').length, 1);
  assert.deepEqual(s.lies(), ['hourglass']);
});

const remind = s => {
  const at = new Date(Date.now() + 60000),
    clock = [at.getHours(), at.getMinutes()].map(n => String(n).padStart(2, '0')).join(':');
  s.ask('add', { text: 'Call Mum', clock });
  return clock;
};

test('a reminder is a letter that lies there until you have answered', async t => {
  const s = stage(t),
    clock = remind(s);
  await s.go(70);
  assert.deepEqual(s.lies(), ['letter']);
  const p = s.w.pets.find(q => q.asking);
  assert.deepEqual(p.words, [`${clock} Call Mum`]);
  p.asking = null;
  s.w.touched = performance.now() + 1e6;
  await s.go(70);
  assert.equal(s.w.pets.flatMap(q => q.words).length, 2, 'somebody points at it again');
  assert.deepEqual(
    p.answers.map(x => x[0]),
    ['answered', 'inTen'],
  );
  p.answers[0][1]();
  assert.deepEqual(s.said.at(-1), ['time', 'done', 1]);
  s.ask('done', 1);
  await s.go(10);
  assert.deepEqual(s.lies(), []);
  assert.ok(!s.said.some(x => x[1] === 'note'), 'Windows has nothing to say as long as they can be seen');
});

test('when nobody can see them Windows says it, once, and the letter comes later', async t => {
  const s = stage(t);
  s.w.quiet = 'peek';
  remind(s);
  await s.go(90);
  assert.deepEqual(
    s.said.filter(x => x[1] === 'note'),
    [['time', 'note', 1]],
  );
  assert.deepEqual(s.lies(), []);
  s.w.quiet = 'off';
  await s.go(5);
  assert.deepEqual(s.lies(), ['letter']);
});

test('the sand runs from the top to the bottom, and none of it gets lost', () => {
  const sand = (p, from, to) =>
    p.px.slice(from * p.w, to * p.w).filter(c => ['#ffe9a6', '#fbd06a', '#f2b33d', '#d18a26'].includes(c)).length;
  const full = glass(1),
    half = glass(0.5),
    empty = glass(0);
  assert.equal(sand(full, 11, full.h), 0);
  assert.equal(sand(empty, 0, 10), 0);
  assert.ok(sand(half, 0, 10) > 0 && sand(half, 11, half.h) > 0);
  for (const p of [full, half, empty, LETTER]) assert.equal(p.px.length, p.w * p.h);
});
