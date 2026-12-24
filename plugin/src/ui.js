/* The panel and the settings card. Both read the same store, so they always agree. */
import { paint } from '../../player/animator.js';
import { achievementsOf, secretsOf } from '../../player/book.js';
import { coinIcon } from '../../player/coin.js';
import { icon } from '../../player/icons.js';
import { speaker } from '../../player/speaker.js';
import {
  CHOICES,
  MAX_HELPERS,
  MAX_LEVEL,
  MAX_THINGS,
  MAX_VOLUME,
  coloured,
  has,
  hungry,
  levelOf,
  progress,
  bought,
  onShow,
  priceOf,
  rarityOf,
  RARITY,
  byRarity,
} from '../../player/rules.js';
import { say } from './words.js';

const GUIDE = 'https://dumiflex.github.io/pixel-mascots/make.html';
const CREDITS = 'https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md';
const TABS = ['care', 'finds', 'looks', 'settings'];
export function createUi(React, store, marks, start) {
  const h = React.createElement,
    t = say;
  const useStore = () => {
    const [, set] = React.useState(0);
    React.useEffect(() => store.subscribe(() => set(n => n + 1)), []);
    return store;
  };

  function Pic({ data, max }) {
    const ref = React.useRef(null);
    React.useEffect(() => {
      paint(ref.current, data.w, data.h, data.px);
    }, [data]);
    const k = Math.max(1, Math.floor((max / Math.max(data.w, data.h)) * 2) / 2);
    return h('canvas', { ref, className: 'pxm-pic', 'aria-hidden': true, style: { width: data.w * k, height: data.h * k } });
  }

  /* a still of a mascot, cut to its body */
  function Portrait({ pack, anim, wear, colour, size = 64 }) {
    const data = React.useMemo(() => {
      const id = anim || pack.states.idle[0],
        o = pack.dress(wear, colour),
        f = Math.floor(pack.total(id) * 0.55),
        full = pack.draw(id, f, o);
      const w = Math.min(pack.W, pack.body.w + 22),
        tall = Math.min(pack.feet.y + 2, pack.body.h + 22),
        x0 = Math.max(0, Math.min(pack.W - w, Math.round(pack.feet.x - w / 2))),
        y0 = pack.feet.y + 2 - tall,
        px = [];
      for (let y = 0; y < tall; y++) for (let x = 0; x < w; x++) px.push(full[(y + y0) * pack.W + x + x0]);
      return { w, h: tall, px };
    }, [pack, anim, wear, colour]);
    return h(Pic, { data, max: size });
  }

  function Thing({ pack, id }) {
    const data = React.useMemo(() => pack.thing(id, 0), [pack, id]);
    return h(Pic, { data, max: 40 });
  }

  /* how rare it is, in the colour of that */
  const Tier = ({ thing }) => {
    const r = rarityOf(thing),
      { colour, ink } = RARITY[r];
    return h('span', { className: 'pxm-tier', style: { background: colour, color: ink } }, t(`rarity_${r}`));
  };
  const Coins = ({ n }) => h('span', { className: 'pxm-price' }, h('img', { src: coinIcon, alt: '', width: 16, height: 16 }), n);
  /* What is under something you don't have yet: the price, or what is still missing, and when it comes for free */
  const Price = ({ thing, sure }) => {
    const s = useStore(),
      n = priceOf(thing);
    return h(
      React.Fragment,
      null,
      sure ? h('span', { className: 'pxm-price pxm-sure' }, t('buySure'), h(Coins, { n })) : h(Coins, { n }),
      thing.season && h('small', null, t(`free_${thing.season}`)),
      !sure && n > s.coins && h('small', null, t('short', { n: n - s.coins })),
    );
  };
  /* The first click asks, the second one buys. Somewhere else, and it has forgotten */
  function useShop(pack, kind, then) {
    const s = useStore(),
      [ask, setAsk] = React.useState(null);
    return x => {
      const open = bought(kind, x, s.save.pets[pack.id], s.settings);
      if (open) return { open };
      const key = `${kind}:${x.id}`,
        sure = ask === key;
      return {
        open,
        price: h(Price, { thing: x, sure }),
        props: {
          disabled: !s.writable || priceOf(x) > s.coins,
          'aria-label': `${t('buyFor', { name: x.name, n: priceOf(x) })}${sure ? `. ${t('buySure')}` : ''}`,
          onBlur: () => setAsk(null),
          onClick: () => {
            if (!sure) return setAsk(key);
            setAsk(null);
            if (s.buy(pack.id, kind, x.id)) then?.(x);
          },
        },
      };
    };
  }

  /* moving, so you see who they are before you choose */
  function Alive({ pack, anim, size }) {
    const [f, set] = React.useState(0),
      id = pack.states[anim]?.[0] || (pack.anims[anim] ? anim : pack.states.idle[0]),
      still = React.useMemo(() => matchMedia('(prefers-reduced-motion: reduce)').matches, []);
    React.useEffect(() => {
      if (still) return undefined;
      const go = setInterval(() => set(n => n + 1), 1000 / pack.fps(id));
      return () => clearInterval(go);
    }, [pack, id]);
    const data = React.useMemo(() => {
      const w = Math.min(pack.W, pack.body.w + 34),
        tall = Math.min(pack.feet.y + 3, pack.body.h + 26),
        x0 = Math.max(0, Math.min(pack.W - w, Math.round(pack.feet.x - w / 2))),
        y0 = pack.feet.y + 3 - tall,
        full = pack.draw(id, f % pack.total(id), { ...pack.dress(pack.wear[0].id, pack.colours[0]?.id), cycles: 1e6 }),
        px = [];
      for (let y = 0; y < tall; y++) for (let x = 0; x < w; x++) px.push(full[(y + y0) * pack.W + x + x0]);
      return { w, h: tall, px };
    }, [pack, id, f]);
    return h(Pic, { data, max: size });
  }
  /* who moves in: the first one, or one more */
  function Choose({ size = 84, coins = false }) {
    const s = useStore(),
      [on, setOn] = React.useState(null);
    if (coins ? !s.roomPrice : !s.room) return null;
    const first = !s.met.length,
      word = first ? 'first' : coins ? 'sooner' : 'more';
    return h(
      'section',
      { className: 'pxm-choose' },
      h('h3', null, t(word)),
      h('p', { style: { marginBottom: 10 } }, t(`${word}Help`, s.next)),
      h(
        'div',
        { className: 'pxm-grid' },
        s.packs
          .filter(p => !s.met.includes(p.id))
          .map(p =>
            h(
              'button',
              {
                key: p.id,
                type: 'button',
                className: 'pxm-card',
                disabled: !s.writable || s.roomPrice > s.coins,
                'aria-label': s.roomPrice ? t('buyFor', { name: p.name, n: s.roomPrice }) : t('take', { name: p.name }),
                onClick: () => s.choose(p.id),
                onMouseEnter: () => setOn(p.id),
                onMouseLeave: () => setOn(null),
                onFocus: () => setOn(p.id),
                onBlur: () => setOn(null),
              },
              h(Alive, { pack: p, anim: on === p.id ? 'party' : 'idle', size }),
              h('b', null, p.name),
              h('small', null, p.about),
              s.roomPrice > 0 && h(Coins, { n: s.roomPrice }),
              s.roomPrice > s.coins && h('small', null, t('short', { n: s.roomPrice - s.coins })),
            ),
          ),
      ),
    );
  }

  /* what is wrong with a file, and where in it */
  const Problems = ({ list }) =>
    h(
      React.Fragment,
      null,
      h(
        'ul',
        { className: 'pxm-problems' },
        list.slice(0, 8).map((p, i) => h('li', { key: i }, p.at && h('code', null, p.at), p.at && ' ', p.text)),
      ),
      list.length > 8 && h('p', null, t('ownMore', { n: list.length - 8 })),
    );
  const SHOW = ['idle', 'walk', 'writing', 'waiting', 'done', 'failed', 'asleep', 'party'];
  /* mascots people add themselves: what is here, and a place to drop a new one */
  function Own({ off }) {
    const s = useStore(),
      shelf = s.shelf,
      [found, setFound] = React.useState(null),
      [busy, setBusy] = React.useState(false),
      [why, setWhy] = React.useState(''),
      [anim, setAnim] = React.useState('idle'),
      [over, setOver] = React.useState(false),
      [ask, setAsk] = React.useState(null),
      input = React.useRef(null),
      add = React.useRef(null),
      alive = React.useRef(true);
    React.useEffect(() => {
      alive.current = true;
      return () => {
        alive.current = false;
      };
    }, []);
    if (!shelf) return null;
    const doing = async fn => {
      setBusy(true);
      setWhy('');
      try {
        const r = await fn();
        if (alive.current) setFound(r || null);
      } catch (e) {
        if (alive.current) setWhy(t('ownFull', { why: e.message }));
      }
      if (alive.current) setBusy(false);
    };
    const look = files => {
      if (!files.length || busy || off) return;
      setAnim('idle');
      doing(() => shelf.look(files));
    };
    const save = id => {
      const a = Object.assign(document.createElement('a'), {
        href: URL.createObjectURL(new Blob([shelf.bytes(id)], { type: 'application/zip' })),
        download: `${id}.mascot`,
      });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    };
    const drag = on => e => {
      if (![...(e.dataTransfer?.types || [])].includes('Files')) return;
      /* DSH takes files dropped anywhere as attachments */
      e.preventDefault();
      e.stopPropagation();
      setOver(on && !off);
    };
    const list = s.packs.filter(p => p.custom),
      p = found?.pack,
      errors = found?.problems.filter(x => x.level === 'error') || [],
      tips = found?.problems.filter(x => x.level !== 'error') || [],
      extras =
        p &&
        ['wear', 'things', 'foods', 'secrets', 'scenes', 'acts'].filter(
          k => found.mascot[{ wear: 'outfits', scenes: 'together', acts: 'tricks' }[k] || k]?.length,
        ),
      done = () => {
        setFound(null);
        setWhy('');
        add.current?.focus();
      };
    return h(
      'section',
      { className: 'pxm-own' },
      h('h3', null, t('sOwn')),
      h('p', null, t('ownHelp'), ' ', h('a', { href: GUIDE, target: '_blank', rel: 'noreferrer' }, t('ownGuide'))),
      list.map(x =>
        h(
          'div',
          { key: x.id, className: 'pxm-mine' },
          h(Portrait, { pack: x, wear: 'plain', colour: 'own', size: 44 }),
          h('span', null, h('b', null, s.nameOf(x.id)), x.by && h('small', null, t('ownBy', { name: x.by }))),
          ask === x.id
            ? h(
                'div',
                { className: 'pxm-sure-row', role: 'alertdialog', 'aria-label': t('ownOutOf', { name: s.nameOf(x.id) }) },
                h('div', null, t('ownSure', { name: s.nameOf(x.id) })),
                h(
                  'div',
                  { className: 'pxm-row' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'pxm-risk',
                      onClick: () => {
                        setAsk(null);
                        doing(() => shelf.remove(x.id));
                      },
                    },
                    t('ownYes'),
                  ),
                  h('button', { type: 'button', autoFocus: true, onClick: () => setAsk(null) }, t('ownKeep')),
                ),
              )
            : h(
                'div',
                { className: 'pxm-row' },
                h(
                  'button',
                  { type: 'button', 'aria-label': t('ownSaveOf', { name: s.nameOf(x.id) }), onClick: () => save(x.id) },
                  t('ownSave'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    disabled: off || busy,
                    'aria-label': t('ownOutOf', { name: s.nameOf(x.id) }),
                    onClick: () => setAsk(x.id),
                  },
                  t('ownOut'),
                ),
              ),
        ),
      ),
      list.length > 0 && shelf.ready && !shelf.shared && h('p', null, t('ownHere')),
      shelf.broken.map(x =>
        h(
          'div',
          { key: x.file, className: 'pxm-found' },
          h('b', null, t('ownBroken', { file: x.file })),
          h(Problems, { list: x.problems }),
          h(
            'div',
            { className: 'pxm-row' },
            h('button', { type: 'button', disabled: off, onClick: () => shelf.drop(x.file) }, t('ownOut')),
          ),
        ),
      ),
      h(
        'div',
        {
          className: `pxm-drop${over ? ' pxm-over' : ''}`,
          onDragEnter: drag(true),
          onDragOver: drag(true),
          onDragLeave: e => !e.currentTarget.contains(e.relatedTarget) && setOver(false),
          onDrop: e => {
            drag(false)(e);
            look([...e.dataTransfer.files]);
          },
        },
        found
          ? h(
              'div',
              { className: 'pxm-found', role: 'group', 'aria-label': p ? p.name : t('ownBad') },
              p
                ? h(
                    React.Fragment,
                    null,
                    h(
                      'div',
                      { className: 'pxm-meet' },
                      h('div', { className: 'pxm-stage' }, h(Alive, { pack: p, anim, size: 150 })),
                      h(
                        'div',
                        null,
                        h('b', null, p.name),
                        p.by && h('small', null, t('ownBy', { name: p.by })),
                        found.from !== 'mascot' && h('small', null, t(`ownFrom_${found.from}`)),
                        p.about && h('p', null, p.about),
                        h('p', null, t(p.drawn.length === 1 ? 'ownHasOne' : 'ownHas', { n: p.drawn.length })),
                        extras.length > 0 && h('p', null, t('ownExtras', { list: extras.map(k => t(`ownN_${k}`)).join(', ') })),
                      ),
                    ),
                    h(
                      'div',
                      { className: 'pxm-row', role: 'group', 'aria-label': t('ownShow') },
                      SHOW.map(k =>
                        h(
                          'button',
                          { key: k, type: 'button', 'aria-pressed': anim === k, onClick: () => setAnim(k) },
                          t(`ownShow_${k}`),
                        ),
                      ),
                    ),
                    tips.length > 0 && h('div', null, t('ownTips'), h(Problems, { list: tips })),
                    found.old && h('p', null, t('ownInsteadHelp', { name: s.nameOf(p.id) })),
                    h(
                      'div',
                      { className: 'pxm-row' },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'pxm-go',
                          autoFocus: true,
                          disabled: busy,
                          onClick: () => doing(() => shelf.keep(found)),
                        },
                        found.old ? t('ownInstead', { name: s.nameOf(p.id) }) : t('ownIn', { name: p.name }),
                      ),
                      h('button', { type: 'button', onClick: done }, t('ownNo')),
                    ),
                  )
                : h(
                    React.Fragment,
                    null,
                    h('b', null, t('ownBad')),
                    h('p', null, t('ownBadHelp')),
                    h(Problems, { list: errors }),
                    h(
                      'div',
                      { className: 'pxm-row' },
                      h('button', { type: 'button', onClick: () => input.current.click() }, t('ownAdd')),
                      h('button', { type: 'button', autoFocus: true, onClick: done }, t('close')),
                    ),
                  ),
            )
          : h(
              React.Fragment,
              null,
              h('button', { ref: add, type: 'button', disabled: off || busy, onClick: () => input.current.click() }, t('ownAdd')),
              h('small', { className: 'pxm-tip' }, t(busy ? 'ownLooking' : 'ownDrop')),
            ),
        why && h('p', { role: 'alert' }, why),
        h('input', {
          ref: input,
          type: 'file',
          hidden: true,
          multiple: true,
          accept: '.mascot,.zip,.json,.png,.webp',
          onChange: e => {
            const l = [...e.target.files];
            e.target.value = '';
            look(l);
          },
        }),
      ),
    );
  }

  /* who it gets along with, and who not */
  function Ties({ pack }) {
    const s = useStore(),
      l = s.settings.pets.filter(id => id !== pack.id).map(id => [id, s.world.together.tie(pack.id, id)]),
      names = kind =>
        l
          .filter(x => x[1] === kind)
          .map(([id]) => s.save.pets[id].name || s.packs.find(p => p.id === id).name)
          .join(', ');
    return h(
      'p',
      { style: { marginTop: 8 } },
      [
        names('friends') && t('friendsWith', { names: names('friends') }),
        names('rivals') && t('rivalsWith', { names: names('rivals') }),
        !l.some(x => x[1]) && t('noTies'),
      ]
        .filter(Boolean)
        .join(' '),
    );
  }

  function Care({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      level = levelOf(own.xp),
      pet = s.pet(pack.id),
      hidden = s.world?.mode() === 'hidden',
      free = !!pet && !hidden,
      count = k => own.n[k] || 0,
      shop = useShop(pack, 'foods');
    return h(
      React.Fragment,
      null,
      h(Choose),
      h(
        'div',
        { className: 'pxm-who' },
        h(Portrait, { pack, wear: s.wears(pack), colour: coloured(pack, own, s.settings), size: 84 }),
        h(
          'div',
          null,
          h('input', {
            type: 'text',
            'aria-label': t('name'),
            maxLength: 24,
            value: own.name,
            placeholder: pack.name,
            onChange: e => {
              const v = e.target.value;
              s.edit(() => {
                own.name = v;
              });
            },
          }),
          h('div', { className: 'pxm-bar' }, h('i', { style: { width: `${progress(own.xp) * 100}%` } })),
          h(
            'p',
            null,
            level >= MAX_LEVEL
              ? t('topLevel', { n: level })
              : t('levelLine', { n: level, pct: Math.floor(progress(own.xp) * 100) }),
          ),
          h('p', null, t('stats', { fed: count('feed'), played: count('play'), days: own.days || 1 })),
          s.settings.hunger && h('p', null, t(hungry(own, s.settings) ? 'peckish' : 'content')),
        ),
      ),
      hidden && h('p', null, t('hiddenNow')),
      h(
        'section',
        null,
        h('h3', null, t('snacks')),
        h(
          'div',
          { className: 'pxm-grid' },
          byRarity(pack.foods).map(f => {
            const { open, price, props } = shop(f),
              n = own.snacks[f.id];
            return h(
              'button',
              {
                key: f.id,
                type: 'button',
                className: `pxm-card${open ? '' : ' pxm-shop'}`,
                disabled: !n || !free,
                onClick: () => {
                  pet.feed(f.id);
                  s.tell();
                },
                ...props,
              },
              h(Thing, { pack, id: f.id }),
              f.name,
              h(Tier, { thing: f }),
              open ? h('small', null, t('left', { n })) : price,
            );
          }),
        ),
        h('p', { style: { marginTop: 8 } }, t('snacksHelp')),
      ),
      h(
        'section',
        null,
        h('h3', null, t('together')),
        h(
          'div',
          { className: 'pxm-row' },
          h(
            'button',
            {
              type: 'button',
              disabled: !free,
              onClick: () => {
                s.world.ball(pet);
                s.tell();
              },
            },
            t(s.world?.toy ? 'ballAway' : 'playBall'),
          ),
          h('button', { type: 'button', disabled: !free || !s.settings.things, onClick: () => pet.fetch() }, t('bring')),
          h('button', { type: 'button', disabled: !free, onClick: () => pet.trick() }, t('trick')),
          h(
            'button',
            { type: 'button', onClick: () => s.set({ quiet: s.settings.quiet === 'off' ? 'peek' : 'off' }) },
            t(s.settings.quiet === 'off' ? 'hush' : 'unhush'),
          ),
        ),
      ),
      s.settings.pets.length > 1 &&
        s.world &&
        h(
          'section',
          null,
          h('h3', null, t('everybody')),
          h(
            'div',
            { className: 'pxm-row' },
            s.world.together
              .scenes(s.settings.pets)
              .map(k =>
                h(
                  'button',
                  { key: k, type: 'button', disabled: !free, onClick: () => s.world.together.start(k, pet) },
                  s.world?.together.nameOf(k) || t(`all_${k}`),
                ),
              ),
          ),
          h(Ties, { pack }),
        ),
      pack.acts?.length > 0 &&
        h(
          'section',
          null,
          h('h3', null, t('special')),
          h(
            'div',
            { className: 'pxm-row' },
            pack.acts.map(a =>
              h('button', { key: a.id, type: 'button', disabled: !free, onClick: () => pet.special(a.id) }, a.name),
            ),
          ),
        ),
      h(Choose, { coins: true }),
    );
  }

  /* what has been found: the secrets, and the achievements with how far along they are */
  function Finds({ pack }) {
    const [part, setPart] = React.useState('secrets'),
      s = useStore(),
      own = s.save.pets[pack.id],
      secrets = secretsOf(pack, own),
      badges = achievementsOf(pack, own),
      pet = s.pet(pack.id),
      free = !!pet && s.world.mode() !== 'hidden',
      count = (l, k) => l.filter(x => x[k]).length;
    const hint = x => (x.locked ? t('atLevel', { n: x.level }) : x.hint);
    const part_ = (id, n, of) =>
      h(
        'button',
        { type: 'button', 'aria-pressed': part === id, onClick: () => setPart(id) },
        t(id),
        h('small', null, t('progressOf', { n, all: of })),
      );
    return h(
      React.Fragment,
      null,
      h(
        'div',
        { className: 'pxm-parts' },
        part_('secrets', count(secrets, 'found'), secrets.length),
        part_('achievements', count(badges, 'got'), badges.length),
      ),
      part === 'secrets'
        ? h(
            'section',
            null,
            h('p', { style: { marginBottom: 10 } }, t('secretsHelp')),
            h(
              'div',
              { className: 'pxm-grid' },
              secrets.map(x => {
                const off = x.found && s.settings.muted.includes(`${pack.id}:${x.id}`);
                return h(
                  'div',
                  { key: x.id, className: `pxm-secret${off ? ' pxm-off' : ''}` },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: `pxm-card${x.found ? '' : ' pxm-shut'}`,
                      disabled: !x.found || !free || !!x.on,
                      'aria-label': x.found ? t('replay', { name: x.name }) : `${t('unknown')} ${hint(x)}`,
                      onClick: () => pet.secret(x.id),
                    },
                    h(Portrait, {
                      pack,
                      anim: x.found && pack.anims[x.id] ? x.id : undefined,
                      wear: x.wear?.[0] || 'plain',
                      size: 60,
                    }),
                    x.found ? x.name : t('unknown'),
                    h('small', null, hint(x)),
                  ),
                  x.found &&
                    h(
                      'label',
                      null,
                      h('input', {
                        type: 'checkbox',
                        checked: !off,
                        'aria-label': t('byItselfOf', { name: x.name }),
                        onChange: e => s.mute(pack.id, x.id, !e.target.checked),
                      }),
                      t('byItself'),
                    ),
                );
              }),
            ),
          )
        : h(
            'section',
            null,
            h('p', { style: { marginBottom: 10 } }, t('achievementsHelp')),
            h(
              'div',
              { className: 'pxm-list', role: 'list' },
              [...badges]
                .sort((a, b) => b.got - a.got || b.n / b.of - a.n / a.of)
                .map(a =>
                  h(
                    'div',
                    { key: a.id, role: 'listitem', className: `pxm-badge${a.got ? ' pxm-got' : ''}` },
                    h('img', { src: icon(pack.id, a.id, a.got), alt: '', width: 48, height: 48 }),
                    h('b', null, a.name),
                    h('span', null, a.got ? t('reached') : t('progressOf', { n: a.n, all: a.of })),
                    h('small', null, a.how),
                    !a.got &&
                      a.of > 1 &&
                      h('div', { className: 'pxm-bar' }, h('i', { style: { width: `${(a.n / a.of) * 100}%` } })),
                  ),
                ),
            ),
          ),
    );
  }

  function Looks({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      worn = s.wears(pack),
      /* a hat, something round the neck and a staff go together, so they get a row each */
      racks = pack.slots
        ? ['head', 'neck', 'hand', 'full']
            .filter(k => pack.slots[k])
            .map(k => [
              pack.slotNames?.[k] || t(`wear_${k}`),
              pack.wear.filter(
                (w, i) =>
                  pack.slots[k].includes(w.id) || (k === 'full' && !i && !Object.values(pack.slots).flat().includes(w.id)),
              ),
            ])
            .filter(([, l]) => l.length)
        : [[t('wardrobe'), pack.wear]],
      colour = coloured(pack, own, s.settings),
      clothes = useShop(pack, 'wear', w => s.putOn(pack.id, w.id)),
      paints = useShop(pack, 'colours', c => s.colour(pack.id, c.id));
    return h(
      React.Fragment,
      null,
      !s.settings.unlocked && h('p', null, t('coinsHelp')),
      ...racks.map(([title, list]) =>
        h(
          'section',
          { key: title },
          h('h3', null, title),
          h(
            'div',
            { className: 'pxm-grid' },
            byRarity(list.filter(w => onShow('wear', w, own))).map(w => {
              const { open, price, props } = clothes(w);
              return h(
                'button',
                {
                  key: w.id,
                  type: 'button',
                  className: `pxm-card${open ? '' : ' pxm-shop'}`,
                  'aria-pressed': open ? s.isOn(pack.id, w.id) : undefined,
                  onClick: () => s.putOn(pack.id, w.id),
                  ...props,
                },
                h(Portrait, { pack, wear: w.id, colour, size: 60 }),
                w.name,
                h(Tier, { thing: w }),
                price,
              );
            }),
          ),
        ),
      ),
      pack.colours.length > 0 &&
        h(
          'section',
          null,
          h('h3', null, t('colours')),
          h(
            'div',
            { className: 'pxm-row' },
            byRarity(pack.colours).map(c => {
              const { open, price, props } = paints(c);
              return h(
                'button',
                {
                  key: c.id,
                  type: 'button',
                  className: 'pxm-dot',
                  'aria-pressed': open ? colour === c.id : undefined,
                  onClick: () => s.colour(pack.id, c.id),
                  ...props,
                },
                h('i', { style: { background: c.swatch } }),
                c.name,
                h(Tier, { thing: c }),
                price,
              );
            }),
          ),
        ),
    );
  }

  /* How loud they are. It works while the sound is off too: moving it turns the sound on, and all the way down turns it off.
     The level from before that is kept for the next time */
  const Level = ({ s, t, off }) => {
    const { sound, volume } = s.settings,
      before = React.useRef(volume);
    return h('input', {
      type: 'range',
      'aria-label': t('volume'),
      disabled: off,
      min: 0,
      max: MAX_VOLUME,
      value: sound ? volume : 0,
      onPointerDown: () => (before.current = volume || 5),
      onKeyDown: e => e.repeat || (before.current = volume || 5),
      onChange: e => {
        const n = Number(e.target.value);
        s.set(n ? { sound: true, volume: n } : { sound: false, volume: before.current });
      },
    });
  };
  const Field = ({ label, help, children }) =>
    h('div', { className: 'pxm-field' }, h('span', null, label, help && h('small', null, help)), children);

  /* progress from the beginning, for one mascot or all of them, after a second click */
  function Again({ off }) {
    const s = useStore(),
      [ask, setAsk] = React.useState(null),
      name = id => (id === 'all' ? t('againAll') : s.nameOf(id));
    return h(
      'section',
      null,
      h('h3', null, t('sAgain')),
      h('p', { style: { marginBottom: 8 } }, t('againHelp')),
      ask
        ? h(
            'div',
            { role: 'alertdialog', 'aria-label': t('sAgain') },
            h('div', { style: { marginBottom: 8 } }, t(ask === 'all' ? 'againSureAll' : 'againSure', { name: name(ask) })),
            h(
              'div',
              { className: 'pxm-row' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'pxm-risk',
                  onClick: () => {
                    s.restart(ask === 'all' ? undefined : ask);
                    setAsk(null);
                  },
                },
                t('againYes'),
              ),
              h('button', { type: 'button', autoFocus: true, onClick: () => setAsk(null) }, t('againNo')),
            ),
          )
        : h(
            'div',
            { className: 'pxm-row' },
            [...s.packs.map(p => p.id), 'all'].map(id =>
              h('button', { key: id, type: 'button', disabled: off, onClick: () => setAsk(id) }, name(id)),
            ),
          ),
    );
  }

  function Settings() {
    const s = useStore(),
      v = s.settings,
      off = !s.writable;
    const pick = (k, label, name = x => t(`${k}_${x}`), help) =>
      h(
        Field,
        { label, help },
        h(
          'select',
          {
            'aria-label': label,
            disabled: off,
            value: String(v[k]),
            onChange: e => s.set({ [k]: CHOICES[k].find(x => String(x) === e.target.value) }),
          },
          CHOICES[k].map(x => h('option', { key: x, value: String(x) }, name(x))),
        ),
      );
    const tick = (k, label, help) =>
      h(
        Field,
        { label, help },
        h('input', {
          type: 'checkbox',
          'aria-label': label,
          disabled: off,
          checked: v[k],
          onChange: e => s.set({ [k]: e.target.checked }),
        }),
      );
    const slide = (k, label, max, help) =>
      h(
        Field,
        { label, help },
        h('input', {
          type: 'range',
          'aria-label': label,
          disabled: off,
          min: 0,
          max,
          value: v[k],
          onChange: e => s.set({ [k]: Number(e.target.value) }),
        }),
        h('output', null, v[k]),
      );
    const several = (k, id, on, label, last) =>
      h(
        'label',
        { key: id },
        h('input', {
          type: 'checkbox',
          disabled: off || last,
          checked: on,
          onChange: e => s.set({ [k]: e.target.checked ? [...v[k], id] : v[k].filter(x => x !== id) }),
        }),
        label,
      );
    const minutesOr = x => (x ? t('min', { n: x }) : t('never'));
    const group = (title, ...rows) => h('section', null, h('h3', null, title), h('div', { className: 'pxm-set' }, ...rows));
    return h(
      React.Fragment,
      null,
      h(Choose),
      group(
        t('sWho'),
        h(
          'div',
          { className: 'pxm-field', style: { justifyContent: 'flex-start', flexWrap: 'wrap' } },
          s.packs
            .filter(p => s.met.includes(p.id))
            .map(p => several('pets', p.id, v.pets.includes(p.id), s.save.pets[p.id].name || p.name)),
        ),
        pick('size', t('size')),
      ),
      h(Choose, { coins: true }),
      h(Own, { off }),
      group(
        t('sPlace'),
        h('div', null, t('places'), h('small', { className: 'pxm-tip' }, t('placesHelp'))),
        h(
          'div',
          { className: 'pxm-field', style: { justifyContent: 'flex-start', flexWrap: 'wrap' } },
          s.places
            .map(p => p.id)
            .map(p => several('places', p, v.places.includes(p), t(`place_${p}`), v.places.length === 1 && v.places[0] === p)),
        ),
        pick('wander', t('wander')),
        pick('side', t('side'), undefined, t('sideHelp')),
        h('div', null, h('button', { type: 'button', onClick: () => s.goHome() }, t('forget'))),
      ),
      group(
        t('sThings'),
        slide('things', t('things'), MAX_THINGS, t('thingsHelp')),
        pick('tidy', t('tidy'), minutesOr),
        slide('helpers', t('helpers'), MAX_HELPERS),
        pick('surprises', t('surprisesOften')),
      ),
      group(
        t('sQuiet'),
        pick('quiet', t('quiet')),
        tick('quietTyping', t('quietTyping')),
        h(
          Field,
          { label: t('quietHours'), help: t('quietHoursHelp') },
          ...['quietFrom', 'quietTo'].map(k =>
            h('input', {
              key: k,
              type: 'time',
              disabled: off,
              'aria-label': `${t('quietHours')}: ${t(k === 'quietFrom' ? 'from' : 'to')}`,
              value: v[k],
              onChange: e => s.set({ [k]: e.target.value }),
            }),
          ),
        ),
      ),
      group(
        t('sSound'),
        tick('sound', t('sound'), t('soundHelp')),
        h(Field, { label: t('volume') }, h(Level, { s, t, off }), h('output', null, v.sound ? v.volume : 0)),
      ),
      group(
        t('sLook'),
        tick('bubbles', t('bubbles')),
        tick('eyes', t('eyes')),
        tick('through', t('through'), t('throughHelp')),
        tick('shake', t('shake'), t('shakeHelp')),
        tick('season', t('season')),
        tick('snacks', t('earn')),
        tick('hunger', t('hunger')),
        tick('unlocked', t('unlocked')),
        pick('sleep', t('sleep'), minutesOr),
        pick('panel', t('panel'), undefined, t('panelHelp')),
      ),
      h(Again, { off }),
      h('div', null, h('button', { type: 'button', disabled: off, onClick: () => s.reset() }, t('reset'))),
      ...s.packs.map(
        p =>
          (p.basedOn || p.inspiredBy) &&
          h(
            'p',
            { key: p.id },
            [
              p.basedOn && t('basedOn', { name: p.name, ...p.basedOn }),
              p.inspiredBy && t('inspiredBy', { name: p.name, what: p.inspiredBy }),
            ]
              .filter(Boolean)
              .join(' '),
          ),
      ),
      h('p', null, t('credits'), ' ', h('a', { href: CREDITS, target: '_blank', rel: 'noreferrer' }, t('creditsAll'))),
    );
  }

  /* everything about one mascot: the tabs, who it is about, and the page itself. The window and the sidebar both show it. */
  function Inside({ id, choose, close }) {
    const s = useStore(),
      tab = s.tab,
      ref = React.useRef(null),
      pack = s.packs.find(p => p.id === id),
      View = { care: Care, finds: Finds, looks: Looks, settings: Settings }[tab];
    const turn = x => {
      s.tab = x;
      s.tell();
    };
    const keys = e => {
      if (e.target.getAttribute('role') !== 'tab' || !/^Arrow(Left|Right)$/.test(e.key)) return;
      const next = TABS[(TABS.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
      turn(next);
      ref.current.querySelector(`[data-tab=${next}]`).focus();
    };
    return h(
      'div',
      { ref, className: 'pxm-inside', onKeyDown: keys },
      h(
        'div',
        { className: 'pxm-head' },
        h(
          'div',
          { role: 'tablist', className: 'pxm-row' },
          TABS.map(x =>
            h(
              'button',
              {
                key: x,
                type: 'button',
                role: 'tab',
                'data-tab': x,
                className: 'pxm-tab',
                tabIndex: x === tab ? 0 : -1,
                'aria-selected': x === tab,
                onClick: () => turn(x),
              },
              t(x),
            ),
          ),
        ),
        !s.settings.unlocked &&
          s.met.length > 0 &&
          h(
            'span',
            { className: 'pxm-purse', title: t('coins', { n: s.coins }), role: 'img', 'aria-label': t('coins', { n: s.coins }) },
            h(Coins, { n: s.coins }),
          ),
        h(
          'span',
          { className: 'pxm-sound' },
          h(
            'button',
            {
              type: 'button',
              className: 'pxm-loud',
              disabled: !s.writable,
              'aria-pressed': s.settings.sound,
              'aria-label': t('sSound'),
              title: t(s.settings.sound ? 'soundOff' : 'soundOn'),
              onClick: () => s.set({ sound: !s.settings.sound, volume: s.settings.volume || 5 }),
            },
            h(
              'svg',
              { viewBox: '0 0 14 11', width: 21, height: 16.5, shapeRendering: 'crispEdges', 'aria-hidden': true },
              h('path', { fill: 'currentColor', d: speaker(s.settings.sound) }),
            ),
          ),
          h('span', { className: 'pxm-level' }, h('span', null, h(Level, { s, t, off: !s.writable }))),
        ),
        close && h('button', { type: 'button', className: 'pxm-x', 'aria-label': t('close'), onClick: close }, '\u00d7'),
      ),
      h(
        'div',
        { className: 'pxm-body', role: 'tabpanel' },
        tab !== 'settings' &&
          s.settings.pets.length > 1 &&
          h(
            'div',
            { className: 'pxm-row' },
            s.settings.pets.map(x =>
              h('button', { key: x, type: 'button', 'aria-pressed': x === id, onClick: () => choose(x) }, s.nameOf(x)),
            ),
          ),
        pack ? h(View, { pack }) : h(Settings),
      ),
    );
  }

  /* the small window */
  function Panel() {
    const s = useStore(),
      ref = React.useRef(null),
      id = s.open;
    React.useEffect(() => {
      if (!id) return undefined;
      const back = document.activeElement;
      ref.current?.querySelector('[role=tab][aria-selected=true]')?.focus();
      return () => back?.isConnected && back.focus?.();
    }, [id !== null]);
    const pack = s.packs.find(p => p.id === id);
    /* nobody lives here yet */
    const later = () => {
      s.later = true;
      s.tell();
    };
    if (s.known && !s.docks && !s.met.length && !s.later && s.shelf?.ready !== false && s.room)
      return h(
        'div',
        {
          className: 'pxm-panel pxm-ui pxm-first',
          role: 'dialog',
          'aria-label': t('first'),
          onKeyDown: e => {
            if (e.key !== 'Escape') return;
            e.stopPropagation();
            later();
          },
        },
        h(
          'div',
          { className: 'pxm-body' },
          h(Choose, { size: 110 }),
          h(
            'div',
            { className: 'pxm-row', style: { justifyContent: 'flex-end' } },
            h('button', { type: 'button', onClick: later }, t('later')),
          ),
        ),
      );
    if (!pack) return null;
    const keys = e => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      s.show(null);
    };
    return h(
      'div',
      { ref, className: 'pxm-panel pxm-ui', role: 'dialog', 'aria-label': pack.name, onKeyDown: keys },
      h(Inside, { id, choose: x => s.show(x), close: () => s.show(null) }),
    );
  }

  /* the same as a page of the sidebar */
  function Dock() {
    const s = useStore(),
      list = s.settings.pets,
      choose = x => {
        s.docked = x;
        s.tell();
      };
    /* while this page is open it asks who moves in, and the window doesn't */
    React.useEffect(() => {
      s.docks = (s.docks || 0) + 1;
      s.tell();
      return () => {
        s.docks--;
        s.tell();
      };
    }, []);
    return h('div', { className: 'pxm-dock pxm-ui' }, h(Inside, { id: list.includes(s.docked) ? s.docked : list[0], choose }));
  }

  const Card = () =>
    h('div', { className: 'pxm-ui', style: { display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 520 } }, h(Settings));
  const Layer = () => {
    const ref = React.useRef(null);
    React.useEffect(() => start(ref.current), []);
    return h('div', { ref, 'data-pixel-mascots': '' });
  };
  const Mark = ({ id }) => {
    const ref = React.useRef(null);
    React.useEffect(() => {
      const m = ref.current;
      marks[id].add(m);
      return () => {
        marks[id].delete(m);
      };
    }, []);
    return h('div', { ref, className: `pxm-mark${id === 'box' ? ' pxm-block' : ''}`, 'aria-hidden': true });
  };
  /* a little face for the sidebar's list of pages */
  const Icon = ({ size = 24 }) =>
    h(
      'svg',
      { width: size, height: size, viewBox: '0 0 12 12', shapeRendering: 'crispEdges', 'aria-hidden': true },
      h('path', { fill: '#7cb85c', d: 'M3 2h6v1h1v1h1v5h-1v1H2V9H1V4h1V3h1z' }),
      h('path', { fill: '#fff', d: 'M3 4h2v3H3zM7 4h2v3H7z' }),
      h('path', { fill: '#23241f', d: 'M4 5h1v2H4zM8 5h1v2H8z' }),
    );
  return { Layer, Mark, Panel, Dock, Icon, Card };
}
