/* Every mascot has all the player asks for, and every picture in it can be drawn. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { hasIcon, icon, packs } from '../dist/pixel-mascots.mjs';
import { starter } from '../tools/starter.mjs';
import { reach } from '../player/book.js';
import { borrow, holds } from '../player/hands.js';
import { pail } from '../player/pail.js';
import { PRANKS } from '../player/pranks.js';
import { PLAYS } from '../player/plays.js';
import { PESKY } from '../player/pesky.js';
import { MISCHIEF } from '../player/mischief.js';
import { HOUSECALLS } from '../player/neighbours.js';
import { WATCHES } from '../player/scene.js';
import { TWISTS } from '../player/twists.js';

const STATES = [
  'party',
  'scared',
  'faint',
  'revive',
  'leap',
  'hero',
  'idle',
  'quiet',
  'moment',
  'thinking',
  'writing',
  'tool',
  'subagents',
  'calling',
  'thanks',
  'compacting',
  'waiting',
  'done',
  'failed',
  'asleep',
  'waking',
  'tap',
  'tickle',
  'hungry',
  'full',
  'kick',
  'growing',
  'hello',
  'meet',
  'give',
  'drag',
  'air',
  'land',
];
const drawn = (px, w, h) => {
  assert.equal(px.length, w * h);
  assert.ok(px.some(Boolean), 'empty picture');
};
/* the versions with helpers drawn in are for pictures: on a page the real little ones come */
const PICTURES = ['call', 'crew', 'teach', 'thanks', ...['call', 'watch', 'teach', 'thanks'].map(k => `team-${k}`)];
const read = f => (existsSync(f) ? readFileSync(f, 'utf8') : '');
const PLAYER = readdirSync('player')
  .filter(f => f.endsWith('.js') && !/icon|format|custom|open/.test(f))
  .map(f => read(`player/${f}`))
  .join('\n');
const unique = l => assert.equal(new Set(l).size, l.length, `twice in: ${l}`);

