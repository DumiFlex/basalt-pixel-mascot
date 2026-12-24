/* A mascot made of pictures and a list of steps, turned into a pack like the ones in mascots/. Nothing in the file is ever
   run: `m` has been through check() in format.js, and the pictures are only looked at.

   custom(m, images, tags)   images: { 'sheet.png': { width, height, data } }, tags: what Aseprite wrote, see open.js
                             gives { pack, problems }, pack is null when a drawing it needs isn't there

   An animation that is missing is played with one that is there, moved by the player: see STAND and MOVES. */
import { achievementsFor, reach } from './book.js';
import { badge } from './icons.js';
import { COIN } from './coin.js';
import { HEARD, LIMITS, MOTIONS, STATES, TUNES } from './format.js';
import { SOFT, auto, moved as noises, speech } from './noises.js';
import { MARKS, PICS, PLAYED, larger, mirrored } from './pictures.js';
import { clamp } from './rules.js';
import { runner } from './steps.js';
import { hill } from './util.js';
import { WORDS } from './voices.js';

const TAU = Math.PI * 2;
/* For every state: which of the drawn ones will do, and else how the standing one is moved. `mark` is shown over its head */
const STAND = {
  idle: {},
  quiet: { use: ['idle'] },
  moment: { use: ['happy', 'wave'], move: 'nod' },
  thinking: { use: ['work'], move: 'nod', slow: 2, mark: 'thinking' },
  writing: { use: ['work'], move: 'nod', mark: 'writing' },
  tool: { use: ['read', 'work'], move: 'lean', slow: 1.6, mark: 'tool' },
  subagents: { use: ['work', 'wave'], move: 'nod', slow: 2 },
  calling: { use: ['wave', 'shout', 'happy'], move: 'hop' },
  thanks: { use: ['happy', 'wave'], move: 'nod', mark: 'done' },
  compacting: { use: ['sleep', 'work'], move: 'doze', slow: 3 },
  waiting: { use: ['wave'], move: 'hop', mark: 'waiting' },
  done: { use: ['happy', 'jump'], move: 'hop', mark: 'done' },
  failed: { use: ['sad'], move: 'droop', slow: 1.6, mark: 'failed' },
  asleep: { use: ['sleep'], move: 'doze', slow: 3, mark: 'asleep' },
  waking: { move: 'squash' },
  tap: { use: ['happy'], move: 'squash', mark: 'tap' },
  tickle: { use: ['happy'], move: 'shake' },
  drag: { use: ['fall'], move: 'shake' },
  air: { use: ['fall', 'jump'], still: true },
  land: { move: 'squash', once: true, quick: true },
  kick: { move: 'lean', quick: true },
  hungry: { use: ['sad'], move: 'droop', slow: 1.6, mark: 'hungry' },
  full: { use: ['happy'], move: 'grow' },
  growing: { use: ['happy'], move: 'grow', mark: 'done' },
  hello: { use: ['wave', 'happy'], move: 'hop' },
  meet: { use: ['wave', 'happy'], move: 'nod' },
  give: { move: 'lean', item: 'down' },
  coin: { move: 'lean', item: 'coin' },
  party: { use: ['happy'], move: 'hop' },
  scared: { move: 'shake' },
  faint: { move: 'fall', once: true },
  revive: { move: 'getup', once: true },
  leap: { use: ['jump'], move: 'squash', once: true },
  hero: { use: ['happy'], move: 'grow' },
  slip: { move: 'fall', once: true },
  snubbed: { use: ['sad'], move: 'droop' },
  sing: { move: 'nod', mark: 'singing', open: 'shout' },
  music: { move: 'nod', plays: true },
  ready: { plays: true, still: true },
};
/* t goes from 0 to 1. up, side: moved by so many pixels; sx, sy: wider, taller; turn: round its feet; spin: round its middle */
const MOVES = {
  hop: t => ({ up: 9 * Math.abs(Math.sin(t * TAU)), sy: 1 + 0.07 * Math.cos(t * TAU * 2), sx: 1 - 0.05 * Math.cos(t * TAU * 2) }),
  nod: t => ({ turn: 0.075 * Math.sin(t * TAU) }),
  shake: t => ({ side: Math.round(1.4 * Math.sin(t * TAU * 6)) }),
  squash: t => ({ sy: 1 - 0.24 * hill(t) * Math.cos(t * 6), sx: 1 + 0.15 * hill(t) * Math.cos(t * 6) }),
  droop: t => ({ sy: 1 - 0.15 * Math.sin(Math.min(1, t * 1.4) * Math.PI), turn: 0.05 * hill(t) }),
  fall: t => ({ turn: (TAU / 4) * Math.min(1, t * 2.2) ** 2 }),
  getup: t => ({ turn: (TAU / 4) * (1 - Math.min(1, t * 1.5)) ** 1.5 }),
  grow: t => ({ sx: 1 + 0.16 * hill(t), sy: 1 + 0.16 * hill(t) }),
  lean: t => ({ turn: 0.2 * hill(t) }),
  spin: t => ({ spin: TAU * t * t * (3 - 2 * t), up: 14 * hill(t) }),
  duck: t => ({ sy: 1 - 0.68 * Math.min(1, t * 5, (1 - t) * 5), sx: 1 + 0.16 * Math.min(1, t * 5, (1 - t) * 5) }),
  doze: t => ({ sy: 0.93 + 0.03 * Math.sin(t * TAU), sx: 1.03 - 0.015 * Math.sin(t * TAU) }),
  munch: t => ({ sy: 1 - 0.07 * Math.abs(Math.sin(t * TAU * 2)), sx: 1 + 0.04 * Math.abs(Math.sin(t * TAU * 2)) }),
};
/* how it lies there after a stand-in `slip`, for as long as it slides on */
const LYING = [14, 27];
const MOVE_FPS = 20,
  MOVE_FRAMES = 28;
