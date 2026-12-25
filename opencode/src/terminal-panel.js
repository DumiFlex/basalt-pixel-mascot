/* The panel in the terminal: a window of OpenCode's own with the mascot on its stage, and care, outfits, finds and settings.
   With real pictures (pixels.js) it looks like the one of the app: a wide stage, portraits, headings in pixel letters, and
   cards that show what is on them. In blocks, or in a small window, the stage stands beside words. For the mouse as well as for the keys: arrows or Tab, Enter, and 1 to 4 for the pages. */
import { BoxRenderable, ScrollBoxRenderable, TextRenderable } from '@opentui/core';
import { createSheet } from './blocks.js';
import { stamp } from './cut.js';
import { painter } from './paint.js';

const PAGES = [
    ['care', 'Care'],
    ['looks', 'Outfits'],
    ['finds', 'Finds'],
    ['settings', 'Settings'],
  ],
  RACKS = ['head', 'neck', 'hand', 'full', 'colours'],
  KINDS = [
    ['games', 'Games'],
    ['cosy', 'Cosy'],
    ['pranks', 'Pranks'],
    ['yours', 'Your own'],
  ],
  SAY = {
    wander: { none: 'Stay put', little: 'A little', some: 'Some', lots: 'Everywhere' },
    side: { auto: 'Automatic', left: 'Left', middle: 'Middle', right: 'Right' },
    surprises: { never: 'Never', rarely: 'Rarely', sometimes: 'Sometimes', often: 'Often' },
    quiet: { off: 'Off', calm: 'Sit still', peek: 'Only peek', hidden: 'Hide' },
  },
  PLACES = [
    ['box', 'Message box'],
    ['sidebar', 'Sidebar'],
    ['chat', 'Messages (those who fly, or where you put them)'],
    ['ceiling', 'Under the tabs (those who can hang)'],
  ],
  BLOCKS = [
    ['auto', 'Automatic'],
    ['fine', 'Fine blocks'],
    ['plain', 'Plain blocks'],
  ],
  WHAT = { pictures: 'real pictures', fine: 'fine blocks', plain: 'plain blocks' },
  STAGE = 40, // how wide the stage is beside words
  LOW = 9, // how high its ground is, as in land.js
  WHITE = 0xffffffff,
  INK = 0xff2b1317,
  GOLD = 0xff4dc0ff;

