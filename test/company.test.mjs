/* While you type: who sits with you, who types along, and who leaves you alone. With a clock of its own. */
import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';
import { Company } from '../player/company.js';
import { reach } from '../player/beat.js';
import { calm, round } from '../player/kept.js';
import { DEFAULTS } from '../player/rules.js';
import { TYPING } from '../player/odds.js';

mock.timers.enable({ apis: ['setTimeout'] });
let time = 1e6;
performance.now = () => time;
const flush = () => new Promise(ok => setImmediate(ok));

const FLOOR = { key: 'box', x0: 0, x1: 1400, y: 600 };
/* as much of a mascot as this needs */
const stand = (world, pack, x) => {
  const p = {
    world,
    pack,
    x,
    y: 600,
    dir: 1,
    cell: 1.5,
    half: 40,
    key: 'box',
    ground: FLOOR,
    view: { x0: 0, x1: 1400, y0: 0, y1: 600 },
    busy: '',
    status: 'idle',
    did: [],
    has: s => !!pack.states[s],
    pick: s => pack.states[s][0],
    get mirrored() {
      return pack.turn === 'flip' && this.dir !== pack.faces;
    },
    range: () => [p.ground.x0 + 40, p.ground.x1 - 40],
    async walk(x) {
      p.x = x;
    },
    wait: ms => new Promise(ok => setTimeout(ok, ms)),
    seen: () => {},
    loop(id) {
      this.player.id = id;
      this.did.push(id);
    },
    async act(id) {
      this.did.push(id);
    },
    async back() {},
    async away() {
      this.did.push('away');
    },
    async go(fn, busy) {
      const r = (this.run = (this.run || 0) + 1);
      this.busy = busy;
      await fn();
      if (r === this.run) this.busy = '';
    },
  };
  p.player = {
    dress: {},
    id: 'idle',
    play(id, o) {
      p.player.id = id;
      p.did.push(id);
      p.cycles = o.cycles;
      return p.wait((pack.total(id, o.cycles) / pack.fps(id)) * 1000);
    },
  };
  return p;
};
const party = (who, { settings, mode = 'off', gap = 170 } = {}) => {
  const w = {
    settings: { ...DEFAULTS, ...settings },
    mode: () => mode,
    still: false,
    covers: () => false,
    together: {},
    pets: [],
  };
  w.pets = who.map((id, i) =>
    stand(
      w,
      packs.find(p => p.id === id),
      200 + i * gap,
    ),
  );
  w.company = new Company(w);
  return w;
};
/* so many seconds go by, with a key twice a second or not */
const live = async (w, s, { typing = true, place, each } = {}) => {
  for (let t = 0; t < s * 1000; t += 100) {
    if (typing && t % 500 === 0) w.company.note(place);
    if (t % 300 === 0) w.company.step(time);
    each?.(t);
    await flush();
    time += 100;
    mock.timers.tick(100);
    await flush();
  }
};
const did = (w, what) => w.pets.map(p => p.did.filter(x => x === what).length);

