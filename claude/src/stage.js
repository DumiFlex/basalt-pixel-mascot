/* The mascots inside a mod's drawing. The host calls this function to draw; everything else happens on its clock.
   props   { surface, cell, state, moments: [[n, kind]], asks: [[n, what, ...]], wants: [picture], focus: who the panel shows, kept: { save, settings } }
           { sheet } for the drawings over the first one, { ruler } for the one that finds out how large a cell is,
           { actor } for the mascot in the panel (actor.js)
   posts   { kept: { save?, settings? }, panel: [id, tab], menu, pictures: { name: [w, h, svg] }, facts }, at most one a frame

   Claude's rules this keeps to (it stops a drawing for good that breaks one):
   - a drawing may set its state only after it heard something itself: a tick of its own, the pointer, new props. Each of
     them therefore has its own clock, and none ever sets the state of another;
   - at most 100000 characters in one drawing, in its props and in what it posts, and one post a frame, the last one wins;
   - no element of the hooks (Svg, Image, Client) in here. */
import { cupboard, due, emit, layer, letters, point, run, setDensity, under } from './page.js';
import { createMascots, speak } from './player.js';
import { menuOf } from './menu.js';
import { actor } from './actor.js';
import { picture } from './pictures.js';
import { packs } from 'mascots';
import { Animator } from '../../player/animator.js';
import { nap } from '../../player/nap.js';
import { Pet } from '../../player/pet.js';
import { reuse, thrift } from './reuse.js';
import { deal, desktop, looks, scene } from './view.js';

const KEY = 'claude-pixel-mascots';
let store = null,
  stop = null,
  props = {},
  cell = { w: 7.15, h: 16 },
  stale = true, // the panel shows something old
  menuAt = 0,
  focus = '', // who the panel is open on
  box = null; // what is to be told to the hooks with the next frame
const tell = x => {
  box = { ...box, ...x, kept: x.kept || box?.kept ? { ...box?.kept, ...x.kept } : undefined };
};
/* what is new in all of them, also of the other places */
const NOTES = 'https://github.com/DumiFlex/pixel-mascots/releases';
let offered = '';
const seen = { moment: 0, ask: 0, state: '' };

/* ---- what they stand on ---- */
const known = [];
const alike = (q, r) => Math.abs(q.left - r.left) < 12 && Math.abs(q.right - r.right) < 24;
/* The text moved up because more came in, or down because the message box grew: most of it by the same way */
function drift(talk) {
  const ways = new Map();
  for (const q of known)
    if (q.kind === 'chat')
      for (const r of talk)
        if (alike(q, r)) {
          const d = Math.round((r.top - q.top) / 4) * 4;
          ways.set(d, (ways.get(d) || 0) + 1);
        }
  return [...ways].sort((a, b) => b[1] - a[1] || Math.abs(a[0]) - Math.abs(b[0]))[0]?.[0] || 0;
}
const ledge = (kind, r, by = 0) => {
  /* the same line of text somewhere else is still the same, so whoever stands on it goes along. The message box always is */
  const off = q => Math.abs(q.top + by - r.top);
  let e = known
    .filter(q => !q.used && q.kind === kind && (kind === 'box' || (alike(q, r) && off(q) < 24)))
    .sort((p, q) => off(p) - off(q))[0];
  if (!e) {
    e = {
      kind,
      get isConnected() {
        return this.used;
      },
      contains: q => q === e,
      checkVisibility: () => true,
      getBoundingClientRect: () => e,
      getClientRects: () => (e.used ? [e] : []),
      matches: () => false,
      closest: () => null,
    };
    known.push(e);
  }
  return Object.assign(e, r, { kind, used: true, width: r.right - r.left, height: r.bottom - r.top });
};
/* What the app said lately about the room, for /mascots facts: when somebody jumps, this says what moved */
const lately = [];
let noted = '';
function note(beneath, columns, rows) {
  const n = v => Math.round(v * 10) / 10,
    what = [
      columns,
      rows,
      ...beneath.slice(0, 10).map(b => [b.kind[0], b.x, b.y, b.columns, b.rows].map(v => (v.toFixed ? n(v) : v)).join(' ')),
    ],
    now = JSON.stringify(what);
  if (now === noted) return;
  noted = now;
  lately.push([Math.round(performance.now()), ...what]);
  if (lately.length > 24) lately.shift();
}
const ROOM = 110; // for somebody with a hat on and what they say
/* from where to where the message box goes, in cells from the middle of the room. It is less wide than the chat. The box is in the
   middle of the chat, and so is the room: when something opens beside the chat, both get narrower and nothing here changes */
