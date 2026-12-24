/* What Gus sounds like, on an old handheld. Frames are those of the animation itself, see player/sound.js. */
{
  /* He starts low and breaks into the high note, that is the whole trick. The wave is what a beak lets through, and a third
     of the time it drops a little, which makes it rattle. */
  const BEAK = [
    [1150, 380, 1],
    [2150, 500, 0.65],
    [3400, 800, 0.3],
  ];
  const say = (k, at, d, lo, hi, { rasp = 0.94 } = {}) => {
    const up = [
        [0, lo],
        [0.16, lo * 1.05],
        [0.2, hi],
        [0.62, hi * 1.04],
        [1, hi * 0.72],
      ],
      env = [
        [0, 0.55],
        [0.2, 1],
        [0.7, 0.85],
        [1, 0.1],
      ];
    return [
      k.chip(at, d, up, { w: k.throat(hi, BEAK, 0.25), arp: [1, 1, rasp], env, g: 1.2 }),
      k.chip(at, d, up, { duty: 0.125, env, g: 0.25 }),
      k.chip(
        at,
        d,
        [
          [0, 2600],
          [0.2, 5200],
          [1, 3000],
        ],
        { w: 'noise', g: 0.12, env },
      ),
    ];
  };
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  PIXEL_MASCOTS.gus.sounds = {
    hello: 'honk',
    little: 'gosling',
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
      /* his dance number: a tune of our own the way they sounded in 1987, with a bass that jumps octaves and a drum on every beat */
      dancepop: k =>
        k.mix(
          [
            ...k.tune(
              0,
              [
                [69, 16],
                [72, 8],
                [76, 16],
                [74, 8],
                [72, 16],
                [77, 16],
                [76, 8],
                [72, 16],
                [69, 24],
                [67, 8],
                [72, 16],
                [76, 8],
                [79, 24],
                [null, 8],
                [74, 16],
                [71, 8],
                [74, 16],
                [79, 24],
                [84, 36],
              ],
              { duty: 0.25, vib: [6, 0.12], g: 1.1 },
            ),
            ...k.tune(
              0,
              [...[45, 41, 48, 43].flatMap(n => Array.from({ length: 8 }, (_, i) => [n + (i % 2 ? 12 : 0), 8])), [48, 36]],
              { w: k.TRI, g: 1.3 },
            ),
            ...[
              [57, [0, 3, 7]],
              [53, [0, 4, 7]],
              [60, [0, 4, 7]],
              [55, [0, 4, 7]],
            ].flatMap(([n, c], i) =>
              [16, 40].map(f =>
                k.chip((i * 64 + f) / 60, 0.1, 440 * 2 ** ((n + 3) / 12), {
                  duty: 0.125,
                  arp: c.map(s => 2 ** (s / 12)),
                  g: 0.5,
                  env: k.DOWN,
                }),
              ),
            ),
            ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(b =>
              k.chip(
                (b * 32) / 60,
                0.11,
                [
                  [0, 170],
                  [1, 45],
                ],
                { w: k.TRI, g: 1.6, env: k.DOWN },
              ),
            ),
            ...[1, 3, 5, 7].map(b => k.chip((b * 32) / 60, 0.13, 3600, { w: 'noise', g: 0.7, env: k.DOWN })),
            ...[0, 1, 2, 3, 4, 5, 6, 7].map(b => k.chip((b * 32 + 16) / 60, 0.04, 9000, { w: 'noise', g: 0.3, env: k.DOWN })),
          ],
          { loud: 0.7 },
        ),
      honk: k => k.mix(say(k, 0, 0.36, 294, 494), { echo: [0.13, 0.22] }),
      glad: k =>
        k.mix([say(k, 0, 0.15, 349, 554), say(k, 0.19, 0.15, 370, 587), say(k, 0.38, 0.27, 392, 698)], { echo: [0.11, 0.2] }),
      cross: k => k.mix([say(k, 0, 0.3, 262, 415, { rasp: 0.84 }), k.chip(0, 0.3, 3400, { w: 'noise', g: 0.3, env: k.DOWN })]),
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
          { loud: 0.8 },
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
          loud: 1.1,
          echo: [0.17, 0.4],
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
      honk: again([8, 26], 'honk'),
      party: { 6: 'glad', 24: 'honk', 40: 'honk' },
      tantrum: again([1, 17, 33], 'cross'),
      loud: { 22: 'blare', 56: 'blare', 74: 'blare' },
      snap: { 1: 'hiss', 8: 'snap', 18: 'snap', 28: 'snap' },
      knock: again([6, 12, 18], 'knock'),
      wave: { 4: 'mutter' },
      thanks: { 6: 'mutter', 20: 'gosling', 32: 'gosling', 44: 'gosling', 56: 'mutter' },
      proud: { 2: 'fanfare' },
      dance: { 2: 'glad' },
      cheer: { 4: 'glad' },
      hero: { 4: 'fanfare', 24: 'heroic', 56: 'honk' },
      hearts: { 6: 'mutter', 24: 'mutter', 38: 'mutter' },
      nuzzle: { 8: 'mutter', 28: 'glad' },
      ruffle: { 2: 'cross', 14: 'rustle', 26: 'rustle', 38: 'cross' },
      yawn: { 5: 'yawn' },
      flap: again([14, 26], 'flap'),
      sneeze: { 6: 'sneeze', 18: 'flap', 34: 'mutter' },
      puddle: again([4, 28], 'splash'),
      gum: { 14: 'squeak', 30: 'squeak', 46: 'squeak', 60: 'pop', 76: 'cross' },
      call: { 5: 'honk', 16: 'honk', 32: 'gosling', 44: 'gosling', 52: 'gosling' },
      ...Object.fromEntries(
        ['eat', 'eat-corn', 'eat-grass', 'eat-fish'].map(a => [a, { ...again([8, 22, 36], 'munch'), 54: 'gulp' }]),
      ),
      drink: again([28, 54], 'gulp'),
      tummy: { 7: 'tummy' },
      gobble: { 11: 'gulp', 33: 'gulp', 48: 'glad' },
      snatch: { 2: 'hiss', 11: 'snap', 26: 'glad' },
      burn: { 26: 'yelp', 52: 'fire', 68: 'fire', 88: 'honk', 108: 'fire', 124: 'mutter' },
      drag: { 1: 'yelp' },
      shaken: again([1, 25], 'honk'),
      woozy: { 30: 'cross' },
      fall: { 1: 'yelp' },
      land: { 1: 'thump', 28: 'cross' },
      wake: { 4: 'yelp', 18: 'flap', 34: 'mutter' },
      scared: { 1: 'yelp' },
      ko: { 3: 'yelp', 21: 'thump', 31: 'rustle', 46: 'cross' },
      faint: { 4: 'yelp', 16: 'thump', 40: 'mutter' },
      slip: { 1: 'yelp', 14: 'flap', 38: 'thump', 60: 'cross', 84: 'mutter' },
      splat: { 1: 'pane', 4: 'yelp', 14: 'skid' },
      takeoff: { 2: 'flap', 16: 'honk' },
      touchdown: { 1: 'flap', 16: 'thump' },
      jump: { 3: 'hop' },
      leap: { 3: 'hop' },
      ball: { 15: 'knock', 28: 'knock', 40: 'knock', 51: 'knock', 62: 'knock', 74: 'glad' },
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
      stretch: { 8: 'yawn', 25: 'creak', 39: 'flap' },
      give: { 11: 'mutter', 31: 'thump', 48: 'cross' },
      take: { 14: 'snap' },
      hungry: { 26: 'mutter', 50: 'tummy', 72: 'honk' },
      wilt: { 7: 'mutter', 13: 'thump', 34: 'mutter', 60: 'snore', 96: 'honk' },
      beg: { 3: 'clang', 18: 'clang', 24: 'honk', 44: 'clang' },
      full: { 14: 'mutter', 45: 'mutter', 70: 'tummy' },
      crew: { 1: 'gosling', 8: 'honk', 20: 'gosling' },
      teach: { 4: 'honk', 20: 'gosling', 30: 'gosling', 40: 'gosling' },
      window: { 4: 'scrape', 34: 'creak', 63: 'thump', 89: 'glad' },
      boots: { 8: 'hiss', 15: 'snap', 41: 'thump', 57: 'glad' },
      golden: { 8: 'mutter', 25: 'pop', 30: 'choir', 32: 'twinkle', 42: 'fanfare' },
      crate: { 7: 'rustle', 17: 'thump', 20: 'tiptoe', 76: 'pop', 97: 'honk' },
      ballet: { 8: 'musicbox', 86: 'glad' },
      wingman: { 20: 'engine', 21: 'montage', 59: 'whoosh', 72: 'whoosh', 102: 'glad' },
      sling: { 17: 'creak', 38: 'boing', 45: 'yelp', 62: 'whoosh', 76: 'boom', 82: 'crumble' },
      mirror: { 9: 'mutter', 40: 'accordion', 41: 'twinkle', 96: 'honk' },
      knife: { 15: 'saber', 18: 'spy', 98: 'hiss' },
      reeds: { 1: 'rustle', 14: 'rustle', 28: 'mutter', 35: 'glad', 50: 'rustle', 68: 'rustle' },
      flake: { 13: 'twinkle', 42: 'snap' },
      snowgoose: { 12: 'snowtune', 13: 'snow', 31: 'snow', 37: 'thump', 102: 'honk' },
      skate: { 1: 'waltz', 2: 'ice', 32: 'ice' },
      off: { 7: 'yawn', 30: 'thump' },
      getup: { 19: 'mutter', 26: 'flap' },
      selfie: { 7: 'rustle', 26: 'honk', 40: 'rustle', 50: 'camera', 69: 'glad' },
      chase: { 8: 'honk', 20: 'flap', 32: 'honk' },
      father: { 10: 'saber', 31: 'breath', 34: 'march', 60: 'honk', 88: 'wail', 131: 'breath' },
      nils: { 8: 'mutter', 38: 'flap', 50: 'whoosh', 51: 'romance', 118: 'glad', 141: 'thump' },
      roll: { 14: 'dancepop', 97: 'honk' },
      door: { 2: 'tiptoe', 26: 'knock', 40: 'knock', 52: 'crack', 71: 'blare', 113: 'creak' },
      crane: { 8: 'wind', 10: 'dojo', 70: 'yelp', 74: 'whoosh', 77: 'crack', 88: 'thump' },
      ring: { 22: 'twinkle', 38: 'yelp', 64: 'tiptoe', 66: 'hiss', 82: 'mutter', 123: 'clink', 138: 'yelp' },
      flappy: { 6: 'flap', 8: 'arcade', 30: 'flap', 37: 'coin', 55: 'flap', 61: 'coin', 91: 'clang', 97: 'lose', 118: 'thump' },
      singin: { 28: 'ditty', 60: 'glad', 84: 'splash', 100: 'splash', 116: 'splash', 140: 'glad' },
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
        5: 'thump',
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
      'steal-sword': { 30: 'snap', 37: 'saber', 40: 'choir', 75: 'fanfare', 102: 'honk' },
      'steal-magic': { 18: 'rustle', 19: 'magicshow', 43: 'pop', 61: 'rustle', 90: 'drum', 102: 'gosling', 106: 'twinkle' },
      'steal-opera': { 10: 'mutter', 26: 'opera', 70: 'wail', 115: 'clink' },
      'steal-zen': { 6: 'gong', 8: 'dojo', 47: 'mutter', 66: 'buzz', 79: 'snap', 110: 'thump', 118: 'glad' },
      letter: { 11: 'rustle', 25: 'page', 40: 'mutter', 66: 'cross', 76: 'rustle', 87: 'thump' },
      bucket: { 14: 'splash', 30: 'thump', 44: 'splash', 56: 'splash', 68: 'splash', 88: 'splash', 100: 'splash', 114: 'glad' },
      bury: { 15: 'rustle', 28: 'rustle', 40: 'rustle', 49: 'rustle', 58: 'thump', 76: 'thump', 100: 'mutter' },
      plume: { 14: 'whoosh', 30: 'whoosh', 44: 'whoosh', 58: 'whoosh', 74: 'whoosh', 88: 'mutter' },
      story: { 30: 'page', 50: 'page', 70: 'mutter' },
    },
    /* what he does all day: softer, unless you asked to see it */
    soft: {
      flee: { 4: 'step', 16: 'step', 28: 'step', 40: 'step' },
      idle: { 13: 'mutter' },
      sway: { 10: 'rustle', 34: 'rustle', 50: 'rustle', 62: 'rustle' },
      stare: { 26: 'mutter', 50: 'mutter', 72: 'mutter' },
      load: { 3: 'flap', 15: 'flap', 27: 'flap', 39: 'flap' },
      think: { 11: 'mutter' },
      pace: { 9: 'step', 25: 'step', 41: 'step', 57: 'step', 73: 'step' },
      ponder: { 3: 'tick', 15: 'tick', 27: 'tick', 39: 'tick' },
      work: { 3: 'knock', 12: 'knock', 24: 'knock', 36: 'knock', 47: 'knock' },
      rush: { 4: 'knock', 10: 'knock', 22: 'knock', 34: 'knock', 44: 'knock' },
      scribe: { 5: 'scribble', 14: 'scribble', 31: 'scribble', 47: 'scribble' },
      read: { 16: 'page', 33: 'mutter' },
      dig: { 5: 'rustle', 28: 'rustle', 53: 'rustle', 76: 'rustle' },
      sleep: { 11: 'snore', 35: 'mutter', 59: 'snore', 83: 'mutter' },
      oneleg: { 23: 'snore', 70: 'snore' },
      walk: { 8: 'step', 20: 'step', 32: 'step', 44: 'step' },
      run: { 5: 'step', 17: 'step', 29: 'step', 41: 'step' },
      sneak: { 11: 'step', 35: 'step' },
      fly: { 1: 'flap', 25: 'flap' },
      glide: { 5: 'wind' },
      roof: { 26: 'mutter', 74: 'mutter' },
      peek: { 15: 'mutter' },
      carry: { 2: 'step', 18: 'step', 42: 'step' },
    },
  };
}
