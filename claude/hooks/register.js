/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
/* The half that knows Claude: what it is doing, what is kept, the command and the panel. The mascots are in stage.js. */
import { TABS, panel } from './panel.js';

const PANE = 'pixel-mascots',
  VERSION = '1.0.0', // the build puts the one of claude/package.json here
  NEWEST = 'https://raw.githubusercontent.com/DumiFlex/pixel-mascots/main/claude/package.json',
  DAY = 86400000,
  /* how large a cell is, until the ruler has said it */
  CELL = { w: 7.15, h: 16 },
  /* the panel is in the app's own letters, which are larger */
  PAGE = { w: 8, h: 20 },
  RULER = { width: 240, height: 240 },
  /* a drawing that stopped is begun anew this often. After that it stays away and says why */
  AGAIN = 2,
  KEPT = ['save', 'settings'];
const SHEETS = [0, 1, 2, 3, 4];
let looking = false; // whether there is a newer version
let kept = null, // what they had when this session began; the stage has the newest itself
  menu = null,
  facts = null,
  fault = '', // why they stopped
  faults = [], // all that went wrong, for /mascots facts
  round = 0, // how often the drawing was begun anew
  still = false, // the panel's own drawing stopped: a picture stands in for it
  cell = null,
  /* The room is as wide as the chat, but it is counted from the right end of the message box. So it has to go this many
     columns to the right, or it hangs out of the chat on the left and is missing on the right. The stage sees that */
  shift = 0,
  /* In the middle of the chat is the message box, so when the chat gets wider this grows by half of that. What it turned out to be for
     a width is remembered, so it is right at once when something opens beside the chat */
  spots = {}, // { width: shift }
  wide = 0,
  pane = null, // and what the panel gets
  given = null, // the room the app gives, for /mascots facts
  page = null, // the same for the panel
  rulers = 2, // how many of them are still counting
  edge = true, // whether it can be asked where the message box ends
  newer = null, // { version } of a newer one than this
  typed = 0, // when something in the message box changed
  news = null, // [n, { save?, settings? }]: what another session changed, for the stage
  asks = [],
  moments = [],
  n = 0,
  see = {
    pet: '',
    tab: 'care',
    rack: 'head',
    kind: 'games',
    finds: 'secrets',
    group: 'who',
    sure: '',
    page: 0,
    trying: null,
    cue: null,
  };
/* Several sessions can be open, and all of them keep the same mascots. So before something is written it is looked at what is there:
   of the settings only what was changed here goes in, and progress from elsewhere is first put together with this one's by the stage */
const plain = v =>
    JSON.stringify(v ?? null, (_, x) =>
      x && typeof x === 'object' && !Array.isArray(x)
        ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => (a < b ? -1 : 1)))
        : x,
    ),
  same = (a, b) => plain(a) === plain(b),
  known = {}, // what was there when this session last looked
  told = {}; // what its stage said last
let line = Promise.resolve();
/* one after the other, or two of them would read the same and the second would undo the first */
const inLine = job => (line = line.then(job, job));
function hearNews(k, value) {
  known[k] = value;
  kept = { ...kept, [k]: value };
  news = [++n, { ...news?.[1], [k]: value }];
}
async function lookAgain($) {
  let any = false;
  for (const k of KEPT) {
    const there = await $.store.get(k);
    if (!there || same(there, known[k])) continue;
    hearNews(k, there);
    any = true;
  }
  if (any) stageAgain($);
}
async function keep($, k, value) {
  const there = (await $.store.get(k)) ?? null,
    before = told[k] || {};
  told[k] = value;
  if (k === 'save') {
    if (there && !same(there, known.save)) {
      hearNews(k, there); // the stage puts both together and says so
      stageAgain($);
      return;
    }
  } else if (there) {
    const here = value;
    value = { ...there };
    for (const [x, v] of Object.entries(here)) if (!same(v, before[x])) value[x] = v;
    if (!same(value, here)) {
      hearNews(k, value);
      stageAgain($);
    }
  }
  known[k] = value;
  kept = { ...kept, [k]: value };
  if (!same(value, there)) await $.store.set(k, value);
}
/* the pictures of the panel, and which of them it still waits for */
const pictures = new Map();
let wants = [];

/* ---- a newer version ---- */
const later = (a, b) => {
  const [x, y] = [a, b].map(v => /^(\d+)\.(\d+)\.(\d+)$/.exec(v || ''));
  if (!x || !y) return false;
  const i = [1, 2, 3].find(k => +x[k] !== +y[k]);
  return !!i && +x[i] > +y[i];
};
/* Once a day for all sessions together, and not at all when you don't want to know. It is a file that everybody can read, and
   nothing is sent along */
