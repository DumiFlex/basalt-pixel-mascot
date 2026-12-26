/* The focus timer and the reminders: what is set, what time it is, and what happens next. It knows nothing about mascots.
   It runs beside the page, so a reminder also comes while nobody is out. Everything is a plain object that can be written
   to a file, with moments as Date.now() gives them, so it goes on after a restart. */
const MINUTE = 60000,
  LATER = 10 * MINUTE, // "In 10 minutes"
  GONE = 5 * MINUTE, // the PC slept or was off for longer than this past the end of a part: the round is over, without a word
  MISSED = 60 * MINUTE, // a reminder that comes again and is later than this waits for its next day instead
  MOST = 50; // reminders
export const LENGTHS = [15, 25, 50, 90],
  RESTS = [5, 10, 15],
  ROUNDS = [1, 2, 3, 4],
  REPEATS = ['once', 'daily', 'weekdays'];
const pick = (l, x, usual) => (l.includes(x) ? x : usual),
  time = x => Number.isFinite(x) && x > 0,
  CLOCK = /^([01]\d|2[0-3]):[0-5]\d$/;

/* The next time the clock shows this after t. Counted in days and hours of the calendar, so it is right when the clocks change */
export function nextAt(clock, repeat, t) {
  const [h, m] = clock.split(':').map(Number),
    d = new Date(t);
  for (let day = 0; ; day++) {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + day, h, m);
    if (+x > t && (repeat !== 'weekdays' || x.getDay() % 6)) return +x;
  }
}

/* what came from a file or from the page. A part of it that makes no sense is left out */
export function clean(raw, t) {
  const s = raw && typeof raw === 'object' ? raw : {},
    f = s.focus || {},
    r = s.run,
    seen = new Set();
  const focus = {
    minutes: pick(LENGTHS, f.minutes, 25),
    rest: pick(RESTS, f.rest, 5),
    rounds: pick(ROUNDS, f.rounds, 4),
  };
  return {
    focus,
    /* a run keeps the lengths it was started with */
    run:
      r &&
      ['focus', 'rest'].includes(r.part) &&
      time(r.long) &&
      (time(r.ends) || time(r.left)) &&
      LENGTHS.includes(r.minutes) &&
      RESTS.includes(r.rest) &&
      ROUNDS.includes(r.rounds) &&
      ROUNDS.includes(r.round) &&
      r.round <= r.rounds
        ? {
            part: r.part,
            round: r.round,
            minutes: r.minutes,
            rest: r.rest,
            rounds: r.rounds,
            long: r.long,
            ...(time(r.left) ? { left: Math.min(r.left, r.long) } : { ends: Math.min(r.ends, t + r.long) }),
          }
        : null,
    reminders: (Array.isArray(s.reminders) ? s.reminders : [])
      .map(x => {
        const text = typeof x?.text === 'string' ? x.text.trim().slice(0, 80) : '';
        if (!text || !CLOCK.test(x.clock) || !Number.isInteger(x.id) || seen.has(x.id)) return null;
        seen.add(x.id);
        const repeat = pick(REPEATS, x.repeat, 'once');
        return { id: x.id, text, clock: x.clock, repeat, next: time(x.next) ? x.next : nextAt(x.clock, repeat, t), due: !!x.due };
      })
      .filter(Boolean)
      .slice(0, MOST),
  };
}

const part = (run, name, round, from) => {
  const long = (name === 'focus' ? run.minutes : run.rest) * MINUTE;
  return { part: name, round, minutes: run.minutes, rest: run.rest, rounds: run.rounds, long, ends: from + long };
};
export const leftOf = (run, t) => (run ? Math.max(0, run.left ?? run.ends - t) : 0);

/* Time has passed. Gives [state, what happened]: { kind: 'rest' | 'focus' | 'over' } or { kind: 'due', id }. The state is the
   same object when nothing did */
export function step(state, t) {
  const news = [];
  let { run, reminders } = state;
  if (run?.ends <= t) {
    if (t - run.ends > GONE) run = null;
    else if (run.part === 'rest') run = part(run, 'focus', run.round + 1, t);
    else if (run.round < run.rounds) run = part(run, 'rest', run.round, t);
    else run = null;
    news.push({ kind: run?.part || (t - state.run.ends > GONE ? 'lost' : 'over') });
  }
  if (reminders.some(x => !x.due && x.next <= t))
    reminders = reminders.map(x => {
      if (x.due || x.next > t) return x;
      if (x.repeat !== 'once' && t - x.next > MISSED) return { ...x, next: nextAt(x.clock, x.repeat, t) };
      news.push({ kind: 'due', id: x.id });
      return { ...x, due: true };
    });
  return run === state.run && reminders === state.reminders ? [state, news] : [{ ...state, run, reminders }, news];
}

/* What you can ask for. Anything else changes nothing */
const ASKS = {
  focus: (s, x) => ({ ...s, focus: { ...s.focus, ...x } }),
  start: (s, _, t) => ({ ...s, run: part(s.focus, 'focus', 1, t) }),
  stop: s => ({ ...s, run: null }),
  pause: (s, _, t) => (s.run?.ends > t ? { ...s, run: { ...s.run, ends: undefined, left: s.run.ends - t } } : s),
  go: (s, _, t) => (s.run?.left ? { ...s, run: { ...s.run, left: undefined, ends: t + s.run.left } } : s),
  /* on to the next part, without waiting for the end of this one */
  skip: (s, _, t) => (s.run ? step({ ...s, reminders: [], run: { ...s.run, left: undefined, ends: t } }, t)[0].run : null),
  add: (s, x, t) => ({
    ...s,
    reminders: [
      ...s.reminders,
      { text: x?.text, clock: x?.clock, repeat: x?.repeat, id: 1 + Math.max(0, ...s.reminders.map(r => r.id)) },
    ],
  }),
  remove: (s, id) => ({ ...s, reminders: s.reminders.filter(x => x.id !== id) }),
  done: (s, id, t) => ({
    ...s,
    reminders: s.reminders.flatMap(x =>
      x.id !== id ? [x] : x.repeat === 'once' ? [] : [{ ...x, due: false, next: nextAt(x.clock, x.repeat, t) }],
    ),
  }),
  later: (s, id, t) => ({
    ...s,
    reminders: s.reminders.map(x => (x.id === id && x.due ? { ...x, due: false, next: t + LATER } : x)),
  }),
};
export function ask(state, what, value, t) {
  if (!Object.hasOwn(ASKS, what)) return state;
  const next = ASKS[what](state, value, t);
  return clean(what === 'skip' ? { ...state, run: next } : next, t);
}
