/* What is under the stage: looking after a mascot, dressing it, and what has been found. */
import { achievementsOf, secretsOf } from '../../player/book.js';
import { icon } from '../../player/icons.js';
import { RARITY, bought, byRarity, coloured, hungry, one, onShow, priceOf, rarityOf } from '../../player/rules.js';

/* what they can do together, by what kind of evening it is; anything else is a prank */
const GAMES = ['race', 'goal', 'hide', 'snow', 'ice', 'chase', 'tower', 'heroes', 'copy', 'fountain', 'ride'],
  COSY = ['party', 'campfire', 'carol', 'band', 'listen', 'bath', 'story', 'photo', 'sit', 'lullaby', 'share', 'yawn', 'setfree'];

export function createPages(kit) {
  const { React, h, t, useStore, Portrait, Thing, Coins, Bar, rarity, From, Offer, Buy, Kinds, trying, act, invite, picked } =
    kit;
  const free = (s, pack) => !!s.pet(pack.id) && s.world.mode() !== 'hidden';
  const source = x => x.from && t('fromPlugin', x.from);
  const about = x => [source(x), rarity(x), x.season && t(`free_${x.season}`)].filter(Boolean).join('. ');

  /* somebody can move in, or everybody is hiding: said once, on top */
  function Notes() {
    const s = useStore();
    return h(
      React.Fragment,
      null,
      s.room &&
        h(
          'button',
          { type: 'button', className: 'pxm-note', onClick: invite },
          h('span', null, h('b', null, t('more')), h('small', null, t('moreHelp'))),
          h('span', { className: 'pxm-link' }, t('moreDo')),
        ),
      s.world?.mode() === 'hidden' &&
        h(
          'div',
          { className: 'pxm-note' },
          h('span', null, t('hiddenNow')),
          s.settings.quiet === 'hidden' &&
            h('button', { type: 'button', className: 'pxm-link', onClick: () => s.set({ quiet: 'off' }) }, t('unhush')),
        ),
    );
  }

  function Snacks({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      pet = s.pet(pack.id),
      [sel, setSel] = React.useState(null),
      has = f => bought('foods', f, own, s.settings),
      want = pack.foods.find(f => f.id === sel && !has(f));
    return h(
      'section',
      null,
      h('div', { className: 'pxm-title' }, h('h3', null, t('snacks')), h('small', null, t('snacksHelp'))),
      h(
        'div',
        { className: 'pxm-grid' },
        byRarity(pack.foods).map(f => {
          const open = has(f),
            n = own.snacks[f.id] || 0;
          return h(
            'button',
            {
              key: f.id,
              type: 'button',
              className: `pxm-item${open ? '' : ' pxm-shop'}`,
              style: { '--rare': RARITY[rarityOf(f)].colour },
              title: [f.name, rarity(f), source(f)].filter(Boolean).join(', '),
              'aria-label': open ? `${f.name}, ${t('left', { n })}` : t('buyFor', { name: f.name, n: priceOf(f) }),
              'aria-pressed': open ? undefined : want === f,
              disabled: open && (!n || !free(s, pack)),
              onClick: () => {
                if (!open) return setSel(sel === f.id ? null : f.id);
                pet.feed(f.id);
                act(pack, f.after || f.eat, { item: f.id, skip: f.skip });
                s.tell();
                kit.acted?.(pack.id);
              },
            },
            h(From, { x: f }),
            h(Thing, { pack, id: f.id }),
            h('span', null, f.name),
            open ? h('em', null, n) : h(Coins, { n: priceOf(f) }),
          );
        }),
      ),
      want &&
        h(
          Offer,
          { title: want.name, sub: `${about(want)}. ${t('snackNew')}` },
          h(Buy, { n: priceOf(want), name: want.name, onBuy: () => s.buy(pack.id, 'foods', want.id) && setSel(null) }),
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
          .map(([id]) => s.nameOf(id))
          .join(', ');
    return h(
      'p',
      null,
      [
        names('friends') && t('friendsWith', { names: names('friends') }),
        names('rivals') && t('rivalsWith', { names: names('rivals') }),
        !l.some(x => x[1]) && t('noTies'),
      ]
        .filter(Boolean)
        .join(' '),
    );
  }

  function Together({ pack }) {
    const s = useStore(),
      [now, setNow] = React.useState(picked.together),
      w = s.world?.together,
      pet = s.pet(pack.id),
      ok = free(s, pack);
    if (!w || s.settings.pets.length < 2) return null;
    const all = w.scenes(s.settings.pets),
      kindOf = k => (w.nameOf(k) ? 'yours' : GAMES.includes(k) ? 'games' : COSY.includes(k) ? 'cosy' : 'pranks'),
      kinds = ['games', 'cosy', 'pranks', 'yours'].filter(x => all.some(k => kindOf(k) === x)),
      kind = kinds.includes(now) ? now : kinds[0];
    const go = k => {
      w.start(k, pet);
      act(pack, 'party');
      kit.acted?.();
    };
    return h(
      'section',
      null,
      h(
        'div',
        { className: 'pxm-title' },
        h('h3', null, t('everybody')),
        h('button', { type: 'button', className: 'pxm-link', disabled: !ok, onClick: () => go(one(all)) }, t('surprise')),
      ),
      h(Kinds, {
        label: t('everybody'),
        list: kinds.map(x => [x, t(`kind_${x}`)]),
        now: kind,
        pick: x => setNow((picked.together = x)),
      }),
      h(
        'div',
        { className: 'pxm-row' },
        all
          .filter(k => kindOf(k) === kind)
          .map(k => h('button', { key: k, type: 'button', disabled: !ok, onClick: () => go(k) }, w.nameOf(k) || t(`all_${k}`))),
      ),
      h(Ties, { pack }),
    );
  }

  function Care({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      pet = s.pet(pack.id),
      ok = free(s, pack),
      count = k => own.n[k] || 0;
    const does = (name, fn, { x = {}, ...more } = {}) =>
      h(
        'button',
        { key: x.id || name, type: 'button', disabled: !ok, onClick: () => (fn(), kit.acted?.(pack.id)), ...more },
        name,
        h(From, { x }),
      );
    return h(
      React.Fragment,
      null,
      h(Notes),
      h(Snacks, { pack }),
      h(
        'section',
        null,
        h('h3', null, t('with', { name: s.nameOf(pack.id) })),
        h(
          'div',
          { className: 'pxm-row' },
          does(t('bring'), () => pet.fetch(), { disabled: !ok || !s.settings.things }),
          does(t('trick'), () => {
            pet.trick();
            act(pack, 'moment');
          }),
          (pack.acts || []).map(a =>
            does(
              a.name,
              () => {
                pet.special(a.id);
                act(pack, typeof a.play === 'string' ? a.play : pack.anims[a.id] ? a.id : 'moment');
              },
              { x: a },
            ),
          ),
          /* last, so nothing moves when it says something else */
          does(t(s.world?.toy ? 'ballAway' : 'playBall'), () => {
            if (!s.world.toy) act(pack, 'kick');
            s.world.ball(pet);
            s.tell();
          }),
        ),
        h(
          'p',
          null,
          s.settings.hunger && `${t(hungry(own, s.settings) ? 'peckish' : 'content')} `,
          t('stats', { fed: count('feed'), played: count('play'), days: own.days || 1 }),
        ),
      ),
      h(Together, { pack }),
      kit.extra?.care && h(kit.extra.care, { off: !s.writable }),
    );
  }

  /* what has been found: the secrets, and the achievements with how far along they are */
  function Finds({ pack }) {
    const s = useStore(),
      [part, setPart] = React.useState(picked.finds),
      own = s.save.pets[pack.id],
      secrets = secretsOf(pack, own),
      badges = achievementsOf(pack, own),
      ok = free(s, pack),
      n = secrets.filter(x => x.found).length,
      got = badges.filter(x => x.got).length,
      [have, all] = part === 'secrets' ? [n, secrets.length] : [got, badges.length];
    const secret = x => {
      const off = s.settings.muted.includes(`${pack.id}:${x.id}`);
      if (!x.found)
        return h(
          'div',
          { key: x.id, role: 'listitem', className: 'pxm-find' },
          h('i', { className: 'pxm-q', 'aria-hidden': true }, '?'),
          h('span', null, h('b', null, x.hint), h('small', null, t(x.locked ? 'fromLevel' : 'notYet', { n: x.level }))),
        );
      return h(
        'div',
        { key: x.id, role: 'listitem', className: 'pxm-find' },
        h(Portrait, { pack, anim: pack.anims[x.id] ? x.id : undefined, wear: x.wear?.[0] || pack.wear[0].id, size: 48, pad: 14 }),
        h('span', null, h('b', null, x.name), h('small', null, x.hint)),
        h(
          'span',
          { className: 'pxm-find-do' },
          !x.on &&
            h(
              'button',
              {
                type: 'button',
                className: 'pxm-link',
                disabled: !ok,
                'aria-label': t('replay', { name: x.name }),
                onClick: () => {
                  s.pet(pack.id).secret(x.id);
                  act(pack, typeof x.play === 'string' ? x.play : x.id, { wear: x.wear?.[0] });
                },
              },
              t('play'),
            ),
          h(
            'label',
            { title: t('byItselfOf', { name: x.name }) },
            h('small', null, t('byItself')),
            h('input', {
              type: 'checkbox',
              role: 'switch',
              className: 'pxm-switch pxm-small',
              checked: !off,
              disabled: !s.writable,
              'aria-label': t('byItselfOf', { name: x.name }),
              onChange: e => s.mute(pack.id, x.id, !e.target.checked),
            }),
          ),
        ),
      );
    };
    const badge = a =>
      h(
        'div',
        { key: a.id, role: 'listitem', className: `pxm-find${a.got ? '' : ' pxm-later'}` },
        h('img', { src: icon(pack.id, a.id, a.got), alt: '', width: 48, height: 48 }),
        h('span', null, h('b', null, a.name), h('small', null, a.how), !a.got && a.of > 1 && h(Bar, { part: a.n / a.of })),
        h('small', { className: 'pxm-find-do' }, a.got ? t('reached') : a.of > 1 ? t('progressOf', { n: a.n, all: a.of }) : ''),
      );
    return h(
      React.Fragment,
      null,
      h(Kinds, {
        label: t('finds'),
        list: [
          ['secrets', `${t('secrets')} ${n}/${secrets.length}`],
          ['achievements', `${t('achievements')} ${got}/${badges.length}`],
        ],
        now: part,
        pick: x => setPart((picked.finds = x)),
      }),
      h(
        'section',
        null,
        h(
          'div',
          { className: 'pxm-count' },
          h(Bar, { part: have / all }),
          h('small', null, have < all ? t('toGo', { n: all - have }) : t('allFound')),
        ),
        h('p', null, t(part === 'achievements' ? 'achievementsHelp' : n ? 'secretsHelp' : 'secretsNone')),
        h(
          'div',
          { className: 'pxm-list', role: 'list' },
          part === 'secrets'
            ? [...secrets].sort((a, b) => b.found - a.found || a.locked - b.locked).map(secret)
            : [...badges].sort((a, b) => b.got - a.got || b.n / b.of - a.n / a.of).map(badge),
        ),
      ),
    );
  }

  /* the wardrobe, one kind at a time. A hat, something round the neck and a staff go together, so each is a kind */
  const racksOf = (pack, own) => {
    const placed = Object.values(pack.slots || {}).flat(),
      l = pack.slots
        ? ['head', 'neck', 'hand', 'full']
            .filter(k => pack.slots[k])
            .map(k => [
              k,
              pack.slotNames?.[k] || t(`wear_${k}`),
              pack.wear.filter((w, i) => pack.slots[k].includes(w.id) || (k === 'full' && !i && !placed.includes(w.id))),
            ])
        : [['all', t('wardrobe'), pack.wear]];
    return [...l, ['colours', t('colours'), pack.colours]]
      .map(([k, name, list]) => [k, name, byRarity(list.filter(x => onShow(k === 'colours' ? k : 'wear', x, own)))])
      .filter(([, , list]) => list.length);
  };
  function Looks({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      racks = racksOf(pack, own),
      [now, setNow] = React.useState(picked.looks),
      [kind, , list] = racks.find(r => r[0] === now) || racks[0],
      type = kind === 'colours' ? 'colours' : 'wear',
      colour = coloured(pack, own, s.settings);
    const click = x => {
      if (!bought(type, x, own, s.settings)) trying.now = trying.now?.x === x ? null : { pet: pack.id, type, x };
      else {
        trying.now = null;
        if (type === 'colours') s.colour(pack.id, x.id);
        else {
          s.putOn(pack.id, x.id);
          act(pack, 'tap');
        }
      }
      s.tell();
    };
    return h(
      React.Fragment,
      null,
      h(Kinds, {
        label: t('looks'),
        list: racks.map(([k, name]) => [k, name]),
        now: kind,
        pick: k => {
          trying.now = null;
          setNow((picked.looks = k));
          s.tell();
        },
      }),
      h(
        'div',
        { className: 'pxm-grid' },
        list.map(x => {
          const open = bought(type, x, own, s.settings),
            tried = trying.now?.x === x,
            on = type === 'colours' ? colour === x.id : s.isOn(pack.id, x.id);
          return h(
            'button',
            {
              key: x.id,
              type: 'button',
              className: `pxm-item${open ? '' : ' pxm-shop'}`,
              style: { '--rare': RARITY[rarityOf(x)].colour },
              title: [x.name, rarity(x), source(x)].filter(Boolean).join(', '),
              'aria-label': open ? x.name : `${t('tryOn', { name: x.name })}, ${t('coins', { n: priceOf(x) })}`,
              'aria-pressed': tried || (open && on && !trying.now),
              disabled: open && !s.writable,
              onClick: () => click(x),
            },
            h(From, { x }),
            type === 'colours'
              ? h('i', { className: 'pxm-paint', style: { background: x.swatch } })
              : h(Portrait, {
                  pack,
                  wear: x.id,
                  colour,
                  size: 72,
                  pad: 20,
                  k: pack.body.w > 60 || pack.body.h > 60 ? undefined : 1,
                }),
            h('span', null, x.name),
            !open && h(Coins, { n: priceOf(x) }),
          );
        }),
      ),
    );
  }
  /* the line at the bottom of the wardrobe: what you are trying on, or what it wears */
  function Till({ pack }) {
    const s = useStore(),
      own = s.save.pets[pack.id],
      now = trying.now?.pet === pack.id ? trying.now : null;
    if (!now) {
      const wears = s.wears(pack).split('+'),
        names = pack.wear.filter(w => wears.includes(w.id)).map(w => w.name);
      return h(Offer, {
        foot: true,
        title: t('wearsNow', { what: names.join(', ') }),
        sub: t(s.settings.unlocked ? 'pickHelp' : 'tryHelp'),
      });
    }
    const { x, type } = now;
    return h(
      Offer,
      { foot: true, title: x.name, sub: about(x) },
      h(
        'button',
        {
          type: 'button',
          onClick: () => {
            trying.now = null;
            s.tell();
          },
        },
        t('tryStop'),
      ),
      h(Buy, {
        n: priceOf(x),
        name: x.name,
        onBuy: () => {
          if (!s.buy(pack.id, type, x.id)) return;
          trying.now = null;
          if (type === 'colours') s.colour(pack.id, x.id);
          else s.putOn(pack.id, x.id);
          act(pack, 'party');
          s.tell();
        },
      }),
    );
  }
  return { Care, Finds, Looks, Till };
}
