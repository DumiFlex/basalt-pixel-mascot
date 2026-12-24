/* What Gus sounds like, on an old handheld. Frames are those of the animation itself, see player/sound.js. */
{
  /* He starts low and breaks into the high note, that is the whole trick. The wave is what a beak lets through, and a third
     of the time it drops a little, which makes it rattle. */
  const BEAK = [[1150, 380, 1], [2150, 500, .65], [3400, 800, .3]];
  const say = (k, at, d, lo, hi, { rasp = .94 } = {}) => {
    const up = [[0, lo], [.16, lo * 1.05], [.2, hi], [.62, hi * 1.04], [1, hi * .72]], env = [[0, .55], [.2, 1], [.7, .85], [1, .1]];
    return [
      k.chip(at, d, up, { w: k.throat(hi, BEAK, .25), arp: [1, 1, rasp], env, g: 1.2 }),
      k.chip(at, d, up, { duty: .125, env, g: .25 }),
      k.chip(at, d, [[0, 2600], [.2, 5200], [1, 3000]], { w: 'noise', g: .12, env }),
    ];
  };
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  PIXEL_MASCOTS.gus.sounds = {
    hello: 'honk',
    little: 'gosling',
    make: {
      pane: k => k.mix([k.chip(0, .16, [[0, 240], [1, 70]], { w: k.TRI, g: 1.7, env: k.DOWN }), k.chip(0, .45, [[0, 1480], [1, 1440]], { duty: .125, vib: [28, .5], g: .45, env: k.FADE }), k.chip(.01, .3, 2210, { w: 'metal', g: .35, env: k.FADE })], { loud: .85, echo: [.06, .25] }),
      skid: k => k.mix([[0, .42, 1500], [.5, .5, 1380], [1.12, .75, 1240]].map(([t, d, f]) => k.chip(t, d, [[0, f], [.25, f * 1.22], [1, f * .72]], { duty: .25, vib: [24, .7], env: k.SWELL })), { loud: .4 }),
      breath: k => k.mix([k.chip(0, .7, [[0, 700], [.6, 1500], [1, 1300]], { w: 'noise', env: k.SWELL }), k.chip(.85, .8, [[0, 1100], [1, 420]], { w: 'noise', env: k.SWELL })], { loud: .5, echo: [.05, .4] }),
      /* his dance number: a tune of our own the way they sounded in 1987, with a bass that jumps octaves and a drum on every beat */
      dancepop: k => k.mix([
        ...k.tune(0, [[69, 16], [72, 8], [76, 16], [74, 8], [72, 16], [77, 16], [76, 8], [72, 16], [69, 24], [67, 8], [72, 16], [76, 8], [79, 24], [null, 8], [74, 16], [71, 8], [74, 16], [79, 24], [84, 36]], { duty: .25, vib: [6, .12], g: 1.1 }),
        ...k.tune(0, [...[45, 41, 48, 43].flatMap(n => Array.from({ length: 8 }, (_, i) => [n + (i % 2 ? 12 : 0), 8])), [48, 36]], { w: k.TRI, g: 1.3 }),
        ...[[57, [0, 3, 7]], [53, [0, 4, 7]], [60, [0, 4, 7]], [55, [0, 4, 7]]].flatMap(([n, c], i) => [16, 40].map(f => k.chip((i * 64 + f) / 60, .1, 440 * 2 ** ((n + 3) / 12), { duty: .125, arp: c.map(s => 2 ** (s / 12)), g: .5, env: k.DOWN }))),
        ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(b => k.chip(b * 32 / 60, .11, [[0, 170], [1, 45]], { w: k.TRI, g: 1.6, env: k.DOWN })),
        ...[1, 3, 5, 7].map(b => k.chip(b * 32 / 60, .13, 3600, { w: 'noise', g: .7, env: k.DOWN })),
        ...[0, 1, 2, 3, 4, 5, 6, 7].map(b => k.chip((b * 32 + 16) / 60, .04, 9000, { w: 'noise', g: .3, env: k.DOWN })),
      ], { loud: .7 }),
      honk: k => k.mix(say(k, 0, .36, 294, 494), { echo: [.13, .22] }),
      glad: k => k.mix([say(k, 0, .15, 349, 554), say(k, .19, .15, 370, 587), say(k, .38, .27, 392, 698)], { echo: [.11, .2] }),
      cross: k => k.mix([say(k, 0, .3, 262, 415, { rasp: .84 }), k.chip(0, .3, 3400, { w: 'noise', g: .3, env: k.DOWN })]),
      yelp: k => k.mix(say(k, 0, .17, 440, 784), { loud: .9 }),
      mutter: k => k.mix([say(k, 0, .08, 220, 277), say(k, .13, .08, 208, 262), say(k, .3, .11, 220, 294)], { loud: .55 }),
      yawn: k => k.mix(say(k, 0, .85, 330, 415, { rasp: .97 }), { loud: .7 }),
      snap: k => k.mix([k.chip(0, .09, [[0, 6500], [1, 3000]], { w: 'noise', g: .6 }), k.chip(.085, .05, [[0, 1100], [1, 180]], { duty: .5, env: k.FADE })], { loud: .8 }),
      hiss: k => k.mix([k.chip(0, .4, [[0, 5200], [.5, 9000], [1, 6500]], { w: 'noise', env: k.SWELL })], { loud: .6 }),
      sneeze: k => k.mix([say(k, 0, .14, 392, 440).map(p => ({ ...p, x: p.x.map(v => v * .5) })), k.chip(.2, .2, [[0, 11000], [1, 2000]], { w: 'noise', env: k.FADE }), say(k, .2, .14, 587, 740)]),
      munch: k => k.mix([0, .1].map((t, i) => k.chip(t, .05, 3300 - i * 900, { w: 'metal', env: k.FADE })), { loud: .55 }),
      /* the megaphone: the same, from a tin */
      blare: k => k.mix([say(k, 0, .22, 294, 466, { rasp: .79 }), say(k, .28, .62, 311, 523, { rasp: .79 })], { loud: 1.1, echo: [.17, .4] }),
      wail: k => k.mix(k.chip(0, 1.1, [[0, 392], [.2, 830], [.8, 784], [1, 370]], { duty: .125, vib: [7, .8], env: k.DOWN }), { echo: [.2, .4] }),
      gosling: k => k.mix([0, .12, .24].map(t => k.chip(t, .07, [[0, 1500], [.5, 1900], [1, 1600]], { duty: .5 })), { loud: .5 }),
      fire: k => k.mix(k.chip(0, .8, [[0, 700], [.2, 2200], [1, 900]], { w: 'noise', vib: [9, 2], env: [[0, 1], [.7, .7], [1, 0]] }), { loud: .7 }),
    },
    cues: {
      honk: again([8, 26], 'honk'), party: { 6: 'glad', 24: 'honk' }, tantrum: again([1, 17, 33], 'cross'), loud: again([22, 56], 'blare'),
      snap: { 1: 'hiss', 8: 'snap', 18: 'snap', 28: 'snap' }, knock: again([6, 12, 18], 'knock'), wave: { 4: 'mutter' }, thanks: { 6: 'mutter' },
      proud: { 2: 'fanfare' }, dance: { 2: 'glad' }, cheer: { 4: 'glad' }, hero: { 4: 'fanfare' },
      hearts: { 6: 'mutter' }, nuzzle: { 8: 'mutter' }, ruffle: { 2: 'cross' }, yawn: { 5: 'yawn' }, flap: again([14, 26], 'flap'),
      sneeze: { 6: 'sneeze' }, puddle: again([4, 28], 'splash'), gum: { 60: 'pop' }, call: { 5: 'honk', 32: 'gosling' },
      ...Object.fromEntries(['eat', 'eat-corn', 'eat-grass', 'eat-fish'].map(a => [a, { ...again([8, 22, 36], 'munch'), 54: 'gulp' }])),
      drink: again([28, 54], 'gulp'), tummy: { 7: 'tummy' }, gobble: { 11: 'gulp', 33: 'gulp', 48: 'glad' }, snatch: { 2: 'hiss', 11: 'snap' }, burn: { 26: 'yelp', 52: 'fire' },
      drag: { 1: 'yelp' }, shaken: again([1, 25], 'honk'), woozy: { 30: 'cross' }, fall: { 1: 'yelp' }, land: { 1: 'thump', 28: 'cross' },
      wake: { 4: 'yelp' }, scared: { 1: 'yelp' }, ko: { 3: 'yelp', 21: 'thump' }, faint: { 4: 'yelp', 16: 'thump' }, slip: { 1: 'yelp', 38: 'thump' }, splat: { 1: 'pane', 4: 'yelp', 14: 'skid' },
      takeoff: { 2: 'flap', 16: 'honk' }, touchdown: { 1: 'flap', 16: 'thump' }, jump: { 3: 'hop' }, leap: { 3: 'hop' },
      ball: { 15: 'knock', 51: 'knock', 74: 'glad' }, letter: { 66: 'cross' }, bucket: { 14: 'splash', 44: 'splash', 68: 'splash' }, bury: { 58: 'thump', 100: 'mutter' }, plume: { 88: 'mutter' }, story: { 30: 'page', 70: 'mutter' }, coin: { 40: 'coin' }, grow: { 6: 'levelup' }, scream: { 44: 'wail' },
      preen: { 9: 'rustle', 40: 'rustle', 60: 'rustle' }, butterfly: { 12: 'twinkle', 49: 'snap' }, nest: { 5: 'rustle', 54: 'rustle', 91: 'thump' }, ask: { 5: 'mutter' }, mine: { 6: 'snap', 30: 'snap' }, dizzy: { 3: 'cross' },
      sulk: { 4: 'mutter' }, stretch: { 8: 'yawn', 39: 'flap' }, give: { 11: 'mutter', 31: 'thump' }, take: { 14: 'snap' }, hungry: { 26: 'mutter', 50: 'tummy' }, wilt: { 7: 'mutter', 13: 'thump', 96: 'honk' },
      beg: { 3: 'clang', 18: 'clang', 24: 'honk', 44: 'clang' }, full: { 45: 'mutter' }, crew: { 1: 'gosling', 8: 'honk', 20: 'gosling' }, teach: { 4: 'honk', 20: 'gosling', 30: 'gosling', 40: 'gosling' },
      window: { 4: 'scrape', 34: 'creak', 63: 'thump', 89: 'glad' }, boots: { 8: 'hiss', 15: 'snap', 41: 'thump', 57: 'glad' }, golden: { 8: 'mutter', 25: 'pop', 32: 'twinkle', 42: 'fanfare' },
      crate: { 7: 'rustle', 17: 'thump', 76: 'pop', 97: 'honk' }, ballet: { 10: 'waltz', 86: 'glad' }, wingman: { 20: 'engine', 59: 'whoosh', 72: 'whoosh', 102: 'glad' },
      sling: { 17: 'creak', 38: 'boing', 45: 'yelp', 76: 'boom', 82: 'crumble' }, mirror: { 9: 'mutter', 41: 'twinkle', 96: 'honk' }, knife: { 5: 'suspense', 15: 'saber', 98: 'hiss' }, reeds: { 1: 'rustle', 35: 'glad', 68: 'rustle' },
      flake: { 13: 'twinkle', 42: 'snap' }, snowgoose: { 13: 'snow', 31: 'snow', 37: 'thump', 102: 'honk' }, skate: { 2: 'ice', 32: 'ice' }, off: { 7: 'yawn', 30: 'thump' }, getup: { 19: 'mutter', 26: 'flap' },
      selfie: { 7: 'rustle', 26: 'honk', 50: 'camera', 69: 'glad' }, chase: { 8: 'honk', 20: 'flap', 32: 'honk' }, father: { 10: 'saber', 31: 'breath', 60: 'honk', 88: 'wail', 131: 'breath' },
      nils: { 8: 'mutter', 38: 'flap', 50: 'whoosh', 118: 'glad', 141: 'thump' }, roll: { 14: 'dancepop', 97: 'honk' }, door: { 26: 'knock', 40: 'knock', 52: 'crack', 71: 'blare', 113: 'creak' },
      crane: { 8: 'wind', 70: 'yelp', 74: 'whoosh', 77: 'crack', 88: 'thump' }, ring: { 22: 'twinkle', 38: 'yelp', 66: 'hiss', 82: 'mutter', 123: 'clink', 138: 'yelp' }, flappy: { 6: 'flap', 30: 'flap', 37: 'coin', 55: 'flap', 61: 'coin', 91: 'clang', 97: 'lose', 118: 'thump' },
      singin: { 28: 'ditty', 84: 'splash', 100: 'splash', 116: 'splash', 140: 'glad' }, road: { 15: 'whistle', 30: 'engine', 58: 'horn', 66: 'honk', 90: 'gosling', 110: 'gosling', 153: 'mutter' },
      kong: { 5: 'thump', 30: 'buzz', 38: 'drum', 62: 'buzz', 85: 'blare', 89: 'snap', 113: 'whoosh', 136: 'boom' }, 'steal-sword': { 30: 'snap', 37: 'saber', 75: 'fanfare', 102: 'honk' },
      'steal-magic': { 18: 'rustle', 43: 'pop', 61: 'rustle', 90: 'drum', 102: 'gosling', 106: 'twinkle' }, 'steal-opera': { 10: 'mutter', 30: 'organ', 70: 'wail', 115: 'clink' },
      'steal-zen': { 6: 'gong', 47: 'mutter', 66: 'buzz', 79: 'snap', 110: 'thump', 118: 'glad' },
    },
    /* what he does all day: only heard when you asked to see it */
    soft: {
      flee: { 4: 'step', 16: 'step', 28: 'step', 40: 'step' },
      idle: { 13: 'mutter' }, sway: { 50: 'rustle' }, stare: { 26: 'mutter' }, load: { 3: 'flap', 15: 'flap', 27: 'flap', 39: 'flap' }, think: { 11: 'mutter' }, pace: { 9: 'step', 25: 'step', 41: 'step', 57: 'step', 73: 'step' },
      ponder: { 3: 'tick', 15: 'tick', 27: 'tick', 39: 'tick' }, work: { 12: 'knock', 24: 'knock', 36: 'knock' }, rush: { 4: 'knock', 10: 'knock', 22: 'knock', 34: 'knock', 44: 'knock' }, scribe: { 5: 'scribble', 31: 'scribble' },
      read: { 16: 'page', 33: 'mutter' }, dig: { 5: 'rustle', 28: 'rustle', 53: 'rustle', 76: 'rustle' }, sleep: { 11: 'snore', 59: 'snore' }, oneleg: { 23: 'snore' }, walk: { 8: 'step', 20: 'step', 32: 'step', 44: 'step' },
      run: { 5: 'step', 17: 'step', 29: 'step', 41: 'step' }, sneak: { 11: 'step', 35: 'step' }, fly: { 1: 'flap', 25: 'flap' }, glide: { 5: 'wind' }, roof: { 26: 'mutter' }, peek: { 15: 'mutter' },
      carry: { 2: 'step', 18: 'step', 42: 'step' },
    },
  };
}
