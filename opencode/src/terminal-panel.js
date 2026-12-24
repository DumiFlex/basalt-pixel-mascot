/* The panel in the terminal: a window of OpenCode's own with the mascot on its stage, and care, outfits, finds and settings
   beside it. For the mouse as well as for the keys: arrows or Tab, Enter, and 1 to 4 for the pages. */
import { BoxRenderable, ScrollBoxRenderable, TextRenderable } from '@opentui/core';
import { createSheet } from './blocks.js';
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
  STAGE = 40, // how wide the stage is
  LOW = 9; // how high its ground is, as in land.js

export function createPanel({ ctx, player, stage, large, setLarge }) {
  const { renderer } = ctx,
    sheet = createSheet(player),
    actor = player.createActor(player.packs.map(player.reuse)),
    see = { tab: 'care', pet: '', rack: 'head', kind: '', finds: 'secrets', trying: null, cue: null, sure: false, at: '' };
  let open = false,
    root = null,
    body = null, // what scrolls
    canvas = null,
    menu = null,
    menuAt = 0,
    drawn = '',
    shown = null, // the picture on the stage
    items = [], // what can be pressed, from the top to the bottom
    land = null,
    p = null;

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
    head = text => say(text, { bold: true }),
    section = (...children) => col(children, { marginBottom: 1 });
  const press = (key, label, run, { on, dim, plain, main } = {}) => {
    const { text, background } = theme(),
      base = main ? background.action.primary.focused : plain ? undefined : on ? background.raised.max : background.raised.high,
      over = main ? base : background.raised.max,
      word = say(label, {
        fg: main ? text.action.primary.focused : on ? text.action.primary.selected : dim ? text.muted : text.base,
        bold: on || main,
        wrapMode: 'none',
      });
    const b = box([word], {
      paddingLeft: 1,
      paddingRight: 1,
      height: 1,
      backgroundColor: see.at === key ? over : base,
      onMouseOver: () => (b.backgroundColor = over),
      onMouseOut: () => (b.backgroundColor = see.at === key ? over : base),
      onMouseUp(e) {
        e.stopPropagation();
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
  const pages = {
    care() {
      const kinds = KINDS.filter(([k]) => menu.scenes.some(s => s[2] === k)),
        kind = kinds.some(([k]) => k === see.kind) ? see.kind : kinds[0]?.[0];
      return [
        section(
          head('Snacks'),
          row(
            p.foods.map(f =>
              press(
                `food-${f.id}`,
                f.price ? `${f.name}, ${coins(f.price)}` : `${f.name} ×${f.left}`,
                () => {
                  if (f.price) return tryOn('foods', f);
                  if (!f.left) return;
                  ask('feed', p.id, f.id);
                  act(...f.play);
                },
                { dim: f.price || !f.left, on: see.trying?.id === f.id },
              ),
            ),
          ),
          say('Finished answers earn more.', { dim: true }),
        ),
        section(
          head(`With ${p.name}`),
          row([
            press('ball', menu.ball ? 'Put the ball away' : 'Play ball', () => (ask('ball', p.id), menu.ball || act('kick'))),
            press('fetch', 'Bring me something', () => ask('fetch', p.id)),
            press('trick', 'Show a trick', () => (ask('trick', p.id), act('moment'))),
            ...p.acts.map(([id, name, play]) => press(`act-${id}`, name, () => (ask('act', p.id, id), act(play)))),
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
            list.map(x =>
              press(
                `${type}-${x.id}`,
                x.price ? `${x.name}, ${coins(x.price)}` : x.name,
                () => {
                  if (x.price) return tryOn(type, x);
                  ask(type === 'wear' ? 'put' : 'colour', p.id, x.id);
                  look({ trying: null });
                },
                { dim: x.price, on: see.trying ? see.trying.id === x.id : x.on },
              ),
            ),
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
                  ? section(
                      row([
                        say(x.name, { bold: true }),
                        !x.always &&
                          press(
                            `secret-${x.id}`,
                            'Play',
                            () => (ask('secret', p.id, x.id), x.drawn && act(x.id, { wear: x.wear })),
                          ),
                        press(`mute-${x.id}`, x.off ? 'By itself: off' : 'By itself: on', () => ask('mute', p.id, x.id, !x.off), {
                          dim: true,
                          plain: true,
                        }),
                      ]),
                      say(x.hint, { dim: true }),
                    )
                  : say(`?  ${x.hint}${x.level ? `, from level ${x.level}` : ''}`, { dim: true }),
              )
          : [...p.badges]
              .sort((a, b) => !!b.got - !!a.got || b.n / b.of - a.n / a.of)
              .map(a =>
                say(`${a.got ? '✓' : '·'}  ${a.name}: ${a.how}${a.got || a.of < 2 ? '' : ` (${a.n} of ${a.of})`}`, {
                  dim: !a.got,
                }),
              )),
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
          row([
            ...menu.pets.map(x =>
              press(
                `out-${x.id}`,
                x.name,
                () =>
                  menu.pets.length > 1 &&
                  set(
                    'pets',
                    v.pets.filter(y => y !== x.id),
                  ),
                { on: true },
              ),
            ),
            ...menu.others.map(x => {
              const free = x.met || v.unlocked;
              return press(
                `in-${x.id}`,
                free ? x.name : `${x.name}, ${menu.roomPrice ? coins(menu.roomPrice) : 'can move in'}`,
                () => (free ? set('pets', [...v.pets, x.id]) : ask('choose', x.id)),
                {
                  dim: true,
                },
              );
            }),
          ]),
        ),
        section(
          say('Size'),
          choice(
            'size',
            [
              ['small', 'Small'],
              ['large', 'Large'],
            ],
            large() ? 'large' : 'small',
            k => setLarge(k === 'large'),
          ),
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
    section(head('Who moves in first?'), say('The others follow later, once you know each other better.', { dim: true })),
    ...menu.others.map(x =>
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
  const high = () => Math.max(12, Math.min(26, renderer.height - 6)),
    wide = () => renderer.width >= 84;
  const build = () => {
    const top = body && !body.isDestroyed ? body.scrollTop : 0,
      same = drawn && see.page === `${see.tab} ${see.pet}`;
    see.page = `${see.tab} ${see.pet}`;
    for (const c of root.getChildren()) c.destroyRecursively();
    items = [];
    const x = trying();
    canvas = wide()
      ? new BoxRenderable(renderer, {
          width: STAGE,
          height: high(),
          flexShrink: 0,
          renderAfter: buf => paint(buf),
          onMouseUp(e) {
            e.stopPropagation();
            if (p) (actor.tap(), ask('hello', p.id));
          },
        })
      : null;
    body = new ScrollBoxRenderable(renderer, {
      flexGrow: 1,
      flexShrink: 1,
      scrollY: true,
      contentOptions: { flexDirection: 'column', paddingRight: 1 },
    });
    const pagesBar = p && [
      menu.pets.length > 1 &&
        choice(
          'pet',
          menu.pets.map(q => [q.id, q.name]),
          p.id,
          id => look({ pet: id, trying: null }),
        ),
      row(
        PAGES.map(([id, name], i) =>
          press(`tab-${id}`, `${i + 1} ${name}`, () => look({ tab: id, trying: null, sure: false }), {
            on: see.tab === id,
            plain: true,
          }),
        ),
        { marginTop: 1, marginBottom: 1 },
      ),
    ];
    for (const c of !menu ? [say('One moment')] : !p ? first() : p.foods ? pages[see.tab]() : []) if (c) body.add(c);
    root.add(
      row(
        [
          canvas,
          col(
            [
              !canvas && p && say(`${p.name}, level ${p.level || 1}, ${coins(menu.coins)}`, { bold: true }),
              ...(pagesBar || []),
              body,
              x && offer(x),
            ],
            { flexGrow: 1, flexShrink: 1, height: high() },
          ),
        ],
        { flexWrap: 'no-wrap', columnGap: 2, height: high() },
      ),
    );
    if (same) queueMicrotask(() => body.isDestroyed || (body.scrollTop = top));
  };
  /* the stage, in half blocks */
  const paint = buf => {
    const w = STAGE,
      h = high(),
      dark = ctx.themeMode !== 'light',
      way = `${h} ${dark}`;
    if (land?.way !== way) land = { way, pic: player.landscape(w, h * 2, dark, new Date()) };
    sheet.clear(w, h);
    sheet.stamp(land.pic, 0, 0);
    if (shown) {
      const { pack, px } = shown;
      sheet.stamp({ w: pack.W, px }, Math.round(w / 2 - pack.feet.x), h * 2 - LOW + 5 - pack.feet.y);
    }
    const [cell, text] = painter(buf, canvas.x, canvas.y);
    sheet.show(cell, text);
    const white = 0xffffffff,
      ink = 0xff2b1317;
    if (p) {
      text(1, 1, ` ${p.name} `, white, ink, true);
      text(1, 2, ` Level ${p.level || 1} ${'▰'.repeat(Math.round((p.part || 0) * 6)).padEnd(6, '▱')} `, white, ink);
      const c = ` ${coins(menu.coins)} `;
      text(w - c.length - 1, 1, c, 0xff4dc0ff, ink, true);
    }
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
        looks = JSON.stringify([menu, large(), rest, renderer.width, renderer.height, ctx.themeMode]);
      if (looks !== drawn) {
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
