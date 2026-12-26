/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */
/* The panel in the desktop app: a stage with the mascot on it, and under it care, outfits, finds, settings and about. It is the
   "Stage" look of the DSH plugin (plugin/src), out of what Claude lets a mod draw. */
import { GROUND, bar, coinPicture, ink, landscape, line, plate, purse, title } from './land.js';

const BLUE = '#6ea0ff',
  SOFT = '#8888881c',
  OVER = '#88888840', // under the pointer
  TICK = 28, // how high a switch is
  LOUD = 30, // the bars of the volume, and one bar of answers
  WORDS = 30, // small tabs
  EDGE = '#88888840',
  ROOM = 58000, // characters of pictures in one drawing
  STAGES = [176, 120], // how high the stage is, in px: the low one for a low window
  SPACE = 12; // between the parts of a page
const AWAY = 'Nobody is out, and nothing runs. /mascots brings you back here.';
export const TABS = [
  ['care', 'Care'],
  ['looks', 'Outfits'],
  ['finds', 'Finds'],
  ['settings', 'Settings'],
  ['about', 'About'],
];
const RACKS = ['head', 'neck', 'hand', 'full', 'colours'],
  GROUPS = ['who', 'where', 'does', 'sound', 'progress', 'app'],
  KINDS = { games: 'Games', cosy: 'Cosy', pranks: 'Pranks', yours: 'Your own' };
/* a mod can't install anything itself */
const HOW = 'Run these two in a terminal, or ask Claude to do it. Then start a new session.',
  UPDATE = ['claude plugin marketplace update dumiflex', 'claude plugin update pixel-mascots@dumiflex'];
const GROWS = { small: 0.5, compact: 0.75, medium: 1, large: 1.5, huge: 2 };

/* see: what is open and picked, kept by register.js between two drawings
   { pet, tab, rack, kind, finds, trying, cue }
   to: { ask(what, ...), look(change), pic(name), actor(props) }
   columns, rows: the room there is, in cells of the panel's own letters (cell); code is a cell of the code font.

   Nothing in here is ever longer than that room. Claude draws the whole panel anew for every line somebody scrolls, and that
   jumps, so a long page is cut into parts instead.

   Three kinds of controls, as in every other version (docs/panel.md): tabs (words with a line under the chosen one) show
   something else, answers (one bar) set something, and buttons, which stand alone, do something. */
