/* A mascot, dressed, as a floating pet of the ChatGPT app: what it plays for each thing a pet does, and every picture of it.
   The app keeps a pet as one sheet, a row for each of those and 4 pictures in most, up to two seconds each. It plays a row
   three times, then goes back to idling, and cuts from one to the next without any transition. So these are animations that
   stay close to how the mascot stands, with a small sign beside the head that says how the chat is doing. */
export const CELL = { w: 192, h: 208, columns: 8 },
  SCALE = 3, // a drawn pixel on the sheet
  ROUNDS = 3; // of a row, before the app goes back to idling

/* What the app plays, in the order of the rows, and how long it shows each picture (ms). The names are OpenAI's */
const each = (ms, last = ms) => [ms, ms, ms, last];
export const ROWS = [
  { id: 'idle', times: [2010, 990, 1260, 2340] },
  { id: 'walk', side: 1, times: each(120) },
  { id: 'walk', side: -1, times: each(120) },
  { id: 'waving', times: each(140, 280) },
  { id: 'jumping', times: each(175, 315) },
  { id: 'failed', times: each(280, 380) },
  { id: 'waiting', times: each(225, 335) },
  { id: 'running', times: each(180, 280) },
  { id: 'review', times: each(225, 355) },
  /* sixteen directions to look in, clockwise from straight up */
  { id: 'look', from: 0 },
  { id: 'look', from: 8 },
  { id: 'dragged', times: each(120) },
  { id: 'dragged', times: each(120) },
  /* aslant it walks as it does straight ahead, or it would change its mind with every wobble of the hand */
  { id: 'walk', side: 1, times: each(120) },
  { id: 'walk', side: -1, times: each(120) },
  { id: 'walk', side: 1, times: each(120) },
  { id: 'walk', side: -1, times: each(120) },
];
export const rowOf = id => ROWS.findIndex(r => r.id === id);

/* What a chat can be doing, and what each of them plays then. running: it works. waiting: it needs you. review: an answer is
   there. jumping: the pointer is on the pet. While idling they stand about and do these tricks in between */
export const STATES = ['running', 'waiting', 'review', 'failed', 'jumping', 'waving'];
export const TRICKS = 3;
export const PLAYS = {
  cobble: {
    rest: 'idle',
    tricks: ['relight', 'firefly', 'eat'],
    running: 'think',
    waiting: 'knock',
    review: 'fireworks',
    failed: 'dizzy',
    jumping: 'hearts',
    waving: 'wave',
  },
  rollo: {
    rest: 'idle-calm',
    tricks: ['look', 'snack', 'gum'],
    running: 'work-catch',
    waiting: 'wait-wave',
    review: 'sing',
    failed: 'stuck-dizzy',
    jumping: 'tap-hearts',
    waving: 'hello',
  },
  bruno: {
    rest: 'idle',
    tricks: ['preen', 'butterfly', 'chew'],
    running: 'ponder',
    waiting: 'knock',
    review: 'dance',
    failed: 'tummy',
    jumping: 'hearts',
    waving: 'wave',
  },
  gus: {
    rest: 'idle',
    tricks: ['preen', 'butterfly', 'gum'],
    running: 'pace',
    waiting: 'knock',
    review: 'proud',
    failed: 'tummy',
    jumping: 'hearts',
    waving: 'wave',
  },
  moby: {
    rest: 'idle',
    tricks: ['spout', 'yawn', 'bubbles'],
    running: 'work',
    waiting: 'knock',
    review: 'dance',
    failed: 'tummy',
    jumping: 'hearts',
    waving: 'wave',
  },
  brick: {
    rest: 'idle',
    tricks: ['coin', 'poked', 'groove'],
    running: 'bits',
    waiting: 'knock',
    review: 'sing',
    failed: 'crack',
    jumping: 'hearts',
    waving: 'wave',
  },
  nimbo: {
    rest: 'idle',
    tricks: ['spark', 'emoji', 'bow'],
    running: 'search',
    waiting: 'knock',
    review: 'dance',
    failed: 'error',
    jumping: 'hearts',
    waving: 'wave',
  },
  nook: {
    rest: 'idle',
    tricks: ['blinds', 'bird', 'dusting'],
    running: 'work',
    waiting: 'knock',
    review: 'rave',
    failed: 'burnt',
    jumping: 'hearts',
    waving: 'wave',
  },
};
/* These hold up a bubble or a sign of their own, and one is enough */
const TALKS = {
  cobble: ['ponder', 'ask'],
  rollo: ['think-slots', 'think-colours', 'think-eyes', 'wait-hop', 'wait-sign', 'done-card'],
  bruno: ['think', 'ask', 'hey'],
  gus: ['think', 'ponder', 'ask', 'honk'],
  moby: ['think', 'ponder', 'ask'],
  brick: ['think', 'ponder', 'ask', 'clang'],
  nimbo: ['think', 'ask', 'ping', 'thunder', 'tick'],
  nook: ['think', 'ask', 'sign'],
};

