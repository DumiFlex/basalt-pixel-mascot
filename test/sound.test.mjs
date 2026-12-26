import { readFileSync } from 'node:fs';
/* Sounds: every one can be made, every cue is a frame there is, and the rules about when they are silent. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs, cleanSettings } from '../dist/pixel-mascots.mjs';
import { ROUND, SUNG, leadOf, loop, partOf } from '../player/band.js';
import { castCarol, carolFor, hum } from '../player/carol.js';
import { tunesOf } from '../player/tunes.js';
import { VOICES, WORDS } from '../player/voices.js';
import { KIT, SHARED, Sounds, cuesIn, gainOf, lean, recipe } from '../player/sound.js';

/* silent on purpose: standing still for quiet mode, hiding, frozen stiff, and singing, which has its own music */
const QUIET = [
  'quiet',
  'stare',
  'egg-freeze',
  'sing',
  ...['over', 'peek'], // over the edge in the quiet hours
  ...['walk', 'carry', 'pace', 'hang-walk'], // no footsteps, see below
  ...['mic', 'guitar', 'marimba', 'trumpet', 'tuba', 'drums', 'keys', 'squeeze'].map(i => `${i}-wait`),
];

const tunes = tunesOf(KIT);
const gus = packs.find(p => p.id === 'gus');
const sane = (name, x) => {
  const most = name === 'dancepop' || tunes[name] ? 9 : 3; // seconds
  const top = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
  assert.ok(x.every(Number.isFinite), `${name} is broken`);
  assert.ok(top > 0.05 && top <= 0.85, `${name} peaks at ${top}`);
  assert.ok(x.length < most * 44100, `${name} goes on for too long`);
  assert.ok(Math.abs(x[0]) < 0.1 && Math.abs(x.at(-1)) < 0.01, `${name} clicks`);
  assert.ok(Math.abs(x.reduce((n, v) => n + v, 0) / x.length) < 0.01, `${name} pushes the speaker to one side`);
  assert.ok(drone(x) < 0.9, `${name} buzzes on one note for ${drone(x).toFixed(1)} s`);
};
/* the longest time, in seconds, in which neither the loudness nor the height changes */
const drone = x => {
  const N = 1024;
  let most = 0,
    run = 0,
    was = null;
  for (let o = 0; o + N < x.length; o += N) {
    let e = 0,
      turns = 0;
    for (let i = o + 1; i < o + N; i++) {
      e += x[i] ** 2;
      if (x[i] > 0 !== x[i - 1] > 0) turns++;
    }
    const now = [Math.sqrt(e / N), turns],
      same = was && now[0] > 0.03 && Math.abs(now[0] / was[0] - 1) < 0.08 && Math.abs(now[1] - was[1]) <= 1;
    run = same ? run + 1 : 0;
    most = Math.max(most, run);
    was = now;
  }
  return (most * N) / 44100;
};

test('what everybody shares can be made', () => {
  for (const [name, make] of Object.entries(SHARED)) sane(name, make(KIT));
});
for (const p of packs)
  test(`${p.id} sounds right`, () => {
    const { hello, little, cues, soft, make } = p.sounds,
      used = new Set([hello, little]);
    for (const e of Object.values(p.sounds.ends || {}))
      for (const name of Object.values({
        ...e.first,
        ...Object.fromEntries(Object.entries(e.last || {}).map(([k, v]) => [`-${k}`, v])),
      })) {
        assert.ok(recipe(p, name), `no sound called ${name}`);
        used.add(name);
      }
    assert.ok(recipe(p, little), 'the little ones have no voice');
    for (const [name, fn] of Object.entries(make)) sane(name, fn(KIT));
    for (const [id, at] of [...Object.entries(cues), ...Object.entries(soft)]) {
      assert.ok(p.anims[id], `no animation called ${id}`);
      const long = p.total(id) - p.intro(id) - p.outro(id);
      for (const [f, name] of Object.entries(at)) {
        assert.ok(+f < long, `${id} has no frame ${f}`);
        assert.ok(recipe(p, name), `no sound called ${name}`);
        used.add(name);
      }
    }
    /* player/referee.js plays this one by its name */
    if (make.protest) used.add('protest');
    /* and quake() in player/world.js this one, for whoever is thrown into the air */
    if (make.squeak) used.add('squeak');
    for (const name of Object.keys(make)) assert.ok(used.has(name), `nothing plays ${name}`);
    const all = Object.keys(p.anims),
      both = all.filter(id => cues[id] && soft[id]),
      none = all.filter(id => !cues[id] && !soft[id] && !QUIET.includes(id));
    assert.deepEqual(both, [], 'in cues and in soft');
    assert.deepEqual(none, [], 'these animations have no sound (or belong in QUIET)');
  });

