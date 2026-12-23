/* The rules that need no page: settings, levels, and what is saved. */
export const MAX_THINGS = 8,
  MAX_HELPERS = 8,
  MAX_LEVEL = 20,
  MAX_SNACKS = 99;

export const DEFAULTS = {
  pets: [],
  muted: [],
  places: [],
  size: 'medium',
  wander: 'some',
  side: 'auto',
  things: 3,
  tidy: 5,
  helpers: 4,
  surprises: 'sometimes',
  sleep: 5,
  quiet: 'off',
  panel: 'side',
  quietTyping: true,
  quietFrom: '',
  quietTo: '',
  bubbles: true,
  eyes: true,
  through: false,
  shake: false,
  snacks: true,
  hunger: true,
  unlocked: false,
  season: true,
};
export const CHOICES = {
  size: ['small', 'medium', 'large', 'huge'],
  wander: ['none', 'little', 'some', 'lots'],
  side: ['auto', 'left', 'middle', 'right'],
  tidy: [1, 5, 15, 0],
  surprises: ['never', 'rarely', 'sometimes', 'often'],
  sleep: [1, 5, 15, 0],
  quiet: ['off', 'calm', 'peek', 'hidden'],
  panel: ['side', 'window'],
};
const SWITCHES = ['bubbles', 'quietTyping', 'eyes', 'through', 'shake', 'snacks', 'hunger', 'season', 'unlocked'];

export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const one = list => list[Math.floor(Math.random() * list.length)];
const isTime = t => typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
const text = (v, n) =>
  typeof v === 'string'
    ? v
        .replace(/[\u0000-\u001f\u007f]/g, '')
        .trim()
        .slice(0, n)
    : '';
const count = v => (Number.isFinite(v) ? clamp(Math.floor(v), 0, 1e7) : 0);
const only = (list, known) => known.filter(x => Array.isArray(list) && list.includes(x));

/* Whatever is stored, what comes out is usable: an odd value falls back to its default.
   fresh: places that came later, for settings from before those were kept track of.
   ids: the mascots there are. places: where they may stand here. defaults: what this host starts with. */
export function cleanSettings(raw, { ids, places, defaults = {}, fresh = [] }) {
  const s = raw && typeof raw === 'object' ? raw : {},
    out = { ...DEFAULTS, pets: ids.slice(0, 1), places: places.slice(0, 1), ...defaults };
  for (const k in CHOICES) if (CHOICES[k].includes(s[k])) out[k] = s[k];
  for (const k of SWITCHES) if (typeof s[k] === 'boolean') out[k] = s[k];
  if (Number.isFinite(s.things)) out.things = clamp(Math.round(s.things), 0, MAX_THINGS);
  if (Number.isFinite(s.helpers)) out.helpers = clamp(Math.round(s.helpers), 0, MAX_HELPERS);
  for (const k of ['quietFrom', 'quietTo']) if (isTime(s[k])) out[k] = s[k];
  if (Array.isArray(s.pets)) out.pets = only(s.pets, ids);
  /* secrets that don't play by themselves any more, 'mascot:secret' */
  if (Array.isArray(s.muted))
    out.muted = [...new Set(s.muted)].filter(k => typeof k === 'string' && /^[\w-]{1,40}:[\w-]{1,40}$/.test(k)).slice(0, 2000);
  /* a place that is new since these were saved starts as this host has it */
  const saved = only(s.places, places),
    later = places.filter(
      p => (Array.isArray(s.knows) ? !s.knows.includes(p) : fresh.includes(p)) && defaults.places?.includes(p),
    );
  if (saved.length) out.places = only([...saved, ...later], places);
  out.knows = places;
  return out;
}

/* What stands on something that moved sideways or got another width goes along: x keeps its place between the ends, half
   is how far it stays away from them. Past an end it keeps its distance to that end. */
export function along(x, was, is, half = 0) {
  const a = was.x0 + half,
    b = was.x1 - half,
    a2 = is.x0 + half,
    b2 = is.x1 - half;
  if (x <= a || b <= a) return x + is.x0 - was.x0;
  if (x >= b) return x + is.x1 - was.x1;
  return b2 > a2 ? a2 + ((x - a) / (b - a)) * (b2 - a2) : (a2 + b2) / 2;
}

/* ---- levels ---- */
export const XP = { done: 6, tool: 1, helper: 2, fed: 3, play: 2, secret: 5, thing: 2, badge: 8 };
export const levelXp = level => 15 * (level - 1) ** 2;
export const levelOf = xp => Math.min(MAX_LEVEL, 1 + Math.floor(Math.sqrt(Math.max(0, xp) / 15)));
export const progress = xp => {
  const l = levelOf(xp);
  return l >= MAX_LEVEL ? 1 : (xp - levelXp(l)) / (levelXp(l + 1) - levelXp(l));
};
/* ---- moving in ----
   With a starter you begin with one mascot of your choice. The others follow when the levels of those you have add up to
   this much; past the end of the list it is STEP more each time. */
