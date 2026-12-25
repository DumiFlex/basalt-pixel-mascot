import test from 'node:test';
import assert from 'node:assert/strict';
import { next } from '../plugin/src/width.js';
import { rival } from '../plugin/src/rival.js';
import { cleanSettings } from '../player/rules.js';

test('our page in the sidebar has its own width, and gives the old one back', () => {
  let s = next({ own: null, others: null }, { ours: true, width: 720 });
  assert.deepEqual(s, { own: null, others: 720, to: 420 });
  s = next(s, { ours: true, width: 420 });
  assert.deepEqual(s, { own: null, others: 720, to: 420 });
  s = next(s, { ours: true, width: 520 }); // dragged
  assert.deepEqual(s, { own: 520, others: 720, to: 520 });
  s = next(s, { ours: false, width: 520 });
  assert.deepEqual(s, { own: 520, others: null, to: 720 });
  s = next(s, { ours: true, width: 720 });
  assert.deepEqual(s, { own: 520, others: 720, to: 520 });
});
test('a sidebar that is narrow already stays as it is', () => {
  assert.equal(next({ own: null, others: null }, { ours: true, width: 380 }).to, 380);
});

const page = (look, shown) => {
  const a = { 'data-dsh-claude-style': look, 'data-dsh-claude-mascot': shown };
  return { a, hasAttribute: k => a[k] !== undefined, getAttribute: k => a[k] ?? null };
};
const host = (body, value) => {
  globalThis.MutationObserver ??= class {
    observe() {}
    disconnect() {}
  };
  const store = { writable: true, settings: { rival: '' }, tell() {}, set: x => Object.assign(store.settings, x) },
    form = {
      getSnapshot: () => ({ status: 'ready', value }),
      set: async (k, v) => {
        value[k] = v;
        body.a['data-dsh-claude-mascot'] = v;
        return true;
      },
    };
  rival(id => (id === 'ui-skin-claude-style' ? form : undefined), store, body);
  return store;
};
test("Claude Style's mascot is switched off on request, and comes back as it was", async () => {
  const value = { mascot: 'whalegirl' },
    store = host(page('1', 'whalegirl'), value);
  assert.ok(store.rival.here && store.rival.ask);
  await store.rival.turn(false);
  assert.deepEqual([value.mascot, store.settings.rival, store.rival.on, store.rival.ask], ['off', 'whalegirl', false, false]);
  await store.rival.turn(true);
  assert.deepEqual([value.mascot, store.settings.rival, store.rival.ask], ['whalegirl', 'keep', false]);
});
test('nobody is asked about it when it is off, not installed, or switched off as a whole', () => {
  assert.ok(!host(page('1', 'off'), { mascot: 'off' }).rival.ask);
  assert.ok(!host(page(undefined, undefined), {}).rival.here);
  assert.ok(!host(page(undefined, 'crab'), {}).rival.ask);
});
test('the answer is kept with the settings', () => {
  const rules = { ids: ['a'], places: ['box'] };
  assert.equal(cleanSettings({ rival: 'keep' }, rules).rival, 'keep');
  assert.equal(cleanSettings({ rival: '<b>' }, rules).rival, '');
});