/* the easter eggs of one that has none of its own */
const EGGS = [
  {
    id: 'flip',
    name: 'Did you see that?',
    hint: 'It has been practising',
    steps: [
      { do: 'play', what: 'idle', move: 'spin', rate: 1.2 },
      { do: 'wait', ms: 250 },
      { do: 'play', what: 'idle', move: 'spin', rate: 1.6, times: 2 },
      { do: 'burst', colours: ['#ffd45e', '#ffffff', '#ff8fa8'], from: 'head', count: 18 },
      { do: 'play', what: 'done' },
    ],
  },
  {
    id: 'big',
    name: 'Everybody is big sometimes',
    hint: 'It ate something odd',
    steps: [
      { do: 'grow', size: 2.2, ms: 700 },
      { do: 'shake', force: 5 },
      { do: 'play', what: 'hero' },
      { do: 'grow', size: 0.5, ms: 500 },
      { do: 'wait', ms: 900 },
      { do: 'grow', size: 1, ms: 400 },
      { do: 'play', what: 'tap' },
    ],
  },
  {
    id: 'gang',
    name: 'The whole gang',
    hint: 'It has a few friends about its own shape',
    steps: [
      { do: 'play', what: 'calling' },
      {
        do: 'all',
        steps: [
          { do: 'little', act: 'happy', count: 4, ms: 5000 },
          { do: 'play', what: 'party', times: 4 },
        ],
      },
    ],
  },
];

/* ---- pictures ---- */
const HEX = Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, '0'));
/* one part of an image as a list of colours, k by k pixels made into one */
function cut(img, x0, y0, w, h, k = 1, coarse = false) {
  const W = Math.ceil(w / k),
    H = Math.ceil(h / k),
    out = new Array(W * H).fill(null),
    d = img.data;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let r = 0,
        g = 0,
        b = 0,
        a = 0;
      for (let j = 0; j < k; j++)
        for (let i = 0; i < k; i++) {
          const p = x0 + x * k + i,
            q = y0 + y * k + j;
          if (p < 0 || q < 0 || p >= img.width || q >= img.height) continue;
          const n = (q * img.width + p) * 4,
            s = d[n + 3];
          r += d[n] * s;
          g += d[n + 1] * s;
          b += d[n + 2] * s;
          a += s;
        }
      const solid = a / (k * k);
      if (k > 1 ? solid < 110 : solid < 12) continue;
      const c = v => HEX[coarse ? Math.min(255, Math.round(v / a / 8) * 8) : Math.round(v / a)];
      out[y * W + x] = '#' + c(r) + c(g) + c(b) + (k > 1 || solid > 243 ? '' : HEX[Math.round(solid)]);
    }
  return { w: W, h: H, px: out };
}
const empty = p => !p.px.some(Boolean);
const bounds = p => {
  let x0 = p.w,
    x1 = -1,
    y0 = p.h,
    y1 = -1;
  p.px.forEach((c, i) => {
    if (!c) return;
    const x = i % p.w,
      y = (i / p.w) | 0;
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  });
  return x1 < 0 ? null : { x0, x1, y0, y1 };
};
/* Moves what is in an eye's place: everything that isn't its main colour. It stays on that colour, so it never runs into an
   outline, and what only reaches in from the side of the place (a brim, a lid) stays where it is */
function shiftEye(px, W, left, top, w, h, wx, wy) {
  const at = (c, r) => (top + r) * W + left + c,
    count = new Map();
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) count.set(px[at(c, r)], (count.get(px[at(c, r)]) || 0) + 1);
  const plain = [...count].sort((a, b) => b[1] - a[1])[0][0],
    seen = new Set(),
    parts = [];
  for (let r = 0; r < h; r++)
    for (let c = 0; c < w; c++) {
      if (px[at(c, r)] === plain || seen.has(at(c, r))) continue;
      const part = [],
        todo = [[c, r]];
      seen.add(at(c, r));
      while (todo.length) {
        const [a, b] = todo.pop();
        part.push([a, b, px[at(a, b)]]);
        for (const [d, e] of [
          [a + 1, b],
          [a - 1, b],
          [a, b + 1],
          [a, b - 1],
        ]) {
          if (d < 0 || e < 0 || d >= w || e >= h || seen.has(at(d, e)) || px[at(d, e)] === plain) continue;
          seen.add(at(d, e));
          todo.push([d, e]);
        }
      }
      parts.push(part);
    }
  const free = parts.filter(p => p.every(([c, r]) => c > 0 && r > 0 && c < w - 1 && r < h - 1)),
    eye = (free.length ? free : parts).flat(),
    own = new Set(eye.map(([c, r]) => at(c, r))),
    open = (a, b) => a >= 0 && b >= 0 && a < w && b < h && (px[at(a, b)] === plain || own.has(at(a, b))),
    /* how much of it lies against something else, so it doesn't end up glued to an outline */
    against = (dx, dy) =>
      eye.reduce(
        (n, [c, r]) =>
          n +
          [at(c + dx + 1, r + dy), at(c + dx - 1, r + dy), at(c + dx, r + dy + 1), at(c + dx, r + dy - 1)].filter(
            i => px[i] !== plain && !own.has(i),
          ).length,
        0,
      ),
    rest = against(0, 0),
    fits = (dx, dy) => eye.every(([c, r]) => open(c + dx, r + dy)) && against(dx, dy) <= rest;
  let dx = Math.round(wx),
    dy = Math.round(wy);
  while (dx && !fits(dx, 0)) dx -= Math.sign(dx);
  while (dy && !fits(dx, dy)) dy -= Math.sign(dy);
  if (!dx && !dy) return;
  for (const i of own) px[i] = plain;
  for (const [c, r, v] of eye) px[at(c + dx, r + dy)] = v;
}

/* where the top of a drawing is: how high, and the middle of its uppermost rows. Hats follow that */
const crown = p => {
  const b = bounds(p);
  if (!b) return [0, 0];
  let n = 0,
    sum = 0;
  for (let y = b.y0; y < Math.min(p.h, b.y0 + 5); y++)
    for (let x = 0; x < p.w; x++)
      if (p.px[y * p.w + x]) {
        n++;
        sum += x;
      }
  return [sum / n, b.y0];
};
/* more colours than a drawing has: a photo, or one with soft edges. Fewer are enough, and much less to remember */
const rich = img => {
  const seen = new Set();
  for (let i = 0; i < img.data.length; i += 4 * 7)
    if (img.data[i + 3] > 12) seen.add((img.data[i] << 16) | (img.data[i + 1] << 8) | img.data[i + 2]);
  return seen.size > 1500;
};

