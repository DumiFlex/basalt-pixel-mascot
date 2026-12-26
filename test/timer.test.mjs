/* The focus timer and the reminders of the desktop app */
import test from 'node:test';
import assert from 'node:assert/strict';
import { clockIn } from '../desktop/src/time.js';
import { ask, clean, leftOf, nextAt, step } from '../desktop/main/timer.js';

const MIN = 60000,
  at = (d, h, m = 0) => +new Date(2026, 11, d, h, m), // the 25th of December 2026 is a Friday
  T = at(25, 14),
  fresh = () => clean(null, T),
  kinds = ([, l]) => l.map(x => x.kind);

test('focus, break, focus, and the last one ends it without a break', () => {
  let s = ask(ask(fresh(), 'focus', { minutes: 25, rest: 5, rounds: 2 }, T), 'start', null, T),
    t = T;
  assert.deepEqual([s.run.part, s.run.round, leftOf(s.run, T)], ['focus', 1, 25 * MIN]);
  assert.equal(step(s, T + 24 * MIN)[0], s, 'nothing happened yet');
  const seen = [];
  for (const m of [25, 5, 25]) {
    const r = step(s, (t += m * MIN));
    seen.push(...kinds(r));
    s = r[0];
  }
  assert.deepEqual(seen, ['rest', 'focus', 'over']);
  assert.equal(s.run, null);
});

test('a pause holds the time, and it goes on from there', () => {
  let s = ask(fresh(), 'start', null, T);
  s = ask(s, 'pause', null, T + 10 * MIN);
  assert.equal(leftOf(s.run, T + 300 * MIN), 15 * MIN);
  assert.deepEqual(kinds(step(s, T + 300 * MIN)), []);
  s = ask(clean(JSON.parse(JSON.stringify(s)), T + 400 * MIN), 'go', null, T + 400 * MIN);
  assert.equal(leftOf(s.run, T + 401 * MIN), 14 * MIN);
});

test('skip goes on to the next part, and leaves the reminders alone', () => {
  let s = ask(fresh(), 'add', { text: 'Tea', clock: '16:00' }, T);
  assert.equal(ask(s, 'skip', null, T).run, null);
  s = ask(ask(s, 'start', null, T), 'skip', null, T + MIN);
  assert.equal(s.run.part, 'rest');
  assert.equal(leftOf(s.run, T + MIN), 5 * MIN);
  assert.equal(s.reminders.length, 1);
  assert.equal(ask(ask(s, 'pause', null, T + 2 * MIN), 'skip', null, T + 3 * MIN).run.part, 'focus');
});

test('a run survives a restart, but not a night', () => {
  const s = clean(JSON.parse(JSON.stringify(ask(fresh(), 'start', null, T))), T + 5 * MIN);
  assert.equal(leftOf(s.run, T + 5 * MIN), 20 * MIN);
  const [next, news] = step(s, T + 600 * MIN);
  assert.equal(next.run, null);
  assert.deepEqual(
    news.map(x => x.kind),
    ['lost'],
  );
});

test('changing the lengths leaves what is running as it is', () => {
  let s = ask(fresh(), 'start', null, T);
  s = ask(s, 'focus', { minutes: 50 }, T);
  assert.equal(s.focus.minutes, 50);
  assert.equal(s.run.minutes, 25);
});

test('a reminder comes once, waits for an answer, and comes again in ten minutes when you say so', () => {
  let s = ask(fresh(), 'add', { text: '  Call Mum ', clock: '15:00' }, T);
  const [{ id, text, next }] = s.reminders;
  assert.deepEqual([text, next], ['Call Mum', at(25, 15)]);
  const r = step(s, at(25, 15));
  assert.deepEqual(r[1], [{ kind: 'due', id }]);
  s = r[0];
  assert.deepEqual(kinds(step(s, at(25, 16))), [], 'said once');
  s = ask(s, 'later', id, at(25, 16));
  assert.deepEqual(kinds(step(s, at(25, 16, 9))), []);
  s = step(s, at(25, 16, 10))[0];
  assert.equal(s.reminders[0].due, true);
  assert.deepEqual(ask(s, 'done', id, at(25, 16, 11)).reminders, []);
});

test('one that comes again waits for its next day, also after "in 10 minutes"', () => {
  let s = ask(fresh(), 'add', { text: 'Stand up', clock: '15:00', repeat: 'weekdays' }, T);
  const { id } = s.reminders[0];
  s = ask(step(s, at(25, 15))[0], 'later', id, at(25, 15));
  s = ask(step(s, at(25, 15, 10))[0], 'done', id, at(25, 15, 11));
  assert.equal(s.reminders[0].next, at(28, 15), 'Friday, then Monday');
  assert.equal(nextAt('15:00', 'daily', at(25, 15)), at(26, 15));
});

test('the PC was off: what comes once is still said, what comes every day waits when it is much too late', () => {
  let s = ask(
    ask(fresh(), 'add', { text: 'Parcel', clock: '15:00' }, T),
    'add',
    { text: 'Water', clock: '15:00', repeat: 'daily' },
    T,
  );
  const [next, news] = step(clean(JSON.parse(JSON.stringify(s)), at(26, 9)), at(26, 9));
  assert.deepEqual(
    news.map(x => next.reminders.find(r => r.id === x.id).text),
    ['Parcel'],
  );
  assert.equal(next.reminders[1].next, at(26, 15));
});

test('nonsense from a file or the page is left out', () => {
  const s = clean(
    {
      focus: { minutes: 1e9, rest: 'x', rounds: 2 },
      run: { part: 'focus', ends: 5 },
      reminders: [
        null,
        { id: 1, text: '', clock: '10:00' },
        { id: 2, text: 'a', clock: '25:00' },
        { id: 3, text: 'b', clock: '10:00' },
        { id: 3, text: 'c', clock: '10:00' },
      ],
    },
    T,
  );
  assert.deepEqual(s.focus, { minutes: 25, rest: 5, rounds: 2 });
  assert.equal(s.run, null);
  assert.deepEqual(
    s.reminders.map(x => x.text),
    ['b'],
  );
  assert.deepEqual(ask(s, 'constructor', null, T), s);
  assert.deepEqual(ask(s, 'add', null, T), s);
});

test('a time of day can be typed in many ways', () => {
  for (const [typed, is] of Object.entries({
    9: '09:00',
    '9:30': '09:30',
    '9.30': '09:30',
    '0930': '09:30',
    ' 22:15 ': '22:15',
    '10:15 PM': '22:15',
    '12 am': '00:00',
    '24:00': '',
    '9:60': '',
    '13 pm': '',
    '9:3': '',
    soon: '',
    '': '',
  }))
    assert.equal(clockIn(typed), is, typed);
});
