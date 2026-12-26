/* What Bruno sounds like: low and in no hurry, on the machine's soft voice. The high notes are the bird's. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const CHEST = [
    [330, 160, 1],
    [820, 260, 0.45],
    [1700, 500, 0.15],
  ];
  const hum = (k, at, d, f, o = {}) => k.chip(at, d, f, { w: k.throat(130, CHEST), env: k.DOWN, ...o });
  const tweet = (k, at, notes, g = 0.4) =>
    notes.map((n, i) =>
      k.chip(
        at + i * 0.085,
        0.06,
        [
          [0, k.note(n)],
          [0.5, k.note(n + 4)],
          [1, k.note(n)],
        ],
        { duty: 0.5, g },
      ),
    );
  PIXEL_MASCOTS.bruno.sounds = {
    hello: 'hello',
    little: 'pup',
    tone: 57,
    sing: (k, n, d) => hum(k, 0, d, k.note(n), { w: k.throat(k.note(n), CHEST), vib: [4, 0.12], env: k.sung(d) }),
    make: {
      pup: k =>
        k.mix(
          [0, 0.14].map(t =>
            k.chip(
              t,
              0.1,
              [
                [0, 520],
                [0.4, 760],
                [1, 560],
              ],
              { w: k.throat(520, CHEST), env: k.DOWN },
            ),
          ),
          { loud: 0.55 },
        ),
      hello: k =>
        k.mix([
          hum(k, 0, 0.13, 147),
          hum(k, 0.15, 0.34, [
            [0, 123],
            [0.3, 131],
            [1, 98],
          ]),
        ]),
      purr: k =>
        k.mix(
          [
            hum(
              k,
              0,
              0.9,
              [
                [0, 87],
                [0.5, 98],
                [1, 82],
              ],
              { arp: [1, 1, 0.5], env: k.SWELL },
            ),
            tweet(k, 0.5, [91, 93], 0.12),
          ],
          { loud: 0.8 },
        ),
      hm: k =>
        k.mix(
          hum(k, 0, 0.22, [
            [0, 110],
            [1, 123],
          ]),
          { loud: 0.8 },
        ),
      yawn: k =>
        k.mix(
          [
            hum(
              k,
              0,
              1,
              [
                [0, 110],
                [0.35, 185],
                [1, 78],
              ],
              { env: k.SWELL },
            ),
            k.chip(
              1.25,
              0.28,
              [
                [0, k.note(88)],
                [0.4, k.note(95)],
                [1, k.note(83)],
              ],
              { duty: 0.5, g: 0.3, env: k.SWELL },
            ),
          ],
          { loud: 0.85 },
        ),
      sneeze: k =>
        k.mix([
          hum(
            k,
            0,
            0.4,
            [
              [0, 110],
              [1, 233],
            ],
            {
              env: [
                [0, 0.1],
                [1, 1],
              ],
            },
          ),
          k.chip(
            0.44,
            0.26,
            [
              [0, 12000],
              [1, 1100],
            ],
            { w: 'noise', env: k.FADE, g: 1.2 },
          ),
          hum(
            k,
            0.44,
            0.16,
            [
              [0, 330],
              [1, 98],
            ],
            { g: 1.2 },
          ),
          tweet(k, 0.85, [93, 91, 93, 88], 0.4),
        ]),
      munch: k =>
        k.mix(
          [0, 0.11, 0.22]
            .map((t, i) => k.chip(t, 0.06, 1500 + 500 * (i % 2), { w: 'noise', env: k.FADE }))
            .concat(hum(k, 0, 0.06, 110)),
          { loud: 0.6 },
        ),
      song: k =>
        k.mix(
          [
            tweet(k, 0, [88, 92, 95]),
            tweet(k, 0.36, [95, 92]),
            k.chip(0.58, 0.24, k.note(97), { duty: 0.5, arp: [1, 1.122], pace: 2, env: k.DOWN, g: 0.4 }),
          ],
          { loud: 0.6, echo: [0.16, 0.25] },
        ),
      tweet: k => k.mix(tweet(k, 0, [91, 93]), { loud: 0.55 }),
      alarm: k => k.mix(tweet(k, 0, [98, 95, 98, 95, 98]), { loud: 0.6 }),
      hiccup: k =>
        k.mix(
          [
            hum(k, 0, 0.07, [
              [0, 165],
              [1, 440],
            ]),
            k.chip(
              0.09,
              0.05,
              [
                [0, 900],
                [1, 1700],
              ],
              { duty: 0.5, g: 0.25 },
            ),
          ],
          { loud: 0.8 },
        ),
      thump: k =>
        k.mix(
          [
            k.chip(
              0,
              0.26,
              [
                [0, 150],
                [1, 33],
              ],
              { w: k.TRI, g: 1.8, env: k.DOWN },
            ),
            k.chip(
              0,
              0.16,
              [
                [0, 1600],
                [1, 300],
              ],
              { w: 'noise', env: k.FADE },
            ),
          ],
          { loud: 1 },
        ),
      sip: k =>
        k.mix(
          k.chip(
            0,
            0.34,
            [
              [0, 1800],
              [1, 4200],
            ],
            { w: 'noise', arp: [1, 0.6], env: k.SWELL },
          ),
          { loud: 0.45 },
        ),
    },
    cues: {
      well: { 9: 'tweet' },
      tunes: { 0: 'groove' },
      nod: { 0: 'groove' },
      trumpet: { 0: 'part' },
      run: { 20: 'tweet' },
      load: { 2: 'patter', 8: 'tweet', 20: 'patter', 32: 'tweet', 40: 'patter' },
      flee: { 5: 'alarm', 17: 'step', 29: 'tweet', 41: 'step' },
      wave: { 2: 'tweet' },
      nuzzle: { 6: 'purr', 26: 'purr' },
      hearts: { 4: 'purr', 22: 'purr', 38: 'purr' },
      peck: { 18: 'tweet', 30: 'hm' },
      giggle: { 2: 'hm', 9: 'alarm', 20: 'thump', 50: 'tweet' },
      sit: { 6: 'thump', 30: 'hm' },
      yawn: { 8: 'yawn', 46: 'tweet' },
      sneeze: { 13: 'sneeze', 28: 'flap', 44: 'flap', 64: 'tweet' },
      chirp: { 1: 'song' },
      hiccup: again([12, 34, 56, 70], 'hiccup'),
      butterfly: { 6: 'tweet', 22: 'flap', 34: 'flap', 70: 'flap', 84: 'hm' },
      ...Object.fromEntries(
        ['eat', 'eat-corn', 'eat-grass', 'eat-yuzu'].map(a => [a, { ...again([10, 30, 50], 'munch'), 78: 'hm' }]),
      ),
      drink: { 14: 'sip', 34: 'slurp', 52: 'sip', 76: 'hm', 90: 'purr' },
      tummy: { 8: 'tummy' },
      full: { 6: 'hm' },
      party: { 4: 'banana', 6: 'song', 40: 'munch' },
      dance: { 1: 'song' },
      proud: { 4: 'fanfare', 28: 'rustle', 44: 'rustle', 64: 'tweet' },
      cheer: { 2: 'song' },
      hero: { 4: 'fanfare', 40: 'tweet', 60: 'hm' },
      thanks: { 8: 'tweet', 22: 'slide', 36: 'slide', 48: 'slide' },
      call: { 4: 'hello', 26: 'pup', 46: 'pup', 66: 'tweet' },
      hey: { 4: 'hello' },
      ask: { 4: 'hm' },
      knock: { 12: 'knock' },
      wake: { 6: 'tweet', 20: 'tweet', 34: 'hm', 48: 'tweet' },
      stretch: { 16: 'yawn', 44: 'creak', 60: 'hm' },
      oops: { 4: 'alarm', 34: 'tweet', 54: 'hm' },
      faint: { 6: 'alarm', 20: 'thump', 40: 'tweet', 60: 'hm' },
      scared: { 1: 'alarm' },
      ko: { 3: 'alarm', 19: 'thump', 40: 'tweet', 58: 'hm' },
      slip: { 1: 'alarm', 32: 'thump', 64: 'hm', 100: 'tweet' },
      drag: { 2: 'tweet' },
      shaken: { 1: 'alarm' },
      woozy: { 6: 'tweet', 26: 'tweet' },
      fall: { 1: 'alarm' },
      land: { 1: 'thump', 26: 'hm' },
      jump: { 7: 'hop', 23: 'thump' },
      leap: { 9: 'hop' },
      ball: { 16: 'knock', 28: 'hop', 40: 'knock', 52: 'hop', 64: 'knock', 76: 'hop', 81: 'thump' },
      coin: { 22: 'tweet', 44: 'coin' },
      grow: { 6: 'levelup', 26: 'squeak', 42: 'hm' },
      preen: { 4: 'rustle', 18: 'rustle', 32: 'rustle', 44: 'rustle', 57: 'tweet' },
      scratch: { 7: 'rustle', 21: 'rustle', 35: 'rustle', 47: 'hm' },
      warmup: { 3: 'hm', 16: 'rustle', 34: 'tweet' },
      dizzy: { 1: 'alarm' },
      sulk: { 24: 'thump', 42: 'hm' },
      carry: { 8: 'hm' },
      give: { 17: 'thump', 37: 'hm' },
      take: { 18: 'hm' },
      hungry: { 26: 'tummy', 60: 'twinkle', 87: 'hm' },
      wilt: { 14: 'thump', 28: 'hm', 50: 'hm', 85: 'tweet' },
      tempted: { 12: 'tummy', 28: 'tweet', 37: 'hm', 66: 'alarm', 95: 'tweet' },
      bowl: { 5: 'clink', 19: 'hm', 40: 'clink' },
      crew: { 2: 'pup', 24: 'pup' },
      teach: { 6: 'pup', 30: 'pup', 36: 'hm', 54: 'pup' },
      bath: { 9: 'splash', 26: 'purr', 40: 'splash', 60: 'bubbles', 88: 'splash', 105: 'purr', 121: 'splash' },
      soak: { 3: 'bubbles', 20: 'bubbles', 39: 'purr', 60: 'bubbles', 80: 'bubbles' },
      yuzus: { 20: 'pop', 21: 'tiptoe', 68: 'pop', 121: 'tweet', 127: 'alarm', 133: 'splash', 150: 'hm' },
      ride: { 21: 'hop', 35: 'hm', 50: 'squeak', 74: 'hop', 86: 'squeak', 98: 'hop' },
      boom: { 8: 'showdown', 32: 'boom', 60: 'crackle', 72: 'crumble', 100: 'hm', 116: 'hm' },
      fine: { 10: 'fire', 26: 'hm', 44: 'crackle', 63: 'sip', 88: 'fire', 110: 'crackle', 122: 'hm', 135: 'tweet' },
      bow: { 6: 'waves', 12: 'romance', 77: 'wind', 116: 'splash' },
      cub: { 11: 'savanna', 60: 'song', 114: 'hm' },
      zen: { 8: 'gong', 12: 'dojo', 66: 'purr', 103: 'bell' },
      wig: { 33: 'romance', 84: 'wind', 101: 'hm' },
      duel: { 5: 'showdown', 36: 'wind', 44: 'creak', 60: 'tick', 100: 'tick', 116: 'pop', 121: 'thump', 158: 'tweet' },
      sub: { 22: 'alarm', 29: 'splash', 48: 'bubbles', 49: 'spy', 80: 'bell', 110: 'bell', 136: 'splash' },
      flake: { 12: 'twinkle', 51: 'sneeze' },
      snowcap: { 24: 'snow', 47: 'snow', 71: 'hm', 88: 'snow', 106: 'tweet', 116: 'snow', 130: 'hm' },
      sled: { 4: 'ice', 28: 'song' },
      off: { 6: 'yawn', 25: 'thump' },
      getup: { 8: 'hm', 27: 'tweet' },
      spa: { 7: 'bubbles', 28: 'bossa', 31: 'purr', 80: 'bubbles', 117: 'tweet' },
      leaf: { 5: 'drip', 22: 'rustle', 50: 'drip', 80: 'drip', 105: 'tweet' },
      stop: { 9: 'drip', 14: 'bossa', 40: 'drip', 70: 'drip', 89: 'engine', 98: 'creak', 153: 'hm' },
      bench: { 16: 'rustle', 20: 'romance', 40: 'munch', 58: 'munch', 90: 'munch', 106: 'rustle', 120: 'hm', 160: 'wind' },
      surf: { 5: 'waves', 30: 'surfrock', 60: 'splash', 84: 'waves', 112: 'alarm', 133: 'splash' },
      mona: { 14: 'accordion', 60: 'hm', 100: 'tweet', 147: 'tweet' },
      balloons: { 20: 'squeak', 38: 'romance', 67: 'song', 103: 'wind', 134: 'pop', 146: 'thump' },
      blocks: { 10: 'arcade', 34: 'thump', 62: 'thump', 90: 'thump', 104: 'levelup', 106: 'arcade' },
      slab: { 16: 'space', 90: 'hm', 112: 'thump', 130: 'tweet', 138: 'thump' },
      cruise: { 1: 'lofi', 2: 'engine', 24: 'horn', 30: 'horn' },
      pullup: { 8: 'montage', 48: 'hm', 60: 'creak', 72: 'creak', 84: 'hm', 96: 'tweet', 120: 'hm', 130: 'fanfare' },
      noodle: { 18: 'accordion', 60: 'slurp', 100: 'slurp', 143: 'hm', 149: 'tweet' },
      ripple: { 16: 'thump', 36: 'thump', 56: 'thump', 57: 'drip', 58: 'tiptoe', 74: 'alarm', 88: 'thump', 130: 'hm' },
      trojan: { 14: 'creak', 56: 'creak', 57: 'march', 72: 'knock', 100: 'tweet', 159: 'song' },
      sphinx: { 10: 'wind', 12: 'desert', 94: 'desert', 148: 'crumble', 157: 'hm' },
      'steal-wire': { 5: 'whoosh', 24: 'knock', 40: 'knock', 56: 'knock', 66: 'tweet' },
      'steal-boulder': { 4: 'yawn', 40: 'crumble', 62: 'thump', 80: 'snore', 108: 'snore', 136: 'thump', 145: 'hm' },
      'steal-spider': { 20: 'temple', 25: 'whoosh', 60: 'creak', 84: 'squeak', 110: 'alarm', 124: 'thump' },
      'steal-ballet': { 6: 'musicbox', 112: 'thump', 120: 'tweet' },
      'steal-caught': { 30: 'drip', 61: 'alarm', 73: 'splash', 84: 'island', 110: 'hm', 122: 'song' },
      story: { 30: 'page', 50: 'page', 70: 'hm' },
      recital: { 18: 'song', 66: 'song' },
      rinse: { 11: 'drip', 24: 'bubbles', 34: 'drip', 44: 'bubbles', 54: 'splash', 88: 'rustle', 100: 'tweet', 114: 'tweet' },
      pond: { 14: 'tweet', 28: 'hop', 42: 'splash', 59: 'bubbles', 76: 'hm', 94: 'hop', 110: 'splash' },
    },
    /* what he does all day: softer, unless you asked to see it */
    /* while a thing is taken out, and put away again */
    ends: {
      tunes: { first: { 3: 'tweet', 17: 'rustle', 24: 'tweet', 44: 'thump' }, last: { 8: 'tweet', 32: 'rustle' } },
      work: { first: { 59: 'tick' }, last: { 13: 'thump' } },
      rush: { first: { 59: 'tick' }, last: { 13: 'thump' } },
      scribe: { first: { 46: 'rustle', 66: 'tweet' }, last: { 22: 'rustle' } },
      read: { first: { 52: 'page' } },
      party: { first: { 9: 'rustle' } },
    },
    soft: {
      types: { 0: 'key', 7: 'key', 14: 'key', 21: 'key', 38: 'thump', 48: 'key', 55: 'key', 62: 'key', 69: 'key', 86: 'thump' }, // prettier-ignore
      idle: { 11: 'hm' },
      sway: { 11: 'tweet', 30: 'step', 45: 'step', 59: 'tweet', 80: 'tweet' },
      stare: { 26: 'hm', 50: 'tweet', 70: 'hm' },
      stalk: { 11: 'munch', 26: 'munch', 50: 'munch', 66: 'munch', 80: 'munch' },
      think: { 11: 'hm' },
      ponder: { 26: 'hm' },
      chew: { 11: 'munch', 24: 'munch', 48: 'munch', 66: 'munch', 80: 'munch' },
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
        60: 'keys',
        84: 'thump',
        92: 'tweet',
      },
      rush: { 4: 'keys', 20: 'keys', 37: 'keys', 47: 'keys' },
      scribe: { 3: 'scribble', 24: 'scribble', 46: 'scribble', 78: 'tweet' },
      read: { 1: 'page', 29: 'page', 50: 'tweet', 62: 'purr' },
      sniff: { 6: 'sip', 24: 'sip', 45: 'sip' },
      dig: { 11: 'rustle', 30: 'rustle', 50: 'rustle', 70: 'rustle', 83: 'tweet' },
      sleep: { 11: 'snore', 35: 'purr', 59: 'snore', 83: 'purr' },
      bathnap: { 23: 'snore', 50: 'bubbles', 72: 'snore' },
      sneak: { 11: 'step', 31: 'step' },
      swim: { 2: 'splash', 26: 'splash' },
      float: { 1: 'bubbles' },
      roof: { 11: 'tweet', 34: 'hm', 52: 'tweet', 70: 'tweet' },
      peek: { 15: 'tweet' },
    },
  };
}
