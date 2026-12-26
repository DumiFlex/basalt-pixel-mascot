/* What Moby sounds like: long, round notes from a big, friendly mouth, and a lot of water. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  /* a round "oo" that opens into an "ah" on the way. What he says sits a little above the notes written here (sung: exactly
     on them) */
  const sing = (
    k,
    at,
    d,
    f,
    {
      env = [
        [0, 0.1],
        [0.25, 1],
        [0.7, 0.85],
        [1, 0],
      ],
      vib = [4, 0.12],
      sung,
    } = {},
  ) => {
    // prettier-ignore
    const up = sung ? 1 : 1.3,
      line = Array.isArray(f) ? f.map(([t, x]) => [t, x * up]) : f * up,
      mid = Array.isArray(f) ? line[line.length >> 1][1] : line,
      oo = k.throat(mid, [[380, 170, 1], [820, 160, 0.25]], 0.7), // prettier-ignore
      ah = k.throat(mid, [[620, 200, 1], [1080, 220, 0.6]], 0.6); // prettier-ignore
    return [
      k.chip(at, d, line, { w: oo, vib, env }),
      k.chip(at, d, line, { w: ah, vib, env: [[0, 0], [0.35, 0.1], [0.65, 0.9], [1, 0]], g: 0.7 }), // prettier-ignore
    ];
  };
  const drop = (k, at, f, g = 1) =>
    k.chip(
      at,
      0.07,
      [
        [0, f],
        [1, f * 2.3],
      ],
      { w: k.TRI, env: k.DOWN, g },
    );
  const FAR = [0.24, 0.18];
  const meal = { 13: 'gulp', 26: 'munch', 38: 'munch' };
  PIXEL_MASCOTS.moby.sounds = {
    hello: 'song',
    little: 'calf',
    tone: 45,
    sing: (k, n, d) => sing(k, 0, d, k.note(n), { vib: [5, 0.15], env: k.sung(d), sung: true }),
    make: {
      calf: k =>
        k.mix(
          [
            sing(
              k,
              0,
              0.14,
              [
                [0, 587],
                [1, 880],
              ],
              { vib: [0, 0] },
            ),
            sing(
              k,
              0.16,
              0.2,
              [
                [0, 784],
                [1, 659],
              ],
              { vib: [0, 0] },
            ),
          ],
          { loud: 0.55, echo: [0.12, 0.2] },
        ),
      song: k =>
        k.mix(
          [
            sing(k, 0, 0.7, [
              [0, 147],
              [0.55, 196],
              [1, 330],
            ]),
            sing(k, 0.62, 1, [
              [0, 330],
              [0.2, 370],
              [0.7, 220],
              [1, 147],
            ]),
          ],
          { echo: FAR },
        ),
      call: k =>
        k.mix(
          [
            sing(k, 0, 0.45, [
              [0, 196],
              [1, 392],
            ]),
            sing(k, 0.5, 0.35, [
              [0, 294],
              [1, 440],
            ]),
          ],
          { echo: FAR },
        ),
      happy: k =>
        k.mix(
          [
            sing(k, 0, 0.15, [
              [0, 294],
              [1, 392],
            ]),
            sing(k, 0.17, 0.15, [
              [0, 330],
              [1, 494],
            ]),
            sing(k, 0.34, 0.34, [
              [0, 392],
              [0.6, 659],
              [1, 587],
            ]),
          ],
          { loud: 0.55, echo: [0.16, 0.3] },
        ),
      hm: k =>
        k.mix(
          sing(k, 0, 0.4, [
            [0, 196],
            [0.5, 247],
            [1, 220],
          ]),
          { loud: 0.7, echo: [0.18, 0.3] },
        ),
      sad: k =>
        k.mix(
          sing(
            k,
            0,
            0.8,
            [
              [0, 294],
              [0.3, 277],
              [1, 139],
            ],
            { vib: [6, 0.5] },
          ),
          { loud: 0.8, echo: FAR },
        ),
      yawn: k =>
        k.mix(
          sing(k, 0, 1.1, [
            [0, 123],
            [0.4, 247],
            [1, 87],
          ]),
          { loud: 0.75, echo: [0.2, 0.25] },
        ),
      yelp: k =>
        k.mix(
          sing(
            k,
            0,
            0.22,
            [
              [0, 330],
              [0.5, 784],
              [1, 494],
            ],
            { vib: [0, 0] },
          ),
          { loud: 0.5, echo: [0.15, 0.25] },
        ),
      /* a ship that means well: three pipes at once, high enough for a small speaker, and one low one under them */
      horn: k => {
        const toot = [[0, 0.35], [0.06, 1], [0.85, 0.9], [1, 0]]; // prettier-ignore
        return k.mix(
          [[98, 0.5], [196, 1], [247, 0.85], [294, 0.85]].map(([f, g]) => // prettier-ignore
            k.chip(0, 1.3, [[0, f * 0.86], [0.07, f], [0.88, f], [1, f * 0.84]], { w: k.throat(f, [[430, 230, 1], [880, 320, 0.75]], 0.35), vib: [5, 0.12], env: toot, g })), // prettier-ignore
          { echo: [0.2, 0.2] },
        );
      },
      spout: k =>
        k.mix(
          [
            k.chip(
              0,
              0.14,
              [
                [0, 900],
                [1, 6000],
              ],
              {
                w: 'noise',
                env: [
                  [0, 0.3],
                  [1, 1],
                ],
              },
            ),
            k.chip(
              0.14,
              0.85,
              [
                [0, 7500],
                [0.5, 10000],
                [1, 3500],
              ],
              {
                w: 'noise',
                g: 0.8,
                env: [
                  [0, 1],
                  [0.6, 0.7],
                  [1, 0],
                ],
              },
            ),
            [0, 1, 2, 3, 4].map(i => drop(k, 0.34 + i * 0.13, 480 + 160 * ((i * 3) % 4), 0.45)),
          ],
          { loud: 0.65 },
        ),
      puff: k =>
        k.mix(
          [
            k.chip(
              0,
              0.3,
              [
                [0, 3000],
                [0.2, 9000],
                [1, 3000],
              ],
              { w: 'noise', env: k.FADE },
            ),
            drop(k, 0.16, 620, 0.4),
          ],
          { loud: 0.6 },
        ),
      bubbles: k =>
        k.mix(
          [0, 0.1, 0.23, 0.31, 0.47].map((t, i) => drop(k, t, 300 + 140 * ((i * 3) % 4), 1 - i * 0.1)),
          { loud: 0.5, echo: [0.17, 0.3] },
        ),
      slap: k =>
        k.mix(
          [
            k.chip(0, 0.05, 11000, { w: 'noise', g: 1.3 }),
            k.chip(
              0,
              0.16,
              [
                [0, 210],
                [1, 60],
              ],
              { w: k.TRI, g: 1.5, env: k.DOWN },
            ),
            k.chip(
              0.04,
              0.22,
              [
                [0, 6000],
                [1, 1800],
              ],
              { w: 'noise', g: 0.6, env: k.FADE },
            ),
          ],
          { loud: 0.9 },
        ),
      sonar: k => k.mix(k.chip(0, 0.4, 1175, { w: k.TRI, env: k.FADE }), { loud: 0.5, echo: [0.42, 0.35] }),
      munch: k =>
        k.mix(
          [0, 0.12].map((t, i) => k.chip(t, 0.07, 1300 - i * 300, { w: 'noise', env: k.FADE })).concat(drop(k, 0.05, 220, 0.5)),
          { loud: 0.6 },
        ),
      sneeze: k =>
        k.mix([
          sing(
            k,
            0,
            0.42,
            [
              [0, 165],
              [1, 392],
            ],
            {
              env: [
                [0, 0.1],
                [1, 1],
              ],
            },
          ),
          k.chip(
            0.48,
            0.5,
            [
              [0, 12000],
              [1, 2500],
            ],
            { w: 'noise', env: k.FADE, g: 1.1 },
          ),
          sing(k, 0.48, 0.16, [
            [0, 659],
            [1, 220],
          ]),
        ]),
      giggle: k =>
        k.mix(
          [0, 1, 2, 3].map(i =>
            sing(
              k,
              i * 0.12,
              0.09,
              [
                [0, 330 - i * 14],
                [1, 494 - i * 20],
              ],
              { vib: [0, 0] },
            ),
          ),
          { loud: 0.8, echo: [0.14, 0.2] },
        ),
      thump: k =>
        k.mix(
          [
            k.chip(
              0,
              0.24,
              [
                [0, 165],
                [1, 38],
              ],
              { w: k.TRI, g: 1.8, env: k.DOWN },
            ),
            k.chip(
              0,
              0.2,
              [
                [0, 5200],
                [1, 900],
              ],
              { w: 'noise', env: k.FADE, g: 0.8 },
            ),
            drop(k, 0.16, 260, 0.5),
          ],
          { loud: 1 },
        ),
    },
    cues: {
      well: { 13: 'slap' },
      tunes: { 0: 'groove' },
      nod: { 0: 'groove' },
      tuba: { 0: 'part' },
      run: { 2: 'waves', 14: 'splash', 26: 'call', 31: 'waves' },
      roll: { 2: 'thump', 25: 'thump' },
      fly: { 9: 'whoosh', 33: 'whoosh' },
      flee: { 2: 'yelp', 14: 'splash', 26: 'yelp', 38: 'splash' },
      song: { 11: 'song', 28: 'bubbles', 53: 'song' },
      spout: { 13: 'spout', 28: 'drip', 42: 'drip' },
      horn: { 9: 'horn' },
      bubbles: { 8: 'bubbles', 24: 'bubbles', 40: 'bubbles', 56: 'pop', 68: 'pop' },
      slap: again([9, 20, 31], 'slap'),
      shower: { 4: 'spout' },
      sonar: { 3: 'sonar' },
      coin: { 6: 'puff', 18: 'spout', 28: 'spout', 40: 'coin' },
      wave: { 2: 'hm' },
      ask: { 4: 'hm' },
      hearts: { 4: 'hm', 20: 'hm', 34: 'hm' },
      nuzzle: { 6: 'hm', 26: 'hm', 40: 'puff' },
      ruffle: { 3: 'giggle', 24: 'giggle', 42: 'giggle' },
      squirt: { 12: 'puff', 32: 'giggle' },
      knock: again([6, 14, 22], 'knock'),
      call: { 3: 'call', 20: 'call', 38: 'calf', 50: 'calf' },
      thanks: { 6: 'happy', 22: 'spout', 40: 'calf', 52: 'calf' },
      party: { 9: 'splash', 14: 'happy', 30: 'splash' },
      dance: { 1: 'happy' },
      proud: { 3: 'fanfare' },
      heropose: { 6: 'fanfare', 32: 'waves', 56: 'happy' },
      smash: { 8: 'hm', 28: 'boom', 34: 'crumble', 64: 'hm' },
      tantrum: { 1: 'sad', 20: 'puff' },
      dizzy: { 2: 'sad' },
      sulk: { 4: 'sad' },
      faint: { 4: 'yelp', 18: 'thump', 34: 'bubbles', 58: 'hm' },
      yawn: { 5: 'yawn', 38: 'bubbles' },
      banana: { 4: 'banana', 6: 'hm' },
      sneeze: { 13: 'sneeze', 24: 'splash', 32: 'splash' },
      gulp: again([11, 35], 'gulp'),
      wake: { 4: 'yelp', 10: 'splash', 17: 'thump', 34: 'hm' },
      stretch: { 10: 'creak', 28: 'creak', 48: 'yawn' },
      drink: { 16: 'gulp', 36: 'gulp', 61: 'puff' },
      tummy: { 8: 'tummy' },
      full: { 6: 'hm', 80: 'splash' },
      ...Object.fromEntries(['eat', 'eat-krill', 'eat-kelp', 'eat-fish', 'eat-sushi', 'eat-cone'].map(a => [a, meal])),
      drag: { 1: 'yelp' },
      shaken: { 1: 'yelp' },
      woozy: { 13: 'bubbles' },
      fall: { 1: 'yelp' },
      land: { 0: 'thump', 26: 'squeak', 42: 'hm' },
      scared: { 1: 'yelp' },
      down: { 1: 'yelp', 16: 'thump' },
      slip: { 1: 'yelp', 15: 'thump', 32: 'slide', 50: 'hm' },
      diving: { 5: 'whoosh', 13: 'yelp' },
      takeoff: { 6: 'whoosh' },
      touchdown: { 10: 'thump' },
      jump: { 7: 'hop', 25: 'splash' },
      grow: { 6: 'levelup', 18: 'squeak', 40: 'happy' },
      ball: { 20: 'knock', 33: 'knock', 46: 'knock', 60: 'knock', 74: 'knock', 88: 'knock', 102: 'happy' },
      balloon: { 10: 'squeak', 28: 'squeak', 44: 'squeak', 60: 'squeak', 76: 'creak', 85: 'yelp', 100: 'pop', 116: 'thump' },
      itch: { 18: 'thump', 30: 'slap', 38: 'slap', 46: 'slap', 54: 'slap', 64: 'happy', 74: 'thump' },
      crab: { 22: 'tick', 36: 'tick', 48: 'tick', 60: 'tick', 70: 'giggle', 99: 'tick' },
      load: { 13: 'bubbles', 34: 'puff' },
      sink: { 8: 'bubbles', 28: 'bubbles', 48: 'bubbles', 62: 'bubbles', 77: 'bubbles' },
      give: { 13: 'puff', 31: 'thump' },
      take: { 11: 'gulp' },
      hungry: { 22: 'tummy', 50: 'twinkle', 66: 'tummy', 87: 'sad' },
      beg: { 24: 'clang', 40: 'hm', 77: 'sad' },
      wilt: { 8: 'squeak', 20: 'sad', 60: 'wind', 76: 'squeak', 93: 'puff' },
      snore: { 9: 'snore', 33: 'puff', 57: 'snore', 80: 'puff', 95: 'puff' },
      duck: { 10: 'squeak', 14: 'shanty', 32: 'waves', 57: 'squeak', 81: 'giggle' },
      boat: { 10: 'waves', 14: 'shanty', 32: 'horn', 73: 'splash', 88: 'giggle' },
      listen: { 14: 'waves', 34: 'hm', 61: 'waves', 87: 'happy' },
      starry: { 18: 'musicbox', 32: 'twinkle', 61: 'hm', 90: 'twinkle' },
      anchored: { 21: 'clang', 42: 'splash', 58: 'thump' },
      rainy: { 24: 'spout', 40: 'drip', 61: 'song', 76: 'drip', 90: 'drip' },
      crew: { 8: 'call', 28: 'calf' },
      teach: { 7: 'spout', 29: 'puff', 42: 'puff', 51: 'puff' },
      dick: { 12: 'shanty', 20: 'waves', 44: 'creak', 62: 'spout', 104: 'splash' },
      ship: { 18: 'creak', 34: 'horn', 60: 'shanty', 64: 'clang', 106: 'bubbles' },
      jonah: { 11: 'knock', 26: 'creak', 48: 'yelp', 77: 'hm', 100: 'pop' },
      petunia: { 4: 'wind', 24: 'slide', 46: 'wind', 76: 'yelp', 93: 'boom', 113: 'aww' },
      leap: { 24: 'spout', 34: 'romance', 74: 'splash', 90: 'happy' },
      birds: { 30: 'squeak', 59: 'squeak', 87: 'creak', 95: 'yelp', 119: 'thump' },
      rainbow: { 20: 'spout', 40: 'twinkle', 44: 'banana', 96: 'happy' },
      caught: { 4: 'yelp', 20: 'island', 50: 'hm', 62: 'splash', 66: 'giggle' },
      orchestra: { 12: 'opera', 51: 'horn', 99: 'fanfare' },
      containers: { 15: 'clang', 30: 'clang', 49: 'thump', 50: 'montage', 71: 'creak', 116: 'crumble', 124: 'yelp' },
      blocks: {
        8: 'arcade',
        18: 'knock',
        30: 'knock',
        42: 'knock',
        54: 'knock',
        66: 'knock',
        78: 'knock',
        112: 'thump',
        117: 'levelup',
      },
      kaiju: { 8: 'monster', 22: 'thump', 30: 'thump', 37: 'horn', 74: 'laser', 82: 'crumble', 90: 'crumble', 97: 'boom' },
      fluent: { 15: 'hm', 40: 'calf', 60: 'calf', 76: 'call', 112: 'calf', 129: 'giggle' },
      letter: { 15: 'boing', 31: 'squeak', 44: 'squeak', 58: 'squeak', 70: 'boing', 84: 'boing', 113: 'pop', 125: 'thump' },
      crane: { 14: 'dojo', 15: 'wind', 73: 'yelp', 80: 'whoosh', 84: 'slap', 122: 'thump' },
      busstop: { 14: 'bossa', 26: 'drip', 60: 'drip', 79: 'engine', 98: 'creak', 108: 'hm' },
      noodle: { 10: 'accordion', 46: 'slurp', 71: 'slurp', 98: 'giggle' },
      dune: {
        2: 'wind',
        4: 'desert',
        13: 'knock',
        21: 'knock',
        29: 'knock',
        37: 'knock',
        45: 'knock',
        53: 'knock',
        61: 'knock',
        69: 'knock',
        77: 'knock',
        80: 'boom',
        86: 'crumble',
        104: 'desert',
        117: 'thump',
        124: 'horn',
        172: 'crumble',
      },
      'steal-wire': { 12: 'slurp', 32: 'slurp', 52: 'slurp', 57: 'munch', 76: 'munch', 88: 'munch', 102: 'happy' },
      'steal-magic': { 18: 'drum', 19: 'magicshow', 60: 'pop', 107: 'twinkle', 120: 'happy' },
      'steal-ballet': { 10: 'musicbox', 114: 'thump', 122: 'giggle' },
      'steal-bow': { 10: 'waves', 20: 'romance', 53: 'creak', 97: 'yelp', 103: 'splash' },
      'steal-chomp': { 8: 'arcade', 10: 'bubbles', 30: 'bubbles', 54: 'bubbles', 68: 'bubbles', 74: 'gulp', 102: 'happy' },
      frozen: { 13: 'spout', 26: 'ice', 42: 'crackle', 73: 'sad', 83: 'crack', 103: 'crumble', 114: 'splash' },
      snowwhale: { 12: 'snow', 13: 'snowtune', 30: 'snow', 50: 'thump', 90: 'happy' },
      skate: { 1: 'waltz', 2: 'ice', 26: 'ice' },
      off: { 1: 'yawn', 22: 'bubbles', 32: 'thump', 46: 'hm' },
      getup: { 5: 'hm', 22: 'thump', 26: 'splash', 37: 'happy' },
      eat: { 13: 'gulp', 26: 'munch', 38: 'munch', 50: 'hm', 60: 'puff' },
      'eat-krill': { 13: 'gulp', 26: 'munch', 38: 'munch', 50: 'gulp', 60: 'puff' },
      'eat-kelp': { 13: 'gulp', 26: 'munch', 38: 'munch', 50: 'slurp', 62: 'puff' },
      'eat-fish': { 13: 'gulp', 26: 'munch', 38: 'munch', 51: 'spout', 69: 'clink' },
      'eat-sushi': { 13: 'gulp', 26: 'munch', 38: 'munch', 50: 'yelp', 60: 'puff' },
      'eat-cone': { 13: 'gulp', 26: 'munch', 38: 'munch', 50: 'slurp', 60: 'happy' },
      story: { 30: 'page', 50: 'page', 70: 'hm' },
      message: { 12: 'pop', 28: 'rustle', 38: 'page', 78: 'hm', 86: 'page', 95: 'rustle', 115: 'pop' },
    },
    /* what he does all day: softer, unless you asked to see it */
    /* while a thing is taken out, and put away again */
    ends: {
      tunes: { first: { 12: 'gulp', 24: 'thump', 25: 'slide', 34: 'bubbles' }, last: { 4: 'bubbles', 10: 'slide', 20: 'gulp' } },
      work: { first: { 47: 'tick' }, last: { 13: 'thump' } },
      rush: { first: { 47: 'tick' }, last: { 13: 'thump' } },
      scribe: { first: { 32: 'puff', 46: 'pop' }, last: { 22: 'gulp', 33: 'puff' } },
      read: { first: { 40: 'page' } },
    },
    soft: {
      types: { 4: 'tick', 14: 'tick', 24: 'tick', 34: 'puff', 44: 'tick', 54: 'tick', 64: 'puff', 70: 'tick' }, // prettier-ignore
      idle: { 15: 'hm' },
      sway: { 18: 'slap', 42: 'slap', 66: 'slap' },
      stare: { 22: 'hm', 70: 'hm' },
      think: { 14: 'bubbles' },
      ponder: { 19: 'bubbles', 46: 'hm' },
      work: {
        0: 'keys',
        6: 'keys',
        12: 'keys',
        18: 'keys',
        24: 'keys',
        30: 'keys',
        36: 'keys',
        42: 'keys',
        48: 'keys',
        54: 'keys',
        77: 'thump',
        82: 'happy',
      },
      rush: { 3: 'keys', 12: 'keys', 24: 'keys', 36: 'keys', 47: 'keys' },
      scribe: { 2: 'scribble', 18: 'scribble', 34: 'scribble', 58: 'spout' },
      read: { 2: 'puff', 16: 'bubbles', 34: 'hm', 78: 'pop' },
      dig: { 10: 'clang', 17: 'clang', 58: 'clang', 65: 'clang', 74: 'hm' },
      sleep: { 27: 'snore', 50: 'bubbles', 75: 'snore' },
      sneak: { 13: 'slide' },
      roof: { 22: 'hm', 70: 'hm' },
      peek: { 19: 'hm', 60: 'hm' },
    },
  };
}