async function lookForNewer($) {
  if (kept?.settings?.updates === false) return;
  const now = await $.clock.now();
  let last = (await $.store.get('newest')) ?? {};
  if (!(now - last.at >= 0 && now - last.at < (last.failed ? DAY / 24 : DAY))) {
    try {
      const a = await $.http.fetch(NEWEST);
      if (!a.ok) throw new Error(a.status);
      last = { at: now, version: JSON.parse(a.text).version };
    } catch {
      last = { ...last, at: now, failed: true }; // no connection: what was known before still is
    }
    await $.store.set('newest', last);
  }
  newer = later(last.version, VERSION) ? { version: last.version } : null;
  stageAgain($);
}

/* ---- what Claude is doing ---- */
const doing = { turn: false, phase: 'thinking', tools: 0, helpers: new Map(), packing: false, waiting: false };
let said = '';
const stateOf = d => ({
  state: d.waiting
    ? 'waiting'
    : d.packing
      ? 'compacting'
      : d.helpers.size
        ? 'subagents'
        : !d.turn
          ? 'idle'
          : d.tools
            ? 'tool'
            : d.phase,
  helpers: [...d.helpers.keys()].slice(0, 12),
  waiting: d.waiting ? 'here' : null,
});
/* Every new drawing of the panel puts new buttons in the place of the old ones, right under the pointer. So the mascots and the
   panel are drawn again apart from each other, and each only when it has something new */
const stageAgain = $ => $.state.set({ plugin: 'pixel-mascots', key: 'stage' }, ++n);
const panelAgain = $ => $.state.set({ plugin: 'pixel-mascots', key: 'panel' }, ++n);
const redraw = $ => Promise.all([stageAgain($), panelAgain($)]);
const open = ($, more) => $.ui.open({ id: PANE, title: 'Pixel mascots', closeOnEscape: true, ...more });
function changed($) {
  const s = JSON.stringify(stateOf(doing));
  if (s === said) return;
  said = s;
  stageAgain($);
}
function moment($, kind) {
  moments = [...moments, [++n, kind]].slice(-8);
  stageAgain($);
}
/* what they do where they live. A panel that covers that place gets out of the way, or nobody would see it */
const SHOWS = ['feed', 'ball', 'fetch', 'trick', 'act', 'scene', 'secret'];
function ask($, ...what) {
  if (what[0] === 'set' && what[1]?.updates) $.clock.after(1000, () => lookForNewer($).catch(() => {}));
  if (SHOWS.includes(what[0]) && pane && ['full', 'inline'].includes(pane.placement)) $.ui.close({ id: PANE });
  asks = [...asks, [++n, ...what.filter(x => x !== undefined)]].slice(-20);
  stageAgain($);
}

const ruler = ({ Box, Svg, Client }, key, more) =>
  Box({
    ...more,
    width: '100%',
    children: [
      Svg({
        source: `<svg xmlns='http://www.w3.org/2000/svg' width='${RULER.width}' height='${RULER.height}'/>`,
        alt: ' ',
        ...RULER,
      }),
      Box({
        position: 'absolute',
        left: 0,
        top: 0,
        children: [
          Svg({
            source: `<svg xmlns='http://www.w3.org/2000/svg' width='${RULER.width}' height='${RULER.height}'/>`,
            alt: ' ',
            ...RULER,
          }),
          Box({
            position: 'absolute',
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            children: [Client({ key, module: './stage.js', width: '100%', height: '100%', props: { ruler: RULER } })],
          }),
        ],
      }),
    ],
  });

