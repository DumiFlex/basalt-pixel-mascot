/* What the band plays: four bars that go round and round, made by us, with a part for everybody. It sounds right with any
   of them, from two up. Gus sings: a little behind the others, and when everybody stops at the end of the last bar he has
   one more. */

export const BEAT = 0.5; // in seconds
const STEP = BEAT / 4, // everything below counts in sixteenths
  BARS = 4;
export const ROUND = BARS * 4 * BEAT;
const CHORDS = [
    [48, [60, 64, 67]],
    [45, [60, 64, 69]],
    [41, [60, 65, 69]],
    [43, [59, 62, 67]],
  ],
  STOP = 60; // of 64: nobody plays any more
/* prettier-ignore */
const TUNE = [
  [0, 76, 2], [2, 79, 2], [4, 76, 2], [6, 72, 2], [8, 74, 3], [11, 76, 3], [14, 67, 2],
  [16, 72, 2], [18, 76, 2], [20, 72, 2], [22, 69, 2], [24, 71, 3], [27, 72, 3], [30, 76, 2],
  [32, 77, 2], [34, 81, 2], [36, 77, 2], [38, 72, 2], [40, 74, 3], [43, 77, 3], [46, 81, 2],
  [48, 79, 4], [52, 77, 2], [54, 74, 2], [56, 71, 2], [58, 74, 2],
];
/* the same in every bar: [step, how many steps, which note of the chord, how many half tones up] */
const every = l =>
  CHORDS.flatMap(([low, chord], b) => l.map(([i, d, n, up = 0]) => [b * 16 + i, (n < 0 ? low : chord[n]) + up, d]));
const strum = (steps, d, up = 0) => every(steps.flatMap(i => [0, 1, 2].map(n => [i, d, n, up])));

const DOWN = [[0, 1], [1, 0.3]], // prettier-ignore
  RING = [[0, 1], [0.2, 0.55], [1, 0]], // prettier-ignore
  HOLD = [[0, 0.6], [0.1, 1], [0.8, 0.8], [1, 0]]; // prettier-ignore
/* one note of each instrument: (kit, when, how long, half tone) */
const guitar = (k, at, d, n) => [
    k.chip(at, d, k.note(n), { duty: 0.5, env: HOLD, vib: d > 0.3 ? [6, 0.25] : [0, 0], g: 0.7 }),
    k.chip(at, d, k.note(n) * 1.006, { duty: 0.25, env: HOLD, g: 0.6 }),
    k.chip(at, d, k.note(n - 5), { duty: 0.25, env: DOWN, g: 0.35 }),
  ],
  marimba = (k, at, d, n) => [
    k.chip(at, 0.24, k.note(n), { w: k.TRI, env: RING, g: 1.2 }),
    k.chip(at, 0.05, k.note(n + 24), { w: k.TRI, env: RING, g: 0.5 }),
  ],
  /* a small one: it slides up into the note, and only a long note shakes */
  trumpet = (k, at, d, n) => {
    const f = [[0, k.note(n) * 0.93], [Math.min(0.4, 0.035 / d), k.note(n)], [1, k.note(n)]], // prettier-ignore
      env = [[0, 0.75], [0.12, 1], [0.6, 0.7], [1, 0]]; // prettier-ignore
    return [
      k.chip(at, d, f, { duty: 0.25, env, vib: d > 0.3 ? [6, 0.2] : [0, 0], g: 0.8 }),
      k.chip(at, d, f, { w: k.TRI, env, g: 0.6 }),
    ];
  },
  /* two reeds that don't quite agree, and air for as long as the bellows last */
  accordion = (k, at, d, n) =>
    [0.994, 1.006].map(x => k.chip(at, d, k.note(n) * x, { duty: 0.5, env: HOLD, vib: d > 0.3 ? [7, 0.2] : [0, 0], g: 0.55 })),
  tuba = (k, at, d, n) => [
    k.chip(at, d, k.note(n), { w: k.TRI, env: HOLD, g: 1.5 }),
    k.chip(at, d, k.note(n), { w: k.throat(k.note(n), [[260, 160, 1], [620, 260, 0.5]], 0.5), env: HOLD, g: 0.8 }), // prettier-ignore
  ],
  keys = (k, at, d, n) =>
    [0.996, 1.005].map(x => k.chip(at, d, k.note(n) * x, { w: k.table(t => 1 - 2 * t), env: DOWN, g: 0.6 }));

