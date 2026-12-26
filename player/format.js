/* The format of a mascot made of pictures and a list of steps (mascot.json), all in one table: what a field may hold and
   what it is for. The check, the JSON schema for editors and the tables in the guide all come from here.

   check(raw) gives { mascot, problems }. What comes out holds nothing but known fields with values that are safe to use;
   whatever is wrong is in `problems` as { at: 'animations.walk.row', text, level: 'error' | 'tip' }. An error means it
   can't move in, a tip that something is left out. */
import { SEASONS, RARITY } from './rules.js';
import { INSTRUMENTS } from './band.js';
import { VOICES, WORDS } from './voices.js';

export const FORMAT = 1;
export const LIMITS = {
  file: 8 * 1024 * 1024, // bytes, packed
  unpacked: 24 * 1024 * 1024,
  files: 40,
  side: 8192, // pixels of a picture
  area: 16e6,
  cell: 128, // after shrinking
  frames: 400,
  steps: 400, // of one list, with everything in a `repeat` counted as often as it runs
  deep: 6,
};

/* What every mascot can be asked to do, whoever made it. Also the names an animation can have to be used for it. */
export const STATES = {
  idle: 'Standing there',
  quiet: 'Standing there while you type or in quiet mode',
  moment: 'Something small it does by itself now and then',
  thinking: 'A chat is thinking',
  writing: 'A chat is writing',
  tool: 'A chat uses a tool',
  subagents: 'Helpers are at work',
  calling: 'Calls its helpers',
  thanks: 'Thanks somebody',
  compacting: 'A chat tidies up what it knows',
  waiting: 'A chat needs you',
  done: 'An answer is finished',
  failed: 'Something went wrong',
  asleep: 'Sleeping',
  waking: 'Waking up',
  tap: 'You clicked it',
  tickle: 'You clicked it many times',
  drag: 'You carry it',
  shaken: 'You hold it and shake it. Without it: drag, only faster',
  woozy: 'It is dizzy from that. Without it: failed',
  air: 'Falling or jumping',
  land: 'Its feet touch the ground',
  kick: 'Kicks or throws something',
  hungry: 'Dreams of food',
  full: 'Has eaten well',
  growing: 'A new level',
  hello: 'Has just arrived',
  meet: 'Says hello to one of the others',
  give: 'Puts down what it brought',
  coin: 'Has found a coin',
  party: 'Dances with the others',
  scared: 'Gets a fright',
  sing: 'Sings along with the others',
  music: 'Plays its instrument. Without it: stands there with the one it `plays`',
  nod: 'Listens to music and nods along, eight beats in four seconds',
  listen: 'Takes out what it hears its music with. Without it: only nods along',
  mind: 'You are typing: sits quietly and looks down at your text',
  types: 'You are typing for a while: takes something out and types along',
  well: 'You have stopped after typing for a while: a small nod',
  ready: 'Waits with its instrument until it is its turn',
  faint: 'Falls over and stays there',
  revive: 'Gets up again',
  leap: 'Crouches and jumps',
  hero: 'Strikes a pose',
  slip: 'Slips on ice',
  shout: 'Makes a noise',
  snubbed: 'Is offended',
  take: 'Takes something in its hand',
  peek: 'Looks in from the side of the page',
  over: 'Looks over the edge in quiet hours. Without it: stands there, only lower',
  bedtime: 'Goes to bed',
  goodbye: 'Leaves for good',
  takeoff: 'Runs up before it flies',
  snowy: 'Something it only does in winter',
  wet: 'Somebody poured water on it',
  catch: 'Stands in goal, or catches something',
  robbed: 'Somebody took its thing',
  pour: 'Pours water on somebody from above, for `soak`',
  block: 'Stands in the way with its arms out, for `block`',
  snip: 'Cuts or pulls a cable, for `unplug`',
};
/* names with a meaning that are not one of those: used for several, or for moving about */
export const GROUPS = {
  walk: 'Walking. Needed',
  run: 'Running. Without it, it walks faster',
  carry: 'Walking with something in its hand',
  sneak: 'Walking on tiptoe',
  flee: 'Running from something',
  fly: 'Flying, for one with "flies"',
  swim: 'When the page is under water',
  work: 'For thinking, writing and tool',
  read: 'For tool',
  sleep: 'For asleep and compacting',
  happy: 'For done, thanks, party, hello, tap and other good moments',
  sad: 'For failed, hungry and snubbed',
  fall: 'For air and drag',
  jump: 'For leap and air',
  wave: 'For hello, waiting, calling and meet',
  eat: 'Eating',
};
/* How a drawing can be moved by the player. Also what a missing animation is played with */
export const MOTIONS = {
  hop: 'Little jumps',
  nod: 'Rocks from side to side',
  shake: 'Trembles',
  squash: 'Squashed and back',
  droop: 'Sinks into itself',
  fall: 'Falls over',
  getup: 'Gets up from lying there',
  grow: 'Swells up and back',
  lean: 'Leans forward and back',
  spin: 'Turns a somersault',
  duck: 'Makes itself flat',
  doze: 'Breathes slowly',
  munch: 'Chews',
};
/* pictures that are there without drawing them */
export const PICTURES = ['gift', 'flower', 'egg', 'cookie', 'apple', 'heart', 'star', 'note', 'drop', 'snowball'];
/* what can be heard besides the voice, whoever does it */
export const NOISES = {
  step: 'A foot comes down',
  patter: 'Little feet, quickly',
  gallop: 'A few heavy steps',
  hop: 'Jumps off',
  boing: 'Bounces',
  thump: 'Something heavy lands',
  knock: 'Knocks',
  pop: 'Pops up or out',
  whoosh: 'Something quick goes by',
  flap: 'Wings',
  slide: 'Slides or drops, whistling',
  gulp: 'Swallows',
  slurp: 'Drinks',
  tummy: 'An empty stomach',
  snore: 'Asleep',
  giggle: 'Giggles in its own voice',
  squeak: 'Squeaks in its own voice',
  splash: 'Water',
  drip: 'One drop',
  bubbles: 'Under water',
  waves: 'The sea',
  wind: 'Wind',
  rustle: 'Leaves or paper',
  page: 'Turns a page',
  scribble: 'Writes by hand',
  key: 'One key',
  keys: 'Typing',
  tick: 'A clock',
  camera: 'Takes a picture',
  bell: 'A small bell',
  gong: 'A large one',
  clink: 'Glass',
  clang: 'Metal',
  twinkle: 'Something magic',
  coin: 'A coin',
  levelup: 'A new level',
  fanfare: 'Ta-da, on trumpets',
  tada: 'Look at that',
  lose: 'Didn’t work',
  aww: 'What a pity',
  crowd: 'People cheer',
  boo: 'People don’t',
  whistle: 'Whistles after somebody',
  drum: 'A few beats',
  drumroll: 'What is it going to be?',
  crack: 'Something breaks',
  crumble: 'And falls apart',
  boom: 'An explosion',
  fire: 'Fire',
  crackle: 'A small one',
  laser: 'Pew',
  saber: 'A sword made of light',
  ufo: 'Not from here',
  engine: 'An engine',
  horn: 'A car',
  creak: 'An old door',
  scrape: 'Something is pushed along',
  splat: 'Something soft hits a wall',
  snow: 'Steps in the snow',
  ice: 'Skates',
  buzz: 'A bee',
  moo: 'A cow',
  baa: 'A sheep',
};
/* whole tunes, for a step and for coming in when it steals the show */
export const TUNES = ['heroic', 'funk', 'techno', 'surfrock', 'riff', 'waltz', 'ditty', 'west', 'lullaby', 'suspense', 'organ', 'strings', 'spy', 'march', 'monster', 'shanty', 'banana', 'disco', 'lofi', 'romance', 'savanna', 'montage', 'temple', 'bossa', 'news', 'musicbox', 'toccata', 'opera', 'desert', 'magicshow', 'chase', 'arcade', 'accordion', 'dojo', 'space', 'tiptoe', 'choir', 'island', 'ragtime', 'snowtune', 'showdown']; // prettier-ignore
const PLACES = {
  them: 'Beside the other one',
  'on-them': 'On top of the other one',
  'past-them': 'On the other side of the other one',
  me: 'Beside your mascot, for who: them',
  'on-me': 'On top of your mascot',
  'past-me': 'On the other side of your mascot',
  start: 'Where it was at the beginning',
  left: 'The left end',
  right: 'The right end',
  middle: 'The middle',
};

