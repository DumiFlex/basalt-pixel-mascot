/* The parts of docs/MASCOTS.md that can be counted: every mascot of ours has the whole set, and is in every place.
   How many animations there are of each kind is in kinds.test.mjs. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { packs } from '../dist/pixel-mascots.mjs';
import { SEASONS } from '../player/rules.js';
import { PLAYS } from '../player/band.js';
import { petOf } from '../site/pet.mjs';

const at = f => new URL(`../${f}`, import.meta.url),
  read = f => readFileSync(at(f), 'utf8'),
  page = id => (id === 'cobble' ? 'salty' : id);

/* what the first ones do without, and why. Don't add to it: a new mascot has everything */
const WITHOUT = {
  cobble: ['copies', 'secrets for the winter'],
  rollo: ['secrets on the wall', 'secrets in space', 'cuts', 'state bedtime'], // it is his wire that gets cut
  gus: ['cuts'], // he gets the blame for it
  bruno: ['shake'], // anything can fall out of him
};

for (const p of packs)
  test(`${p.id} has the whole set`, () => {
    const lacks = WITHOUT[p.id] || [],
      few = [];
    const least = (what, n, there) => {
      if (there < n && !lacks.includes(what)) few.push(`${what}: ${there} of ${n}`);
    };
    least('secrets', 28, p.secrets.length);
    least('secrets on the wall', 1, p.secrets.filter(s => s.on === 'wall').length);
    least('secrets in space', 1, p.secrets.filter(s => s.on === 'space').length);
    least('secrets for the winter', 2, p.secrets.filter(s => s.wear).length);
    least('copies', 4, Object.keys(p.copies || {}).length);
    least('cuts', 1, p.cuts ? 1 : 0);
    least('foods', 4, p.foods.length);
    least('things', 8, p.things.length);
    least('looks', 30, p.wear.length);
    least('colours', 4, p.colours.length);
    least('achievements', 8, p.achievements.length);
    least('special moves', 4, (p.acts || []).length);
    least('crowd', 4, Object.keys(p.crowd || {}).length);
    least('pranks', 1, Object.keys(p.pranks || {}).length);
    for (const k of ['slots', 'costume', 'swim', 'shake', 'watches', 'hands', 'gaze']) least(k, 1, p[k] ? 1 : 0);
    for (const k of ['coin', 'shaken', 'woozy', 'slip', 'ready', 'music', 'sing', 'peek', 'bedtime', 'hello', 'meet'])
      least(`state ${k}`, 1, p.states[k]?.length || 0);
    for (const s of Object.keys(SEASONS)) {
      const l = p.wear.filter(w => w.season === s),
        whole = l.filter(w => p.slots?.full?.includes(w.id));
      /* the one for Christmas does for the winter */
      if (s !== 'winter') least(`costume for ${s}`, 1, whole.length);
      least(`something small for ${s}`, 1, l.length - whole.length);
    }
    assert.deepEqual(few, []);
  });

test('every mascot is in every place', () => {
  const missing = [],
    inside = (f, text, id) => {
      if (!read(f).includes(text)) missing.push(`${id} in ${f}: ${text}`);
    },
    there = (f, id) => {
      if (!existsSync(at(f))) missing.push(`${id}: ${f}`);
    };
  /* those with the row of faces */
  const pages = readdirSync(at('site/pages/')).filter(f => read(`site/pages/${f}`).includes('class="who"'));
  for (const p of packs) {
    const { id, name } = p;
    for (const f of [`site/${id}.svg`, `site/card-${id === 'cobble' ? 'all' : id}.png`, `site/pages/${page(id)}.html`])
      there(f, id);
    for (const f of pages) inside(`site/pages/${f}`, `site/${id}.svg`, id);
    for (const f of ['README.md', 'plugin/README.md', 'plugin/docs/DETAIL.md', 'CREDITS.md', 'docs/guides/chatgpt.md'])
      inside(f, name, id);
    inside('site/together.js', `    ${id}: ['`, id);
    inside('site/rooms.js', `function ${id}(p)`, id);
    inside('site/pages/index.html', `data-id="${id}"`, id);
    inside('site/friends.js', `  ${id}: {`, id);
    inside('site/surprise.js', `const ${id} = p =>`, id);
    inside('opencode/src/desktop.js', ` ${id}`, id);
    const drawn = readdirSync(at(`mascots/${id}/emojis/`)).filter(f => f.endsWith('.png'));
    if (drawn.length < 22) missing.push(`${id}: ${drawn.length} of 22 emojis`);
    there(`mascots/${id}/emojis/${id}-emojis.zip`, id);
    for (const a of Object.keys(p.anims)) for (const d of ['gifs', 'gifs/emoji']) there(`mascots/${id}/${d}/${a}.gif`, id);
    if (!PLAYS[id]) missing.push(`${id} plays nothing in the band (player/band.js)`);
    if (!read('player/tunes.js').includes(`'enter-${id}'`)) missing.push(`${id} has no tune to come in with (player/tunes.js)`);
    if (!petOf(p).time(0)) missing.push(`${id} can't be a pet in ChatGPT (site/pet.mjs)`);
  }
  assert.deepEqual(missing, []);
});

