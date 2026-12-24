/* The panel in the desktop app: a card at the right of the window, with a stage and the mascot on it, and under it care,
   outfits, finds and settings. It is the "Stage" look of the DSH plugin (plugin/src), out of what OpenCode draws.

   createPanel({ ui, shelf, ask, onChange })
     open, toggle(tab, pet), render({ dark, window })
     actor(), wants(), hear(answer)   what goes over to the server with a beat, and what came back (wire.js) */
const PAD = 16,
  STAGE = 184, // how high the stage is, in px
  CELL = 3, // how large a drawn pixel of the landscape is
  LOW = 9 * CELL, // how high its ground is, as in land.js
  INK = '#17132b';
const TABS = ['care', 'looks', 'finds', 'settings'],
  RACKS = ['head', 'neck', 'hand', 'full', 'colours'],
  KINDS = ['games', 'cosy', 'pranks', 'yours'],
  GROWS = { small: 0.5, compact: 0.75, medium: 1, large: 1.5, huge: 2 };
const NAMES = {
  care: 'Care',
  looks: 'Outfits',
  finds: 'Finds',
  settings: 'Settings',
  games: 'Games',
  cosy: 'Cosy',
  pranks: 'Pranks',
  yours: 'Your own',
  size: { small: 'Tiny', compact: 'Small', medium: 'Medium', large: 'Large', huge: 'Huge' },
  wander: { none: 'Stay put', little: 'A little', some: 'Some', lots: 'Everywhere' },
  side: { auto: 'Automatic', left: 'Left', middle: 'Middle', right: 'Right' },
  surprises: { never: 'Never', rarely: 'Rarely', sometimes: 'Sometimes', often: 'Often' },
  quiet: { off: 'Off', calm: 'Sit still', peek: 'Only peek', hidden: 'Hide' },
};