let box0 = null;
/* Where the room hangs out of the chat, that is said to be the interface, from top to bottom. Then the room has to move */
let hangs = '',
  since = 0;
const SURE = 350; // while something opens the app is not done with the room yet
function aside(beneath, columns, rows, t) {
  const tall = beneath.filter(b => b.kind === 'interface' && b.y < 0.5 && b.rows > rows - 1 && b.columns < columns * 0.6),
    left = tall.find(b => b.x < 0.5),
    right = tall.find(b => b.x + b.columns > columns - 0.5),
    /* too wide on both sides: in the middle, or it would swing from one side to the other */
    by = ((left ? left.x + left.columns : 0) - (right ? columns - right.x : 0)) / (left && right ? 2 : 1);
  const now = Math.abs(by) < 0.6 ? '' : `${columns} ${by.toFixed(1)}`;
  if (now !== hangs) {
    hangs = now;
    since = t;
  }
  if (!now || t - since < SURE) return;
  since = t;
  tell({ shift: by, at: columns });
}
function look(beneath, W, H) {
  for (const e of known) e.used = false;
  const rects = beneath.map(b => ({
    kind: b.kind,
    left: b.x * cell.w,
    top: b.y * cell.h,
    right: (b.x + b.columns) * cell.w,
    bottom: (b.y + b.rows) * cell.h,
  }));
  under.length = 0;
  /* The drawing is cut wherever a piece of the interface is, so nobody goes where one is right above: the buttons under
     a message are one too, also while they can't be seen */
  const lids = rects.filter(r => r.kind === 'interface'),
    open = r => !lids.some(q => q.bottom > r.top - ROOM && q.top < r.top && q.left < r.right && q.right > r.left);
  const talk = rects.filter(r => r.kind === 'conversation'),
    by = drift(talk);
  for (const r of talk) {
    if (r.right - r.left < 60 || r.top < ROOM || r.top > H - 36 || !open(r)) continue;
    /* only where nothing is right above it: the top of a message, not each of its lines */
    if (
      talk.some(q => q !== r && q.bottom <= r.top + 2 && q.bottom > r.top - cell.h * 1.2 && q.left < r.right && q.right > r.left)
    )
      continue;
    under.push(ledge('chat', r, by));
  }
  if (box0)
    under.push(
      ledge('box', {
        left: Math.max(0, W / 2 + box0[0] * cell.w),
        right: Math.min(W, W / 2 + box0[1] * cell.w),
        top: H,
        bottom: H + 40,
      }),
    );
  for (let i = known.length - 1; i >= 0; i--) if (!known[i].used) known.splice(i, 1);
}

