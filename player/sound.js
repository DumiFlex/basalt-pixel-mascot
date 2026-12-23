/* Sounds, for those who want them (the settings `sound` and `volume`), the way an old handheld makes them: a few simple waves
   and some noise. There are no recordings; each sound is worked out sample by sample the first time it is needed.
   A pack may bring `sounds`:
     hello   the one you hear when you switch sounds on
     cues    { animation: { frame: sound } }, frames counted without taking a prop out
     make    { sound: k => k.mix([...]) }, k being KIT below. What isn't in there is looked for in SHARED. */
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
    still = 0;
  for (let n = 0; n < N; n++) {
    if (n % span === 0) {
      const i = n / span,
        t = Math.min(1, n / N);
      turn =
        (line(f, t, true) * arp[Math.floor(i / pace) % arp.length] * 2 ** ((vib[1] * Math.sin(TAU * vib[0] * i * FRAME)) / 12)) /
        RATE;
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
        : w[Math.floor(p * WIDE)];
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
export const KIT = { chip, tune, mix, throat, table, note, TRI, DOWN, FADE, SWELL };

/* what sounds the same whoever does it */
export const SHARED = {
  coin: () => mix([tune(0, [[83, 5], [88, 18]], { env: FADE, duty: 0.5 })], { loud: 0.7 }), // prettier-ignore
  hop: () => mix([chip(0, 0.17, [[0, 210], [0.3, 260], [1, 620]], { duty: 0.25, env: DOWN })], { loud: 0.65 }), // prettier-ignore
  thump: () => mix([chip(0, 0.17, [[0, 190], [1, 45]], { w: TRI, g: 1.6, env: DOWN }), chip(0, 0.1, [[0, 2400], [1, 500]], { w: 'noise', env: FADE })], { loud: 0.85 }), // prettier-ignore
  knock: () => mix([chip(0, 0.06, [[0, 420], [1, 210]], { w: TRI, g: 1.5, env: FADE }), chip(0, 0.02, 5200, { w: 'metal', g: 0.5 })], { loud: 0.75 }), // prettier-ignore
  pop: () => mix([chip(0, 0.03, 9000, { w: 'noise' }), chip(0.02, 0.09, [[0, 900], [1, 260]], { duty: 0.5, env: FADE, g: 0.7 })], { loud: 0.75 }), // prettier-ignore
  gulp: () => mix([chip(0, 0.1, [[0, 300], [1, 130]], { w: TRI }), chip(0.12, 0.1, [[0, 150], [1, 420]], { w: TRI, env: DOWN })], { loud: 0.75 }), // prettier-ignore
  splash: () => mix([chip(0, 0.34, [[0, 9000], [0.25, 4200], [1, 1300]], { w: 'noise', env: FADE }), [0, 1, 2].map(i => chip(0.1 + i * 0.07, 0.05, [[0, 500 + 170 * i], [1, 1000 + 260 * i]], { w: TRI, g: 0.7 }))], { loud: 0.7 }), // prettier-ignore
  flap: () => mix([0, 1, 2].map(i => chip(i * 0.13, 0.09, [[0, 900], [0.5, 2600], [1, 1000]], { w: 'noise', env: SWELL })), { loud: 0.5 }), // prettier-ignore
  whoosh: () => mix([chip(0, 0.36, [[0, 700], [0.6, 5200], [1, 1500]], { w: 'noise', env: SWELL })], { loud: 0.5 }), // prettier-ignore
  tummy: () => mix([chip(0, 0.7, [[0, 70], [0.25, 104], [0.5, 66], [0.75, 116], [1, 72]], { w: TRI, arp: [1, 1.19], pace: 2, env: [[0, 0.5], [0.3, 1], [0.8, 0.9], [1, 0.1]] })], { loud: 0.75 }), // prettier-ignore
  levelup: () => mix([tune(0, [[67, 5], [71, 5], [74, 5], [79, 5], [83, 5], [86, 22]], { duty: 0.25 }), tune(0, [[55, 15], [62, 10], [67, 22]], { w: TRI, g: 1.2 })], { loud: 0.85 }), // prettier-ignore
  fanfare: () => mix([tune(0, [[72, 6], [null, 1], [72, 4], [null, 1], [72, 4], [76, 9], [79, 24]], { duty: 0.25 }), tune(0, [[60, 7], [null, 9], [64, 9], [60, 24]], { w: TRI, g: 1.2 })], { loud: 0.8 }), // prettier-ignore
};

/* ---- playing them ---- */
const GAP = 6000, // quiet after a sound they made by themselves
  REST = 40000, // and before the same animation is heard again
  LATE = 300,
  IDLE = 15000,
  FULL = 0.8;
export const gainOf = volume => FULL * (clamp(volume, 0, MAX_VOLUME) / MAX_VOLUME) ** 1.6;
/* the sounds of the frames from..to of an animation that just went by. One that goes round and round is heard once. */
export function cuesIn(pack, id, from, to) {
  const cues = pack.sounds?.cues[id];
  if (!cues) return [];
  const a = pack.intro(id),
    len = pack.total(id) - a - pack.outro(id),
    out = [];
  for (let f = Math.max(a, from); f <= to && f < a + len; f++) if (cues[f - a]) out.push(cues[f - a]);
  return out;
}
export const recipe = (pack, name) => pack.sounds?.make?.[name] || SHARED[name];

export class Sounds {
  constructor(
    world,
    { Context = globalThis.AudioContext || globalThis.webkitAudioContext, time = () => performance.now() } = {},
  ) {
    Object.assign(this, { world, Context, time, ready: new Map(), rests: new Map(), free: 0, turn: null, now: null, out: null });
  }
  get on() {
    return !!this.Context && this.world.settings.sound && this.world.settings.volume > 0;
  }
  /* A browser only lets a page make noise after you have clicked or typed on it. Until then they are silent, and nothing
     is saved up for later. */
  get may() {
    return this.touched || !!globalThis.navigator?.userActivation?.hasBeenActive;
  }
  /* you asked for a scene: it needn't wait for its turn */
  next() {
    this.free = 0;
    this.rests.clear();
  }
  touch(e) {
    if (e?.isTrusted !== false) this.touched = true;
  }
  /* silent whenever they are quiet, while you type, and when you are in another window */
  get quiet() {
    return this.world.calm() || document.hidden || !document.hasFocus();
  }
  /* frames of what a mascot is doing went by; after a hiccup of the page only the last few count */
  frames(pet, from, to) {
    if (!this.on) return;
    for (const name of cuesIn(pet.pack, pet.player.id, Math.max(from, to - 4), to)) this.cue(pet, name);
  }
  /* One sound at a time, for all of them together. What an animation has begun it may finish; everything else they do by
     themselves waits until it has been quiet for a while. What you did to one of them it answers at once. */
  cue(pet, name) {
    if (!this.may || this.quiet) return;
    const t = this.time(),
      { player } = pet,
      turn = `${pet.id} ${player.t0}`,
      what = `${pet.id} ${player.id}`;
    if (this.turn !== turn) {
      if (!pet.answers && (t < this.free || t < (this.rests.get(what) || 0))) return;
      this.turn = turn;
      this.rests.set(what, t + REST);
    }
    const s = this.play(pet.pack, name, this.side(pet));
    if (s) this.free = t + s * 1000 + GAP;
  }
  side(pet) {
    const w = this.world.layer?.clientWidth;
    return w ? clamp((pet.x / w) * 2 - 1, -1, 1) * 0.5 : 0;
  }
  /* gives how long it lasts, in seconds */
  play(pack, name, side = 0) {
    const x = this.samples(pack, name),
      c = x && this.context();
    if (!c) return 0;
    this.stop();
    const from = c.createBufferSource(),
      gain = c.createGain(),
      pan = c.createStereoPanner?.(),
      asked = this.time();
    from.buffer = x;
    from.playbackRate.value = 0.96 + Math.random() * 0.08; // never twice exactly the same
    gain.gain.value = gainOf(this.world.settings.volume);
    if (pan) pan.pan.value = side;
    from.connect(gain);
    (pan ? gain.connect(pan) : gain).connect(c.destination);
    this.now = { from, gain };
    const long = x.duration / from.playbackRate.value;
    if (c.state === 'running') from.start();
    else
      c.resume().then(
        () => this.time() - asked < LATE && this.now?.from === from && from.start(),
        () => {},
      );
    clearTimeout(this.nap);
    this.nap = setTimeout(() => c.suspend?.().catch(() => {}), long * 1000 + IDLE); // nothing keeps the speakers awake
    return long;
  }
  /* the one that is playing goes, without a click */
  stop() {
    const s = this.now,
      c = this.out;
    this.now = null;
    if (!s || !c) return;
    s.gain.gain.setTargetAtTime(0, c.currentTime, 0.02);
    try {
      s.from.stop(c.currentTime + 0.12);
    } catch {
      /* it never started */
    }
  }
  context() {
    if (!this.out && this.may)
      try {
        this.out = new this.Context();
      } catch {
        this.Context = null; // no speakers here
      }
    return this.out;
  }
  samples(pack, name) {
    const k = `${pack.id} ${name}`,
      make = recipe(pack, name);
    if (!this.ready.has(k) && make && this.context()) {
      const x = make(KIT),
        b = this.out.createBuffer(1, x.length, RATE);
      b.copyToChannel(x, 0);
      this.ready.set(k, b);
    }
    return this.ready.get(k);
  }
  /* an animation begins: its sounds are worked out before they are due */
  prepare(pack, id) {
    if (!this.on || !this.may || this.quiet) return;
    const l = [...new Set(Object.values(pack.sounds?.cues[id] || {}))].filter(n => !this.ready.has(`${pack.id} ${n}`));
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
    this.context();
    this.soon = setTimeout(() => {
      const pack = (one(this.world.pets.filter(p => p.pack.sounds)) || {}).pack || this.world.packs.find(p => p.sounds);
      if (this.on && pack) this.play(pack, pack.sounds.hello);
    }, 150);
  }
  /* switched off: nothing of it stays behind */
  close() {
    clearTimeout(this.nap);
    clearTimeout(this.soon);
    this.stop();
    this.out?.close?.().catch(() => {});
    this.out = null;
    this.ready.clear();
  }
}
