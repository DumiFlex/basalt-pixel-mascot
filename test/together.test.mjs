import test from 'node:test';
import assert from 'node:assert/strict';
import { Guest } from '../player/together.js';

/* somebody who does one thing at a time, like a real one: a new wish ends the old one */
const NEVER = new Promise(() => {});
const somebody = () => ({
  run: 0,
  log: [],
  async go(fn, busy = 'act') {
    const r = ++this.run;
    this.busy = busy;
    await null;
    if (r !== this.run) return;
    await fn();
    if (r === this.run) this.busy = '';
  },
  wait(ms) {
    const r = this.run;
    return new Promise(ok => setTimeout(ok, ms)).then(() => (r === this.run ? 0 : NEVER));
  },
  back: async () => {},
  settle: async () => {},
});
const soon = ms => new Promise(ok => setTimeout(ok, ms));

test('a scene that is cut short lets everybody go, also who waits for something in it', async () => {
  const p = somebody(),
    g = new Guest(p, {});
  g.do(() => NEVER);
  await soon(20);
  assert.equal(p.busy, 'group');
  g.free(true);
  await soon(20);
  assert.equal(p.busy, '');
});
test('a scene that is over lets them finish what they do', async () => {
  const p = somebody(),
    g = new Guest(p, {});
  g.do(async x => {
    await x.wait(60);
    x.log.push('done');
  });
  await soon(20);
  g.free();
  await soon(150);
  assert.deepEqual([p.log, p.busy], [['done'], '']);
});
test('who has gone on to something else is left alone', async () => {
  const p = somebody(),
    g = new Guest(p, {});
  g.do(() => NEVER);
  await soon(20);
  p.go(() => NEVER, 'next');
  g.free(true);
  await soon(20);
  assert.equal(g.here, false);
  assert.equal(p.busy, 'next');
});