/* everybody is measured when they come in, and that takes a while: one at a time, so no turn takes too long */
function oneByOne(pets) {
  coming = pets.slice(1);
  return pets.slice(0, 1);
}
/* all of them are switched off and out of the door. Then this only looks now and then whether they are wanted again */
const resting = () => !!store && !store.settings.on && !store.world?.raf && !coming.length;
function start(surface) {
  const kept = { ...props.kept },
    pets = kept.settings?.pets || [];
  if (pets.length > 1) kept.settings = { ...kept.settings, pets: oneByOne(pets) };
  /* from before the message box was a place of its own */
  if (kept.settings?.places?.includes('floor'))
    kept.settings = { ...kept.settings, places: ['box', ...kept.settings.places.filter(x => x !== 'floor')] };
  for (const k of ['save', 'settings']) if (kept?.[k]) localStorage.setItem(`${KEY}.${k}`, JSON.stringify(kept[k]));
  setDensity(2);
  store = createMascots({
    packs: packs.map(reuse),
    key: KEY,
    t: speak,
    starter: !props.all,
    still: () => surface.isMotionReduced,
    onOpen: () => {},
    onPanel: (id, tab) => {
      tell({ panel: [id, tab || 'care'] });
      return true;
    },
    quakes: () => null,
    naps: () => false, // it naps in its own way, see beat
    places: [
      { id: 'box', elements: () => under.filter(e => e.kind === 'box') },
      { id: 'floor' },
      { id: 'chat', high: true, elements: () => under.filter(e => e.kind === 'chat') },
    ],
    defaults: { places: ['box', 'chat'], size: 'medium', ...props.defaults },
  });
  cupboard.onWrite = (k, v) => {
    stale = true;
    if (coming.length) return; // not everybody is in yet
    const what = k.slice(KEY.length + 1),
      now = JSON.parse(v);
    tell({ kept: { [what]: now } });
  };
  /* what was asked before this began is done already */
  for (const [n] of props.moments || []) seen.moment = Math.max(seen.moment, n);
  for (const [n] of props.asks || []) seen.ask = Math.max(seen.ask, n);
  seen.news = props.news?.[0] || 0;
  stop = store.mount(layer);
  /* A web page may only make a noise after a click on it. The app has no such rule, and a click elsewhere in it never gets here,
     so nobody waits for one. Should a page like this be kept silent after all, the sounds are dropped and nothing comes late */
  store.world?.sounds.touch();
  store.version = props.version;
  store.asks = 'GitHub';
  store.subscribe(() => (stale = true));
}

/* ---- what the hooks say ---- */
const ASKS = {
  feed: (id, food) => store.pet(id)?.feed(food),
  trick: id => store.pet(id)?.trick(),
  secret: (id, what) => store.pet(id)?.secret(what),
  fetch: id => store.pet(id)?.fetch(),
  act: (id, what) => store.pet(id)?.special(what),
  ball: id => store.world.ball(store.pet(id)),
  scene: (name, id) => store.world.together.start(name, store.pet(id)),
  hello: id => store.hello(id),
  home: () => store.goHome(),
  set: change => (change.on ? store.set({ on: true, pets: oneByOne(store.settings.pets) }) : store.set(change)),
  choose: id => store.choose(id),
  mute: (id, what, off) => store.mute(id, what, off),
  buy: (id, kind, what) => store.buy(id, kind, what),
  put: (id, piece) => store.putOn(id, piece),
  colour: (id, colour) => store.colour(id, colour),
  restart: id => store.restart(id === 'all' ? undefined : id),
  reset: () => store.reset(),
  dismiss: () => store.dismiss(),
};
/* Another session has the same mascots. Now and then the hooks look whether something was changed there */
const AGAIN = 3000;
let askedAt = 0;
function others(t) {
  if (coming.length) return;
  const [n, { save, settings } = {}] = props.news || [0];
  if (n > (seen.news || 0)) {
    seen.news = n;
    if (settings)
      store.receive('settings', settings.on && !store.settings.on ? { ...settings, pets: oneByOne(settings.pets) } : settings);
    if (save) {
      store.receive('save', save);
      const now = JSON.parse(JSON.stringify(store.save));
      if (plain(now) !== plain(save)) tell({ kept: { save: now } });
    }
    stale = true;
  }
  if (t - askedAt < AGAIN) return;
  askedAt = t;
  tell({ again: true });
}
/* the same whatever order things were written in */
const plain = v =>
  JSON.stringify(v, (_, x) =>
    x && typeof x === 'object' && !Array.isArray(x)
      ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1)))
      : x,
  );