/* the starter goes through the same: whatever people make gets everything the others have */
for (const p of [...packs, (await starter()).pack])
  test(p.id, async t => {
    const known = id => assert.ok(p.anims[id], `no animation called ${id}`);
    await t.test('states and moves', () => {
      /* the real little ones are on the page then: nothing that draws a crew of its own beside them */
      for (const x of ['subagents', 'calling', 'thanks'])
        for (const k of p.states[x]) assert.ok(!['call', 'teach', 'crew', 'thanks'].includes(k), `${x}: ${k} draws its own crew`);
      for (const s of STATES) assert.ok(p.states[s]?.length, `nothing for "${s}"`);
      for (const l of [p.states, p.hang?.states || {}]) Object.values(l).flat().forEach(known);
      for (const m of ['walk', 'carry']) assert.ok(p.moves[m], m);
      for (const m of Object.values(p.moves)) {
        known(m.id);
        assert.ok(m.speed > 0);
      }
    });
    await t.test('every animation happens somewhere, not only in the gallery', () => {
      if (!existsSync(`mascots/${p.id}/pack.js`)) return;
      const own = ['pack', 'acts', 'secrets'].map(f => read(`mascots/${p.id}/${f}.js`)).join('\n');
      const never = Object.keys(p.anims).filter(
        id => !PICTURES.includes(id) && !new RegExp(`['"\`]${id}['"\`]|\\b${id}: *\\{`).test(own + PLAYER),
      );
      assert.deepEqual(never, []);
      /* and nothing sits in a list that nobody ever picks from; these three are what the host says */
      const idle = Object.keys(p.states).filter(
        k => !['writing', 'compacting', 'tool'].includes(k) && !new RegExp(`['"\`]${k}['"\`]|states\\??\\.${k}\\b`).test(PLAYER),
      );
      assert.deepEqual(idle, []);
    });
    await t.test('what it starts with the others', () => {
      for (const id in p.pranks || {})
        assert.ok(
          (PRANKS[id] || PLAYS[id] || PESKY[id] || MISCHIEF[id] || HOUSECALLS[id])?.lead({ pack: p }),
          `no scene called ${id}`,
        );
      for (const [what, [id]] of Object.entries(p.watches || {})) {
        assert.ok(WATCHES[what], `nobody asks for ${what}`);
        assert.ok(p.anims[id] || p.states[id], `no animation called ${id}`);
      }
      if (p.fishes) {
        p.fishes.first.forEach(known);
        assert.ok(p.states.catch && p.states.robbed && p.fishes.item && p.fishes.at);
      }
      if (p.charges) {
        known(p.charges.play);
        known(p.charges.cut);
        drawn(p.thing(p.charges.item).px, p.thing(p.charges.item).w, p.thing(p.charges.item).h);
      }
      assert.ok((p.heavy || 0) >= 0 && (p.heavy || 0) <= 1);
      assert.ok(p.states.slip, 'nothing for "slip"');
      for (const x of p.acts || []) if (typeof x.play !== 'function') known(x.play);
    });
    await t.test('things, food, outfits and colours', () => {
      for (const l of ['things', 'foods', 'wear', 'colours', 'secrets', 'achievements']) unique(p[l].map(x => x.id));
      for (const x of [...p.things, ...p.foods]) {
        const pic = p.thing(x.id);
        drawn(pic.px, pic.w, pic.h);
        assert.ok(x.name);
      }
      for (const x of p.things)
        assert.ok(typeof x.use === 'function' || x.gives === 'friend' || p.anims[x.use], `${x.id} does nothing`);
      /* what it takes out and puts away is drawn all the time (an added mascot holds everything in its `hand`); the star is in Cobble's hand */
      const other = ['cobble:star'];
      for (const x of p.things)
        if (packs.includes(p) && typeof x.use === 'string' && !x.gives && !other.includes(`${p.id}:${x.id}`))
          assert.ok(p.intro(x.use) > 0, `${x.id} vanishes when it is used`);
      for (const x of p.foods) known(x.eat);
      /* and they eat what they were given: its colours are there, or nearly, at some moment of the meal */
      const near = (a, b) =>
        [1, 3, 5].every(i => Math.abs(parseInt(a.slice(i, i + 2), 16) - parseInt(b.slice(i, i + 2), 16)) < 3);
      for (const x of p.foods) {
        const colours = [...new Set(p.thing(x.id).px.filter(Boolean))],
          seen = new Set();
        for (let f = 0; f < p.total(x.eat, 1); f++)
          for (const c of p.draw(x.eat, f, { item: x.id, skip: x.skip })) if (c) seen.add(c);
        const there = colours.filter(c => [...seen].some(q => near(c, q))).length;
        assert.ok(there >= colours.length * 0.7, `${p.id} eats ${x.id}: ${there} of ${colours.length} colours`);
      }
      for (const w of p.wear) for (const c of p.colours) drawn(p.draw(p.states.idle[0], 0, p.dress(w.id, c.id)), p.W, p.H);
      assert.equal(p.wear[0].level || 1, 1);
    });
    await t.test('secrets and achievements', () => {
      const own = { n: {}, secrets: [], badges: [], xp: 0, days: 0 };
      for (const s of p.secrets) {
        assert.ok(s.name && s.hint, s.id);
        if (typeof s.play !== 'function' && !s.on) known(s.play || s.id);
      }
      for (const a of p.achievements) {
        assert.ok(a.name && a.how, a.id);
        const [n, of] = reach(p, own, a.when);
        assert.ok(of > 0 && n < of, `${a.id} can't be reached, or is free`);
        for (const s of a.when.secretsOf || [])
          assert.ok(
            p.secrets.some(x => x.id === s),
            `${a.id}: ${s}`,
          );
        for (const k of [a.when.count, ...(a.when.each || [])]) if (k?.startsWith('anim:')) known(k.slice(5));
      }
    });
    await t.test('every animation draws from start to end', () => {
      const o = p.dress(p.wear[0].id, p.colours[0].id);
      for (const id in p.anims) {
        const n = p.total(id);
        assert.ok(n > 0 && p.fps(id) > 0, id);
        const all = [0, n >> 2, n >> 1, n - 1].map(f => p.draw(id, f, o));
        for (const px of all) {
          assert.equal(px.length, p.W * p.H);
          assert.ok(
            px.every(c => !c || typeof c === 'string'),
            `${id} has a dot that is no colour`,
          );
        }
        assert.ok(
          all.some(px => px.some(Boolean)),
          `${id} shows nothing`,
        ); // one that hides may end empty
      }
    });
    await t.test('the little ones', () => {
      const l = p.little;
      l.names.forEach((_, i) => {
        for (const s of ['resting', 'walking', 'working', 'done', 'happy', 'jumping']) {
          const pic = l.draw(i, s, 3, { dir: 1 });
          drawn(pic.px || pic, pic.w || l.w, pic.h || l.h);
        }
      });
    });
  });

