/* Ready-made voices, for a mascot somebody makes: pick one and it can say everything a mascot needs to say.
   Each has { name, about, tone, sing, make } like the sounds of a pack; make holds WORDS, all of them, all short.
   Everything goes through the kit that is passed in (KIT of sound.js), so whoever plays a voice can make it higher or
   faster by passing another one. */

export const WORDS = ['hello', 'happy', 'sad', 'scared', 'yawn', 'hm', 'laugh', 'angry', 'effort', 'call'];

const POP = [[0, 1], [0.6, 0.7], [1, 0]], // prettier-ignore
  OPEN = [[0, 0.3], [0.2, 1], [0.7, 0.7], [1, 0]]; // prettier-ignore

/* A word is a list of [when, how long, height, more]. The height is in half tones above the voice's own tone: one number,
   or a list to slide through. say(k, at, d, f, mid, more) turns one of them into sound: f is the pitch for k.chip, mid one
   number for what needs a single pitch. */
const voice = (name, about, tone, say, words, { loud = 0.65, echo, ring = 0 } = {}) => ({
  name,
  about,
  tone,
  sing: (k, n, d) => say(k, 0, Math.max(d, ring), k.note(n), k.note(n), { env: k.sung(d), sung: true }),
  make: Object.fromEntries(
    WORDS.map(w => [
      w,
      k =>
        k.mix(
          words[w].map(([at, d, h, more = {}]) => {
            const l = [h].flat(),
              f = l.length < 2 ? k.note(tone + l[0]) : l.map((n, i) => [i / (l.length - 1), k.note(tone + n)]);
            return say(k, at, d, f, k.note(tone + l[l.length >> 1]), more);
          }),
          { loud, ...(echo && { echo }) },
        ),
    ]),
  ),
});
const noise = (k, at, d, f, g, env = k.DOWN) => k.chip(at, d, f, { w: 'noise', env, g });