test('they settle down after a few seconds, not all at once, and get up again when you stop', async () => {
  const w = party(['gus', 'moby', 'rollo']);
  await live(w, 1.4);
  assert.deepEqual(did(w, 'mind'), [0, 0, 0], 'a key or two is nothing yet');
  await live(w, TYPING.settle[1] + 2);
  assert.ok(w.pets.every(p => p.busy === 'mind'));
  await live(w, TYPING.pause + 2, { typing: false });
  assert.ok(w.pets.every(p => !p.busy));
  assert.deepEqual(did(w, 'well'), [0, 0, 0], 'too short for a nod');
});
test('one of them types along now and then, never two', async () => {
  const w = party(['gus', 'moby', 'rollo', 'cobble'], { gap: 300 });
  let most = 0;
  const l = [];
  await live(w, 1300, {
    each() {
      const now = w.pets.filter(p => p.player.id === 'types');
      most = Math.max(most, now.length);
      if (now[0] && now[0] !== l.at(-1)?.p) l.push({ p: now[0] });
      else if (!now.length && l.length && l.at(-1).p) l.push({});
    },
  });
  const who = l.filter(x => x.p).map(x => x.p.pack.id);
  assert.equal(most, 1);
  assert.ok(who.length >= 3 && who.length <= 9, `${who.length} times`);
  who.forEach((x, i) => assert.notEqual(x, who[i - 1], 'not the same one twice in a row'));
  await live(w, TYPING.pause + 3, { typing: false });
  assert.deepEqual(did(w, 'well'), [1, 1, 1, 1], 'and a nod when you are done');
});
test('it puts its things away when you stop', async () => {
  const w = party(['bruno']);
  await live(w, TYPING.first[1] + 3, { each: () => w.pets[0].player.id === 'types' && (w.stop = true) });
  assert.ok(w.stop);
  const again = party(['bruno']);
  while (again.pets[0].player.id !== 'types') await live(again, 0.5);
  await live(again, TYPING.stops + 1, { typing: false });
  assert.deepEqual(did(again, 'away'), [1]);
});
test('nobody takes anything out where it would be in front of somebody else', async () => {
  const w = party(['gus', 'moby', 'brick'], { gap: 60 });
  for (const p of w.pets) p.ground = { ...FLOOR, x0: 165, x1: 355 };
  await live(w, 600);
  assert.deepEqual(did(w, 'types'), [0, 0, 0]);
  assert.ok(did(w, 'mind').every(Boolean));
  /* with room beside them one walks there */
  const wide = party(['gus', 'moby', 'brick'], { gap: 60 });
  await live(wide, 600);
  assert.ok(did(wide, 'types').some(Boolean));
});
test('on its way past the others it need not make way for them, and only then', async () => {
  const w = party(['gus']),
    [p] = w.pets;
  let there;
  p.run = 7;
  p.walk = () => new Promise(ok => (there = ok));
  const way = w.company.go(p, p.x + 200);
  assert.equal(p.passing, p.run);
  p.run++; // something else came up, and the walk is never over
  assert.notEqual(p.passing, p.run);
  there();
  await way;
  assert.equal(p.passing, 0);
});
test('switched off, in quiet hours, busy or on another screen nothing happens', async () => {
  for (const [w, place] of [
    [party(['gus'], { settings: { company: false } })],
    [party(['gus'], { mode: 'calm' })],
    [party(['gus']), false],
    [party(['gus']), { x0: 1500, x1: 2500, y0: 0, y1: 600, screen: { x0: 1400, x1: 2600, y0: 0, y1: 600 } }],
  ]) {
    await live(w, 60, { place });
    await live(w, 12, { typing: false });
    assert.deepEqual(w.pets[0].did, []);
  }
  const w = party(['gus']);
  w.pets[0].status = 'writing';
  await live(w, 30);
  assert.deepEqual(w.pets[0].did, []);
});
test('they look to where you write, each the way it can', () => {
  for (const { id } of packs) {
    const w = party([id]),
      p = w.pets[0],
      at = (x0, x1, y0, y1) => {
        w.company.note({ x0, x1, y0, y1 });
        w.company.face(p);
        return w.company.at(p);
      };
    p.x = 700;
    assert.equal(at(300, 1100, 600, 700), null, 'right below: the way it is drawn');
    assert.deepEqual(at(600, 800, 100, 140), { x: 0, y: -1 });
    const right = at(1200, 1300, 560, 590);
    assert.equal(right.x, 1);
    p.busy = 'mind';
    p.player.id = p.pick('mind');
    let o;
    for (let i = 0; i < 200; i++) o = w.company.look(p, 1 / 60);
    assert.equal(o.settled, true, id);
    const s = p.mirrored ? -1 : 1;
    if (p.pack.gaze?.eyes) assert.ok(o.lx * s > 0);
    else assert.equal(o.gaze.x * s, 1);
    if (p.pack.gaze?.turns !== false && p.pack.turn === 'flip') assert.equal(p.dir, 1);
    /* once it has arrived every round is the same, so the pictures are kept */
    const look = { ...o };
    assert.ok(calm(p.pack, look));
    const a = p.pack.intro('mind') + p.pack.total('mind', 2) - p.pack.total('mind', 1);
    for (let f = a; f < 2 * a; f += 5) {
      assert.equal(round(p.pack, 'mind', f + a, 1e6), f);
      const [m, n] = [f, f + a].map(f => p.pack.draw('mind', f, { ...look, cycles: 1e6 }));
      assert.ok(
        m.every((c, i) => (c || null) === (n[i] || null)),
        `${id} ${f}`,
      );
    }
    p.busy = '';
    assert.equal(w.company.look(p, 1 / 60), undefined);
  }
});
test('typing along fits on one side at least when there is nobody around', () => {
  for (const p of packs) {
    const w = party([p.id]);
    w.pets[0].x = 700;
    assert.ok(w.company.side(w.pets[0]), p.id);
    assert.ok(reach(w.pets[0], 'types').every(n => n > 0));
  }
});
