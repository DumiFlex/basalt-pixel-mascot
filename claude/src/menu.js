/* What the panel shows, as plain data. The hooks draw it, because buttons only work there; the mascots live in here. */
import { LINKS, TIPS, crewOf, stampOf } from '../../plugin/src/tips.js';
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
import { speak as t } from './player.js';

/* what they can do together, by what kind of evening it is; anything else is a prank. As in plugin/src/pages.js */
const GAMES = ['race', 'goal', 'hide', 'snow', 'ice', 'chase', 'tower', 'heroes', 'copy', 'fountain', 'ride'],
  COSY = ['party', 'campfire', 'carol', 'band', 'bath', 'story', 'photo', 'sit', 'lullaby', 'share', 'yawn', 'setfree'];

/* the words of the settings, the same as everywhere else (docs/panel.md). The hooks have no words of their own */
const WORDS = Object.fromEntries(
  [
    ...['who', 'where', 'does', 'sound', 'progress', 'app'].map(k => `group_${k}`),
    ...['size', 'wander', 'side', 'surprises', 'ears', 'quiet'].flatMap(k => CHOICES[k].map(x => `${k}_${x}`)),
    ...[
      'on',
      'onHelp',
      'sWho',
      'whoHelp',
      'size',
      'places',
      'place_chat',
      'wander',
      'side',
      'sideHelp',
      'forget',
      'forgetHelp',
      'forgetDo',
    ],
    ...['surprisesOften', 'things', 'thingsHelp', 'tidy', 'sleep', 'never', 'bubbles', 'eyes', 'helpers'],
    ...['sound', 'ears', 'earsHelp', 'quiet', 'season', 'earn', 'hunger', 'unlocked', 'unlockedHelp'],
    ...['whatsNew', 'update', 'dismiss', 'updates'],
    ...[
      'reset',
      'resetHelp',
      'resetDo',
      'sAgain',
      'againHelp',
      'againAll',
      'againYes',
      'againNo',
      'sTips',
      'sCredits',
      'letterTo',
      'letter',
    ],
  ].map(k => [k, t(k)]),
);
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
/* pet: who the panel is open on. Of the others only as much as a small card needs, or it would be too much to hand over */
export function menuOf(s, pet) {
  const { settings } = s;
  return {
    coins: s.coins,
    roomPrice: s.roomPrice,
    ball: !!s.world?.toy,
    version: s.version && t('version', { v: s.version }),
    newer: s.newer && { hid: s.newer.hid, name: t('newer', { v: s.newer.version }), notes: s.newer.notes },
    /* an app may keep it from mods */
    audio: !!globalThis.AudioContext,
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
        'snacks',
        'hunger',
        'season',
        'unlocked',
        'sound',
        'volume',
        'ears',
        'pets',
        'things',
        'helpers',
        'tidy',
        'sleep',
        'places',
        'updates',
      ].map(k => [k, settings[k]]),
    ),
    choices: {
      ...CHOICES,
      things: Array.from({ length: MAX_THINGS + 1 }, (_, i) => i),
      helpers: Array.from({ length: MAX_HELPERS + 1 }, (_, i) => i),
    },
    words: { ...WORDS, updatesHelp: t('updatesHelp', { who: 'GitHub' }) },
    /* who can start over, and what is asked before that */
    again: [
      ...s.packs.filter(p => s.met.includes(p.id)).map(p => [p.id, s.nameOf(p.id), t('againSure', { name: s.nameOf(p.id) })]),
      ['all', t('againAll'), t('againSureAll')],
    ],
    tips: TIPS.map(x => ({ ...x, stamp: stampOf(x.id, 3) })),
    links: LINKS.map(([k, href]) => ({ href, label: t(k) })),
    crew: crewOf(s.packs), // who signs the letter
    credits: [
      ...s.packs
        .filter(p => p.basedOn || p.inspiredBy)
        .map(p =>
          [
            p.basedOn && t('basedOn', { name: p.name, ...p.basedOn }),
            p.inspiredBy && t('inspiredBy', { name: p.name, what: p.inspiredBy }),
          ]
            .filter(Boolean)
            .join(' '),
        ),
      t('credits'),
    ].join(' '),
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
