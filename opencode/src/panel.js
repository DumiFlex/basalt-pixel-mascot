/* The panel in the desktop app: a card at the right of the window, with a stage and the mascot on it, and under it care,
   outfits, finds and settings. It is the "Stage" look of the DSH plugin (plugin/src), out of what OpenCode draws.

   createPanel({ ui, shelf, ask, onChange, quick, menu, update, notes, open })
     open, toggle(tab, pet), render({ dark, window })
     quick({ dark })                  a few buttons, for the menu in the title bar
     button({ dark })                 what opens that menu
     actor(), wants(), hear(answer)   what goes over to the server with a beat, and what came back (wire.js) */
import { LINKS, TIPS, partsOf } from '../../plugin/src/tips.js';
import { say as t } from '../../plugin/src/words.js';
import { AT_ONCE, nameOf } from './shelf.js';

const AWAY = 'Nobody is out, and nothing runs. /mascots brings you back here.';

const UPDATES = 'You update it in the settings of OpenCode, under Extensions.',
  LOOKS = 'OpenCode looks once a day by itself. This is only about whether they tell you.';

const PAD = 16,
  STAGE = 184, // how high the stage is, in px
  ROOM = 1420, // so wide is the window beside the panel when it covers nothing of the message box, and then it stays when they act
  CELL = 3, // how large a drawn pixel of the landscape is
  LOW = 9 * CELL, // how high its ground is, as in land.js
  INK = '#17132b';
const TABS = ['care', 'looks', 'finds', 'settings', 'about'],
  RACKS = ['head', 'neck', 'hand', 'full', 'colours'],
  KINDS = ['games', 'cosy', 'pranks', 'yours'],
  GROWS = { small: 0.5, compact: 0.75, medium: 1, large: 1.5, huge: 2 };