test('endings for somebody else: every one belongs to a secret that exists', () => {
  const eggs = packs.flatMap(p => p.secrets.map(x => `${p.id}:${x.id}`));
  for (const [id, x] of Object.entries(TWISTS)) {
    assert.equal(typeof x.play, 'function', id);
    for (const k of x.for || []) assert.ok(eggs.includes(k), `${id}: ${k}`);
  }
  for (const p of packs) {
    for (const [k, id] of Object.entries(p.copies || {})) {
      assert.ok(eggs.includes(k), `${p.id} copies ${k}`);
      assert.ok(p.anims[id], `${p.id} has no ${id}`);
    }
    for (const k of Object.keys(p.crowd || {})) assert.ok(eggs.includes(`${p.id}:${k}`), `${p.id}: a crowd for ${k}`);
  }
});
test('whoever cuts a wire can do it with drawings of its own, and nobody has to be Gus for it', () => {
  const by = packs.filter(p => TWISTS.wire.by({ pack: p }));
  assert.ok(by.length >= 5);
  for (const p of by) {
    const c = p.cuts;
    assert.ok(!p.blamed, `${p.id} is blamed for it and does it`);
    for (const id of [c.play, c.tell]) assert.ok(p.anims[id], `${p.id}: no ${id}`);
    assert.equal(c.bites.length, 3, `${p.id} needs three bites for it`);
    assert.ok(Math.max(...c.bites) < p.total(c.play), `${p.id} cuts after ${c.play} is over`);
    assert.ok(c.word, `${p.id}: you should read what it does`);
    assert.equal(c.at.length, 2);
  }
});
test('in the water: everybody has a drawing to swim in, or stays at the bottom', () => {
  for (const p of packs) {
    const s = p.swim || {};
    if (s.id) assert.ok(p.anims[s.id], `${p.id}: ${s.id}`);
    if (s.after) assert.ok(p.anims[s.after] || p.states[s.after], `${p.id}: ${s.after}`);
  }
});
test('every achievement has a picture of its own, in colour and in grey', () => {
  for (const p of packs) {
    const all = p.achievements.map(a => icon(p.id, a.id));
    assert.equal(new Set(all).size, all.length, `${p.id}: two achievements look the same`);
    for (const a of p.achievements) {
      assert.ok(hasIcon(p.id, a.id), `${p.id}: ${a.id} (draw it in tools/badges.mjs)`);
      assert.notEqual(icon(p.id, a.id, false), icon(p.id, a.id));
      assert.equal(p.badge(a.id, true).px.length, 24 * 24);
    }
  }
});

test('who is based on somebody else says so everywhere', () => {
  const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/<[^>]+>|\[|\]\([^)]*\)/g, '');
  for (const p of packs.filter(q => q.basedOn))
    for (const f of [
      'README.md',
      'NOTICE.md',
      'plugin/README.md',
      'plugin/NOTICE.md',
      'site/pages/together.html',
      `site/pages/${p.id === 'cobble' ? 'index' : p.id}.html`,
    ]) {
      const text = read(f);
      assert.ok(text.includes(`${p.name} is a fan-made mascot based on ${p.basedOn.what}`), `${p.id} in ${f}`);
      assert.ok(text.includes(`Not affiliated with ${p.basedOn.owner}.`), `${p.id} in ${f}`);
    }
  for (const p of packs.filter(q => q.inspiredBy))
    for (const f of [
      'README.md',
      'NOTICE.md',
      'CREDITS.md',
      'plugin/README.md',
      'plugin/NOTICE.md',
      'site/pages/together.html',
      `site/pages/${p.id}.html`,
    ])
      assert.ok(
        read(f).includes(`Some of ${p.name}'s tricks are inspired by ${p.inspiredBy}. Not affiliated with them.`),
        `${p.id} in ${f}`,
      );
});

