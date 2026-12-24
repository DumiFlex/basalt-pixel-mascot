/* Secrets and achievements: what there is, what has been found, how far along the rest is.

   An achievement's `when` is one of
     { count: 'tap', of: 100 }       a counter has reached a number (see COUNTERS in README.md)
     { each: ['item:mug', ...] }     every one of these counters is above zero
     { secrets: 3 | 'half' | 'all' } that many secrets found
     { secretsOf: ['a', 'b'] }       these secrets found
     { level: 5 | 'max' }  { days: 7 }  { wear: 'all' } */
import { called, MAX_LEVEL, levelOf } from './rules.js';

/* Every mascot has these; a pack adds its own. */
const common = pack => [
  { id: 'first-secret', name: 'First secret', how: 'Find one secret', when: { secrets: 1 } },
  { id: 'half-secrets', name: 'Halfway there', how: 'Find half of the secrets', when: { secrets: 'half' } },
  { id: 'all-secrets', name: 'Nothing left to hide', how: 'Find every secret', when: { secrets: 'all' } },
  { id: 'fed-1', name: 'First meal', how: 'Give one snack', when: { count: 'feed', of: 1 } },
  { id: 'fed-50', name: 'Good cook', how: 'Give 50 snacks', when: { count: 'feed', of: 50 } },
  { id: 'menu', name: 'Tried everything', how: 'Give every kind of snack', when: { each: pack.foods.map(f => 'feed:' + f.id) } },
  {
    id: 'things',
    name: 'Show and tell',
    how: 'Use every kind of thing it brings',
    when: { each: pack.things.map(t => 'item:' + t.id) },
  },
  { id: 'tap-100', name: 'Tickle fight', how: 'Click it 100 times', when: { count: 'tap', of: 100 } },
  { id: 'play-10', name: 'Good throw', how: 'Pass the ball 10 times', when: { count: 'play', of: 10 } },
  { id: 'wake-10', name: 'Rude awakening', how: 'Wake it up 10 times', when: { count: 'wake', of: 10 } },
  { id: 'crew-5', name: 'Full house', how: 'See five little helpers at once', when: { count: 'crew', of: 5 } },
  { id: 'answers-100', name: 'A hundred answers', how: 'Finish 100 answers together', when: { count: 'done', of: 100 } },
  { id: 'party-5', name: 'Party animal', how: 'Be at 5 parties with the others', when: { count: 'party', of: 5 } },
  { id: 'friend', name: 'Best friends', how: 'Become friends with one of the others', when: { count: 'friend', of: 1 } },
  { id: 'stage', name: 'Thank you, thank you', how: "Steal the show in somebody else's secret", when: { count: 'stage', of: 1 } },
  { id: 'photo', name: 'Everybody say cheese', how: 'Be in 3 group photos', when: { count: 'photo', of: 3 } },
  { id: 'hidden', name: 'Ready or not', how: 'Be the last one found at hide and seek', when: { count: 'hidden', of: 1 } },
  { id: 'goals', name: 'Top scorer', how: 'Score 5 goals', when: { count: 'goals', of: 5 } },
  { id: 'bowled', name: 'Did not see it coming', how: 'Get bowled over by something big', when: { count: 'bowled', of: 1 } },
  { id: 'days-7', name: 'Good company', how: 'Meet on 7 days in a row', when: { days: 7 } },
  {
    id: 'wardrobe',
    name: 'Dressed for everything',
    how: 'Try on every outfit that is there all year',
    when: { each: pack.wear.map(w => 'wear:' + w.id) },
  },
  { id: 'coins', name: 'Finders keepers', how: 'Bring you 10 coins', when: { count: 'coin', of: 10 } },
  { id: 'grown', name: 'All grown up', how: `Reach level ${MAX_LEVEL}`, when: { level: 'max' } },
];

/* all of them. Trying on every hat leaves out what belongs to a season (that would take a year) and what is a reward */
export const achievementsFor = pack => {
  const later = pack.wear.filter(w => w.season || w.reward).map(w => 'wear:' + w.id);
  return [...common(pack), ...(pack.achievements || [])].map(a =>
    a.when.each ? { ...a, when: { ...a.when, each: a.when.each.filter(k => !later.includes(k)) } } : a,
  );
};

/* [how far, how far it goes] */
export function reach(pack, own, when) {
  const all = pack.secrets.length;
  if (when.count) return [Math.min(own.n[when.count] || 0, when.of), when.of];
  if (when.each) return [when.each.filter(k => own.n[k] > 0).length, when.each.length];
  if (when.secretsOf) return [when.secretsOf.filter(k => own.secrets.includes(k)).length, when.secretsOf.length];
  if (when.secrets) {
    const of = when.secrets === 'all' ? all : when.secrets === 'half' ? Math.ceil(all / 2) : when.secrets;
    return [Math.min(own.secrets.length, of), of];
  }
  if (when.level) {
    const of = when.level === 'max' ? MAX_LEVEL : when.level;
    return [Math.min(levelOf(own.xp), of), of];
  }
  if (when.days) return [Math.min(own.days, when.days), when.days];
  return [0, 1];
}
/* the achievements that are reached but not written down yet; writes them down */
export function collect(pack, own) {
  const fresh = pack.achievements.filter(a => {
    if (own.badges.includes(a.id)) return false;
    const [n, of] = reach(pack, own, a.when);
    return n >= of;
  });
  own.badges.push(...fresh.map(a => a.id));
  return fresh;
}
/* for a list on screen */
const named = (pack, own, x) =>
  Object.fromEntries(['name', 'hint', 'how'].filter(k => x[k]).map(k => [k, called(x[k], pack.name, own.name || pack.name)]));
export const secretsOf = (pack, own) =>
  pack.secrets.map(s => ({
    ...s,
    ...named(pack, own, s),
    found: own.secrets.includes(s.id),
    locked: (s.level || 1) > levelOf(own.xp),
  }));
export const achievementsOf = (pack, own) =>
  pack.achievements.map(a => {
    const [n, of] = reach(pack, own, a.when),
      got = own.badges.includes(a.id);
    return { ...a, ...named(pack, own, a), got, n: got ? of : n, of };
  });
/* the animations an achievement counts, so nothing else has to be written down */
export const watched = pack =>
  new Set(
    pack.achievements
      .flatMap(a => [a.when.count, ...(a.when.each || [])])
      .filter(k => k?.startsWith('anim:'))
      .map(k => k.slice(5)),
  );