/* ---- the kinds of values. check(v, at, c) gives the clean value, or undefined after saying what is wrong ---- */
const bad = (c, at, text) => void c.problems.push({ at, text, level: 'error' });
const tip = (c, at, text) => void c.problems.push({ at, text, level: 'tip' });
const show = v => {
  const s = JSON.stringify(v) ?? String(v);
  return s.length > 40 ? s.slice(0, 39) + '…' : s;
};
/* no control characters, and none of those that turn the direction of a text round */
const plain = s => s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, ' ').trim();
const text = (max = 80, min = 1) => ({
  check: (v, at, c) => {
    if (typeof v !== 'string') return bad(c, at, `should be a text in quotes, not ${show(v)}`);
    const s = plain(v);
    if (s.length < min) return bad(c, at, 'is empty');
    if (s.length > max) tip(c, at, `is longer than ${max} letters, the rest is cut off`);
    return s.slice(0, max);
  },
  schema: () => ({ type: 'string', maxLength: max }),
  says: `text, up to ${max} letters`,
});
const number = (min, max, whole = false) => ({
  check: (v, at, c) =>
    typeof v !== 'number' || !Number.isFinite(v)
      ? bad(c, at, `should be a number, not ${show(v)}`)
      : v < min || v > max
        ? bad(c, at, `is ${v}, but has to be from ${min} to ${max}`)
        : whole && !Number.isInteger(v)
          ? bad(c, at, `is ${v}, but has to be a whole number`)
          : v,
  schema: () => ({ type: whole ? 'integer' : 'number', minimum: min, maximum: max }),
  says: `${whole ? 'whole number' : 'number'} from ${min} to ${max}`,
});
const whole = (min, max) => number(min, max, true);
const yes = {
  check: (v, at, c) => (typeof v === 'boolean' ? v : bad(c, at, `should be true or false, not ${show(v)}`)),
  schema: () => ({ type: 'boolean' }),
  says: 'true or false',
};
const colour = {
  check: (v, at, c) =>
    typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v)
      ? v.toLowerCase()
      : bad(c, at, `should be a colour like "#ffd45e", not ${show(v)}`),
  schema: () => ({ type: 'string', pattern: '^#[0-9a-fA-F]{6}$' }),
  says: 'colour like "#ffd45e"',
};
/* names of things: nothing that every object in the language has as well */
const ID = /^[a-z][a-z0-9-]{0,30}$/;
export const goodId = v => typeof v === 'string' && ID.test(v) && !(v in {});
const id = {
  check: (v, at, c) =>
    goodId(v) ? v : bad(c, at, `should be a short name in small letters, digits and dashes, like "big-hat", not ${show(v)}`),
  schema: () => ({ type: 'string', pattern: ID.source }),
  says: 'short name: small letters, digits, dashes',
};
/* the closest of a list, when it is close enough to be a typing mistake */
export function closest(word, list) {
  const far = (a, b) => {
    let row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++)
        next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      row = next;
    }
    return row[b.length];
  };
  const w = String(word).slice(0, 40),
    [best, n] =
      list
        .filter(x => typeof x === 'string')
        .map(x => [x, far(w, x)])
        .sort((a, b) => a[1] - b[1])[0] || [];
  return n <= Math.max(1, Math.floor(w.length / 3)) ? best : '';
}
const maybe = (word, list) => {
  const x = closest(word, list);
  return x ? `. Did you mean "${x}"?` : '';
};
const word = (list, more = '') => ({
  check: (v, at, c) =>
    typeof v === 'string' && list.includes(v)
      ? v
      : bad(
          c,
          at,
          `can't be ${show(v)}${maybe(v, list) || (list.length > 30 ? '. The guide has a list of them' : `. It has to be one of: ${list.join(', ')}`)}`,
        ),
  schema: () => ({ enum: list }),
  says: more || list.map(x => `\`${x}\``).join(' '),
});
const list = (of, max, min = 0) => ({
  check: (v, at, c) => {
    if (!Array.isArray(v)) return bad(c, at, `should be a list in [ ], not ${show(v)}`);
    if (v.length > max) bad(c, at, `has ${v.length} entries, ${max} is the most`);
    if (v.length < min) return bad(c, at, `needs at least ${min}`);
    return v
      .slice(0, max)
      .map((x, i) => of.check(x, `${at}[${i}]`, c))
      .filter(x => x !== undefined);
  },
  of: [of],
  schema: () => ({ type: 'array', items: of.schema(), maxItems: max, ...(min && { minItems: min }) }),
  says: `list of: ${of.says}`,
});
/* a fixed number of values, like a point */
const some = (n, of, says) => ({
  check: (v, at, c) => {
    if (!Array.isArray(v) || v.length !== n) return bad(c, at, `should be ${says}, not ${show(v)}`);
    const l = v.map((x, i) => of.check(x, `${at}[${i}]`, c));
    return l.includes(undefined) ? undefined : l;
  },
  schema: () => ({ type: 'array', items: of.schema(), minItems: n, maxItems: n }),
  says,
});
const map = (of, max, key = id) => ({
  check: (v, at, c) => {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return bad(c, at, `should be names and values in { }, not ${show(v)}`);
    const keys = Object.keys(v),
      out = Object.create(null);
    if (keys.length > max) bad(c, at, `has ${keys.length} entries, ${max} is the most`);
    for (const k of keys.slice(0, max)) {
      if (key.check(k, `${at}.${k}`, c) === undefined) continue;
      const x = of.check(v[k], `${at}.${k}`, c);
      if (x !== undefined) out[k] = x;
    }
    return out;
  },
  of: [of],
  schema: () => ({ type: 'object', additionalProperties: of.schema() }),
  says: `names, each with: ${of.says}`,
});
/* fields: { name: [type, what it is for, needed] } */
const object = (fields, title) => ({
  fields,
  check: (v, at, c) => {
    if (!v || typeof v !== 'object' || Array.isArray(v))
      return bad(c, at, `should be ${title || 'fields'} in { }, not ${show(v)}`);
    const out = {},
      p = at ? at + '.' : '';
    for (const k of Object.keys(v))
      if (!Object.hasOwn(fields, k) && k !== '$schema' && !k.startsWith('//'))
        tip(c, p + plain(k).slice(0, 40), `is not a field here, so it does nothing${maybe(k, Object.keys(fields))}`);
    for (const [k, [type, , need]] of Object.entries(fields)) {
      if (!Object.hasOwn(v, k)) {
        if (need) bad(c, p + k, 'is missing');
        continue;
      }
      const x = type.check(v[k], p + k, c);
      if (x !== undefined) out[k] = x;
    }
    return out;
  },
  schema: () => ({
    type: 'object',
    properties: Object.fromEntries(
      Object.entries(fields).map(([k, [type, about]]) => [k, { ...type.schema(), description: about.replace(/`/g, '') }]),
    ),
    required: Object.keys(fields).filter(k => fields[k][2]),
    additionalProperties: false,
    patternProperties: { '^//': {} },
  }),
  says: title || 'fields',
});
/* one of several kinds: [when it is this one, type] */
const either = (...l) => ({
  check: (v, at, c) => {
    const x = l.find(([is]) => is(v));
    return x ? x[1].check(v, at, c) : bad(c, at, `should be ${l.map(y => y[1].says).join(', or ')}, not ${show(v)}`);
  },
  of: l.map(x => x[1]),
  schema: () => ({ anyOf: l.map(x => x[1].schema()) }),
  says: l.map(x => x[1].says).join(', or '),
});
const isText = v => typeof v === 'string',
  isNumber = v => typeof v === 'number',
  isOff = v => v === false;
const off = { check: () => false, schema: () => ({ const: false }), says: 'false' };

/* ---- steps ---- */
const steps = {
  check: (v, at, c) => {
    if (!Array.isArray(v)) return bad(c, at, `should be a list of steps in [ ], not ${show(v)}`);
    if ((c.deep = (c.deep || 0) + 1) > LIMITS.deep) {
      c.deep--;
      return bad(c, at, `is ${LIMITS.deep + 1} lists deep, ${LIMITS.deep} is the most`);
    }
    const out = [];
    v.slice(0, 100).forEach((x, i) => {
      const p = `${at}[${i}]`;
      if (!x || typeof x !== 'object' || Array.isArray(x)) return bad(c, p, `should be a step like { "do": "wait", "ms": 500 }`);
      if (typeof x.do !== 'string' || !Object.hasOwn(STEPS, x.do))
        return bad(
          c,
          `${p}.do`,
          `can't be ${show(x.do)}${maybe(x.do, Object.keys(STEPS)) || `. It has to be one of: ${Object.keys(STEPS).join(', ')}`}`,
        );
      const { do: what, ...rest } = x,
        s = STEPS[what].type.check(rest, p, c);
      if (s) out.push({ do: what, ...s });
    });
    if (v.length > 100) bad(c, at, `has ${v.length} steps, 100 is the most`);
    c.deep--;
    return out;
  },
  schema: () => ({ $ref: '#/$defs/steps' }),
  says: 'list of steps',
};
const who = [word(['me', 'them']), '`them` is the other one in a scene. Without it, it is your mascot'];
const place = either([isNumber, number(-400, 400)], [isText, word(Object.keys(PLACES))]);
const picture = { ...id, says: 'name of a picture' };
const what = { ...id, says: 'name of an animation or a state' };
export const HEARD = [...WORDS, ...Object.keys(NOISES)];
const heard = word(HEARD, 'a word of its voice or a noise');
const cond = object(
  {
    level: [whole(1, 20), 'From this level on'],
    mood: [word(['friends', 'rivals', 'neither']), 'How the two get along'],
    wears: [id, 'It has this outfit on'],
    here: [id, 'This mascot is out as well'],
    hour: [some(2, whole(0, 24), 'two hours like [22, 6]'), 'From this hour to that one, also over midnight'],
    season: [word(Object.keys(SEASONS)), 'In this season'],
    room: [whole(0, 2000), 'So many drawn pixels free in front of it'],
    chance: [number(0, 1), 'So often, 0.5 is every other time'],
  },
  'conditions',
);
const step = (about, fields) => ({ about, type: object(fields) });
export const STEPS = {
  play: step('Plays an animation to its end', {
    what: [what, 'One of your animations, or a state. The other one only knows states', true],
    or: [word(Object.keys(STATES), 'a state'), 'For `them`: this instead when it has no such animation'],
    move: [word(Object.keys(MOTIONS)), 'Moves the drawing as well'],
    rate: [number(0.25, 4), 'How fast, 1 is normal'],
    times: [whole(1, 20), 'How often'],
    who,
  }),
  keep: step('Starts an animation and goes on with the next step while it plays', {
    what: [what, 'As in `play`', true],
    or: [word(Object.keys(STATES), 'a state'), 'As in `play`'],
    move: [word(Object.keys(MOTIONS)), 'Moves the drawing as well'],
    rate: [number(0.25, 4), 'How fast, 1 is normal'],
    who,
  }),
  walk: step('Walks there', { to: [place, 'A place, or how many drawn pixels forward', true], who }),
  run: step('Runs there', { to: [place, 'As in `walk`', true], who }),
  jump: step('Jumps, up and down again where it is, or to a place', {
    to: [place, 'As in `walk`'],
    high: [whole(4, 160), 'How high, in drawn pixels'],
    who,
  }),
  fly: step('Flies there. One that has no wings jumps', { to: [place, 'As in `walk`', true], who }),
  leave: step('Goes out of sight by the nearer side', { who }),
  return: step('Comes back in', { who }),
  turn: step('Turns round', { to: [word(['them', 'me', 'left', 'right', 'round']), 'Which way it looks then', true], who }),
  wait: step('Waits', { ms: [whole(0, 10000), 'Thousandths of a second', true] }),
  say: step('Says something in a bubble', {
    text: [either([isText, text(120)], [Array.isArray, list(text(120), 20, 1)]), 'The words, or a list to take one from', true],
    ms: [whole(500, 10000), 'How long it stays there'],
    who,
  }),
  burst: step('Little squares fly off', {
    colours: [list(colour, 12, 1), 'Which colours they have', true],
    from: [word(['head', 'middle', 'feet', 'front']), 'Where they come from'],
    count: [whole(1, 40), 'How many'],
    far: [whole(10, 200), 'How far they fly'],
    who,
  }),
  throw: step('Throws a picture', {
    picture: [picture, 'What it throws', true],
    at: [word(['them', 'me', 'ahead', 'up']), 'Where to'],
    count: [whole(1, 12), 'How many, one after another'],
    who,
  }),
  show: step('Puts a picture there. It goes when the scene ends', {
    picture: [picture, 'What to show', true],
    at: [word(['here', 'front', 'behind', 'above', 'left', 'right', 'middle']), 'Where'],
    ms: [whole(100, 30000), 'How long it stays. Without it: to the end'],
    who,
  }),
  shake: step('The ground shakes', { force: [whole(1, 10), 'How hard'] }),
  dark: step('Darkens the page behind them', { how: [number(0, 0.8), '0 is light again', true] }),
  grow: step('Gets bigger or smaller. It is back to normal when the scene ends', {
    size: [number(0.4, 2.5), '1 is normal', true],
    ms: [whole(0, 4000), 'How long that takes'],
    who,
  }),
  little: step('Little ones of its own come, do something and go again', {
    act: [word(['happy', 'jumping', 'working', 'resting']), 'What they do'],
    count: [whole(1, 5), 'How many'],
    ms: [whole(500, 15000), 'How long they stay'],
  }),
  sound: step(
    'Makes a noise. Needs version 1.2.0 of the plugin, an older one refuses the file. For what belongs to a drawing, use `sounds` of that animation',
    {
      what: [word([...HEARD, ...TUNES], 'a word of its voice, a noise or a tune'), 'What is heard', true],
      pitch: [number(0.5, 2), 'Higher or lower, 1 is normal'],
      loud: [number(0.1, 1), 'How loud. 0.8 without it'],
      who,
    },
  ),
  everybody: step('All who are free join in', { what: [word(['party', 'race', 'heroes', 'snow']), 'What they do', true] }),
  repeat: step('Does some steps several times', { times: [whole(1, 20), 'How often', true], steps: [steps, 'What', true] }),
  all: step('Does several steps at the same time', { steps: [steps, 'What', true] }),
  'one-of': step('Takes one of several lists by chance', {
    lists: [list(steps, 8, 1), 'The lists of steps', true],
  }),
  if: step('Only when something is so', {
    is: [cond, 'All of these', true],
    then: [steps, 'What it does then', true],
    else: [steps, 'What it does otherwise'],
  }),
};

/* ---- the file ---- */
const point = some(2, number(-64, 512), 'two numbers like [24, 45]'),
  file = {
    check: (v, at, c) =>
      typeof v === 'string' && /^[\w][\w .()-]{0,60}\.(png|webp)$/i.test(v)
        ? v
        : bad(c, at, `should be the name of a .png or .webp beside mascot.json, not ${show(v)}`),
    schema: () => ({ type: 'string', pattern: '\\.(png|webp)$' }),
    says: 'name of a .png or .webp',
  };
/* the number of a picture, as the name of a field */
const nth = (v, at, c) =>
  /^(0|[1-9]\d{0,2})$/.test(v)
    ? v
    : bad(c, at, `should be the number of a picture like "3", the first one is "0", not ${show(v)}`);
const animation = object(
  {
    row: [whole(0, 200), 'Which row of the sheet, the top one is 0'],
    from: [whole(0, 200), 'The first column, when it isn’t 0'],
    frames: [
      either([isNumber, whole(1, 60)], [Array.isArray, list(whole(0, 400), 120, 1)]),
      'How many pictures, or their columns in the order they play, like `[0, 1, 2, 1]`. Without it: all that are drawn in the row',
    ],
    fps: [number(1, 30), 'Pictures per second. 8 without it'],
    times: [list(whole(20, 5000), 120, 1), 'How long each picture stays, in ms, instead of `fps`'],
    once: [yes, 'Ends on its last picture instead of starting over'],
    intro: [whole(0, 60), 'So many pictures at the start play only once, such as taking something out'],
    outro: [whole(0, 60), 'So many at the end play only once, such as putting it away'],
    speed: [number(0.05, 12), 'For walking: drawn pixels it moves per picture, so the feet don’t slide'],
    for: [list(word(Object.keys(STATES)), 40), 'Moments it is used for, on top of the one it is named after'],
    name: [text(40), 'What it is called in lists'],
    head: [
      either([isOff, off], [Array.isArray, list(point, 120, 1)]),
      'Where the head is in each picture, for hats. `false`: no hat here',
    ],
    neck: [either([isOff, off], [Array.isArray, list(point, 120, 1)]), 'The same for what goes round the neck'],
    hand: [either([isOff, off], [Array.isArray, list(point, 120, 1)]), 'The same for what it holds'],
    sounds: [
      either([isOff, off], [() => true, map(heard, 60, { ...whole(0, 119), check: nth })]),
      'What is heard on which picture, the first one is 0: `{ "0": "step", "3": "happy" }`. Without it they are put where the mouth opens and the feet come down. `false`: silent',
    ],
  },
  'an animation',
);
const goods = {
  id: [id, 'A name for the file', true],
  name: [text(40), 'What people see', true],
};
const shop = {
  rarity: [word(Object.keys(RARITY)), 'Costs coins: 1, 2, 3, 5 or 8. Without it, it is there from the start'],
  season: [word(Object.keys(SEASONS)), 'A present once this season has begun'],
};
const egg = {
  play: [what, 'One animation, when that is all'],
  steps: [steps, 'Or several steps'],
};
const TIE = ['anyone', 'everybody', 'one-that-flies', 'one-that-hangs', 'a-heavy-one', 'a-light-one'];
/* what it can start, as `pranks` in the packs of the others */
/* games an older plugin (1.1.0) doesn't know, and refuses the file for */
const NEWER = ['shock', 'soak', 'block', 'unplug'];
const GAMES = {
  chase: 'runs after somebody',
  wake: 'wakes whoever sleeps',
  fish: 'steals a fish',
  lullaby: 'sings somebody to sleep',
  tower: 'they stand on each other',
  campfire: 'lights a fire',
  fountain: 'plays in the water',
  bath: 'takes a bath with somebody',
  ride: 'gives them a ride',
  hat: 'takes a hat',
  shock: 'rubs its feet and gives somebody a shock',
  soak: 'pours water on somebody, with an animation `pour`',
  block: 'stands in the way, with an animation `block`',
  unplug: 'cuts a cable, with an animation `snip`',
};
const NEEDS = { soak: 'pour', block: 'block', unplug: 'snip' };
const EVENTS = {
  done: 'an answer is finished',
  failed: 'something went wrong',
  thanks: 'the helpers are done',
  tap: 'you click it',
  tickle: 'you click it many times',
  waking: 'it wakes up',
  full: 'it has eaten well',
  hungry: 'it is hungry',
  growing: 'it reaches a new level',
  hello: 'it has just arrived',
  idle: 'nothing is going on',
  arrives: 'somebody else arrives',
  secret: 'it watches somebody else’s easter egg',
};
const when = {
  check: (v, at, c) => {
    const x = WHEN.check(v, at, c);
    if (!x) return x;
    if (x.count !== undefined && x.of === undefined) return bad(c, `${at}.of`, 'is missing: how often?');
    if (!['count', 'secrets', 'secretsOf', 'level', 'days'].some(k => x[k] !== undefined))
      return bad(c, at, 'says nothing it could be reached with');
    return x;
  },
  schema: () => WHEN.schema(),
  says: 'what has to be reached',
  get fields() {
    return WHEN.fields;
  },
};
const WHEN = object({
  count: [
    {
      check: (v, at, c) =>
        typeof v === 'string' && /^[a-z]{2,12}(:[a-z][a-z0-9-]{0,30})?$/.test(v)
          ? v
          : bad(c, at, `should be a counter like "tap" or "feed:apple", not ${show(v)}`),
      schema: () => ({ type: 'string' }),
      says: 'counter',
    },
    '`tap` `feed` `play` `wake` `done` `party` `won` `friend`, or `feed:<food>` `item:<thing>` `wear:<outfit>` `anim:<animation>`',
  ],
  of: [whole(1, 10000), 'How often'],
  secrets: [whole(1, 60), 'So many easter eggs found'],
  secretsOf: [list(id, 60, 1), 'These easter eggs found'],
  level: [whole(2, 20), 'This level'],
  days: [whole(2, 365), 'So many days in a row'],
});

/* for whoever checks something else of this kind, such as addons.js */
export const types = { bad, text, number, whole, yes, colour, id, word, list, some, map, object, either, steps };
export const MASCOT = object(
  {
    format: [whole(1, 99), `The version of this format: ${FORMAT}`, true],
    id: [id, 'A name nobody else has. Progress is kept under it, so don’t change it later', true],
    name: [text(24), 'What it is called', true],
    about: [text(120), 'One line about it'],
    by: [text(60), 'Who made it'],
    sheet: [
      object(
        {
          file: [file, 'The picture with all animations', true],
          cell: [some(2, whole(8, 512), 'width and height like [48, 48]'), 'Size of one picture in the sheet'],
          shrink: [whole(1, 8), 'For large drawings: 3 makes one pixel out of 3 by 3'],
          aseprite: [
            {
              check: (v, at, c) =>
                typeof v === 'string' && /^[\w][\w .()-]{0,60}\.json$/i.test(v)
                  ? v
                  : bad(c, at, `should be the name of a .json, not ${show(v)}`),
              schema: () => ({ type: 'string', pattern: '\\.json$' }),
              says: 'name of a .json',
            },
            'The JSON that Aseprite exported with it. Every tag is an animation then, and `cell` and `row` aren’t needed',
          ],
        },
        'the sheet',
      ),
      'Where the drawings are',
      true,
    ],
    feet: [point, 'Where it touches the ground, seen from the top left of a picture. Found by itself without it'],
    body: [
      some(2, whole(4, 512), 'width and height like [36, 38]'),
      'How large the part is you can press. Found by itself without it',
    ],
    faces: [word(['right', 'left']), 'Which way it looks in the drawings. `right` without it'],
    points: [
      object(
        {
          head: [point, 'Where hats sit: the middle of the top of the head'],
          neck: [point, 'Where scarves sit'],
          hand: [point, 'Where it holds things'],
          mouth: [point, 'Where food goes'],
        },
        'points',
      ),
      'Places on the first standing picture. They move along with it; an animation can say it more exactly',
    ],
    animations: [map(animation, 80), 'By name. `idle` and `walk` are needed', true],
    pictures: [
      map(
        object(
          {
            file: [file, 'Another file. Without it, the sheet'],
            at: [some(4, whole(0, 8192), 'left, top, width, height'), 'Which part of it'],
          },
          'a picture',
        ),
        80,
      ),
      `Small pictures for things, food and outfits. Always there: ${PICTURES.join(', ')}`,
    ],
    sound: [
      object(
        {
          voice: [
            word([...Object.keys(VOICES), 'none']),
            `How it talks: ${Object.entries(VOICES)
              .map(([k, v]) => `\`${k}\` ${v.about[0].toLowerCase()}${v.about.slice(1)}`)
              .join('; ')}; \`none\` only makes noises. Without it, it gets one of them`,
          ],
          pitch: [number(-12, 12), 'Half tones higher, or lower with a minus. 12 is twice as high'],
          speed: [number(0.6, 1.7), 'How fast it talks, 1 is normal'],
          plays: [
            word([...INSTRUMENTS, 'voice']),
            'Its instrument when they are a band. `microphone`: it is the singer. `voice` without it: it hums along',
          ],
          enters: [word(TUNES), 'The tune when it walks in and steals the show'],
        },
        'its sound',
      ),
      'What it sounds like. People switch sounds on in the settings',
    ],
    nature: [
      object(
        {
          weight: [word(['light', 'heavy', 'very-heavy']), 'What a heavy one lands on shakes, and the others go up in the air'],
          flies: [yes, 'Has wings. Needs an animation `fly`'],
          hangs: [yes, 'Can hang from the top of the page, upside down'],
          sinks: [yes, 'Stays at the bottom when the page is under water'],
          chased: [word(['run', 'ignore', 'hide', 'hit-back']), 'What it does when somebody chases it'],
          steals: [number(0, 1), 'How often it walks off with somebody else’s thing'],
          starts: [
            map(whole(0, 5), 16, word(Object.keys(GAMES), 'a game')),
            `What it likes to start with the others, 1 to 5: ${Object.entries(GAMES)
              .map(([k, v]) => `\`${k}\` ${v}`)
              .join(', ')}. ${NEWER.map(k => `\`${k}\``).join(', ')} need version 1.2.0 of the plugin`,
          ],
        },
        'its nature',
      ),
      'What it is like',
    ],
    looks: [
      object(
        {
          eyes: [
            list(some(4, whole(0, 512), 'left, top, width, height'), 6, 1),
            'Boxes round its eyes on the first standing picture, a little larger than the eyes. What is inside moves towards the pointer',
          ],
          ahead: [text(40), 'An animation for when the pointer is in front of it, instead of moving the eyes'],
          up: [text(40), 'The same for above it'],
          down: [text(40), 'The same for below it'],
          behind: [text(40), 'The same for behind it. After a moment it turns round by itself'],
          quick: [whole(1, 5), 'How quick it is about it: 1 is slow, 5 is quick, 3 without it'],
          off: [yes, 'It doesn’t care about the pointer'],
        },
        'how it looks',
      ),
      'How it looks at the pointer while it has nothing to do. Without it, it leans over a little and turns round. Needs version 1.2.0 of the plugin for more',
    ],
    things: [
      list(
        object({
          ...goods,
          picture: [picture, 'What it looks like', true],
          use: [what, 'The animation when somebody clicks it'],
          steps: [steps, 'Or several steps'],
          gives: [word(['snack', 'friend']), 'You get a snack, or a little one comes out'],
          says: [yes, 'It says one of its `sayings`'],
        }),
        16,
      ),
      'What it brings you. Without any: a present, a flower and an egg',
    ],
    foods: [
      list(object({ ...goods, picture: [picture, 'What it looks like', true], ...shop }), 16),
      'What it eats. Without any: a cookie and an apple',
    ],
    outfits: [
      list(
        object({
          ...goods,
          on: [word(['head', 'neck', 'hand', 'full']), 'Where it goes. One of each can be on at once, `full` goes alone', true],
          picture: [picture, 'The hat, scarf or stick'],
          pin: [point, 'The spot of that picture which sits on the head, neck or hand'],
          behind: [yes, 'Behind the body, such as a cape'],
          hero: [yes, 'Its costume when they are heroes'],
          sheet: [file, 'For `full`: the whole sheet again in other clothes, laid out the same'],
          auto: [yes, '`false`: it doesn’t put this on by itself in its season'],
          ...shop,
        }),
        40,
      ),
      'Clothes',
    ],
    colours: [
      list(
        object({
          ...goods,
          swatch: [colour, 'The dot in the list', true],
          swap: [map(colour, 64, colour), 'Colours of the drawing and what they turn into', true],
          ...shop,
        }),
        24,
      ),
      'Other colours for it',
    ],
    sayings: [list(text(120), 60), 'For things with `says`'],
    secrets: [
      list(
        object({
          ...goods,
          hint: [text(100), 'What people read before they have found it', true],
          ...egg,
          on: [word(['wall', 'space']), 'Found by throwing it at the side of the window, or up out of it'],
          level: [whole(1, 20), 'From this level on'],
          wear: [id, 'Only with this outfit on'],
          others: [word(['scared', 'laugh', 'dance']), 'How the others take it. They watch without it'],
          stolen: [
            object(
              {
                by: [
                  {
                    check: (v, at, c) =>
                      (TIE.includes(v) && v !== 'everybody') || goodId(v)
                        ? v
                        : bad(
                            c,
                            at,
                            `should be ${TIE.filter(x => x !== 'everybody').join(', ')}, or the name of a mascot, not ${show(v)}`,
                          ),
                    schema: () => ({ type: 'string' }),
                    says: `${TIE.filter(x => x !== 'everybody')
                      .map(x => `\`${x}\``)
                      .join(' ')}, or the id of a mascot`,
                  },
                  'Who can. `anyone` without it',
                ],
                often: [number(0, 1), 'How often somebody does, when somebody is there. 0.5 without it'],
                nice: [yes, 'It doesn’t mind'],
                steps: [steps, 'What happens instead. `them` is who steals it', true],
              },
              'another ending',
            ),
            'Another ending: somebody walks in and steals the show',
          ],
        }),
        60,
      ),
      'Easter eggs: they happen by themselves now and then. Without any it gets three simple ones',
    ],
    tricks: [list(object({ ...goods, ...egg }), 24), 'What people can ask it for, a button each'],
    when: [
      list(
        object({
          on: [
            word(Object.keys(EVENTS)),
            `When: ${Object.entries(EVENTS)
              .map(([k, v]) => `\`${k}\` ${v}`)
              .join(', ')}`,
            true,
          ],
          of: [
            {
              check: (v, at, c) =>
                typeof v === 'string' && /^[a-z][a-z0-9-]{0,30}(:[a-z][a-z0-9-]{0,30})?$/.test(v)
                  ? v
                  : bad(c, at, `should be a mascot like "gus", or one of its easter eggs like "gus:flood", not ${show(v)}`),
              schema: () => ({ type: 'string' }),
              says: 'mascot, or `mascot:easter-egg`',
            },
            'For `arrives` and `secret`: only with this one',
          ],
          often: [number(0, 1), 'How often, 0.5 is every other time. Always without it'],
          if: [cond, 'Only when all of this is so'],
          steps: [steps, 'What it does', true],
        }),
        40,
      ),
      'How it reacts to what happens',
    ],
    together: [
      list(
        object({
          ...goods,
          with: [
            {
              check: (v, at, c) =>
                TIE.includes(v) || goodId(v)
                  ? v
                  : bad(c, at, `should be one of ${TIE.join(', ')}, or the name of a mascot, not ${show(v)}`),
              schema: () => ({ type: 'string' }),
              says: `${TIE.map(x => `\`${x}\``).join(' ')}, or the id of a mascot`,
            },
            'Who with. `anyone` without it',
          ],
          only: [word(['friends', 'rivals']), 'Only with those'],
          starts: [word(['me', 'them']), '`them`: the others walk up and start it, such as using something it offers'],
          often: [whole(1, 5), 'How much it likes to. 2 without it'],
          mood: [whole(-4, 4), 'What it does to how they get along: more than 0 makes friends'],
          if: [cond, 'Only when all of this is so'],
          steps: [steps, 'What happens', true],
        }),
        30,
      ),
      'Scenes with the others',
    ],
    achievements: [
      list(object({ ...goods, how: [text(100), 'How to get it', true], when: [when, 'What has to be reached', true] }), 40),
      'On top of the ones everybody has',
    ],
  },
  'a mascot',
);

/* ---- what only shows when you look at all of it ---- */
const LISTS = ['things', 'foods', 'outfits', 'colours', 'secrets', 'tricks', 'together', 'achievements'];
/* how many steps run at most, everything inside a repeat as often as it does. A list with a mistake in it may be missing */
const cost = (l = []) =>
  l.reduce(
    (n, x) =>
      n +
      1 +
      (x.do === 'repeat'
        ? (x.times || 1) * cost(x.steps)
        : x.do === 'all'
          ? cost(x.steps)
          : x.do === 'one-of'
            ? Math.max(0, ...(x.lists || []).map(y => cost(y)))
            : x.do === 'if'
              ? Math.max(cost(x.then), cost(x.else))
              : 0),
    0,
  );
const inside = (l, at, fn) =>
  l.forEach((x, i) => {
    const p = `${at}[${i}]`;
    fn(x, p);
    if (x.steps) inside(x.steps, `${p}.steps`, fn);
    x.lists?.forEach((y, k) => inside(y, `${p}.lists[${k}]`, fn));
    if (x.then) inside(x.then, `${p}.then`, fn);
    if (x.else) inside(x.else, `${p}.else`, fn);
  });

export function check(raw, { taken = [], known = [], aseprite = false } = {}) {
  const c = { problems: [] },
    m = MASCOT.check(raw, '', c);
  if (!m) return { mascot: null, problems: c.problems };
  if (m.format > FORMAT)
    bad(c, 'format', `is ${m.format}, this version knows ${FORMAT}. The mascot is newer than the plugin: update the plugin`);
  if (taken.includes(m.id)) bad(c, 'id', `can't be "${m.id}", that is one of the built-in mascots`);
  if (m.sheet && !m.sheet.cell && !m.sheet.aseprite) bad(c, 'sheet.cell', 'is missing: how large is one picture, like [48, 48]?');
  const k = m.sheet?.shrink || 1;
  for (const [i, n] of (m.sheet?.cell || []).entries()) {
    if (n / k > LIMITS.cell)
      bad(
        c,
        `sheet.cell[${i}]`,
        `is ${n}, the largest is ${LIMITS.cell}. Add "shrink": ${Math.ceil(n / LIMITS.cell)} to make it smaller`,
      );
  }
  const A = m.animations || {};
  if (m.animations && !aseprite)
    for (const x of ['idle', 'walk'])
      if (!A[x] && !c.problems.some(p => p.at.startsWith(`animations.${x}`)))
        bad(c, `animations.${x}`, 'is missing. Every mascot needs idle and walk');
  for (const [n, a] of Object.entries(A)) {
    const p = `animations.${n}`,
      l = Array.isArray(a.frames) ? a.frames.length : a.frames;
    if (a.row === undefined && !aseprite) bad(c, `${p}.row`, 'is missing: which row of the sheet?');
    if (a.fps && a.times) tip(c, `${p}.fps`, 'does nothing beside "times"');
    if (l && a.times && a.times.length !== l && a.times.length !== 1)
      bad(c, `${p}.times`, `has ${a.times.length} entries, but there are ${l} pictures`);
    const most = l ? l - 1 : 119,
      late = Object.keys(a.sounds || {}).find(i => i > most);
    if (late) tip(c, `${p}.sounds.${late}`, `is never heard, the last picture is ${most}`);
    if (l && (a.intro || 0) + (a.outro || 0) >= l)
      bad(c, `${p}.intro`, 'and outro leave nothing in between that could go on and on');
    if (!Object.hasOwn(STATES, n) && !Object.hasOwn(GROUPS, n) && !a.for) a.own = true;
  }
  for (const l of LISTS) {
    const seen = new Set();
    m[l]?.forEach((x, i) => {
      if (x.id && seen.has(x.id)) bad(c, `${l}[${i}].id`, `"${x.id}" is there twice`);
      seen.add(x.id);
    });
  }
  /* names that lead somewhere */
  const anims = [...Object.keys(A), ...Object.keys(STATES)],
    pics = [...PICTURES, ...Object.keys(m.pictures || {})],
    wear = (m.outfits || []).map(x => x.id),
    anim = (x, at) => x && !anims.includes(x) && !aseprite && bad(c, at, `there is no animation "${x}"${maybe(x, anims)}`),
    pic = (x, at) => x && !pics.includes(x) && bad(c, at, `there is no picture "${x}"${maybe(x, pics)}`),
    outfit = (x, at) => x && !wear.includes(x) && bad(c, at, `there is no outfit "${x}"${maybe(x, wear)}`),
    run = (l, at, them) => {
      if (!l) return;
      if (!l.length && !c.problems.some(p => p.at.startsWith(at))) bad(c, at, 'is empty');
      const n = cost(l);
      if (n > LIMITS.steps) bad(c, at, `comes to ${n} steps with everything that repeats, ${LIMITS.steps} is the most`);
      inside(l, at, (x, p) => {
        const other =
          x.who === 'them' ||
          [x.to, x.at].some(y => typeof y === 'string' && y.endsWith('them')) ||
          (x.do === 'if' && x.is?.mood);
        if (other && !them) bad(c, p, 'speaks of "them", but nobody else is in this. That works in "together"');
        if (x.do === 'play' || x.do === 'keep') {
          if (x.who !== 'them') anim(x.what, `${p}.what`);
          else if (!Object.hasOwn(STATES, x.what) && !x.or)
            bad(
              c,
              `${p}.what`,
              `the other one may not have "${x.what}". Add "or" with a state everybody has, like "party"${maybe(x.what, Object.keys(STATES)).replace('. Did', ', or did')}`,
            );
        }
        if (x.do === 'throw' || x.do === 'show') pic(x.picture, `${p}.picture`);
        if (x.do === 'throw' && (x.at || 'ahead') === (x.who || 'me')) bad(c, `${p}.at`, "can't be the one who throws");
        if (x.do === 'if') outfit(x.is?.wears, `${p}.is.wears`);
        if (
          ['walk', 'run', 'jump', 'fly', 'turn'].includes(x.do) &&
          typeof x.to === 'string' &&
          new RegExp(`${x.who || 'me'}$`).test(x.to) &&
          x.to !== 'start'
        )
          bad(c, `${p}.to`, `can't be "${x.to}" for ${x.who === 'them' ? 'them' : 'your own mascot'}`);
      });
    };
  for (const way of ['ahead', 'up', 'down', 'behind'])
    if (m.looks?.[way] && !A[m.looks[way]] && !aseprite)
      bad(c, `looks.${way}`, `there is no animation "${m.looks[way]}"${maybe(m.looks[way], Object.keys(A))}`);
  const [cellW, cellH] = m.sheet?.cell || [];
  for (const [i, e] of (m.looks?.eyes || []).entries())
    if (!e[2] || !e[3] || (cellW && (e[0] + e[2] > cellW || e[1] + e[3] > cellH)))
      bad(c, `looks.eyes[${i}]`, e[2] && e[3] ? 'goes past the edge of the picture' : 'needs a width and a height');
  const act = (x, at, need = true) => {
    anim(x.play, `${at}.play`);
    run(x.steps, `${at}.steps`);
    if (need && !x.play && !x.steps && !anims.includes(x.id)) bad(c, at, 'does nothing: give it "play" or "steps"');
  };
  m.things?.forEach((x, i) => {
    pic(x.picture, `things[${i}].picture`);
    anim(x.use, `things[${i}].use`);
    run(x.steps, `things[${i}].steps`);
  });
  m.foods?.forEach((x, i) => pic(x.picture, `foods[${i}].picture`));
  if (m.foods?.length && m.foods.every(x => x.rarity)) bad(c, 'foods', 'all cost coins. One has to be there from the start');
  m.outfits?.forEach((x, i) => {
    const p = `outfits[${i}]`;
    pic(x.picture, `${p}.picture`);
    if (x.id === 'plain') bad(c, `${p}.id`, 'can\'t be "plain", that is what it wears without anything');
    if (x.on === 'full' ? !x.sheet && !x.picture : x.on && !x.picture)
      bad(c, p, x.on === 'full' ? 'needs a "sheet" or a "picture"' : 'needs a "picture"');
    if (x.sheet && x.on !== 'full') tip(c, `${p}.sheet`, 'is only for "on": "full"');
  });
  m.colours?.forEach(
    (x, i) => x.id === 'own' && bad(c, `colours[${i}].id`, 'can\'t be "own", that is the colour it is drawn in'),
  );
  m.secrets?.forEach((x, i) => {
    act(x, `secrets[${i}]`, !x.on);
    outfit(x.wear, `secrets[${i}].wear`);
    if (x.stolen?.by === m.id) bad(c, `secrets[${i}].stolen.by`, 'is the mascot itself');
    if (x.stolen) run(x.stolen.steps, `secrets[${i}].stolen.steps`, true);
    if (x.stolen && x.on) tip(c, `secrets[${i}].stolen`, 'does nothing: this one happens when you throw it');
  });
  m.tricks?.forEach((x, i) => act(x, `tricks[${i}]`));
  m.when?.forEach((x, i) => {
    outfit(x.if?.wears, `when[${i}].if.wears`);
    const other = ['arrives', 'secret'].includes(x.on);
    if (x.of && !other) tip(c, `when[${i}].of`, `does nothing for "${x.on}"`);
    if (x.of?.includes(':') && x.on === 'arrives') bad(c, `when[${i}].of`, 'should only be a mascot here');
    run(x.steps, `when[${i}].steps`, x.on === 'arrives');
  });
  m.together?.forEach((x, i) => {
    outfit(x.if?.wears, `together[${i}].if.wears`);
    if (x.with === m.id) bad(c, `together[${i}].with`, 'is the mascot itself');
    else if (x.with && !TIE.includes(x.with) && known.length && !known.includes(x.with))
      tip(
        c,
        `together[${i}].with`,
        `there is no mascot "${x.with}" here right now${maybe(x.with, [...known, ...TIE])}. The scene waits until it moves in`,
      );
    if (x.starts === 'them' && x.with === 'everybody')
      bad(c, `together[${i}].starts`, 'can\'t be "them" when it is with everybody');
    run(x.steps, `together[${i}].steps`, true);
  });
  m.achievements?.forEach((x, i) =>
    x.when?.secretsOf?.forEach(
      y => m.secrets?.some(s => s.id === y) || bad(c, `achievements[${i}].when.secretsOf`, `there is no easter egg "${y}"`),
    ),
  );
  for (const k of Object.keys(m.nature?.starts || {}))
    if (NEEDS[k] && !A[NEEDS[k]] && !Object.values(A).some(a => a.for?.includes(NEEDS[k])) && !aseprite)
      tip(c, `nature.starts.${k}`, `needs an animation "${NEEDS[k]}". Without one it never starts it`);
  if (m.nature?.flies && !A.fly && !aseprite) bad(c, 'nature.flies', 'needs an animation "fly"');
  if (m.things?.some(x => x.says) && !m.sayings?.length) bad(c, 'sayings', 'is missing: one of the things says something');
  const files = [
    ...new Set(
      [m.sheet?.file, ...Object.values(m.pictures || {}).map(x => x.file), ...(m.outfits || []).map(x => x.sheet)].filter(
        Boolean,
      ),
    ),
  ];
  return { mascot: c.problems.some(p => p.level === 'error') ? null : m, files, problems: c.problems, draft: m };
}

const SPOKEN = {
  hello: 'Hello',
  happy: 'That went well',
  sad: 'That didn’t',
  scared: 'A fright',
  yawn: 'Tired',
  hm: 'Let me think',
  laugh: 'Funny',
  angry: 'Not funny',
  effort: 'Something heavy',
  call: 'Over here!',
};
/* the whole format as tables, for the guide: [{ id, title, about, rows: [{ name, need, says, about }] }]. Backticks are code */
export function tables() {
  const seen = new Set(),
    out = [],
    walk = (type, id, title) => {
      if (!type.fields || seen.has(type)) return (type.of || []).forEach(x => walk(x, id, title));
      seen.add(type);
      out.push({
        id,
        title,
        rows: Object.entries(type.fields).map(([name, [t, about, need]]) => ({ name, need: !!need, says: t.says, about })),
      });
      for (const [name, [t]] of Object.entries(type.fields)) if (t !== steps) walk(t, id ? `${id}.${name}` : name, `\`${name}\``);
    },
    names = (id, title, about, o) =>
      out.push({ id, title, about, rows: Object.entries(o).map(([name, x]) => ({ name, need: false, says: '', about: x })) });
  seen.add(cond);
  walk(MASCOT, '', 'The file, `mascot.json`');
  seen.delete(cond);
  out.push(
    ...Object.entries(STEPS).map(([name, x]) => ({
      id: `steps.${name}`,
      title: `Step \`${name}\``,
      about: x.about,
      rows: Object.entries(x.type.fields).map(([n, [t, about, need]]) => ({ name: n, need: !!need, says: t.says, about })),
    })),
  );
  walk(cond, 'if', 'Conditions, for `if` and `is`');
  names('places', 'Places, for `to`', 'Or a number: so many drawn pixels forward, a negative one is backward.', PLACES);
  names('moves', 'Moves, for `move`', 'The player moves the drawing by itself, on top of the animation.', MOTIONS);
  names(
    'states',
    'Moments',
    'An animation with one of these names, or with it in its `for`, plays then. All are optional.',
    STATES,
  );
  names('voice', 'Words of its voice', 'For `sounds` and the step `sound`.', SPOKEN);
  names('noises', 'Noises', 'For the same. They sound alike whoever makes them.', NOISES);
  names('tunes', 'Tunes', '', { enters: `And for the step \`sound\`: ${TUNES.map(x => `\`${x}\``).join(' ')}` });
  names(
    'groups',
    'Names for several moments',
    'Draw one of these and it is used wherever you have drawn nothing closer.',
    GROUPS,
  );
  names('events', 'What `when` can wait for', 'After `on`: it does your steps when this happens.', EVENTS);
  return out;
}

/* for editors that help while you type */
export const schema = () => ({
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  title: 'A custom mascot',
  ...(s => ({ ...s, properties: { $schema: { type: 'string' }, ...s.properties } }))(MASCOT.schema()),
  $defs: {
    steps: {
      type: 'array',
      maxItems: 100,
      items: {
        oneOf: Object.entries(STEPS).map(([k, x]) => {
          const s = x.type.schema();
          return {
            ...s,
            description: x.about,
            properties: { do: { const: k }, ...s.properties },
            required: ['do', ...s.required],
          };
        }),
      },
    },
  },
});