const kit = k => {
  const at = (i, d, f, o) => k.chip(i * STEP, d, f, o),
    drop = (i, a, b, d, g) => at(i, d, [[0, a], [1, b]], { w: k.TRI, env: k.DOWN, g }), // prettier-ignore
    kick = i => drop(i, 180, 42, 0.14, 1.8),
    snare = i => [at(i, 0.13, 4200, { w: 'noise', env: k.DOWN, g: 0.8 }), drop(i, 250, 150, 0.08, 0.8)],
    hat = i => at(i, i % 4 === 2 ? 0.06 : 0.03, 11000, { w: 'noise', env: k.FADE, g: i % 4 === 2 ? 0.35 : 0.22 }),
    out = [];
  for (let b = 0; b < BARS; b++) {
    const o = b * 16,
      last = b === BARS - 1;
    out.push(kick(o), kick(o + 7), kick(o + 8), snare(o + 4));
    for (let i = 0; i < (last ? 8 : 16); i += 2) out.push(hat(o + i));
    if (!last) out.push(snare(o + 12), b % 2 ? kick(o + 14) : []);
    else out.push([snare(o + 8), snare(o + 9), snare(o + 10)], [240, 190, 140].map((f, i) => drop(o + 10 + i / 2, f * 1.6, f * 0.6, 0.13, 1.5)), kick(o + 11), at(o + 11, 0.12, 8000, { w: 'noise', env: k.FADE, g: 0.6 })); // prettier-ignore
  }
  return out;
};
/* a goose at a microphone: his honk on a note, there at once. Only the last one rattles the way it does when he means it */
const BEAK = [[1050, 290, 1], [2025, 380, 0.775], [3150, 650, 0.4]]; // prettier-ignore
const beak = (k, at, d, n, mean) => [
  k.chip(at, d, [[0, k.note(n) * 0.84], [Math.min(0.3, 0.04 / d), k.note(n)], [0.8, k.note(n)], [1, k.note(n) * (mean ? 0.8 : 0.94)]], { w: k.throat(k.note(n), BEAK, 0.175), arp: mean ? [1, 1, 0.93] : [1], vib: d > 0.3 && !mean ? [6, 0.2] : [0, 0], env: [[0, 0.8], [0.15, 1], [0.8, 0.8], [1, 0]], g: 1.25 }), // prettier-ignore
  k.chip(at, 0.03, 2400, { w: 'noise', env: DOWN, g: 0.2 }),
];
/* What he sings: the tune where a goose can reach it, every bar a sixteenth late, and once more when it is over */
const HONK = [62, 67, 2.4];
export const SUNG = TUNE.map(([i, n, d]) => (i % 16 ? [i, n - 12, d] : [i + 1, n - 12, d - 1]));
/* play: how it sounds; own: what it plays when somebody else has the tune; up: where the tune sits on it */
const WITH = {
  trumpet: { play: trumpet, own: every([[0, 6, 1, 12], [6, 4, 2, 12], [10, 5, 1, 12]]), up: 0, loud: 0.56 }, // prettier-ignore
  guitar: { play: guitar, own: every([[0, 2, 0, -12], [3, 2, 0, -12], [6, 2, 2, -12], [8, 3, 0, -12], [11, 2, 2, -12], [14, 2, 1, -12]]), up: 0, loud: 0.6 }, // prettier-ignore
  keys: { play: keys, own: strum([2, 6, 10, 14], 1.4), up: 0, loud: 0.68 },
  marimba: { play: marimba, own: every([[0, 1, 0], [2, 1, 1], [3, 1, 2], [5, 1, 1], [6, 1, 0], [8, 1, 2], [10, 1, 1], [11, 1, 0], [13, 1, 1], [14, 1, 2]].map(([i, d, n]) => [i, d, n, 12])), up: 12, loud: 0.62 }, // prettier-ignore
  tuba: { play: tuba, own: every([[0, 3, -1], [3, 2, -1], [6, 2, -1, 12], [8, 3, -1, 7], [11, 2, -1], [14, 2, -1, 12]]), up: -24, loud: 0.75 }, // prettier-ignore
  accordion: { play: accordion, own: strum([0, 8], 4), up: 0, loud: 0.5 },
  drums: { loud: 1 },
  microphone: { loud: 1.3 },
};
/* who has which. A mascot somebody made says it itself (`plays` in its sounds) */
export const PLAYS = {
  bruno: 'trumpet',
  cobble: 'guitar',
  nimbo: 'keys',
  rollo: 'marimba',
  moby: 'tuba',
  brick: 'drums',
  gus: 'microphone',
  nook: 'accordion',
};
export const INSTRUMENTS = Object.keys(WITH);
/* `who` is everywhere one of our mascots, or an instrument */
const played = who => PLAYS[who] || who;
export const sings = who => played(who) === 'microphone';
/* one who has none of those: long notes in its own voice, or a hum */
const guest = sing => ({
  play: (k, at, d, n) => [sing(k, n, d)].flat(3).map(c => ({ ...c, at: c.at + at })),
  own: every([[0, 7, 0], [8, 6, 2]]), // prettier-ignore
  up: 0,
  loud: 0.6,
});
const LEADS = ['trumpet', 'guitar', 'accordion', 'keys', 'marimba', 'microphone', 'tuba'];

/* who of these has the tune */
export const leadOf = l => LEADS.map(i => l.find(who => played(who) === i)).find(Boolean) ?? l[0];
/* The whole round of one of them, as sounds for mix(). kit is the one of sound.js, sing its voice */
export function partOf(k, who, lead, sing) {
  const i = played(who);
  if (i === 'drums') return kit(k);
  const goose = who === 'gus',
    singer = i === 'microphone',
    w = goose ? { play: beak } : (!singer && WITH[i]) || guest(sing),
    notes = singer ? SUNG : lead ? TUNE.map(([at, n, d]) => [at, n + w.up, d]) : w.own;
  return [
    ...notes.filter(([i]) => i < STOP).map(([i, n, d]) => w.play(k, i * STEP, Math.min(d, STOP - i) * STEP * 0.94, n)),
    ...(goose ? w.play(k, HONK[0] * STEP, HONK[2] * STEP, HONK[1], true) : []),
  ];
}
/* who has the tune is a little louder, unless somebody sings it */
export const loudOf = (who, lead, sung) => (WITH[played(who)]?.loud ?? 0.6) + (lead && !sung ? 0.15 : 0);
/* cut to length, and what still rings at the end is heard at the beginning of the next round */
export const loop = (x, rate) => {
  const n = Math.round(ROUND * rate),
    out = new Float32Array(n);
  for (let i = 0; i < x.length; i++) out[i % n] += x[i];
  return out;
};