test('the window: there is a drawing for it, and everything after it can be played', () => {
  for (const p of packs.filter(q => q.pane)) {
    const { odds, hit, slide, after } = p.pane;
    assert.ok(p.moves.fly && odds > 0 && odds < 0.2, p.id);
    for (const id of [hit, ...after]) assert.ok(p.anims[id], `${p.id}: ${id}`);
    assert.ok(p.anims[hit].once && slide < p.total(hit), p.id);
  }
});

/* The steal-the-show scenes: what is taken looks the same before, during and after */
const by = id => packs.find(p => p.id === id),
  plain = p => p.dress(p.wear[0].id, p.colours[0].id);
test('a thing somebody takes is the one from the easter egg, on the same spot', () => {
  const same = (p, id, f, pic, o) => {
    const px = p.draw(id, f, { ...plain(p), ...o, cycles: 1 }),
      x0 = Math.round(p.feet.x + pic.from[0] - pic.w / 2),
      y0 = p.feet.y - pic.from[1] - pic.h;
    pic.px.forEach((c, i) => {
      if (c) assert.equal(px[(y0 + Math.floor(i / pic.w)) * p.W + x0 + (i % pic.w)], c, `${p.id} ${id}: ${i}`);
    });
  };
  const { sword, glove } = by('cobble').props,
    gus = by('gus');
  same(by('cobble'), 'sword', 62, sword, { taken: true });
  same(by('cobble'), 'snap', 57, { ...glove, px: glove.px.map(c => (c === '#17131c' ? null : c)) });
  same(gus, 'mirror', 82, gus.props.mirror(plain(gus), 82));
});
test('what comes off somebody, and what the mirror shows, looks like what it wears', () => {
  const [gus, brick, rollo] = ['gus', 'brick', 'rollo'].map(by),
    worn = (p, w, c = p.colours[0].id) => p.dress(w, c),
    white = gus.thing('feather', plain(gus)).px;
  for (const { id } of gus.colours.slice(1))
    assert.notDeepEqual(gus.thing('feather', worn(gus, gus.wear[0].id, id)).px, white, `a feather of ${id} Gus`);
  assert.notDeepEqual(gus.thing('feather', worn(gus, 'penguin')).px, white, 'a feather of the penguin');
  assert.notDeepEqual(brick.shake.bits(worn(brick, 'letter')), brick.shake.bits(plain(brick)), 'bits of the letter');
  /* only the mirror itself is compared, not whoever stands in front of it */
  const full = p => p.wear.filter(w => p.slots.full?.includes(w.id));
  for (const { id } of full(gus))
    assert.notDeepEqual(gus.props.mirror(worn(gus, id), 40).px, gus.props.mirror(plain(gus), 40).px, `Gus as ${id}`);
  const glass = dress => rollo.draw('steal-mirror', 60, { ...dress, cycles: 1 }).filter((_, i) => i % rollo.W < 16);
  for (const { id } of full(rollo)) assert.notDeepEqual(glass(worn(rollo, id)), glass(plain(rollo)), `Rollo as ${id}`);
});
test('everybody but a mascot of your own can carry what it takes', () => {
  for (const p of packs) {
    const h = p.hands;
    assert.ok(h.items && h.rect && h.at.length === 2, p.id);
    h.items.probe = (d, x, y) => h.rect(d, Math.round(x + h.at[0]) - 8, Math.round(y + h.at[1]) - 2, 9, 5, '#123456');
    const px = p.draw(p.moves.carry.id, 0, { ...plain(p), item: 'probe' });
    delete h.items.probe;
    assert.ok(px.includes('#123456'), p.id);
  }
});
test('whatever somebody takes is held where its mouth or hand is, and as large as it lies on the floor', () => {
  for (const p of packs)
    for (const q of packs)
      for (const { id } of q.things) {
        if (p === q) continue;
        const item = borrow(p, q, id),
          [mx, my] = holds({ pack: p, dir: p.faces || 1, x: p.feet.x, y: p.feet.y, cell: 1 }),
          o = { ...plain(p), had: true, steady: true, cycles: 1e6 },
          draw = (anim, x) => p.draw(anim, 0, { ...o, item: x }),
          was = draw(p.moves.carry.id, 'nothing'),
          dots = draw(p.moves.carry.id, item).flatMap((c, i) => (c !== was[i] ? [[i % p.W, Math.floor(i / p.W)]] : [])),
          far = Math.min(...dots.map(([x, y]) => Math.hypot(x + 0.5 - mx, y + 0.5 - my))),
          name = `${p.id} with ${item}`;
        assert.ok(far < 6, `${name}: ${far} from its grip`);
        assert.ok(dots.length > q.thing(id).px.filter(Boolean).length * 0.35, `${name}: ${dots.length} dots`);
      }
});
test('an easter egg goes round until somebody is there, and then it ends', async () => {
  const { Animator } = await import('../player/animator.js'),
    p = by('cobble'),
    canvas = {
      getContext: () => ({ createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData() {} }),
    },
    a = new Animator(p, canvas);
  a.dress = plain(p);
  let over = false;
  a.play('sword', { stay: [60, 80] }, 0).then(() => (over = true));
  const fps = p.fps('sword');
  for (let i = 0; i < 400; i++) a.step((i / fps) * 1000);
  assert.ok(a.f >= 60 && a.f < 80, `at ${a.f}`);
  a.go(81, (400 / fps) * 1000);
  for (let i = 400; i < 402; i++) a.step((i / fps) * 1000);
  assert.ok(a.f >= 81 && a.f < 84, `at ${a.f}`);
  for (let i = 402; i < 480; i++) a.step((i / fps) * 1000);
  await null;
  assert.ok(over);
});

