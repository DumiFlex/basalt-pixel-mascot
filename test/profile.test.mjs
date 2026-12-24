import assert from 'node:assert/strict';
import { test } from 'node:test';
import { profile } from '../plugin/src/profile.js';

const tick = () => new Promise(r => setTimeout(r, 2));
/* like DSH: one write after the other, and after each one everybody hears what is on disk by then */
function dsh(value, refuse = 0) {
  const ears = new Set();
  let disk = value,
    seen = value,
    line = Promise.resolve();
  return {
    getSnapshot: () => ({ status: 'ready', writable: true, value: seen }),
    subscribe: f => (ears.add(f), () => ears.delete(f)),
    set(k, v) {
      const one = line.then(async () => {
        await tick();
        if (refuse-- > 0) return false;
        disk = { ...disk, [k]: v };
        seen = disk;
        for (const f of ears) f();
        return true;
      });
      line = one;
      return one;
    },
    elsewhere(v) {
      seen = disk = v;
      for (const f of ears) f();
    },
    get disk() {
      return disk;
    },
  };
}
const shop = () => {
  const s = {
    got: [],
    link: r => (s.remote = r),
    receive: (k, v) => k === 'settings' && s.got.push(v),
    tell() {},
    push() {},
  };
  return s;
};

test('an older state on its way back does not undo what you ticked since', async () => {
  const form = dsh({ settings: 0 }),
    s = shop();
  profile(form, s);
  s.got.length = 0;
  for (const v of [1, 2, 3]) s.remote.write('settings', v);
  s.remote.write('save', 'x');
  await new Promise(r => setTimeout(r, 40));
  assert.deepEqual([...new Set(s.got)], [3]);
  assert.equal(form.disk.settings, 3);
  form.elsewhere({ settings: 9 });
  assert.equal(s.got.at(-1), 9, 'a change from another window still arrives');
});

test('a write that was refused is tried once more', async () => {
  const form = dsh({ settings: 0 }, 1),
    s = shop();
  profile(form, s);
  s.got.length = 0;
  s.remote.write('settings', 1);
  await new Promise(r => setTimeout(r, 30));
  assert.equal(form.disk.settings, 1);
  assert.deepEqual([...new Set(s.got)], [1]);
});

test('many changes at once: the last one of each kind is what stays', async () => {
  let open = 0;
  const form = dsh({ settings: 0 }),
    set = form.set,
    s = shop();
  form.set = async (k, v) => {
    if (open) return false; // only one at a time
    open++;
    try {
      return await set(k, v);
    } finally {
      open--;
    }
  };
  profile(form, s);
  for (let v = 1; v < 15; v++) {
    s.remote.write('settings', v);
    s.remote.write('save', `s${v}`);
  }
  await new Promise(r => setTimeout(r, 80));
  assert.deepEqual([form.disk.settings, form.disk.save], [14, 's14']);
});