function hear() {
  const { state, moments = [], asks = [] } = props,
    s = JSON.stringify(state || null);
  if (state && s !== seen.state) {
    if (JSON.parse(seen.state || '{}').state === 'idle') store.world.touched = performance.now(); // you sent something, so you are there
    seen.state = s;
    store.world.onState(state);
  }
  const fresh = props.newer?.version || '';
  if (fresh !== offered) {
    offered = fresh;
    store.offer(fresh ? { version: fresh, notes: NOTES } : null);
  }
  for (const [n, kind] of moments)
    if (n > seen.moment) {
      seen.moment = n;
      store.world.onMoment(kind);
    }
  for (const [n, what, ...args] of asks)
    if (n > seen.ask) {
      seen.ask = n;
      ASKS[what]?.(...args);
      stale = true;
    }
}

/* pictures for the panel, a few at a time. The hooks go on asking until they have them, so one that gets lost comes again */
const sent = new Map();
function draws(t) {
  const list = (props.wants || []).filter(w => !(t - sent.get(w) < 1000));
  if (!list.length || box) return;
  const pictures = {},
    t0 = performance.now();
  let size = 0;
  for (const name of list) {
    const p = picture(packs, name);
    size += p[2].length;
    pictures[name] = p;
    sent.set(name, t);
    if (size > 40000 || performance.now() - t0 > 12) break;
  }
  tell({ pictures });
}

/* Turns can follow each other without a pause here, so somebody new may be asked for a step before its first animation */
const stepOnce = Animator.prototype.step;
Animator.prototype.step = function (...a) {
  return this.id ? stepOnce.apply(this, a) : 0;
};
/* A bubble stays over everything somebody wears. The room is low here, so a star on the head of a tree, which sits to one side,
   counts as well; the player looks only over the middle */
Object.defineProperty(Pet.prototype, 'peak', {
  get() {
    const { W, feet } = this.pack,
      px = this.player.pic,
      usual = Math.round(feet.y - this.high / this.cell);
    if (!px) return 0;
    for (let y = Math.max(0, usual - 18); y < usual; y++) {
      let n = 0;
      for (let x = Math.round(W * 0.1); x < W * 0.9; x++) if (px[y * W + x]) n++;
      if (n > 1) return (usual - y) * this.cell;
    }
    return 0;
  },
});
const meter = { n: 0, drawn: 0, step: 0, draw: 0, worst: 0, size: 0, t0: 0 };
/* One drawing may only be so large. So there are several of the same size over each other, all of them this file: they share
   everything in here. The first one keeps the time and lays out the sheets, and each looks on its own clock whether its
   sheet is a new one. */
const surfaces = new Map();
let sheets = [],
  wide = 0, // the room they were drawn for
  lastWide = 0,
  hold = 0,
  turns = [], // how often each sheet has changed
  shownLooks = '',
  took = 0, // how long a beat takes, in ms
  began = 0,
  quicker = -Infinity,
  patience = 3000,
  coming = [],
  eased = 0,
  pace = 1, // on a desktop it draws at every, every second or every third frame of the screen
  frames = 0,
  late = 16,
  tickAt = 0,
  restUntil = 0,
  napUntil = 0; // nobody moves, and no picture is due before: see player/nap.js
/* When it takes a lot, fewer in-between frames are drawn, and then the clock goes slower. It goes faster again as soon as that
   would leave enough for the app, and when that turns out to be wrong it waits longer the next time */