/* ---- the signs: all of one size, and in one place for as long as an animation is on ---- */
const PAPER = '#ffffff',
  SIGN = { w: 15, h: 12 },
  dots = [1, 2, 3].map(n => {
    const line = [0, 1, 2].map(i => (i < n ? '##.' : '...')).join('');
    return [line, line];
  });
const SIGNS = {
  running: { ink: '#5b6470', art: dots },
  waiting: { ink: '#e0483e', art: [['##', '##', '##', '##', '##', '..', '##', '##']] },
  review: { ink: '#2f9e5b', art: [['.......##', '......##.', '##...##..', '.##.##...', '..###....', '...#.....']] }, // prettier-ignore
  failed: { ink: '#e0483e', art: [['##...##', '.##.##.', '..###..', '..###..', '.##.##.', '##...##']] }, // prettier-ignore
};
/* the dots of a sign whose top left corner is at 0, 0. Its tail is on the side of the head */
function drawSign(id, turn, tail, dot) {
  const { ink, art } = SIGNS[id],
    g = art[turn % art.length],
    left = Math.round((SIGN.w - (id === 'running' ? 8 : g[0].length)) / 2),
    top = Math.round((SIGN.h - g.length) / 2);
  for (let y = 0; y < SIGN.h; y++)
    for (let x = 0; x < SIGN.w; x++) {
      if ((x === 0 || x === SIGN.w - 1) && (y === 0 || y === SIGN.h - 1)) continue;
      dot(x, y, g[y - top]?.[x - left] === '#' ? ink : PAPER);
    }
  const at = i => (tail < 0 ? 3 + i : SIGN.w - 4 - i);
  for (const i of [0, 1, 2]) dot(at(i), SIGN.h, PAPER);
  dot(at(0), SIGN.h + 1, PAPER);
}
/* Where it goes: as close over the head as it can be without covering anything that is drawn there while the animation is on.
   taken(x, y): is something there. box: the part of the picture that is seen */
function placeSign(taken, box, head) {
  let best = null;
  for (let y = box.y + 1; y <= Math.max(box.y + 1, head.y - SIGN.h + 1); y++)
    for (let x = box.x; x <= box.x + box.w - SIGN.w; x++) {
      const tail = x + SIGN.w / 2 >= head.x ? -1 : 1,
        tip = tail < 0 ? x + 3 : x + SIGN.w - 4;
      let hidden = 0;
      for (let b = -1; b <= SIGN.h + 1; b++)
        for (let a = -1; a <= SIGN.w; a++) if ((b < SIGN.h || Math.abs(x + a - tip) < 3) && taken(x + a, y + b)) hidden++;
      const cost = hidden * 40 + Math.hypot(tip - head.x, (y + SIGN.h + 1 - head.y) * 1.2);
      if (!best || cost < best.cost) best = { x, y, tail, cost };
    }
  return best;
}

const mirrored = (px, w) => px.map((_, i) => px[i - (i % w) + w - 1 - (i % w)]);

/* choice: what it plays instead of the above, { tricks, running, … }, and signs: false for none.
   { time(row): seconds of one round, still(row, column), at(row, seconds) }
   A picture is { key, px, W, H, x, y, w, h }: the drawing, and which part of it is seen. Equal keys, equal pictures */