export function register(on, options = {}) {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'mascots',
      description: 'Look after your pixel mascots: snacks, outfits, finds and settings',
    });
    if (!kept) {
      /* the stage begins as soon as there is a `kept`, so only a complete one goes in there: with half of it nobody would
         have moved in yet, and that would be saved */
      const had = {};
      for (const k of KEPT) had[k] = (await $.store.get(k)) ?? null;
      if (!kept) {
        kept = had;
        Object.assign(known, had);
        Object.assign(told, had);
      }
    }
    cell ||= (await $.store.get('cell')) ?? null;
    spots = { ...(await $.store.get('spots')), ...spots };
    page ||= (await $.store.get('page')) ?? null;
    redraw($);
    if (!looking) {
      looking = true;
      const look = () => lookForNewer($).catch(() => {});
      $.clock.after(15000, look);
      $.clock.every(DAY / 24, look);
    }
    return next(e);
  });
  on('command.run', { command: 'mascots' }, async ($, e) => {
    const word = (e.args || '').trim();
    if (word === 'facts')
      return { text: JSON.stringify({ given, shift, typed, facts, cell, page, pane, faults, round, state: stateOf(doing) }) };
    if (TABS.some(([id]) => id === word)) see.tab = word;
    await open($, { focus: true });
    return {};
  });

  /* ---- listening. Every one of these passes the event on as it is ---- */
  on('turn.start', async ($, e, next) => {
    if (e.agentId) doing.helpers.set(e.agentId, 1);
    else Object.assign(doing, { turn: true, phase: 'thinking', tools: 0 });
    changed($);
    return next(e);
  });
  /* Something in the message box changed. What is in there isn't looked at, and nobody waits for this. Once a second is enough */
  on('prompt.edit', ($, e, next) => {
    (async () => {
      const t = await $.clock.now();
      if (t - typed < 1000) return;
      typed = t;
      await stageAgain($);
    })().catch(() => {});
    return next(e);
  });
  on('turn.step', async function* ($, e, next) {
    const stream = next(e);
    if (e.agentId) return yield* stream;
    doing.phase = 'thinking';
    changed($);
    for (;;) {
      const { done, value } = await stream.next();
      if (done) return value;
      const phase =
        value.kind === 'text' ? 'writing' : value.kind === 'thinking' ? 'thinking' : value.kind === 'tool' ? 'tool' : doing.phase;
      if (phase !== doing.phase) {
        doing.phase = phase;
        changed($);
      }
      yield value;
    }
  });
  on('tool.call', async ($, e, next) => {
    if (e.agentId) return next(e);
    doing.tools++;
    changed($);
    try {
      return await next(e);
    } finally {
      doing.tools = Math.max(0, doing.tools - 1);
      doing.phase = 'thinking';
      moment($, 'tool');
    }
  });
  on('turn.complete', async ($, e, next) => {
    if (e.agentId) doing.helpers.delete(e.agentId);
    else {
      Object.assign(doing, { turn: false, tools: 0, waiting: false });
      if (e.reason === 'answer') moment($, 'done');
      else if (e.reason !== 'aborted') moment($, 'failed');
    }
    changed($);
    return next(e);
  });
  on('session.compact', async ($, e, next) => {
    doing.packing = true;
    changed($);
    try {
      return await next(e);
    } finally {
      doing.packing = false;
      changed($);
    }
  });

  /* ---- the mascots, over the chat, standing on the message box ---- */
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    await $.state.get({ plugin: 'pixel-mascots', key: 'stage' });
    const { maxColumns, floatColumns, floatRows } = e.props;
    given = { surface: e.surface, maxColumns, floatColumns, floatRows, viewport: e.viewport, kept: !!kept };
    if (!kept || fault || e.surface !== 'desktop') return next(e);
    const { Box, Client } = $.ui.resolve(e),
      width = Math.floor(e.props.floatColumns),
      height = Math.floor(Math.min(e.props.floatRows, 60));
    if (width < 20 || height < 6) return next(e);
    if (width !== wide) {
      shift = spots[width] ?? (wide ? Math.max(0, shift + (width - wide) / 2) : shift);
      wide = width;
    }
    /* one drawing may only be so large, so there are a few over each other (stage.js) */
    return Box({
      width: 0,
      height: 1,
      children: [
        ...(edge
          ? [
              Box({
                position: 'absolute',
                anchor: 'above',
                right: -shift,
                bottom: -1,
                width,
                height: 1,
                children: [Client({ key: 'edge', module: './stage.js', width, height: 1, props: { edge: true } })],
              }),
            ]
          : []),
        ...SHEETS.map(sheet =>
          Box({
            position: 'absolute',
            anchor: 'above',
            right: -shift,
            bottom: 0,
            width,
            height,
            children: [
              Client({
                key: `stage-${sheet}${round ? `-${round}` : ''}`,
                module: './stage.js',
                width,
                height,
                props: sheet
                  ? { sheet }
                  : {
                      surface: e.surface,
                      cell: cell || CELL,
                      state: stateOf(doing),
                      moments,
                      asks,
                      typed,
                      news,
                      version: VERSION,
                      newer,
                      wants,
                      focus: see.pet,
                      kept,
                      all: options.all === true,
                    },
              }),
            ],
          }),
        ),
      ],
    });
  });
  on('ui.message', async ($, e, next) => {
    const d = e.data || {};
    if (e.element === 'ruler' || e.element === 'ruler-page') {
      /* how high a line is can't be counted: a drawing over a picture is one line high for the app. It is always the same */
      const w = d.wide,
        mono = e.element === 'ruler',
        { h } = mono ? CELL : PAGE,
        was = mono ? cell : page;
      rulers--;
      if (w > 4 && w < 20 && !(Math.abs(w - was?.w) < 0.1)) {
        if (mono) cell = { w, h };
        else page = { w, h };
        await $.store.set(mono ? 'cell' : 'page', { w, h });
      }
      if (rulers <= 0) redraw($);
    }
    if (!/^stage-0(-\d+)?$/.test(e.element)) return next(e);
    if (d.pictures) {
      for (const [k, p] of Object.entries(d.pictures)) pictures.set(k, p);
      wants = wants.filter(k => !pictures.has(k));
      panelAgain($);
    }
    if (d.kept) {
      for (const k of KEPT) if (d.kept[k]) await inLine(() => keep($, k, d.kept[k]));
    }
    if (d.again) await inLine(() => lookAgain($));
    if (d.facts) facts = d.facts;
    const width = Math.floor(given?.floatColumns);
    /* the drawing counts whole cells, so it may count one less */
    if (d.shift && Math.abs(d.at - width) < 2 && round === +(/-(\d+)$/.exec(e.element.slice(6))?.[1] || 0)) {
      shift = Math.max(0, Math.min(200, shift + d.shift));
      if (Object.keys(spots).length > 60) spots = {};
      spots = { ...spots, [width]: shift };
      await $.store.set('spots', spots);
      stageAgain($);
    }
    if (d.menu) {
      const first = !menu && !d.menu.pets.length,
        same = JSON.stringify(menu) === JSON.stringify(d.menu);
      menu = d.menu;
      if (first) await open($);
      if (!same) panelAgain($);
    }
    if (d.panel) {
      [see.pet, see.tab] = d.panel;
      await open($);
      redraw($); // the stage hears who the panel is about
    }
    return next(e);
  });
  on('ui.fault', async ($, e, next) => {
    const at = /^stage-\d+(?:-(\d+))?$/.exec(e.element || ''),
      why = `${e.phase}: ${e.reason}`;
    if (at || ['ruler', 'ruler-page', 'actor', 'edge'].includes(e.element)) faults = [...faults, `${e.element} ${why}`].slice(-8);
    if (/^ruler/.test(e.element)) rulers--;
    if (e.element === 'edge') edge = false;
    if (e.element === 'actor') still = true;
    /* all the sheets stop for the same reason, so it counts once, and is said once */
    if (at && +(at[1] || 0) === round && !fault) {
      if (e.phase !== 'load' && round < AGAIN) round++;
      else {
        fault = why;
        $.ui.log(`Pixel mascots stopped: ${fault}`);
      }
    }
    redraw($);
    return next(e);
  });

  /* ---- the panel ---- */
  on('ui.render', { component: 'Pane' }, async ($, e, next) => {
    if (e.requestId !== PANE) return next(e);
    await $.state.get({ plugin: 'pixel-mascots', key: 'panel' });
    const els = $.ui.resolve(e),
      { Box, Text } = els;
    if (fault) return Text({ children: [`The mascots stopped: ${fault}`] });
    const { bodyColumns, placement, scroll } = e.props;
    pane = { surface: e.surface, bodyColumns, bodyRows: scroll?.bodyRows, placement };
    if (e.surface !== 'desktop') return Text({ children: ['They live in the Code tab of the Claude desktop app.'] });
    if (!menu) return Text({ children: ['Nobody is here yet. They live on top of the message box.'] });
    /* Two clear pictures of a known size, each with a drawing over it that counts its cells: one for the code font, which is
         all there is beside the prompt, and one for the letters of the panel. They are here because beside the prompt there may
         be no pictures, and alone, so that the panel doesn't change its size and nothing lies over its buttons */
    if (rulers > 0)
      return Box({ flexDirection: 'column', children: [ruler(els, 'ruler', { mono: true }), ruler(els, 'ruler-page', {})] });
    const missing = [];
    const tree = panel(els, {
      menu,
      see,
      columns: bodyColumns || 60,
      rows: scroll?.bodyRows || 40,
      cell: page || PAGE,
      code: cell || CELL,
      to: {
        ask: (kind, who, what) => ask($, kind, who, what),
        look: change => {
          const { pet } = see;
          Object.assign(see, change);
          panelAgain($);
          if (see.pet !== pet) stageAgain($);
        },
        pic: name => {
          const p = pictures.get(name);
          if (!p) missing.push(name);
          return p;
        },
        actor: props =>
          still
            ? null
            : els.Client({ key: 'actor', module: './stage.js', width: '100%', height: '100%', props: { actor: props } }),
      },
    });
    /* the drawing is told what is missing with its next props. While the panel is drawn nothing may be written */
    if (missing.some(k => !wants.includes(k))) {
      wants = [...new Set([...missing, ...wants])].slice(0, 80);
      $.clock.after(1, () => stageAgain($));
    }
    return tree;
  });
}