function ease(t) {
  if (t - eased < 1500) return;
  const share = at => took / (16.7 * at),
    now = [pace, thrift.every].join();
  if (share(pace) > 0.4 || late > 24) {
    if (thrift.every < 2) thrift.every++;
    else if (pace < 3) pace++;
    else if (thrift.every < 3) thrift.every++;
    if (now !== [pace, thrift.every].join() && t - quicker < 5000) patience = Math.min(60000, patience * 2);
  } else if (late < 19 && t - eased > patience) {
    if (pace > 1 && share(pace - 1) < 0.35) pace--;
    else if (thrift.every > 1 && share(pace) < 0.25) thrift.every--;
    if (now !== [pace, thrift.every].join()) quicker = t;
  }
  if (now === [pace, thrift.every].join()) return;
  eased = t;
  late = 16;
}
/* what the drawing lies over: when that moves, whoever stands on it moves at once */
let lay = '';
const lies = ({ beneath = [], columns, rows }) => [columns, rows, ...beneath.flatMap(b => [b.x, b.y, b.columns, b.rows])].join();
function beat(surface) {
  const t0 = performance.now(),
    { columns, rows } = surface;
  /* how far apart the frames really come says how much the app has to do with what is drawn here */
  if (tickAt && t0 - tickAt < 200) late += (t0 - tickAt - late) * 0.05;
  tickAt = t0;
  if (++frames % pace) return;
  if (!columns || !rows || !props.surface || t0 < restUntil || (t0 < napUntil && lies(surface) === lay)) return;
  Object.assign(layer.style, { width: columns * cell.w + 'px', height: rows * cell.h + 'px' });
  aside(surface.beneath || [], columns, rows, t0);
  note(surface.beneath || [], columns, rows);
  look(surface.beneath || [], columns * cell.w, rows * cell.h);
  if (!store) {
    start(surface);
    return;
  }
  thrift.together = Math.max(1, store.world?.pets.length || 1);
  document.focused = surface.isWindowFocused;
  /* the app gives 14 rows over the message box and no more. In your hand they stay inside of it, or they would be cut */
  for (const p of store.world?.pets || [])
    if (p.held) {
      p.y = Math.max(p.y, Math.min(p.high * 1.15 + 8 * p.cell, rows * cell.h));
      p.x = Math.max(p.half * 1.4 + 15, Math.min(columns * cell.w - (p.half * 1.4 + 15), p.x));
    }
  hear();
  others(t0);
  thrift.owed = false;
  run();
  if (coming.length) {
    const [next] = coming.splice(0, 1);
    store.set({ pets: [...store.settings.pets, next] });
  }
  if (props.focus !== focus) {
    focus = props.focus;
    stale = true;
    menuAt = 0;
  }
  if (stale && t0 - menuAt > 500) {
    stale = false;
    menuAt = t0;
    tell({ menu: menuOf(store, focus) });
  }
  const t1 = performance.now(),
    list = scene(t1),
    now = `${looks(list, 8)} ${columns} ${rows}`;
  /* Not everybody is drawn anew in each beat. So after the room has changed the old drawing stays until all are where they belong */
  if (columns !== lastWide) {
    lastWide = columns;
    hold = shownLooks ? thrift.every + 1 : 0;
  }
  if (hold) hold--;
  else if (now !== shownLooks) {
    shownLooks = now;
    const pieces = desktop(surface.elements, cell, list);
    const was = sheets;
    sheets = deal(pieces, surfaces.size);
    wide = columns;
    sheets.forEach((l, i) => {
      if (l.length || was[i]?.length) turns[i] = (turns[i] || 0) + 1;
    });
    meter.drawn++;
    meter.size = Math.max(
      meter.size,
      pieces.reduce((n, p) => n + p.size, 0),
    );
  }
  const t2 = performance.now();
  restUntil = t2 + (t2 - t0) / 2; // some of the time is for everybody else in here
  lay = lies(surface);
  const w = store.world;
  napUntil = w && !thrift.owed && !hold && !coming.length && !stale && !box ? Math.min(w.last + nap(w, w.last), due()) : 0;
  took += (t2 - t0 - took) * 0.03;
  /* while they come in everybody is drawn for the first time, which says nothing about later */
  if (coming.length || !began) {
    if (!coming.length) began = t2;
    eased = t2;
    took = 0;
    late = 16;
  } else ease(t2);
  meter.n++;
  meter.step += t1 - t0;
  meter.draw += t2 - t1;
  meter.worst = Math.max(meter.worst, t2 - t0);
  if (t0 - meter.t0 > 5000) {
    if (meter.t0)
      tell({
        facts: {
          ticks: (meter.n / (t0 - meter.t0)) * 1000,
          drawn: (meter.drawn / (t0 - meter.t0)) * 1000,
          step: meter.step / meter.n,
          draw: meter.draw / meter.n,
          worst: meter.worst,
          every: thrift.every,
          pace,
          late,
          took,
          size: meter.size,
          sound: store.settings.sound && store.settings.volume,
          speakers: store.world?.sounds.out?.state || 'none',
          sheets: sheets.map(l => l.length),
          columns,
          rows,
          who: (store.world?.pets || []).map(p => [p.pack.id, Math.round(p.x), Math.round(p.y), p.on, p.status]),
          lately,
        },
      });
    Object.assign(meter, { n: 0, drawn: 0, step: 0, draw: 0, worst: 0, size: 0, t0 });
  }
  draws(t0);
  if (box) {
    surface.post(JSON.parse(JSON.stringify(box)));
    box = null;
  }
}
const show = (surface, sheet) => {
  if ((turns[sheet] || 0) !== (surface.state || 0)) surface.setState(turns[sheet]);
};
const pulse = (surface, fn) => {
  let slow = false,
    halt = null;
  const arm = () => {
    halt?.();
    halt = surface.every(slow ? 250 : 16, () => {
      fn();
      if (resting() === slow) return;
      slow = !slow;
      arm();
    });
  };
  arm();
};
/* How large a cell is, nobody says. But this drawing lies over a picture of a known size, so it can count */
const rulers = new WeakMap();
function ruler({ width }, surface) {
  if (!rulers.has(surface)) {
    let n = 0;
    const done = surface.every(100, () => {
      const { columns } = surface;
      if (!columns && ++n < 10) return;
      /* only whole cells are counted, so on average half a column is missing */
      surface.post({ wide: columns ? width / (columns + 0.5) : null });
      done();
    });
    rulers.set(surface, done);
  }
  return surface.elements.Box({ width: '100%', height: '100%' });
}
/* This one reaches into the message box, where nothing may be drawn. What it is told is in its way is the box */
function edge(surface) {
  const l = (surface.beneath || []).filter(b => b.kind === 'interface' && b.columns > surface.columns * 0.3);
  /* it is there even when nothing is said about it for a moment */
  if (l.length) box0 = [Math.min(...l.map(b => b.x)), Math.max(...l.map(b => b.x + b.columns))].map(x => x - surface.columns / 2);
  return surface.elements.Box({ width: '100%', height: '100%' });
}
export default function Stage(next, surface) {
  if (next?.edge) return edge(surface);
  if (next?.ruler) return ruler(next.ruler, surface);
  if (next?.actor) return actor(next.actor, surface, packs);
  const { sheet = 0 } = next || {},
    { columns, rows } = surface,
    { Box } = surface.elements;
  if (!sheet) {
    if (next !== props) napUntil = 0;
    props = next || {};
    cell = props.cell || cell;
    Object.assign(letters, cell, {
      most: Math.max(10, Math.min(34, Math.floor(columns * 0.5))),
    });
  }
  if (surfaces.get(sheet) !== surface) {
    surfaces.set(sheet, surface);
    pulse(surface, () => {
      if (!sheet) beat(surface);
      show(surface, sheet);
    });
    surface.onPointer(e => {
      if (!store) return;
      napUntil = 0;
      const x = (e.fine?.x ?? e.x + 0.5) * cell.w,
        y = (e.fine?.y ?? e.y + 0.5) * cell.h,
        type = { down: 'down', up: 'up', move: 'move' }[e.type];
      if (type) point(type, x, y, e.button === 'right' ? 2 : e.button === 'middle' ? 1 : 0);
      else if (e.type === 'leave') emit('pointerout', { relatedTarget: null, pointerType: 'mouse' });
    });
  }
  /* When the room gets wider or narrower, the app shows the old drawing in it for a moment. From the middle it is still right */
  return Box({
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    children: [Box({ width: wide || columns || '100%', height: rows || '100%', flexShrink: 0, children: sheets[sheet] || [] })],
  });
}
export { stop };
