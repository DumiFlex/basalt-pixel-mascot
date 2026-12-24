import test from 'node:test';
import assert from 'node:assert/strict';
import { Guest, Together } from '../player/together.js';
import { carried, order, outside, wanted } from '../player/order.js';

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

/* who is in front */
const stood = (x, o = {}) => {
  const l = new Set();
  return {
    x,
    y: 0,
    half: 20,
    high: 40,
    key: 'box',
    root: { classList: { toggle: (c, on) => (on ? l.add(c) : l.delete(c)) } },
    l,
    ...o,
  };
};
test('whoever plays is in front, the others behind, and nobody swaps places in sight', () => {
  const lead = stood(100, { busy: 'secret', scene: { open: true } }),
    thief = stood(120, { busy: 'group' }),
    other = stood(110),
    all = [lead, thief, other];
  thief.part = lead.scene;
  lead.scene.thief = thief;
  order(all);
  assert.deepEqual(wanted(all), [2, 3, 1]);
  assert.deepEqual(
    all.map(p => p.tier ?? 2),
    [2, 3, 1],
  );
  lead.scene.open = false;
  order(all);
  assert.deepEqual(
    all.map(p => p.tier ?? 2),
    [2, 2, 1],
    'they overlap, so the one behind stays behind',
  );
  lead.x = 400;
  thief.x = 700;
  order(all);
  assert.deepEqual(
    all.map(p => p.tier ?? 2),
    [2, 2, 2],
  );
});
test('who only makes room or watches has no part in it', () => {
  const lead = stood(100, { busy: 'group', scene: { open: true, crowd: new Set() } }),
    near = stood(110, { busy: 'group', part: null }),
    fan = stood(150, { busy: 'watch', scene: { open: true } });
  near.part = lead.scene;
  lead.scene.crowd.add(near);
  assert.deepEqual(wanted([lead, near, fan]), [2, 1, 1]);
});
test('out of the middle is the nearest side with room', () => {
  const p = stood(110);
  assert.equal(outside(p, [50, 150], [0, 500]), 174);
  assert.equal(outside(p, [50, 150], [0, 160]), 26);
  assert.equal(outside(stood(300), [50, 150], [0, 500]), undefined);
});
test('what somebody carries is right in front of him, and moves over only when it changes hands', () => {
  let moves = 0;
  const e = { style: {} },
    root = { after: () => moves++ },
    gus = { root, tier: 1 },
    brick = { root };
  carried(e, gus);
  carried(e, gus);
  assert.deepEqual([moves, e.style.zIndex], [1, 1]);
  carried(e, brick);
  assert.deepEqual([moves, e.style.zIndex], [2, 2]);
});

test('the bucket is for whoever played the last trick', () => {
  const one = (id, pranks = {}) => ({ id, pack: { pranks } }),
    [gus, rollo, moby] = [one('gus', { chase: 4 }), one('rollo'), one('moby')],
    make = pets => Object.assign(Object.create(Together.prototype), { world: { pets }, score: new Map() });
  const t = make([rollo, gus, moby]);
  assert.equal(t.culprit(), gus, 'nobody did anything: the usual suspect');
  t.tricked(moby);
  assert.equal(t.culprit(), moby);
  t.tricked(rollo);
  assert.equal(t.culprit(), rollo, 'the last one');
  t.even(rollo);
  assert.equal(t.culprit(), moby, 'they are even now, but the other trick still counts');
  assert.equal(make([rollo, moby]).culprit(), rollo, 'without Gus there is somebody too');
});
