/* Sounds, for those who want them (the settings `sound` and `volume`), the way an old handheld makes them: a few simple waves
   and some noise. There are no recordings; each sound is worked out sample by sample the first time it is needed.
   A pack may bring `sounds`:
     hello   the one you hear when you switch sounds on
     little  what the little ones say when they are happy or done
     sing    (k, half tone, seconds) => [parts]: one note of the carol. Without it a mascot hums
     cues    { animation: { frame: sound } }, frames counted without taking a prop out
     calls   [sound]: what comes out of a beak or a mouth you see open for it. On the way it is heard every time, where wings and
             other noises fade
     soft    the same for what they do all day (walk, think, type, sleep): softer, unless you asked for that animation
     plays   its instrument in the band (band.js), for a mascot somebody made; `key` is what its sounds are kept under
     ends    { animation: { first: { frame: sound }, last: { … } } }: while it takes a prop out, and puts it away
     make    { sound: k => k.mix([...]) }, k being KIT below. What isn't in there is looked for in SHARED. */
import { BEAT, leadOf, loop, loudOf, partOf, sings } from './band.js';
import { castCarol, hum } from './carol.js';
import { tunesOf } from './tunes.js';
import { MAX_VOLUME, clamp, one } from './rules.js';

const RATE = 44100,
  TAU = Math.PI * 2;

/* a line through points [[when, from 0 to 1, value], ...], or just a number. Pitches glide the way the ear hears them. */
const line = (p, t, log) => {
  if (!Array.isArray(p)) return p;
  let i = 0;
  while (i < p.length - 1 && p[i + 1][0] <= t) i++;
  const a = p[i],
    b = p[i + 1];
  if (!b || t <= a[0]) return a[1];
  const k = (t - a[0]) / (b[0] - a[0]);
  return log ? a[1] * (b[1] / a[1]) ** k : a[1] + (b[1] - a[1]) * k;
};
const edge = (n, N, a, r) => Math.min(1, n / (a * RATE + 1), (N - n) / (r * RATE + 1));
/* ---- the parts of a sound ----
   Each gives { at: when it starts in seconds, x: its samples }. d is how long it lasts, f its pitch, g how strong and env how
   strong along the way.
   Sixty times a second it picks a new pitch and one of sixteen strengths, and in between it only repeats itself. */
const FRAME = 1 / 60,
  LEVELS = 15,
  WIDE = 32;
/* one turn of a wave in 32 steps of 16 levels each, the way such a machine keeps it */
const table = fn => {
  const l = Array.from({ length: WIDE }, (_, i) => fn(i / WIDE)),
    top = Math.max(...l.map(Math.abs));
  return l.map(v => (Math.round(((v / top + 1) / 2) * LEVELS) / LEVELS) * 2 - 1);
};
const TRI = table(t => 1 - 4 * Math.abs(t - 0.5));
/* the wave of a throat at this pitch. form: [[pitch, width, strength], ...] of what it lets through */
const throat = (f, form, roll = 0.6) => {
  const amp = Array.from(
    { length: 15 },
    (_, i) => form.reduce((m, [c, wide, k]) => m + k / (1 + (((i + 1) * f - c) / wide) ** 2), 0.03) / (i + 1) ** roll,
  );
  return table(t => amp.reduce((v, k, i) => v + k * Math.sin(TAU * (i + 1) * t + i * i * 0.35), 0));
};
/* a step without the hiss a computer adds to it. p: where in the turn, w: how much of a turn one sample is */
const soft = (p, w) => {
  if (p < w) return 2 * (p / w) - (p / w) ** 2 - 1;
  if (p > 1 - w) return ((p - 1) / w) ** 2 + (2 * (p - 1)) / w + 1;
  return 0;
};
/* one step of a table. A low note stays on each step so long that you would hear the steps themselves, as a buzz on top of
   it, so there it glides from one to the next. plain: 0 to 1, how much */
const read = (w, p, plain) => {
  const i = Math.floor(p * WIDE);
  return plain ? w[i] + (w[(i + 1) % WIDE] - w[i]) * (p * WIDE - i) * plain : w[i];
};
/* w: 'pulse' (duty: how much of the turn it is up, one number or a list to go through), 'noise', 'metal' (noise that
   repeats itself, almost a tone) or a table. arp: the pitch times each of these in turn. vib: [how fast, half tones] */
function chip(at, d, f, { w = 'pulse', duty = 0.5, arp = [1], pace = 1, vib = [0, 0], env, g = 1 } = {}) {
  const N = Math.round(d * RATE),
    x = new Float32Array(N),
    duties = [duty].flat(),
    span = Math.round(FRAME * RATE),
    noise = w === 'noise' || w === 'metal';
  let p = 0,
    bits = 0x7fff,
    turn = 0,
    up = 0,
    half = 0.5,
    amp = 0,
    plain = 0,
    still = 0;
  for (let n = 0; n < N; n++) {
    if (n % span === 0) {
      const i = n / span,
        t = Math.min(1, n / N);
      turn =
        (line(f, t, true) * arp[Math.floor(i / pace) % arp.length] * 2 ** ((vib[1] * Math.sin(TAU * vib[0] * i * FRAME)) / 12)) /
        RATE;
      plain = clamp((280 - turn * RATE) / 100, 0, 1);
      half = duties[Math.min(i, duties.length - 1)];
      amp = Math.round(clamp(env ? line(env, t) : 1, 0, 1) * LEVELS) / LEVELS;
    }
    still += (amp - still) * 0.02; // no click when it gets louder or stops
    p += turn;
    if (noise)
      while (p >= 1) {
        p -= 1;
        const b = (bits ^ (bits >> 1)) & 1;
        bits = (bits >> 1) | (b << 14);
        if (w === 'metal') bits = (bits & ~64) | (b << 6);
        up = bits & 1 ? 1 : -1;
      }
    else p -= Math.floor(p);
    const v = noise
      ? up
      : w === 'pulse'
        ? (p < half ? 1 : -1) + soft(p, turn) - soft((p + 1 - half) % 1, turn) + 1 - 2 * half
        : read(w, p, plain);
    x[n] = v * g * still * Math.min(1, (N - n) / 90);
  }
  return { at, x };
}
/* one after another: [[half tone, how many frames], ...]; no half tone is a rest */
const tune = (at, notes, o = {}) => {
  let t = at;
  return notes.flatMap(([n, long]) => {
    const from = t;
    t += long * FRAME;
    return n == null ? [] : [chip(from, long * FRAME, note(n), { env: DOWN, ...o })];
  });
};
const note = n => 440 * 2 ** ((n - 69) / 12),
  DOWN = [
    [0, 1],
    [1, 0.35],
  ],
  FADE = [
    [0, 1],
    [1, 0],
  ],
  SWELL = [
    [0, 0.2],
    [0.4, 1],
    [1, 0],
  ];
/* The parts together, evened out so nobody is louder than the others. echo: [seconds, how much] the same again, softer */
function mix(parts, { loud = 1, echo } = {}) {
  parts = [parts].flat(3);
  const N = Math.max(...parts.map(p => Math.round(p.at * RATE) + p.x.length)),
    gap = echo ? Math.round(echo[0] * RATE) : 0,
    out = new Float32Array(N + 2 * gap);
  for (const { at, x } of parts) for (let i = 0, o = Math.round(at * RATE); i < x.length; i++) out[o + i] += x[i];
  for (let i = gap; gap && i < out.length; i++) out[i] += out[i - gap] * echo[1];
  const W = RATE / 20,
    e = new Float32Array(out.length);
  let dull = 0,
    flat = 0,
    last = 0,
    sum = 0,
    top = 1e-6,
    peak = 1e-6;
  for (let i = 0; i < out.length; i++) {
    const was = flat;
    dull += (out[i] - dull) * 0.68; // a small speaker takes the edge off
    flat = dull - last + 0.995 * flat;
    last = dull;
    out[i] = flat;
    e[i] = 3 * (flat - 0.86 * was) ** 2; // the ear hears little of what is very low
    sum += e[i] - (i >= W ? e[i - W] : 0);
    top = Math.max(top, sum / W);
    peak = Math.max(peak, Math.abs(flat));
  }
  const k = Math.min((0.1 * loud) / Math.sqrt(top), 1.5 / peak);
  for (let i = 0; i < out.length; i++) out[i] = Math.tanh(out[i] * k * 1.1) * 0.82 * edge(i, out.length, 0, 0.01);
  return out;
}
/* one sung note of d seconds: it swells a little and stays */
const sung = d => [[0, 0.25], [Math.min(0.3, 0.06 / d), 1], [Math.max(0.5, 1 - 0.12 / d), 0.8], [1, 0]]; // prettier-ignore
export const KIT = { sung, chip, tune, mix, throat, table, note, TRI, DOWN, FADE, SWELL };