/* What the drawings themselves say: dust(d, f - 18, ...) and bang(d, f - 29, ...) begin the moment something hits something */
const LATER = { 'rollo stuck-faint': 1, 'moby ruffle': 1 }; // a few drops that make no noise, and a puff after the fall
for (const p of packs)
  test(`${p.id}: a bang is heard when you see it`, () => {
    const art = readFileSync(new URL(`../mascots/${p.id}/art.js`, import.meta.url), 'utf8').split('\n'),
      late = [];
    for (const id of Object.keys(p.anims)) {
      const line = art.find(l => [`add('${id}',`, `  ${id}: {`, `  '${id}': {`].some(s => l.startsWith(s)));
      if (!line || LATER[`${p.id} ${id}`]) continue;
      const hits = [...line.matchAll(/\b(?:dust|bang|puff|splash)\(d, f - (\d+)/g)].map(m => +m[1]),
        cues = Object.keys(p.sounds.cues[id] || p.sounds.soft[id] || {});
      /* hits that follow each other within half a second share a sound */
      for (const n of hits.filter((n, i) => !i || n - hits[i - 1] > 8))
        if (!cues.some(f => Math.abs(f - n) <= 2)) late.push(`${id} at ${n}: ${cues}`);
    }
    assert.deepEqual(late, []);
  });
test('whoever runs, flees or chases is heard doing it', () => {
  const quiet = ['step', 'rustle', 'page', 'key'];
  for (const p of packs)
    for (const id of ['run', 'flee', 'chase'].filter(id => p.anims[id]))
      assert.ok(
        Object.values(p.sounds.cues[id] || {}).some(n => !quiet.includes(n)),
        `${p.id} ${id}`,
      );
});
test('a jump is a jump: the scream belongs to a fall', () => {
  const { s, heard, pet, end } = stage(),
    p = pet('gus', { player: { id: 'fall', t0: 0 }, answers: true, jumps: 'fall' });
  s.touch();
  s.frames(p, 0, 5);
  assert.equal(heard.length, 0);
  p.jumps = '';
  s.frames(p, 0, 5);
  assert.equal(heard.length, 1);
  end();
});
test('a crowd is never louder than the speakers can take', () => {
  for (const v of [0, 0.3, -0.59]) assert.equal(lean(v), v);
  for (let v = 0; v < 4; v += 0.01) assert.ok(lean(v + 0.01) >= lean(v) && lean(v) < 0.98 && lean(-v) === -lean(v));
});

test('a cue is heard when its frame goes by, and what goes round for long is heard less and less', () => {
  assert.deepEqual(cuesIn(gus, 'honk', 0, 7), []);
  assert.deepEqual(cuesIn(gus, 'honk', 8, 8), ['honk']);
  assert.deepEqual(cuesIn(gus, 'honk', 5, 30), ['honk', 'honk']);
  assert.deepEqual(cuesIn(gus, 'selfie', gus.total('selfie'), 400), [], 'once is once');
  const n = gus.total('work') - gus.intro('work') - gus.outro('work'),
    round = i => cuesIn(gus, 'work', gus.intro('work') + i * n, gus.intro('work') + i * n + n - 1).length;
  assert.ok(round(0) > 3 && round(3) === round(0) && !round(5) && round(8));
  assert.deepEqual(cuesIn(gus, 'eat', 0, gus.intro('eat') + 8), ['munch'], 'taking it out first counts for nothing');
  assert.deepEqual(cuesIn({ ...gus, sounds: undefined }, 'honk', 0, 60), []);
});

test('sounds are off unless the host starts with them, and odd volumes are put right', () => {
  const here = { ids: ['gus'], places: ['box'] };
  assert.equal(cleanSettings(null, here).sound, false);
  assert.equal(cleanSettings({ sound: 'yes', volume: 'loud' }, here).sound, false);
  const loud = { ...here, defaults: { sound: true } };
  assert.equal(cleanSettings(null, loud).sound, true);
  assert.equal(cleanSettings({ size: 'small' }, loud).sound, true);
  assert.equal(cleanSettings({ sound: false }, loud).sound, false, 'whoever switched it off keeps it off');
  assert.equal(cleanSettings({ volume: 99 }, here).volume, 10);
  assert.equal(cleanSettings({ sound: true, volume: -3 }, here).volume, 0);
  assert.equal(gainOf(0), 0);
  assert.ok(gainOf(3) < gainOf(7) && gainOf(10) <= 1);
});

/* a page with speakers that only write down what they are asked for */
function stage(settings = {}, slow = false) {
  let t = 0;
  const heard = [],
    made = [],
    node = () => ({ connect: () => node(), gain: { value: 0, setTargetAtTime() {} }, pan: {}, playbackRate: {} });
  class Context {
    constructor() {
      made.push(this);
    }
    state = slow ? 'suspended' : 'running';
    get currentTime() {
      return this.stopped ?? t / 1000;
    }
    destination = {};
    createGain = node;
    createBuffer = (_, n, rate) => ({ duration: n / rate, copyToChannel() {} });
    createBufferSource = () => {
      const from = {
        ...node(),
        playbackRate: { setTargetAtTime() {} },
        start: () => heard.push(t),
        stop: () => (from.stopped = true),
      };
      made.last = from;
      return from;
    };
    resume = async () => {
      if (slow) await new Promise(() => {});
    };
    suspend = async () => {};
    close = async () => {};
  }
  const world = {
      settings: { sound: true, volume: 5, ...settings },
      calm: () => world.quiet,
      quiet: false,
      pets: [],
      packs,
      layer: { clientWidth: 800 },
    },
    s = new Sounds(world, { Context, time: () => t });
  globalThis.document = { hidden: false, hasFocus: () => true };
  const pet = (id, x = {}) => ({ id, pack: packs.find(p => p.id === id), x: 100, player: { id: 'honk', t0: t }, ...x });
  return { s, world, heard, made, pet, wait: ms => (t += ms), end: () => s.close() };
}
test('a tune goes on for as long as the picture does, and no longer', () => {
  const { s, heard, made, pet, wait, end } = stage(),
    brick = pet('brick', { player: { id: 'groove', rate: 1, length: 192, f: 4 } });
  s.touch();
  s.frames(brick, 4, 4);
  assert.equal(heard.length, 1);
  const over = f => {
    wait(6000);
    brick.player.f = f;
    s.frames(brick, f, f);
    made.last.onended();
  };
  over(100);
  assert.equal(heard.length, 2, 'once more, he is still at it');
  over(185);
  assert.equal(heard.length, 2, 'not for the last moment');
  brick.player.f = 4;
  s.frames(brick, 4, 4);
  assert.equal(heard.length, 3);
  wait(6000);
  made.last.onended();
  assert.equal(heard.length, 3, 'the page stands still');
  end();
});
test('a tune comes back when something kept it from going on', () => {
  const { s, world, pet, wait, end } = stage(),
    cobble = pet('cobble', { player: { id: 'moonride', rate: 1, length: 1e6, f: 4 } }),
    seen = new Set(),
    tunes = () => {
      if (s.tune) seen.add(s.tune);
      return seen.size;
    },
    go = f => {
      cobble.player.f = f;
      s.frames(cobble, f, f);
    };
  s.touch();
  go(3);
  assert.equal(tunes(), 1);
  /* three others make a noise just when it starts over */
  s.voices.push(...[1, 2, 3].map(() => ({ gain: { gain: { setTargetAtTime() {} } }, from: { stop() {} }, c: s.out })));
  wait(100);
  go(84);
  s.tune.from.onended();
  assert.equal(tunes(), 2, 'a crowd does not end it');
  /* you type for a moment */
  world.quiet = true;
  go(90);
  assert.equal(s.tune, null);
  go(91);
  assert.equal(tunes(), 2);
  world.quiet = false;
  go(92);
  assert.equal(tunes(), 3);
  /* he has arrived */
  cobble.player.id = 'walk';
  go(1);
  assert.equal(s.tune, null);
  go(2);
  assert.equal(tunes(), 3, 'and that is the end of it');
  end();
});
test('whoever you pick says hello, one at a time, and not in quiet mode', () => {
  const { s, world, heard, end } = stage(),
    [gus, rollo] = ['gus', 'rollo'].map(id => packs.find(p => p.id === id));
  s.hello(gus);
  assert.equal(heard.length, 1);
  s.hello(rollo);
  assert.equal(heard.length, 2);
  assert.ok(s.voices.length + !!s.tune === 1, 'the one before stops');
  s.hello({ id: 'mine' });
  world.quiet = true;
  s.hello(gus);
  world.quiet = false;
  world.settings.sound = false;
  s.hello(gus);
  assert.equal(heard.length, 2);
  end();
});
test('switched off is silent, whoever asks for a sound', () => {
  for (const settings of [{ sound: false }, { volume: 0 }]) {
    const { s, heard, pet, end } = stage(settings),
      brick = pet('brick');
    s.touch();
    s.cue(brick, 'hop'); // a jump asks for this one itself
    s.effect('thump', { x: 100 });
    s.play(brick.pack, 'hop');
    assert.equal(heard.length, 0);
    end();
  }
});
test('nothing is heard before you touched the page, while it is quiet, or in another window', () => {
  const { s, world, heard, pet, end } = stage(),
    gus = pet('gus');
  s.frames(gus, 8, 8);
  assert.equal(heard.length, 0, 'nobody touched the page yet');
  s.touch({ isTrusted: false });
  s.frames(gus, 8, 8);
  assert.equal(heard.length, 0, 'a script is not a touch');
  s.touch({ isTrusted: true });
  world.quiet = true;
  s.frames(gus, 8, 8);
  world.quiet = false;
  document.hasFocus = () => false;
  s.frames(gus, 8, 8);
  document.hasFocus = () => true;
  world.settings.sound = false;
  s.frames(gus, 8, 8);
  assert.equal(heard.length, 0);
  world.settings.sound = true;
  s.frames(gus, 8, 8);
  assert.equal(heard.length, 1);
  end();
});
test('what you see is what you hear, and what you did comes through a crowd', () => {
  const { s, heard, pet, end } = stage(),
    play = (id, anim, f, x) => s.frames(pet(id, { player: { id: anim, t0: 0 }, ...x }), f, f);
  s.touch();
  play('gus', 'work', 62);
  assert.equal(heard.length, 1, 'typing by himself');
  play('gus', 'idle', 13);
  assert.equal(heard.length, 1, 'just standing there');
  play('gus', 'idle', 13, { answers: true });
  assert.equal(heard.length, 2, 'you wanted to see that');
  play('gus', 'honk', 8);
  play('moby', 'horn', 9);
  assert.equal(heard.length, 3, 'one more, and then there is enough going on');
  play('rollo', 'tap-blep', 0, { answers: true });
  assert.equal(heard.length, 4, 'you tapped it');
  end();
});
test('nobody hears them walk or run, unless it is part of a story', () => {
  const FEET = ['step', 'patter', 'gallop', 'thump', 'slap', 'knock'];
  for (const { id, moves, hang, sounds } of packs) {
    for (const move of [moves.walk, moves.run, moves.carry, hang?.walk, { id: 'pace' }].filter(Boolean)) {
      const l = Object.values({ ...sounds.cues[move.id], ...sounds.soft[move.id] });
      assert.deepEqual(l.filter(n => FEET.includes(n)), [], `${id} ${move.id}`); // prettier-ignore
    }
    const at = sounds.soft[moves.sneak?.id];
    if (!at) continue;
    for (const [n, x] of [
      [0, {}],
      [1, { scene: {} }],
      [1, { answers: true }],
    ]) {
      const { s, heard, pet, end } = stage(),
        f = +Object.keys(at)[0];
      s.touch();
      s.frames(pet(id, { player: { id: moves.sneak.id }, ...x }), f, f);
      assert.equal(heard.length, n, `${id} sneaks`);
      end();
    }
  }
});
test('a run has a voice once, and wings are heard at the start and fade out', () => {
  const { s, world, pet, wait, end } = stage(),
    loud = [],
    go = (p, f, id) => {
      loud.length = 0;
      p.player = { id, t0: 0 };
      for (let i = 0; i < f; i++) {
        s.frames(p, i, i);
        s.voices = [];
        wait(60);
      }
      return [...loud];
    };
  s.play = (pack, name, side, o) => loud.push(o.loud * o.ease) && 0;
  s.touch();
  for (const { id, moves, sounds } of packs) {
    const run = moves.run?.id;
    if (!sounds.cues[run] || sounds.calls) continue; // a beak that opens is heard every time: gus.test.mjs
    world.pets = [1];
    const p = pet(id),
      l = go(p, 480, run).filter(v => v > 0);
    assert.ok(l.length === 1 && l[0] <= 0.6, `${id} runs: ${l}`);
    assert.ok(!go(p, 100, run).some(v => v > 0), 'a short stop changes nothing');
    wait(20000);
    assert.ok(
      go(p, 100, run).some(v => v > 0),
      'it sets off anew',
    );
    world.pets = [1, 2, 3];
    assert.ok(go(pet(id), 480, run)[0] < l[0], 'softer when there are more');
    world.pets = [1];
    for (const x of [{ scene: {} }, { cast: {} }, { answers: true }])
      assert.ok(
        go(pet(id, x), 480, run).every(v => v > 0.2),
        'part of the story, or what you wanted to see',
      );
    if (moves.fly?.id !== 'fly') continue;
    const air = go(pet(id), 480, 'fly').filter(v => v > 0);
    assert.ok(air.length > 1 && air.length <= 4 && air.every((v, i) => !i || v < air[i - 1]), `${id} flies: ${air}`);
  }
  const typing = go(pet('gus'), gus.intro('work') + 480, 'work');
  assert.ok(typing.at(-1) > 0 && typing.at(-1) < typing[0] * 0.5, 'typing gets softer, but goes on');
  end();
});
test('Nimbo lands softly: nothing rings on after he was thrown', () => {
  const { sounds } = packs.find(p => p.id === 'nimbo'),
    long = name => recipe({ id: 'nimbo', sounds }, name)(KIT).length / 44100;
  assert.ok(long('squeak') < 0.3, 'over before he is down');
  assert.deepEqual(Object.values(sounds.cues.land), ['poof', 'fill']);
  assert.ok(long('poof') < 0.35 && long('fill') < 0.45);
});
test('the megaphone is silent before it is put away', () => {
  const at = gus.sounds.cues.loud,
    last = Math.max(...Object.keys(at)),
    x = recipe(gus, at[last])(KIT),
    top = Math.max(...x.map(Math.abs));
  let n = x.length;
  while (Math.abs(x[n - 1]) < top * 0.05) n--;
  assert.ok(last + (n / 44100) * 16 < 82, 'he lowers it while it still sounds');
});
test('no echo rings on without what made it', () => {
  const { s, pet, end } = stage(),
    faded = [];
  s.fade = v => faded.push(v);
  s.touch();
  const gus = pet('gus', { player: { id: 'loud', f: 34 } });
  s.cue(gus, 'blare');
  s.settle(gus);
  assert.equal(faded.length, 0, 'he is still at it');
  gus.player = { id: 'idle', f: 0 };
  s.settle(gus);
  s.settle(gus);
  assert.equal(faded.length, 1, 'he does something else by now');
  s.cue(gus, 'step');
  gus.player = { id: 'walk', f: 0 };
  s.settle(gus);
  assert.equal(faded.length, 1, 'as good as over');
  const scene = {};
  s.effect('crowd', { scene });
  s.effect('groan', {});
  s.cut(scene);
  assert.equal(faded.length, 2, 'a scene that is cut short takes its own noise along');
  end();
});
test('no tune plays on, or starts anew, while its instrument is put away', () => {
  for (const { id: who, sounds, anims, intro, outro, total } of packs)
    for (const id of Object.keys(sounds.cues).filter(i => !anims[i].once && outro(i))) {
      const { s, pet, end } = stage(),
        faded = [];
      s.fade = v => faded.push(v);
      s.touch();
      const length = total(id),
        out = length - outro(id),
        p = pet(who, { player: { id, f: intro(id), length, rate: 1 } }),
        at = `${who}: ${id}`;
      s.play(p.pack, 'part', 0, { pet: p });
      s.settle(p);
      assert.equal(faded.length, 0, `${at} is still being played`);
      p.player.f = out - 2;
      assert.ok(!s.lasts(p), `${at} doesn't start anew just before it is put away`);
      p.player.f = out;
      s.settle(p);
      assert.equal(faded.length, 1, `${at} stops when it is put away`);
      p.player.on = true; // it stays in hand for what comes next
      p.player.length = out;
      assert.ok(!s.packing(p), at);
      end();
    }
});
test('nobody sings into the next note of the carol', () => {
  for (const { id, sounds } of packs.filter(p => p.id !== 'nimbo'))
    // he rings, like the glass he is made of
    for (const d of [0.175, 0.35, 1.05]) {
      const x = KIT.mix((sounds.sing || hum)(KIT, 64, d)),
        top = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
      let n = x.length;
      while (Math.abs(x[n - 1]) < top * 0.25) n--;
      assert.ok(n / 44100 < d + 0.03, `${id} holds ${d} s for ${(n / 44100).toFixed(2)} s`);
    }
});
test('there is one tune at a time, and it ends with what it belongs to', () => {
  const { s, heard, pet, end } = stage(),
    a = pet('gus', { player: { id: 'roll', t0: 0 } }),
    b = pet('moby', { player: { id: 'banana', t0: 0 } });
  s.touch();
  s.frames(a, 4, 4);
  s.frames(b, 4, 4);
  assert.equal(heard.length, 1);
  a.player = { id: 'honk', t0: 1 };
  s.frames(a, 1, 1);
  s.frames(b, 4, 4);
  assert.equal(heard.length, 2);
  assert.equal(s.tune.pet, b);
  end();
});
test('the carol has a part for everybody, and somebody always has the tune', () => {
  const ids = packs.map(p => p.id),
    long = carolFor(ids).length;
  for (let n = 1; n <= ids.length; n++)
    for (let i = 0; i < ids.length; i++) {
      const some = [...ids, ...ids].slice(i, i + n),
        cast = castCarol([...some, 'morel']),
        { parts, words } = carolFor(some);
      assert.equal(cast.size, n + 1);
      assert.equal([...cast.values()].filter(c => c.part === 'melody').length, n + 1 > 7 ? 2 : 1);
      assert.deepEqual(Object.keys(parts).sort(), some.slice().sort());
      for (const l of Object.values(parts)) assert.ok(l.every(([at, d]) => at >= 0 && at + d <= long + 0.01));
      assert.ok(words.every(([at, text]) => at < long && text));
    }
});
test('they sing on one clock, only the others are heard beside it, and it can be stopped', async () => {
  const { s, world, heard, pet, end } = stage(),
    all = ['gus', 'moby'].map(id => pet(id));
  s.touch();
  const song = await s.sing(all),
    notes = heard.length;
  assert.equal(notes, 46 + 47);
  s.frames(all[0], 8, 8);
  assert.equal(heard.length, notes);
  s.frames(pet('bruno', { player: { id: 'flee', t0: 0 } }), 5, 5);
  assert.equal(heard.splice(notes).length, 1, 'somebody who runs around screaming is no part of the choir');
  song.stop();
  song.stop();
  s.frames(all[0], 8, 8);
  assert.equal(heard.length, notes + 1);
  end();
  world.settings.sound = false;
  (await s.sing(all)).stop();
  assert.equal(heard.length, notes + 1);
});
test('the band is one tune with a part for everybody, and Gus is late', () => {
  const ids = packs.map(p => p.id),
    ends = x => x.flat(9).map(c => [c.at, c.at + c.x.length / 44100]);
  assert.equal(leadOf(ids), 'bruno');
  assert.equal(leadOf(['brick', 'gus']), 'gus');
  for (const id of ids.filter(i => i !== 'brick'))
    for (const lead of [true, false]) {
      const part = ends(partOf(KIT, id, lead));
      assert.ok(part.length && part.every(([a, b]) => a >= 0 && b <= ROUND + 0.3), `${id} plays outside the bars`);
      const late = part.filter(([a]) => a >= ROUND * 0.95);
      assert.equal(late.length > 0, id === 'gus', `${id} and the end of the round`);
    }
  const line = readFileSync(new URL('../mascots/gus/art.js', import.meta.url), 'utf8').match(/const LINE = (.*);/)[1];
  assert.deepEqual(JSON.parse(line).slice(0, -1), SUNG.map(([i, , d]) => [i, Math.min(d, 60 - i)]), 'his beak follows what he sings'); // prettier-ignore
  assert.ok(partOf(KIT, 'morel', false, hum).length, 'a guest hums along');
  assert.equal(loop(new Float32Array(44100 * 9).fill(1), 44100)[0], 2, 'what rings on is heard in the next round');
});
test('in the band you hear who plays, and the others as they are', async () => {
  const { s, world, heard, pet, end } = stage(),
    all = ['gus', 'moby', 'cobble'].map(id => pet(id));
  s.touch();
  const band = await s.jam(all);
  assert.equal(heard.length, 3, 'all parts run from the start');
  s.frames(all[0], 8, 8);
  assert.equal(heard.length, 4, 'he is not in it yet');
  band.join(all[0]);
  s.frames(all[0], 8, 8);
  assert.equal(heard.length, 4);
  band.rest(all[0]);
  s.frames(all[0], 8, 8);
  assert.equal(heard.length, 5);
  band.stop();
  assert.equal(s.song, null);
  world.settings.sound = false;
  const none = await s.jam(all);
  none.join(all[0]);
  none.rest(all[0]);
  none.stop();
  end();
});
test('music under a scene can stop, and gives way to nobody but you', () => {
  const { s, heard, pet, end } = stage(),
    m = s.score('tiptoe', { loop: true });
  assert.equal(heard.length, 0, 'nobody touched the page yet');
  m.stop();
  s.touch();
  const n = s.score('tiptoe', { loop: true });
  assert.equal(heard.length, 1);
  s.frames(pet('moby', { player: { id: 'banana', t0: 0 } }), 4, 4);
  assert.equal(heard.length, 1);
  n.slow(0.5, 2);
  n.stop(true);
  assert.equal(s.tune, null);
  s.muted.add(1);
  assert.ok(s.sings(1));
  for (const p of packs) for (const name of ['giggle', 'squeak']) sane(`${p.id} ${name}`, recipe(p, name)(KIT));
  end();
});
test('speakers that take long to wake, or have died, lose no sound', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const slow = stage({}, true),
    gus = slow.pet('gus', { wanted: true, answers: true });
  slow.s.touch();
  slow.s.frames(gus, 8, 8);
  assert.equal(slow.heard.length, 1, 'begun while they still wake, so it is heard as soon as they are there');
  t.mock.timers.tick(2000);
  slow.s.frames(gus, 26, 26);
  assert.equal(slow.made.length, 2, 'these never woke, so there are new ones');
  slow.end();

  const { s, made, heard, pet, wait, end } = stage(),
    moby = pet('moby', { player: { id: 'horn', t0: 0 }, wanted: true, answers: true });
  s.touch();
  s.frames(moby, 9, 9);
  await Promise.resolve();
  await Promise.resolve();
  made[0].stopped = 0; // the computer was asleep: it says it is running, but its clock stands still
  wait(20000);
  s.frames(moby, 9, 9);
  assert.equal(made.length, 2);
  assert.equal(heard.length, 2);
  end();
});
test('typing makes them quiet, but not for what you click right after it', () => {
  const { s, world, heard, pet, end } = stage();
  world.calm = asked => !asked;
  s.touch();
  s.frames(pet('gus'), 8, 8);
  assert.equal(heard.length, 0);
  s.frames(pet('gus', { wanted: true, answers: true }), 8, 8);
  assert.equal(heard.length, 1);
  end();
});
test('what you ask to see is heard every time, also when you look at another window', () => {
  const { s, heard, pet, wait, end } = stage(),
    at = 50 + gus.intro('selfie');
  s.touch();
  for (let i = 1; i <= 5; i++) {
    s.frames(pet('gus', { player: { id: 'selfie', t0: i }, wanted: true, answers: true }), at, at);
    assert.equal(heard.length, i);
    wait(500);
  }
  document.hasFocus = () => false;
  s.frames(pet('gus', { player: { id: 'selfie', t0: 9 }, wanted: true, answers: true }), at, at);
  assert.equal(heard.length, 6);
  end();
});
test('the little ones have a voice, and answer one after another', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const { s, world, heard, pet, wait, end } = stage(),
    kid = look => ({ look, x: 200, pet: pet('gus') }),
    pass = ms => (wait(ms), t.mock.timers.tick(ms));
  s.touch();
  for (let i = 0; i < 12; i++) s.small(kid(i));
  assert.equal(heard.length, 1, 'not all in the same moment');
  pass(160);
  assert.equal(heard.length, 2);
  pass(2000);
  assert.equal(heard.length, 5, 'a dozen of them is no choir');
  world.quiet = true;
  s.small(kid(2));
  assert.equal(heard.length, 5);
  end();
});

