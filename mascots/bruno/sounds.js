/* What Bruno sounds like: low and in no hurry, on the machine's soft voice. The high notes are the bird's. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const CHEST = [[330, 160, 1], [820, 260, .45], [1700, 500, .15]];
  const hum = (k, at, d, f, o = {}) => k.chip(at, d, f, { w: k.throat(130, CHEST), env: k.DOWN, ...o });
  const tweet = (k, at, notes, g = .4) => notes.map((n, i) => k.chip(at + i * .085, .06, [[0, k.note(n)], [.5, k.note(n + 4)], [1, k.note(n)]], { duty: .5, g }));
  PIXEL_MASCOTS.bruno.sounds = {
    hello: 'hello',
    little: 'pup',
    make: {
      pup: k => k.mix([0, .14].map(t => k.chip(t, .1, [[0, 520], [.4, 760], [1, 560]], { w: k.throat(520, CHEST), env: k.DOWN })), { loud: .55 }),
      hello: k => k.mix([hum(k, 0, .13, 147), hum(k, .15, .34, [[0, 123], [.3, 131], [1, 98]])]),
      purr: k => k.mix([hum(k, 0, .9, [[0, 87], [.5, 98], [1, 82]], { arp: [1, 1, .5], env: k.SWELL }), tweet(k, .5, [91, 93], .12)], { loud: .8 }),
      hm: k => k.mix(hum(k, 0, .22, [[0, 110], [1, 123]]), { loud: .8 }),
      yawn: k => k.mix([hum(k, 0, 1, [[0, 110], [.35, 185], [1, 78]], { env: k.SWELL }), k.chip(1.25, .28, [[0, k.note(88)], [.4, k.note(95)], [1, k.note(83)]], { duty: .5, g: .3, env: k.SWELL })], { loud: .85 }),
      sneeze: k => k.mix([hum(k, 0, .4, [[0, 110], [1, 233]], { env: [[0, .1], [1, 1]] }), k.chip(.44, .26, [[0, 12000], [1, 1100]], { w: 'noise', env: k.FADE, g: 1.2 }), hum(k, .44, .16, [[0, 330], [1, 98]], { g: 1.2 }), tweet(k, .85, [93, 91, 93, 88], .4)]),
      munch: k => k.mix([0, .11, .22].map((t, i) => k.chip(t, .06, 1500 + 500 * (i % 2), { w: 'noise', env: k.FADE })).concat(hum(k, 0, .06, 110)), { loud: .6 }),
      song: k => k.mix([tweet(k, 0, [88, 92, 95]), tweet(k, .36, [95, 92]), k.chip(.58, .24, k.note(97), { duty: .5, arp: [1, 1.122], pace: 2, env: k.DOWN, g: .4 })], { loud: .6, echo: [.16, .25] }),
      tweet: k => k.mix(tweet(k, 0, [91, 93]), { loud: .55 }),
      alarm: k => k.mix(tweet(k, 0, [98, 95, 98, 95, 98]), { loud: .6 }),
      hiccup: k => k.mix([hum(k, 0, .07, [[0, 165], [1, 440]]), k.chip(.09, .05, [[0, 900], [1, 1700]], { duty: .5, g: .25 })], { loud: .8 }),
      thump: k => k.mix([k.chip(0, .26, [[0, 150], [1, 33]], { w: k.TRI, g: 1.8, env: k.DOWN }), k.chip(0, .16, [[0, 1600], [1, 300]], { w: 'noise', env: k.FADE })], { loud: 1 }),
      sip: k => k.mix(k.chip(0, .34, [[0, 1800], [1, 4200]], { w: 'noise', arp: [1, .6], env: k.SWELL }), { loud: .45 }),
    },
    cues: {
      wave: { 2: 'tweet' }, nuzzle: { 6: 'purr' }, hearts: { 4: 'purr' }, peck: { 18: 'tweet', 30: 'hm' }, giggle: { 2: 'hm', 9: 'alarm' }, sit: { 6: 'thump' },
      yawn: { 5: 'yawn' }, sneeze: { 13: 'sneeze' }, chirp: { 1: 'song' }, hiccup: again([12, 34, 56, 70], 'hiccup'), butterfly: { 6: 'tweet' },
      ...Object.fromEntries(['eat', 'eat-corn', 'eat-grass', 'eat-yuzu'].map(a => [a, { ...again([10, 30, 60], 'munch'), 78: 'hm' }])),
      drink: { 14: 'sip', 52: 'sip', 76: 'hm' }, tummy: { 8: 'tummy' }, full: { 6: 'hm' },
      party: { 6: 'song', 40: 'munch' }, dance: { 1: 'song' }, proud: { 4: 'fanfare' }, cheer: { 2: 'song' }, hero: { 4: 'fanfare' }, thanks: { 8: 'tweet' }, call: { 4: 'hello' }, hey: { 4: 'hello' }, ask: { 4: 'hm' }, knock: { 12: 'knock' },
      wake: again([6, 20], 'tweet'), stretch: { 16: 'yawn' }, oops: { 4: 'alarm' }, faint: { 6: 'alarm', 20: 'thump' }, scared: { 1: 'alarm' }, ko: { 3: 'alarm', 19: 'thump' }, slip: { 1: 'alarm', 32: 'thump' },
      drag: { 2: 'tweet' }, shaken: { 1: 'alarm' }, woozy: { 6: 'tweet' }, fall: { 1: 'alarm' }, land: { 1: 'thump' }, jump: { 3: 'hop' }, leap: { 3: 'hop' },
      ball: again([16, 40, 64], 'knock'), story: { 30: 'page', 70: 'hm' }, recital: { 18: 'song', 66: 'song' }, rinse: { 54: 'splash', 114: 'tweet' }, pond: { 14: 'tweet', 28: 'hop', 94: 'hop', 110: 'splash' }, coin: { 22: 'tweet', 44: 'coin' }, grow: { 6: 'levelup' },
      preen: { 4: 'rustle', 18: 'rustle', 57: 'tweet' }, scratch: { 7: 'rustle', 21: 'rustle', 35: 'rustle', 47: 'hm' }, warmup: { 3: 'hm', 34: 'tweet' }, dizzy: { 1: 'alarm' }, sulk: { 24: 'thump', 42: 'hm' }, carry: { 8: 'hm' },
      give: { 17: 'thump', 37: 'hm' }, take: { 18: 'hm' }, hungry: { 26: 'tummy', 87: 'hm' }, wilt: { 14: 'thump', 28: 'hm', 85: 'tweet' }, tempted: { 37: 'hm', 66: 'alarm', 95: 'tweet' }, bowl: { 5: 'clink', 19: 'hm', 40: 'clink' },
      crew: { 2: 'pup', 24: 'pup' }, teach: { 6: 'pup', 30: 'pup', 36: 'hm', 54: 'pup' }, bath: { 9: 'splash', 26: 'purr', 60: 'bubbles', 121: 'splash' }, soak: { 3: 'bubbles', 39: 'purr' },
      yuzus: { 20: 'pop', 68: 'pop', 121: 'tweet', 127: 'alarm', 133: 'splash', 150: 'hm' }, ride: { 21: 'hop', 35: 'hm', 50: 'squeak', 98: 'hop' }, boom: { 10: 'riff', 32: 'boom', 72: 'crumble', 100: 'hm' },
      fine: { 10: 'fire', 26: 'hm', 63: 'sip', 88: 'fire', 135: 'tweet' }, bow: { 6: 'waves', 28: 'heroic', 77: 'wind', 116: 'splash' }, cub: { 11: 'heroic', 60: 'song', 114: 'hm' }, zen: { 8: 'gong', 66: 'purr', 103: 'bell' },
      wig: { 33: 'waltz', 84: 'wind', 101: 'hm' }, duel: { 9: 'west', 60: 'tick', 100: 'tick', 116: 'pop', 121: 'thump', 158: 'tweet' }, sub: { 22: 'alarm', 29: 'splash', 48: 'bubbles', 80: 'bell', 110: 'bell', 136: 'splash' },
      flake: { 12: 'twinkle', 51: 'sneeze' }, snowcap: { 24: 'snow', 47: 'snow', 71: 'hm', 106: 'tweet', 116: 'snow' }, sled: { 4: 'ice', 28: 'song' }, off: { 6: 'yawn', 25: 'thump' }, getup: { 8: 'hm', 27: 'tweet' },
      spa: { 7: 'bubbles', 31: 'purr', 80: 'bubbles', 117: 'tweet' }, leaf: { 5: 'drip', 22: 'rustle', 50: 'drip', 80: 'drip', 105: 'tweet' }, stop: { 9: 'drip', 40: 'drip', 70: 'drip', 89: 'engine', 98: 'creak', 153: 'hm' },
      bench: { 16: 'rustle', 40: 'munch', 90: 'munch', 120: 'hm', 160: 'wind' }, surf: { 5: 'waves', 30: 'surfrock', 84: 'waves', 112: 'alarm', 133: 'splash' }, mona: { 9: 'strings', 60: 'hm', 147: 'tweet' },
      balloons: { 20: 'squeak', 67: 'song', 103: 'wind', 134: 'pop', 146: 'thump' }, blocks: { 34: 'thump', 62: 'thump', 71: 'bleeps', 90: 'thump', 104: 'levelup' }, slab: { 20: 'organ', 90: 'hm', 112: 'thump', 130: 'tweet' },
      cruise: { 2: 'engine', 24: 'horn' }, pullup: { 48: 'hm', 84: 'hm', 96: 'tweet', 120: 'hm', 130: 'fanfare' }, noodle: { 18: 'strings', 60: 'slurp', 100: 'slurp', 143: 'hm', 149: 'tweet' },
      ripple: { 16: 'thump', 36: 'thump', 56: 'thump', 57: 'drip', 74: 'alarm', 88: 'thump', 130: 'hm' }, trojan: { 14: 'creak', 56: 'creak', 72: 'knock', 100: 'tweet', 159: 'song' },
      sphinx: { 10: 'wind', 60: 'organ', 148: 'crumble', 157: 'hm' }, 'steal-boulder': { 4: 'yawn', 40: 'crumble', 62: 'thump', 136: 'thump', 145: 'hm' }, 'steal-spider': { 25: 'whoosh', 60: 'creak', 84: 'squeak', 110: 'alarm', 124: 'thump' },
      'steal-ballet': { 6: 'waltz', 60: 'waltz', 112: 'thump', 120: 'tweet' }, 'steal-caught': { 30: 'drip', 61: 'alarm', 73: 'splash', 110: 'hm', 122: 'song' },
    },
    /* what he does all day: only heard when you asked to see it */
    soft: {
      flee: { 5: 'step', 17: 'step', 29: 'step', 41: 'step' },
      idle: { 11: 'hm' }, sway: { 11: 'tweet', 59: 'tweet' }, stare: { 26: 'hm' }, stalk: { 11: 'munch', 50: 'munch' }, load: { 8: 'tweet', 32: 'tweet' }, think: { 11: 'hm' }, ponder: { 26: 'hm' }, chew: { 11: 'munch', 48: 'munch' },
      work: { 2: 'keys', 26: 'keys' }, rush: { 4: 'keys', 20: 'keys', 37: 'keys' }, scribe: { 16: 'scribble', 32: 'scribble' }, read: { 11: 'page', 34: 'hm' }, sniff: { 6: 'sip', 24: 'sip', 45: 'sip' },
      dig: { 11: 'rustle', 50: 'rustle', 83: 'tweet' }, sleep: { 11: 'snore', 59: 'snore' }, bathnap: { 23: 'snore', 50: 'bubbles' }, walk: { 8: 'step', 20: 'step', 32: 'step', 44: 'step' },
      run: { 5: 'step', 17: 'step', 29: 'step', 41: 'step' }, sneak: { 11: 'step', 31: 'step' }, swim: { 2: 'splash', 26: 'splash' }, float: { 1: 'bubbles' }, roof: { 34: 'hm' }, peek: { 15: 'tweet' },
    },
  };
}