export const VOICES = {
  robot: voice(
    'Robot',
    'Clean beeps in small steps, every word a little code',
    72,
    (k, at, d, f, mid, { env = POP, g = 1, sung }) => [
      k.chip(at, d, f, { duty: 0.25, env, g }),
      sung ? [] : k.chip(at, 0.012, 5200, { w: 'metal', g: 0.3 * g }),
    ],
    // prettier-ignore
    {
      hello: [[0, 0.08, 0], [0.1, 0.08, 7], [0.2, 0.17, 12]],
      happy: [[0, 0.06, 7], [0.07, 0.06, 12], [0.14, 0.06, 7], [0.21, 0.06, 12], [0.28, 0.15, 19]],
      sad: [[0, 0.16, 3], [0.19, 0.16, -2], [0.38, 0.36, -7]],
      scared: [[0, 0.05, 17], [0.06, 0.05, 12], [0.12, 0.05, 17], [0.18, 0.05, 12], [0.24, 0.05, 18], [0.3, 0.12, 21]],
      yawn: [[0, 0.75, [-7, 2, 7, 0, -12], { env: OPEN }], [0.82, 0.07, -12]],
      hm: [[0, 0.09, -5], [0.13, 0.17, 0]],
      laugh: [[0, 0.06, 12], [0.09, 0.06, 9], [0.18, 0.06, 12], [0.27, 0.06, 9], [0.36, 0.06, 7], [0.45, 0.11, 4]],
      angry: [[0, 0.1, -10], [0.13, 0.1, -10], [0.26, 0.26, [-9, -15]]],
      effort: [[0, 0.32, [-12, -5, 2], { env: OPEN }], [0.36, 0.09, 12]],
      call: [[0, 0.13, 12], [0.18, 0.13, 7], [0.42, 0.13, 12], [0.6, 0.22, 7]],
    },
    { loud: 0.55 },
  ),
  ghost: voice(
    'Ghost',
    'A hollow wobble that floats up and down, with an echo',
    64,
    (k, at, d, f, mid, { env = OPEN, vib = [6, 0.45], g = 1 }) => [
      k.chip(at, d, f, { w: k.table(t => Math.sin(6.2832 * t) + 0.12 * Math.sin(18.85 * t)), vib, env, g }),
      noise(k, at, d, Array.isArray(f) ? f.map(([t, x]) => [t, x * 5]) : f * 5, 0.05 * g, env),
    ],
    // prettier-ignore
    {
      hello: [[0, 0.6, [0, 7, 4]]],
      happy: [[0, 0.24, [5, 12]], [0.22, 0.42, [9, 17, 14]]],
      sad: [[0, 0.95, [5, 6, 0, -4]]],
      scared: [[0, 0.55, [7, 19, 17], { vib: [13, 1.1] }]],
      yawn: [[0, 1.05, [-3, 4, 7, -5, -10]]],
      hm: [[0, 0.32, [-4, -5, -1], { vib: [5, 0.2] }]],
      laugh: [[0, 0.17, [9, 5]], [0.19, 0.17, [11, 6]], [0.38, 0.17, [9, 4]], [0.57, 0.3, [7, 0]]],
      angry: [[0, 0.7, [-5, 2, -9], { vib: [9, 0.9] }]],
      effort: [[0, 0.42, [-7, -5, 3], { vib: [8, 0.3] }], [0.42, 0.2, [5, 0]]],
      call: [[0, 0.32, [0, 9]], [0.34, 0.75, [9, 14, 12, 2]]],
    },
    { echo: [0.19, 0.38], loud: 0.62 },
  ),
  kitten: voice(
    'Kitten',
    'Small mews that open and close, and a chirp when it is glad',
    73,
    (k, at, d, f, mid, { env = OPEN, g = 1, shut, sung }) => [
      /* the mouth opens on the way: a narrow voice first, and a wide one over it */
      k.chip(at, d, f, { w: k.TRI, env, vib: sung ? [5.5, 0.2] : [0, 0], g: 0.9 * g }),
      shut ? [] : k.chip(at + d * 0.15, d * 0.8, Array.isArray(f) ? f.map(([t, x]) => [Math.max(0, (t - 0.15) / 0.8), x]) : f, { w: k.throat(mid, [[1150, 420, 1], [2600, 700, 0.55]], 0.4), vib: sung ? [5.5, 0.2] : [0, 0], env: [[0, 0], [0.3, 1], [0.65, 0.7], [1, 0]], g: 0.75 * g }), // prettier-ignore
    ],
    // prettier-ignore
    {
      hello: [[0, 0.3, [0, 6, 1]]],
      happy: [[0, 0.09, [3, 9], { shut: 1 }], [0.1, 0.09, [5, 11], { shut: 1 }], [0.21, 0.26, [7, 13, 9]]],
      sad: [[0, 0.62, [4, 6, 2, -5]]],
      scared: [[0, 0.1, [10, 17]], [0.1, 0.3, [17, 19, 12]]],
      yawn: [[0, 0.62, [-2, 6, 8, -4]], [0.64, 0.12, [-3, -7], { shut: 1, g: 0.6 }]],
      hm: [[0, 0.22, [-5, -3, 2], { shut: 1 }]],
      laugh: [[0, 0.08, [9, 6]], [0.11, 0.08, [11, 8]], [0.22, 0.08, [9, 6]], [0.33, 0.08, [11, 8]], [0.44, 0.13, [8, 3]]],
      angry: [[0, 0.16, [2, 8]], [0.17, 0.4, [8, 5, -4]]],
      effort: [[0, 0.2, [-4, -1], { shut: 1 }], [0.2, 0.18, [2, 7, 3]]],
      call: [[0, 0.26, [0, 5, 3]], [0.32, 0.5, [2, 9, 7, 3]]],
    },
  ),
  puppy: voice(
    'Puppy',
    'Short yaps and little whines, always a bit too eager',
    62,
    (k, at, d, f, mid, { env = POP, g = 1, sung, whine }) => [
      k.chip(at, d, f, { w: k.throat(mid, [[720, 260, 1], [1500, 380, 0.7]], 0.4), env: whine ? OPEN : env, vib: sung ? [5, 0.15] : whine ? [7, 0.2] : [0, 0], g }), // prettier-ignore
      sung || whine ? [] : noise(k, at, Math.min(d, 0.05), 3000, 0.4 * g),
    ],
    // prettier-ignore
    {
      hello: [[0, 0.09, [2, 9, 0]], [0.16, 0.12, [4, 12, 2]]],
      happy: [[0, 0.07, [5, 12, 4]], [0.11, 0.07, [5, 12, 4]], [0.22, 0.07, [7, 14, 6]], [0.33, 0.12, [9, 16, 7]]],
      sad: [[0, 0.34, [14, 16, 10], { whine: 1 }], [0.38, 0.42, [12, 13, 5], { whine: 1 }]],
      scared: [[0, 0.08, [12, 20, 14]], [0.1, 0.34, [19, 21, 13], { whine: 1 }]],
      yawn: [[0, 0.7, [4, 14, 17, 6], { whine: 1 }], [0.74, 0.07, [2, -3], { g: 0.6 }]],
      hm: [[0, 0.24, [2, 0, 7], { whine: 1 }]],
      laugh: [[0, 0.05, [6, 2], { g: 0.8 }], [0.09, 0.05, [8, 4]], [0.18, 0.05, [6, 2], { g: 0.8 }], [0.27, 0.05, [8, 4]], [0.36, 0.05, [6, 2], { g: 0.8 }], [0.45, 0.09, [9, 3]]],
      angry: [[0, 0.22, [-9, -7, -8], { g: 0.7 }], [0.26, 0.11, [-2, 5, -4]], [0.42, 0.13, [-1, 6, -5]]],
      effort: [[0, 0.24, [-5, -3, 3], { g: 0.7 }], [0.27, 0.08, [3, 10, 2]]],
      call: [[0, 0.1, [2, 10, 1]], [0.15, 0.1, [2, 10, 1]], [0.42, 0.32, [5, 13, 11, 3], { env: OPEN }]],
    },
  ),
  frog: voice(
    'Frog',
    'Round croaks in two halves, the second one always higher',
    50,
    (k, at, d, f, mid, { env = POP, g = 1, sung }) => [
      k.chip(at, d, f, { w: k.throat(mid, [[430, 150, 1], [1250, 260, 0.75]], 0.45), arp: sung ? [1] : [1, 1.07], pace: 2, env, vib: sung ? [5, 0.15] : [0, 0], g }), // prettier-ignore
      k.chip(at, d, f, { w: k.TRI, env, g: 0.7 * g }),
    ],
    // prettier-ignore
    {
      hello: [[0, 0.1, [0, 5]], [0.13, 0.15, [7, 14]]],
      happy: [[0, 0.08, [2, 7]], [0.1, 0.1, [9, 16]], [0.25, 0.08, [4, 9]], [0.35, 0.14, [11, 19]]],
      sad: [[0, 0.26, [5, 7, 2]], [0.3, 0.5, [3, 4, -4], { env: OPEN }]],
      scared: [[0, 0.07, [12, 20]], [0.08, 0.07, [14, 22]], [0.17, 0.18, [16, 24, 19]]],
      yawn: [[0, 0.85, [-2, 7, 11, 0, -6], { env: OPEN }]],
      hm: [[0, 0.1, [0, -2]], [0.13, 0.16, [0, 4]]],
      laugh: [[0, 0.08, [7, 12]], [0.12, 0.08, [5, 10]], [0.24, 0.08, [7, 12]], [0.36, 0.08, [5, 10]], [0.48, 0.14, [3, 8]]],
      angry: [[0, 0.14, [2, -3]], [0.17, 0.34, [6, 7, -5]]],
      effort: [[0, 0.3, [-3, 0, 6], { env: OPEN }], [0.32, 0.12, [12, 19]]],
      call: [[0, 0.11, [0, 5]], [0.14, 0.2, [7, 14]], [0.48, 0.11, [0, 5]], [0.62, 0.3, [7, 15, 13]]],
    },
    { loud: 0.68 },
  ),
  monster: voice(
    'Little monster',
    'Deep grumbles from something that would like to be bigger',
    43,
    (k, at, d, f, mid, { env = OPEN, g = 1, sung }) => [
      k.chip(at, d, f, { w: k.throat(mid, [[360, 170, 1], [820, 260, 0.6]], 0.55), vib: sung ? [4.5, 0.15] : [11, 0.55], env, g }), // prettier-ignore
      sung ? [] : noise(k, at, d, Array.isArray(f) ? f.map(([t, x]) => [t, x * 9]) : f * 9, 0.16 * g, env),
    ],
    // prettier-ignore
    {
      hello: [[0, 0.2, [0, 4]], [0.22, 0.32, [7, 9, 2]]],
      happy: [[0, 0.13, [5, 10]], [0.15, 0.13, [7, 12]], [0.3, 0.34, [10, 17, 12]]],
      sad: [[0, 0.8, [9, 10, 4, -1]]],
      scared: [[0, 0.12, [14, 22]], [0.13, 0.32, [22, 24, 15]]],
      yawn: [[0, 1, [0, 9, 13, 3, -4]]],
      hm: [[0, 0.36, [2, 0, 4]]],
      laugh: [[0, 0.13, [5, 1]], [0.17, 0.13, [7, 3]], [0.34, 0.13, [5, 1]], [0.51, 0.26, [4, -3]]],
      angry: [[0, 0.75, [2, 8, 7, -4], { g: 1.2 }]],
      effort: [[0, 0.4, [-2, 0, 7]], [0.42, 0.12, [5, 0]]],
      call: [[0, 0.24, [2, 9]], [0.26, 0.62, [9, 12, 10, 1]]],
    },
    { loud: 0.75 },
  ),
  slime: voice(
    'Slime',
    'Wet little bubbles that pop at the end of every word',
    60,
    (k, at, d, f, mid, { env = POP, g = 1, sung }) => [
      k.chip(at, d, f, { w: k.table(t => Math.sin(6.2832 * t) + 0.35 * Math.sin(12.566 * t)), vib: sung ? [7, 0.3] : [16, 0.7], env, g }), // prettier-ignore
      k.chip(at + d * 0.8, 0.045, [[0, mid * 1.5], [1, mid * 4]], { w: k.TRI, env: k.DOWN, g: (sung ? 0.25 : 0.7) * g }), // prettier-ignore
    ],
    // prettier-ignore
    {
      hello: [[0, 0.12, [0, 9]], [0.18, 0.16, [4, 14]]],
      happy: [[0, 0.08, [2, 10]], [0.12, 0.08, [5, 13]], [0.24, 0.08, [8, 16]], [0.36, 0.14, [11, 21]]],
      sad: [[0, 0.3, [7, 3]], [0.36, 0.44, [4, -7]]],
      scared: [[0, 0.06, [10, 20]], [0.08, 0.06, [12, 22]], [0.16, 0.06, [10, 20]], [0.24, 0.16, [14, 26]]],
      yawn: [[0, 0.8, [-5, 5, 9, -9], { env: OPEN }]],
      hm: [[0, 0.24, [-2, -6, 1]]],
      laugh: [[0, 0.07, [12, 7]], [0.11, 0.07, [10, 5]], [0.22, 0.07, [12, 7]], [0.33, 0.07, [10, 5]], [0.44, 0.12, [7, 14]]],
      angry: [[0, 0.13, [3, -8]], [0.16, 0.13, [4, -7]], [0.33, 0.28, [5, -12]]],
      effort: [[0, 0.36, [-10, -7, 4], { env: OPEN }], [0.42, 0.08, [4, 14]]],
      call: [[0, 0.2, [0, 12]], [0.3, 0.2, [0, 12]], [0.6, 0.32, [3, 15, 10]]],
    },
  ),
  fairy: voice(
    'Fairy',
    'Tiny bells, a word is a handful of them',
    79,
    (k, at, d, f, mid, { env = k.FADE, g = 1, sung }) => [
      k.chip(at, sung ? d : Math.max(d, 0.22), f, { w: k.TRI, env, g }),
      k.chip(at, Math.min(d, 0.16), Array.isArray(f) ? f.map(([t, x]) => [t, x * 3]) : f * 3, { w: k.TRI, env: k.FADE, g: 0.32 * g }), // prettier-ignore
    ],
    // prettier-ignore
    {
      hello: [[0, 0.2, 0], [0.09, 0.2, 4], [0.18, 0.36, 9]],
      happy: [[0, 0.16, 0], [0.06, 0.16, 4], [0.12, 0.16, 7], [0.18, 0.16, 12], [0.3, 0.16, 9], [0.36, 0.4, 16]],
      sad: [[0, 0.3, 5], [0.2, 0.3, 3], [0.42, 0.5, -4]],
      scared: [[0, 0.1, 12], [0.05, 0.1, 13], [0.1, 0.1, 12], [0.15, 0.1, 13], [0.2, 0.1, 15], [0.25, 0.26, [18, 21]]],
      yawn: [[0, 0.7, [0, 5, 7, -5], { env: OPEN }], [0.62, 0.3, -7, { g: 0.5 }]],
      hm: [[0, 0.2, -3], [0.14, 0.3, 2]],
      laugh: [[0, 0.12, 14], [0.08, 0.12, 11], [0.16, 0.12, 14], [0.24, 0.12, 9], [0.32, 0.12, 11], [0.4, 0.28, 7]],
      angry: [[0, 0.14, -4], [0.01, 0.14, 2], [0.16, 0.14, -4], [0.17, 0.14, 2], [0.32, 0.3, [-5, -10]]],
      effort: [[0, 0.3, [-8, -5, 2], { env: OPEN }], [0.3, 0.12, 7], [0.36, 0.26, 14]],
      call: [[0, 0.3, 7], [0.16, 0.34, 12], [0.44, 0.3, 7], [0.6, 0.44, 12]],
    },
    { echo: [0.12, 0.3], loud: 0.55 },
  ),
  elder: voice(
    'Old one',
    'Mumbles through a long beard, and has seen it all before',
    46,
    (k, at, d, f, mid, { env = OPEN, g = 1, sung, ah }) =>
      k.chip(at, d, f, { w: k.throat(mid, ah ? [[640, 170, 1], [1080, 220, 0.7]] : [[300, 110, 1], [2100, 420, 0.22]], 0.5), vib: sung ? [5, 0.2] : [4, 0.2], env, g }), // prettier-ignore
    // prettier-ignore
    {
      hello: [[0, 0.16, [2, 0]], [0.18, 0.13, [3, 5], { ah: 1 }], [0.33, 0.34, [5, 3, -2], { ah: 1 }]],
      happy: [[0, 0.16, [3, 7], { ah: 1 }], [0.19, 0.12, [5, 4]], [0.33, 0.4, [7, 12, 7], { ah: 1 }]],
      sad: [[0, 0.3, [3, 2]], [0.34, 0.62, [4, 0, -5], { ah: 1 }]],
      scared: [[0, 0.09, [7, 10], { ah: 1 }], [0.12, 0.09, [8, 11], { ah: 1 }], [0.24, 0.32, [12, 17, 14], { ah: 1 }]],
      yawn: [[0, 0.8, [0, 7, 10, 2, -5], { ah: 1 }], [0.84, 0.24, [-3, -6]]],
      hm: [[0, 0.2, [0, -1]], [0.24, 0.3, [2, 5, 1]]],
      laugh: [[0, 0.1, [7, 4], { ah: 1 }], [0.15, 0.1, [6, 3], { ah: 1 }], [0.3, 0.1, [5, 2], { ah: 1 }], [0.45, 0.24, [4, -2]]],
      angry: [[0, 0.12, [4, 3], { ah: 1 }], [0.14, 0.1, [4, 3]], [0.26, 0.42, [7, 9, -1], { ah: 1 }]],
      effort: [[0, 0.44, [-2, 0, 4]], [0.46, 0.2, [5, -1], { ah: 1 }]],
      call: [[0, 0.24, [3, 4]], [0.27, 0.66, [9, 10, 6, 4], { ah: 1 }]],
    },
    { loud: 0.75 },
  ),
  whistler: voice(
    'Whistler',
    'Whistles instead of talking, and every word is a small tune',
    77,
    (k, at, d, f, mid, { env = OPEN, g = 1, sung }) => [
      k.chip(at, d, f, { w: k.table(t => Math.sin(6.2832 * t)), vib: d > 0.2 || sung ? [6, 0.25] : [0, 0], env, g }),
      noise(k, at, d, 9000, 0.05 * g, env),
    ],
    // prettier-ignore
    {
      hello: [[0, 0.14, [-2, 0]], [0.16, 0.3, [2, 9, 7]]],
      happy: [[0, 0.09, [0, 4]], [0.1, 0.09, [4, 7]], [0.2, 0.09, 12], [0.31, 0.32, [9, 16, 12]]],
      sad: [[0, 0.28, [4, 3]], [0.3, 0.6, [3, 2, -5]]],
      scared: [[0, 0.07, [9, 14]], [0.08, 0.07, [9, 14]], [0.16, 0.07, [9, 14]], [0.24, 0.24, [12, 19]]],
      yawn: [[0, 0.9, [-5, 2, 7, 2, -8]]],
      hm: [[0, 0.16, [-3, -5]], [0.18, 0.2, [-3, 2]]],
      laugh: [[0, 0.07, [12, 9]], [0.09, 0.07, [9, 7]], [0.18, 0.07, [12, 9]], [0.27, 0.07, [9, 7]], [0.36, 0.2, [7, 0]]],
      angry: [[0, 0.1, [5, 0]], [0.12, 0.1, [5, 0]], [0.25, 0.32, [7, 8, -5]]],
      effort: [[0, 0.34, [-7, -5, 0]], [0.36, 0.14, [4, 12]]],
      call: [[0, 0.3, [-5, 7]], [0.34, 0.5, [7, 0, 12]]],
    },
    { loud: 0.55 },
  ),
};
