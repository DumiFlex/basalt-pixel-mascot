/* What Nimbo sounds like: soft computer beeps on a good day, rain and thunder on a bad one. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const beep = (k, at, d, f, o = {}) => k.chip(at, d, f, { w: k.TRI, env: k.FADE, ...o });
  const plip = (k, at, f, g = 1) => k.chip(at, .05, [[0, f], [1, f * 1.9]], { w: k.TRI, env: k.DOWN, g });
  const meal = { 28: 'pop', 50: 'data', 88: 'happy' };
  PIXEL_MASCOTS.nimbo.sounds = {
    hello: 'happy',
    little: 'wisp',
    make: {
      wisp: k => k.mix([beep(k, 0, .07, 1047), beep(k, .08, .12, [[0, 1319], [1, 1568]])], { loud: .5, echo: [.1, .2] }),
      happy: k => k.mix([beep(k, 0, .08, 659), beep(k, .09, .08, 784), beep(k, .18, .2, 1047)], { loud: .7, echo: [.12, .25] }),
      hm: k => k.mix([beep(k, 0, .09, 523), beep(k, .11, .13, 587)], { loud: .6, echo: [.12, .2] }),
      sad: k => k.mix([beep(k, 0, .15, 523), beep(k, .17, .15, 440), beep(k, .34, .35, [[0, 349], [1, 311]])], { loud: .65, echo: [.16, .3] }),
      yelp: k => k.mix(beep(k, 0, .2, [[0, 587], [.4, 1319], [1, 784]]), { loud: .7 }),
      yawn: k => k.mix(beep(k, 0, .9, [[0, 294], [.4, 523], [1, 196]], { env: k.SWELL, vib: [6, .4] }), { loud: .6, echo: [.2, .25] }),
      ping: k => k.mix([beep(k, 0, .12, 1319), beep(k, .12, .35, 1760)], { loud: .65, echo: [.18, .3] }),
      error: k => k.mix([k.chip(0, .13, 233, { duty: .25 }), k.chip(.16, .26, 156, { duty: .25, env: k.FADE })], { loud: .65 }),
      data: k => k.mix([0, 1, 2, 3, 4, 5, 6].map(i => k.chip(i * .06, .04, [880, 1175, 988, 1397, 1047, 1568, 1319][i], { duty: .25, g: .7 })), { loud: .5 }),
      rain: k => k.mix([k.chip(0, 1.3, [[0, 6000], [.5, 8000], [1, 5000]], { w: 'noise', env: k.SWELL, g: .5 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => plip(k, .1 + i * .13, 700 + 210 * ((i * 3) % 5), .5))], { loud: .5 }),
      thunder: k => k.mix([k.chip(0, .08, 12000, { w: 'noise', g: 1.3 }), k.chip(.04, 1.1, [[0, 2400], [.2, 900], [1, 260]], { w: 'noise', env: k.FADE, g: 1.2 }), k.chip(.04, .7, [[0, 110], [1, 38]], { w: k.TRI, g: 1.3, env: k.FADE })], { loud: .95, echo: [.22, .3] }),
      zap: k => k.mix(k.chip(0, .2, [[0, 1800], [.3, 400], [.5, 1500], [1, 200]], { duty: .125, vib: [40, 3], env: k.FADE }), { loud: .6 }),
      modem: k => k.mix([k.chip(0, .35, 350, { duty: .5, g: .5 }), k.chip(0, .35, 440, { duty: .5, g: .5 }), ...[0, 1, 2, 3, 4].map(i => k.chip(.42 + i * .09, .07, [697, 852, 1209, 770, 1336][i], { duty: .5, g: .7 })), k.chip(1, .4, 2100, { w: k.TRI }), k.chip(1.42, .3, [[0, 1200], [.5, 2400], [1, 1200]], { w: k.TRI, vib: [22, 4] }), k.chip(1.75, .8, 3400, { w: 'noise', g: .6, env: k.FADE })], { loud: .5 }),
    },
    cues: {
      wave: { 2: 'hm' }, ask: { 4: 'hm' }, hearts: { 4: 'hm' }, nuzzle: { 6: 'hm' }, ruffle: { 3: 'happy' }, touch: { 2: 'ping' }, ping: { 4: 'ping' }, thunder: { 15: 'thunder' }, knock: again([6, 14, 22], 'knock'), call: { 9: 'pop', 31: 'pop' }, thanks: { 6: 'happy' }, party: { 7: 'happy' }, dance: { 1: 'data' }, proud: { 3: 'fanfare' }, heropose: { 6: 'fanfare' }, tick: { 12: 'ping' },
      drizzle: { 20: 'rain' }, rainon: { 14: 'rain' }, sulk: { 2: 'rain' }, tantrum: { 1: 'thunder' }, storm: { 20: 'thunder', 62: 'thunder' }, spark: { 16: 'zap' }, zap: { 12: 'zap' }, signal: { 66: 'ping' }, lowbatt: { 26: 'error', 63: 'zap' }, emoji: { 11: 'data' }, error: { 7: 'error', 23: 'error' }, dizzy: { 2: 'sad' }, faint: { 4: 'yelp', 18: 'thump' }, search: { 3: 'data' }, load: { 3: 'data' },
      yawn: { 5: 'yawn' }, sneeze: { 13: 'pop' }, wake: { 4: 'yelp', 17: 'thump' }, stretch: { 10: 'yawn' }, tummy: { 8: 'tummy' }, full: { 6: 'hm' }, drink: { 20: 'gulp', 38: 'gulp' }, ...Object.fromEntries(['eat', 'eat-battery', 'eat-drop', 'eat-donut', 'eat-jar', 'eat-cone'].map(a => [a, meal])),
      drag: { 1: 'yelp' }, shaken: { 1: 'yelp' }, fall: { 1: 'yelp' }, land: { 0: 'thump' }, scared: { 1: 'yelp' }, down: { 1: 'yelp', 16: 'thump' }, slip: { 1: 'yelp', 22: 'thump' }, diving: { 5: 'whoosh' }, takeoff: { 6: 'whoosh' }, touchdown: { 14: 'thump' }, jump: { 3: 'hop' }, grow: { 6: 'levelup' }, coin: { 40: 'coin' }, game: { 24: 'data', 96: 'levelup' }, charge: { 25: 'zap', 82: 'happy' }, cutoff: { 1: 'zap', 22: 'error', 62: 'ping' }, pour: { 1: 'rain' }, 'eat-cable': { 25: 'zap', 82: 'happy' }, photo: { 10: 'hm', 39: 'camera' }, garden: { 34: 'rain' }, shelter: { 32: 'rain' },
      dialup: { 20: 'modem', 137: 'yelp', 145: 'error' }, bsod: { 14: 'error', 60: 'data', 125: 'hm', 150: 'happy' }, zeus: { 30: 'wind', 86: 'thunder', 106: 'happy' }, kite: { 20: 'wind', 85: 'thunder', 102: 'happy' }, clocktower: { 20: 'tick', 44: 'tick', 68: 'tick', 96: 'thunder', 117: 'happy' }, captcha: { 20: 'data', 80: 'tick', 135: 'ping', 148: 'happy' }, snake: { 20: 'bleeps', 50: 'bleeps', 130: 'error', 135: 'yelp' }, buffer: { 21: 'error' }, hal: { 40: 'hm', 60: 'buzz', 84: 'hm', 120: 'error' }, twister: { 30: 'whoosh', 60: 'moo', 100: 'whoosh' }, 'steal-rain': { 26: 'rain' }, 'steal-singin': { 24: 'rain', 40: 'ditty', 150: 'happy' }, 'steal-runner': { 31: 'hm', 60: 'bleeps', 94: 'ping', 113: 'happy' }, 'steal-rainbow': { 24: 'data', 60: 'riff', 104: 'yelp' },
      woozy: { 8: 'sad' }, give: { 11: 'hm', 33: 'thump' }, take: { 7: 'pop' }, hungry: { 22: 'tummy', 70: 'sad' }, getup: { 5: 'hm', 20: 'happy' }, off: { 3: 'error', 9: 'slide' }, skate: { 2: 'ice', 26: 'ice' },
      fluff: { 18: 'whoosh', 39: 'whoosh', 46: 'pop' }, bow: { 11: 'rain', 25: 'twinkle', 83: 'happy' }, zip: { 5: 'slurp', 27: 'slurp' }, snore: { 11: 'snore', 59: 'snore', 72: 'hm' },
      cables: { 4: 'tick', 14: 'zap', 38: 'tick', 59: 'ping' }, roll: { 3: 'boing', 30: 'boing' }, fly: { 2: 'wind', 24: 'wind' }, beg: { 9: 'error', 41: 'sad' }, fade: { 10: 'sad', 31: 'slide', 88: 'ping', 95: 'happy' },
      ball: { 19: 'whoosh', 32: 'knock', 48: 'whoosh', 64: 'knock', 88: 'happy' }, breeze: { 14: 'wind', 44: 'wind', 76: 'happy' }, throw: { 17: 'rustle', 33: 'whoosh', 58: 'happy' }, crew: { 4: 'hm', 28: 'wisp' },
      teach: { 10: 'rain', 30: 'wisp', 54: 'wisp', 78: 'wisp' }, clip: { 10: 'boing', 26: 'hm', 50: 'ping', 98: 'error', 114: 'zap', 146: 'boing' }, thumbs: { 6: 'fire', 33: 'clang', 80: 'drum', 146: 'bubbles', 161: 'ping' },
      castle: { 10: 'wind', 45: 'thunder', 90: 'twinkle', 130: 'heroic' }, kinto: { 10: 'whistle', 42: 'whoosh', 75: 'hop', 99: 'happy', 137: 'wind' }, weather: { 11: 'data', 50: 'rain', 90: 'thunder', 109: 'happy' },
      poppins: { 12: 'wind', 81: 'whoosh', 95: 'waltz', 116: 'happy' }, daffodils: { 15: 'wind', 66: 'happy', 90: 'lullaby', 152: 'hm' }, sheep: { 20: 'hop', 40: 'hop', 62: 'baa', 107: 'error', 147: 'hm', 168: 'yelp' },
      shapes: { 14: 'pop', 60: 'pop', 99: 'pop', 142: 'happy', 174: 'pop' }, hamster: { 23: 'creak', 60: 'squeak', 82: 'data', 107: 'squeak', 166: 'error' }, starry: { 14: 'strings', 60: 'wind', 106: 'twinkle', 152: 'hm' },
      snowfall: { 13: 'hm', 39: 'snow', 90: 'twinkle', 147: 'happy' }, angel: { 11: 'organ', 60: 'twinkle', 102: 'bell', 115: 'happy' },
    },
    /* what he does all day: only heard when you asked to see it */
    soft: {
      idle: { 3: 'hm' }, sway: { 28: 'hm' }, stare: { 29: 'hm' }, pace: { 8: 'step', 24: 'step', 40: 'step' }, read: { 5: 'page', 33: 'hm' }, walk: { 4: 'step', 20: 'step', 36: 'step' }, run: { 8: 'step', 24: 'step', 40: 'step' },
      flee: { 2: 'whoosh', 26: 'whoosh' }, sneak: { 12: 'step', 36: 'step' }, roof: { 22: 'hm' }, peek: { 15: 'hm' }, carry: { 4: 'step', 20: 'step', 36: 'step' }, hover: { 19: 'wind' }, think: { 3: 'data', 31: 'data' },
      ponder: { 22: 'tick', 51: 'tick' }, work: { 8: 'keys', 32: 'keys' }, rush: { 4: 'keys', 24: 'keys', 44: 'keys' }, scribe: { 13: 'scribble', 36: 'scribble' }, sleep: { 24: 'snore', 72: 'snore' },
    },
  };
}