/* what sounds the same whoever does it */
export const SHARED = {
  ...tunesOf(KIT),
  /* somebody walks in, and the music stops */
  scratch: () => mix([chip(0, 0.14, [[0, 900], [1, 4200]], { w: 'metal', env: SWELL }), chip(0.13, 0.2, [[0, 3800], [1, 420]], { w: 'metal', env: SWELL, g: 1.2 }), chip(0.05, 0.28, [[0, 240], [0.3, 760], [1, 90]], { duty: 0.25, env: DOWN, g: 0.6 })], { loud: 0.7 }), // prettier-ignore
  /* short, round and soft: a microphone that hears itself for a moment */
  feedback: () => mix([chip(0, 0.32, [[0, 1250], [0.7, 1720], [1, 1650]], { w: TRI, vib: [9, 0.3], env: [[0, 0], [0.45, 1], [0.7, 0.8], [1, 0]] })], { loud: 0.4 }), // prettier-ignore
  micdrop: () => mix([chip(0, 0.13, [[0, 260], [1, 60]], { w: TRI, env: DOWN, g: 1.8 }), chip(0, 0.06, 2600, { w: 'noise', env: DOWN, g: 0.7 }), chip(0.5, 0.08, [[0, 230], [1, 80]], { w: TRI, env: DOWN, g: 0.9 }), chip(0.81, 0.06, [[0, 210], [1, 90]], { w: TRI, env: DOWN, g: 0.5 })], { loud: 0.8, echo: [0.13, 0.2] }), // prettier-ignore
  /* the referee is a very small bird with a very small whistle */
  referee: () => mix([[0, 0.09], [0.13, 0.34]].map(([t, d]) => [chip(t, d, [[0, 2450], [0.15, 2900], [1, 2800]], { w: TRI, vib: [27, 1.1], env: [[0, 0.3], [0.1, 1], [0.85, 0.8], [1, 0]] }), chip(t, d, 6200, { w: 'noise', env: SWELL, g: 0.14 })]), { loud: 0.62, echo: [0.09, 0.15] }), // prettier-ignore
  /* a tight wire: it snaps, whips away and still sings a little */
  twang: () => mix([chip(0, 0.03, 7000, { w: 'metal', env: DOWN, g: 0.8 }), chip(0.01, 0.42, [[0, 1180], [0.12, 760], [1, 590]], { w: TRI, vib: [19, 1.5], env: DOWN, g: 1.2 }), chip(0.01, 0.2, [[0, 2360], [1, 1300]], { duty: 0.25, vib: [19, 1.5], env: FADE, g: 0.35 }), chip(0.05, 0.16, [[0, 2200], [0.5, 7600], [1, 3400]], { w: 'noise', env: SWELL, g: 0.35 })], { loud: 0.65 }), // prettier-ignore
  /* round and light: it knocks slower and slower, then tips from side to side, faster and faster, until it lies */
  rolling: () => mix([[0, 0.07, 0.145, 0.225, 0.315, 0.415, 0.525, 0.65].map((t, i) => [chip(t, 0.045, [[0, (i % 2 ? 390 : 440) - 12 * i], [1, 210]], { w: TRI, env: DOWN }), chip(t, 0.03, 3200 - 150 * i, { w: 'noise', env: FADE, g: 0.25 })]), [0.8, 0.9, 0.98, 1.04, 1.085, 1.12].map((t, i) => chip(t, 0.04, [[0, i % 2 ? 620 : 540], [1, 300]], { w: TRI, env: DOWN, g: 0.9 - 0.12 * i }))], { loud: 0.55 }), // prettier-ignore
  cricket: () => mix([0, 0.62].map(t => [0, 0.05, 0.1].map(u => chip(t + u, 0.035, [[0, 4100], [1, 4350]], { w: TRI, env: SWELL }))), { loud: 0.42 }), // prettier-ignore
  sting: () => mix([chip(0, 0.34, [[0, 150], [0.15, 82], [1, 52]], { w: TRI, env: DOWN, g: 1.5 }), chip(0, 0.16, [[0, 620], [0.3, 430], [1, 330]], { w: TRI, env: DOWN, g: 0.7 }), chip(0, 0.07, [[0, 2400], [1, 700]], { w: 'noise', env: FADE, g: 0.8 })], { loud: 0.9 }), // prettier-ignore
  magic: () => mix([chip(0, 0.2, [[0, 260], [1, 1560]], { duty: 0.25, env: SWELL, g: 0.7 }), chip(0.17, 0.12, [[0, 8000], [1, 2600]], { w: 'noise', env: FADE, g: 0.5 }), [84, 91, 88, 96].map((n, i) => chip(0.18 + i * 0.055, 0.15, note(n), { w: TRI, env: FADE }))], { loud: 0.6, echo: [0.09, 0.22] }), // prettier-ignore
  /* what is it going to be? */
  drumroll: () => mix([Array.from({ length: 26 }, (_, i) => chip(i * 0.045, 0.05, 2300 + (i % 2) * 500, { w: 'noise', env: DOWN, g: 0.25 + i * 0.022 })), Array.from({ length: 13 }, (_, i) => chip(i * 0.09, 0.06, [[0, 210], [1, 150]], { w: TRI, env: DOWN, g: 0.3 + i * 0.03 }))], { loud: 0.6 }), // prettier-ignore
  yellowcard: () => mix([chip(0, 0.09, note(67), { duty: 0.25, env: DOWN }), chip(0.11, 0.34, note(63), { duty: 0.25, vib: [6, 0.25], env: DOWN }), chip(0.11, 0.3, note(48), { w: TRI, env: DOWN })], { loud: 0.6 }), // prettier-ignore
  redcard: () => mix([[[60, 63, 66], 0, 0.16], [[59, 62, 65], 0.2, 0.16], [[54, 57, 60], 0.4, 0.75]].map(([l, t, d]) => l.map(n => chip(t, d, note(n), { duty: 0.25, vib: d > 0.3 ? [5, 0.3] : [0, 0], env: DOWN, g: 0.6 }))).concat([chip(0.4, 0.5, [[0, 120], [1, 40]], { w: TRI, env: DOWN, g: 1.8 }), chip(0.4, 0.4, 5000, { w: 'noise', env: FADE, g: 0.4 })]), { loud: 0.75 }), // prettier-ignore
  /* the same few people as in crowd, less pleased */
  boo: () => mix([0, 1, 2, 3, 4, 5].map(i => chip(i * 0.05, 1 - i * 0.03, [[0, 150 + i * 17], [0.25, 172 + i * 19], [1, 118 + i * 14]], { w: throat(160 + i * 17, [[330, 130, 1], [780, 240, 0.4]], 0.6), vib: [4 + i * 0.6, 0.35], env: SWELL, g: 0.6 })), { loud: 0.65, echo: [0.07, 0.25] }), // prettier-ignore
  tada: () => mix([[60, 64, 67, 72].map(n => chip(0, 0.1, note(n), { duty: 0.25, env: DOWN })), [65, 69, 72, 77].map(n => chip(0.14, 0.6, note(n), { duty: 0.25, vib: [6, 0.2], env: DOWN })), chip(0.14, 0.5, 9000, { w: 'noise', env: FADE, g: 0.5 })], { loud: 0.75 }), // prettier-ignore
  powerdown: () => mix([chip(0, 1.3, [[0, 520], [0.25, 430], [1, 38]], { duty: 0.25, env: [[0, 1], [0.7, 0.8], [1, 0]] }), chip(0.05, 1.2, [[0, 262], [1, 30]], { w: TRI, vib: [5, 0.8], env: DOWN })], { loud: 0.7 }), // prettier-ignore
  startup: () => mix([tune(0, [[60, 6], [67, 6], [72, 6], [76, 6], [79, 30]], { w: TRI, env: FADE }), chip(0.4, 0.7, note(84), { duty: 0.125, env: FADE, g: 0.4 }), chip(0.4, 0.7, note(88), { duty: 0.125, env: FADE, g: 0.4 })], { loud: 0.7, echo: [0.14, 0.3] }), // prettier-ignore
  snooze: () => mix([chip(0, 0.42, [[0, 88], [0.6, 112], [1, 96]], { w: TRI, arp: [1, 1.3], pace: 2, env: SWELL, g: 1.4 }), chip(0.02, 0.4, [[0, 900], [1, 1500]], { w: 'noise', env: SWELL, g: 0.3 })], { loud: 0.6 }), // prettier-ignore
  /* a very small stadium: it goes wild, or it can't believe it */
  crowd: () => mix([chip(0, 1.7, [[0, 1500], [0.2, 3600], [0.6, 3000], [1, 1400]], { w: 'noise', env: SWELL, g: 0.9 }), [0, 1, 2, 3, 4, 5].map(i => chip(0.05 + i * 0.07, 1.2 - i * 0.08, [[0, 330 + 47 * i], [0.3, 520 + 61 * i], [1, 430 + 40 * i]], { duty: 0.25, vib: [7 + i, 0.7], env: SWELL, g: 0.3 })), [0.2, 0.55, 0.95].map(t => chip(t, 0.16, [[0, 1500], [1, 2300]], { w: TRI, env: SWELL, g: 0.5 }))], { loud: 0.7 }), // prettier-ignore
  groan: () => mix([chip(0, 1.1, [[0, 1700], [1, 600]], { w: 'noise', env: SWELL, g: 0.5 }), [0, 1, 2, 3, 4].map(i => chip(i * 0.03, 1.1, [[0, 300 + 36 * i], [0.25, 290 + 34 * i], [1, 170 + 22 * i]], { duty: 0.25, vib: [5 + i, 0.4], env: SWELL, g: 0.45 }))], { loud: 0.65 }), // prettier-ignore
  coin: () => mix([tune(0, [[81, 5], [88, 18]], { env: FADE, duty: 0.5 })], { loud: 0.7 }), // prettier-ignore
  hop: () => mix([chip(0, 0.17, [[0, 210], [0.3, 260], [1, 620]], { duty: 0.25, env: DOWN })], { loud: 0.65 }), // prettier-ignore
  thump: () => mix([chip(0, 0.17, [[0, 190], [1, 45]], { w: TRI, g: 1.6, env: DOWN }), chip(0, 0.1, [[0, 2400], [1, 500]], { w: 'noise', env: FADE })], { loud: 0.85 }), // prettier-ignore
  knock: () => mix([chip(0, 0.06, [[0, 420], [1, 210]], { w: TRI, g: 1.5, env: FADE }), chip(0, 0.02, 5200, { w: 'metal', g: 0.5 })], { loud: 0.75 }), // prettier-ignore
  pop: () => mix([chip(0, 0.03, 9000, { w: 'noise' }), chip(0.02, 0.09, [[0, 900], [1, 260]], { duty: 0.5, env: FADE, g: 0.7 })], { loud: 0.75 }), // prettier-ignore
  gulp: () => mix([chip(0, 0.1, [[0, 300], [1, 130]], { w: TRI }), chip(0.12, 0.1, [[0, 150], [1, 420]], { w: TRI, env: DOWN })], { loud: 0.75 }), // prettier-ignore
  splash: () => mix([chip(0, 0.34, [[0, 9000], [0.25, 4200], [1, 1300]], { w: 'noise', env: FADE }), [0, 1, 2].map(i => chip(0.1 + i * 0.07, 0.05, [[0, 500 + 170 * i], [1, 1000 + 260 * i]], { w: TRI, g: 0.7 }))], { loud: 0.7 }), // prettier-ignore
  flap: () => mix([0, 1, 2].map(i => chip(i * 0.13, 0.09, [[0, 900], [0.5, 2600], [1, 1000]], { w: 'noise', env: SWELL })), { loud: 0.5 }), // prettier-ignore
  whoosh: () => mix([chip(0, 0.36, [[0, 700], [0.6, 5200], [1, 1500]], { w: 'noise', env: SWELL })], { loud: 0.5 }), // prettier-ignore
  tummy: () => mix([[1, 1], [4, 0.45]].map(([up, g]) => chip(0, 0.7, [[0, 70 * up], [0.25, 104 * up], [0.5, 66 * up], [0.75, 116 * up], [1, 72 * up]], { w: TRI, arp: [1, 1.19], pace: 2, env: [[0, 0.5], [0.3, 1], [0.8, 0.9], [1, 0.1]], g })), { loud: 0.95 }), // prettier-ignore
  levelup: () => mix([tune(0, [[67, 5], [71, 5], [74, 5], [79, 5], [83, 5], [86, 22]], { duty: 0.25 }), tune(0, [[55, 15], [62, 10], [67, 22]], { w: TRI, g: 1.2 })], { loud: 0.85 }), // prettier-ignore
  fanfare: () => mix([tune(0, [[72, 6], [null, 1], [72, 4], [null, 1], [72, 4], [76, 9], [79, 24]], { duty: 0.25 }), tune(0, [[60, 7], [null, 9], [64, 9], [60, 24]], { w: TRI, g: 1.2 })], { loud: 0.8 }), // prettier-ignore
  step: () => mix([chip(0, 0.04, [[0, 300], [1, 140]], { w: TRI, env: DOWN }), chip(0, 0.03, [[0, 900], [1, 600]], { w: TRI, env: FADE, g: 0.5 })], { loud: 0.5 }), // prettier-ignore
  patter: () => mix([0, 0.09, 0.18, 0.27].flatMap((t, i) => [chip(t, 0.05, [[0, i % 2 ? 420 : 360], [1, 150]], { w: TRI, g: 1.3, env: DOWN }), chip(t, 0.03, 2600, { w: 'noise', g: 0.5, env: FADE })]), { loud: 0.6 }), // prettier-ignore
  gallop: () => mix([0, 0.1, 0.24].map((t, i) => chip(t, 0.09, [[0, i > 1 ? 230 : 190], [1, 60]], { w: TRI, g: i > 1 ? 1.6 : 1.2, env: DOWN })).concat([0, 0.1, 0.24].map(t => chip(t, 0.05, [[0, 760], [1, 480]], { w: TRI, g: 0.7, env: FADE })), [0, 0.1, 0.24].map(t => chip(t, 0.03, 2300, { w: 'noise', g: 0.8, env: FADE }))), { loud: 0.7 }), // prettier-ignore
  key: () => mix([chip(0, 0.02, 5200, { w: 'metal', env: FADE }), chip(0, 0.03, [[0, 900], [1, 500]], { duty: 0.25, g: 0.3 })], { loud: 0.6 }), // prettier-ignore
  keys: () => mix([0, 0.09, 0.15, 0.26, 0.33].map((t, i) => chip(t, 0.02, 4300 + 500 * ((i * 3) % 4), { w: 'metal', env: FADE })), { loud: 0.4 }), // prettier-ignore
  scribble: () => mix([0, 0.1, 0.2, 0.31].map((t, i) => chip(t, 0.07, i % 2 ? [[0, 5200], [1, 8000]] : [[0, 8000], [1, 5000]], { w: 'noise', env: SWELL })), { loud: 0.42 }), // prettier-ignore
  page: () => mix([chip(0, 0.16, [[0, 3000], [0.6, 9000], [1, 5000]], { w: 'noise', env: SWELL }), chip(0.15, 0.03, 2600, { w: 'noise', env: FADE })], { loud: 0.55 }), // prettier-ignore
  rustle: () => mix([0, 0.07, 0.17, 0.25].map((t, i) => chip(t, 0.06, 3200 + 1400 * (i % 3), { w: 'noise', env: SWELL })), { loud: 0.5 }), // prettier-ignore
  snore: () => mix([chip(0, 0.7, [[0, 62], [1, 78]], { w: TRI, arp: [1, 1.3], pace: 2, env: SWELL }), chip(0.85, 0.5, [[0, 1500], [1, 700]], { w: 'noise', env: SWELL, g: 0.4 })], { loud: 0.5 }), // prettier-ignore
  camera: () => mix([chip(0, 0.025, 7000, { w: 'metal', env: FADE }), chip(0.07, 0.05, [[0, 9000], [1, 3000]], { w: 'noise', env: FADE }), chip(0.2, 0.22, [[0, 1500], [1, 4200]], { duty: 0.125, env: FADE, g: 0.35 })], { loud: 0.7 }), // prettier-ignore
  bell: () => mix([chip(0, 0.5, note(88), { w: TRI, env: FADE }), chip(0, 0.3, note(100), { duty: 0.25, env: FADE, g: 0.3 })], { loud: 0.55, echo: [0.16, 0.25] }), // prettier-ignore
  gong: () => mix([chip(0, 1.1, [[0, 112], [1, 106]], { duty: 0.25, vib: [6, 0.3], env: FADE }), chip(0, 0.7, 900, { w: 'metal', env: FADE, g: 0.4 })], { loud: 0.75, echo: [0.21, 0.3] }), // prettier-ignore
  twinkle: () => mix([91, 95, 98, 103].map((n, i) => chip(i * 0.07, 0.12, note(n), { duty: 0.5, env: FADE, g: 0.8 })), { loud: 0.45, echo: [0.13, 0.35] }), // prettier-ignore
  tick: () => mix([chip(0, 0.02, 1800, { duty: 0.5 }), chip(0.25, 0.02, 1350, { duty: 0.5 })], { loud: 0.35 }), // prettier-ignore
  crackle: () => mix([0, 0.06, 0.19, 0.24, 0.41, 0.52].map((t, i) => chip(t, 0.03, 2400 + 1300 * ((i * 2) % 5), { w: 'noise', env: FADE, g: 1 - (i % 3) * 0.25 })), { loud: 0.4 }), // prettier-ignore
  crumble: () => mix([0, 0.05, 0.12, 0.2, 0.29, 0.4].flatMap((t, i) => [chip(t, 0.07, 2200 - i * 260, { w: 'noise', env: FADE }), chip(t, 0.06, [[0, 210 - i * 16], [1, 90]], { w: TRI, g: 1.2 })]), { loud: 0.8 }), // prettier-ignore
  crack: () => mix([0, 0.05].map((t, i) => chip(t, 0.05, 8000 - i * 3500, { w: 'noise', env: DOWN })).concat(chip(0.01, 0.05, [[0, 500], [1, 180]], { w: TRI })), { loud: 0.7 }), // prettier-ignore
  boom: () => mix([chip(0, 0.9, [[0, 5000], [0.15, 1300], [1, 200]], { w: 'noise', env: FADE, g: 1.2 }), chip(0, 0.5, [[0, 130], [1, 32]], { w: TRI, g: 1.6, env: DOWN })], { loud: 1 }), // prettier-ignore
  clink: () => mix([chip(0, 0.13, 2350, { duty: 0.5, env: FADE }), chip(0.03, 0.16, 3130, { duty: 0.25, env: FADE, g: 0.6 })], { loud: 0.5 }), // prettier-ignore
  clang: () => mix([chip(0, 0.35, 1500, { w: 'metal', env: FADE }), chip(0, 0.3, [[0, 740], [1, 730]], { duty: 0.125, env: FADE, g: 0.8 })], { loud: 0.7, echo: [0.12, 0.2] }), // prettier-ignore
  drip: () => mix([chip(0, 0.07, [[0, 620], [1, 1500]], { w: TRI, env: DOWN })], { loud: 0.45, echo: [0.15, 0.3] }), // prettier-ignore
  bubbles: () => mix([0, 0.09, 0.21, 0.29].map((t, i) => chip(t, 0.06, [[0, 380 + 130 * ((i * 3) % 4)], [1, 900 + 200 * ((i * 3) % 4)]], { w: TRI, env: DOWN })), { loud: 0.5 }), // prettier-ignore
  waves: () => mix([chip(0, 1.2, [[0, 1400], [0.45, 5200], [1, 1100]], { w: 'noise', env: SWELL })], { loud: 0.4 }), // prettier-ignore
  wind: () => mix([chip(0, 1.1, [[0, 900], [0.3, 2300], [0.6, 1500], [0.8, 2600], [1, 800]], { w: 'noise', env: SWELL })], { loud: 0.4 }), // prettier-ignore
  engine: () => mix([chip(0, 0.7, [[0, 55], [0.3, 92], [1, 78]], { duty: 0.25, arp: [1, 1.03, 0.97], env: SWELL }), chip(0, 0.7, 700, { w: 'noise', g: 0.3, env: SWELL })], { loud: 0.6 }), // prettier-ignore
  boing: () => mix([chip(0, 0.4, [[0, 180], [0.12, 520], [0.3, 260], [0.5, 430], [0.75, 300], [1, 360]], { duty: 0.25, env: DOWN })], { loud: 0.6 }), // prettier-ignore
  whistle: () => mix([chip(0, 0.18, [[0, 1100], [1, 1900]], { w: TRI }), chip(0.22, 0.32, [[0, 1900], [0.3, 2100], [1, 1250]], { w: TRI, env: DOWN })], { loud: 0.5 }), // prettier-ignore
  slide: () => mix([chip(0, 0.6, [[0, 1500], [1, 240]], { w: TRI, env: DOWN })], { loud: 0.55 }), // prettier-ignore
  drum: () => mix([0, 0.16, 0.24, 0.4].map((t, i) => chip(t, 0.1, [[0, i % 3 ? 260 : 170], [1, 60]], { w: TRI, g: 1.4, env: DOWN })).concat([0.08, 0.32].map(t => chip(t, 0.04, 9000, { w: 'noise', env: FADE, g: 0.5 }))), { loud: 0.7 }), // prettier-ignore
  saber: () => mix([chip(0, 0.6, [[0, 90], [0.3, 180], [0.7, 120], [1, 130]], { duty: 0.25, arp: [1, 1.5], env: SWELL }), chip(0, 0.3, [[0, 2000], [1, 7000]], { w: 'noise', g: 0.2, env: SWELL })], { loud: 0.6 }), // prettier-ignore
  laser: () => mix([chip(0, 0.26, [[0, 2600], [1, 260]], { duty: 0.25, env: DOWN })], { loud: 0.5 }), // prettier-ignore
  creak: () => mix([chip(0, 0.6, [[0, 130], [0.4, 210], [0.6, 180], [1, 290]], { duty: 0.125, arp: [1, 0], env: SWELL })], { loud: 0.45 }), // prettier-ignore
  snow: () => mix([0, 0.05, 0.1].map((t, i) => chip(t, 0.07, 1500 + 500 * i, { w: 'noise', env: FADE })), { loud: 0.45 }), // prettier-ignore
  ice: () => mix([chip(0, 0.5, [[0, 5000], [0.5, 8500], [1, 4000]], { w: 'noise', env: SWELL, g: 0.6 }), chip(0.05, 0.3, [[0, 1900], [1, 2300]], { duty: 0.125, env: SWELL, g: 0.2 })], { loud: 0.65 }), // prettier-ignore
  fire: () => mix([chip(0, 0.8, [[0, 700], [0.2, 2400], [1, 900]], { w: 'noise', vib: [9, 2], env: FADE })], { loud: 0.6 }), // prettier-ignore
  splat: () => mix([chip(0, 0.14, [[0, 2600], [1, 500]], { w: 'noise', env: FADE }), chip(0.02, 0.14, [[0, 380], [1, 90]], { w: TRI, env: DOWN })], { loud: 0.7 }), // prettier-ignore
  squeak: () => mix([chip(0, 0.09, [[0, 1300], [1, 2300]], { duty: 0.5 }), chip(0.12, 0.09, [[0, 2200], [1, 1300]], { duty: 0.5, env: DOWN })], { loud: 0.45 }), // prettier-ignore
  ufo: () => mix([chip(0, 1, [[0, 620], [1, 760]], { w: TRI, vib: [7, 3.5], env: SWELL })], { loud: 0.5, echo: [0.17, 0.3] }), // prettier-ignore
  organ: () => mix([[45, 57, 60, 64], [44, 56, 59, 64]].flatMap((l, i) => l.map(n => chip(i * 0.4, i ? 0.7 : 0.38, note(n + 12), { duty: 0.5, env: DOWN, g: 0.6 }))), { loud: 0.75, echo: [0.18, 0.3] }), // prettier-ignore
  suspense: () => mix([tune(0, [[45, 10], [48, 10], [46, 10], [51, 26]], { duty: 0.25 })], { loud: 0.65, echo: [0.2, 0.3] }), // prettier-ignore
  waltz: () => mix([tune(0, [[76, 12], [79, 6], [83, 12], [81, 6], [79, 18]], { duty: 0.5 }), tune(0, [[52, 6], [64, 6], [64, 6], [50, 6], [62, 6], [62, 24]], { w: TRI })], { loud: 0.55 }), // prettier-ignore
  riff: () => mix([tune(0, [[64, 6], [67, 6], [null, 3], [69, 6], [67, 3], [72, 14]], { duty: 0.25 }), tune(0, [[40, 9], [40, 6], [45, 9], [43, 14]], { w: TRI, g: 1.4 })], { loud: 0.6 }), // prettier-ignore
  ditty: () => mix([tune(0, [[72, 9], [74, 5], [76, 9], [81, 5], [79, 14], [76, 5], [77, 9], [74, 5], [72, 9], [71, 5], [72, 30]], { w: TRI, vib: [6, 0.25], g: 1.2 }), tune(0, [48, 60, 53, 57, 55, 59, 48].map(n => [n, 14]), { duty: 0.125, g: 0.4 })], { loud: 0.6 }), // prettier-ignore
  funk: () => mix([tune(0, [[41, 7], [null, 7], [41, 4], [44, 7], [46, 7], [null, 5], [41, 5], [51, 7], [48, 7], [null, 4], [46, 5], [41, 24]], { w: TRI, g: 1.6 }), ...[0, 0.47, 0.93, 1.4].map((t, i) => (i % 2 ? chip(t, 0.12, 3200, { w: 'noise', env: DOWN, g: 0.7 }) : chip(t, 0.12, [[0, 180], [1, 45]], { w: TRI, env: DOWN, g: 1.6 }))), chip(0.7, 0.07, note(75), { duty: 0.25, arp: [1, 1.2, 1.5] }), chip(1.17, 0.07, note(75), { duty: 0.25, arp: [1, 1.2, 1.5] })], { loud: 0.75 }), // prettier-ignore
  techno: () => mix([...[0, 1, 2, 3, 4, 5].map(i => chip(i * 0.44, 0.13, [[0, 190], [1, 42]], { w: TRI, env: DOWN, g: 1.7 })), ...[0, 1, 2, 3, 4, 5].map(i => chip(i * 0.44 + 0.22, 0.05, 9000, { w: 'noise', env: DOWN, g: 0.4 })), ...[57, 57, 60, 57, 64, 57, 62, 60, 57, 57, 60, 57, 67, 64, 62, 60, 57, 57, 60, 57, 64, 69].map((n, i) => chip(i * 0.11, 0.09, note(n), { duty: 0.25, env: DOWN, g: 0.7 }))], { loud: 0.7 }), // prettier-ignore
  surfrock: () => mix([tune(0, [[64, 5], [64, 5], [67, 5], [67, 5], [71, 5], [71, 5], [74, 5], [74, 5], [73, 5], [73, 5], [69, 5], [69, 5], [71, 28]], { duty: 0.125, vib: [9, 0.3] }), tune(0, [[40, 10], [47, 10], [43, 10], [47, 10], [45, 10], [45, 10], [40, 28]], { w: TRI, g: 1.4 })], { loud: 0.65, echo: [0.14, 0.3] }), // prettier-ignore
  moo: () => mix([chip(0, 0.9, [[0, 150], [0.2, 185], [0.7, 175], [1, 120]], { duty: 0.25, vib: [5, 0.3], env: SWELL })], { loud: 0.6 }), // prettier-ignore
  baa: () => mix([chip(0, 0.6, [[0, 360], [0.2, 420], [1, 350]], { duty: 0.125, vib: [9, 1.2], env: DOWN })], { loud: 0.5 }), // prettier-ignore
  lullaby: () => mix([tune(0, [[79, 12], [76, 12], [74, 12], [72, 26]], { w: TRI })], { loud: 0.45, echo: [0.2, 0.35] }), // prettier-ignore
  strings: () => mix([chip(0, 0.5, note(69), { duty: 0.5, vib: [6, 0.4], env: SWELL }), chip(0.42, 0.5, note(68), { duty: 0.5, vib: [6, 0.4], env: SWELL }), chip(0.84, 0.9, note(64), { duty: 0.5, vib: [6, 0.4], env: SWELL })], { loud: 0.5, echo: [0.17, 0.25] }), // prettier-ignore
  heroic: () => mix([tune(0, [[67, 8], [64, 5], [69, 8], [71, 5], [76, 33]], { duty: 0.25 }), tune(0, [[48, 16], [55, 13], [60, 30]], { w: TRI, g: 1.2 })], { loud: 0.7, echo: [0.15, 0.2] }), // prettier-ignore
  west: () => mix([tune(0, [[76, 10], [83, 5], [81, 5], [78, 10], [71, 26]], { w: TRI, vib: [6, 0.3] })], { loud: 0.55, echo: [0.24, 0.45] }), // prettier-ignore
  bleeps: () => mix([tune(0, [[72, 4], [79, 4], [76, 4], [84, 8]], { duty: 0.5 })], { loud: 0.45 }), // prettier-ignore
  lose: () => mix([tune(0, [[71, 7], [67, 7], [64, 7], [59, 20]], { duty: 0.5 })], { loud: 0.55 }), // prettier-ignore
  aww: () => mix([tune(0, [[62, 14], [61, 14], [60, 14]], { duty: 0.25, vib: [5, 0.2] }), chip(0.7, 0.7, [[0, note(59)], [1, note(56)]], { duty: 0.25, vib: [7, 0.8], env: DOWN })], { loud: 0.55 }), // prettier-ignore
  slurp: () => mix([chip(0, 0.4, [[0, 900], [0.8, 3800], [1, 5200]], { w: 'noise', arp: [1, 0.6], env: SWELL })], { loud: 0.45 }), // prettier-ignore
  scrape: () => mix([chip(0, 0.4, [[0, 900], [0.5, 1500], [1, 800]], { w: 'metal', arp: [1, 0.8], env: SWELL })], { loud: 0.4 }), // prettier-ignore
  buzz: () => mix([chip(0, 0.45, [[0, 190], [0.5, 230], [1, 175]], { duty: 0.125, vib: [22, 0.7], env: SWELL })], { loud: 0.4 }), // prettier-ignore
  horn: () => mix([chip(0, 0.16, 392, { duty: 0.25 }), chip(0, 0.16, 494, { duty: 0.25 }), chip(0.22, 0.3, 392, { duty: 0.25, env: DOWN }), chip(0.22, 0.3, 494, { duty: 0.25, env: DOWN })], { loud: 0.65 }), // prettier-ignore
};