export function createPanel({ ui, shelf, ask, onChange }) {
  let across = 440; // how wide it is, in px
  let open = false,
    menu = null,
    onStage = null,
    wear = null, // what the one on the stage has on
    none = new Set(), // pictures there are none of
    sizes = new Map(), // and how large the others are
    missing = [];
  /* what is open and picked */
  const see = { pet: '', tab: 'care', rack: 'head', kind: '', finds: 'secrets', trying: null, cue: null, page: 0, sure: false };
  const look = change => {
    Object.assign(see, change);
    onChange();
  };
  const act = (what, opts) => look({ cue: [(see.cue?.[0] || 0) + 1, what, opts || {}] });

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
    if (!none.has(name)) missing.push(name);
    return false;
  };
  const drawn = (name, f) => {
    if (!has(name)) return null;
    name = `${Math.max(1, Math.min(8, Math.ceil(f * 2)))}:${name}`;
    if (shelf.has(name)) return shelf.still(name);
    missing.push(name);
    return null;
  };
  /* as large as fits into w by h, in whole or half steps */
  const fitOf = (name, w, h) => {
    if (!has(name)) return Infinity;
    const f = Math.min(w / sizes.get(name)[0], h / sizes.get(name)[1]);
    return f < 1 ? f : Math.floor(f * 2) / 2;
  };
  const pic = (name, w, h, k = 0) => {
    let inside = null;
    if (has(name)) {
      const [a, b] = sizes.get(name),
        f = Math.min(k || Infinity, fitOf(name, w, h)),
        image = drawn(name, f);
      if (image != null) inside = ui.image({ image, w: a * f, h: b * f, fit: 'fill' });
    }
    return ui.box({ w, h, align: 'end', justify: 'center', shrink: false }, inside ? [inside] : []);
  };
  /* words in the pixel font. They are pictures, so there is a plain text until they are here */
  const pixels = (text, k, colour, edge = '-', more) => {
    const name = `text ${colour} ${edge} ${text}`,
      image = drawn(name, k),
      [w, h] = sizes.get(name) || [];
    return image != null
      ? ui.image({ image, w: w * k, h: h * k, fit: 'fill', label: text, ...more })
      : say(text, { weight: 'bold', ...more });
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
        px: variant === 'link' ? 0 : 12,
        gap: 6,
        align: 'center',
        justify: 'center',
        shrink: false,
        radius: 4,
        cursor: 'pointer',
        ...(variant === 'primary'
          ? { fill: 'accent' }
          : variant === 'on'
            ? { fill: 'text-strong' }
            : variant === 'link'
              ? {}
              : { fill: 'surface-1', hover: 'surface-2' }),
        onPress: run,
        ...more,
      },
      children || [
        say(text, {
          noWrap: true,
          weight: variant === 'soft' ? 'regular' : 'medium',
          color: variant === 'primary' ? '#ffffff' : variant === 'on' ? 'bg-base' : variant === 'link' ? 'accent' : 'text-strong',
        }),
      ],
    );
  const chips = (id, list, now, pick) =>
    row(
      list.map(([k, name]) => press(`${id}-${k}`, name, () => pick(k), { variant: k === now ? 'on' : 'soft', h: 30 })),
      { wrap: true, gap: 6 },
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
        hover: on ? 'accent-subtle' : 'surface-2',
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
  const ICON = {
    close: ['#.....#', '.#...#.', '..#.#..', '...#...', '..#.#..', '.#...#.', '#.....#'],
    sound: ['...#...', '..##..#', '####.#.', '####.#.', '####.#.', '..##..#', '...#...'],
    mute: ['...#...', '..##...', '####.#.', '####..#', '####.#.', '..##...', '...#...'],
    moon: ['..###..', '.##....', '##.....', '##.....', '##....#', '.#####.', '..###..'],
  };
  const icon = (key, name, label, run) =>
    ui.box(
      {
        key,
        role: 'button',
        label,
        help: label,
        w: 32,
        h: 32,
        radius: 4,
        fill: `${INK}b0`,
        hover: INK,
        cursor: 'pointer',
        onPress: run,
      },
      ICON[name].flatMap((l, y) =>
        [...l]
          .map(
            (c, x) =>
              c === '#' && ui.box({ key: `${x} ${y}`, pin: { left: 9 + x * 2, top: 9 + y * 2 }, w: 2, h: 2, fill: '#ffffff' }),
          )
          .filter(Boolean),
      ),
    );

  /* ---- the stage ---- */
  const stage = () => {
    const w = Math.ceil(across / CELL),
      h = Math.ceil(STAGE / CELL),
      land = `land ${w} ${h} ${dark ? 'dark' : 'light'}`,
      image = drawn(land, CELL);
    const l = [ui.box({ key: 'sky', pin: { left: 0, top: 0 }, w: across, h: STAGE, fill: dark ? '#251f49' : '#a3d0ef' })];
    if (image != null) l.push(ui.image({ key: 'land', image, pin: { left: 0, top: 0 }, w: w * CELL, h: h * CELL, fit: 'fill' }));
    if (p && onStage) {
      const [n, W, H, fx, fy] = onStage,
        s = 3,
        [image] = shelf.show('actor', n) || [];
      if (image != null)
        l.push(
          ui.box({ key: 'shadow', pin: { left: across / 2 - 27, top: STAGE - LOW + 9 }, w: 54, h: 6, fill: '#00000033' }),
          ui.image({
            key: 'actor',
            image,
            pin: { left: Math.round(across / 2 - fx * s), top: STAGE - LOW + 14 - fy * s },
            w: W * s,
            h: H * s,
            fit: 'fill',
          }),
          ui.box({
            key: 'tap',
            role: 'button',
            label: `Say hello to ${p.name}`,
            pin: { left: across / 2 - 60, top: 48 },
            w: 120,
            h: STAGE - 56,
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
              pixels(p.name, 2, '#ffffff', INK),
              ui.box({ w: 108, h: 8, fill: `${INK}99` }, [ui.box({ w: Math.round(108 * (p.part || 0)), h: 6, fill: '#ffc04d' })]),
              p.level && pixels(`Level ${p.level}`, 1.25, '#ffffff', INK),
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
            icon('moon', 'moon', menu.settings.quiet === 'off' ? 'Let them sit still' : 'Let them walk again', () =>
              ask('set', { quiet: menu.settings.quiet === 'off' ? 'calm' : 'off' }),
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
            hover: 'surface-1',
            ...(x === p ? { fill: 'accent-subtle' } : {}),
            onPress: () => look({ pet: x.id, trying: null, page: 0 }),
          },
          [
            pic(looksOf(x), 44, 42),
            x === p && ui.box({ key: 'edge', pin: { left: 0, right: 0, bottom: 0 }, h: 3, fill: 'accent' }),
          ].filter(Boolean),
        ),
      ),
      ...(menu.others.length
        ? [press('more', '+', () => look({ tab: 'settings', page: 0 }), { w: 34, h: 50, px: 0, fill: undefined })]
        : []),
    ]);
  const tabs = () =>
    ui.col({ key: 'tabs', w: across, shrink: false, pt: 10 }, [
      ui.row(
        { px: PAD, gap: 18 },
        TABS.map(id =>
          ui.col(
            {
              key: id,
              role: 'tab',
              label: NAMES[id],
              cursor: 'pointer',
              gap: 5,
              onPress: () => look({ tab: id, trying: null, page: 0, sure: false }),
            },
            [
              pixels(NAMES[id], 1.5, see.tab === id ? (dark ? '#ffffff' : '#111111') : dark ? '#a0a0a0' : '#6a6a6a'),
              ui.box({ w: 'full', h: 3, fill: see.tab === id ? 'accent' : 'bg-base' }),
            ],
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
      press('not-now', see.trying.type === 'foods' ? 'Not now' : 'Take off', () => look({ trying: null }), { fill: 'surface-2' }),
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
        chips(
          'page',
          Array.from({ length: n }, (_, i) => [i, `${i * most + 1} to ${Math.min(list.length, (i + 1) * most)}`]),
          at,
          i => look({ page: i }),
        ),
    ];
  };

  /* ---- the pages ---- */
  const care = () => {
    const kinds = KINDS.filter(k => menu.scenes.some(s => s[2] === k)),
      kind = kinds.includes(see.kind) ? see.kind : kinds[0];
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
                  ask('feed', p.id, f.id);
                  act(...f.play);
                },
                [
                  pic(`thing ${p.id} ${f.id}`, 40, 32),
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
        heading(`With ${p.name}`),
        row(
          [
            press('fetch', 'Bring me something', () => ask('fetch', p.id)),
            press('trick', 'Show a trick', () => (ask('trick', p.id), act('moment'))),
            ...p.acts.map(([id, name, play]) => press(`act-${id}`, name, () => (ask('act', p.id, id), act(play)))),
            /* last, so nothing moves when it says something else */
            press('ball', menu.ball ? 'Stop ball' : 'Play ball', () => (ask('ball', p.id), menu.ball || act('kick'))),
          ],
          { wrap: true },
        ),
        dim(p.mood),
      ]),
      kinds.length &&
        col([
          row(
            [
              heading('All together'),
              press(
                'any',
                'Surprise me',
                () => ask('scene', menu.scenes[Math.floor(Math.random() * menu.scenes.length)][0], p.id),
                { variant: 'link', h: 24 },
              ),
            ],
            { justify: 'between', w: 'full' },
          ),
          chips(
            'kind',
            kinds.map(k => [k, NAMES[k]]),
            kind,
            k => look({ kind: k }),
          ),
          row(
            menu.scenes.filter(s => s[2] === kind).map(([id, name]) => press(`scene-${id}`, name, () => ask('scene', id, p.id))),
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
      chips(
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
                pic(nameOf(x), 88, 76, Number.isFinite(k) ? k : 0),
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
      chips(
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
                            press(
                              'play',
                              'Play',
                              () => (ask('secret', p.id, x.id), x.drawn ? act(x.id, { wear: x.wear }) : onChange()),
                              { variant: 'link', h: 20 },
                            ),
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
    const choice = (k, name) =>
      col(
        [
          say(name, { weight: 'medium' }),
          chips(
            k,
            menu.choices[k].map(x => [x, NAMES[k]?.[x] || String(x)]),
            v[k],
            x => set(k, x),
          ),
        ],
        { gap: 6, key: k },
      );
    const tick = (k, name) =>
      ui.row({ key: k, justify: 'between', align: 'center', w: 'full', h: 28 }, [
        say(name),
        ui.switch({ checked: !!v[k], label: name, onChange: () => set(k, !v[k]) }),
      ]);
    return [
      col([
        heading('Who is here'),
        dim('Click one to let it in or send it out for a while.'),
        cards(
          [
            ...menu.all.map(id => wide => {
              const here = menu.pets.find(x => x.id === id),
                x = here || menu.others.find(q => q.id === id),
                free = here || x.met || v.unlocked;
              return card(
                `who-${id}`,
                here ? `${x.name} is here` : `Let ${x.name} in`,
                () => {
                  if (!free) ask('choose', id);
                  else if (!here) set('pets', [...v.pets, id]);
                  else if (menu.pets.length > 1)
                    set(
                      'pets',
                      v.pets.filter(y => y !== id),
                    );
                },
                [
                  pic(looksOf(x), 72, 60),
                  small(x.name),
                  here ? dim('Here') : free ? dim('Out') : menu.roomPrice ? price(menu.roomPrice) : dim('Can move in'),
                ],
                { wide, h: 118, on: !!here },
              );
            }),
          ],
          4,
        ),
      ]),
      col([
        heading('Size'),
        cards(
          menu.choices.size.map(
            x => wide =>
              card(
                `size-${x}`,
                NAMES.size[x],
                () => set('size', x),
                [
                  pic(looksOf(p), wide - 10, 76, (GROWS[x] / 2) * Math.min(3, fitOf(looksOf(p), wide - 10, 76))),
                  small(NAMES.size[x]),
                ],
                { wide, h: 116, on: v.size === x },
              ),
          ),
          5,
        ),
      ]),
      col(
        [
          heading('Moving about'),
          choice('wander', 'How much they wander'),
          choice('side', 'Home side'),
          row([press('home', 'Everybody back home', () => ask('home')), dim('After you dragged them around')]),
        ],
        { gap: 12 },
      ),
      col([heading('Sounds'), tick('sound', 'Let them make sounds')], { gap: 6 }),
      col(
        [
          heading('Behaviour'),
          choice('surprises', 'Secrets happen'),
          choice('quiet', 'Quiet mode'),
          col([tick('bubbles', 'Speech bubbles'), tick('eyes', 'Look at the pointer')], { gap: 2 }),
        ],
        { gap: 12 },
      ),
      col(
        [
          heading('Snacks and seasons'),
          tick('season', 'Dress for the season'),
          tick('snacks', 'Earn snacks'),
          tick('hunger', 'Get peckish now and then'),
          tick('unlocked', 'Open everything now'),
        ],
        { gap: 4 },
      ),
      row(
        see.sure
          ? [
              dim(`${p.name} forgets everything. Really?`, { grow: 1 }),
              press('no', 'No', () => look({ sure: false })),
              press('yes', 'Start over', () => (ask('restart', p.id), look({ sure: false, tab: 'care' })), {
                variant: 'primary',
              }),
            ]
          : [press('over', `Start over with ${p.name}`, () => look({ sure: true }))],
      ),
      dim('Cobble is a fan-made mascot based on Basalt, Brick on Claude and Nimbo on ChatGPT. Not affiliated with any of them.'),
    ];
  };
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

  return {
    get open() {
      return open;
    },
    toggle(tab, pet) {
      open = tab ? true : !open;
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
    wants: () => missing.slice(0, 40),
    hear(x) {
      if (x.fresh) none.clear();
      if (x.menu) menu = x.menu;
      if (x.actor) onStage = x.actor;
      for (const name in x.named || {}) {
        const p = x.named[name];
        if (!p) none.add(name);
        else if (p[2]) shelf.take({ [name]: p });
        else sizes.set(name, p);
      }
      if (x.open) this.toggle(x.open[1], x.open[0]);
    },
    render(at) {
      dark = at.dark;
      across = Math.max(340, Math.min(440, Math.round(at.window.w * 0.017) * 20)); // about a third of the window, in steps of 20
      missing = [];
      p = menu ? menu.pets.find(x => x.id === see.pet) || menu.pets[0] || null : null;
      const trying = tryingOf(),
        body = !menu ? [dim('One moment')] : !p ? first() : p.foods ? { care, looks, finds, settings }[see.tab]() : [];
      return ui.col(
        {
          key: 'mascot panel',
          role: 'dialog',
          label: 'Pixel mascots',
          pin: { right: 12, top: 52 },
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
          ...(p ? [who()] : []),
          ...(p ? [tabs()] : []),
          ui.col({ key: `body ${see.tab} ${see.pet}`, grow: 1, minH: 0, w: 'full', scrollY: true }, [
            ui.col({ pad: PAD, gap: 20, w: 'full', shrink: false }, body.filter(Boolean)),
          ]),
          ...(trying ? [offer(trying)] : []),
        ],
      );
    },
  };
}
