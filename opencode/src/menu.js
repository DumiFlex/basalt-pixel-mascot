/* What the panel shows, as plain data. The app and the terminal draw it. */
import { achievementsOf, secretsOf } from '../../player/book.js';
import {
  CHOICES,
  MAX_HELPERS,
  MAX_THINGS,
  RARITY,
  bought,
  byRarity,
  coloured,
  hungry,
  levelOf,
  onShow,
  priceOf,
  progress,
  putOn,
  rarityOf,
} from '../../player/rules.js';
import { hearNews } from './news.js';
import { crewOf } from '../../plugin/src/tips.js';
import { say as t } from '../../plugin/src/words.js';

/* what they can do together, by what kind of evening it is; anything else is a prank. As in plugin/src/pages.js */
const GAMES = ['race', 'goal', 'hide', 'snow', 'ice', 'chase', 'tower', 'heroes', 'copy', 'fountain', 'ride'],
  COSY = ['party', 'campfire', 'carol', 'band', 'bath', 'story', 'photo', 'sit', 'lullaby', 'share', 'yawn', 'setfree'];

const goods = (s, pack, own, kind, more) =>
  byRarity(pack[kind].filter(x => onShow(kind, x, own))).map(x => {
    const has = bought(kind, x, own, s.settings);
    return {
      id: x.id,
      name: x.name,
      rare: RARITY[rarityOf(x)].colour,
      ...(has
        ? {}
        : {
            price: priceOf(x),
            about: [t(`rarity_${rarityOf(x)}`), x.season && t(`free_${x.season}`)].filter(Boolean).join('. '),
          }),
      ...more(x),
    };
  });
/* a hat, something round the neck and a staff go together, so each is a rack of its own */
const rackOf = pack => {
  const placed = Object.values(pack.slots || {}).flat();
  return x =>
    ['head', 'neck', 'hand', 'full'].find(k => pack.slots?.[k]?.includes(x.id)) ||
    (pack.slots && !placed.includes(x.id) ? 'full' : 'head');
};
/* Everybody who is here gets what there is most of. Gives how many got something */
export function feedAll(s) {
  let fed = 0;
  if (s.settings.on === false) return fed;
  for (const id of s.settings.pets) {
    const { snacks } = s.save.pets[id],
      [best] = s
        .pack(id)
        .foods.filter(f => snacks[f.id] > 0)
        .sort((a, b) => snacks[b.id] - snacks[a.id]);
    if (!best) continue;
    s.pet(id)?.feed(best.id);
    fed++;
  }
  return fed;
}
/* What can be asked from the panel */
const ASKS = {
  feed: (s, id, food) => s.pet(id)?.feed(food),
  feedAll,
  trick: (s, id) => s.pet(id)?.trick(),
  secret: (s, id, what) => s.pet(id)?.secret(what),
  fetch: (s, id) => s.pet(id)?.fetch(),
  act: (s, id, what) => s.pet(id)?.special(what),
  ball: (s, id) => s.world.ball(s.pet(id)),
  scene: (s, name, id) => s.world.together.start(name, s.pet(id)),
  hello: (s, id) => s.hello(id),
  home: s => s.goHome(),
  set: (s, change) => s.set(change),
  choose: (s, id) => s.choose(id),
  mute: (s, id, what, off) => s.mute(id, what, off),
  buy: (s, id, kind, what) => s.buy(id, kind, what),
  put: (s, id, piece) => s.putOn(id, piece),
  colour: (s, id, colour) => s.colour(id, colour),
  restart: (s, id) => s.restart(id),
  reset: s => s.reset(),
  news: hearNews,
  dismiss: s => s.dismiss(),
  receive: (s, kind, value) => s.receive(kind, value),
};
export const ask = (s, what, ...rest) => Object.hasOwn(ASKS, what) && ASKS[what](s, ...rest);

