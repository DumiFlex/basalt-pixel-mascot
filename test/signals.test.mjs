import test from 'node:test';
import assert from 'node:assert/strict';
import { phaseOf, readStatus } from '../plugin/src/signals.js';

const base = { session: 'a', status: new Map(), list: { ids: ['a', 'b'], byId: {} }, phase: null, compacting: false };
const kids = (...ids) => ({ a: { values: { subagentCatalog: ids.map(id => ({ id })) } } });
test('nothing going on', () => assert.deepEqual(readStatus(base), { state: 'idle', waiting: null, here: false, helpers: [] }));
test('a host that tells nothing', () =>
  assert.equal(readStatus({ session: null, status: null, list: null, phase: null, compacting: false }).state, 'idle'));
test('the open chat', () => {
  assert.equal(readStatus({ ...base, phase: 'writing' }).state, 'writing');
  assert.equal(readStatus({ ...base, status: new Map([['a', { running: true }]]) }).state, 'thinking');
  assert.equal(readStatus({ ...base, phase: 'tool', compacting: true }).state, 'compacting');
});
test('another chat that needs you comes first', () => {
  const r = readStatus({ ...base, phase: 'writing', status: new Map([['b', { pendingInteraction: {} }]]) });
  assert.deepEqual([r.state, r.waiting], ['waiting', 'b']);
});
test('running subagents are helpers', () => {
  const r = readStatus({
    ...base,
    phase: 'tool',
    list: { ...base.list, projectionsBySession: kids('x', 'y') },
    status: new Map([
      ['x', { running: true }],
      ['y', { running: false }],
    ]),
  });
  assert.deepEqual([r.state, r.helpers], ['subagents', ['x']]);
});
test('thinking, writing or a tool', () => {
  const chat = (kind, status = 'open') => ({
    timeline: {
      turnOrder: [1],
      turns: new Map([
        [
          1,
          {
            status,
            turn: 1,
            steps: [{ data: new Map([['assistant-step', { status: 'running', blocks: kind ? [{ kind }] : [] }]]) }],
          },
        ],
      ]),
    },
  });
  assert.equal(phaseOf(chat('reasoning')), 'thinking');
  assert.equal(phaseOf(chat('text')), 'writing');
  assert.equal(phaseOf(chat('tool-call')), 'tool');
  assert.equal(phaseOf(chat('text', 'closed')), null);
  assert.equal(phaseOf(null), null);
});