/* ---- playing them ---- */
const LATE = 1500, // a sound that couldn't start for this long is no longer about anything
  IDLE = 60000,
  ROUNDS = 4, // what goes round and round is heard this often, and then only now and again
  VOICES = 4,
  STEPS = [0.6, 0.4, 0.25, 0.12], // on its way by itself: it sets off, and then you don't hear it any more
  TOLD = [1, 0.8, 0.6, 0.45, 0.35], // in a scene, or because you wanted to see it, the last one goes on
  AGAIN = [1, 0.75, 0.55, 0.4], // whatever else goes round and round: how loud each round is
  REST = 15000, // who stood still for this long sets off anew
  TUNE = 2.4, // seconds from which on a sound is a tune: there is one at a time, and it stops with what it belongs to
  FULL = 0.8;
export const gainOf = volume => FULL * (clamp(volume, 0, MAX_VOLUME) / MAX_VOLUME) ** 1.6;
/* straight up to 0.6, and from there on ever flatter, never past 0.97. It takes up to ROOM */
const ROOM = 4;
export const lean = v => {
  const a = Math.abs(v);
  return a <= 0.6 ? v : Math.sign(v) * (0.6 + 0.37 * Math.tanh((a - 0.6) / 0.37));
};
const LEAN = Float32Array.from({ length: 8193 }, (_, i) => lean((i / 4096 - 1) * ROOM));
const at = (l, i) => l[Math.min(i, l.length - 1)],
  told = pet => !!(pet.scene || pet.cast || pet.part);