/* pet: who the panel is open on. Of the others only as much as a small card needs, or it would be too much to hand over */
export function menuOf(s, pet) {
  const { settings } = s;
  return {
    coins: s.coins,
    roomPrice: s.roomPrice,
    ball: !!s.world?.toy,
    version: s.version || '',
    crew: crewOf(s.packs), // who signs the letter
    looks: !!s.asks, // whether somebody looks for newer ones
    newer: s.newer && { hid: s.newer.hid },
    settings: Object.fromEntries(
      [
        'on',
        'size',
        'wander',
        'side',
        'surprises',
        'quiet',
        'bubbles',
        'eyes',
        'shake',
        'snacks',
        'hunger',
        'season',
        'unlocked',
        'sound',
        'volume',
        'pets',
        'things',
        'tidy',
        'sleep',
        'helpers',
        'places',
        'updates',
      ].map(k => [k, settings[k]]),
    ),
    choices: CHOICES,
    most: { things: MAX_THINGS, helpers: MAX_HELPERS },
    all: s.packs.map(p => p.id).filter(id => s.met.length < 99 || settings.pets.includes(id)), // always in the same order
    others:
      s.met.length < 99
        ? s.packs
            .filter(p => !settings.pets.includes(p.id))
            .map(p => ({
              id: p.id,
              name: p.name,
              about: p.about,
              met: s.met.includes(p.id),
              looks: [p.wear[0].id, p.colours[0]?.id || ''],
            }))
        : [],
    scenes:
      settings.pets.length > 1 && s.world
        ? s.world.together
            .scenes(settings.pets)
            .map(k => [
              k,
              s.world.together.nameOf(k) || t(`all_${k}`),
              s.world.together.nameOf(k) ? 'yours' : GAMES.includes(k) ? 'games' : COSY.includes(k) ? 'cosy' : 'pranks',
            ])
        : [],
    pets: settings.pets.map(id => {
      const pack = s.pack(id),
        own = s.save.pets[id],
        colour = coloured(pack, own, settings);
      const rack = rackOf(pack),
        card = { id, name: s.nameOf(id), looks: [s.wears(pack), colour || ''] };
      if (id !== (settings.pets.includes(pet) ? pet : settings.pets[0])) return card;
      return {
        ...card,
        plain: pack.wear[0].id,
        level: levelOf(own.xp),
        part: Math.round(progress(own.xp) * 100) / 100,
        mood: `${settings.hunger ? `${t(hungry(own, settings) ? 'peckish' : 'content')} ` : ''}${t('stats', { fed: own.n.feed || 0, played: own.n.play || 0, days: own.days || 1 })}`,
        racks: Object.fromEntries(['head', 'neck', 'hand', 'full'].map(k => [k, pack.slotNames?.[k] || t(`wear_${k}`)])),
        foods: goods(s, pack, own, 'foods', f => ({
          left: own.snacks[f.id] || 0,
          play: [f.after || f.eat, { item: f.id, ...(f.skip ? { skip: true } : {}) }],
        })),
        wear: goods(s, pack, own, 'wear', x => ({
          rack: rack(x),
          alone: putOn(pack, pack.wear[0].id, x.id),
          worn: putOn(pack, s.wears(pack), x.id),
          ...(s.isOn(id, x.id) ? { on: true } : {}),
        })),
        colours: goods(s, pack, own, 'colours', x => ({ swatch: x.swatch, ...(x.id === colour ? { on: true } : {}) })),
        acts: (pack.acts || []).map(a => [
          a.id,
          a.name,
          typeof a.play === 'string' ? a.play : pack.anims[a.id] ? a.id : 'moment',
        ]),
        secrets: secretsOf(pack, own).map(x => ({
          id: x.id,
          hint: x.hint,
          ...(x.found
            ? {
                found: true,
                name: x.name,
                wear: x.wear?.[0] || pack.wear[0].id,
                drawn: !!pack.anims[x.id],
                off: settings.muted.includes(`${id}:${x.id}`),
                always: !!x.on,
              }
            : { level: x.locked ? x.level : 0 }),
        })),
        badges: achievementsOf(pack, own).map(a => ({
          id: a.id,
          name: a.name,
          how: a.how,
          n: a.n,
          of: a.of,
          ...(a.got ? { got: true } : {}),
        })),
      };
    }),
  };
}
