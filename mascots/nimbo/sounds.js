/* What Nimbo sounds like: soft computer beeps on a good day, rain and thunder on a bad one. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const beep = (k, at, d, f, o = {}) => k.chip(at, d, f, { w: k.TRI, env: k.FADE, ...o });
  const plip = (k, at, f, g = 1) =>
    k.chip(
      at,
      0.05,
      [
        [0, f],
        [1, f * 1.9],
      ],
      { w: k.TRI, env: k.DOWN, g },
    );
  const meal = { 39: 'pop', 50: 'data', 88: 'happy' };
  PIXEL_MASCOTS.nimbo.sounds = {
    hello: 'happy',
    little: 'wisp',
    tone: 71,
    sing: (k, n, d) => beep(k, 0, Math.max(d, 0.7), k.note(n + (n < 72 ? 12 : 0))),
    make: {
      wisp: k =>
        k.mix(
          [
            beep(k, 0, 0.07, 1047),
            beep(k, 0.08, 0.12, [
              [0, 1319],
              [1, 1568],
            ]),
          ],
          { loud: 0.5, echo: [0.1, 0.2] },
        ),
      happy: k =>
        k.mix([beep(k, 0, 0.08, 659), beep(k, 0.09, 0.08, 784), beep(k, 0.18, 0.2, 1047)], { loud: 0.55, echo: [0.12, 0.25] }),
      /* he is a cloud: down he comes with one soft puff of air, and then he fills up again. Nothing rings */
      poof: k =>
        k.mix(
          [
            k.chip(0, 0.3, [[0, 5200], [0.3, 2600], [1, 1100]], { w: 'noise', env: [[0, 1], [0.3, 0.55], [1, 0]] }), // prettier-ignore
            k.chip(0, 0.16, [[0, 330], [1, 150]], { w: k.TRI, env: k.FADE, g: 0.9 }), // prettier-ignore
          ],
          { loud: 0.6 },
        ),
      fill: k =>
        k.mix(
          [
            k.chip(0, 0.4, [[0, 1500], [1, 4200]], { w: 'noise', env: k.SWELL, g: 0.6 }), // prettier-ignore
            k.chip(0.02, 0.36, [[0, 170], [1, 330]], { w: k.TRI, env: k.SWELL, g: 0.35 }), // prettier-ignore
          ],
          { loud: 0.34 },
        ),
      /* thrown into the air: short, and over before he is down */
      squeak: k =>
        k.mix(
          [
            k.chip(0, 0.07, [[0, 420], [1, 760]], { w: k.TRI, env: k.DOWN }), // prettier-ignore
            k.chip(0.05, 0.16, [[0, 2200], [0.5, 5200], [1, 2600]], { w: 'noise', env: k.SWELL, g: 0.35 }), // prettier-ignore
          ],
          { loud: 0.45 },
        ),
      hm: k => k.mix([beep(k, 0, 0.09, 523), beep(k, 0.11, 0.13, 587)], { loud: 0.6, echo: [0.12, 0.2] }),
      sad: k =>
        k.mix(
          [
            beep(k, 0, 0.15, 523),
            beep(k, 0.17, 0.15, 440),
            beep(k, 0.34, 0.35, [
              [0, 349],
              [1, 311],
            ]),
          ],
          { loud: 0.65, echo: [0.16, 0.3] },
        ),
      yelp: k =>
        k.mix(
          beep(k, 0, 0.2, [
            [0, 587],
            [0.4, 1319],
            [1, 784],
          ]),
          { loud: 0.7 },
        ),
      yawn: k =>
        k.mix(
          beep(
            k,
            0,
            0.9,
            [
              [0, 294],
              [0.4, 523],
              [1, 196],
            ],
            { env: k.SWELL, vib: [6, 0.4] },
          ),
          { loud: 0.6, echo: [0.2, 0.25] },
        ),
      ping: k => k.mix([beep(k, 0, 0.12, 1319), beep(k, 0.12, 0.35, 1760)], { loud: 0.65, echo: [0.18, 0.3] }),
      error: k =>
        k.mix([k.chip(0, 0.13, 233, { duty: 0.25 }), k.chip(0.16, 0.26, 156, { duty: 0.25, env: k.FADE })], { loud: 0.65 }),
      data: k =>
        k.mix(
          [0, 1, 2, 3, 4, 5, 6].map(i =>
            k.chip(i * 0.06, 0.04, [880, 1175, 988, 1397, 1047, 1568, 1319][i], { duty: 0.25, g: 0.7 }),
          ),
          { loud: 0.5 },
        ),
      rain: k =>
        k.mix(
          [
            k.chip(
              0,
              1.3,
              [
                [0, 6000],
                [0.5, 8000],
                [1, 5000],
              ],
              { w: 'noise', env: k.SWELL, g: 0.5 },
            ),
            ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => plip(k, 0.1 + i * 0.13, 700 + 210 * ((i * 3) % 5), 0.5)),
          ],
          { loud: 0.5 },
        ),
      thunder: k =>
        k.mix(
          [
            k.chip(0, 0.08, 12000, { w: 'noise', g: 1.3 }),
            k.chip(
              0.04,
              1.1,
              [
                [0, 2400],
                [0.2, 900],
                [1, 260],
              ],
              { w: 'noise', env: k.FADE, g: 1.2 },
            ),
            k.chip(
              0.04,
              0.7,
              [
                [0, 110],
                [1, 38],
              ],
              { w: k.TRI, g: 1.3, env: k.FADE },
            ),
          ],
          { loud: 0.95, echo: [0.22, 0.3] },
        ),
      zap: k =>
        k.mix(
          k.chip(
            0,
            0.2,
            [
              [0, 1800],
              [0.3, 400],
              [0.5, 1500],
              [1, 200],
            ],
            { duty: 0.125, vib: [40, 3], env: k.FADE },
          ),
          { loud: 0.6 },
        ),
      modem: k =>
        k.mix(
          [
            k.chip(0, 0.35, 350, { duty: 0.5, g: 0.5 }),
            k.chip(0, 0.35, 440, { duty: 0.5, g: 0.5 }),
            ...[0, 1, 2, 3, 4].map(i => k.chip(0.42 + i * 0.09, 0.07, [697, 852, 1209, 770, 1336][i], { duty: 0.5, g: 0.7 })),
            k.chip(1, 0.4, 2100, { w: k.TRI }),
            k.chip(
              1.42,
              0.3,
              [
                [0, 1200],
                [0.5, 2400],
                [1, 1200],
              ],
              { w: k.TRI, vib: [22, 4] },
            ),
            k.chip(1.75, 0.8, 3400, { w: 'noise', g: 0.6, env: k.FADE }),
          ],
          { loud: 0.5 },
        ),
    },
    cues: {
      well: { 8: 'ping' },
      tunes: { 0: 'groove' },
      nod: { 0: 'groove' },
      run: { 20: 'data' },
      flee: { 2: 'yelp', 14: 'whoosh', 26: 'yelp', 38: 'whoosh' },
      story: { 6: 'page', 25: 'page', 49: 'page', 60: 'happy', 73: 'page' },
      recall: { 20: 'zap', 34: 'arcade', 60: 'ping', 84: 'ping', 108: 'happy' },
      strawberry: { 28: 'pop', 71: 'happy', 114: 'ping', 130: 'ping', 146: 'ping', 177: 'happy' },
      goblins: { 13: 'hm', 47: 'boing', 89: 'boing', 130: 'boing', 145: 'hm', 181: 'yelp' },
      chart: { 35: 'pop', 45: 'pop', 55: 'pop', 89: 'fanfare', 130: 'slide' },
      wave: { 2: 'hm' },
      ask: { 4: 'hm' },
      hearts: { 4: 'hm', 16: 'ping', 36: 'ping' },
      nuzzle: { 6: 'hm', 26: 'hm' },
      ruffle: { 3: 'happy', 18: 'happy', 36: 'happy' },
      touch: { 2: 'ping', 15: 'ping', 24: 'ping', 40: 'ping' },
      ping: { 4: 'ping' },
      thunder: { 15: 'thunder' },
      knock: { 8: 'knock', 14: 'knock', 20: 'knock' },
      call: { 9: 'pop', 31: 'pop', 48: 'wisp', 60: 'wisp' },
      thanks: { 6: 'happy', 20: 'wisp', 34: 'wisp', 48: 'wisp' },
      party: { 4: 'hop', 10: 'happy', 17: 'thump', 26: 'hop', 39: 'thump', 50: 'happy' },
      dance: { 1: 'data' },
      proud: { 3: 'fanfare', 30: 'fire', 50: 'fire' },
      heropose: { 3: 'wind', 26: 'thunder', 34: 'fanfare' },
      keys: { 0: 'part' },
      tick: { 12: 'ping', 28: 'tick', 42: 'happy' },
      drizzle: { 20: 'rain', 41: 'rain', 80: 'hm' },
      rainon: { 14: 'rain', 33: 'rain', 58: 'happy' },
      sulk: { 2: 'rain' },
      tantrum: { 1: 'thunder' },
      storm: { 20: 'thunder', 40: 'rain', 62: 'thunder', 84: 'rain' },
      spark: { 16: 'zap', 34: 'zap', 50: 'zap', 66: 'zap' },
      'steal-wire': { 20: 'zap', 36: 'zap', 52: 'zap', 66: 'happy' },
      zap: { 12: 'zap', 30: 'happy' },
      signal: { 12: 'data', 34: 'data', 50: 'error', 66: 'ping', 92: 'happy' },
      lowbatt: { 26: 'error', 42: 'sad', 63: 'zap', 96: 'zap', 108: 'happy' },
      emoji: { 11: 'data', 29: 'ping', 47: 'ping', 65: 'ping', 83: 'ping', 101: 'happy' },
      error: { 7: 'error', 23: 'error', 50: 'data', 66: 'hm' },
      dizzy: { 2: 'sad' },
      faint: { 4: 'yelp', 18: 'thump', 36: 'wind' },
      search: { 3: 'data' },
      load: { 3: 'data' },
      yawn: { 5: 'yawn', 38: 'wind' },
      sneeze: { 19: 'pop', 21: 'wind', 34: 'thunder' },
      wake: { 4: 'yelp', 17: 'thump', 34: 'hm' },
      stretch: { 10: 'yawn', 28: 'creak', 48: 'wind' },
      tummy: { 8: 'tummy' },
      full: { 6: 'hm' },
      drink: { 20: 'gulp', 38: 'gulp', 52: 'gulp', 68: 'happy' },
      ...Object.fromEntries(['eat', 'eat-battery', 'eat-drop', 'eat-donut', 'eat-jar', 'eat-cone'].map(a => [a, meal])),
      drag: { 1: 'yelp' },
      shaken: { 1: 'yelp' },
      fall: { 1: 'yelp' },
      land: { 0: 'poof', 18: 'fill' },
      scared: { 1: 'yelp', 14: 'tick', 26: 'tick' },
      down: { 1: 'yelp', 16: 'poof' },
      slip: { 1: 'yelp', 22: 'poof', 38: 'fill' },
      diving: { 5: 'whoosh', 20: 'thump' },
      takeoff: { 6: 'whoosh' },
      touchdown: { 14: 'poof' },
      jump: { 7: 'hop', 25: 'poof' },
      grow: { 6: 'levelup', 18: 'wind', 46: 'happy' },
      coin: { 18: 'rain', 30: 'rain', 40: 'coin' },
      game: { 24: 'data', 25: 'arcade', 96: 'levelup' },
      charge: { 25: 'zap', 40: 'data', 56: 'data', 70: 'data', 82: 'happy', 100: 'ping' },
      cutoff: { 13: 'zap', 30: 'error', 36: 'powerdown', 62: 'startup' },
      pour: { 1: 'rain' },
      'eat-cable': { 25: 'zap', 40: 'data', 56: 'data', 70: 'data', 82: 'happy', 100: 'ping' },
      photo: { 10: 'hm', 24: 'tick', 31: 'tick', 39: 'camera', 58: 'whoosh', 74: 'rustle', 104: 'happy' },
      garden: { 16: 'hm', 34: 'rain', 35: 'island', 62: 'rain', 112: 'twinkle' },
      shelter: { 18: 'whoosh', 32: 'rain', 33: 'lofi', 49: 'rain', 66: 'rain', 100: 'hm' },
      dialup: { 20: 'modem', 46: 'data', 80: 'modem', 122: 'data', 137: 'yelp', 145: 'error', 164: 'hm' },
      bsod: { 14: 'error', 60: 'data', 61: 'bossa', 76: 'data', 125: 'hm', 150: 'happy' },
      zeus: { 4: 'creak', 10: 'choir', 30: 'wind', 60: 'thunder', 86: 'thunder', 106: 'happy' },
      kite: { 20: 'wind', 22: 'tiptoe', 48: 'wind', 85: 'thunder', 102: 'happy', 132: 'zap', 152: 'happy' },
      clocktower: { 20: 'tick', 44: 'tick', 45: 'chase', 68: 'tick', 96: 'thunder', 117: 'happy', 138: 'zap', 160: 'happy' },
      captcha: {
        20: 'data',
        53: 'tick',
        66: 'data',
        80: 'tick',
        84: 'tiptoe',
        107: 'tick',
        124: 'tick',
        135: 'ping',
        148: 'happy',
        178: 'happy',
      },
      snake: { 16: 'arcade', 78: 'arcade', 130: 'error', 135: 'yelp' },
      hal: { 12: 'space', 40: 'hm', 60: 'buzz', 84: 'hm', 120: 'error', 130: 'sad', 156: 'slide' },
      twister: { 30: 'whoosh', 32: 'chase', 60: 'moo', 74: 'whoosh', 78: 'chase', 100: 'whoosh', 122: 'whoosh', 144: 'moo' },
      'steal-rain': { 26: 'rain', 60: 'rain', 94: 'rain', 130: 'thunder', 144: 'happy' },
      'steal-singin': { 24: 'rain', 40: 'ditty', 96: 'splash', 112: 'rain', 134: 'splash', 150: 'happy' },
      'steal-runner': { 31: 'hm', 60: 'arcade', 94: 'ping', 113: 'happy' },
      'steal-rainbow': { 24: 'data', 50: 'banana', 104: 'yelp' },
      woozy: { 8: 'sad' },
      give: { 11: 'hm', 33: 'thump' },
      take: { 7: 'pop' },
      hungry: { 22: 'tummy', 48: 'twinkle', 70: 'sad' },
      getup: { 5: 'hm', 24: 'thump', 32: 'happy' },
      off: { 3: 'error', 9: 'slide' },
      skate: { 2: 'ice', 26: 'ice' },
      fluff: { 18: 'whoosh', 39: 'whoosh', 46: 'pop' },
      bow: { 11: 'rain', 25: 'twinkle', 26: 'musicbox', 83: 'happy' },
      zip: { 10: 'slurp', 22: 'slurp', 34: 'slurp', 67: 'rustle', 76: 'rustle', 85: 'rustle' },
      snore: { 4: 'musicbox', 11: 'snore', 59: 'snore', 72: 'hm' },
      cables: { 9: 'zap', 33: 'zap', 58: 'ping' },
      roll: { 3: 'boing', 30: 'boing' },
      fly: { 2: 'wind', 24: 'wind' },
      beg: { 9: 'error', 41: 'sad' },
      fade: { 10: 'sad', 31: 'slide', 64: 'wind', 76: 'wind', 88: 'ping', 95: 'happy' },
      ball: { 19: 'whoosh', 32: 'knock', 48: 'whoosh', 64: 'knock', 88: 'happy' },
      breeze: { 14: 'wind', 44: 'wind', 60: 'wind', 76: 'happy', 92: 'wind' },
      throw: { 17: 'rustle', 33: 'whoosh', 58: 'happy', 72: 'whoosh', 94: 'ping' },
      crew: { 4: 'hm', 28: 'wisp' },
      teach: { 10: 'rain', 30: 'wisp', 54: 'wisp', 78: 'wisp' },
      clip: { 16: 'boing', 20: 'bossa', 26: 'hm', 50: 'ping', 98: 'error', 114: 'zap', 146: 'boing' },
      thumbs: {
        6: 'fire',
        33: 'clang',
        40: 'march',
        64: 'fire',
        80: 'drum',
        106: 'march',
        110: 'bubbles',
        146: 'bubbles',
        161: 'ping',
      },
      kinto: { 10: 'whistle', 14: 'hop', 29: 'boing', 40: 'romance', 42: 'whoosh', 99: 'happy', 137: 'wind' },
      weather: { 10: 'news', 11: 'data', 50: 'rain', 90: 'thunder', 109: 'happy', 112: 'news' },
      poppins: { 12: 'wind', 60: 'romance', 81: 'whoosh', 116: 'happy' },
      sheep: { 14: 'musicbox', 62: 'baa', 107: 'error', 147: 'hm', 168: 'yelp' },
      shapes: { 12: 'bossa', 14: 'pop', 60: 'pop', 99: 'pop', 102: 'bossa', 142: 'happy', 174: 'pop' },
      hamster: { 23: 'creak', 24: 'ragtime', 60: 'creak', 82: 'data', 107: 'creak', 108: 'ragtime', 166: 'error' },
      starry: { 14: 'musicbox', 60: 'wind', 106: 'twinkle', 107: 'musicbox', 152: 'hm' },
      snowfall: { 13: 'hm', 38: 'snowtune', 39: 'snow', 90: 'twinkle', 111: 'snowtune', 147: 'happy' },
      angel: { 11: 'whoosh', 23: 'wind', 40: 'twinkle', 60: 'twinkle', 61: 'choir', 102: 'bell', 115: 'happy', 146: 'ping' },
      eat: { 39: 'pop', 50: 'data', 70: 'pop', 88: 'happy' },
      'eat-battery': { 39: 'pop', 50: 'data', 70: 'zap', 88: 'happy' },
      'eat-drop': { 39: 'pop', 50: 'data', 70: 'gulp', 88: 'happy' },
      'eat-donut': { 39: 'pop', 50: 'data', 70: 'pop', 88: 'happy' },
      'eat-jar': { 39: 'pop', 50: 'data', 70: 'thunder', 88: 'happy' },
      'eat-cone': { 39: 'pop', 50: 'data', 70: 'slurp', 88: 'happy' },
    },
    /* what he does all day: softer, unless you asked to see it */
    /* while a thing is taken out, and put away again */
    ends: {
      tunes: { first: { 5: 'tick', 9: 'fill' }, last: { 8: 'data', 13: 'tick' } },
      read: { first: { 40: 'page' } },
      zip: { first: { 12: 'rustle', 18: 'rustle', 24: 'rustle' } },
    },
    soft: {
      types: { 9: 'drip', 16: 'drip', 23: 'drip', 30: 'drip', 43: 'drip', 50: 'drip', 57: 'drip', 64: 'drip', 71: 'drip', 85: 'drip', 92: 'drip' }, // prettier-ignore
      idle: { 3: 'hm' },
      sway: { 28: 'hm', 70: 'wind' },
      stare: { 29: 'hm', 52: 'data', 74: 'hm' },
      read: { 20: 'page', 44: 'page', 62: 'ping' },
      sneak: { 12: 'step', 36: 'step' },
      roof: { 22: 'hm' },
      peek: { 15: 'hm' },
      hover: { 19: 'wind', 60: 'wind' },
      think: { 3: 'data', 31: 'data' },
      ponder: { 12: 'tick', 22: 'tick', 36: 'tick', 51: 'tick', 62: 'tick' },
      work: {
        0: 'keys',
        8: 'keys',
        16: 'keys',
        24: 'keys',
        32: 'keys',
        40: 'keys',
        48: 'keys',
        56: 'keys',
        64: 'keys',
        84: 'zap',
      },
      rush: { 4: 'keys', 14: 'keys', 24: 'keys', 36: 'keys', 44: 'keys' },
      scribe: {
        3: 'scribble',
        13: 'scribble',
        25: 'scribble',
        36: 'scribble',
        47: 'scribble',
        58: 'scribble',
        69: 'scribble',
        80: 'scribble',
        91: 'scribble',
      },
      sleep: { 24: 'snore', 48: 'hm', 72: 'snore' },
    },
  };
}