export const ROOMS = [3, 7, 12, 18],
  STEP = 7;
export const roomAt = n => ROOMS[n - 1] ?? ROOMS[ROOMS.length - 1] + STEP * (n - ROOMS.length);
export const levelsOf = save => save.met.reduce((n, id) => n + levelOf(save.pets[id].xp), 0);
export function roomFor(save) {
  const sum = levelsOf(save);
  let n = 1;
  while (sum >= roomAt(n)) n++;
  return n;
}
export const allowed = (thing, level) => (thing.level || 1) <= level;
/* the same for food and looks, which can also be opened all at once */
export const reached = (thing, own, settings) => settings.unlocked || allowed(thing, levelOf(own.xp));
/* what a mascot gets between two levels */
export const unlocks = (pack, from, to) =>
  ['wear', 'colours', 'foods'].flatMap(k => pack[k].filter(x => (x.level || 1) > from && (x.level || 1) <= to));

/* ---- the calendar ---- */
export const isChristmas = d => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
const minutes = t => +t.slice(0, 2) * 60 + +t.slice(3);
export function inQuietHours(s, d) {
  if (!s.quietFrom || !s.quietTo || s.quietFrom === s.quietTo) return false;
  const n = d.getHours() * 60 + d.getMinutes(),
    a = minutes(s.quietFrom),
    b = minutes(s.quietTo);
  return a < b ? n >= a && n < b : n >= a || n < b;
}
export const isWinter = d => [11, 0, 1].includes(d.getMonth());
export const inSeason = (x, settings, now) =>
  settings.season && ((x.season === 'christmas' && isChristmas(now)) || (x.season === 'winter' && isWinter(now)));
/* A hat, something round the neck and something to hold go together, as "bow+tophat", when the pack says what goes where:
   slots: { neck: [ids], head: [ids], hand: [ids], full: [ids] }. Of each kind it wears one; a full costume goes with
   nothing. The first outfit can be in a slot too: it is what is there when nothing else of that slot is. */
export const SLOTS = ['neck', 'head', 'hand'];
export const pieces = wear => String(wear || '').split('+');
export const has = (wear, list) => list.includes(wear) || pieces(wear).some(x => list.includes(x));
const slotOf = (pack, id) => SLOTS.findIndex(k => pack.slots?.[k]?.includes(id));
export function fits(pack, wear) {
  const l = pieces(wear);
  if (!l.every(x => pack.wear.some(w => w.id === x))) return false;
  if (l.length === 1) return true;
  const at = l.map(x => slotOf(pack, x));
  return !l.includes(pack.wear[0].id) && at.every((n, i) => n >= 0 && (!i || n > at[i - 1]));
}
/* what it wears after you picked one more piece, or picked one it already had on */
export function putOn(pack, now, id) {
  const bare = pack.wear[0].id,
    slot = slotOf(pack, id);
  if (slot < 0) return id;
  const on = SLOTS.map((_, n) => pieces(now).find(x => x !== bare && slotOf(pack, x) === n));
  on[slot] = id === bare || on[slot] === id ? undefined : id;
  return on.filter(Boolean).join('+') || bare;
}
/* is this piece on? */
export function isOn(pack, now, id) {
  const l = pieces(now),
    slot = slotOf(pack, id);
  if (l.includes(id)) return true;
  return id === pack.wear[0].id && slot >= 0 && l.every(x => slotOf(pack, x) >= 0 && slotOf(pack, x) !== slot);
}
/* what it wears: your pick, or something for the season while you have picked nothing */
export function wearing(pack, own, settings, now = new Date()) {
  const open = id => {
    const x = pack.wear.find(w => w.id === id);
    return !!x && (reached(x, own, settings) || inSeason(x, settings, now));
  };
  if (own.wear && fits(pack, own.wear) && pieces(own.wear).every(open)) return own.wear;
  return (pack.wear.find(x => inSeason(x, settings, now)) || pack.wear[0]).id;
}
export const coloured = (pack, own, settings) =>
  pack.colours.find(x => x.id === own.colour && reached(x, own, settings))?.id || pack.colours[0]?.id || '';
export const dayOf = d =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/* days in a row: today counts once, a day missed starts over */
export function greet(own, now = new Date()) {
  const today = dayOf(now),
    y = new Date(now);
  y.setDate(y.getDate() - 1);
  if (own.day === today) return false;
  own.days = own.day === dayOf(y) ? own.days + 1 : 1;
  own.day = today;
  return true;
}

/* ---- peckish ----
   Counts the minutes it was awake in an open window since its last meal, so nobody comes back from a weekend to a hungry
   mascot. All it changes is which small moments it plays; nothing is ever lost. */
export const HUNGRY = 90;
export const hungry = (own, settings) => settings.hunger && own.empty >= HUNGRY;

