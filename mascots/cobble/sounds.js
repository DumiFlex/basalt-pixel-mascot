/* What Salty sounds like: a small voice from inside a rock, gravel when he moves, and bright runs for his magic. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const ROCK = [
    [480, 200, 1],
    [1150, 300, 0.6],
    [2400, 500, 0.3],
  ];
  const word = (k, at, d, a, b, o = {}) =>
    k.chip(
      at,
      d,
      [
        [0, a],
        [1, b],
      ],
      { w: k.throat(130, ROCK, 0.4), arp: [1, 1, 0.92], env: k.DOWN, ...o },
    );
  const gravel = (k, at, n, g = 0.3) =>
    Array.from({ length: n }, (_, i) =>
      k.chip(at + i * 0.042, 0.025, [5200, 3100, 6900, 4100][i % 4], { w: 'metal', env: k.FADE, g: g * (1 - i / n / 1.4) }),
    );
  PIXEL_MASCOTS.cobble.sounds = {
    hello: 'hello',
    little: 'pebble',
    tone: 50,
    sing: (k, n, d) =>
      word(k, 0, d, k.note(n), k.note(n), { w: k.throat(k.note(n), ROCK, 0.5), arp: [1], vib: [4, 0.15], env: k.sung(d) }),
    make: {
      pebble: k => k.mix([word(k, 0, 0.07, 330, 440), word(k, 0.1, 0.11, 392, 294), gravel(k, 0.04, 2, 0.3)], { loud: 0.55 }),
      hello: k => k.mix([word(k, 0, 0.13, 98, 117), word(k, 0.16, 0.24, 147, 98), gravel(k, 0.05, 3, 0.15)], { loud: 0.65 }),
      laugh: k =>
        k.mix([0, 1, 2, 3].map(i => [word(k, i * 0.125, 0.08, 165 - i * 8, 117), gravel(k, i * 0.125 + 0.03, 1, 0.2)]).flat(), {
          loud: 0.65,
        }),
      grunt: k => k.mix([word(k, 0, 0.17, 110, 82, { arp: [1, 0.84] }), gravel(k, 0.05, 3, 0.2)], { loud: 0.85 }),
      wah: k => k.mix(word(k, 0, 0.3, 262, 131, { vib: [14, 1.2] }), { loud: 0.85 }),
      yawn: k =>
        k.mix(
          [
            k.chip(
              0,
              0.9,
              [
                [0, 87],
                [0.35, 139],
                [1, 62],
              ],
              { w: k.throat(130, ROCK, 0.4), arp: [1, 1, 0.92], env: k.SWELL },
            ),
            gravel(k, 0.3, 8, 0.1),
          ],
          { loud: 0.75 },
        ),
      thud: k =>
        k.mix(
          [
            k.chip(
              0,
              0.32,
              [
                [0, 175],
                [0.3, 60],
                [1, 30],
              ],
              { w: k.TRI, g: 2, env: k.DOWN },
            ),
            k.chip(
              0,
              0.4,
              [
                [0, 3600],
                [0.2, 1200],
                [1, 260],
              ],
              { w: 'noise', env: k.FADE },
            ),
            gravel(k, 0.2, 7, 0.35),
          ],
          { loud: 1.1 },
        ),
      thump: k =>
        k.mix(
          [
            k.chip(
              0,
              0.16,
              [
                [0, 160],
                [1, 45],
              ],
              { w: k.TRI, g: 1.7, env: k.DOWN },
            ),
            k.chip(0, 0.08, 1500, { w: 'noise', env: k.FADE }),
            gravel(k, 0.06, 4),
          ],
          { loud: 0.9 },
        ),
      magic: k =>
        k.mix(
          [
            k.chip(
              0,
              0.26,
              [
                [0, 196],
                [1, 1568],
              ],
              {
                duty: 0.125,
                arp: [1, 1.5],
                env: [
                  [0, 0.2],
                  [1, 0.8],
                ],
              },
            ),
            [84, 88, 91, 96, 100, 103].map((n, i) => k.chip(0.26 + i * 0.05, 0.1, k.note(n), { duty: 0.5, env: k.FADE, g: 0.7 })),
          ],
          { loud: 0.75, echo: [0.14, 0.35] },
        ),
      gem: k =>
        k.mix(
          [91, 98].map((n, i) => k.chip(i * 0.06, 0.16, k.note(n), { duty: 0.25, env: k.FADE })),
          { loud: 0.55, echo: [0.12, 0.3] },
        ),
      chip: k => k.mix(gravel(k, 0, 6, 0.7), { loud: 0.55 }),
      munch: k => k.mix([gravel(k, 0, 3, 0.8), word(k, 0, 0.05, 98, 82, { g: 0.5 })], { loud: 0.6 }),
      steam: k =>
        k.mix(
          k.chip(
            0,
            0.32,
            [
              [0, 7000],
              [1, 11000],
            ],
            { w: 'noise', env: k.FADE },
          ),
          { loud: 0.5 },
        ),
      sneeze: k =>
        k.mix([
          word(k, 0, 0.36, 87, 196, {
            env: [
              [0, 0.1],
              [1, 0.9],
            ],
          }),
          k.chip(
            0.42,
            0.26,
            [
              [0, 9000],
              [1, 900],
            ],
            { w: 'noise', env: k.FADE, g: 1.1 },
          ),
          word(k, 0.42, 0.13, 262, 110),
          gravel(k, 0.55, 7, 0.4),
        ]),
      rocket: k =>
        k.mix(
          [
            [0, 523],
            [0.12, 659],
            [0.24, 784],
          ]
            .map(([t, f]) => [
              k.chip(
                t,
                0.1,
                [
                  [0, f],
                  [1, f * 2.2],
                ],
                { duty: 0.25, g: 0.6 },
              ),
              k.chip(
                t + 0.1,
                0.2,
                [
                  [0, 9000],
                  [1, 1500],
                ],
                { w: 'noise', env: k.FADE, g: 0.6 },
              ),
            ])
            .flat(),
          { loud: 0.7 },
        ),
      sad: k => k.mix([word(k, 0, 0.2, 147, 131), word(k, 0.24, 0.42, 123, 78, { vib: [7, 0.5] })], { loud: 0.62 }),
      roar: k =>
        k.mix(
          [
            k.chip(
              0,
              0.8,
              [
                [0, 110],
                [0.3, 165],
                [1, 55],
              ],
              { duty: 0.25, arp: [1, 0.75, 1.12], env: k.SWELL },
            ),
            k.chip(
              0.1,
              0.7,
              [
                [0, 900],
                [0.4, 2600],
                [1, 500],
              ],
              { w: 'noise', env: k.SWELL, g: 0.8 },
            ),
          ],
          { loud: 1 },
        ),
    },
    cues: {
      well: { 10: 'rustle' },
      tunes: { 0: 'groove' },
      nod: { 0: 'groove' },
      run: { 34: 'grunt' },
      roll: { 4: 'crumble', 16: 'thump', 24: 'crumble' },
      hello: { 6: 'hello', 24: 'rustle', 40: 'rustle' },
      wave: { 4: 'hello' },
      ask: { 4: 'hello' },
      bow: { 8: 'hello', 32: 'rustle' },
      giggle: { 1: 'laugh', 24: 'laugh' },
      hearts: { 1: 'gem', 12: 'gem', 26: 'gem', 39: 'gem' },
      pop: { 8: 'pop', 25: 'crumble', 36: 'crumble', 44: 'laugh' },
      chip: { 12: 'chip', 34: 'laugh' },
      'steal-wire': { 12: 'gem', 28: 'crackle', 46: 'crackle', 64: 'crackle' },
      cast: { 8: 'magic' },
      twirl: { 4: 'whoosh', 17: 'whoosh', 30: 'whoosh' },
      relight: { 12: 'gem', 27: 'crumble', 35: 'crumble' },
      glow: { 8: 'gem', 18: 'gem', 29: 'gem', 41: 'gem' },
      crystals: { 10: 'gem', 26: 'gem', 49: 'grunt' },
      quantize: { 11: 'thump', 27: 'crumble', 45: 'crumble', 57: 'gem' },
      gauge: { 6: 'gem' },
      bubble: { 10: 'bubbles', 32: 'bubbles', 58: 'pop', 66: 'laugh' },
      slam: { 10: 'grunt', 23: 'thud' },
      land: { 0: 'thump' },
      fall: { 1: 'wah' },
      drag: { 1: 'grunt' },
      shaken: { 1: 'wah' },
      knock: again([1, 13], 'knock'),
      'tap-foot': again([4, 16], 'knock'),
      pushups: { 6: 'grunt', 30: 'grunt' },
      yawn: { 7: 'yawn', 37: 'grunt' },
      stretch: { 8: 'yawn', 21: 'creak', 29: 'creak', 38: 'grunt' },
      wake: { 8: 'wah', 22: 'thump' },
      sneeze: { 5: 'sneeze', 13: 'crackle', 26: 'crackle', 34: 'grunt' },
      grumpy: { 15: 'steam', 39: 'steam' },
      overload: { 10: 'steam', 26: 'crackle', 40: 'steam', 54: 'steam', 68: 'steam' },
      dizzy: { 2: 'sad' },
      cold: { 2: 'sad' },
      eat: again([12, 22, 32], 'munch'),
      stuffed: { 8: 'grunt', 24: 'thump', 42: 'laugh' },
      rumble: { 10: 'tummy', 30: 'tummy', 48: 'sad' },
      coin: { 14: 'rustle', 23: 'rustle', 38: 'coin' },
      fireworks: { 5: 'rocket', 18: 'pop', 33: 'pop', 44: 'laugh' },
      hattoss: { 6: 'hop', 16: 'whoosh', 30: 'grunt' },
      dance: { 2: 'laugh', 3: 'disco' },
      'cheer-all': { 2: 'laugh' },
      hero: { 4: 'fanfare', 27: 'laugh', 40: 'whoosh' },
      scared: { 14: 'wah', 38: 'wah' },
      ko: { 2: 'wah', 20: 'thud', 34: 'crumble', 46: 'grunt' },
      slip: { 1: 'wah', 26: 'thump', 54: 'grunt' },
      leap: { 8: 'hop', 19: 'wah' },
      charge: { 4: 'magic' },
      dragon: { 10: 'magicshow', 40: 'roar' },
      'fish-robbed': { 6: 'sad', 16: 'drip', 29: 'grunt', 44: 'grunt', 60: 'sad' },
      hatslip: { 7: 'hop', 28: 'grunt' },
      firefly: { 7: 'buzz', 34: 'gem' },
      load: { 7: 'crumble', 31: 'crumble' },
      turbo: { 9: 'magic', 33: 'steam' },
      juggle: { 12: 'gem', 30: 'gem' },
      campfire: { 11: 'crackle', 25: 'crackle', 39: 'crackle', 49: 'snore', 60: 'crackle', 76: 'crackle' },
      fly: { 14: 'whoosh' },
      give: { 11: 'thump', 24: 'hello' },
      take: { 12: 'grunt' },
      fishing: { 12: 'whoosh', 36: 'creak', 60: 'drip', 76: 'bubbles', 84: 'creak', 101: 'wah', 120: 'splash' },
      marshmallow: { 4: 'lofi', 10: 'crackle', 22: 'crackle', 46: 'munch', 64: 'crackle', 80: 'crackle' },
      tale: { 12: 'tiptoe', 58: 'roar', 83: 'wah' },
      drink: { 13: 'gulp', 36: 'gulp' },
      call: { 8: 'thump', 20: 'thump', 26: 'whistle', 34: 'pebble' },
      tapcall: { 8: 'knock', 20: 'knock', 34: 'pebble' },
      crew: { 5: 'hello', 30: 'pebble' },
      thanks: { 8: 'hello', 28: 'pebble', 38: 'laugh' },
      cheer: { 8: 'laugh', 28: 'pebble', 42: 'laugh' },
      'fish-bite': { 24: 'drip', 36: 'creak', 60: 'grunt', 76: 'drip', 86: 'laugh', 101: 'splash' },
      'fish-show': { 4: 'laugh' },
      toss: { 12: 'whoosh', 28: 'gem' },
      unwrap: { 5: 'rustle', 17: 'rustle', 31: 'pop', 48: 'laugh' },
      crave: { 12: 'twinkle', 25: 'tummy', 40: 'grunt', 60: 'hello' },
      lowfire: { 9: 'steam', 28: 'sad', 43: 'tummy' },
      plate: { 8: 'clink', 32: 'sad' },
      tempted: { 27: 'gem', 40: 'grunt', 60: 'munch', 66: 'wah' },
      cairn: { 6: 'knock', 20: 'knock', 42: 'knock', 67: 'crumble', 90: 'sad' },
      guitar: { 0: 'part' },
      solo: { 8: 'riff', 40: 'thump' },
      melt: { 24: 'bubbles', 42: 'bubbles', 59: 'bubbles', 74: 'bubbles', 91: 'chip' },
      scarves: { 8: 'magicshow', 10: 'rustle', 40: 'rustle', 80: 'pop', 87: 'laugh' },
      cake: { 13: 'fanfare', 38: 'munch', 52: 'munch', 64: 'laugh' },
      guess: { 26: 'magic', 53: 'bell', 78: 'laugh' },
      pass: { 32: 'roar', 36: 'monster', 50: 'thud', 72: 'crumble', 90: 'steam', 115: 'hello' },
      champ: { 14: 'montage', 51: 'grunt', 61: 'grunt', 92: 'bell', 108: 'fanfare', 126: 'laugh' },
      moai: { 8: 'desert', 9: 'wind', 52: 'thud', 100: 'grunt' },
      sword: { 14: 'grunt', 40: 'grunt', 60: 'grunt', 81: 'saber', 96: 'choir', 128: 'fanfare', 137: 'gem' },
      boulder: { 2: 'temple', 4: 'crumble', 24: 'thump', 37: 'wah' },
      broom: { 20: 'magic', 48: 'ragtime', 78: 'splash', 90: 'splash', 104: 'wah', 115: 'wah' },
      saber: { 9: 'saber', 30: 'dojo', 37: 'saber', 60: 'clang', 118: 'hello' },
      snap: { 14: 'space', 30: 'gem', 45: 'gem', 61: 'pop', 71: 'wind', 109: 'wah' },
      uphill: { 33: 'grunt', 61: 'grunt', 62: 'savanna', 85: 'wah', 101: 'crumble' },
      moonride: { 2: 'twinkle', 3: 'space', 26: 'whoosh' },
      flee: { 2: 'wah', 24: 'thump' },
      getup: { 12: 'grunt', 32: 'chip' },
      flake: { 27: 'gem', 44: 'slurp', 59: 'laugh' },
      snowman: { 5: 'snow', 6: 'snowtune', 46: 'snow', 68: 'thump', 74: 'laugh' },
      snowball: { 8: 'snow', 31: 'whoosh', 57: 'laugh' },
      lights: { 4: 'snowtune', 20: 'tick', 40: 'tick', 46: 'twinkle', 84: 'laugh' },
      carols: { 5: 'lullaby', 36: 'pebble' },
      slide: { 1: 'ice', 27: 'ice' },
      stone: { 11: 'chip', 26: 'thud' },
      lava: { 8: 'chase', 9: 'wah', 12: 'hop', 20: 'hop', 28: 'hop', 54: 'steam', 80: 'bubbles', 108: 'bubbles', 132: 'fire' },
      green: { 38: 'roar', 40: 'monster', 63: 'thump', 112: 'roar', 119: 'wah' },
      rps: { 28: 'knock', 36: 'knock', 42: 'knock', 50: 'tiptoe', 98: 'thud', 110: 'sad', 141: 'grunt' },
      mount: { 18: 'chip', 36: 'chip', 52: 'march', 60: 'thud', 96: 'crumble', 118: 'chip', 141: 'hello' },
      press: { 8: 'tiptoe', 50: 'creak', 60: 'creak', 74: 'crack', 82: 'crumble', 95: 'sad', 120: 'crumble' },
      conduct: { 4: 'toccata', 36: 'pebble' },
    },
    /* what he does all day: softer, unless you asked to see it */
    ends: {
      tunes: { first: { 4: 'rustle', 11: 'thud' }, last: { 2: 'thud', 9: 'rustle' } },
    },
    soft: {
      types: { 2: 'gem', 11: 'gem', 19: 'gem', 27: 'gem', 39: 'gem', 47: 'gem', 55: 'gem', 63: 'gem', 79: 'gem', 87: 'gem' }, // prettier-ignore
      idle: { 12: 'grunt' },
      sway: { 13: 'lullaby' },
      stars: { 12: 'twinkle' },
      think: { 12: 'gem' },
      ponder: { 12: 'grunt' },
      deep: { 22: 'grunt' },
      work: { 3: 'gem', 12: 'gem', 25: 'gem', 36: 'gem', 47: 'gem' },
      scribe: { 6: 'scribble', 14: 'scribble', 32: 'scribble', 47: 'scribble' },
      read: { 12: 'page', 42: 'page' },
      search: { 20: 'grunt' },
      sleep: { 7: 'snore', 31: 'snore' },
      peek: { 12: 'grunt' },
    },
  };
}