export function custom(m, images, tags = null) {
  const problems = [],
    bad = (at, text) => void problems.push({ at, text, level: 'error' }),
    tip = (at, text) => void problems.push({ at, text, level: 'tip' }),
    stop = () => ({ pack: null, problems });
  const sheet = images[m.sheet.file];
  if (!sheet) return (bad('sheet.file', `there is no ${m.sheet.file} beside mascot.json`), stop());
  const k = m.sheet.shrink || 1,
    coarse = new Map(),
    soft = img => (coarse.has(img) ? coarse : coarse.set(img, rich(img))).get(img);
  let [cw, ch] = m.sheet.cell || tags?.size || [0, 0];
  if (!cw || !ch) return (bad('sheet.cell', 'is missing: how large is one picture, like [48, 48]?'), stop());
  if (cw / k > LIMITS.cell || ch / k > LIMITS.cell)
    return (
      bad(
        'sheet.cell',
        `is ${cw} by ${ch}, the largest is ${LIMITS.cell}. Add "shrink": ${Math.ceil(Math.max(cw, ch) / LIMITS.cell)}`,
      ),
      stop()
    );
  const columns = Math.floor(sheet.width / cw),
    rows = Math.floor(sheet.height / ch);
  if (!tags && (columns < 1 || rows < 1))
    return (bad('sheet.cell', `is ${cw} by ${ch}, but the whole sheet is only ${sheet.width} by ${sheet.height}`), stop());
  if (!tags && (sheet.width % cw || sheet.height % ch))
    tip(
      'sheet.cell',
      `is ${cw} by ${ch}, and the sheet is ${sheet.width} by ${sheet.height}: that leaves a strip over. Is the size right?`,
    );

  /* ---- animations: a list of pictures each, `at` is where on the sheet, `for` how many ticks it stays ---- */
  const A = Object.create(null),
    cells = new Map();
  /* one drawing of the sheet, by where it is. `file` is another sheet laid out the same, for costumes */
  const [sw, sh] = [cw, ch];
  const cell = (r, file = m.sheet.file) => {
    const key = `${file}:${r.x},${r.y}`;
    if (!cells.has(key)) {
      const img = images[file],
        p = cut(img, r.x, r.y, r.w ?? sw, r.h ?? sh, k, k > 1 || soft(img));
      if (r.dx || r.dy || p.w !== Math.ceil(sw / k)) {
        const W = Math.ceil(sw / k),
          H = Math.ceil(sh / k),
          px = new Array(W * H).fill(null),
          dx = Math.round((r.dx || 0) / k),
          dy = Math.round((r.dy || 0) / k);
        p.px.forEach((c, i) => {
          const x = (i % p.w) + dx,
            y = ((i / p.w) | 0) + dy;
          if (c && x >= 0 && y >= 0 && x < W && y < H) px[y * W + x] = c;
        });
        cells.set(key, { w: W, h: H, px });
      } else cells.set(key, p);
    }
    return cells.get(key);
  };
  const drawn = tags ? { ...Object.fromEntries(Object.keys(tags.anims).map(n => [n, {}])), ...m.animations } : m.animations;
  let count = 0;
  for (const [n, a] of Object.entries(drawn)) {
    const p = `animations.${n}`;
    let l, times;
    if (tags && a.row === undefined) {
      const t = tags.anims[n];
      if (!t) {
        bad(p, `there is no tag "${n}" in the Aseprite file. It has: ${Object.keys(tags.anims).join(', ')}`);
        continue;
      }
      l = t.map(x => x.at);
      times = a.fps ? null : a.times || t.map(x => x.ms);
    } else {
      if (a.row >= rows) {
        bad(`${p}.row`, `is ${a.row}, but the sheet only has the rows 0 to ${rows - 1}`);
        continue;
      }
      const from = a.from || 0,
        at = c => ({ x: c * cw, y: a.row * ch });
      if (Array.isArray(a.frames)) l = a.frames;
      else {
        let last = columns;
        while (last > from && empty(cell(at(last - 1)))) last--;
        const there = last - from;
        if (there < 1) {
          bad(`${p}.row`, `is ${a.row}, and that row is empty${from ? ` from column ${from} on` : ''}`);
          continue;
        }
        if (a.frames > columns - from) {
          bad(`${p}.frames`, `is ${a.frames}, but row ${a.row} only has room for ${columns - from}`);
          continue;
        }
        if (a.frames > there)
          tip(
            `${p}.frames`,
            `is ${a.frames}, but row ${a.row} has ${there} drawings: the rest would be invisible, so it stops there`,
          );
        l = Array.from({ length: Math.min(a.frames || there, there) }, (_, i) => from + i);
      }
      const off = l.find(c => c >= columns);
      if (off !== undefined) {
        bad(`${p}.frames`, `names column ${off}, but the sheet only has 0 to ${columns - 1}`);
        continue;
      }
      l = l.map(at);
      times = a.times;
    }
    count += l.length;
    if (l.every(r => empty(cell(r)))) {
      bad(p, 'is empty: nothing is drawn there');
      continue;
    }
    /* pictures that stay for different times: each is played for as many ticks as it needs */
    let fps = a.fps || 8,
      hold = l.map(() => 1);
    if (times) {
      const t = l.map((_, i) => times[i] ?? times[times.length - 1]),
        tick = clamp(Math.min(...t), 33, 500);
      hold = t.map(x => clamp(Math.round(x / tick), 1, 60));
      fps = 1000 / tick;
    }
    const seq = l.flatMap((_, i) => new Array(hold[i]).fill(i)),
      sum = (from, to) => hold.slice(from, to).reduce((s, x) => s + x, 0),
      intro = Math.min(a.intro || 0, l.length - 1),
      outro = Math.min(a.outro || 0, l.length - 1 - intro);
    A[n] = {
      ...a,
      first: l.map((_, i) => sum(0, i)),
      at: l,
      seq,
      fps,
      intro: sum(0, intro),
      outro: outro ? sum(-outro) : 0,
      frames: l.length,
    };
  }
  if (count > LIMITS.frames) bad('animations', `come to ${count} pictures, ${LIMITS.frames} is the most`);
  for (const n of ['idle', 'walk'])
    if (!A[n] && !problems.some(p => p.at.startsWith(`animations.${n}`) && p.level === 'error'))
      bad(
        `animations.${n}`,
        tags
          ? `is missing. Name one of the tags "${n}": there are ${Object.keys(tags.anims).join(', ') || 'none'}`
          : 'is missing. Every mascot needs idle and walk',
      );
  if (m.nature?.flies && !A.fly) bad('nature.flies', 'needs an animation "fly"');
  if (problems.some(p => p.level === 'error')) return stop();
  cw = Math.ceil(cw / k);
  ch = Math.ceil(ch / k);

  /* ---- its body ---- */
  const still = cell(A.idle.at[0]),
    box = bounds(still) || bounds(cell(A.idle.at.find(r => !empty(cell(r))))),
    /* the file counts in pixels of the sheet, from here on it is drawn pixels */
    given = (v, by = k) => v && v.map(x => Math.round(x / by)),
    foot = given(m.feet) || [Math.round((box.x0 + box.x1 + 1) / 2), box.y1 + 1],
    feet = [clamp(foot[0], 0, cw), clamp(foot[1], 1, ch)],
    [bw, bh] = m.body
      ? given(m.body).map((v, i) => clamp(v, 6, i ? ch : cw))
      : [Math.max(8, box.x1 - box.x0 + 1), Math.max(8, box.y1 - box.y0 + 1)],
    faces = m.faces === 'left' ? -1 : 1,
    top0 = crown(still),
    pt = m.points || {},
    points = {
      head: given(pt.head) || [Math.round(top0[0]), box.y0],
      neck: given(pt.neck) || [feet[0], Math.round(feet[1] - bh * 0.5)],
      hand: given(pt.hand) || [Math.round(feet[0] + faces * (bw * 0.5 + 3)), Math.round(feet[1] - bh * 0.36)],
      mouth: given(pt.mouth) || [Math.round(feet[0] + faces * bw * 0.34), Math.round(feet[1] - bh * 0.55)],
    };
  if (feet[0] < box.x0 - 4 || feet[0] > box.x1 + 4)
    tip(
      'feet',
      `is at ${feet.join(', ')}, and the drawing is somewhere else (${box.x0} to ${box.x1} across). It will stand beside itself`,
    );

  /* room round the drawing: for lying down, for hats, for what it holds and the coin it puts in front of itself */
  const need = Math.max(46, bh + 8),
    ox = Math.max(6, need - feet[0]),
    right = Math.max(6, need - (cw - feet[0])),
    oy = Math.max(26, Math.ceil(bh * 0.2) + 18),
    W = cw + ox + right,
    H = Math.ceil(oy + feet[1] + Math.max(4, ch - feet[1])),
    fx = feet[0] + ox,
    fy = feet[1] + oy;

  /* ---- small pictures ---- */
  const pics = Object.create(null);
  for (const [n, p] of Object.entries(PICS)) pics[n] = p;
  for (const [n, p] of Object.entries(m.pictures || {})) {
    const at = `pictures.${n}`,
      img = images[p.file || m.sheet.file];
    if (!img) {
      bad(`${at}.file`, `there is no ${p.file} beside mascot.json`);
      continue;
    }
    const [x, y, w, h] = p.at || [0, 0, img.width, img.height],
      s = p.file ? 1 : k;
    if (x + w > img.width || y + h > img.height || !w || !h)
      bad(`${at}.at`, `goes past the edge of the picture, which is ${img.width} by ${img.height}`);
    else if (w / s > LIMITS.cell || h / s > LIMITS.cell) bad(`${at}.at`, `is ${w} by ${h}, the largest is ${LIMITS.cell}`);
    else if (empty((pics[n] = cut(img, x, y, w, h, s, soft(img))))) bad(at, 'is empty: nothing is drawn there');
  }
  const outfits = Object.create(null);
  for (const [i, o] of (m.outfits || []).entries()) {
    outfits[o.id] = o;
    if (!o.sheet) continue;
    const img = images[o.sheet];
    if (!img) bad(`outfits[${i}].sheet`, `there is no ${o.sheet} beside mascot.json`);
    else if (img.width !== sheet.width || img.height !== sheet.height)
      bad(
        `outfits[${i}].sheet`,
        `is ${img.width} by ${img.height}, but has to be as large as the sheet, ${sheet.width} by ${sheet.height}`,
      );
  }
  if (problems.some(p => p.level === 'error')) return stop();

  /* ---- one picture of an animation, dressed, on the full canvas ---- */
  const put = (out, pic, x, y) => {
    for (let i = 0; i < pic.px.length; i++) {
      const c = pic.px[i];
      if (!c) continue;
      const a = x + (i % pic.w),
        b = y + ((i / pic.w) | 0);
      if (a >= 0 && b >= 0 && a < W && b < H) out[b * W + a] = c;
    }
  };
  const PIN = {
    head: p => [p.w / 2, p.h - 1],
    neck: p => [p.w / 2, 1],
    hand: p => [p.w / 2, p.h / 2],
    full: p => [p.w / 2, p.h],
  };
  /* where the head and the others are in this picture: said in the file, or as far moved as the top of the drawing is */
  const spot = (a, i, on, px) => {
    if (on === 'full') return feet;
    const own = a[on];
    if (own === false) return null;
    if (own) return given(own[Math.min(i, own.length - 1)]);
    const [x, y] = crown(px),
      share = { head: 1, neck: 0.7, hand: 0.4, mouth: 0.9 }[on];
    return [points[on][0] + Math.round((x - top0[0]) * share), points[on][1] + Math.round((y - top0[1]) * share)];
  };
  const made = new Map(),
    KEEP = Math.max(24, Math.floor(1.6e6 / (W * H)));
  const base = (n, i, wear, colour) => {
    const a = A[n],
      r = a.at[i],
      key = `${n},${i},${wear},${colour}`;
    let out = made.get(key);
    if (out) return out;
    const on = wear
        .split('+')
        .map(x => outfits[x])
        .filter(Boolean),
      suit = on.find(x => x.sheet),
      px = cell(r, suit?.sheet),
      plain = suit ? cell(r) : px,
      swap = (m.colours || []).find(c => c.id === colour)?.swap,
      dress = back => {
        for (const o of on) {
          if (!o.picture || !!o.behind !== back) continue;
          const at = spot(a, i, o.on, plain),
            pic = pics[o.picture],
            pin = given(o.pin, m.pictures?.[o.picture]?.file ? 1 : k) || PIN[o.on](pic);
          if (at) put(out, pic, ox + Math.round(at[0] - pin[0]), oy + Math.round(at[1] - pin[1]));
        }
      };
    out = new Array(W * H).fill(null);
    dress(true);
    put(out, swap ? { ...px, px: px.px.map(c => (c && swap[c]) || c) } : px, ox, oy);
    dress(false);
    if (made.size >= KEEP) made.delete(made.keys().next().value);
    made.set(key, out);
    return out;
  };
  /* the same picture, moved: every point looks up where it came from */
  const moved = (src, { up = 0, side = 0, sx = 1, sy = 1, turn = 0, spin = 0 }) => {
    const out = new Array(W * H).fill(null),
      a = -(turn + spin) * faces,
      c = Math.cos(a),
      s = Math.sin(a),
      /* round its middle for a somersault; lying down it rests on its side and not in the ground */
      cy = spin ? bh / 2 : 0,
      lift = up + Math.abs(Math.sin(turn)) * bw * 0.42;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const p = x + 0.5 - fx - side,
          q = y + 0.5 - fy + lift + cy,
          u = Math.floor((p * c - q * s) / sx + fx),
          v = Math.floor((p * s + q * c - cy) / sy + fy);
        if (u >= 0 && v >= 0 && u < W && v < H) out[y * W + x] = src[v * W + u];
      }
    }
    return out;
  };
  /* leaning n points to the side: all above a row goes one along, for n rows that are far enough apart. Those rows are the ones
     where the step shows least, such as under a cap or at a neck */
  const leaned = (src, n) => {
    const by = Math.sign(n),
      rows = [];
    for (let q = Math.round(fy - bh * 0.85); q < fy - bh * 0.12; q++) {
      let d = 0;
      for (let c = 1; c < W - 1; c++) {
        const under = src[(q + 1) * W + c];
        d += (src[q * W + c - by] !== under) - (src[q * W + c] !== under);
      }
      rows.push([d, q]);
    }
    rows.sort((a, b) => a[0] - b[0]);
    const steps = [];
    for (const [, q] of rows) if (steps.length < Math.abs(n) && steps.every(r => Math.abs(r - q) > bh * 0.15)) steps.push(q);
    if (!steps.length) return src;
    const out = src.slice();
    for (let y = 0; y < H; y++) {
      const go = by * steps.filter(q => y <= q).length;
      if (go)
        for (let x = 0; x < W; x++) out[y * W + x] = src[y * W + x - go] && x >= go && x - go < W ? src[y * W + x - go] : null;
    }
    return out;
  };
  /* taller or lower by n rows. The row that comes in twice or goes is the one that looks most like the next, so no outline
     gets thick or lost */
  const tall = (src, n) => {
    let out = src;
    for (let r = Math.abs(n); r > 0; r--) {
      let row = 0,
        best = Infinity;
      for (let q = Math.round(fy - bh * 0.7); q < fy - bh * 0.15; q++) {
        let d = 0;
        for (let c = 0; c < W; c++) d += out[q * W + c] !== out[(q + 1) * W + c];
        if (d < best) [best, row] = [d, q];
      }
      const next = out.slice();
      if (n > 0) next.splice(0, row * W, ...out.slice(W, (row + 1) * W));
      else next.splice(0, (row + 1) * W, ...new Array(W).fill(null), ...out.slice(0, row * W));
      out = next;
    }
    return out;
  };
  /* ---- looking at the pointer ----
     With its own pictures for it, else its eyes move in their places and it leans over a little */
  const looks = m.looks || {},
    eyes = (looks.eyes || []).map(e => given(e)).map(([x, y, w, h]) => [x, y, Math.max(1, w), Math.max(1, h)]);
  const looking = ({ k, x, y }) => {
    if (k < 0.5) return null;
    const ahead = x * faces,
      way = Math.abs(y) > Math.abs(x) ? (y < 0 ? 'up' : 'down') : ahead > 0 ? 'ahead' : 'behind',
      n = Math.max(Math.abs(x), Math.abs(y)) > 0.3 && looks[way];
    return n && A[n] ? n : null;
  };
  const follow = (src, a, i, { k, x, y }) => {
    let out = src;
    if (eyes.length) {
      const [hx, hy] = crown(cell(a.at[i])),
        [mx, my] = [ox + Math.round(hx - top0[0]), oy + Math.round(hy - top0[1])];
      out = src.slice();
      for (const [l, t, w, h] of eyes) {
        shiftEye(
          out,
          W,
          mx + l,
          my + t,
          w,
          h,
          x * k * clamp(Math.round(w * 0.3), 1, 3),
          y * k * clamp(Math.round(h * 0.25), 1, 2),
        );
      }
    }
    return tall(leaned(out, Math.round(x * k * clamp(bh * 0.06, 1, 4))), -Math.round(y * k * clamp(bh * 0.05, 1, 3)));
  };

  /* ---- which animation is for what ---- */
  const plan = Object.create(null),
    anims = Object.create(null),
    states = Object.create(null),
    title = n => n[0].toUpperCase() + n.slice(1).replace(/-/g, ' ');
  for (const [n, a] of Object.entries(A)) {
    plan[n] = { a: n, fps: a.fps };
    anims[n] = { name: a.name || STATES[n] || title(n), group: 'Drawn', once: !!a.once };
    for (const s of new Set([...(a.for || []), ...(Object.hasOwn(STATES, n) ? [n] : [])])) (states[s] ||= []).push(n);
  }
  const missing = [];
  const standIn = (s, from, x) => {
    const n = `auto-${s}`,
      fps = x.move ? MOVE_FPS : A[from].fps;
    plan[n] = { ...x, a: from, fps: fps * (x.quick ? 1.6 : 1) };
    anims[n] = { name: STATES[s] || title(s), group: 'Stand-in', once: !!x.once };
    return n;
  };
  for (const [s, x] of Object.entries(STAND)) {
    if (states[s]) continue;
    const own = (x.use || []).find(n => A[n] || states[n]);
    if (own) states[s] = A[own] ? [own] : states[own];
    else {
      /* the mouth is open where it shouts */
      const open = x.open && [x.open, ...(states[x.open] || [])].find(n => A[n]);
      states[s] = [standIn(s, open || 'idle', { ...x, end: !!open })];
      missing.push(s);
    }
  }
  /* its instrument: large enough for it, and turned the way it looks */
  const voice = speech(m.id, m.sound),
    toy = PLAYED[voice.plays],
    big = Math.max(1, Math.round(bh / 44)),
    band = toy && {
      at: toy.at,
      mid: { trumpet: 0.45, tuba: 0.4, microphone: 0.2 }[voice.plays] ?? 0.5,
      shots: toy.shots.map(s => larger(faces < 0 ? mirrored(s) : s, big)),
    };
  if (!band)
    /* it sings along */
    for (const s of ['music', 'ready']) if (missing.includes(s)) states[s] = s === 'music' ? states.sing : states.quiet;
  if (A.eat) plan['auto-eat'] = { a: 'eat', fps: A.eat.fps, item: 'mouth' };
  else plan['auto-eat'] = { a: 'idle', fps: MOVE_FPS, move: 'munch', item: 'mouth', rounds: 2 };
  anims['auto-eat'] = { name: 'Eating', group: A.eat ? 'Drawn' : 'Stand-in', once: false };
  /* how it takes being chased */
  const chased = m.nature?.chased;
  if (chased === 'ignore') states.unmoved ||= states.quiet;
  if (chased === 'hide') states.hide ||= [standIn('hide', 'idle', { move: 'duck', slow: 2.4 })];
  if (chased === 'hit-back') states.stomp ||= [standIn('stomp', 'idle', { move: 'squash', once: true })];
  const length = (n, cycles = 1) => {
    const p = plan[n],
      a = A[p.a];
    if (p.move) return Math.round(MOVE_FRAMES * (p.slow || 1)) * (p.rounds || 1) * cycles;
    if (p.still) return (p.plays ? 40 : 1) * cycles;
    return a.intro + (a.seq.length - a.intro - a.outro) * cycles + a.outro;
  };
  /* ---- what is heard when ---- */
  const cues = {},
    daily = {},
    ends = {},
    placed = {},
    known = new Set([...HEARD, ...TUNES].filter(w => voice.make[w] || !WORDS.includes(w)));
  /* the drawings round its mouth, and how far up and down each picture goes */
  const shot = (a, i) => {
    const p = cell(a.at[i]),
      b = bounds(p) || { y0: 0, y1: 0 },
      [x, y] = spot(a, i, 'mouth', p),
      r = Math.max(2, Math.round(bh / 9));
    return {
      top: b.y0,
      bottom: b.y1 + 1,
      mouth: Array.from(
        { length: (2 * r + 1) ** 2 },
        (_, j) => p.px[(y - r + ((j / (2 * r + 1)) | 0)) * p.w + x - r + (j % (2 * r + 1))] || '',
      ),
    };
  };
  for (const [n, a] of Object.entries(A)) {
    const own =
        a.sounds === false
          ? {}
          : a.sounds ||
            auto(
              a.at.map((_, i) => shot(a, i)),
              { name: n, also: a.for, floor: feet[1], heavy: !!m.nature?.weight && m.nature.weight !== 'light' },
            ),
      len = a.seq.length;
    placed[n] = { sounds: own, auto: a.sounds === undefined, pictures: a.at.length, seq: a.seq };
    const into =
      SOFT.includes(n) || (a.for || []).some(s => SOFT.includes(s)) || ['walk', 'sneak', 'work', 'read', 'sleep'].includes(n)
        ? daily
        : cues;
    for (const [i, what] of Object.entries(own)) {
      const t = a.first[i];
      if (t === undefined || !known.has(what)) continue;
      if (t < a.intro) ((ends[n] ||= {}).first ||= {})[t] = what;
      else if (t >= len - a.outro) ((ends[n] ||= {}).last ||= {})[t - len + a.outro] = what;
      else (into[n] ||= {})[t - a.intro] = what;
    }
  }
  for (const [s, x] of Object.entries(STAND)) {
    const id = `auto-${s}`;
    if (plan[id] && x.move && !x.still) (SOFT.includes(s) ? daily : cues)[id] = noises(s, x.move, length(id));
  }
  if (A.eat) for (const l of [cues, ends]) l.eat && (l['auto-eat'] = l.eat);
  else cues['auto-eat'] = noises('eat', 'munch', Math.round(MOVE_FRAMES));
  /* a drawing with a move on top, for steps that ask for it */
  const mixed = (n, move) => {
    const id = `${n}~${move}`;
    if (!plan[id]) {
      const p = plan[n] || plan[states[n]?.[0]] || plan.idle;
      plan[id] = { ...p, move, fps: MOVE_FPS };
      anims[id] = {
        name: `${anims[n]?.name || title(n)}, ${MOTIONS[move].toLowerCase()}`,
        group: 'Stand-in',
        once: ['fall', 'getup'].includes(move),
      };
      cues[id] = noises(p.a, move, Math.round(MOVE_FRAMES * (p.slow || 1)));
    }
    return id;
  };

  /* the picture on which it calls out, for singing with an open mouth */
  const wide = n => {
    const l = Object.entries(placed[n].sounds).filter(([, w]) => WORDS.includes(w)),
      [i] = l.find(([, w]) => w === 'call') || l.at(-1) || [A[n].at.length - 1];
    return Math.min(+i, A[n].at.length - 1);
  };
  const draw = (id, f, o = {}) => {
    const roof = id.startsWith('roof:'),
      n = roof ? id.slice(5) : id,
      p = plan[n] || plan.idle,
      a = A[p.a],
      cycles = o.cycles || 1,
      all = length(plan[n] ? n : 'idle', cycles),
      wear = o.outfit || 'plain',
      colour = o.colour || 'own';
    let t = 0,
      i;
    if (p.move) {
      const round_ = Math.round(MOVE_FRAMES * (p.slow || 1));
      t = p.once || anims[n]?.once ? Math.min(1, f / (round_ - 1)) : (f % round_) / round_;
      /* the drawing itself goes on at its own pace, and where one round follows the other nothing jumps */
      i = p.end ? wide(p.a) : a.seq[Math.floor((f * a.fps) / MOVE_FPS) % a.seq.length];
    } else if (p.still) i = a.seq[Math.min(a.seq.length - 1, Math.floor(a.seq.length / 2))];
    else {
      const loop = a.seq.length - a.intro - a.outro,
        j = Math.min(f, all - 1),
        x = j < a.intro ? j : j >= all - a.outro ? a.seq.length - (all - j) : a.intro + ((j - a.intro) % loop);
      i = a.seq[clamp(x, 0, a.seq.length - 1)];
    }
    /* it looks at the pointer, and may have a picture of its own for that */
    const gaze = !p.move && !roof && o.gaze,
      turned = gaze && looking(gaze);
    let out = turned
      ? base(turned, A[turned].seq[Math.floor((f * A[turned].fps) / a.fps) % A[turned].seq.length], wear, colour)
      : base(p.a, i, wear, colour);
    if (gaze && !turned) out = follow(out, a, i, gaze);
    /* from one drawing to the next it gives in a little, so it doesn't just jump */
    if (o.mix < 1 && !p.move) out = moved(out, { sy: 1 - 0.09 * hill(o.mix), sx: 1 + 0.05 * hill(o.mix) });
    const own = out,
      write = () => (out === own ? (out = out.slice()) : out);
    if (p.move) out = moved(out, MOVES[p.move](t));
    /* what it holds */
    const lent = Object.hasOwn(hands.items, o.item || '') && hands.items[o.item],
      pic = p.item === 'coin' ? COIN : !lent && o.item && thing(o.item);
    if (lent) {
      const [x, y] = spot(a, i, 'hand', cell(a.at[i])) || points.hand;
      lent(write(), ox + x, oy + y);
    }
    if (p.plays && band) {
      const { at, shots } = band,
        shot = shots[p.still ? 0 : Math.floor(t * 8) % 2],
        [x, y] = at === 'floor' ? [feet[0] + faces * (bw / 2 - 2), feet[1]] : spot(a, i, at, cell(a.at[i])) || points[at],
        left = Math.round(ox + x + (at === 'hand' ? -shot.w / 2 : faces > 0 ? 0 : -shot.w)),
        up = p.still || at === 'floor' ? 0 : Math.floor(t * 8) % 2;
      put(write(), shot, left, Math.round(oy + y - (at === 'floor' ? shot.h : shot.h * band.mid)) - up);
    }
    if (pic) {
      const plain = cell(a.at[i]),
        at = spot(a, i, p.item === 'mouth' ? 'mouth' : 'hand', plain) || points.hand;
      let [x, y] = [ox + at[0], oy + at[1]];
      const e = clamp((t || f / Math.max(1, all - 1)) * 1.7, 0, 1),
        down = e * e * (3 - 2 * e);
      if (p.item === 'down') y += (fy - pic.h / 2 - y) * down;
      if (p.item === 'coin') {
        x += (fx + faces * 34.5 - x) * down;
        y += (fy - pic.h / 2 - y) * down;
      }
      /* a bite at a time, from the side its mouth is on */
      const q = p.item === 'mouth' ? clamp(Math.floor(((f + 1) / all) * 5) / 4, 0, 1) * pic.w : 0,
        left = q && { ...pic, px: pic.px.map((c, j) => ((faces > 0 ? j % pic.w : pic.w - 1 - (j % pic.w)) < q ? null : c)) };
      put(write(), left || pic, Math.round(x - pic.w / 2), Math.round(y - pic.h / 2));
    }
    if (p.mark && o.shadow !== false) {
      const l = MARKS[p.mark],
        mark = l[Math.floor(f / 9) % l.length],
        at = [ox + points.head[0] + faces * 9, oy + points.head[1] - 3],
        pic = o.flip ? mirrored(mark) : mark;
      /* a dark rim, so it can be seen on any page */
      const rim = { ...pic, px: pic.px.map(c => c && '#2b2433') },
        x = Math.round(at[0] - pic.w / 2),
        y = Math.round(at[1] - pic.h);
      write();
      for (const [dx, dy] of [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ])
        put(out, rim, x + dx, y + dy);
      put(out, pic, x, y);
    }
    if (!roof) return out;
    const over = new Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) over[(H - 1 - y) * W + x] = out[y * W + x];
    return over;
  };
  /* what it can carry that belongs to somebody else (hands.js, twists.js) */
  const hands = {
    items: Object.create(null),
    at: [0, 0],
    up: true, // a sword points up in a hand
    rect: (d, x, y, w, h, c) => {
      for (let j = Math.max(0, y); j < Math.min(H, y + h); j++)
        for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) d[j * W + i] = c;
    },
  };
  const thing = n => {
    const x = goods.find(y => y.id === n);
    return pics[x?.picture] || pics.gift;
  };

  /* ---- moving about ---- */
  const pace = n => A[n]?.speed || clamp((bw * 0.7) / (A[n] || A.walk).seq.length, 0.4, 4),
    moves = { walk: { id: 'walk', speed: pace('walk') } };
  moves.run = A.run ? { id: 'run', speed: A.run.speed || pace('walk') * 1.8 } : { ...moves.walk, rate: 1.9 };
  moves.carry = A.carry ? { id: 'carry', speed: pace('carry') } : { ...moves.walk };
  for (const n of ['sneak', 'flee']) if (A[n]) moves[n] = { id: n, speed: pace(n), hidden: true };
  if (m.nature?.flies) moves.fly = { id: 'fly', speed: A.fly.speed || 3, hidden: true };
  const hang = m.nature?.hangs && {
    feet: { x: fx, y: H - fy },
    up: states.air[0],
    walk: { id: 'roof:walk', speed: pace('walk') },
    states: Object.fromEntries(
      [
        'idle',
        'quiet',
        'moment',
        'thinking',
        'writing',
        'tool',
        'subagents',
        'waiting',
        'asleep',
        'waking',
        'tap',
        'tickle',
        'done',
        'failed',
        'thanks',
      ].map(s => [s, states[s].map(n => `roof:${n}`)]),
    ),
  };
  if (hang)
    for (const n of new Set([
      'walk',
      ...Object.values(hang.states)
        .flat()
        .map(x => x.slice(5)),
    ])) {
      anims[`roof:${n}`] = { ...anims[n], name: `${anims[n].name}, upside down` };
      for (const l of [cues, daily, ends]) if (l[n]) l[`roof:${n}`] = l[n];
    }

  /* ---- what it has and does ---- */
  const run = runner({ id: m.id, pics, mixed, has: n => !!A[n] }),
    scene = l => s => run(s, l),
    what = (x, more = {}) => ({
      ...more,
      play: x.steps ? scene(x.steps) : A[x.play || x.id] ? x.play || x.id : states[x.play || x.id]?.[0],
    }),
    foods = m.foods?.length
      ? m.foods
      : [
          { id: 'cookie', name: 'Cookie', picture: 'cookie' },
          { id: 'apple', name: 'Apple', picture: 'apple' },
        ],
    things = m.things?.length
      ? m.things
      : [
          { id: 'gift', name: 'Present', picture: 'gift', use: 'party', gives: 'snack' },
          { id: 'flower', name: 'Flower', picture: 'flower', use: 'thanks' },
          { id: 'egg', name: 'Egg', picture: 'egg', gives: 'friend' },
        ],
    goods = [...things, ...foods],
    eggs = m.secrets?.length ? m.secrets : EGGS,
    named = (l, on) => l.filter(x => x.on === on).map(x => x.id),
    keep = (x, ...ks) => Object.fromEntries(ks.filter(q => x[q] !== undefined).map(q => [q, x[q]]));
  const firstOf = l => {
    const s = l.find(q => (q.do === 'play' || q.do === 'keep') && q.who !== 'them');
    return s ? (A[s.what] ? s.what : states[s.what]?.[0] || 'idle') : states.done[0];
  };
  const half = Math.max(2, Math.round(bh / 17)),
    small = { w: Math.ceil(cw / half), h: Math.ceil(ch / half) };
  const smallOf = r => {
    const key = `small:${r.x},${r.y}`;
    if (!cells.has(key)) {
      const p = cell(r);
      cells.set(key, {
        ...small,
        px: Array.from(
          { length: small.w * small.h },
          (_, i) =>
            p.px[
              Math.min(ch - 1, ((i / small.w) | 0) * half + (half >> 1)) * cw +
                Math.min(cw - 1, (i % small.w) * half + (half >> 1))
            ] || null,
        ),
      });
    }
    return cells.get(key);
  };
  const LITTLE = { walking: 'walk', working: 'work', done: 'happy', happy: 'happy', jumping: 'jump' },
    smallAnim = s => (A[LITTLE[s]] ? LITTLE[s] : 'idle');

  const pack = {
    custom: true,
    id: m.id,
    name: m.name,
    about: m.about || '',
    by: m.by || '',
    W,
    H,
    feet: { x: fx, y: fy },
    body: { w: bw, h: bh, over: 2, reach: Math.max(bw * 0.5 + 4, Math.abs(points.hand[0] - feet[0])) },
    turn: 'flip',
    faces,
    standing: { ...still, by: k }, // its first standing picture, `by` pixels of the sheet for one of these
    gaze: m.looks?.off ? false : m.looks?.quick ? { speed: [0, 2, 3, 5, 7, 9][m.looks.quick] } : {},
    anims,
    states,
    moves,
    draw,
    total: (n, cycles) => length(n.startsWith('roof:') ? n.slice(5) : n, cycles),
    intro: n =>
      plan[n.replace('roof:', '')]?.move || plan[n.replace('roof:', '')]?.still ? 0 : A[plan[n.replace('roof:', '')].a].intro,
    outro: n =>
      plan[n.replace('roof:', '')]?.move || plan[n.replace('roof:', '')]?.still ? 0 : A[plan[n.replace('roof:', '')].a].outro,
    fps: n => plan[n.replace('roof:', '')].fps,
    thing,
    things: things.map(x => ({
      ...keep(x, 'id', 'name', 'gives', 'says'),
      use: x.steps ? scene(x.steps) : A[x.use] ? x.use : (states[x.use] || states.party)[0],
    })),
    foods: foods.map(x => ({ ...keep(x, 'id', 'name', 'rarity', 'season'), eat: 'auto-eat' })),
    wear: [{ id: 'plain', name: 'As it is' }, ...(m.outfits || []).map(x => keep(x, 'id', 'name', 'rarity', 'season', 'auto'))],
    colours: [
      { id: 'own', name: 'Its own', swatch: main(still) },
      ...(m.colours || []).map(x => keep(x, 'id', 'name', 'swatch', 'rarity', 'season')),
    ],
    dress: (outfit, colour) => ({ outfit, colour }),
    mouth: [Math.abs(points.mouth[0] - feet[0]), feet[1] - points.mouth[1]],
    heavy: { heavy: 0.5, 'very-heavy': 1 }[m.nature?.weight] || 0,
    steals: m.nature?.steals ?? 0.2,
    pranks: { ...m.nature?.starts },
    sayings: m.sayings?.length ? m.sayings : ['…'],
    secrets: eggs.map(x => ({
      ...what(x),
      /* what the others play with when they walk into it: its first animation */
      ...(x.steps && { like: firstOf(x.steps) }),
      ...(x.stolen && {
        stolen: {
          ...keep(x.stolen, 'nice'),
          by: x.stolen.by || 'anyone',
          often: x.stolen.often ?? 0.5,
          play: (s, g) => run(s, x.stolen.steps, s.pet, g),
        },
      }),
      ...keep(x, 'id', 'name', 'hint', 'on', 'level'),
      ...(x.wear && { wear: [x.wear] }),
    })),
    crowd: Object.fromEntries(eggs.filter(x => x.others).map(x => [x.id, x.others])),
    acts: (m.tricks || []).map(x => ({ id: x.id, name: x.name, ...what(x) })),
    scenes: (m.together || []).map(x => ({
      ...keep(x, 'id', 'name', 'only', 'starts', 'mood', 'if'),
      with: x.with || 'anyone',
      often: x.often || 2,
      play: (s, me, them) => run(s, x.steps, me, them),
    })),
    reacts: (m.when || []).map(x => ({
      ...keep(x, 'on', 'of', 'if'),
      often: x.often ?? 1,
      play: (s, them) => run(s, x.steps, undefined, them),
    })),
    achievements: m.achievements || [],
    ...(hang && { hang }),
    sounds: { ...voice, cues, soft: daily, ends },
    placed,
    hands,
    ...(band && { stand: [band.at === 'hand' ? 0 : band.shots[0].w, 0] }),
    ...(m.outfits?.some(x => x.hero) && { costume: m.outfits.find(x => x.hero).id }),
    /* it falls over, and slides on lying there */
    ...((missing.includes('slip') || A.slip?.once) && {
      glide: missing.includes('slip') ? LYING : [length('slip') - 1, length('slip')],
    }),
    ...(m.outfits?.length && {
      slots: Object.fromEntries(['head', 'neck', 'hand', 'full'].map(q => [q, named(m.outfits, q)]).filter(q => q[1].length)),
    }),
    ...((A.swim || m.nature?.sinks) && { swim: m.nature?.sinks ? { sinks: true } : { id: 'swim', deep: Math.round(bh * 0.3) } }),
    little: {
      names: ['small'],
      ...small,
      feet: { x: Math.round(feet[0] / half), y: Math.round(feet[1] / half) },
      gap: small.w + 6,
      scale: 1,
      speed: 26,
      fps: 8,
      total: (_, s) => A[smallAnim(s)].seq.length,
      draw: (_, s, f, { dir } = {}) => {
        const a = A[smallAnim(s)];
        return { ...smallOf(a.at[a.seq[f % a.seq.length]]), flip: dir * faces < 0 };
      },
    },
    /* for the preview: what is drawn, what is stood in for */
    drawn: Object.keys(A),
    missing,
    ok: (is, pet, them) => run.ok(is, pet, them),
  };
  /* one that is reached before it starts, or never, is left out */
  const blank = { n: {}, secrets: [], badges: [], xp: 0, days: 0 };
  pack.achievements = achievementsFor(pack).filter(a => {
    const [n, of] = reach(pack, blank, a.when);
    return of > 0 && n < of && (a.id !== 'wardrobe' || pack.wear.length > 1);
  });
  pack.badge = (a, got) => badge(m.id, a, got);
  return { pack, problems };
}
/* the colour there is most of, for the dot in the list */
const main = p => {
  const n = new Map();
  for (const c of p.px) if (c) n.set(c.slice(0, 7), (n.get(c.slice(0, 7)) || 0) + 1);
  const l = [...n].sort((a, b) => b[1] - a[1]),
    light = c => [1, 3, 5].reduce((s, i) => s + parseInt(c.slice(i, i + 2), 16), 0);
  return (l.find(([c]) => light(c) > 150 && light(c) < 700) || l[0])[0];
};