/* ---- what is saved ----
   { v, met: [ids of those who moved in], anew: how often everything was started over,
     pets: { <id>: { name, xp, wear, colour, snacks: { <food>: n }, empty, place, at, secrets: [ids], badges: [ids], n: { <counter>: n }, day, days } } } */
const counters = raw =>
  Object.fromEntries(
    Object.entries(raw && typeof raw === 'object' ? raw : {})
      .filter(([k, v]) => /^[a-z][\w:-]{0,40}$/.test(k) && count(v) > 0)
      .slice(0, 200)
      .map(([k, v]) => [k, count(v)]),
  );
/* how two of them get along: 'a|b', in alphabetical order, from rivals to friends. Nothing there means they don't mind */
export const BOND = 12,
  FRIENDS = 5,
  RIVALS = -5;
export const pair = (a, b) => [a, b].sort().join('|');
const bonds = (raw, packs) => {
  const ids = packs.map(p => p.id),
    out = {};
  for (const a of ids)
    for (const b of ids) {
      const n = raw?.[pair(a, b)];
      if (a < b && Number.isFinite(n) && n) out[pair(a, b)] = clamp(Math.round(n), -BOND, BOND);
    }
  return out;
};
export function cleanSave(raw, packs) {
  const s = raw && typeof raw === 'object' ? raw : {},
    out = { v: 1, met: [], anew: count(s.anew), pets: {}, bonds: bonds(s.bonds, packs) };
  for (const p of packs) {
    const q = s.pets?.[p.id] || {};
    out.pets[p.id] = {
      name: text(q.name, 24),
      xp: count(q.xp),
      wear: q.wear && fits(p, q.wear) ? q.wear : '',
      colour: p.colours.some(c => c.id === q.colour) ? q.colour : '',
      snacks: Object.fromEntries(
        p.foods.map((f, i) => [f.id, q.snacks ? Math.min(MAX_SNACKS, count(q.snacks[f.id])) : i === 0 ? 3 : 0]),
      ),
      empty: Math.min(HUNGRY, count(q.empty)),
      place: text(q.place, 24),
      at: Number.isFinite(q.at) ? clamp(q.at, 0, 1) : null,
      secrets: only(
        q.secrets,
        p.secrets.map(x => x.id),
      ),
      badges: only(
        q.badges,
        p.achievements.map(x => x.id),
      ),
      n: counters(q.n),
      /* how often it was started over: the later start always wins over an older copy */
      again: count(q.again),
      day: /^\d{4}-\d\d-\d\d$/.test(q.day) ? q.day : '',
      days: count(q.days),
    };
  }
  /* from before you had to choose: whoever used them keeps them all */
  const ids = packs.map(p => p.id);
  out.met = Array.isArray(s.met)
    ? [...new Set(s.met)].filter(x => ids.includes(x))
    : ids.some(id => out.pets[id].xp > 0)
      ? ids
      : [];
  return out;
}
/* Two windows, or this browser and a saved copy: the one further along wins, and nothing found is lost. */
export function mergeSaves(a, b, packs) {
  const out = cleanSave(a, packs),
    other = cleanSave(b, packs);
  out.met = out.anew === other.anew ? [...new Set([...out.met, ...other.met])] : out.anew > other.anew ? out.met : other.met;
  /* friends and rivals come from the one that knows more, what the other one has besides is kept */
  const known = s => Object.values(s.pets).reduce((n, p) => n + p.xp, 0),
    again = (s, k) => k.split('|').reduce((n, id) => n + s.pets[id].again, s.anew * 1e6),
    ahead = known(other) > known(out),
    [mine, theirs] = [out.bonds, other.bonds];
  out.bonds = {};
  for (const k of new Set([...Object.keys(mine), ...Object.keys(theirs)])) {
    const later = again(other, k) - again(out, k),
      n = later > 0 ? theirs[k] : later < 0 ? mine[k] : ahead ? (theirs[k] ?? mine[k]) : (mine[k] ?? theirs[k]);
    if (n) out.bonds[k] = n;
  }
  out.anew = Math.max(out.anew, other.anew);
  for (const p of packs) {
    const x = out.pets[p.id],
      y = other.pets[p.id],
      z = (out.pets[p.id] = y.xp > x.xp ? y : x);
    if (x.again !== y.again) {
      out.pets[p.id] = x.again > y.again ? x : y;
      continue;
    }
    z.n = Object.fromEntries(
      [...new Set([...Object.keys(x.n), ...Object.keys(y.n)])].map(k => [k, Math.max(x.n[k] || 0, y.n[k] || 0)]),
    );
    for (const k of ['secrets', 'badges'])
      z[k] = p[k === 'badges' ? 'achievements' : k].map(s => s.id).filter(s => x[k].includes(s) || y[k].includes(s));
    const late = x.day > y.day ? x : x.day < y.day ? y : x.days > y.days ? x : y;
    [z.day, z.days] = [late.day, late.days];
  }
  return out;
}
