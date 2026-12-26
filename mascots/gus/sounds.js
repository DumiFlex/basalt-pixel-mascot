/* What Gus sounds like, on an old handheld. Frames are those of the animation itself, see player/sound.js. */
{
  /* He is there at once, breaks into the note right after, and is cut off before it gets pretty. The wave is what a beak lets
     through, and a third of the time it drops a little, which makes it rattle. */
  const BEAK = [
    [1050, 290, 1],
    [2025, 380, 0.775],
    [3150, 650, 0.4],
  ];
  const say = (k, at, d, lo, hi, { rasp = 0.94 } = {}) => {
    const from = (lo + hi * 0.75) / 2,
      up = [
        [0, from],
        [0.12, (from * 1.05 + hi) / 2],
        [0.15, hi],
        [0.62, hi * 1.015],
        [1, hi * 0.76],
      ],
      env = [
        [0, 0.775],
        [0.2, 1],
        [0.79, 0.775],
        [1, 0.05],
      ],
      air = [
        [0, 3400],
        [0.2, 4700],
        [1, 3600],
      ];
    return [
      k.chip(at, d, up, { w: k.throat(hi, BEAK, 0.175), arp: [1, 1, rasp - 0.01], env, g: 1.25 }),
      k.chip(at, d, up, { duty: 0.125, arp: [1, 0.96], env, g: 0.3 }),
      k.chip(at, 0.03, 2400, { w: 'noise', g: 0.24, env: k.DOWN }),
      k.chip(at, d, air, { w: 'noise', g: 0.14, env }),
    ];
  };
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  PIXEL_MASCOTS.gus.sounds = {
    hello: 'honk',
    little: 'gosling',
    tone: 66,
    sing: (k, n, d) =>
      k.chip(
        0,
        d,
        [
          [0, k.note(n) * 0.88],
          [0.05 / d, k.note(n)],
          [1, k.note(n)],
        ],
        { w: k.throat(k.note(n), BEAK, 0.25), vib: [6, 0.2], env: k.sung(d) },
      ),
    make: {
      pane: k =>
        k.mix(
          [
            k.chip(
              0,
              0.16,
              [
                [0, 240],
                [1, 70],
              ],
              { w: k.TRI, g: 1.7, env: k.DOWN },
            ),
            k.chip(
              0,
              0.45,
              [
                [0, 1480],
                [1, 1440],
              ],
              { duty: 0.125, vib: [28, 0.5], g: 0.45, env: k.FADE },
            ),
            k.chip(0.01, 0.3, 2210, { w: 'metal', g: 0.35, env: k.FADE }),
          ],
          { loud: 0.85, echo: [0.06, 0.25] },
        ),
      skid: k =>
        k.mix(
          [
            [0, 0.42, 1500],
            [0.5, 0.5, 1380],
            [1.12, 0.75, 1240],
          ].map(([t, d, f]) =>
            k.chip(
              t,
              d,
              [
                [0, f],
                [0.25, f * 1.22],
                [1, f * 0.72],
              ],
              { duty: 0.25, vib: [24, 0.7], env: k.SWELL },
            ),
          ),
          { loud: 0.4 },
        ),
      breath: k =>
        k.mix(
          [
            k.chip(
              0,
              0.7,
              [
                [0, 700],
                [0.6, 1500],
                [1, 1300],
              ],
              { w: 'noise', env: k.SWELL },
            ),
            k.chip(
              0.85,
              0.8,
              [
                [0, 1100],
                [1, 420],
              ],
              { w: 'noise', env: k.SWELL },
            ),
          ],
          { loud: 0.5, echo: [0.05, 0.4] },
        ),
      /* his dance number: a tune of our own, the way they sounded in the late eighties. 120 beats a minute, a beat for each of
         his steps: a snare fill while he turns to the microphone, three bars he honks himself with brass that answers, and a
         big hit as he bows */
      dancepop: k => {
        const S = 0.125, // a sixteenth
          go = 8, // the fill is half a bar
          saw = k.table(t => 1 - 2 * t),
          hz = k.note,
          stay = [[0, 1], [0.7, 0.75], [1, 0]], // prettier-ignore
          gate = [[0, 1], [0.8, 0.7], [0.82, 0], [1, 0]], // prettier-ignore
          bass = [41, 46, 43, 36, 38, 36],
          at = (i, d, f, o) => k.chip(i * S, d, f, o),
          fall = (i, from, to, d, g) => at(i, d, [[0, from], [1, to]], { w: k.TRI, g, env: k.DOWN }), // prettier-ignore
          kick = i => fall(i, 190, 42, 0.13, 1.9),
          snare = (i, g = 1) => [at(i, 0.2, 5200, { w: 'noise', g: 0.75 * g, env: gate }), fall(i, 260, 150, 0.09, 0.9 * g)],
          hat = i => at(go + i * 2, i % 2 ? 0.07 : 0.03, 11000, { w: 'noise', g: i % 2 ? 0.34 : 0.2, env: k.FADE }),
          clap = i => [0, 0.096, 0.2].map((t, n) => at(i + t, n < 2 ? 0.012 : 0.12, 3200, { w: 'noise', g: 0.5, env: k.DOWN })),
          brass = (i, notes, d, g = 0.36) =>
            notes.flatMap(n => [0.997, 1.004].map(x => at(go + i, d, hz(n) * x, { w: saw, g, env: stay }))),
          honks = [
            [0, 65, 2.4], [3, 65, 2.4], [6, 69, 3],
            [16, 67, 2.4], [19, 67, 2.4], [22, 70, 3],
            [32, 69, 1.8], [34, 69, 1.8], [36, 72, 3.6], [40, 70, 1.8], [42, 67, 1.8], [44, 64, 3.4],
            [48, 65, 5],
          ], // prettier-ignore
          answers = [
            [10, 0.1, [70, 74, 77]],
            [11, 0.1, [70, 74, 77]],
            [13, 0.3, [74, 77, 82]],
            [26, 0.1, [67, 72, 76]],
            [27, 0.1, [67, 72, 76]],
            [29, 0.3, [72, 76, 79]],
          ];
        return k.mix(
          [
            [0, 2, 3, 4, 5].map((i, n) => snare(i, 0.75 + n * 0.08)),
            [fall(5, 330, 200, 0.12, 1.5), fall(6, 250, 140, 0.13, 1.6), fall(7, 180, 90, 0.14, 1.7)],
            Array.from({ length: 13 }, (_, b) => kick(go + b * 4)),
            [1, 3, 5, 7, 9, 11].map(b => snare(go + b * 4)),
            Array.from({ length: 24 }, (_, i) => hat(i)),
            bass.map((low, c) => [
              [0, 2, 3, 4, 6, 7].map((i, n) =>
                at(go + c * 8 + i, S * 0.92, hz(low + (n % 2 ? 12 : 0)), { w: saw, g: 0.95, env: k.DOWN }),
              ),
              clap(go + c * 8 + 4),
            ]),
            honks.map(([i, n, d]) => say(k, (go + i) * S, d * S, hz(n) * 0.75, hz(n))),
            answers.map(([i, d, notes]) => brass(i, notes, d)),
            brass(48, [53, 60, 65, 69], 0.6, 0.4),
            at(go + 48, 0.6, hz(29), { w: saw, env: stay }),
            at(go + 48, 0.6, 8000, { w: 'noise', g: 0.4, env: k.FADE }),
          ].flat(4),
          { loud: 0.75, echo: [S * 1.5, 0.12] },
        );
      },
      honk: k => k.mix(say(k, 0, 0.285, 312, 467), { echo: [0.1, 0.17] }),
      glad: k =>
        k.mix([say(k, 0, 0.15, 349, 554), say(k, 0.19, 0.15, 370, 587), say(k, 0.38, 0.27, 392, 698)], { echo: [0.11, 0.2] }),
      cross: k => k.mix([say(k, 0, 0.3, 262, 415, { rasp: 0.84 }), k.chip(0, 0.3, 3400, { w: 'noise', g: 0.3, env: k.DOWN })]),
      /* a honk that would rather not have been one */
      sorry: k => k.mix(say(k, 0, 0.2, 262, 349), { loud: 0.45 }),
      /* who, him? never */
      protest: k =>
        k.mix(
          [[0, 0.1, 440], [0.15, 0.1, 440], [0.3, 0.3, 587], [0.72, 0.09, 466], [0.86, 0.36, 622]].map(([t, d, f]) => say(k, t, d, f * 0.7, f)), // prettier-ignore
          { echo: [0.1, 0.15] },
        ),
      yelp: k => k.mix(say(k, 0, 0.17, 440, 784), { loud: 0.9 }),
      mutter: k => k.mix([say(k, 0, 0.08, 220, 277), say(k, 0.13, 0.08, 208, 262), say(k, 0.3, 0.11, 220, 294)], { loud: 0.55 }),
      yawn: k => k.mix(say(k, 0, 0.85, 330, 415, { rasp: 0.97 }), { loud: 0.7 }),
      snap: k =>
        k.mix(
          [
            k.chip(
              0,
              0.09,
              [
                [0, 6500],
                [1, 3000],
              ],
              { w: 'noise', g: 0.6 },
            ),
            k.chip(
              0.085,
              0.05,
              [
                [0, 1100],
                [1, 180],
              ],
              { duty: 0.5, env: k.FADE },
            ),
          ],
          { loud: 0.6 },
        ),
      hiss: k =>
        k.mix(
          [
            k.chip(
              0,
              0.4,
              [
                [0, 5200],
                [0.5, 9000],
                [1, 6500],
              ],
              { w: 'noise', env: k.SWELL },
            ),
          ],
          { loud: 0.6 },
        ),
      sneeze: k =>
        k.mix([
          say(k, 0, 0.14, 392, 440).map(p => ({ ...p, x: p.x.map(v => v * 0.5) })),
          k.chip(
            0.2,
            0.2,
            [
              [0, 11000],
              [1, 2000],
            ],
            { w: 'noise', env: k.FADE },
          ),
          say(k, 0.2, 0.14, 587, 740),
        ]),
      munch: k =>
        k.mix(
          [0, 0.1].map((t, i) => k.chip(t, 0.05, 3300 - i * 900, { w: 'metal', env: k.FADE })),
          { loud: 0.55 },
        ),
      /* the megaphone: the same, from a tin */
      blare: k =>
        k.mix([say(k, 0, 0.22, 294, 466, { rasp: 0.79 }), say(k, 0.28, 0.62, 311, 523, { rasp: 0.79 })], {
          loud: 0.75,
          echo: [0.13, 0.22],
        }),
      wail: k =>
        k.mix(
          k.chip(
            0,
            1.1,
            [
              [0, 392],
              [0.2, 830],
              [0.8, 784],
              [1, 370],
            ],
            { duty: 0.125, vib: [7, 0.8], env: k.DOWN },
          ),
          { echo: [0.2, 0.4] },
        ),
      gosling: k =>
        k.mix(
          [0, 0.12, 0.24].map(t =>
            k.chip(
              t,
              0.07,
              [
                [0, 1500],
                [0.5, 1900],
                [1, 1600],
              ],
              { duty: 0.5 },
            ),
          ),
          { loud: 0.5 },
        ),
      fire: k =>
        k.mix(
          k.chip(
            0,
            0.8,
            [
              [0, 700],
              [0.2, 2200],
              [1, 900],
            ],
            {
              w: 'noise',
              vib: [9, 2],
              env: [
                [0, 1],
                [0.7, 0.7],
                [1, 0],
              ],
            },
          ),
          { loud: 0.7 },
        ),
    },
    cues: {
      well: { 9: 'mutter' },
      tunes: { 0: 'groove' },
      nod: { 0: 'groove' },
      mend: { 18: 'creak', 32: 'creak', 46: 'creak', 57: 'mutter', 67: 'pop', 97: 'thump', 100: 'mutter' },
      mic: { 10: 'clink', 14: 'feedback' },
      early: { 0: 'honk', 8: 'honk', 16: 'honk', 57: 'sorry' },
      croon: { 0: 'part' },
      micdrop: { 10: 'clink', 32: 'micdrop' },
      run: { 1: 'honk', 25: 'honk', 31: 'hiss' },
      load: { 0: 'flap', 12: 'flap', 24: 'flap', 36: 'flap' },
      fly: { 1: 'flap', 13: 'honk', 25: 'flap' },
      flee: { 4: 'yelp', 16: 'step', 28: 'yelp', 40: 'step' },
      honk: again([8, 26], 'honk'),
      party: { 2: 'pop', 6: 'glad', 24: 'honk', 37: 'mutter' },
      tantrum: again([1, 17, 33], 'cross'),
      loud: { 22: 'blare', 56: 'blare' },
      snap: { 1: 'hiss', 8: 'snap', 18: 'snap', 28: 'snap' },
      knock: again([6, 12, 18], 'knock'),
      wave: { 4: 'mutter' },
      thanks: { 6: 'mutter', 20: 'gosling', 32: 'gosling', 44: 'gosling', 56: 'mutter' },
      proud: { 64: 'mutter' },
      dance: { 2: 'glad' },
      cheer: { 4: 'glad' },
      hero: { 4: 'fanfare', 24: 'heroic', 56: 'honk' },
      hearts: { 6: 'mutter', 24: 'mutter', 38: 'mutter' },
      nuzzle: { 8: 'mutter', 28: 'glad' },
      ruffle: { 2: 'cross', 14: 'rustle', 26: 'rustle', 38: 'cross' },
      yawn: { 5: 'yawn' },
      flap: again([14, 26], 'flap'),
      sneeze: { 6: 'sneeze', 18: 'flap', 34: 'mutter' },
      puddle: { 0: 'splash', 12: 'splash', 24: 'splash', 36: 'splash' },
      gum: { 14: 'squeak', 30: 'squeak', 46: 'squeak', 60: 'pop', 76: 'cross' },
      call: { 5: 'honk', 16: 'honk', 32: 'gosling', 44: 'gosling', 52: 'gosling' },
      ...Object.fromEntries(
        ['eat', 'eat-corn', 'eat-grass', 'eat-fish'].map(a => [a, { ...again([8, 22, 36], 'munch'), 54: 'gulp' }]),
      ),
      drink: again([28, 54], 'gulp'),
      tummy: { 7: 'tummy' },
      gobble: { 11: 'gulp', 33: 'gulp', 48: 'glad' },
      snatch: { 8: 'hiss', 11: 'snap', 26: 'mutter' },
      burn: { 26: 'fire', 53: 'yelp', 68: 'fire', 88: 'honk', 108: 'fire', 124: 'mutter' },
      drag: { 1: 'yelp' },
      shaken: again([1, 25], 'honk'),
      woozy: { 4: 'mutter', 30: 'cross' },
      fall: { 1: 'yelp' },
      land: { 1: 'thump', 28: 'cross' },
      wake: { 5: 'yelp', 18: 'flap', 34: 'mutter' },
      scared: { 1: 'yelp' },
      ko: { 3: 'yelp', 21: 'thump', 31: 'rustle', 46: 'cross' },
      faint: { 12: 'yelp', 16: 'thump', 40: 'mutter' },
      slip: { 1: 'yelp', 14: 'flap', 38: 'thump', 60: 'mutter', 84: 'mutter' },
      splat: { 1: 'pane', 4: 'yelp', 14: 'skid' },
      takeoff: { 2: 'flap', 16: 'honk' },
      touchdown: { 1: 'flap', 16: 'thump' },
      jump: { 6: 'hop', 12: 'flap', 22: 'thump' },
      leap: { 9: 'hop', 14: 'flap', 19: 'yelp' },
      ball: { 15: 'knock', 50: 'knock', 72: 'knock', 77: 'glad' },
      coin: { 12: 'rustle', 26: 'rustle', 40: 'coin' },
      grow: { 6: 'levelup', 20: 'squeak', 40: 'glad' },
      scream: { 14: 'mutter', 44: 'wail', 76: 'wail', 110: 'mutter' },
      preen: { 9: 'rustle', 24: 'rustle', 40: 'rustle', 50: 'rustle', 60: 'rustle' },
      butterfly: { 12: 'twinkle', 24: 'flap', 34: 'flap', 49: 'snap', 66: 'mutter' },
      nest: { 5: 'rustle', 23: 'rustle', 34: 'rustle', 44: 'mutter', 54: 'rustle', 72: 'rustle', 91: 'thump' },
      ask: { 5: 'mutter' },
      mine: { 6: 'snap', 30: 'snap' },
      dizzy: { 3: 'cross' },
      sulk: { 4: 'mutter' },
      stretch: { 8: 'creak', 25: 'creak', 39: 'flap', 45: 'yawn' },
      give: { 11: 'mutter', 19: 'glad', 31: 'thump' },
      take: { 14: 'snap' },
      hungry: { 12: 'honk', 26: 'mutter', 50: 'tummy' },
      wilt: { 7: 'mutter', 17: 'thump', 30: 'wail', 60: 'snore', 96: 'mutter' },
      beg: { 3: 'clang', 18: 'clang', 24: 'honk', 44: 'clang' },
      full: { 14: 'mutter', 45: 'mutter', 70: 'tummy', 79: 'honk' },
      crew: { 1: 'gosling', 8: 'honk', 20: 'gosling' },
      teach: { 4: 'honk', 20: 'gosling', 30: 'gosling', 40: 'gosling' },
      window: { 4: 'scrape', 34: 'creak', 63: 'thump', 89: 'glad' },
      boots: { 8: 'hiss', 15: 'snap', 41: 'thump', 57: 'glad' },
      golden: { 8: 'mutter', 25: 'pop', 30: 'choir', 32: 'twinkle', 42: 'fanfare' },
      crate: { 7: 'rustle', 17: 'thump', 20: 'tiptoe', 76: 'pop', 97: 'honk' },
      ballet: { 8: 'musicbox', 86: 'glad' },
      wingman: { 20: 'engine', 21: 'montage', 59: 'whoosh', 72: 'whoosh', 112: 'glad' },
      sling: { 17: 'creak', 37: 'boing', 41: 'yelp', 66: 'whoosh', 82: 'boom', 88: 'crumble' },
      mirror: { 9: 'mutter', 40: 'accordion', 41: 'twinkle', 96: 'honk' },
      knife: { 15: 'saber', 18: 'spy', 98: 'hiss' },
      reeds: { 1: 'rustle', 14: 'rustle', 28: 'mutter', 40: 'glad', 50: 'rustle', 68: 'rustle' },
      flake: { 13: 'twinkle', 42: 'snap' },
      snowgoose: { 12: 'snowtune', 13: 'snow', 31: 'snow', 37: 'thump', 80: 'honk', 91: 'honk' },
      skate: { 1: 'waltz', 2: 'ice', 32: 'ice' },
      off: { 7: 'yawn', 30: 'thump' },
      getup: { 19: 'mutter', 26: 'flap' },
      selfie: { 7: 'rustle', 31: 'honk', 40: 'rustle', 50: 'camera', 69: 'mutter' },
      chase: { 8: 'honk', 20: 'flap', 32: 'honk' },
      father: { 10: 'saber', 31: 'breath', 34: 'march', 60: 'honk', 88: 'wail', 131: 'breath' },
      nils: { 8: 'mutter', 38: 'flap', 50: 'whoosh', 51: 'romance', 118: 'glad', 141: 'thump' },
      roll: { 4: 'dancepop' },
      door: { 2: 'tiptoe', 26: 'knock', 40: 'knock', 52: 'crack', 71: 'blare', 113: 'creak' },
      crane: { 8: 'wind', 10: 'dojo', 74: 'yelp', 77: 'crack', 88: 'thump' },
      ring: { 22: 'twinkle', 38: 'yelp', 64: 'tiptoe', 70: 'mutter', 123: 'clink', 138: 'yelp' },
      flappy: {
        6: 'flap',
        8: 'arcade',
        14: 'honk',
        30: 'flap',
        37: 'coin',
        55: 'flap',
        61: 'coin',
        72: 'yelp',
        91: 'clang',
        97: 'lose',
        118: 'thump',
      },
      singin: { 28: 'ditty', 64: 'glad', 84: 'splash', 100: 'splash', 116: 'splash', 129: 'glad' },
      road: {
        15: 'whistle',
        30: 'engine',
        58: 'horn',
        66: 'honk',
        88: 'ragtime',
        90: 'gosling',
        110: 'gosling',
        128: 'gosling',
        140: 'gosling',
        153: 'mutter',
      },
      kong: {
        9: 'thump',
        30: 'buzz',
        36: 'monster',
        38: 'drum',
        62: 'buzz',
        85: 'blare',
        89: 'snap',
        113: 'whoosh',
        136: 'boom',
        150: 'thump',
      },
      'steal-sword': { 16: 'honk', 30: 'snap', 37: 'saber', 40: 'choir', 75: 'fanfare', 94: 'honk' },
      'steal-magic': { 18: 'rustle', 19: 'magicshow', 43: 'pop', 61: 'rustle', 90: 'drum', 102: 'gosling', 106: 'twinkle' },
      'steal-opera': { 10: 'mutter', 26: 'opera', 70: 'wail', 115: 'clink', 121: 'cross' },
      'steal-zen': { 6: 'gong', 8: 'dojo', 47: 'mutter', 66: 'buzz', 79: 'snap', 101: 'yelp', 110: 'thump', 126: 'mutter' },
      letter: { 11: 'rustle', 25: 'page', 40: 'mutter', 66: 'cross', 76: 'rustle', 87: 'thump' },
      bucket: { 14: 'splash', 42: 'splash', 54: 'splash', 66: 'splash', 78: 'splash', 94: 'splash', 114: 'glad' },
      bury: { 8: 'rustle', 30: 'rustle', 56: 'clink', 62: 'thump', 78: 'thump', 90: 'thump', 100: 'mutter' },
      plume: { 14: 'whoosh', 30: 'whoosh', 44: 'whoosh', 58: 'whoosh', 74: 'whoosh', 88: 'mutter' },
      story: { 30: 'page', 50: 'page', 70: 'mutter' },
    },
    /* what he does all day: softer, unless you asked to see it */
    /* while a thing is taken out, and put away again */
    ends: {
      tunes: { first: { 10: 'rustle', 14: 'yelp', 24: 'rustle', 33: 'thump' }, last: { 10: 'thump', 19: 'rustle', 28: 'yelp' } },
      work: { first: { 45: 'tick' }, last: { 19: 'knock' } },
      rush: { first: { 45: 'tick' }, last: { 19: 'knock' } },
      scribe: { first: { 38: 'rustle', 58: 'yelp' }, last: { 24: 'rustle' } },
      read: { first: { 40: 'page' } },
      dig: { first: { 8: 'rustle', 16: 'rustle' }, last: { 5: 'rustle', 12: 'rustle' } },
      mend: { first: { 39: 'pop' } },
      proud: { first: { 9: 'rustle', 33: 'fanfare' }, last: { 24: 'rustle' } },
      ponder: { first: { 8: 'rustle', 25: 'rustle', 42: 'rustle' } },
    },
    soft: {
      types: { 6: 'key', 16: 'key', 26: 'key', 44: 'key', 54: 'key', 72: 'mutter' }, // prettier-ignore
      idle: { 13: 'mutter' },
      sway: { 10: 'rustle', 34: 'rustle', 50: 'rustle', 62: 'rustle' },
      stare: { 26: 'mutter', 50: 'mutter', 72: 'mutter' },
      think: { 11: 'mutter' },
      ponder: { 3: 'tick', 15: 'tick', 27: 'tick', 39: 'tick' },
      work: {
        0: 'knock',
        6: 'knock',
        12: 'knock',
        18: 'knock',
        24: 'knock',
        30: 'knock',
        36: 'knock',
        42: 'knock',
        48: 'knock',
        54: 'knock',
        60: 'knock',
        89: 'thump',
      },
      rush: { 0: 'knock', 8: 'knock', 16: 'knock', 24: 'knock', 32: 'knock', 40: 'knock' },
      scribe: { 2: 'scribble', 20: 'scribble', 38: 'scribble', 80: 'scribble' },
      read: { 16: 'page', 34: 'page', 60: 'rustle', 69: 'munch', 73: 'munch', 77: 'munch', 81: 'munch', 87: 'gulp' },
      dig: { 9: 'rustle', 15: 'rustle', 40: 'whoosh', 57: 'rustle', 63: 'rustle', 78: 'mutter' },
      sleep: { 11: 'snore', 35: 'mutter', 59: 'snore', 83: 'mutter' },
      oneleg: { 23: 'snore', 70: 'snore' },
      sneak: { 11: 'step', 35: 'step' },
      glide: { 5: 'wind' },
      roof: { 26: 'mutter', 74: 'mutter' },
      peek: { 15: 'mutter' },
    },
  };
}