/* What touches the ground stays where it is while the mascot moves on, so in the picture it goes the other way. When he walks backwards, the feet
   fit better the wrong way round. Every way of getting about on feet counts, on the ground and under a roof, and to both sides */
const NO_FEET = /^(roll|boulder|fly|glide|skate|slide|sled|float|broom)$/,
  /* Moby lies on his belly and rows with his fins: they can be counted in `walk`; here a wave, a gift or his own belly hides them */
  HIDDEN = { moby: ['run', 'carry', 'sneak'] };
const SPAN = 48;
for (const p of packs)
  test(`${p.id} never walks backwards`, () => {
    const moves = { ...p.moves, ...(p.hang && { hang: p.hang.walk }) },
      wrong = [];
    let counted = 0;
    for (const [move, { id, speed }] of Object.entries(moves)) {
      if (!speed || NO_FEET.test(move) || HIDDEN[p.id]?.includes(move)) continue;
      // one that can be turned is drawn one way only, and the player turns the picture
      for (const dir of p.turn === 'flip' ? [p.faces] : [1, -1]) {
        const from = p.intro(id),
          long = p.total(id) - from - p.outro(id),
          look = { ...p.dress(p.wear[0].id, p.colours[0].id), cycles: 1, dir },
          drawn = Array.from({ length: Math.min(long, SPAN) }, (_, f) => p.draw(id, from + f, look)),
          row = (d, y) => d.slice(y * p.W, (y + 1) * p.W).map(c => c?.length === 7);
        let y = p.feet.y - 1;
        if (move === 'hang') {
          y = 0;
          while (!drawn.some(d => row(d, y).some(Boolean))) y++;
          y++;
        }
        const ground = Array.from({ length: SPAN }, (_, f) => row(drawn[f % drawn.length], y));
        // what never moves says nothing about the direction
        for (let x = 0; x < p.W; x++) if (ground.every(r => r[x])) for (const r of ground) r[x] = false;
        const fits = by => {
          let n = 0;
          for (let k = 1; k <= 8; k++)
            for (let f = 0; f + k < SPAN; f++)
              for (let x = 0; x < p.W; x++) if (ground[f][x] && ground[f + k][Math.round(x - dir * by * k)]) n++;
          return n;
        };
        const right = fits(speed) + fits(1.5 * speed),
          back = fits(-speed) + fits(-1.5 * speed);
        counted++;
        if (right <= back) wrong.push(`${move} (${id}) to the ${dir > 0 ? 'right' : 'left'}: ${right} to ${back}`);
      }
    }
    assert.ok(counted > 0);
    assert.deepEqual(wrong, []);
  });

/* Nook's drawing says of every small visitor which way it walks, and it faces that way. Here: it really goes there */
test('visitors walk the way they face', async () => {
  const { ANIMS, draw, total, kit } = (await import('../mascots/nook/art.js')).default,
    wrong = new Set();
  let seen = 0;
  for (const id of ANIMS) {
    let was = new Map(),
      now = new Map();
    kit.walked = (kind, x, walk) => {
      seen++;
      now.set(kind, x);
      if (was.has(kind) && (x - was.get(kind)) * walk < -0.01) wrong.add(id);
    };
    for (let f = 0; f < total(id); f++) {
      draw(id, f, { outfit: 'none', colour: 'paper' });
      [was, now] = [now, new Map()];
    }
  }
  kit.walked = undefined;
  assert.ok(seen > 0);
  assert.deepEqual([...wrong], []);
});