export function createPanel({ ctx, player, stage, pixels, look: drawnAs, own, setOwn }) {
  const { renderer } = ctx,
    sheet = createSheet(player),
    actor = player.createActor(player.packs.map(player.reuse)),
    see = { tab: 'care', pet: '', rack: 'head', kind: '', finds: 'secrets', trying: null, cue: null, sure: false, at: '' };
  let open = false,
    root = null,
    top = null, // who is here, and the pages
    body = null, // what scrolls
    foot = null, // what something costs
    frame = '', // how these stand. They stay while only what is in them changes
    over = '', // the button under the pointer
    down = 0, // when one was pressed that isn't let go of yet
    canvas = null,
    menu = null,
    menuAt = 0,
    drawn = '',
    shown = null, // the picture on the stage
    items = [], // what can be pressed, from the top to the bottom
    land = null,
    p = null,
    rich = false; // whether this window has pictures
  const made = new Map(); // the pictures in it, cut for the screen

  const ask = (...a) => {
      player.ask(stage.store, ...a);
      menuAt = 0;
    },
    look = change => Object.assign(see, change),
    act = (what, opts) => look({ cue: [(see.cue?.[0] || 0) + 1, what, opts || {}] }),
    theme = () => ctx.theme.surface?.('dialog') || ctx.theme;

  /* ---- pieces ---- */
  const box = (children, more) => {
      const b = new BoxRenderable(renderer, { flexShrink: 0, ...more });
      for (const c of children) if (c) b.add(c);
      return b;
    },
    col = (children, more) => box(children, { flexDirection: 'column', ...more }),
    row = (children, more) => box(children, { flexDirection: 'row', flexWrap: 'wrap', columnGap: 1, ...more }),
    say = (content, { bold, dim, fg, ...more } = {}) =>
      new TextRenderable(renderer, {
        content: String(content),
        fg: fg || (dim ? theme().text.muted : theme().text.base),
        attributes: bold ? 1 : 0,
        wrapMode: 'word',
        flexShrink: 0,
        ...more,
      }),
    head = text => (rich ? pixelWords(text) : say(text, { bold: true })),
    section = (...children) => col(children, { marginBottom: 1 });
  /* ---- pictures ---- */
  const dark = () => ctx.themeMode !== 'light',
    int = c => {
      const [r, g, b] = c.toInts();
      return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
    },
    /* one drawn pixel of the design, which was made for cells 20 high */
    unit = () => pixels.cell()[1] / 20,
    half = n => Math.max(1, Math.round(n * 2) / 2),
    /* the colour something lies on */
    ground = b => {
      for (let up = b.parent; up; up = up.parent) if (up.backgroundColor?.toInts?.()[3] > 250) return int(up.backgroundColor);
      return int(theme().background.base);
    };
  const sheetOf = (w, h, colour) => {
    const [cw, ch] = pixels.cell(),
      on = { w: Math.round(w * cw), h: Math.round(h * ch) };
    on.px = new Uint32Array(on.w * on.h).fill(colour);
    return on;
  };
  const fill = (on, colour, x, y, w, h) => {
    [x, y, w, h] = [x, y, w, h].map(Math.round);
    for (let j = Math.max(0, y); j < Math.min(on.h, y + h); j++)
      on.px.fill(colour, j * on.w + x, j * on.w + Math.min(on.w, x + w));
  };
  /* w by h cells that show what paint(sheet) paints; key: what it is */
  const shows = (key, w, h, paint, more) => {
    const b = new BoxRenderable(renderer, {
      width: w,
      height: h,
      flexShrink: 0,
      renderAfter(buf) {
        const under = ground(b),
          id = `${key} ${w} ${h} ${under} ${pixels.cell()}`;
        if (!made.has(id)) {
          if (made.size > 300) made.clear();
          const on = sheetOf(w, h, under);
          paint(on);
          made.set(id, pixels.tiles(on.px, w, h));
        }
        pixels.show(buf, made.get(id), b.x, b.y);
      },
      ...more,
    });
    return b;
  };
  /* a still picture (pictures.js) in the middle of w by h cells; feet: it stands on their lower edge */
  const pic = (name, w, h, feet = true) =>
    shows(name, w, h, on => {
      const q = player.picture(player.packs, name);
      if (!q) return;
      const fit = Math.min(on.w / q.w, on.h / q.h, 3 * unit()),
        k = fit < 1 ? fit : Math.floor(fit * 2) / 2;
      stamp(on, q, (on.w - q.w * k) / 2, (on.h - q.h * k) / (feet ? 1 : 2), k, player.ink);
    });
  /* words in pixel letters, two rows high */
  const pixelWords = (text, colour = dark() ? '#f2f2f2' : '#1c1c1c', line = 0) => {
    const q = player.picture(player.packs, `text ${colour} - ${text}`),
      k = half(2 * unit());
    return shows(`words ${text} ${colour} ${line}`, Math.ceil((q.w * k) / pixels.cell()[0]), 2, on => {
      stamp(on, q, 0, 0, k, player.ink);
      if (line) fill(on, line, 0, on.h - 4 * unit(), q.w * k, 3 * unit());
    });
  };
  const looksOf = x => `wear ${x.id} ${x.looks[0]} ${x.looks[1]}`;
  /* a card: a picture, and beside it what it is */
  const card = (key, name, run, { image, w = 20, h = 4, wide = 9, feet, note, ...more }) =>
    press(key, name, run, {
      ...more,
      w,
      h,
      children: word => [
        pic(image, wide, h, feet),
        col([word, note && say(note, { dim: true })], { flexGrow: 1, flexShrink: 1, flexBasis: 0, justifyContent: 'center' }),
      ],
    });
  const press = (key, label, run, { on, dim, plain, main, children, w, h = 1 } = {}) => {
    const { text, background } = theme(),
      base = main ? background.action.primary.focused : plain ? undefined : on ? background.raised.max : background.raised.high,
      lit = main ? base : background.raised.max,
      word = say(label, {
        fg: main ? text.action.primary.focused : on ? text.action.primary.selected : dim ? text.muted : text.base,
        bold: on || main,
        wrapMode: children ? 'word' : 'none',
      });
    const b = box(children ? children(word) : [word], {
      flexDirection: 'row',
      columnGap: 1,
      paddingLeft: children ? 0 : 1,
      paddingRight: 1,
      height: h,
      ...(w ? { width: w } : {}),
      backgroundColor: see.at === key || over === key ? lit : base,
      onMouseOver() {
        over = key;
        b.backgroundColor = lit;
      },
      onMouseOut() {
        if (over === key) over = '';
        b.backgroundColor = see.at === key ? lit : base;
      },
      onMouseDown: () => (down = performance.now()),
      onMouseUp(e) {
        e.stopPropagation();
        down = 0;
        go(key, run);
      },
    });
    items.push({ key, run, b });
    return b;
  };
  const go = (key, run) => {
      see.at = '';
      run();
    },
    choice = (id, list, now, pick) => row(list.map(([k, name]) => press(`${id}-${k}`, name, () => pick(k), { on: k === now }))),
    bar = (part, wide) => {
      const n = Math.round(Math.min(1, part) * wide);
      return row(
        [say('━'.repeat(n), { fg: theme().text.action.secondary.base }), say('━'.repeat(wide - n), { fg: theme().text.faint })],
        { columnGap: 0, flexWrap: 'no-wrap' },
      );
    },
    coins = n => `${n} ${n === 1 ? 'coin' : 'coins'}`;

  /* ---- the pages ---- */
  const trying = () =>
      p?.foods && see.trying?.pet === p.id ? p[see.trying.type].find(x => x.id === see.trying.id && x.price) : null,
    tryOn = (type, x) => look({ trying: see.trying?.id === x.id ? null : { pet: p.id, type, id: x.id } });
  /* cards stand a row apart */
  const GRID = () => (rich ? { rowGap: 1 } : {});
  /* lines beside a picture, if there are pictures */
  const withPic = (image, ...lines) =>
    rich
      ? row([pic(image, 7, 3, false), col(lines, { flexGrow: 1, flexShrink: 1, flexBasis: 0, justifyContent: 'center' })], {
          flexWrap: 'no-wrap',
          columnGap: 2,
          marginBottom: 1,
        })
      : section(...lines);
  const pages = {
    care() {
      const kinds = KINDS.filter(([k]) => menu.scenes.some(s => s[2] === k)),
        kind = kinds.some(([k]) => k === see.kind) ? see.kind : kinds[0]?.[0];
      return [
        section(
          head('Snacks'),
          row(
            p.foods.map(f => {
              const run = () => {
                  if (f.price) return tryOn('foods', f);
                  if (!f.left) return;
                  ask('feed', p.id, f.id);
                  act(...f.play);
                },
                more = { dim: f.price || !f.left, on: see.trying?.id === f.id },
                note = f.price ? coins(f.price) : `×${f.left}`;
              return rich
                ? card(`food-${f.id}`, f.name, run, { ...more, image: `thing ${p.id} ${f.id}`, wide: 7, h: 3, feet: false, note })
                : press(`food-${f.id}`, f.price ? `${f.name}, ${note}` : `${f.name} ${note}`, run, more);
            }),
            GRID(),
          ),
          say('Finished answers earn more.', { dim: true }),
        ),
        section(
          head(`With ${p.name}`),
          row([
            press('fetch', 'Bring me something', () => ask('fetch', p.id)),
            press('trick', 'Show a trick', () => (ask('trick', p.id), act('moment'))),
            ...p.acts.map(([id, name, play]) => press(`act-${id}`, name, () => (ask('act', p.id, id), act(play)))),
            /* both words are as long, so nothing else moves */
            press('ball', menu.ball ? 'Stop ball' : 'Play ball', () => (ask('ball', p.id), menu.ball || act('kick'))),
          ]),
          say(p.mood, { dim: true }),
        ),
        kinds.length > 0 &&
          section(
            head('All together'),
            choice('kind', kinds, kind, k => look({ kind: k })),
            row(
              menu.scenes
                .filter(s => s[2] === kind)
                .map(([id, name]) => press(`scene-${id}`, name, () => ask('scene', id, p.id), { plain: true })),
            ),
          ),
      ];
    },
    looks() {
      const racks = RACKS.filter(k => (k === 'colours' ? p.colours.length : p.wear.some(x => x.rack === k))),
        rack = racks.includes(see.rack) ? see.rack : racks[0],
        type = rack === 'colours' ? 'colours' : 'wear',
        list = type === 'colours' ? p.colours : p.wear.filter(x => x.rack === rack);
      return [
        section(
          choice(
            'rack',
            racks.map(k => [k, k === 'colours' ? 'Colours' : p.racks[k]]),
            rack,
            k => look({ rack: k, trying: null }),
          ),
        ),
        section(
          row(
            list.map(x => {
              const run = () => {
                  if (x.price) return tryOn(type, x);
                  ask(type === 'wear' ? 'put' : 'colour', p.id, x.id);
                  look({ trying: null });
                },
                more = { dim: x.price, on: see.trying ? see.trying.id === x.id : x.on };
              return rich
                ? card(`${type}-${x.id}`, x.name, run, {
                    ...more,
                    image: type === 'wear' ? `wear ${p.id} ${x.alone} ${p.looks[1]}` : `wear ${p.id} ${p.plain} ${x.id}`,
                    note: x.price ? coins(x.price) : x.on ? 'Wears it' : 'Yours',
                  })
                : press(`${type}-${x.id}`, x.price ? `${x.name}, ${coins(x.price)}` : x.name, run, more);
            }),
            GRID(),
          ),
        ),
        say('Pick something to try it on. You pay only to keep it.', { dim: true }),
      ];
    },
    finds() {
      const found = p.secrets.filter(x => x.found).length,
        got = p.badges.filter(x => x.got).length,
        kind = see.finds;
      return [
        section(
          choice(
            'finds',
            [
              ['secrets', `Secrets ${found}/${p.secrets.length}`],
              ['badges', `Achievements ${got}/${p.badges.length}`],
            ],
            kind,
            k => look({ finds: k }),
          ),
        ),
        ...(kind === 'secrets'
          ? [...p.secrets]
              .sort((a, b) => !!b.found - !!a.found || (a.level || 0) - (b.level || 0))
              .map(x =>
                x.found
                  ? withPic(
                      x.drawn ? `play ${p.id} ${x.id} ${x.wear}` : `wear ${p.id} ${x.wear} ${p.looks[1]}`,
                      row([
                        say(x.name, { bold: true }),
                        !x.always &&
                          press(
                            `secret-${x.id}`,
                            'Play',
                            () => (ask('secret', p.id, x.id), x.drawn && act(x.id, { wear: x.wear })),
                          ),
                        press(
                          `mute-${x.id}`,
                          x.off ? 'By itself: off' : 'By itself: on ',
                          () => ask('mute', p.id, x.id, !x.off),
                          {
                            dim: true,
                            plain: true,
                          },
                        ),
                      ]),
                      say(x.hint, { dim: true }),
                    )
                  : say(`?  ${x.hint}${x.level ? `, from level ${x.level}` : ''}`, { dim: true }),
              )
          : [...p.badges]
              .sort((a, b) => !!b.got - !!a.got || b.n / b.of - a.n / a.of)
              .map(a => {
                const far = a.got || a.of < 2 ? '' : ` (${a.n} of ${a.of})`;
                return rich
                  ? withPic(
                      `badge ${p.id} ${a.id} ${a.got ? 'got' : 'not'}`,
                      say(a.name, { bold: a.got }),
                      say(a.how + far, { dim: true }),
                    )
                  : say(`${a.got ? '✓' : '·'}  ${a.name}: ${a.how}${far}`, { dim: !a.got });
              })),
      ];
    },
    settings() {
      const v = menu.settings,
        set = (k, x) => ask('set', { [k]: x }),
        pick = (k, name) =>
          section(
            say(name),
            choice(
              k,
              menu.choices[k].map(x => [x, SAY[k][x] || x]),
              v[k],
              x => set(k, x),
            ),
          ),
        tick = (k, name) => press(k, `${v[k] ? '[x]' : '[ ]'} ${name}`, () => set(k, !v[k]), { plain: true });
      return [
        section(
          head('Who is here'),
          row(
            [
              ...menu.all.map(id => {
                const here = menu.pets.find(x => x.id === id),
                  x = here || menu.others.find(q => q.id === id),
                  free = here || x.met || v.unlocked,
                  cost = menu.roomPrice ? coins(menu.roomPrice) : 'can move in';
                const run = () => {
                  if (!free) ask('choose', id);
                  else if (!here) set('pets', [...v.pets, id]);
                  else if (menu.pets.length > 1)
                    set(
                      'pets',
                      v.pets.filter(y => y !== id),
                    );
                };
                const more = here ? { on: true } : { dim: true };
                return rich
                  ? card(`who-${id}`, x.name, run, { ...more, image: looksOf(x), note: here ? 'Here' : free ? 'Out' : cost })
                  : press(`who-${id}`, free ? x.name : `${x.name}, ${cost}`, run, more);
              }),
            ],
            GRID(),
          ),
        ),
        section(
          say('Size'),
          choice(
            'size',
            [
              ['small', 'Small'],
              ['large', 'Large'],
            ],
            own().large ? 'large' : 'small',
            k => setOwn({ large: k === 'large' }),
          ),
        ),
        section(
          say('Drawn as'),
          choice('blocks', BLOCKS, own().blocks, k => setOwn({ blocks: k })),
          say(
            own().blocks === 'auto'
              ? `In this terminal that is ${WHAT[drawnAs()]}.`
              : own().blocks === 'fine'
                ? 'Do you see empty boxes instead of a mascot? Then the font has no fine blocks yet.'
                : 'They look the same in every font.',
            { dim: true },
          ),
        ),
        col(
          [
            say('Where they may go'),
            ...PLACES.map(([id, name]) =>
              press(
                `at-${id}`,
                `${v.places.includes(id) ? '[x]' : '[ ]'} ${name}`,
                () => {
                  const l = v.places.includes(id) ? v.places.filter(x => x !== id) : [...v.places, id];
                  if (l.length) set('places', l); // they need one
                },
                { plain: true },
              ),
            ),
          ],
          { marginBottom: 1 },
        ),
        pick('wander', 'How much they wander'),
        pick('side', 'Home side'),
        pick('surprises', 'Secrets happen'),
        pick('quiet', 'Quiet mode'),
        col(
          [
            tick('bubbles', 'Speech bubbles'),
            tick('eyes', 'Look at the pointer'),
            tick('season', 'Dress for the season'),
            tick('snacks', 'Earn snacks'),
            tick('hunger', 'Get peckish now and then'),
            tick('unlocked', 'Open everything now'),
          ],
          { marginBottom: 1 },
        ),
        section(
          row(
            see.sure
              ? [
                  say(`${p.name} forgets everything. Really?`),
                  press('no', 'No', () => look({ sure: false })),
                  press('yes', 'Start over', () => (ask('restart', p.id), look({ sure: false, tab: 'care' })), { main: true }),
                ]
              : [
                  press('home', 'Everybody back home', () => ask('home')),
                  press('over', `Start over with ${p.name}`, () => look({ sure: true })),
                ],
          ),
        ),
        say(
          'Cobble is a fan-made mascot based on Basalt, Brick on Claude and Nimbo on ChatGPT. Not affiliated with any of them.',
          { dim: true },
        ),
      ];
    },
  };
  const first = () => [
    section(
      !rich && head('Who moves in first?'),
      say('The others follow later, once you know each other better.', { dim: true, marginTop: rich ? 1 : 0 }),
    ),
    rich &&
      row(
        menu.others.map(x =>
          card(`in-${x.id}`, x.name, () => ask('choose', x.id), { image: looksOf(x), w: 41, h: 4, note: x.about }),
        ),
        GRID(),
      ),
    ...(rich ? [] : menu.others).map(x =>
      row(
        [
          press(`in-${x.id}`, x.name.padEnd(7), () => ask('choose', x.id), { on: see.pet === x.id }),
          say(x.about, { dim: true, flexGrow: 1, flexShrink: 1, flexBasis: 0 }),
        ],
        { flexWrap: 'no-wrap', marginBottom: 1 },
      ),
    ),
  ];
  const offer = x =>
    row(
      [
        say(`${x.name}. ${x.about}`, { bold: true, flexShrink: 1 }),
        press('not-now', see.trying.type === 'foods' ? 'Not now' : 'Take off', () => look({ trying: null })),
        x.price > menu.coins
          ? say(`${coins(x.price - menu.coins)} short`, { dim: true })
          : press(
              'buy',
              `Buy for ${coins(x.price)}`,
              () => {
                const { type } = see.trying;
                ask('buy', p.id, type, x.id);
                if (type !== 'foods') ask(type === 'wear' ? 'put' : 'colour', p.id, x.id);
                look({ trying: null });
                if (type !== 'foods') act('party');
              },
              { main: true },
            ),
      ],
      { marginTop: 1 },
    );

  /* ---- the window ---- */
  const high = () => Math.max(12, Math.min(rich ? 38 : 26, renderer.height - 6)),
    tall = () => (high() > 24 ? 10 : 7), // the wide stage
    wide = () => renderer.width >= 84;
  const empty = b => {
    for (const c of b.getChildren()) c.destroyRecursively();
  };
  const build = () => {
    const now = `${rich} ${wide()} ${high()} ${renderer.width}`,
      page = `${see.tab} ${see.pet}`;
    if (now !== frame) {
      frame = now;
      empty(root);
      setUp();
    } else [top, body.content, foot].forEach(empty);
    /* a list stays where it was when something in it was clicked, and another page starts at its top */
    if (see.page !== page) body.scrollTop = 0;
    see.page = page;
    items = [];
    const x = trying();
    /* everybody beside each other, and what brings in more */
    const room = Math.min(10, Math.floor((Math.min(88, renderer.width - 2) - 8) / (menu?.pets.length || 1)) - 1);
    const pagesBar = p && [
      rich &&
        row(
          [
            ...menu.pets.map(q =>
              press(`pet-${q.id}`, q.name, () => look({ pet: q.id, trying: null }), {
                on: q.id === p.id,
                plain: q.id !== p.id,
                w: room,
                h: 3,
                children: () => [pic(looksOf(q), room - 1, 3)],
              }),
            ),
            menu.others.length > 0 && press('more', '+', () => look({ tab: 'settings', trying: null }), { plain: true }),
          ],
          { alignItems: 'center' },
        ),
      !rich &&
        menu.pets.length > 1 &&
        choice(
          'pet',
          menu.pets.map(q => [q.id, q.name]),
          p.id,
          id => look({ pet: id, trying: null }),
        ),
      row(
        PAGES.map(([id, name], i) => {
          const on = see.tab === id,
            colour = on ? (dark() ? '#ffffff' : '#111111') : dark() ? '#a0a0a0' : '#6a6a6a';
          return press(`tab-${id}`, `${i + 1} ${name}`, () => look({ tab: id, trying: null, sure: false }), {
            on,
            plain: true,
            ...(rich
              ? { h: 2, children: () => [pixelWords(name, colour, on && int(theme().text.action.primary.selected))] }
              : {}),
          });
        }),
        rich ? { marginBottom: 1, columnGap: 2 } : { marginTop: 1, marginBottom: 1 },
      ),
    ];
    for (const c of !menu ? [say('One moment')] : !p ? first() : p.foods ? pages[see.tab]() : []) if (c) body.add(c);
    for (const c of [
      !canvas && p && say(`${p.name}, level ${p.level || 1}, ${coins(menu.coins)}`, { bold: true }),
      ...(pagesBar || []),
    ])
      if (c) top.add(c);
    if (x) foot.add(offer(x));
  };
  const setUp = () => {
    canvas =
      rich || wide()
        ? new BoxRenderable(renderer, {
            width: rich ? '100%' : STAGE,
            height: rich ? tall() : high(),
            flexShrink: 0,
            renderAfter: buf => (rich ? paintWide(buf) : paint(buf)),
            onMouseUp(e) {
              e.stopPropagation();
              if (p) (actor.tap(), ask('hello', p.id));
            },
          })
        : null;
    top = col([]);
    foot = col([]);
    body = new ScrollBoxRenderable(renderer, {
      flexGrow: 1,
      flexShrink: 1,
      scrollY: true,
      contentOptions: { flexDirection: 'column', paddingRight: 1 },
    });
    root.add(
      rich
        ? col([canvas, top, body, foot], { height: high() })
        : row([canvas, col([top, body, foot], { flexGrow: 1, flexShrink: 1, height: high() })], {
            flexWrap: 'no-wrap',
            columnGap: 2,
            height: high(),
          }),
    );
  };
  const landOf = (w, h) => {
    const way = `${w} ${h} ${dark()} ${new Date().getMonth()}`;
    if (land?.way !== way) land = { way, pic: player.landscape(w, h, dark(), new Date()) };
    return land.pic;
  };
  /* the stage beside words, in blocks */
  const paint = buf => {
    const w = STAGE,
      h = high();
    sheet.clear(w, h, [2, 4]);
    sheet.stamp(landOf(w * 2, h * 4), 0, 0);
    if (shown) {
      const { pack, px } = shown;
      sheet.stamp({ w: pack.W, px }, w - pack.feet.x, h * 4 - LOW + 5 - pack.feet.y);
    }
    const [cell, text] = painter(buf, canvas.x, canvas.y);
    sheet.show(cell, text, INK, drawnAs() === 'fine');
    if (p) {
      text(1, 1, ` ${p.name} `, WHITE, INK, true);
      text(1, 2, ` Level ${p.level || 1} ${'▰'.repeat(Math.round((p.part || 0) * 6)).padEnd(6, '▱')} `, WHITE, INK);
      const c = ` ${coins(menu.coins)} `;
      text(w - c.length - 1, 1, c, GOLD, INK, true);
    }
  };
  /* the wide one, as a picture: the landscape and the words on it stay, and the mascot moves in front */
  let scenery = null;
  const paintWide = buf => {
    const [w, h] = [canvas.width, canvas.height],
      u = unit(),
      k = Math.max(1, Math.min(Math.round(3.4 * u), Math.floor((h * pixels.cell()[1]) / 52))), // a tall hat has to fit
      key = `${w} ${h} ${pixels.cell()} ${dark()} ${p && [p.name, p.level, p.part, menu.coins]}`;
    if (scenery?.key !== key) {
      const on = sheetOf(w, h, INK),
        [a, b] = [Math.ceil(on.w / k), Math.ceil(on.h / k)],
        words = (text, colour, x, y, size) => {
          const q = player.picture(player.packs, `text ${colour} #14122b ${text}`);
          if (x < 0) x += on.w - q.w * size;
          stamp(on, q, x, y, size, player.ink);
          return q.w * size;
        };
      stamp(on, landOf(a, b), 0, on.h - b * k, k, player.ink);
      if (p) {
        const wide = 108 * u;
        words(p.name, '#ffffff', 12 * u, 4 * u, half(2.5 * u));
        fill(on, INK, 12 * u, 48 * u, wide, 8 * u);
        fill(on, GOLD, 12 * u, 48 * u, wide * Math.min(1, p.part || 0), 6 * u);
        words(`Level ${p.level || 1}`, '#ffffff', 12 * u, 58 * u, half(1.5 * u));
        const n = words(String(menu.coins), '#ffd34d', -12 * u, 8 * u, half(2 * u));
        const c = player.picture(player.packs, 'coin'),
          s = half(2 * u);
        stamp(on, c, on.w - 18 * u - n - c.w * s, 12 * u, s, player.ink);
      } else words('Who moves in first?', '#ffffff', 12 * u, 4 * u, half(2.5 * u));
      scenery = { key, on };
    }
    const { on } = scenery,
      now = { ...on, px: on.px.slice() };
    if (shown) {
      const { pack, px } = shown;
      stamp(now, { w: pack.W, h: pack.H, px }, on.w / 2 - pack.feet.x * k, on.h - (LOW - 5 + pack.feet.y) * k, k, player.ink);
    }
    /* parts would leave a thin line between them where a cell is not whole pixels wide */
    const part = Number.isInteger(pixels.cell()[0]) ? 12 : w;
    pixels.show(buf, pixels.tiles(now.px, w, h, part), canvas.x, canvas.y);
  };
  const keys = k => {
    if (!open || k.eventType === 'release') return;
    const at = items.findIndex(x => x.key === see.at),
      page = PAGES[+k.name - 1];
    if (page && p) look({ tab: page[0], trying: null, sure: false, at: '' });
    else if (['down', 'right', 'tab', 'up', 'left'].includes(k.name) && items.length) {
      const back = k.name === 'up' || k.name === 'left' || (k.name === 'tab' && k.shift),
        next = items[at < 0 ? (back ? items.length - 1 : 0) : (at + (back ? -1 : 1) + items.length) % items.length];
      see.at = next.key;
      const { b } = next;
      /* it comes into view */
      if (b.y < body.y && b.parent && inside(b)) body.scrollTop -= body.y - b.y;
      else if (b.y >= body.y + body.height && inside(b)) body.scrollTop += b.y - body.y - body.height + 1;
    } else if ((k.name === 'return' || k.name === 'space') && at >= 0) items[at].run();
    else return;
    k.preventDefault();
  };
  const inside = b => {
    for (let up = b.parent; up; up = up.parent) if (up === body) return true;
    return false;
  };

  return {
    show(tab, pet) {
      if (tab) look({ tab: PAGES.some(([id]) => id === tab) ? tab : 'care' });
      if (pet) look({ pet });
      look({ trying: null, sure: false, at: '' });
      menuAt = 0;
      drawn = '';
      if (open) return;
      open = true;
      frame = over = '';
      down = 0;
      ctx.ui.dialog.show(
        () =>
          (root = new BoxRenderable(renderer, {
            flexDirection: 'column',
            paddingLeft: 2,
            paddingRight: 1,
            paddingBottom: 1,
            height: high() + 1,
          })),
        () => {
          open = false;
          root = null;
          renderer.keyInput.off('keypress', keys);
        },
      );
      ctx.ui.dialog.set({ size: 'large', centered: true });
      renderer.keyInput.on('keypress', keys);
    },
    /* whether something moves */
    beat() {
      if (!open || !root || root.isDestroyed || !stage.store?.world) return false;
      const t = performance.now();
      if (t - menuAt > 400) {
        menuAt = t;
        menu = player.menuOf(stage.store, see.pet);
        p = menu.pets.find(x => x.id === see.pet) || menu.pets[0] || null;
        if (p) see.pet = p.id;
      }
      const { cue, page, ...rest } = see,
        looks = JSON.stringify([menu, own(), drawnAs(), rest, renderer.width, renderer.height, ctx.themeMode]);
      /* not between pressing and letting go, or the click would go to a button that is no more */
      if (looks !== drawn && t - down > 600) {
        rich = drawnAs() === 'pictures' && renderer.height >= 26 && renderer.width >= 60;
        root.height = high() + 1;
        build();
        drawn = looks;
      }
      if (!canvas) return false;
      const x = trying(),
        who = p || menu.others[0];
      actor.set({
        pet: who.id,
        wear: x && see.trying.type === 'wear' ? x.worn : who.looks[0],
        colour: x && see.trying.type === 'colours' ? x.id : who.looks[1],
        ...(cue ? { cue } : {}),
      });
      const a = actor.step(t);
      if (a && a.px !== shown?.px) {
        shown = a;
        canvas.requestRender();
      }
      return true;
    },
  };
}