export function petOf(pack, { wear = pack.wear[0].id, colour = pack.colours[0]?.id } = {}, choice = {}) {
  const plays = { ...PLAYS[pack.id], ...choice },
    resting = plays.tricks.length ? plays.tricks.flatMap(a => [plays.rest, a]) : [plays.rest],
    dress = pack.dress(wear, colour),
    flips = pack.turn === 'flip',
    front = flips ? pack.faces : 1,
    draw = (anim, f, more) => pack.draw(anim, f, { ...dress, cycles: 1, dir: front, ...more }),
    rest = draw(plays.rest, 0),
    w = Math.floor(CELL.w / SCALE),
    h = Math.floor(CELL.h / SCALE);
  /* one place for all of them, so it doesn't hop about between rows: feet at the bottom, the resting mascot right in the
     middle, since the app hangs its buttons there. What it holds out may be cut off at the side */
  let [left, right] = [pack.W, 0];
  rest.forEach((c, i) => {
    if (c) [left, right] = [Math.min(left, i % pack.W), Math.max(right, (i % pack.W) + 1)];
  });
  const x = Math.round((left + right - w) / 2),
    y = Math.min(pack.H, pack.feet.y + 3) - h,
    cut = (px, key, turned) => ({ key, px, W: pack.W, H: pack.H, x: turned ? pack.W - x - w : x, y, w, h });

  const anims = row => {
      const { id } = ROWS[row];
      return id === 'idle' ? resting : [id === 'walk' ? 'walk' : id === 'dragged' ? pack.states.drag[0] : plays[id]];
    },
    /* a loop goes round without the way in and the way out; while idling everything is played whole */
    span = (row, a) => (row ? [pack.intro(a), pack.total(a) - pack.outro(a)] : [0, pack.total(a)]),
    seconds = (row, a) => {
      const [from, to] = span(row, a);
      return (to - from) / pack.fps(a);
    },
    time = row => anims(row).reduce((sum, a) => sum + seconds(row, a), 0);

  const places = new Map(),
    drawn = new Map();
  /* what loops comes round again and again */
  const once = (key, make) => {
    if (!drawn.has(key)) drawn.set(key, make());
    return drawn.get(key);
  };
  function signAt(row, a) {
    if (!places.has(a)) {
      const ink = new Uint8Array(pack.W * pack.H),
        [from, to] = span(row, a);
      for (let f = from; f < to; f += 2)
        draw(a, f).forEach((c, i) => {
          if (c) ink[i] = 1;
        });
      const over = Math.round(pack.feet.x + (pack.faces || 1) * pack.mouth[0]);
      let top = 0;
      while (top < pack.H - 1 && [-2, -1, 0, 1, 2].filter(d => ink[top * pack.W + over + d]).length < 4) top++;
      const taken = (a, b) => a >= 0 && b >= 0 && a < pack.W && b < pack.H && !!ink[b * pack.W + a];
      places.set(a, placeSign(taken, { x, y, w, h }, { x: over, y: top }));
    }
    return places.get(a);
  }
  function at(row, t) {
    const { id, side = 0 } = ROWS[row],
      list = anims(row);
    let gone = t % time(row),
      i = 0;
    while (i < list.length - 1 && gone >= seconds(row, list[i])) gone -= seconds(row, list[i++]);
    const a = list[i],
      [from, to] = span(row, a),
      f = Math.min(to - 1, from + Math.floor(gone * pack.fps(a) + 1e-6)),
      turned = !!side && flips && side !== front,
      make = () => (side ? draw(a, f, { dir: side, flip: turned }) : draw(a, f)),
      ink = () => (turned ? mirrored(make(), pack.W) : make()),
      key = `${a} ${f}`,
      pic = cut(row ? once(`${key} ${side}`, ink) : ink(), key, turned);
    if (!SIGNS[id] || plays.signs === false || TALKS[pack.id].includes(a)) return pic;
    const turn = Math.floor(t * 3) % 3,
      sign = signAt(row, a),
      out = [...pic.px];
    drawSign(id, turn, sign.tail, (a, b, c) => {
      const [u, v] = [sign.x + a, sign.y + b];
      if (u >= 0 && v >= 0 && u < pack.W && v < pack.H) out[v * pack.W + u] = c;
    });
    return { ...pic, px: out, key: `${pic.key} ${id} ${turn}` };
  }
  /* any animation by itself, k from 0 to 1 */
  function move(a, k) {
    const f = Math.min(pack.total(a) - 1, Math.floor(k * pack.total(a)));
    return cut(draw(a, f), `${a} ${f}`);
  }
  /* for what can't play a moving picture, and for looking about, where it doesn't move */
  function still(row, column) {
    const { id, from, times } = ROWS[row];
    if (id !== 'look') return at(row, (time(row) * column) / times.length);
    const angle = ((from + column) / 16) * Math.PI * 2,
      [lx, ly] = [Math.sin(angle), -Math.cos(angle)];
    return cut(draw(plays.rest, 0, { gaze: { k: 1, x: lx, y: ly, qk: 1, qx: lx, qy: ly }, lx, ly }), `look ${from + column}`);
  }
  return { time, at, still, cut, move, seconds: a => pack.total(a) / pack.fps(a) };
}

