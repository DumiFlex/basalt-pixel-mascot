/* How often everything happens by itself. Every number is in here, and test/odds.test.mjs measures what comes out of them.

   Small things (a walk, a snack, a look round) are drawn from SMALL after a pause. The big ones each have a clock: the next
   one is due after its GAP, and whoever has nothing to do then plays it. So a second mascot doesn't make everything happen
   twice as often.

   All times are minutes of being on screen. The clock stands still while the page is closed or in the background, and goes
   on where it stopped (`save.pace`): nothing piles up and nothing starts over. */

/* how much a mascot moves about (the setting "wander") */
export const ROAM = { none: 0, little: 0.16, some: 0.45, lots: 1 };
/* seconds between two small things of one mascot */
export const PAUSE = { none: 45, little: 40, some: 20, lots: 5 };
/* each more mascot makes the pause of all of them this much longer, but not where there should be a lot going on */
const CROWD = { none: 0.25, little: 0.25, some: 0.25, lots: 0.08 };
export const pauseOf = (wander, n, rnd = Math.random) => PAUSE[wander] * (1 + CROWD[wander] * (n - 1)) * (0.6 + rnd() * 0.9);

/* what a mascot does next, out of 1. What is left over is one of its everyday animations */
export const SMALL = { fetch: 0.12, old: 0.14, lurk: 0.04, stroll: 0.28 };

/* minutes until the next big thing, for one or two mascots with "wander" on "some" */
export const GAP = {
  egg: { never: Infinity, rarely: 45, sometimes: 15, often: 5 }, // the setting "surprises"
  scene: 10, // something they do together
  steal: 90, // somebody walks into an easter egg
};
/* the setting "wander" makes that longer or shorter */
const BUSY = { none: 1.5, little: 1.5, some: 1, lots: 0.25 };
/* each more mascot makes it this much shorter */
const MORE = 0.15;
/* quiet after something big, in minutes, and again longer or shorter with "wander" */
const REST = 2;
/* and somebody is honked awake no more often than this, and not every time */
export const WAKE = { minutes: 15, chance: 0.6 };
/* one mascot is hungry in front of you no more often than this */
export const HUNGER = 12;

/* Gags that are only funny when they are rare. The first time comes with this chance, after that they need so many hours
   on screen in between. Someone who asks for the scene gets them by chance */
export const RARE = {
  early: { chance: 0.25, hours: 20 }, // starts singing before the band does
  cheat: { chance: 0.35, hours: 6 }, // in a race or in front of the goal
  plug: { chance: 0.3, hours: 20 }, // a megaphone in goal
};

/* The nest somebody has built (nest.js). How long he sits in it, how long he is away from it, how long it is empty before somebody
   else sits down in it, and how long that one stays, in minutes */
export const NEST = {
  sits: [2, 5],
  away: [1, 3],
  empty: [1.5, 5],
  visits: [1, 3],
  notice: [6, 14], // seconds until he sees that somebody sits in his nest
  old: 20, // minutes, and then he takes it apart the next time he has nothing better to do
  packs: 0.2, // how often he does that when he gets up
  undoes: 0.15, // and how often instead of sitting down in it again
  spite: 0.15, // and how often rather than leaving it to somebody else
};

/* the last ones are not picked again: easter eggs of one mascot, things they do together */
const AGAIN = { egg: 8, scene: 6 };
const KEPT = 60;

export const HOUR = 3600;
const isTime = n => Number.isFinite(n) && n >= 0 && n < 1e10;

/* what is saved: seconds on screen, when each clock is due, when each gag last came, and what came last */
export function cleanPace(raw) {
  const r = raw && typeof raw === 'object' ? raw : {},
    times = (o, ids) => Object.fromEntries(ids.filter(k => isTime(o?.[k])).map(k => [k, Math.round(o[k])]));
  return {
    t: isTime(r.t) ? Math.round(r.t) : 0,
    due: times(r.due, ['egg', 'scene', 'steal']),
    rare: times(r.rare, Object.keys(RARE)),
    past: (Array.isArray(r.past) ? r.past : []).filter(x => typeof x === 'string' && x.length < 80).slice(-KEPT),
  };
}
/* two windows count the same time: the one further along wins, and a gag that came in either has come */
export function mergePace(a, b) {
  const [far, near] = a.t >= b.t ? [a, b] : [b, a],
    rare = { ...near.rare };
  for (const [k, t] of Object.entries(far.rare)) rare[k] = Math.max(t, rare[k] ?? 0);
  return { ...far, rare };
}

export class Odds {
  /* world: its `save`, `settings` and `pets` */
  constructor(world, rnd = Math.random) {
    this.world = world;
    this.rnd = rnd;
    this.t = world.save.pace?.t || 0;
    this.quiet = 0;
    this.lead = '';
  }
  get pace() {
    return (this.world.save.pace ||= cleanPace());
  }
  /* seconds that somebody could see them. true: time to save */
  step(dt) {
    this.t = Math.max(this.t + dt, this.pace.t);
    if (this.t - this.pace.t < 600) return false;
    this.pace.t = Math.round(this.t);
    return true;
  }
  /* somebody goes away: a short visit counts too. true: there was enough of it to save */
  pause() {
    if (this.t - this.pace.t < 5) return false;
    this.pace.t = Math.round(this.t);
    return true;
  }
  /* seconds until the next one */
  gap(id) {
    const { surprises } = this.world.settings,
      n = Math.max(0, this.world.pets.length - (id === 'egg' ? 1 : 2)),
      min = id === 'egg' ? GAP.egg[surprises] : GAP[id];
    return (min * 60 * this.busy) / (1 + MORE * n);
  }
  /* Is it time for the next one? A changed setting counts right away: it is never further off than the longest gap now */
  due(id) {
    const gap = this.gap(id),
      { due } = this.pace;
    if (!Number.isFinite(gap)) return false;
    due[id] ??= Math.round(this.t + gap * (0.3 + this.rnd() * 0.7));
    due[id] = Math.min(due[id], Math.round(this.t + gap * 1.5));
    return this.t >= due[id] && (id === 'steal' || this.t >= this.quiet);
  }
  /* it happens: the next one is a gap away, and nothing big comes right after it. asked: by hand, so the clock doesn't mind */
  took(id, what, asked) {
    const p = this.pace;
    p.t = Math.round(this.t);
    if (!asked) p.due[id] = Math.round(this.t + this.gap(id) * (0.6 + this.rnd() * 0.8));
    if (what) p.past = [...p.past.filter(x => x !== what), what].slice(-KEPT);
    this.quiet = this.t + REST * 60 * this.busy;
    this.world.store?.();
  }
  /* how much longer or shorter everything takes with this setting */
  get busy() {
    return BUSY[this.world.settings.wander];
  }
  /* what didn't come lately, or everything when there is too little to choose from */
  fresh(kind, list, key) {
    const last = this.pace.past.filter(x => x.startsWith(kind)),
      n = Math.min(AGAIN[kind.split(':')[0]], list.length - 1),
      out = n > 0 ? last.slice(-n) : [];
    return list.filter(x => !out.includes(kind + key(x)));
  }
  rare(id, asked) {
    const { chance, hours } = RARE[id],
      at = this.pace.rare[id];
    if (!asked && at !== undefined && this.t - at < hours * HOUR * this.busy) return false;
    if ((asked || at === undefined) && this.rnd() >= chance) return false;
    if (!asked) this.pace.rare[id] = Math.round(this.t);
    return true;
  }
}