/* does it get about like this, or walk up and down on the spot? */
const getsAbout = (pack, id) =>
  id === 'pace' || id === pack.hang?.walk?.id || Object.values(pack.moves || {}).some(m => m.id === id);
/* The sounds of the frames from..to of an animation that just went by */
export function cuesIn(pack, id, from, to, all = Infinity) {
  const loud = pack.sounds?.cues[id],
    cues = loud || pack.sounds?.soft?.[id],
    skip = loud ? 2 : 4; // once you know it: somebody who screams is still heard more than somebody who types
  const ends = pack.sounds?.ends?.[id];
  if (!cues && !ends) return [];
  const a = pack.intro(id),
    len = pack.total(id) - a - pack.outro(id),
    out = [],
    end = all - pack.outro(id);
  for (let f = from; ends && f <= to; f++) {
    const name = f < a ? ends.first?.[f] : f >= end && ends.last?.[f - end];
    if (name) out.push(name);
  }
  for (let f = Math.max(a, from); cues && f <= to && f < end; f++) {
    const round = Math.floor((f - a) / len),
      name = cues[(f - a) % len];
    const every = getsAbout(pack, id) && pack.sounds.calls?.includes(name);
    if (name && (pack.anims[id].once ? !round : every || round < ROUNDS || round % skip === 0)) out.push(name);
  }
  return out;
}
/* what everybody can do, each in its own voice: [when, how long, half tones above where it talks] */
const SAYS = {
  giggle: [[0, 0.08, 0], [0.11, 0.08, 4], [0.22, 0.08, 0], [0.33, 0.08, 5], [0.44, 0.14, 2]], // prettier-ignore
  squeak: [[0, 0.06, 7], [0.07, 0.12, 14]], // prettier-ignore
};
const said = ({ sing = hum, tone = 60 } = {}, name) =>
  SAYS[name] &&
  (k => k.mix(SAYS[name].flatMap(([at, d, n]) => [sing(k, tone + n, d)].flat(3).map(c => ({ ...c, at: c.at + at })))));