const ELSEWHERE =
    /^(Getting around|You pick it up|Switched off|Together|Bringing you things|Using subagents|Pieces of stories|drag|move|roof|off|part)$/,
  PIECES = /(^|-)(wait|flee|scared|ko|getup|leap|down|slip|early|mic|snatch|gobble|burn|cheer-all|landing)$/,
  FITTING = {
    idle: /^(Small moments|moment|extra|Being|Little stories)/,
    running: /^(Thinking|Using tools|Writing|Loading|think|search|build|work)/,
    waiting: /^(Needs you|wait)/,
    review: /^(Done|done)/,
    failed: /^(Something failed|stuck)/,
    jumping: /^(You click|You keep|tap|tickle)/,
    waving: /^(Needs you|Done|wait|done)|hello/,
  },
  LONGEST = { idle: 13 };
/* everything that stays inside the picture. Takes a second or two */
export function fitting(pack) {
  const { cut } = petOf(pack),
    out = px => {
      const p = cut(px);
      let [n, all] = [0, 0];
      px.forEach((c, i) => {
        if (!c) return;
        const [x, y] = [i % p.W, Math.floor(i / p.W)];
        all++;
        if (x < p.x || y < p.y || x >= p.x + p.w || y >= p.y + p.h) n++;
      });
      return n / all;
    },
    look = { ...pack.dress(pack.wear[0].id, pack.colours[0]?.id), cycles: 1, dir: pack.turn === 'flip' ? pack.faces : 1 },
    plain = out(pack.draw(PLAYS[pack.id].rest, 0, look)),
    /* a wide one reaches the edges as it is */
    most = plain > 0.01 ? plain + 0.05 : 0.02;
  return Object.keys(pack.anims).filter(a => {
    if (ELSEWHERE.test(pack.anims[a].group) || PIECES.test(a)) return false;
    const [from, to] = [pack.intro(a), pack.total(a) - pack.outro(a)];
    return [0.1, 0.25, 0.4, 0.55, 0.7, 0.85].every(k => out(pack.draw(a, Math.floor(from + (to - from) * k), look)) <= most);
  });
}
/* What people can pick from for a state, those that go with it first. list: the fitting ones. What it does while a chat is busy
   is over soon, because the app doesn't show it for long */
export function offers(pack, state, list) {
  const own = [PLAYS[pack.id][state === 'idle' ? 'tricks' : state]].flat(),
    first = a => (own.includes(a) ? 0 : FITTING[state].test(pack.anims[a].group) || FITTING[state].test(a) ? 1 : 2),
    more = list.filter(
      a => a !== PLAYS[pack.id].rest && pack.total(a) / pack.fps(a) <= (LONGEST[state] || 7) && !own.includes(a),
    );
  return [...own, ...more].sort((a, b) => first(a) - first(b));
}
/* a choice from somewhere else, without what isn't there or is what it plays anyway */
export function checked(pack, choice) {
  const out = {},
    ours = PLAYS[pack.id],
    there = a => typeof a === 'string' && Object.hasOwn(pack.anims, a);
  for (const s of STATES) if (there(choice?.[s]) && choice[s] !== ours[s]) out[s] = choice[s];
  if (Array.isArray(choice?.tricks)) {
    const l = choice.tricks.filter(there).slice(0, TRICKS);
    if (l.join() !== ours.tricks.join()) out.tricks = l;
  }
  if (choice?.signs === false) out.signs = false;
  return out;
}

/* What it is called: every outfit is a pet of its own, because the app reads the files of a pet only when another one is
   picked. The same goes for what it plays. id is also the name of its folder */