test('the bucket hangs from everybody who can carry it, and never goes into the ground', () => {
  for (const p of packs.filter(p => p.hands))
    for (const dir of p.turn === 'dir' ? [1, -1] : [p.faces]) {
      const pet = { pack: p, x: 0, y: 0, cell: 1, dir },
        look = { ...p.dress(p.wear[0].id, p.colours[0]?.id), dir, had: true, steady: true, cycles: 1e6 },
        without = p.draw(p.moves.carry.id, 0, { ...look, item: 'nothing' }),
        px = p.draw(p.moves.carry.id, 0, { ...look, item: pail(pet) }),
        rows = [...px.keys()].filter(i => px[i] !== without[i]).map(i => Math.floor(i / p.W));
      assert.ok(rows.length > 60, `${p.id}: no bucket`);
      assert.ok(Math.max(...rows) <= p.feet.y + 1, `${p.id}: in the ground`);
      /* some of it lies against the mascot itself */
      assert.ok(
        [...px.keys()].some(
          i => px[i] !== without[i] && [1, -1, p.W, -p.W].some(d => without[i + d] && px[i + d] === without[i + d]),
        ),
        `${p.id}: it floats`,
      );
    }
});

test("no line of mortar gets lost while Brick breathes in his chimney's bricks", () => {
  const p = packs.find(q => q.id === 'brick'),
    lines = f => {
      const px = p.draw('idle', f, { outfit: 'chimney', dir: 1 }),
        rows = [];
      for (let y = 0; y < p.H; y++) {
        const n = px.slice(y * p.W, (y + 1) * p.W).filter(c => c === '#e3c3b4').length;
        if (n > 9) rows.push(y);
      }
      return rows;
    },
    was = lines(0);
  assert.ok(was.length > 3);
  for (let f = 1; f < 48; f++) {
    const now = lines(f);
    assert.equal(now.length, was.length, `picture ${f}`);
    now.forEach((y, i) => assert.ok(Math.abs(y - was[i]) < 2, `line ${i} of picture ${f}`));
  }
});

test('the icicles stay as far below the snow on his cap while Brick bobs', () => {
  const p = packs.find(q => q.id === 'brick'),
    gap = f => {
      const px = p.draw('sway', f, { outfit: 'chimney', dir: 1 }),
        count = (y, ...cols) => px.slice(y * p.W, (y + 1) * p.W).filter(c => cols.includes(c)).length;
      let y = 0;
      while (count(y, '#ffffff', '#cdd6ee') < 21) y++;
      while (count(y, '#ffffff', '#cdd6ee') > 20) y++;
      const under = y;
      while (count(y, '#e3c3b4') < 10) y++;
      return y - under;
    },
    was = gap(0);
  for (let f = 1; f < 96; f++) assert.equal(gap(f), was, `picture ${f}`);
});