const NAMES = {
  care: 'Care',
  looks: 'Outfits',
  finds: 'Finds',
  settings: 'Settings',
  about: t('about'),
  games: 'Games',
  cosy: 'Cosy',
  pranks: 'Pranks',
  yours: 'Your own',
};
/* the same groups in the same order as everywhere (docs/panel.md) */
const GROUPS = ['who', 'where', 'does', 'sound', 'progress', 'app'];
const PLACES = [
  ['box', 'Message box'],
  ['beside', 'Beside the message box'],
  ['ceiling', 'Under the title'],
];
export function createPanel({ ui, shelf, ask, onChange, quick, menu: tray, update, notes, open: visit }) {
  let pulled = null; // a slider that is held, and until its answer is back
  let across = 440; // how wide it is, in px
  let open = false,
    sliding = null, // the volume, from when it is being dragged until it has come back from the server
    dragged = false,
    menu = null,
    runs = null, // which version this is
    onStage = null,
    wear = null, // what the one on the stage has on
    none = new Set(), // pictures there are none of
    sizes = new Map(), // and how large the others are
    broad = 1200; // and the window
  const missing = new Set(); // pictures that were wanted and aren't here yet
  /* what is open and picked */
  const see = {
    pet: '',
    tab: 'care',
    rack: 'head',
    kind: '',
    finds: 'secrets',
    group: 'who',
    trying: null,
    cue: null,
    page: 0,
    sure: '',
  };
  const look = change => {
    Object.assign(see, change);
    onChange();
  };
  const act = (what, opts) => look({ cue: [(see.cue?.[0] || 0) + 1, what, opts || {}] });

  /* Something they act out. Where the panel lies over most of them it goes away, so there is something to see; else the one on
     its stage does it too */
  const show = (play, ...a) => {
    ask(...a);
    if (broad - across < ROOM) open = false;
    else if (play) return act(...play);
    onChange();
  };

  /* ---- pieces ---- */
  let dark = true,
    p = null;
  const say = (text, more) => ui.text(String(text), { size: 13, lineHeight: 18, color: 'text-strong', wrap: true, ...more }),
    dim = (text, more) => say(text, { size: 12, lineHeight: 17, color: 'text-base', ...more }),
    col = (children, more) => ui.col({ gap: 8, w: 'full', ...more }, children.filter(Boolean)),
    row = (children, more) => ui.row({ gap: 8, align: 'center', ...more }, children.filter(Boolean));
  /* how large a picture is comes first, and then the picture, so large that it needn't be made larger here */
  const has = name => {
    if (sizes.has(name)) return true;
    if (!none.has(name)) missing.add(name);
    return false;
  };
  const drawn = (name, f) => {
    if (!has(name)) return null;
    name = `${Math.max(1, Math.min(8, Math.ceil(f * 2)))}:${name}`;
    if (shelf.has(name)) return shelf.still(name);
    missing.add(name);
    return null;
  };
  /* as large as fits into w by h, in whole or half steps */
  const fitOf = (name, w, h) => {
    if (!has(name)) return Infinity;
    const f = Math.min(w / sizes.get(name)[0], h / sizes.get(name)[1]);
    return f < 1 ? f : Math.floor(f * 2) / 2;
  };
  const pic = (name, w, h, k = 0, align = 'end') => {
    let inside = null;
    if (has(name)) {
      const [a, b] = sizes.get(name),
        f = Math.min(k || Infinity, fitOf(name, w, h)),
        image = drawn(name, f);
      if (image != null) inside = ui.image({ image, w: a * f, h: b * f, fit: 'fill' });
    }
    return ui.box({ w, h, align, justify: 'center', shrink: false }, inside ? [inside] : []);
  };
  /* One of them in a place where somebody else, or another outfit, may have been before: that one stays until the new one is
     here, so the place is never empty */
  const portrait = (where, name, w, h, sit = 1) => {
    let n = name,
      size = null;
    if (has(name)) {
      const f = fitOf(name, w, h);
      size = sizes.get(name).map(v => v * f);
      n = `${Math.max(1, Math.min(8, Math.ceil(f * 2)))}:${name}`;
      if (!shelf.has(n)) missing.add(n);
    }
    const l = none.has(name) ? [] : shelf.show(where, n, size);
    return ui.box(
      { w, h, shrink: false },
      l.map(([image, [a, b], opacity]) =>
        ui.image({
          key: nameOf(image, opacity),
          ...AT_ONCE,
          image,
          w: a,
          h: b,
          fit: 'fill',
          opacity,
          pin: { left: (w - a) / 2, top: (h - b) * sit },
        }),
      ),
    );
  };
  /* words in the pixel font. They are pictures, so there is a plain text until they are here */
  const pixels = (text, k, colour, edge = '-', more) => {
    const name = `text ${colour} ${edge} ${text}`,
      image = drawn(name, k),
      [w, h] = sizes.get(name) || [];
    return image != null
      ? ui.image({ image, w: w * k, h: h * k, fit: 'fill', label: text, ...more })
      : say(text, { weight: 'bold', color: colour, ...more });
  };
  /* words that change where they are: the ones before stay until these are here */
  const named = (where, text, k, colour, edge = '-') => {
    const name = `text ${colour} ${edge} ${text}`;
    if (!has(name)) return pixels(text, k, colour, edge);
    const [w, h] = sizes.get(name).map(v => v * k),
      n = `${Math.ceil(k * 2)}:${name}`;
    if (!shelf.has(n)) missing.add(n);
    return ui.box(
      { w, h, shrink: false, label: text },
      shelf.show(where, n, [w, h]).map(([image, [a, b], opacity]) =>
        ui.image({
          key: nameOf(image, opacity),
          ...AT_ONCE,
          image,
          w: a,
          h: b,
          fit: 'fill',
          opacity,
          pin: { left: 0, top: 0 },
        }),
      ),
    );
  };
  const heading = text => pixels(text, 1.5, dark ? '#f2f2f2' : '#1c1c1c');
  const coin = () => {
    const image = drawn('coin', 1.5);
    return image != null ? ui.image({ image, w: 13.5, h: 13.5, fit: 'fill' }) : ui.box({ w: 13.5, h: 13.5 });
  };
  const price = n => row([coin(), say(n, { weight: 'semibold' })], { gap: 5 });
  const press = (key, text, run, { variant = 'soft', children, ...more } = {}) =>
    ui.row(
      {
        key,
        role: 'button',
        label: text,
        h: 32,
        px: variant === 'link' ? 8 : 12,
        ...(variant === 'link' ? { mr: -8 } : {}), // its words end where everything else does
        gap: 6,
        align: 'center',
        justify: 'center',
        shrink: false,
        radius: 4,
        cursor: 'pointer',
        ...(variant === 'primary'
          ? { fill: 'accent', hover: 'accent-hover' }
          : variant === 'link' || variant === 'bare'
            ? { hover: 'surface-hover' }
            : { fill: 'surface-1', hover: 'surface-3', press: 'surface-press' }),
        onPress: run,
        ...more,
      },
      children || [
        say(text, {
          noWrap: true,
          weight: variant === 'soft' ? 'regular' : 'medium',
          color: variant === 'primary' ? '#ffffff' : variant === 'link' ? 'accent' : 'text-strong',
        }),
      ],
    );
  /* small tabs, which show something else: words with a line under the chosen one. In a narrow panel they take two lines */
  const kinds = (id, list, now, pick) =>
    ui.col({ key: `kinds ${id}`, w: 'full', shrink: false }, [
      ui.box({ key: 'line', pin: { left: 0, right: 0, bottom: 0 }, h: 1, fill: 'border-weak' }),
      ui.row(
        { key: 'tabs', wrap: true, w: 'full' },
        list.map(([k, name]) =>
          ui.col(
            {
              key: `${id}-${k}`,
              role: 'tab',
              label: name,
              h: 32,
              mr: 16,
              justify: 'between',
              shrink: false,
              cursor: 'pointer',
              onPress: () => pick(k),
            },
            [
              ui.box({ h: 30, align: 'center' }, [
                say(name, {
                  noWrap: true,
                  color: k === now ? 'text-strong' : 'text-base',
                  weight: k === now ? 'medium' : 'regular',
                }),
              ]),
              ui.box({ w: 'full', h: 2, ...(k === now ? { fill: 'accent' } : {}) }),
            ],
          ),
        ),
      ),
    ]);
  /* one of a few answers: they are one bar */
  const answers = (id, list, now, pick) =>
    ui.row(
      { key: `answers ${id}`, w: 'full', radius: 4, fill: 'surface-1' },
      list.map(([k, name]) =>
        ui.box(
          {
            key: `${id}-${k}`,
            role: 'button',
            label: name,
            h: 32,
            px: 6,
            grow: 1,
            align: 'center',
            justify: 'center',
            radius: 4,
            cursor: 'pointer',
            ...(k === now ? { fill: 'accent-subtle', border: 'accent' } : { hover: 'surface-2', press: 'surface-press' }),
            onPress: () => pick(k),
          },
          [say(name, { noWrap: true, weight: k === now ? 'medium' : 'regular' })],
        ),
      ),
    );
  /* as many cards beside each other as there is room for, all of one width */
  const cards = (list, most) => {
    const n = across < 400 ? most - 1 : most;
    const wide = Math.floor((across - 2 * PAD - 8 * (n - 1)) / n);
    return ui.row(
      { wrap: true, gap: 8, w: 'full' },
      list.map(f => f(wide)),
    );
  };
  /* the lower edge says how rare it is */
  const card = (key, label, onPress, children, { wide, h, on, rare } = {}) =>
    ui.col(
      {
        key,
        role: 'button',
        label,
        w: wide,
        h,
        px: 4,
        pt: 8,
        pb: 8,
        gap: 4,
        align: 'center',
        justify: 'end',
        radius: 4,
        clip: true,
        cursor: 'pointer',
        fill: on ? 'accent-subtle' : 'surface-1',
        hover: on ? 'surface-3' : 'surface-2',
        press: 'surface-press',
        border: on ? 'accent' : 'border-weak',
        borderWidth: on ? 2 : 1,
        onPress,
      },
      [
        ...children.filter(Boolean),
        ui.box({ key: 'edge', pin: { left: 0, right: 0, bottom: 0 }, h: 3, fill: rare || (on ? 'accent' : 'border-weak') }),
      ],
    );
  const small = text => say(text, { size: 12, lineHeight: 16, textAlign: 'center', maxLines: 2, w: 'full' });
  const bar = (part, w, colour = 'accent') =>
    ui.box({ w, h: 6, fill: 'surface-2' }, [
      ui.box({ w: Math.max(0, Math.round((typeof w === 'number' ? w : across - 120) * Math.min(1, part))), h: 6, fill: colour }),
    ]);
  const looksOf = x => `wear ${x.id} ${x.looks[0]} ${x.looks[1]}`;
  /* a small picture for a button, drawn out of boxes, so it is as square as the rest */
  const PAW = ['..##.##..', '..##.##..', '##.....##', '##.###.##', '..#####..', '.#######.', '.#######.', '..##.##..'];
  const ICON = {
    close: ['#.....#', '.#...#.', '..#.#..', '...#...', '..#.#..', '.#...#.', '#.....#'],
    sound: ['...#...', '..##..#', '####.#.', '####.#.', '####.#.', '..##..#', '...#...'],
    mute: ['...#...', '..##...', '####.#.', '####..#', '####.#.', '..##...', '...#...'],
    sun: ['...#...', '.#...#.', '..###..', '#.###.#', '..###..', '.#...#.', '...#...'],
    moon: ['..###..', '.##....', '##.....', '##.....', '##....#', '.#####.', '..###..'],
  };
  const dots = (lines, fill, at = 0) =>
    lines.flatMap((l, y) =>
      [...l]
        .map((c, x) => c === '#' && ui.box({ key: `${x} ${y}`, pin: { left: at + x * 2, top: at + y * 2 }, w: 2, h: 2, fill }))
        .filter(Boolean),
    );
  /* lit: it is switched on, so it looks the other way round */
  const icon = (key, name, label, run, lit) =>
    ui.box(
      {
        key,
        role: 'button',
        label,
        help: label,
        w: 32,
        h: 32,
        radius: 4,
        fill: lit ? '#ffc04d' : `${INK}b0`,
        hover: lit ? '#ffd27d' : INK,
        cursor: 'pointer',
        onPress: run,
      },
      dots(ICON[name], lit ? INK : '#ffffff', 9),
    );

  /* ---- the stage ---- */
  const landOf = () => {
    const [w, h] = [Math.ceil(across / CELL), Math.ceil(STAGE / CELL)];
    return [`land ${w} ${h} ${dark ? 'dark' : 'light'}`, w, h];
  };
  const stage = () => {
    const [land, w, h] = landOf(),
      image = drawn(land, CELL),
      rests = menu && menu.settings.quiet !== 'off';
    const l = [ui.box({ key: 'sky', pin: { left: 0, top: 0 }, w: across, h: STAGE, fill: dark ? '#251f49' : '#a3d0ef' })];
    if (image != null) l.push(ui.image({ key: 'land', image, pin: { left: 0, top: 0 }, w: w * CELL, h: h * CELL, fit: 'fill' }));
    if (p && onStage) {
      const [n, ...place] = onStage,
        k = 2, // as in DeepSeek Harness: the tallest costume (64) fits, and stays clear of the coins
        poses = shelf.show('actor', n, place);
      if (poses.length)
        l.push(
          ui.box({ key: 'shadow', pin: { left: across / 2 - 18, top: STAGE - LOW + 10 }, w: 36, h: 4, fill: '#00000033' }),
          /* each picture in its own size, for the one before may be somebody else */
          ...poses.map(([image, [W, H, fx, fy], opacity]) =>
            ui.image({
              key: `actor ${nameOf(image, opacity)}`,
              ...AT_ONCE,
              image,
              pin: { left: Math.round(across / 2 - fx * k), top: STAGE - LOW + 14 - fy * k },
              w: W * k,
              h: H * k,
              fit: 'fill',
              opacity,
            }),
          ),
          ui.box({
            key: 'tap',
            role: 'button',
            label: `Say hello to ${p.name}`,
            pin: { left: across / 2 - 48, top: STAGE - LOW + 14 - 128 },
            w: 96,
            h: 128,
            cursor: 'pointer',
            onPress: () => (ask('tap'), ask('hello', p.id)),
          }),
        );
    }
    l.push(
      ui.col(
        { key: 'plate', pin: { left: PAD, top: 12 }, gap: 5 },
        p
          ? [
              named('name', p.name, 2, '#ffffff', INK),
              ui.box({ w: 108, h: 8, fill: `${INK}99` }, [ui.box({ w: Math.round(108 * (p.part || 0)), h: 6, fill: '#ffc04d' })]),
              p.level && named('level', `Level ${p.level}`, 1.25, '#ffffff', INK),
            ].filter(Boolean)
          : [pixels('Who moves in first?', 2, '#ffffff', INK)],
      ),
      ui.row(
        { key: 'tools', pin: { right: 12, top: 12 }, gap: 6, align: 'center' },
        [
          menu &&
            p &&
            ui.row({ h: 32, px: 10, gap: 7, align: 'center', radius: 4, fill: `${INK}b0`, label: `${menu.coins} coins` }, [
              coin(),
              pixels(menu.coins, 1.5, '#ffffff'),
            ]),
          menu &&
            p &&
            icon(
              'moon',
              rests ? 'moon' : 'sun',
              rests ? 'They sit still. Let them walk again' : 'They walk about. Let them sit still',
              () => ask('set', { quiet: rests ? 'off' : 'calm' }),
              rests,
            ),
          menu &&
            p &&
            icon(
              'sound',
              menu.settings.sound ? 'sound' : 'mute',
              menu.settings.sound ? 'Turn sounds off' : 'Turn sounds on',
              () => ask('set', { sound: !menu.settings.sound }),
            ),
          icon('close', 'close', 'Close', () => ((open = false), look({}))),
        ].filter(Boolean),
      ),
    );
    return ui.box({ key: 'stage', w: across, h: STAGE, clip: true, shrink: false }, l);
  };
  const who = () =>
    ui.row({ key: 'who', px: PAD, pt: 10, gap: 6, align: 'end', shrink: false, wrap: true }, [
      ...menu.pets.map(x =>
        ui.box(
          {
            key: x.id,
            role: 'button',
            label: x.name,
            h: 50,
            w: 50,
            align: 'center',
            justify: 'center',
            cursor: 'pointer',
            radius: 4,
            clip: true,
            hover: x === p ? 'surface-3' : 'surface-1',
            press: 'surface-press',
            ...(x === p ? { fill: 'accent-subtle' } : {}),
            onPress: () => look({ pet: x.id, trying: null, page: 0 }),
          },
          [
            portrait(`row ${x.id}`, looksOf(x), 44, 42),
            x === p && ui.box({ key: 'edge', pin: { left: 0, right: 0, bottom: 0 }, h: 3, fill: 'accent' }),
          ].filter(Boolean),
        ),
      ),
      ...(menu.others.length && menu.settings.on
        ? [
            press('more', '+', () => look({ tab: 'settings', group: 'who', page: 0 }), {
              w: 34,
              h: 50,
              px: 0,
              fill: undefined,
              hover: 'surface-1',
            }),
          ]
        : []),
    ]);
  /* there is a newer version. On every page until you close it, and then still under About */
  const toUpdate = () => ((open = false), look({}), update()),
    link = (key, text, run) =>
      ui.box({ key, role: 'link', label: text, cursor: 'pointer', shrink: false, onPress: run }, [
        say(text, { color: 'accent', noWrap: true }),
      ]);
  const fresh = () =>
    ui.row(
      {
        key: 'newer',
        w: across,
        pl: PAD,
        pr: 8,
        py: 8,
        gap: 8,
        align: 'center',
        shrink: false,
        fill: 'accent-subtle',
      },
      [
        ui.col({ grow: 1, minW: 0, gap: 1, align: 'start' }, [
          say(t('newerNew'), { weight: 'semibold', noWrap: true }),
          link('notes', t('whatsNew'), notes),
        ]),
        press('update', t('update'), toUpdate, { h: 28, variant: 'primary', help: UPDATES }),
        press('hide', t('dismiss'), () => ask('dismiss'), {
          w: 28,
          h: 28,
          px: 0,
          variant: 'bare',
          help: t('dismiss'),
          children: [ui.box({ w: 14, h: 14, shrink: false }, dots(ICON.close, 'text-base'))],
        }),
      ],
    );
  const tabName = (id, on) => pixels(NAMES[id], 1.5, on ? (dark ? '#ffffff' : '#111111') : dark ? '#a0a0a0' : '#6a6a6a');
  const tabs = () =>
    ui.col({ key: 'tabs', w: across, shrink: false, pt: 10 }, [
      ui.row(
        { px: PAD - 8, gap: 2 }, // each has 8 px of its own on both sides
        TABS.map(id =>
          ui.col(
            {
              key: id,
              role: 'tab',
              label: NAMES[id],
              cursor: 'pointer',
              gap: 5,
              px: 8,
              pt: 6,
              hover: 'surface-1',
              press: 'surface-press',
              onPress: () => look({ tab: id, trying: null, page: 0, sure: '' }),
            },
            [tabName(id, see.tab === id), ui.box({ w: 'full', h: 3, fill: see.tab === id ? 'accent' : 'bg-base' })],
          ),
        ),
      ),
      ui.box({ w: 'full', h: 1, fill: 'border-weak' }),
    ]);

  /* ---- what somebody clicked that isn't theirs yet: what it is, and what it costs ---- */
  const tryOn = (type, x) => look({ trying: see.trying?.id === x.id ? null : { pet: p.id, type, id: x.id } });
  const tryingOf = () =>
    p?.foods && see.trying?.pet === p.id ? p[see.trying.type].find(x => x.id === see.trying.id && x.price) : null;
  const offer = x =>
    ui.row({ key: 'offer', px: PAD, py: 12, gap: 8, align: 'center', shrink: false, fill: 'surface-1', border: 'border-weak' }, [
      ui.col({ grow: 1, minW: 0 }, [say(x.name, { weight: 'semibold' }), dim(x.about)]),
      press('not-now', see.trying.type === 'foods' ? 'Not now' : 'Take off', () => look({ trying: null }), {
        fill: 'surface-2',
        hover: 'surface-3',
      }),
      x.price > menu.coins
        ? dim(`${x.price - menu.coins} coins short`)
        : press(
            'buy',
            `Buy for ${x.price} coins`,
            () => {
              const { type } = see.trying;
              ask('buy', p.id, type, x.id);
              if (type !== 'foods') ask(type === 'wear' ? 'put' : 'colour', p.id, x.id);
              see.trying = null;
              if (type !== 'foods') act('party');
              else onChange();
            },
            {
              variant: 'primary',
              children: [
                say('Buy', { color: '#ffffff', weight: 'medium' }),
                coin(),
                say(x.price, { color: '#ffffff', weight: 'semibold' }),
              ],
            },
          ),
    ]);
  /* a long list comes in parts, so the window stays quick */
  const part = (list, most) => {
    const n = Math.ceil(list.length / most),
      at = Math.min(see.page, n - 1);
    return [
      list.slice(at * most, (at + 1) * most),
      n > 1 &&
        kinds(
          'page',
          Array.from({ length: n }, (_, i) => [i, `${i * most + 1} to ${Math.min(list.length, (i + 1) * most)}`]),
          at,
          i => look({ page: i }),
        ),
    ];
  };

  /* ---- the pages ---- */
  const care = () => {
    const list = KINDS.filter(k => menu.scenes.some(s => s[2] === k)),
      kind = list.includes(see.kind) ? see.kind : list[0];
    return [
      col([
        row([heading('Snacks'), dim('Finished answers earn more')], { justify: 'between', w: 'full' }),
        cards(
          p.foods.map(
            f => wide =>
              card(
                `food-${f.id}`,
                f.price ? `${f.name}, ${f.price} coins` : `${f.name}, ${f.left} left`,
                () => {
                  if (f.price) return tryOn('foods', f);
                  if (!f.left) return;
                  show(f.play, 'feed', p.id, f.id);
                },
                [
                  pic(`thing ${p.id} ${f.id}`, 40, 48, 0, 'center'),
                  small(f.name),
                  f.price ? price(f.price) : ui.box({ key: 'left', pin: { right: 8, top: 6 } }, [dim(f.left)]),
                ],
                { wide, h: 106, rare: f.rare, on: see.trying?.id === f.id },
              ),
          ),
          4,
        ),
      ]),
      col([
        named('with', `With ${p.name}`, 1.5, dark ? '#f2f2f2' : '#1c1c1c'),
        row(
          [
            press('fetch', 'Bring me something', () => show(null, 'fetch', p.id)),
            press('trick', 'Show a trick', () => show(['moment'], 'trick', p.id)),
            ...p.acts.map(([id, name, play]) => press(`act-${id}`, name, () => show([play], 'act', p.id, id))),
            /* last, so nothing moves when it says something else */
            press('ball', t(menu.ball ? 'ballAway' : 'playBall'), () => show(menu.ball ? null : ['kick'], 'ball', p.id)),
          ],
          { wrap: true },
        ),
        dim(p.mood),
      ]),
      list.length &&
        col([
          row(
            [
              heading('All together'),
              press(
                'any',
                'Surprise me',
                () => show(null, 'scene', menu.scenes[Math.floor(Math.random() * menu.scenes.length)][0], p.id),
                { variant: 'link', h: 24 },
              ),
            ],
            { justify: 'between', w: 'full' },
          ),
          kinds(
            'kind',
            list.map(k => [k, NAMES[k]]),
            kind,
            k => look({ kind: k }),
          ),
          row(
            menu.scenes
              .filter(s => s[2] === kind)
              .map(([id, name]) => press(`scene-${id}`, name, () => show(null, 'scene', id, p.id))),
            { wrap: true },
          ),
        ]),
    ];
  };
  const looks = () => {
    const racks = RACKS.filter(k => (k === 'colours' ? p.colours.length : p.wear.some(x => x.rack === k))),
      rack = racks.includes(see.rack) ? see.rack : racks[0],
      type = rack === 'colours' ? 'colours' : 'wear',
      [list, more] = part(type === 'colours' ? p.colours : p.wear.filter(x => x.rack === rack), 16),
      nameOf = x => (type === 'wear' ? `wear ${p.id} ${x.alone} ${p.looks[1]}` : `wear ${p.id} ${p.plain} ${x.id}`),
      /* all of them as large as each other, or a tall hat would shrink who wears it */
      k = Math.min(...list.map(x => fitOf(nameOf(x), 88, 76)));
    return [
      kinds(
        'rack',
        racks.map(r => [r, r === 'colours' ? 'Colours' : p.racks[r]]),
        rack,
        r => look({ rack: r, trying: null, page: 0 }),
      ),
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
                ask(type === 'wear' ? 'put' : 'colour', p.id, x.id);
                look({ trying: null });
              },
              [
                pic(nameOf(x), 88, 82, Number.isFinite(k) ? k : 0, 'center'),
                small(x.name),
                x.price ? price(x.price) : dim(x.on ? 'Wears it' : 'Yours'),
              ],
              { wide, h: 146, rare: x.rare, on: see.trying ? see.trying.id === x.id : !!x.on },
            ),
        ),
        4,
      ),
      more,
    ];
  };
  const finds = () => {
    const found = p.secrets.filter(x => x.found).length,
      got = p.badges.filter(x => x.got).length,
      kind = see.finds,
      [have, all] = kind === 'secrets' ? [found, p.secrets.length] : [got, p.badges.length];
    const item = (key, left, name, more, right) =>
      col(
        [
          ui.row({ gap: 12, align: 'center', w: 'full', py: 8 }, [
            left,
            ui.col({ grow: 1, minW: 0, gap: 2 }, [say(name, { weight: 'semibold' }), ...more]),
            ...(right ? [right] : []),
          ]),
          ui.box({ w: 'full', h: 1, fill: 'border-weak' }),
        ],
        { key, gap: 0 },
      );
    const [list, more] = part(
      kind === 'secrets'
        ? [...p.secrets].sort((a, b) => !!b.found - !!a.found || (a.level || 0) - (b.level || 0))
        : [...p.badges].sort((a, b) => !!b.got - !!a.got || b.n / b.of - a.n / a.of),
      12,
    );
    const unknown = () =>
      ui.box({ w: 48, h: 44, align: 'center', justify: 'center', fill: 'surface-1', radius: 4, shrink: false }, [
        pixels('?', 1.5, '#8a8a8a'),
      ]);
    return [
      kinds(
        'finds',
        [
          ['secrets', `Secrets ${found}/${p.secrets.length}`],
          ['badges', `Achievements ${got}/${p.badges.length}`],
        ],
        kind,
        k => look({ finds: k, page: 0 }),
      ),
      row([bar(have / all, across - 2 * PAD - 84), dim(have < all ? `${all - have} to go` : 'All found')], { gap: 12 }),
      dim(
        kind === 'secrets'
          ? 'They happen by themselves, or when you do something clever. The switch says whether one may play by itself.'
          : 'Each one gives a little experience.',
        { w: 'full' },
      ),
      col(
        kind === 'secrets'
          ? list.map(x =>
              x.found
                ? item(
                    x.id,
                    pic(x.drawn ? `play ${p.id} ${x.id} ${x.wear}` : `wear ${p.id} ${x.wear} ${p.looks[1]}`, 48, 48),
                    x.name,
                    [dim(x.hint)],
                    ui.col({ align: 'end', gap: 4, shrink: false }, [
                      ...(x.always
                        ? []
                        : [
                            press('play', 'Play', () => show(x.drawn ? [x.id, { wear: x.wear }] : null, 'secret', p.id, x.id), {
                              variant: 'link',
                              h: 20,
                            }),
                          ]),
                      row([
                        dim('By itself'),
                        ui.switch({
                          checked: !x.off,
                          label: `${x.name} by itself`,
                          onChange: () => ask('mute', p.id, x.id, !x.off),
                        }),
                      ]),
                    ]),
                  )
                : item(x.id, unknown(), x.hint, [dim(x.level ? `Not found yet, from level ${x.level}` : 'Not found yet')]),
            )
          : list.map(a =>
              item(
                a.id,
                pic(`badge ${p.id} ${a.id} ${a.got ? 'got' : 'not'}`, 48, 48),
                a.name,
                [dim(a.how), ...(!a.got && a.of > 1 ? [bar(a.n / a.of, 160)] : [])],
                dim(a.got ? 'Reached' : a.of > 1 ? `${a.n} of ${a.of}` : ''),
              ),
            ),
        { gap: 0 },
      ),
      more,
    ];
  };
  const settings = () => {
    const v = menu.settings,
      set = (k, x) => ask('set', { [k]: x });
    /* what it is, and under it what can be picked */
    const field = (key, name, help, ...more) =>
        col([col([say(name, { weight: 'medium' }), help && dim(help)], { gap: 2 }), ...more], { key }),
      /* or beside it */
      beside = (key, name, help, right) =>
        ui.row({ key, justify: 'between', align: 'center', gap: 12, w: 'full' }, [
          ui.col({ grow: 1, minW: 0, gap: 2 }, [say(name, { weight: 'medium' }), ...(help ? [dim(help)] : [])]),
          right,
        ]);
    const choice = (k, name, wordOf = x => t(`${k}_${x}`), help) =>
        field(
          k,
          name,
          help,
          answers(
            k,
            menu.choices[k].map(x => [x, wordOf(x)]),
            v[k],
            x => set(k, x),
          ),
        ),
      minutes = x => (x ? t('min', { n: x }) : t('never'));
    /* how many. It counts once it is let go */
    const slide = (k, name, help) => {
      const now = pulled?.k === k ? pulled.n : v[k];
      return beside(
        k,
        name,
        help,
        ui.row({ align: 'center', gap: 12, shrink: false }, [
          ui.slider({
            w: 140,
            value: now,
            min: 0,
            max: menu.most[k],
            step: 1,
            help: name,
            onChange: e => {
              const n = Math.round(e.numberValue);
              pulled = { k, n, held: !e.committed };
              if (e.committed) set(k, n);
              onChange();
            },
          }),
          say(now, { w: 18, textAlign: 'end' }),
        ]),
      );
    };
    /* all the way down is off. The new level counts once it is let go, and then they sound a sample */
    const loudness = () => {
      const now = sliding ?? (v.sound ? v.volume : 0);
      return beside(
        'volume',
        t('sound'),
        'How loud all of them are. All the way down is off, and in quiet mode they make no sound.',
        ui.row({ align: 'center', gap: 12, shrink: false }, [
          ui.slider({
            w: 140,
            value: now,
            min: 0,
            max: 10,
            step: 1,
            help: t('sound'),
            onChange: e => {
              const n = Math.round(e.numberValue);
              sliding = n;
              dragged = !e.committed;
              if (e.committed) ask('set', n ? { volume: n, sound: true } : { sound: false });
              onChange();
            },
          }),
          say(now, { w: 18, textAlign: 'end' }),
        ]),
      );
    };
    const tick = (k, name, help) =>
      beside(k, name, help, ui.switch({ checked: !!v[k], label: name, onChange: () => set(k, !v[k]) }));
    const place = (id, name) => {
      const on = v.places.includes(id),
        l = on ? v.places.filter(x => x !== id) : [...v.places, id];
      return ui.row({ key: `at-${id}`, justify: 'between', align: 'center', w: 'full', h: 28 }, [
        say(name),
        /* they need one */
        ui.switch({
          checked: on,
          label: name,
          disabled: !l.length,
          ...(l.length ? {} : { help: t('lastPlace') }),
          onChange: () => l.length && set('places', l),
        }),
      ]);
    };
    const free = x => menu.pets.includes(x) || x.met || v.unlocked;
    const everybody = () =>
      cards(
        menu.all.map(id => wide => {
          const here = menu.pets.find(x => x.id === id),
            x = here || menu.others.find(q => q.id === id);
          return card(
            `who-${id}`,
            here ? `${x.name} is here` : `Let ${x.name} in`,
            () => {
              if (!free(x)) ask('choose', id);
              else if (!here) set('pets', [...v.pets, id]);
              else if (menu.pets.length < 2)
                set('on', false); // the last one out switches the light off
              else
                set(
                  'pets',
                  v.pets.filter(y => y !== id),
                );
            },
            [
              pic(looksOf(x), 72, 60),
              small(x.name),
              here ? dim('Here') : free(x) ? dim('Out') : menu.roomPrice ? price(menu.roomPrice) : dim('Can move in'),
            ],
            { wide, h: 118, on: !!here },
          );
        }),
        4,
      );
    const sizes = () =>
      cards(
        menu.choices.size.map(
          x => wide =>
            card(
              `size-${x}`,
              t(`size_${x}`),
              () => set('size', x),
              [
                pic(looksOf(p), wide - 10, 76, (GROWS[x] / 2) * Math.min(3, fitOf(looksOf(p), wide - 10, 76))),
                small(t(`size_${x}`)),
              ],
              { wide, h: 116, on: v.size === x },
            ),
        ),
        5,
      );
    /* progress from the beginning, after a second click */
    const again = () => {
      if (!see.sure)
        return row(
          [
            ...menu.all
              .map(id => menu.pets.find(x => x.id === id) || menu.others.find(x => x.id === id && x.met))
              .filter(Boolean)
              .map(x => press(`over-${x.id}`, x.name, () => look({ sure: x.id }))),
            press('over-all', t('againAll'), () => look({ sure: 'all' })),
          ],
          { wrap: true },
        );
      const { name } = [...menu.pets, ...menu.others].find(x => x.id === see.sure) || {};
      return col([
        say(name ? t('againSure', { name }) : t('againSureAll'), { weight: 'medium' }),
        row(
          [
            press(
              'yes',
              t('againYes'),
              () => (ask('restart', name ? see.sure : undefined), look({ sure: '', tab: 'care', page: 0 })),
              { variant: 'primary' },
            ),
            press('no', t('againNo'), () => look({ sure: '' })),
          ],
          { wrap: true },
        ),
      ]);
    };
    if (!v.on) return [tick('on', t('on'), AWAY)];
    const groups = {
      who: () => [
        tick('on', t('on'), t('onHelp')),
        field('who', t('sWho'), t('whoHelp'), everybody()),
        field('size', t('size'), '', sizes()),
        tick('season', t('season')),
      ],
      where: () => [
        field(
          'places',
          t('places'),
          '',
          col(
            PLACES.map(([id, name]) => place(id, name)),
            { gap: 2 },
          ),
        ),
        choice('wander', t('wander')),
        choice('side', t('side'), undefined, t('sideHelp')),
        beside(
          'home',
          t('forget'),
          t('forgetHelp'),
          press('home', t('forgetDo'), () => ask('home')),
        ),
      ],
      does: () => [
        choice('surprises', t('surprisesOften')),
        slide('things', t('things'), t('thingsHelp')),
        choice('tidy', t('tidy'), minutes),
        choice('sleep', t('sleep'), minutes),
        tick('hunger', t('hunger')),
        tick('bubbles', t('bubbles')),
        tick('eyes', t('eyes')),
        slide('helpers', t('helpers')),
      ],
      sound: () => [loudness(), choice('quiet', t('quiet'))],
      progress: () => [
        tick('unlocked', t('unlocked'), t('unlockedHelp')),
        tick('snacks', t('earn')),
        field('again', t('sAgain'), t('againHelp'), again()),
      ],
      app: () => [
        ...(menu.looks ? [tick('updates', t('updates'), LOOKS)] : []),
        beside(
          'quick',
          'Button in the title bar',
          'The paw for snacks and tricks',
          ui.switch({
            checked: quick.get(),
            label: 'Button in the title bar',
            onChange: () => (quick.set(!quick.get()), onChange()),
          }),
        ),
        beside(
          'reset',
          t('reset'),
          t('resetHelp'),
          press('reset', t('resetDo'), () => ask('reset')),
        ),
      ],
    };
    return groups[see.group]().flatMap((x, i) =>
      i ? [ui.box({ key: `line ${i}`, w: 'full', h: 1, fill: 'border-weak' }), x] : [x],
    );
  };
  /* a letter from everybody with the ways to leave a tip as its stamps, which version runs, whose they are, and where to read
     more. The paper is as light in the dark as it is in the light */
  const PAPER = { fill: '#fff6e0', edge: '#d9c3a4', ink: '#33202c' };
  const paper = () => {
    const wide = across - 2 * PAD - 32,
      each = Math.floor(wide / 4),
      stamp = Math.floor((wide - 16) / 3);
    const lines = [];
    for (let i = 0; i < menu.crew.length; i += 4) lines.push(menu.crew.slice(i, i + 4));
    return ui.col(
      { key: 'letter', w: 'full', pad: 16, gap: 10, fill: PAPER.fill, border: PAPER.edge, radius: 4, shrink: false },
      [
        pixels(t('letterTo'), 1.5, PAPER.ink),
        say(t('letter'), { color: PAPER.ink, lineHeight: 20 }),
        ...lines.map((l, i) =>
          ui.row(
            { key: `crew ${i}` },
            l.map(x =>
              ui.col({ key: x.id, w: each, gap: 3, align: 'center' }, [
                pic(looksOf(x), each - 6, 48, 1),
                pixels(x.name, 1, PAPER.ink),
              ]),
            ),
          ),
        ),
        ui.row(
          { gap: 8 },
          TIPS.map(x =>
            ui.col(
              {
                key: `tip-${x.id}`,
                role: 'link',
                label: `${t('sTips')}: ${x.name}`,
                help: x.name,
                cursor: 'pointer',
                w: stamp,
                py: 10,
                gap: 6,
                align: 'center',
                fill: '#ffffff',
                hover: '#fffaf0',
                border: PAPER.edge,
                radius: 2,
                onPress: () => visit(x.url),
              },
              [
                ui.box(
                  { w: 36, h: 33, shrink: false },
                  partsOf(x.id).map(([a, b, w, fill]) =>
                    ui.box({ key: `${a} ${b}`, pin: { left: a * 3, top: b * 3 }, w: w * 3, h: 3, fill }),
                  ),
                ),
                pixels(x.short, 1, PAPER.ink),
              ],
            ),
          ),
        ),
      ],
    );
  };
  const about = () => [
    paper(),
    runs &&
      ui.row({ key: 'version', justify: 'between', align: 'center', gap: 12, w: 'full' }, [
        ui.col({ grow: 1, minW: 0, gap: 2 }, [
          say(t('version', { v: runs.version }), { weight: 'medium' }),
          dim(
            [
              runs.at && `From ${runs.at}.`,
              runs.newer
                ? 'A newer one is already on this computer: restart OpenCode to use it.'
                : menu.newer && `${t('newerNew')}. ${UPDATES}`,
            ]
              .filter(Boolean)
              .join(' '),
          ),
        ]),
        ...(menu.newer && !runs.newer ? [press('update', t('update'), toUpdate, { variant: 'primary' })] : []),
      ]),
    col(
      [
        heading(t('sCredits')),
        dim(
          'Salty is a fan-made mascot based on Basalt, Moby on the DeepSeek whale, Brick on Claude, Nimbo on ChatGPT and Nook on the OpenCode logo. Not affiliated with any of them.',
        ),
      ],
      { key: 'credits', gap: 6 },
    ),
    ui.row(
      { key: 'links', gap: 16, wrap: true },
      LINKS.map(([k, url]) => link(k, t(k), () => visit(url))),
    ),
  ];
  /* stays in reach while a long group scrolls under it */
  const group = () =>
    ui.box({ key: 'group', px: PAD, pt: 6, w: 'full', shrink: false }, [
      kinds(
        'group',
        GROUPS.map(k => [k, t(`group_${k}`)]),
        see.group,
        k => look({ group: k, sure: '' }),
      ),
    ]);
  /* nobody has moved in yet */
  const first = () => [
    dim('Pick one. The others follow later, once you know each other better.', { size: 13 }),
    cards(
      menu.others.map(
        x => wide =>
          card(
            `in-${x.id}`,
            `${x.name}. ${x.about || ''}`,
            () => ask('choose', x.id),
            [
              pic(looksOf(x), 112, 92),
              heading(x.name),
              ui.box({ h: 48, w: 'full', px: 6 }, [dim(x.about || ' ', { textAlign: 'center', maxLines: 3, w: 'full' })]),
            ],
            { wide, h: 192 },
          ),
      ),
      2,
    ),
  ];

  /* What is seen first when the panel opens, or somebody else or another page is picked, is fetched before that */
  const ready = () => {
    drawn(landOf()[0], CELL);
    for (const x of menu?.pets || []) {
      pic(looksOf(x), 44, 42);
      pixels(x.name, 2, '#ffffff', INK);
      heading(`With ${x.name}`);
      if (x.level) pixels(`Level ${x.level}`, 1.25, '#ffffff', INK);
    }
    for (const id of TABS) for (const on of [true, false]) tabName(id, on);
    for (const text of ['Snacks', 'All together']) heading(text);
  };

  return {
    get open() {
      return open;
    },
    toggle(tab, pet) {
      open = tab ? true : !open;
      if (open) tray.close();
      see.trying = null;
      if (tab) Object.assign(see, { tab: TABS.includes(tab) ? tab : 'care', pet: pet || see.pet, page: 0 });
      onChange();
    },
    /* the one on the stage */
    actor() {
      const x = menu?.pets.find(q => q.id === see.pet) || menu?.pets[0];
      if (!x) return { pet: '' };
      const trying = tryingOf();
      wear = [
        trying && see.trying.type === 'wear' ? trying.worn : x.looks[0],
        trying && see.trying.type === 'colours' ? trying.id : x.looks[1],
      ];
      return { pet: x.id, wear: wear[0], colour: wear[1], ...(see.cue ? { cue: see.cue } : {}) };
    },
    wants() {
      for (const x of missing) if (sizes.has(x) || none.has(x) || shelf.has(x)) missing.delete(x);
      return [...missing].slice(0, 40);
    },
    hear(x) {
      if (x.fresh) none.clear();
      if (x.menu) menu = x.menu;
      if (x.about) runs = x.about;
      if (x.menu && !dragged) sliding = null;
      if (x.menu && !pulled?.held) pulled = null;
      if (x.actor) onStage = x.actor;
      for (const name in x.named || {}) {
        const p = x.named[name];
        if (!p) none.add(name);
        else if (p[2]) shelf.take({ [name]: p });
        else sizes.set(name, p);
      }
      if (x.open) this.toggle(x.open[1], x.open[0]);
    },
    /* who the menu in the title bar is about */
    get who() {
      return see.pet || menu?.pets[0]?.id || '';
    },
    quick(at) {
      dark = at.dark;
      const q = menu?.pets.find(x => x.foods);
      if (!q) return null;
      if (!menu.settings.on)
        return ui.row({ key: 'mascots away', w: 'full', align: 'center', gap: 6, px: 8, py: 10 }, [
          say('All of them are away', { grow: 1, noWrap: true }),
          press('back', t('on'), () => ask('set', { on: true }), { h: 28, px: 10, fill: 'surface-2' }),
        ]);
      ready();
      const has = q.foods.filter(f => !f.price && f.left),
        best = [...has].sort((a, b) => b.left - a.left).slice(0, 4),
        next = menu.pets[(menu.pets.indexOf(q) + 1) % menu.pets.length],
        fill = 'surface-2',
        low = { h: 28, px: 10, fill };
      return ui.col({ key: 'mascot care', w: 'full', px: 8, py: 10, gap: 8 }, [
        ui.row({ w: 'full', align: 'center', gap: 6 }, [
          portrait('card', looksOf(q), 32, 28),
          say(q.name, { weight: 'semibold', grow: 1, noWrap: true }),
          ...(menu.pets.length > 1 ? [press('next', 'Next', () => look({ pet: next.id, trying: null, page: 0 }), low)] : []),
          press('open', 'Open panel', () => this.toggle('care', q.id), low),
        ]),
        ui.row(
          { w: 'full', wrap: true, gap: 6, align: 'center' },
          best.length
            ? has
                .filter(f => best.includes(f))
                .map((f, i) =>
                  press(`feed-${f.id}`, `Feed ${q.name}: ${f.name}, ${f.left} left`, () => ask('feed', q.id, f.id), {
                    h: 32,
                    px: 8,
                    fill,
                    help: f.name,
                    helpSide: 'top',
                    children: [
                      portrait(`snack ${i}`, `thing ${q.id} ${f.id}`, 22, 22, 0.5),
                      say(`×${f.left}`, { size: 12, lineHeight: 16 }),
                    ],
                  }),
                )
            : [dim('No snacks left. Finished answers earn more.')],
        ),
        ui.row({ w: 'full', wrap: true, gap: 6 }, [
          press('fetch', 'Bring me something', () => ask('fetch', q.id), low),
          press('trick', 'Show a trick', () => ask('trick', q.id), low),
        ]),
      ]);
    },
    button(at) {
      dark = at.dark;
      ready();
      /* A paw that is always the same: with the tabs in the sidebar the app draws its title bar once and then keeps it */
      return press('mascot-button', 'Look after the mascots', () => (open && ((open = false), onChange()), tray.toggle()), {
        w: 32,
        h: 28,
        px: 0,
        help: 'Snacks and tricks',
        variant: 'bare',
        children: [ui.box({ w: 18, h: 16, shrink: false }, dots(PAW, 'text-base'))],
      });
    },
    render(at) {
      dark = at.dark;
      broad = at.window.w;
      across = Math.max(340, Math.min(440, Math.round(at.window.w * 0.017) * 20)); // about a third of the window, in steps of 20
      p = menu ? menu.pets.find(x => x.id === see.pet) || menu.pets[0] || null : null;
      ready();
      const off = menu && !menu.settings.on,
        trying = off ? null : tryingOf(),
        body = !menu
          ? [dim('One moment')]
          : !p
            ? first()
            : p.foods
              ? { care, looks, finds, settings, about }[off ? 'settings' : see.tab]()
              : [];
      const card = ui.col(
        {
          role: 'dialog',
          label: 'Pixel mascots',
          w: across,
          h: Math.min(760, at.window.h - 64),
          fill: 'bg-base',
          border: 'border-base',
          radius: 6,
          shadow: 'overlay',
          clip: true,
          onPress: () => {},
          cursor: 'default',
        },
        [
          stage(),
          ...(p && menu.newer && !menu.newer.hid ? [fresh()] : []),
          ...(p ? [who()] : []),
          ...(p && !off ? [tabs()] : []),
          ...(p?.foods && !off && see.tab === 'settings' ? [group()] : []),
          ui.col(
            {
              key: `body ${see.tab} ${see.tab === 'settings' && see.group} ${see.pet}`,
              grow: 1,
              minH: 0,
              w: 'full',
              scrollY: true,
            },
            [
              ui.col(
                {
                  pad: PAD,
                  gap: see.tab === 'settings' ? 14 : 20,
                  ...(see.tab === 'care' || !p ? {} : { pt: see.tab === 'settings' ? 12 : 6 }),
                  w: 'full',
                  shrink: false,
                },
                body.filter(Boolean),
              ),
            ],
          ),
          ...(trying ? [offer(trying)] : []),
        ],
      );
      return ui.frame(
        { key: 'mascot panel', pin: { right: 12, top: 52 }, keys: ['Escape'], onKey: () => ((open = false), look({})) },
        [card],
      );
    },
  };
}