export function panel({ Box, Text, Button, Svg, Link }, { menu, see, to, columns, rows, cell, code }) {
  const col = (children, more) => Box({ flexDirection: 'column', ...more, children: children.filter(Boolean) }),
    row = (children, more) =>
      Box({
        flexDirection: 'row',
        columnGap: 'sm',
        rowGap: 'sm',
        flexWrap: 'wrap',
        alignItems: 'center',
        ...more,
        children: children.filter(Boolean),
      }),
    say = (text, more) => Text({ ...more, children: [text] }),
    dim = (text, more) => say(text, { size: 'footnote', dimColor: true, ...more }),
    head = text => say(text, { size: 'heading', weight: 'bold' }),
    image = (p, alt = ' ') => Svg({ ...p, alt }),
    section = (children, more) => col(children, { rowGap: 'sm', ...more });
  const width = Math.max(200, Math.floor(columns * cell.w)),
    height = Math.floor((rows - 1) * cell.h),
    STAGE = height > 760 ? STAGES[0] : STAGES[1];

  /* a picture out of the stage's drawer, as large as fits into max; until it is there, its room is kept */
  let used = 0;
  const fitOf = (name, max, tall) => {
    const p = to.pic(name);
    if (!p || !p[2]) return Infinity;
    const f = Math.min(max / p[0], tall / p[1]);
    return Math.max(Math.min(f, 1), Math.floor(f * 2) / 2);
  };
  const pic = (name, max, k, tall = max) => {
    const p = to.pic(name),
      room = children =>
        Box({ width: max / cell.w, height: tall / cell.h, alignItems: 'flex-end', justifyContent: 'center', children });
    if (!p || !p[2]) return room([]);
    /* a panel that is too long isn't drawn at all, so rather a picture is missing. The lists are short enough not to need it,
       and the settings, where everybody is seen twice, have little else on them (some 23000) */
    if ((used += p[2].length + 160) > (see.tab === 'settings' ? ROOM + 14000 : ROOM)) return room([]);
    const [w, h, body] = p,
      fits = Math.min(max / w, tall / h),
      s = k ? Math.min(k, fits) : fitOf(name, max, tall),
      [a, b] = [Math.round(w * s), Math.round(h * s)];
    return room([
      image({
        source: `<svg xmlns='http://www.w3.org/2000/svg' width='${a}' height='${b}' viewBox='0 0 ${w} ${h}' shape-rendering='crispEdges'>${body}</svg>`,
        width: a,
        height: b,
      }),
    ]);
  };
  /* the last line of a card, always as high, so the cards of a row are too */
  const foot = (child, tall = 20) =>
    Box({ height: tall / cell.h, alignItems: 'center', justifyContent: 'center', children: [child] });
  const looksOf = (id, looks) => `wear ${id} ${looks.join(' ')}`;

  /* as many cards beside each other as there is room for, all of one width */
  const beside = least => Math.max(2, Math.floor((width + 8) / (least + 8)));
  const grid = (count, least, one) => Math.ceil(count / beside(least)) * (one + 8) - 8;
  const cards = (list, least = 104) => {
    const n = beside(least),
      wide = Math.floor((width - 8 * (n - 1) - 2) / n) / cell.w;
    return row(
      list.map(f => f(wide)),
      { alignItems: 'stretch' },
    );
  };
  const card = (key, label, onPress, children, { wide, on, rare, weak, dead } = {}) =>
    Button({
      key,
      label,
      plain: true,
      onPress,
      children: [
        Box({
          key: `card-${key}`,
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          rowGap: 'xs',
          paddingX: 'xs',
          paddingY: 'sm',
          ...(wide ? { width: wide } : {}),
          borderStyle: 'round',
          borderColor: on ? BLUE : rare && !weak ? `${rare}cc` : EDGE,
          backgroundColor: on ? '#6ea0ff2e' : SOFT,
          ...(dead ? {} : { hover: { borderColor: BLUE, backgroundColor: on ? '#6ea0ff40' : OVER } }),
          children: children.filter(Boolean),
        }),
      ],
    });
  const price = n =>
    Box({
      flexDirection: 'row',
      columnGap: 'xs',
      alignItems: 'center',
      children: [image(coinPicture, 'coins'), say(String(n), { weight: 'semibold' })],
    });
  /* The app's letters can't be measured, so this is a little more than they need */
  const roomOf = c => (/[iljtfr .,'I]/.test(c) ? 4.8 : /[mwMW]/.test(c) ? 13 : /[A-Z]/.test(c) ? 10 : 8.1);
  const wideOf = (text, small) => Math.ceil([...text].reduce((n, c) => n + roomOf(c), 2) * (small ? 0.82 : 1));
  /* A thin line. How wide a cell is can only be counted, so a picture may be a few pixels wider than a box that should be the same:
     cut off by a box it ends where the bars and the switches end */
  const hair = colour => Box({ width: width / cell.w, overflow: 'hidden', children: [image(line(width, 1, colour))] });
  /* small tabs: words with a line under the chosen one. Where they don't fit beside each other they go on below */
  const fitTabs = list => {
    const small = list.reduce((n, l) => n + wideOf(l) + 9, -9) > width,
      wide = list.map(l => Math.max(26, wideOf(l, small))),
      gap = Math.min(18, Math.max(4, Math.floor((width - wide.reduce((a, b) => a + b, 0)) / Math.max(1, list.length - 1))));
    let x = 0,
      n = 1;
    for (const w of wide) {
      if (x && x + w > width) ((x = 0), n++);
      x += w + gap;
    }
    return { small, wide, gap, high: n * WORDS + (n - 1) * 4 + 1 };
  };
  const words = (id, list, now, pick) => {
    const { small, wide, gap } = fitTabs(list.map(x => x[1]));
    return col([
      Box({
        flexDirection: 'row',
        flexWrap: 'wrap',
        columnGap: gap / cell.w,
        rowGap: 4 / cell.h,
        children: list.map(([k, name], i) =>
          Button({
            key: `${id}-${k}`,
            label: name,
            plain: true,
            onPress: () => pick(k),
            children: [
              Box({
                key: `word-${id}-${k}`,
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: wide[i] / cell.w,
                height: WORDS / cell.h,
                paddingTop: 4 / cell.h,
                hover: { backgroundColor: OVER },
                children: [
                  say(name, {
                    ...(small ? { size: 'footnote' } : {}),
                    ...(k === now ? { weight: 'semibold' } : { dimColor: true }),
                  }),
                  image(line(wide[i], 2, k === now ? BLUE : 'none')),
                ],
              }),
            ],
          }),
        ),
      }),
      hair(EDGE),
    ]);
  };
  /* one of a few answers: all of them in one bar */
  const answers = (id, list, now, pick, room = width) => {
    const names = list.map(x => x[1]),
      sum = small => names.reduce((n, l) => n + wideOf(l, small), 0),
      small = sum() + names.length * 10 > room,
      each = Math.max(2, Math.floor((Math.min(room, sum(small) + names.length * 28) - sum(small)) / names.length));
    return Box({
      flexDirection: 'row',
      backgroundColor: SOFT,
      flexShrink: 0,
      ...(room === width ? { width: width / cell.w } : {}), // as wide as the picture and the lines
      children: list.map(([k, name]) =>
        Button({
          key: `${id}-${k}`,
          label: name,
          plain: true,
          onPress: () => pick(k),
          children: [
            Box({
              key: `answer-${id}-${k}`,
              alignItems: 'center',
              justifyContent: 'center',
              width: (wideOf(name, small) + each) / cell.w,
              height: LOUD / cell.h,
              padding: 0,
              ...(k === now ? { borderStyle: 'round', borderColor: BLUE, backgroundColor: '#6ea0ff2e' } : {}),
              hover: { backgroundColor: k === now ? '#6ea0ff40' : OVER },
              children: [say(name, { ...(small ? { size: 'footnote' } : {}), ...(k === now ? { weight: 'semibold' } : {}) })],
            }),
          ],
        }),
      ),
    });
  };
  /* ---- how high things come out, in px, a little on the safe side ---- */
  const CHIP = 32,
    HEAD = 24;
  /* a row of buttons that goes on in the next line when it is full */
  const lines = (labels, one = CHIP) => {
    let x = 0,
      n = 1;
    for (const l of labels) {
      const wide = l.length * 7.8 + 28;
      if (x && x + wide > width) ((x = 0), n++);
      x += wide + 8;
    }
    return n * (one + 8) - 8;
  };
  const written = text => Math.ceil((text.length * 6.6) / width) * 16;
  /* parts of a page, [name, height, drawing]: all below each other, or one at a time when there is no room for that */
  const parts = (list, room) => {
    if (list.reduce((n, q) => n + q[1] + SPACE, -SPACE) <= room) return list.map(q => q[2]());
    const at = Math.min(see.page || 0, list.length - 1);
    return [
      words(
        'sheet',
        list.map((q, i) => [i, q[0]]),
        at,
        i => to.look({ page: i, trying: null }),
      ),
      list[at][2](true), // its name is in the tab already
    ];
  };
  /* Rows of settings, [height, drawing], with a line between them. They move closer together before some of them have to go
     to a second page */
  const rowsIn = (list, room) => {
    const NEAR = 9,
      FAR = 21,
      sum = (l, gap) => l.reduce((n, q) => n + q[0] + gap, -gap),
      pages = [[]];
    if (sum(list, NEAR) <= room) pages[0] = list;
    else
      for (const q of list) {
        if (pages.at(-1).length && sum([...pages.at(-1), q], NEAR) > room - CHIP - NEAR) pages.push([]);
        pages.at(-1).push(q);
      }
    const n = pages.length,
      at = Math.min(see.page || 0, n - 1),
      spare = room - (n > 1 ? CHIP + FAR : 0) - sum(pages[at], 0),
      gap = Math.max(NEAR, Math.min(FAR, Math.floor(spare / Math.max(1, pages[at].length - 1)))),
      go = i => () => to.look({ page: (i + n) % n });
    return Box({
      flexDirection: 'column',
      rowGap: (gap - 1) / 2 / cell.h,
      children: [
        ...pages[at].flatMap((q, i) => [i > 0 && hair('#88888833'), q[1]()]),
        n > 1 && hair('#88888833'),
        n > 1 && row([press('page-back', 'Back', go(at - 1)), press('page-next', 'Next', go(at + 1)), dim(`${at + 1} of ${n}`)]),
      ].filter(Boolean),
    });
  };
  const press = (key, label, onPress, more) => Button({ key, label, onPress, ...more });
  const progress = (part, wide = width) => image(bar(Math.max(20, Math.floor(wide)), part), `${Math.round(part * 100)}%`);

  const p = menu.pets.find(x => x.id === see.pet) || menu.pets[0];
  const over = (children, place) => Box({ position: 'absolute', ...place, children });

  /* ---- nobody has moved in yet ---- */
  if (!p) {
    /* all of them at once, so that there is something to choose from: with a word about each where there is room for it,
       and otherwise smaller and by name */
    const intro = 'Pick one. The others follow later, once you know each other better.',
      name = title('Who moves in first?', width < 430 ? 2 : 3),
      count = menu.others.length,
      room = height - 112 - Math.ceil((intro.length * 7.6) / width) * 20 - SPACE * 2,
      roomy = grid(count, 168, 104 + 4 + 20 + 4 + 48 + 18) <= room,
      least = roomy ? 168 : 84,
      tallest = Math.floor((room + 8) / Math.ceil(count / beside(least))) - 8 - 20 - 4 - 18,
      high = roomy ? 104 : Math.max(32, Math.min(88, tallest));
    return col(
      [
        Box({
          height: 112 / cell.h,
          width: width / cell.w,
          overflow: 'hidden',
          children: [
            image({ source: landscape(width, 112, new Date(), { bare: width < 430 }), width, height: 112 }),
            over([image(name, 'Who moves in first?')], { left: 16 / cell.w, top: (width < 430 ? 54 : 14) / cell.h }), // under the moon
          ],
        }),
        dim(intro, { size: 'body' }),
        cards(
          menu.others.map(
            x => wide =>
              card(
                `in-${x.id}`,
                `${x.name}. ${x.about || ''}`,
                () => (x.met ? to.ask('set', { pets: [x.id] }) : to.ask('choose', x.id)),
                [
                  pic(looksOf(x.id, x.looks), roomy ? 112 : Math.min(76, high), 0, high),
                  say(x.name, { weight: 'bold', ...(roomy ? { size: 'heading' } : {}) }),
                  roomy && foot(dim(x.about || ' '), 48),
                ],
                { wide },
              ),
          ),
          least,
        ),
      ],
      { rowGap: 'md' },
    );
  }

  /* somebody else was picked a moment ago, and what they have isn't here yet */
  const here = !!p.foods;
  const act = (what, opts) => to.look({ cue: [(see.cue?.[0] || 0) + 1, what, opts || {}] });
  const trying = here && see.trying?.pet === p.id ? p[see.trying.type].find(x => x.id === see.trying.id && x.price) : null;
  const [wear, colour] = [
    trying && see.trying.type === 'wear' ? trying.worn : p.looks[0],
    trying && see.trying.type === 'colours' ? trying.id : p.looks[1],
  ];

  /* ---- the stage ---- */
  const coins = purse(menu.coins),
    label = plate(p.name, p.level || 0, p.part || 0);
  /* or a picture, when that drawing stopped */
  const out = menu.settings.on; // or they are switched off, and there is only the switch
  const alive = out && to.actor({ pet: p.id, wear, colour, cue: see.cue, cell: code, height: STAGE, ground: GROUND });
  /* in a narrow panel the middle is where the name ends */
  const tight = width < 360, // here it is too narrow for a name, a mascot and a purse side by side
    aside = tight ? 132 : width < 520 ? 76 : 0;
  const onStage = () => [
    over(
      [
        alive ||
          Box({
            width: '100%',
            height: '100%',
            alignItems: 'flex-end',
            justifyContent: 'center',
            paddingBottom: (GROUND - 6) / code.h,
            children: [pic(`wear ${p.id} ${wear} ${colour}`, 180, 0, 120)],
          }),
      ],
      { mono: true, left: aside / code.w, top: 0, width: (width - aside) / code.w, height: '100%' },
    ),
    over([image(label, `${p.name}, level ${p.level}`)], { left: 16 / cell.w, top: 12 / cell.h }),
    over(
      [image(coins, `${menu.coins} coins`)],
      tight ? { left: 10 / cell.w, bottom: 2 / cell.h } : { right: 12 / cell.w, top: 12 / cell.h },
    ),
  ];
  const stage = Box({
    height: STAGE / cell.h,
    width: width / cell.w,
    overflow: 'hidden',
    children: [
      image({ source: landscape(width, STAGE, new Date()), width, height: STAGE }, 'A small landscape'),
      ...(out ? onStage() : []),
    ],
  });
  /* all of them in one line */
  const face = Math.min(
    STAGE === STAGES[1] ? 32 : 48,
    Math.floor((width - (menu.others.length ? 40 : 0)) / menu.pets.length) - 16,
  );
  const tall = Math.min(48, face + 8);
  const who = () =>
    row(
      [
        ...menu.pets.map(x =>
          card(
            `pet-${x.id}`,
            x.name,
            () => to.look({ pet: x.id, trying: null, page: 0 }),
            [pic(looksOf(x.id, x.looks), face, 0, tall)],
            { on: x === p },
          ),
        ),
        menu.others.length > 0 && press('more', '+', () => to.look({ tab: 'settings', group: 'who', page: 0 }), { plain: true }),
      ],
      { columnGap: 'xs' },
    );
  const tabs = Box({
    flexDirection: 'row',
    columnGap: 'xs',
    children: TABS.map(([id, name]) => {
      const wide = Math.min(76, Math.floor((width - 12) / TABS.length)),
        on = see.tab === id;
      return Button({
        key: `tab-${id}`,
        label: name,
        plain: true,
        onPress: () => to.look({ tab: id, trying: null, page: 0, sure: '' }),
        children: [
          Box({
            key: `box-${id}`,
            flexDirection: 'column',
            alignItems: 'center',
            rowGap: 'xs',
            paddingTop: 'xs',
            width: wide / cell.w,
            hover: { backgroundColor: OVER },
            children: [
              say(name, {
                ...(wide < 72 ? {} : { size: 'heading' }),
                weight: on ? 'bold' : 'medium',
                ...(on ? {} : { dimColor: true }),
              }),
              image(line(wide, 3, on ? BLUE : 'none')),
            ],
          }),
        ],
      });
    }),
  });

  /* what somebody clicked that isn't theirs yet: what it is, and what it costs. It is on top, where the stage shows it */
  const offer =
    trying &&
    Box({
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      columnGap: 'md',
      paddingX: 'md',
      paddingY: 'sm',
      borderStyle: 'round',
      borderColor: BLUE,
      backgroundColor: '#6ea0ff1c',
      children: [
        col([say(trying.name, { weight: 'bold' }), dim(trying.about)], { flexShrink: 1 }),
        row([
          press('not-now', see.trying.type === 'foods' ? 'Not now' : 'Take off', () => to.look({ trying: null })),
          trying.price > menu.coins
            ? dim(`${trying.price - menu.coins} coins short`)
            : press(
                'buy',
                `Buy for ${trying.price} ${trying.price === 1 ? 'coin' : 'coins'}`,
                () => {
                  const { type } = see.trying;
                  to.ask('buy', p.id, type, trying.id);
                  if (type !== 'foods') to.ask(type === 'wear' ? 'put' : 'colour', p.id, trying.id);
                  to.look({ trying: null });
                  if (type !== 'foods') act('party');
                },
                { variant: 'primary' },
              ),
        ]),
      ],
    });
  const tryOn = (type, x) => to.look({ trying: trying === x ? null : { pet: p.id, type, id: x.id } });

  /* one drawing holds only so many pictures, and one page only so many lines, so a long list comes in parts */
  const part = (list, most) => {
    const n = Math.ceil(list.length / most),
      at = Math.min(see.page || 0, n - 1),
      go = i => () => to.look({ page: (i + n) % n });
    return [
      list.slice(at * most, (at + 1) * most),
      n > 1 &&
        row([
          press('page-back', 'Back', go(at - 1)),
          press('page-next', 'Next', go(at + 1)),
          dim(`${at * most + 1} to ${Math.min(list.length, (at + 1) * most)} of ${list.length}`),
        ]),
    ];
  };
  /* what is left for a page under the stage, the row of mascots and the tabs */
  const isNews = out && here && menu.newer && !menu.newer.hid,
    NEWS = 48,
    left = height - STAGE - SPACE - 38 - SPACE - (tall + 20 + SPACE) - (isNews ? NEWS + SPACE : 0);
  const link = x => Link({ href: x.notes, label: menu.words.whatsNew });
  /* there is a newer version: on every page until you close it, and then still under About, which is where it says how */
  const news = () =>
    Box({
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      columnGap: 'sm',
      width: width / cell.w,
      height: NEWS / cell.h,
      paddingX: 'sm',
      backgroundColor: '#6ea0ff2e',
      children: [
        col([say(menu.newer.name, { weight: 'semibold' }), link(menu.newer)], { flexShrink: 1 }),
        row(
          [
            press('update', menu.words.update, () => to.look({ tab: 'about', page: 0, sure: '' }), {
              variant: 'primary',
            }),
            press('hide', '×', () => to.ask('dismiss'), { plain: true }),
          ],
          { flexWrap: 'nowrap', flexShrink: 0 },
        ),
      ],
    });

  /* ---- the pages ---- */
  const care = () => {
    const kinds = Object.keys(KINDS).filter(k => menu.scenes.some(s => s[2] === k)),
      kind = kinds.includes(see.kind) ? see.kind : kinds[0];
    const plays = [
      ['fetch', 'Bring me something', () => to.ask('fetch', p.id)],
      ['trick', 'Show a trick', () => (to.ask('trick', p.id), act('moment'))],
      ...p.acts.map(([id, name, play]) => [`act-${id}`, name, () => (to.ask('act', p.id, id), act(play))]),
      /* its words change, so it stands where it pushes nobody away */
      ['ball', menu.ball ? 'Put the ball away' : 'Play ball', () => (to.ask('ball', p.id), menu.ball || act('kick'))],
    ];
    const some = k => menu.scenes.filter(s => s[2] === k);
    const snacks = tab =>
      section([
        row([!tab && head('Snacks'), dim('Finished answers earn more')], { justifyContent: 'space-between' }),
        offer,
        cards(
          p.foods.map(
            f => wide =>
              card(
                `food-${f.id}`,
                f.price ? `${f.name}, ${f.price} coins` : `${f.name}, ${f.left} left`,
                () => {
                  if (f.price) return tryOn('foods', f);
                  if (!f.left) return;
                  to.ask('feed', p.id, f.id);
                  act(...f.play);
                },
                [
                  pic(`thing ${p.id} ${f.id}`, 40, 0, 36),
                  say(f.name, f.price || f.left ? {} : { dimColor: true }),
                  foot(f.price ? price(f.price) : dim(`${f.left} left`)),
                ],
                { wide, rare: f.rare, on: trying === f, weak: !f.price, dead: !f.price && !f.left },
              ),
          ),
        ),
      ]);
    const together = tab =>
      section([
        !tab && head('All together'),
        words(
          'kind',
          kinds.map(k => [k, KINDS[k]]),
          kind,
          k => to.look({ kind: k }),
        ),
        row(some(kind).map(([id, name]) => press(`scene-${id}`, name, () => to.ask('scene', id, p.id)))),
      ]);
    return parts(
      [
        ['Snacks', HEAD + 8 + (offer ? 64 : 0) + grid(p.foods.length, 104, 104), snacks],
        [
          `With ${p.name}`,
          HEAD + 8 + lines(plays.map(x => x[1])) + 24,
          tab => section([!tab && head(`With ${p.name}`), row(plays.map(x => press(...x))), dim(p.mood)]),
        ],
        kinds.length > 0 && [
          'All together',
          HEAD + 8 + WORDS + 1 + 8 + Math.max(...kinds.map(k => lines(some(k).map(s => s[1])))),
          together,
        ],
      ].filter(Boolean),
      left,
    );
  };
  const looks = () => {
    const racks = RACKS.filter(k => (k === 'colours' ? p.colours.length : p.wear.some(x => x.rack === k))),
      rack = racks.includes(see.rack) ? see.rack : racks[0],
      type = rack === 'colours' ? 'colours' : 'wear',
      least = width < 520 ? 112 : 128,
      /* two lines of racks when it is narrow, a line or an offer, and the row under the list */
      room = left - fitTabs(racks.map(k => (k === 'colours' ? 'Colours' : p.racks[k]))).high - SPACE - 60 - SPACE - CHIP - SPACE,
      fits = Math.min(8, Math.max(1, Math.floor((room + 8) / 156)) * beside(least)),
      [list, more] = part(type === 'colours' ? p.colours : p.wear.filter(x => x.rack === rack), fits),
      nameOf = x => (type === 'wear' ? `wear ${p.id} ${x.alone} ${p.looks[1]}` : `wear ${p.id} ${p.plain} ${x.id}`),
      /* all of them as large as each other, or a tall hat would shrink who wears it */
      k = Math.min(...list.map(x => fitOf(nameOf(x), 88, 80)));
    return [
      words(
        'rack',
        racks.map(k => [k, k === 'colours' ? 'Colours' : p.racks[k]]),
        rack,
        k => to.look({ rack: k, trying: null, page: 0 }),
      ),
      offer ||
        dim(
          menu.settings.unlocked
            ? 'A hat, a scarf and more can go together.'
            : 'Click something to try it on. You pay only to keep it.',
        ),
      cards(
        list.map(
          x => wide =>
            card(
              `${type}-${x.id}`,
              x.price ? `Try on ${x.name}, ${x.price} coins` : x.name,
              () => {
                if (x.price) return tryOn(type, x);
                to.ask(type === 'wear' ? 'put' : 'colour', p.id, x.id);
                to.look({ trying: null });
              },
              [
                pic(nameOf(x), 88, k, 80),
                say(x.name, { wrap: 'truncate-end', ...(x.name.length > 14 ? { size: 'footnote' } : {}) }),
                foot(x.price ? price(x.price) : dim(x.on ? 'Wears it' : 'Yours')),
              ],
              { wide, rare: x.price && x.rare, on: trying ? trying === x : !!x.on },
            ),
        ),
        least,
      ),
      more,
    ];
  };
  const finds = () => {
    const found = p.secrets.filter(x => x.found).length,
      got = p.badges.filter(x => x.got).length,
      kind = see.finds === 'badges' ? 'badges' : 'secrets',
      [have, all] = kind === 'secrets' ? [found, p.secrets.length] : [got, p.badges.length];
    const item = (left, name, more, right) =>
      Box({
        flexDirection: 'row',
        alignItems: 'center',
        columnGap: 'md',
        paddingX: 'sm',
        paddingY: 'sm',
        borderStyle: 'round',
        borderColor: '#88888826',
        children: [left, col([say(name, { weight: 'semibold' }), ...more], { flexGrow: 1, flexShrink: 1 }), right].filter(
          Boolean,
        ),
      });
    const [list, more] = part(
      kind === 'secrets'
        ? [...p.secrets].sort((a, b) => !!b.found - !!a.found || (a.level || 0) - (b.level || 0))
        : [...p.badges].sort((a, b) => !!b.got - !!a.got || b.n / b.of - a.n / a.of),
      Math.max(2, Math.min(10, Math.floor((left - (CHIP + SPACE) * 2 - 20 - SPACE - (width < 560 ? 34 : 16) - SPACE + 8) / 74))),
    );
    const unknown = Box({
      width: 48 / cell.w,
      height: 40 / cell.h,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: SOFT,
      children: [say('?', { weight: 'bold', size: 'heading', dimColor: true })],
    });
    return [
      words(
        'finds',
        [
          ['secrets', `Secrets ${found}/${p.secrets.length}`],
          ['badges', `Achievements ${got}/${p.badges.length}`],
        ],
        kind,
        k => to.look({ finds: k, page: 0 }),
      ),
      row([progress(have / all, width - 84), dim(have < all ? `${all - have} to go` : 'All found')], { flexWrap: 'nowrap' }),
      dim(
        kind === 'secrets'
          ? 'They happen by themselves, or when you do something clever. Here is a hint for each.'
          : 'Each one gives a little experience.',
      ),
      section(
        kind === 'secrets'
          ? list.map(x =>
              x.found
                ? item(
                    pic(x.drawn ? `play ${p.id} ${x.id} ${x.wear}` : `wear ${p.id} ${x.wear} ${p.looks[1]}`, 48, 0, 48),
                    x.name,
                    [dim(x.hint)],
                    row(
                      [
                        !x.always &&
                          press(
                            `secret-${x.id}`,
                            'Play',
                            () => (to.ask('secret', p.id, x.id), x.drawn && act(x.id, { wear: x.wear })),
                          ),
                        press(
                          `mute-${x.id}`,
                          x.off ? 'By itself: off' : 'By itself: on',
                          () => to.ask('mute', p.id, x.id, !x.off),
                          { dimColor: true },
                        ),
                      ],
                      { flexWrap: 'nowrap', flexShrink: 0 },
                    ),
                  )
                : item(unknown, x.hint, [dim(x.level ? `Not found yet, from level ${x.level}` : 'Not found yet')]),
            )
          : list.map(a =>
              item(
                pic(`badge ${p.id} ${a.id} ${a.got ? 'got' : 'not'}`, 48, 0, 48),
                a.name,
                [dim(a.how), !a.got && a.of > 1 && progress(a.n / a.of, 160)].filter(Boolean),
                dim(a.got ? 'Reached' : a.of > 1 ? `${a.n} of ${a.of}` : '', { size: 'footnote' }),
              ),
            ),
      ),
      more,
    ];
  };
  const settings = () => {
    const v = menu.settings,
      w = menu.words,
      group = GROUPS.includes(see.group) ? see.group : GROUPS[0],
      tabs = GROUPS.map(k => [k, w[`group_${k}`]]),
      room = left - fitTabs(tabs.map(x => x[1])).high - SPACE,
      set = (k, x) => to.ask('set', { [k]: x });
    const SIDE = 330, // a bar of answers stands beside its name from this much more on
      far = width >= SIDE + 200;
    /* a name, a line of help and what there is to set: beside each other, or below when it is narrow */
    const named = (name, help) => [say(name, { weight: 'medium' }), help && dim(help)];
    const beside = (name, help, child) =>
      Box({
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        columnGap: 'md',
        width: width / cell.w,
        children: [col(named(name, help), { flexShrink: 1 }), child],
      });
    const choice = (k, name, help, nameOf = x => w[`${k}_${x}`] || String(x), value = v[k]) => {
      const bar = () =>
        answers(
          k,
          menu.choices[k].map(x => [x, nameOf(x)]),
          value,
          x => set(k, x),
          far ? SIDE : width,
        );
      return far
        ? [help ? 36 : LOUD, () => beside(name, help, bar())]
        : [20 + (help ? written(help) : 0) + 4 + LOUD, () => col([...named(name, help), Box({ height: 4 / cell.h }), bar()])];
    };
    const minutes = x => (x ? `${x} min` : w.never);
    const high = help => (help ? 20 + 16 * Math.ceil((help.length * 6.2) / (width - 50)) : TICK);
    const tick = (k, name, help, is = v[k], fn = () => set(k, !is)) => [
      high(help),
      () =>
        Button({
          key: k,
          label: `${name}: ${is ? 'on' : 'off'}`,
          plain: true,
          onPress: fn,
          children: [
            Box({
              key: `tick-${k}`,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: width / cell.w,
              height: high(help) / cell.h,
              hover: { backgroundColor: OVER },
              children: [
                col(named(name, help), { flexShrink: 1 }),
                image({
                  source: `<svg xmlns='http://www.w3.org/2000/svg' width='34' height='20' viewBox='0 0 34 20'><rect width='34' height='20' rx='5' fill='${is ? BLUE : '#88888866'}'/><rect x='${is ? 17 : 3}' y='3' width='14' height='14' rx='3' fill='#ffffff'/></svg>`,
                  width: 34,
                  height: 20,
                }),
              ],
            }),
          ],
        }),
    ];
    /* Ten bars, each a little higher, and one before them that is off. Changing it plays a short sound */
    const loud = v.sound ? v.volume : 0,
      step = Math.min(27, Math.floor(width / 11));
    const volume = [
      20 + 4 + LOUD,
      () =>
        col(
          [
            row([say(w.sound, { weight: 'medium' }), dim(loud ? `${loud} of 10` : w.quiet_off)]),
            Box({
              flexDirection: 'row',
              children: Array.from({ length: 11 }, (_, n) => {
                const high = n ? 6 + n * 2 : 3;
                return Button({
                  key: `volume-${n}`,
                  label: n ? `Volume ${n}` : 'Sound off',
                  plain: true,
                  onPress: () => to.ask('set', n ? { sound: true, volume: n } : { sound: false }),
                  children: [
                    Box({
                      key: `bar-${n}`,
                      hover: { backgroundColor: OVER },
                      children: [
                        image({
                          source: `<svg xmlns='http://www.w3.org/2000/svg' width='${step}' height='${LOUD}' viewBox='0 0 ${step} ${LOUD}'><rect x='3' y='${LOUD - 2 - high}' width='${step - 6}' height='${high}' rx='${n ? 3 : 1}' fill='${n ? (n <= loud ? BLUE : '#88888866') : loud ? '#88888866' : BLUE}'/></svg>`,
                          width: step,
                          height: LOUD,
                        }),
                      ],
                    }),
                  ],
                });
              }),
            }),
          ],
          { rowGap: 'xs' },
        ),
    ];
    const low = STAGE === STAGES[1],
      door = tight ? [48, 0, 48] : low ? [60, 0, 48] : [72, 0, 64],
      doors = tight ? 60 : low ? 84 : 104;
    const arrivals = [
      20 + written(w.whoHelp) + 8 + grid(menu.pets.length + menu.others.length, doors, low || tight ? 118 : 134),
      () =>
        section([
          col(named(w.sWho, w.whoHelp)),
          cards(
            [
              ...menu.pets.map(
                x => wide =>
                  card(
                    `out-${x.id}`,
                    `${x.name} is here`,
                    /* without the last one there is nobody, and that is what the switch is for */
                    () => to.ask('set', menu.pets.length > 1 ? { pets: v.pets.filter(y => y !== x.id) } : { on: false }),
                    [pic(looksOf(x.id, x.looks), ...door), say(x.name), foot(dim('Here'))],
                    { wide, on: true },
                  ),
              ),
              ...menu.others.map(x => wide => {
                const free = x.met || v.unlocked;
                return card(
                  `in-${x.id}`,
                  `Let ${x.name} in`,
                  () => (free ? to.ask('set', { pets: [...v.pets, x.id] }) : to.ask('choose', x.id)),
                  [
                    pic(looksOf(x.id, x.looks), ...door),
                    say(x.name),
                    foot(free ? dim('Out') : menu.roomPrice ? price(menu.roomPrice) : dim(tight ? 'Move in' : 'Can move in')),
                  ],
                  { wide },
                );
              }),
            ],
            doors,
          ),
        ]),
    ];
    /* the five sizes always stand beside each other, so that you see them grow */
    const five = Math.min(104, Math.floor((width - 32) / 5)),
      big = five - 12,
      most = Math.min(3, fitOf(looksOf(p.id, p.looks), big, 80)),
      sizes = [
        20 + 8 + 80 + 20 + 26,
        () =>
          section([
            say(w.size, { weight: 'medium' }),
            row(
              menu.choices.size.map(x =>
                card(
                  `size-${x}`,
                  w[`size_${x}`],
                  () => set('size', x),
                  [
                    pic(looksOf(p.id, p.looks), big, (GROWS[x] / 2) * most, 80),
                    say(w[`size_${x}`], five < 80 ? { size: 'footnote' } : {}),
                  ],
                  { wide: five / cell.w, on: v.size === x },
                ),
              ),
              { flexWrap: 'nowrap' },
            ),
          ]),
      ];
    const chat = v.places.includes('chat');
    const places = tick('chat', w.place_chat, '', chat, () =>
      set('places', chat ? v.places.filter(x => x !== 'chat') : [...v.places, 'chat']),
    );
    const ROW = 40; // a button beside its name
    const sure = menu.again.find(x => x[0] === see.sure);
    const again = sure
      ? [
          20 + written(sure[2]) + 8 + CHIP,
          () =>
            section([
              col([say(w.sAgain, { weight: 'medium' }), dim(sure[2])]),
              row([
                press('again-no', w.againNo, () => to.look({ sure: '' }), { variant: 'primary' }),
                press('again-yes', w.againYes, () => (to.ask('restart', sure[0]), to.look({ sure: '' }))),
              ]),
            ]),
        ]
      : [
          20 + written(w.againHelp) + 8 + lines(menu.again.map(x => x[1])),
          () =>
            section([
              col(named(w.sAgain, w.againHelp)),
              row(menu.again.map(([id, name]) => press(`again-${id}`, name, () => to.look({ sure: id })))),
            ]),
        ];
    const pages = {
      who: () => [tick('on', w.on, w.onHelp), arrivals, sizes, tick('season', w.season)],
      where: () => [
        [20 + 4 + places[0], () => col([say(w.places, { weight: 'medium' }), places[1]()], { rowGap: 'xs' })],
        choice('wander', w.wander),
        choice('side', w.side, w.sideHelp),
        [
          ROW,
          () =>
            beside(
              w.forget,
              w.forgetHelp,
              press('home', w.forgetDo, () => to.ask('home')),
            ),
        ],
      ],
      does: () => [
        choice('surprises', w.surprisesOften),
        choice('things', w.things, w.thingsHelp),
        choice('tidy', w.tidy, '', minutes),
        choice('sleep', w.sleep, '', minutes),
        tick('hunger', w.hunger),
        tick('bubbles', w.bubbles),
        tick('eyes', w.eyes),
        choice('helpers', w.helpers),
      ],
      sound: () => [...(menu.audio ? [volume, choice('ears', w.ears, w.earsHelp)] : []), choice('quiet', w.quiet)],
      /* what can't be undone is always at the end */
      progress: () => [tick('unlocked', w.unlocked, w.unlockedHelp), tick('snacks', w.earn), again],
      app: () => [
        tick('updates', w.updates, w.updatesHelp),
        [
          ROW + (far ? 0 : 16),
          () =>
            beside(
              w.reset,
              w.resetHelp,
              press('reset', w.resetDo, () => to.ask('reset')),
            ),
        ],
      ],
    };
    if (!v.on) return [tick('on', w.on, AWAY)[1]()];
    return [
      words('group', tabs, group, k => to.look({ group: k, page: 0, sure: '' })),
      rowsIn(pages[group]().filter(Boolean), room),
    ];
  };
  /* a letter from everybody, on paper, under it the ways to leave a tip, which version runs, whose they are, and where to read
     more. The tips are beside the paper and not on it: a link has the app's colour, which can only be read on the app's own */
  const about = () => {
    const w = menu.words,
      inner = width - 34,
      each = Math.floor(inner / (inner >= 8 * 44 ? 8 : 4)),
      text = Math.ceil((w.letter.length * 7.6) / inner) * 20,
      rows = Math.ceil(menu.crew.length / Math.floor(inner / each));
    const letter = [
      34 + 26 + 8 + text + 12 + rows * 80 - 8,
      () =>
        Box({
          flexDirection: 'column',
          rowGap: 12 / cell.h,
          width: width / cell.w,
          paddingX: 16 / cell.w,
          paddingY: 16 / cell.h,
          borderStyle: 'round',
          borderColor: '#d9c3a4',
          backgroundColor: '#fff6e0',
          children: [
            col([image(ink(w.letterTo), w.letterTo), say(w.letter, { color: '#33202c' })], { rowGap: 8 / cell.h }),
            Box({
              flexDirection: 'row',
              flexWrap: 'wrap',
              rowGap: 8 / cell.h,
              children: menu.crew.map(x =>
                Box({
                  flexDirection: 'column',
                  alignItems: 'center',
                  rowGap: 2 / cell.h,
                  width: each / cell.w,
                  children: [
                    pic(looksOf(x.id, x.looks), Math.min(64, each - 6), 0, 50),
                    say(x.name, { size: 'footnote', weight: 'semibold', color: '#33202c' }),
                  ],
                }),
              ),
            }),
          ],
        }),
    ];
    const third = (width - 16) / 3 / cell.w;
    const tips = [
      86,
      () =>
        Box({
          flexDirection: 'row',
          columnGap: 8 / cell.w,
          children: menu.tips.map(x =>
            Box({
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              rowGap: 6 / cell.h,
              width: third,
              height: 86 / cell.h,
              borderStyle: 'round',
              borderColor: EDGE,
              backgroundColor: SOFT,
              children: [image({ source: x.stamp, width: 36, height: 33 }, x.name), Link({ href: x.url, label: x.name })],
            }),
          ),
        }),
    ];
    return [
      rowsIn(
        [
          letter,
          tips,
          menu.newer
            ? [
                20 + 20 + written(HOW) + 44 + 12,
                () =>
                  section(
                    [
                      col([say(menu.newer.name, { weight: 'medium' }), dim(`${menu.version} runs here.`)]),
                      dim(HOW),
                      col(UPDATE.map(l => say(l, { mono: true, size: 'footnote' }))),
                    ],
                    { rowGap: 'xs' },
                  ),
              ]
            : menu.version && [20, () => say(menu.version, { weight: 'medium' })],
          [20 + written(menu.credits), () => col([say(w.sCredits, { weight: 'medium' }), dim(menu.credits)])],
          [20, () => row(menu.links.map(x => Link(x)))],
        ].filter(Boolean),
        left,
      ),
    ];
  };
  return col(
    [
      stage,
      isNews && news(),
      ...(out ? [who(), tabs] : settings()),
      ...(out && here ? { care, looks, finds, settings, about }[see.tab]() : []),
    ],
    {
      rowGap: 'md',
    },
  );
}