test('the chicken legs stand where they stand', () => {
  const p = packs.find(q => q.id === 'nook'),
    look = { ...p.dress(p.wear[0].id, p.colours[0].id), dir: p.faces },
    sole = f => p.draw('baba', f, look).slice((p.feet.y - 1) * p.W, p.feet.y * p.W);
  const from = p.intro('baba') + 34,
    still = sole(from).map(c => c?.length === 7);
  for (let f = 0; f < 32; f++)
    sole(from + f).forEach((c, x) => assert.ok(c?.length !== 7 || still[x], `a foot slides in picture ${f}`));
});

/* a thing with parts, turned a little: its parts stay where they are on it */
for (const id of ['bruno', 'gus', 'moby', 'brick', 'nimbo', 'nook'])
  test(`a tool of ${id}'s stays in one piece at every angle`, async () => {
    const { layer, turned, rect } = (await import(`../mascots/${id}/art.js`)).default.kit;
    for (let a = -0.5; a <= 0.5; a += 0.03) {
      const d = layer();
      turned(20, 20, a, 0, 0, () => {
        rect(d, -10, -12, 21, 14, 'head');
        for (const x of [-7, 7]) rect(d, x, -12, 2, 14, 'band');
      });
      const head = layer();
      turned(20, 20, a, 0, 0, () => rect(head, -10, -12, 21, 14, 'head'));
      assert.ok(d.includes('band'));
      d.forEach((c, i) => assert.ok(c !== 'band' || head[i], `a band sticks out at ${a.toFixed(2)}`));
    }
  });

/* In the quiet hours he comes up from below, looks over the edge and goes down again: nothing of him is there before and after */
test('everybody looks over the edge and stays behind it', () => {
  for (const p of packs) {
    const id = p.states.over?.[0];
    if (!id) continue; // he only stands lower
    const look = { ...p.dress(p.wear[0].id, p.colours[0].id), dir: p.faces },
      from = p.intro(id),
      long = p.total(id) - from - p.outro(id),
      below = f =>
        p
          .draw(id, f, look)
          .slice(p.feet.y * p.W)
          .filter(Boolean).length,
      up = Math.max(
        ...Array.from({ length: Math.ceil(long / 4) }, (_, i) => p.draw(id, from + 4 * i, look).filter(Boolean).length),
      );
    assert.ok(up > 60, `${p.name} is seen`);
    assert.ok(below(from + (long >> 1)) < 40, `${p.name} stays behind the edge`);
  }
});

/* a thing between two pixels must not be drawn a pixel wider or narrower: it would wobble all the way it is carried */
test('a thing keeps its shape wherever it is carried', async () => {
  const { createRequire } = await import('node:module');
  const load = createRequire(import.meta.url);
  // a cable hangs from a fixed spot, so its shape follows how far the plug is
  const HANGS = { nimbo: ['plug', 'cable', 'cord'] };
  for (const p of packs) {
    const { ITEMS, W, H } = load(`../mascots/${p.id}/art.js`);
    const wobbles = Object.keys(ITEMS).filter(id => {
      if (HANGS[p.id]?.includes(id)) return false;
      const shapes = new Set();
      for (const [u, v] of [
        [0, 0],
        [0.3, 0.6],
        [0.5, 0.2],
        [0.8, 0.9],
        [0.6, 0.4],
      ]) {
        const d = new Array(W * H).fill(null);
        ITEMS[id](d, 30 + u, 45 + v);
        const on = d.flatMap((c, i) => (c ? [i] : [])),
          left = Math.min(...on.map(i => i % W)),
          top = Math.floor(on[0] / W);
        shapes.add(on.map(i => [(i % W) - left, Math.floor(i / W) - top, d[i]]).join(' '));
      }
      return shapes.size > 1;
    });
    assert.deepEqual(wobbles, [], p.name);
  }
});