test('nothing on a mascot is both worked out and written to', () => {
  const text = readFileSync(new URL('../player/pet.js', import.meta.url), 'utf8');
  for (const [, name] of text.matchAll(/^ {2}get (\w+)\(/gm))
    assert.ok(text.includes(`  set ${name}(`) || !new RegExp(`this\\.${name} = `).test(text), `${name} can only be read`);
});

test('a mascot from a file, which has no sounds of its own, jumps without an error', () => {
  const played = [],
    s = {
      on: true,
      may: true,
      voices: [],
      ready: new Map(),
      sings: () => false,
      quiet: () => false,
      side: () => 0,
      play: (pack, name) => played.push(name),
    };
  const pack = { states: { idle: ['idle'] } };
  Sounds.prototype.cue.call(s, { pack, player: { id: 'leap' }, answers: false }, 'hop');
  assert.deepEqual(played, ['hop']);
});

/* higher and faster, the way a mascot's settings do it */
const faster = {
  ...KIT,
  chip: (at, d, f, o) => KIT.chip(at / 1.6, d / 1.6, Array.isArray(f) ? f.map(([t, x]) => [t, x * 1.5]) : f * 1.5, o),
};
for (const [id, v] of Object.entries(VOICES))
  test(`the ready-made voice ${id} can say everything`, () => {
    assert.ok(v.name && v.about, 'nobody knows what it is');
    assert.deepEqual(Object.keys(v.make), WORDS);
    for (const k of [KIT, faster])
      for (const w of WORDS) {
        const x = v.make[w](k);
        sane(`${id} ${w}`, x);
        assert.ok(x.length < 1.8 * 44100, `${id} ${w} takes too long`);
      }
    assert.ok(v.make.hello(faster).length < v.make.hello(KIT).length * 0.85, 'it has a speed of its own');
    for (const name of ['giggle', 'squeak']) sane(`${id} ${name}`, recipe({ id, sounds: v }, name)(KIT));
    for (const [n, d] of [[v.tone, 0.25], [60, 0.7], [72, 0.7]]) sane(`${id} sings`, KIT.mix(v.sing(KIT, n, d), { loud: 0.8 })); // prettier-ignore
  });
test('where sound is allowed from the start they are heard when they arrive, and nowhere else', () => {
  for (const state of ['running', 'suspended']) {
    const { s, heard, pet, end } = stage({}, state === 'suspended'),
      gus = pet('gus');
    s.prepare(gus, 'honk');
    s.frames(gus, 8, 8);
    assert.equal(heard.length, state === 'running' ? 1 : 0, state);
    end();
  }
});
test('stereo or the same in both ears, also for what is playing already', () => {
  const { s, world, pet, end } = stage(),
    gus = pet('gus');
  s.touch();
  s.frames(gus, 8, 8);
  const { into } = s.table;
  assert.equal(into.channelCount, 2);
  world.settings.ears = 'single';
  s.ears();
  assert.equal(into.channelCount, 1);
  assert.equal(into.channelCountMode, 'explicit');
  end();
});
test('both ears hear the same, unless somebody chose stereo', () => {
  const rules = { ids: ['gus'], places: ['floor'] },
    ears = (raw, o) => cleanSettings(raw, { ...rules, ...o }).ears;
  assert.equal(ears(null), 'single');
  assert.equal(ears({ ears: 'left' }), 'single');
  assert.equal(ears({ ears: 'stereo', volume: 3 }), 'single', 'saved while everybody had it');
  assert.equal(ears({ ears: 'stereo', ownEars: true }), 'stereo');
  assert.equal(ears({}, { defaults: { ears: 'stereo' } }), 'stereo', 'a host may start with it');
  assert.equal(cleanSettings({ ears: 'single', ownEars: true }, rules).ownEars, undefined);
});
test('switched off, at no volume or in quiet mode nobody makes a sound, whatever they do', () => {
  for (const [what, settings, quiet] of [
    ['off', { sound: false }],
    ['no volume', { volume: 0 }],
    ['quiet', {}, true],
  ])
    for (const { id, anims, sounds } of packs) {
      const { s, world, heard, pet, end } = stage(settings);
      world.quiet = !!quiet;
      s.touch();
      for (const answers of [false, true]) {
        const p = pet(id, { answers });
        world.pets = [p];
        for (const a of Object.keys(anims)) {
          p.player = { id: a, f: 0, length: 200, rate: 1 };
          s.prepare(p, a);
          s.frames(p, 0, 200);
        }
        for (const name of [...Object.keys(SHARED), ...Object.keys(sounds?.make || {})]) {
          s.cue(p, name);
          s.effect(name, { by: p });
          s.effect(name, { x: 5, asked: answers });
          s.score(name, { asked: answers });
        }
        s.small({ pet: p, look: 1, x: 5 });
        s.enter(p, answers);
        s.hello(p.pack);
      }
      assert.equal(heard.length, 0, `${id}, ${what}`);
      end();
    }
});
test('what is sounding stops when you switch it off, make them quiet or go to another tab', () => {
  for (const change of [
    w => (w.settings.sound = false),
    w => (w.settings.volume = 0),
    w => (w.quiet = true),
    () => (document.hidden = true),
  ]) {
    const { s, world, heard, made, pet, end } = stage(),
      brick = pet('brick', { player: { id: 'groove', rate: 1, length: 192, f: 4 } });
    s.touch();
    s.obey();
    s.frames(brick, 4, 4);
    s.obey();
    assert.equal(heard.length, 1);
    assert.ok(!made.last.stopped, 'nothing changed yet');
    change(world);
    s.obey();
    assert.ok(made.last.stopped);
    assert.equal(s.tune, null);
    end();
  }
});