export function named(pack, { wear = pack.wear[0].id, colour = pack.colours[0]?.id } = {}, choice = {}) {
  const plain = [pack.wear[0].id, pack.colours[0]?.id],
    worn = wear.split('+').filter(x => !plain.includes(x)),
    painted = colour && !plain.includes(colour) ? [colour] : [],
    name = (list, x) => list.find(y => y.id === x)?.name || x,
    words = [...worn.map(x => name(pack.wear, x)), ...painted.map(x => name(pack.colours, x))];
  let code = '';
  if (Object.keys(choice).length) {
    let n = 7;
    for (const c of JSON.stringify(Object.entries(choice).sort())) n = (n * 31 + c.charCodeAt(0)) >>> 0;
    code = n.toString(36);
    words.push('own moves');
  }
  return {
    id: ['pixel', pack.id, ...worn, ...painted, ...(code ? [code] : [])]
      .join('-')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-'),
    name: words.length ? `${pack.name} (${words.join(', ')})` : pack.name,
  };
}
export const manifest = (pack, look, choice) => {
  const { id, name } = named(pack, look, choice);
  return {
    id,
    displayName: name,
    description: pack.basedOn
      ? `${pack.about}. Fan-made, based on ${pack.basedOn.what}. Not affiliated with ${pack.basedOn.owner}.`
      : pack.about,
    /* the app copies pets of version 1 and 2 into the account and never looks at the files again; 3 stays on the computer */
    spriteVersionNumber: 3,
    spritesheetPath: 'spritesheet.png',
  };
};

/* A line for PowerShell ('windows') or the Terminal ('mac', 'linux') that takes the newest download of this pet to where the
   app looks for pets, says what to press there and opens the app's settings: no link leads to the pets themselves, and the
   app looks for new ones only when told to. Nothing is fetched and nothing needs to be installed.
   A browser that already has a file of that name adds a number; Safari unpacks the zip right away, into "name 2" the second
   time. Not every Linux has unzip, but Python is there. */
export const installer = ({ id, name }, system) => {
  const windows = system === 'windows',
    linux = system === 'linux',
    quote = text => `'${text.replaceAll("'", windows ? "''" : `'\\''`)}'`,
    none = quote(`Not in your downloads yet: ${id}.zip`),
    says = [
      `${name} is in the pets folder. Now in the settings of ChatGPT:`,
      '  1. Click Mini & Pets on the left.',
      '  2. Next to My pets, press the round arrow (Refresh).',
      `  3. Click ${name}.`,
      '  4. Nothing on your screen? Press Show mini at the top.',
    ].map(quote),
    ask = quote('Press Enter to open ChatGPT'),
    missing = quote(
      'The ChatGPT app is not on this computer. Get it at https://chatgpt.com/download . Your pet is already in its folder and will be there.',
    );
  if (windows)
    return [
      `$zip = gci ((New-Object -ComObject Shell.Application).NameSpace('shell:Downloads').Self.Path) | ? Name -match '^${id}( ?\\(\\d+\\))?\\.zip$' | sort LastWriteTime | select -Last 1`,
      `$pets = "$HOME\\.codex\\pets"`,
      `mkdir $pets -Force | Out-Null`,
      `if (!$zip) { ${none} } else { & "$env:SystemRoot\\System32\\tar.exe" -xf $zip.FullName -C $pets; ` +
        `if (!(Test-Path Registry::HKEY_CLASSES_ROOT\\codex)) { ${missing} } else { ${says.join(', ')} | Out-Host; Read-Host ${ask} | Out-Null; start codex://settings } }`,
    ].join('; ');
  const names = [`${id}.zip`, `${id}(*).zip`, `${id} (*).zip`, ...(linux ? [] : [id, `${id} [0-9]*`])],
    unzip = `unzip -oq "$got" -d "$pets"`;
  return [
    `got="$(find ${linux ? '"$(xdg-user-dir DOWNLOAD)"' : '~/Downloads'} -maxdepth 1 \\( ${names.map(n => `-name '${n}'`).join(' -o ')} \\) -exec ls -td {} + | head -n 1)"`,
    `pets=~/.codex/pets`,
    `if [ -z "$got" ]; then echo ${none}`,
    `else mkdir -p "$pets/${id}"`,
    linux
      ? `${unzip} || python3 -m zipfile -e "$got" "$pets"`
      : `if [ -d "$got" ]; then cp -R "$got/." "$pets/${id}/"; else ${unzip}; fi`,
    `printf '%s\\n' ${says.join(' ')} ${ask}`,
    `read -r go`,
    `${linux ? 'xdg-open' : 'open'} codex://settings 2>/dev/null || echo ${missing}`,
    `fi`,
  ].join('; ');
};