/* What its sounds are kept under. A mascot somebody made can come back with the same name and another voice */
const keyOf = ({ id, sounds }) => sounds?.key || id;
/* what it plays in the band, alone */
const parts = new Map(),
  partFor = pack => {
    const { id, sounds } = pack,
      k = keyOf(pack);
    if (!parts.has(k))
      parts.set(k, () => loop(mix(partOf(KIT, sounds?.plays || id, false, sounds?.sing || hum), { loud: 0.7 }), RATE));
    return parts.get(k);
  };
export const recipe = (pack, name) =>
  (name === 'part' && pack.id ? partFor(pack) : 0) ||
  pack.sounds?.make?.[name] ||
  (pack.id && said(pack.sounds, name)) ||
  SHARED[name];

const pause = (ms = 0) => new Promise(done => setTimeout(done, ms));

export class Sounds {
  constructor(
    world,
    { Context = globalThis.AudioContext || globalThis.webkitAudioContext, time = () => performance.now() } = {},
  ) {
    Object.assign(this, {
      world,
      Context,
      time,
      ready: new Map(),
      last: new Map(),
      muted: new Set(),
      ways: new WeakMap(),
      music: new WeakMap(), // the tune that belongs to what a mascot does
      out: null,
      tune: null,
    });
    this.voices = [];
    this.pressed = -Infinity;
  }
  get on() {
    return !!this.Context && this.world.settings.on !== false && this.world.settings.sound && this.world.settings.volume > 0;
  }
  /* Most browsers only let a page make noise after you have clicked or typed on it. Until then they are silent, and nothing
     is saved up for later. Some places allow it from the start, an app of its own for example: there speakers run unasked. */
  get may() {
    this.free ||= this.out?.state === 'running';
    return this.touched || !!globalThis.navigator?.userActivation?.hasBeenActive || this.free;
  }
  /* is this such a place? Asked once, when the first of them moves, so that you hear them arrive */
  probe() {
    if (this.probed || this.may) return;
    this.probed = true;
    if (globalThis.navigator?.getAutoplayPolicy?.('audiocontext') === 'disallowed') return;
    try {
      this.out ||= new this.Context();
    } catch {
      this.Context = null; // no speakers here
    }
  }
  touch(e) {
    if (e?.isTrusted === false) return;
    this.touched = true;
    if (e && e.type !== 'keydown') this.pressed = this.time();
    if (this.on) this.wake(); // it takes a moment, so it starts before there is something to hear
  }
  /* did you click something just now? What begins right after that is what you wanted */
  get clicked() {
    return this.time() - this.pressed < 250;
  }
  /* silent whenever they are quiet, while you type, and when you are in another window. What you asked for you still hear
     when you go to another window, as long as the page is there to be seen */
  quiet(pet) {
    const { heard } = this.world;
    return this.world.calm(pet?.answers) || document.hidden || !((heard ? heard() : document.hasFocus()) || pet?.answers);
  }
  /* frames of what a mascot is doing went by; after a hiccup of the page only the last few count */
  frames(pet, from, to) {
    if (!this.on) return;
    const { player } = pet,
      t = this.tune;
    if (t?.pet === pet && (t.id !== player.id || this.quiet(pet))) this.end(0.08);
    if (t?.pet === pet) t.seen = this.time();
    this.settle(pet);
    this.resume(pet);
    if (pet.jumps === player.id) return;
    /* nobody hears feet, unless it is part of a story: then it is heard sneaking */
    if (player.id === pet.pack.moves?.sneak?.id && !told(pet) && !pet.answers) return;
    const { pack } = pet,
      len = pack.total(player.id) - pack.intro(player.id) - pack.outro(player.id),
      round = pack.anims[player.id].once ? 0 : Math.max(0, Math.floor((to - pack.intro(player.id)) / len)),
      way = getsAbout(pack, player.id) && this.under(pet);
    for (const name of cuesIn(pack, player.id, Math.max(from, to - 4), to, player.on ? Infinity : player.length))
      this.cue(
        pet,
        name,
        way && pack.sounds.calls?.includes(name)
          ? this.calling(pet)
          : way || name === 'step'
            ? this.tread(pet)
            : pet.answers || told(pet)
              ? 1
              : at(AGAIN, round),
      );
  }
  /* on its way, since it last stood still for a while. n: how much of it you have heard */
  under(pet) {
    const t = this.time();
    let w = this.ways.get(pet);
    if (!w || t - w.t > REST) this.ways.set(pet, (w = { n: 0 }));
    w.t = t;
    return w;
  }
  /* Wings and wheels go on for as long as the way is long, and nobody wants to hear that. Going about by itself it is
     heard for a few rounds, softer each time, and softer still when there are more of them. 0 is not at all */
  tread(pet) {
    const n = this.under(pet).n++,
      crowd = pet.answers ? 1 : 1 + 0.25 * Math.max(0, this.world.pets.length - 1);
    if (pet.answers || told(pet)) return at(TOLD, n) / crowd;
    /* a run has a voice, a grunt or a honk: once is enough */
    return (n && pet.player.id === pet.pack.moves?.run?.id ? 0 : STEPS[n] || 0) / crowd;
  }
  /* a honk on the way is as loud as when it sets off: a beak that opens without a sound looks broken */
  calling(pet) {
    return (
      (pet.answers || told(pet) ? TOLD[1] : STEPS[0]) / (pet.answers ? 1 : 1 + 0.25 * Math.max(0, this.world.pets.length - 1))
    );
  }
  /* Nothing rings on without what made it. When a mascot goes on to something else, what still sounds from before dies
     away, unless it is as good as over; and so does whatever is long while things are being put away */
  settle(pet) {
    const { id } = pet.player,
      packing = this.packing(pet);
    for (const v of this.voices) if (v.pet === pet) this.leave(v, v.id !== id ? 0.35 : packing && !v.packing ? 0.8 : Infinity);
    if (packing && this.tune?.pet === pet && this.tune.id === id) this.leave(this.tune, 0.2);
  }
  /* is it putting away what it had in its hands? */
  packing({ pack, player: { id, f, on, length = pack.total(id) } }) {
    const out = on ? 0 : pack.outro(id);
    return out > 0 && f + 1 >= length - out;
  }
  /* Its tune goes on for as long as the picture does, however far it has to go. When it was over or cut off at a moment
     it couldn't start anew, you were typing or somebody else had the stage, it does so as soon as it can */
  resume(pet) {
    const m = this.music.get(pet);
    if (!m) return;
    if (m.id !== pet.player.id) this.music.delete(pet);
    else if (!this.tune && !this.song && this.lasts(pet)) this.cue(pet, m.name);
  }
  /* dies away, if there is more than this many seconds of it left */
  leave(v, most) {
    if (v.left || !(v.over - v.c.currentTime > most)) return;
    v.left = true;
    if (v === this.tune) this.tune = null;
    this.fade(v, 0.12);
  }
  /* Asked on every picture: when quiet mode begins or you go to another tab, what is sounding stops too */
  obey() {
    const was = this.silent;
    this.silent = !this.on || !!this.world.calm(true) || document.hidden;
    if (this.silent && was === false) this.hush();
  }
  /* a scene was cut short, and what it sounded like goes with it */
  cut(scene) {
    for (const v of this.voices) if (v.scene === scene) this.leave(v, 0.2);
  }
  /* What you see is what you hear. Only standing about makes no noise, unless you asked to see it; the everyday things are
     softer when they do them by themselves, and fade when they go on (ease); and when a lot is going on already, what you did yourself still comes through. */
  cue(pet, name, ease = 1) {
    if (!this.on || this.sings(pet) || !this.may || this.quiet(pet)) return;
    const { pack, player } = pet,
      { soft } = pack.sounds || {},
      asked = pet.answers,
      still = [...pack.states.idle, ...(pack.states.quiet || [])].includes(player.id);
    const music = this.ready.get(`${keyOf(pack)} ${name}`)?.duration > TUNE; // it takes nobody's place
    if (!asked && ((still && soft?.[player.id]) || (!music && this.voices.length >= VOICES - 1))) return;
    this.play(pack, name, this.side(pet), { loud: soft?.[player.id] && !asked ? 0.65 : 1, ease, pet });
  }
  /* something that isn't a mascot makes a noise: a thing falls, the ground shakes. name: one of SHARED,
     or one that `by`, a mascot, has a voice of its own for */
  effect(name, { x, by, loud = 0.7, pitch, asked = by?.answers, scene } = {}) {
    const t = this.time(),
      k = by ? `${by.pack.id} ${name}` : name;
    if (!this.on || !this.may || this.quiet({ answers: asked }) || t - (this.last.get(k) ?? -1e9) < 90) return;
    if (this.voices.length >= VOICES && !asked) return;
    this.last.set(k, t);
    this.play(by?.pack || { id: '' }, name, by || x !== undefined ? this.side({ x: x ?? by.x }) : 0, { loud, pitch, scene });
  }
  /* somebody steals the show: a scratch, and then the tune he comes in with */
  enter(pet, asked) {
    this.end();
    this.music = new WeakMap();
    this.effect('scratch', { x: pet.x, loud: 0.9, asked });
    const name = pet.pack.sounds?.enters || `enter-${pet.pack.id}`;
    setTimeout(() => this.effect(SHARED[name] ? name : 'fanfare', { x: pet.x, loud: 0.8, asked }), 380);
  }
  /* a little one opens its mouth: each has a pitch of its own, and when several do they answer one after another */
  small(l) {
    const t = this.time(),
      { pack } = l.pet,
      name = pack.sounds?.little;
    if (!name || this.sings(l.pet) || !this.on || !this.may || this.quiet(l.pet)) return;
    const at = Math.max(t, this.chatter || 0);
    if (at - t > 600) return; // that is a choir already
    this.chatter = at + 150;
    const say = () =>
      this.on && !this.quiet(l.pet) && this.play(pack, name, this.side(l), { pitch: 0.88 + (l.look % 5) * 0.09, loud: 0.8 });
    if (at > t) setTimeout(say, at - t);
    else say();
  }
  /* Loudness for something that goes on for a while: you start to type, or turn it down, and it goes on, but you don't hear
     it. k: how loud, end() lets it fade */
  stage(c, k) {
    const all = c.createGain(),
      vol = () => (this.on && !this.quiet({ answers: true }) ? gainOf(this.world.settings.volume) * k : 0),
      watch = setInterval(() => {
        all.gain.setTargetAtTime(vol(), c.currentTime, 0.08);
        this.ears();
      }, 200);
    all.gain.value = vol();
    all.connect(this.desk(c));
    clearTimeout(this.nap);
    const add = (buffer, { loud = 1, side = 0, loop = false, at = 0 } = {}) => {
      const s = c.createBufferSource(),
        g = c.createGain(),
        pan = c.createStereoPanner?.();
      Object.assign(s, { buffer, loop });
      g.gain.value = loud;
      if (pan) pan.pan.value = side;
      s.connect(g);
      (pan ? g.connect(pan) : g).connect(all);
      s.start(at);
      return Object.assign(s, { loud: g.gain });
    };
    const end = () => {
      clearInterval(watch);
      all.gain.setTargetAtTime(0, c.currentTime, 0.1);
      if (c === this.out) this.wake(); // and from here on they may sleep again
    };
    return { add, end };
  }
  /* The stage is free, for music they make together. work(c) makes what is needed first; gives the speakers when they are
     awake and nobody else took over. */
  async clear(song, work) {
    this.song?.stop();
    if (!this.on || !this.may || !song.pets.size) return null;
    this.song = song;
    this.hush();
    const c = this.wake();
    if (c) await work(c);
    for (let i = 0; c && c.state !== 'running' && i < 20; i++) await pause(50);
    if (this.song !== song) return null;
    if (c && c === this.out && !this.world.gone) return c;
    this.song = null;
    return null;
  }
  /* Everybody given sings the carol, each a part of it, all on one clock. It begins when this is done, which takes a moment
     while the speakers wake; without sound it is done at once. stop() lets them fade. */
  async sing(pets) {
    const cast = castCarol(
        pets.map(p => p.pack.id),
        Object.fromEntries(pets.map(p => [p.pack.id, p.pack.sounds?.tone])),
      ),
      song = { pets: new Set(pets), stop() {} },
      notes = [];
    const c = await this.clear(song, async c => {
      for (const p of pets) {
        const { notes: l, loud } = cast.get(p.pack.id) || { notes: [] },
          voice = p.pack.sounds?.sing || hum;
        for (const { at, d, n } of l) {
          const k = `${keyOf(p.pack)} sings ${n} ${d.toFixed(3)}`;
          if (!this.ready.has(k)) {
            this.ready.set(k, this.buffer(c, mix(voice(KIT, n, d), { loud: 0.8 })));
            await pause(); // a few at a time, so nothing on the page stands still
          }
          notes.push({ at, buffer: this.ready.get(k), loud, side: this.side(p) });
        }
      }
    });
    if (!c) return { stop() {} };
    const { add, end } = this.stage(c, 1 / (1 + 0.16 * (cast.size - 1))),
      from = c.currentTime + 0.05,
      singing = notes.map(({ at, buffer, loud, side }) => add(buffer, { loud, side, at: from + at })),
      done = setTimeout(() => song.stop(), Math.max(...notes.map(n => n.at + n.buffer.duration)) * 1000 + 200);
    song.stop = () => {
      if (this.song !== song) return;
      this.song = null;
      clearTimeout(done);
      end();
      for (const s of singing) s.stop(c.currentTime + 0.6);
    };
    return song;
  }
  /* The band (band.js): all the parts run on one clock from the start, and nobody is heard before join(pet), which comes in
     on the next beat. rest(pet) makes one stop at once. Who isn't playing makes the noise he always makes. */
  async jam(pets) {
    const none = { join() {}, rest() {}, again() {}, stop() {} },
      song = { ...none, pets: new Set(pets) },
      band = pets.map(p => p.pack.sounds?.plays || p.pack.id),
      lead = band.indexOf(leadOf(band)),
      parts = new Map();
    const c = await this.clear(song, async c => {
      song.pets.clear();
      for (const [i, p] of pets.entries()) {
        const { sounds } = p.pack,
          first = i === lead,
          x = mix(partOf(KIT, band[i], first, sounds?.sing || hum), { loud: 0.8 });
        parts.set(p, { x: this.buffer(c, loop(x, RATE)), loud: loudOf(band[i], first, band.some(sings)) });
        await pause();
      }
    });
    if (!c) return none;
    const { add, end } = this.stage(c, 1 / (1 + 0.14 * (pets.length - 1))),
      now = () => Math.max(from, c.currentTime);
    let from;
    /* from the first bar, for whoever joins now */
    song.again = () => {
      if (this.song !== song) return;
      from = c.currentTime + 0.05;
      song.pets.clear();
      for (const [p, v] of parts) {
        v.play?.stop(from);
        v.play = add(v.x, { loud: 0, side: this.side(p), loop: true, at: from });
      }
    };
    song.again();
    song.join = p => {
      const v = parts.get(p);
      if (!v || this.song !== song || song.pets.has(p)) return;
      song.pets.add(p);
      v.play.loud.setTargetAtTime(v.loud, from + Math.ceil((now() - from) / BEAT - 0.1) * BEAT, 0.004);
    };
    song.rest = p => {
      if (song.pets.delete(p)) parts.get(p).play.loud.setTargetAtTime(0, c.currentTime, 0.02);
    };
    song.stop = () => {
      if (this.song !== song) return;
      this.song = null;
      end();
      for (const { play } of parts.values()) play.stop(c.currentTime + 0.6);
    };
    return song;
  }
  /* Music under a scene: one of the tunes, round and round if loop says so.
     stop() ends it, dead if you say so, slow(k, s) lets it run down to k of its speed within s seconds. */
  score(name, { loud = 0.7, loop: again = false, asked } = {}) {
    const none = { stop() {}, slow() {} };
    if (this.song || !this.on || !this.may || this.quiet({ answers: asked })) return none;
    const x = this.samples({ id: '' }, name),
      c = x && this.wake();
    if (!c) return none;
    this.end();
    this.music = new WeakMap();
    const { add, end } = this.stage(c, loud),
      from = add(x, { loop: again }),
      voice = { name },
      quit = (dead = false) => {
        if (voice.over) return;
        voice.over = true;
        if (this.tune === voice) this.tune = null;
        end();
        if (dead) from.loud.setTargetAtTime(0, c.currentTime, 0.006);
        from.stop(c.currentTime + (dead ? 0.05 : 0.5));
      };
    voice.quit = quit;
    from.onended = () => quit();
    this.tune = voice;
    return { stop: quit, slow: (k, s) => from.playbackRate.setTargetAtTime(k, c.currentTime, s / 3) };
  }
  /* whoever is in the choir or the band makes only music. What the others get up to meanwhile is still heard */
  sings(pet) {
    return !!(this.song?.pets.has(pet) || this.muted.has(pet));
  }
  /* Everything goes through here. When a lot of them are loud at once it leans on the loudest bits instead of letting the
     speakers crack; on its own a sound passes unchanged. */
  desk(c) {
    if (this.table?.c === c) {
      this.ears();
      return this.table.into;
    }
    const into = c.createGain(),
      bend = c.createWaveShaper?.();
    if (bend) {
      into.gain.value = 1 / ROOM;
      bend.curve = LEAN;
      into.connect(bend).connect(c.destination);
    } else into.connect(c.destination);
    this.table = { c, into };
    this.ears();
    return into;
  }
  /* Stereo, or both ears the same: then the desk has one channel, and the speakers make two equal ones of it. It counts for
     what is already playing too. */
  ears() {
    const into = this.table?.into,
      n = this.world.settings.ears === 'single' ? 1 : 2;
    if (!into || into.channelCount === n) return;
    into.channelCount = n;
    into.channelCountMode = 'explicit';
  }
  side(pet) {
    const w = this.world.layer?.clientWidth;
    return w ? clamp((pet.x / w) * 2 - 1, -1, 1) * 0.5 : 0;
  }
  /* does what it does go round for another second at least? */
  lasts(pet) {
    const p = pet.player;
    const left = p.length - (p.on ? 0 : pet.pack.outro(p.id)) - p.f; // nobody plays on what is being put away
    return !pet.gone && !pet.pack.anims[p.id].once && left / (pet.pack.fps(p.id) * p.rate) >= 1;
  }
  /* A tune is over and what it belongs to goes round once more: then so does the tune. Not when the page stands still */
  goes({ pet, id, seen }) {
    return pet?.player.id === id && this.time() - seen <= 500 && this.lasts(pet);
  }
  /* gives how long it lasts, in seconds */
  play(pack, name, side = 0, { pitch = 1, loud = 1, ease = 1, pet, scene } = {}) {
    if (!this.on) return 0; // here, because all of them come through here
    const x = this.samples(pack, name),
      tune = x?.duration > TUNE; // music is as loud at its end as it was at the start
    if (!tune) loud *= ease;
    const c = x && loud > 0 && this.wake();
    if (!c) return 0;
    const now = this.tune;
    if (tune && this.song) return 0; // not two songs at once
    if (tune && now && (now.pet === pet ? now.name === name : !pet?.answers)) return 0; // that one is still playing
    if (tune) this.end();
    else while (this.voices.length >= VOICES) this.fade(this.voices.shift());
    /* what waits for the speakers to wake would all come at once and late: only the newest is still about something */
    if (c.state !== 'running') for (const v of this.voices.splice(0)) v.gain.disconnect?.();
    const from = c.createBufferSource(),
      gain = c.createGain(),
      pan = c.createStereoPanner?.(),
      voice = { from, gain, c, packing: !!pet && this.packing(pet) };
    from.buffer = x;
    from.playbackRate.value = pitch * (tune ? 1 : 0.96 + Math.random() * 0.08); // never twice exactly the same
    gain.gain.value = (loud * gainOf(this.world.settings.volume)) / (1 + this.voices.length * 0.3);
    if (pan) pan.pan.value = side;
    from.connect(gain);
    (pan ? gain.connect(pan) : gain).connect(this.desk(c));
    if (tune && pet) this.music.set(pet, { id: pet.player.id, name });
    if (tune) this.tune = Object.assign(voice, { pet, name, id: pet?.player.id, seen: this.time() });
    else this.voices.push(Object.assign(voice, { pet, id: pet?.player.id, scene }));
    from.onended = () => {
      const over = this.tune === voice;
      if (over) this.tune = null;
      this.voices = this.voices.filter(v => v !== voice);
      if (over && this.goes(voice)) this.cue(pet, name);
    };
    voice.over = c.currentTime + x.duration / from.playbackRate.value;
    from.start(); // when the speakers are still waking up it begins as soon as they are there
    voice.late = c.state !== 'running' && setTimeout(() => c.state !== 'running' && this.lost(c), LATE);
    return x.duration / from.playbackRate.value;
  }
  /* The speakers sleep when nothing has been heard for a while. A browser can take a good part of a second to wake them,
     Firefox on Windows for one, so this is called as early as possible. */
  wake() {
    if (!this.may) return null;
    const t = this.time();
    let c = this.out;
    /* they say they are running, but their clock has stopped: unplugged, or the computer was asleep */
    if (c?.state === 'running' && this.seen && t - this.seen.t > 1000) {
      if (c.currentTime <= this.seen.at) {
        this.lost(c);
        c = null;
      } else this.seen = { t, at: c.currentTime };
    }
    if (!c)
      try {
        c = this.out = new this.Context();
      } catch {
        this.Context = null; // no speakers here
        return null;
      }
    if (c.state !== 'running' || this.napping) {
      this.napping = false;
      this.seen = null;
      c.resume().then(
        () => c === this.out && !this.napping && (this.seen = { t: this.time(), at: c.currentTime }),
        () => {},
      );
    } else this.seen ||= { t, at: c.currentTime };
    clearTimeout(this.nap);
    this.nap = setTimeout(() => {
      this.napping = true;
      this.seen = null;
      c.suspend?.().catch(() => {});
    }, IDLE); // nothing keeps the speakers awake for ever
    return c;
  }
  /* these speakers don't answer any more: the next sound gets new ones */
  lost(c) {
    if (c !== this.out) return;
    clearTimeout(this.nap);
    this.voices = [];
    this.tune = this.out = this.seen = null;
    this.napping = false;
    c.close?.().catch(() => {});
  }
  /* without a click */
  fade({ from, gain, c, late }, soft = 0.02) {
    clearTimeout(late);
    gain.gain.setTargetAtTime(0, c.currentTime, soft);
    from.stop(c.currentTime + 6 * soft);
  }
  end(soft) {
    if (this.tune?.quit) this.tune.quit();
    else if (this.tune) this.fade(this.tune, soft);
    this.tune = null;
  }
  hush() {
    this.end();
    this.music = new WeakMap();
    for (const v of this.voices.splice(0)) this.fade(v);
  }
  buffer(c, x) {
    const b = c.createBuffer(1, x.length, RATE);
    b.copyToChannel(x, 0);
    return b;
  }
  samples(pack, name) {
    const k = `${keyOf(pack)} ${name}`,
      make = recipe(pack, name);
    if (!this.ready.has(k) && make) {
      const c = this.wake();
      if (!c) return null;
      const x = make(KIT),
        b = this.buffer(c, x);
      this.ready.set(k, b);
    }
    return this.ready.get(k);
  }
  /* an animation begins: its sounds are worked out, and the speakers woken, before they are due */
  prepare(pet, id) {
    const { pack } = pet;
    if (!this.on || this.quiet(pet)) return;
    this.probe();
    if (!this.may) return;
    const { cues, soft, ends } = pack.sounds || {},
      names = [cues?.[id], soft?.[id], ends?.[id]?.first, ends?.[id]?.last].flatMap(x => Object.values(x || {}));
    if (!names.length) return;
    this.wake();
    const l = [...new Set(names)].filter(n => !this.ready.has(`${keyOf(pack)} ${n}`));
    if (!l.length) return;
    const later = globalThis.requestIdleCallback || (fn => setTimeout(fn, 30)),
      next = () => {
        const n = l.shift();
        if (!n || !this.on || this.world.gone) return;
        this.samples(pack, n);
        if (l.length) later(next, { timeout: 200 });
      };
    later(next, { timeout: 200 });
  }
  /* you switched it on or moved the slider: this is what it sounds like */
  sample() {
    clearTimeout(this.soon);
    if (!this.on) return;
    this.touch();
    this.soon = setTimeout(() => {
      const pet = one(this.world.pets.filter(p => p.pack.sounds)),
        pack = pet?.pack || this.world.packs.find(p => p.sounds);
      if (!this.on || !pack || this.world.calm(true)) return;
      this.hush();
      this.play(pack, pack.sounds.hello, pet ? this.side(pet) : 0); // from where it is, so you hear what stereo is
    }, 150);
  }
  /* You picked somebody: that is what it sounds like. Call it from the click. Whoever you picked just before stops. */
  hello(pack) {
    const name = pack?.sounds?.hello;
    if (!name || !this.on || this.world.calm(true) || document.hidden) return;
    clearTimeout(this.soon);
    this.touch();
    if (this.song) return; // they are singing, and it is somewhere among them
    this.hush();
    this.play(pack, name);
  }
  /* switched off: nothing of it stays behind */
  close() {
    this.song?.stop();
    clearTimeout(this.nap);
    clearTimeout(this.soon);
    for (const v of [...this.voices, ...(this.tune ? [this.tune] : [])]) clearTimeout(v.late);
    this.hush();
    this.out?.close?.().catch(() => {});
    this.out = this.seen = null;
    this.napping = false;
    this.ready.clear();
  }
}
