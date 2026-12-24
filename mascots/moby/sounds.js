/* What Moby sounds like: long, round notes that answer themselves from far away, and a lot of water. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const sing = (k, at, d, f, o = {}) => k.chip(at, d, f, { w: k.table(t => Math.sin(6.2832 * t) + .28 * Math.sin(12.566 * t) + .12 * Math.sin(18.85 * t)), env: k.SWELL, vib: [5, .25], ...o });
  const drop = (k, at, f, g = 1) => k.chip(at, .07, [[0, f], [1, f * 2.3]], { w: k.TRI, env: k.DOWN, g });
  const FAR = [.24, .4];
  const meal = { 13: 'gulp', 26: 'munch', 38: 'munch' };
  PIXEL_MASCOTS.moby.sounds = {
    hello: 'song',
    little: 'calf',
    make: {
      calf: k => k.mix([sing(k, 0, .14, [[0, 587], [1, 880]], { vib: [0, 0] }), sing(k, .16, .2, [[0, 784], [1, 659]], { vib: [0, 0] })], { loud: .55, echo: [.12, .2] }),
      song: k => k.mix([sing(k, 0, .7, [[0, 147], [.55, 196], [1, 330]]), sing(k, .62, 1, [[0, 330], [.2, 370], [.7, 220], [1, 147]])], { echo: FAR }),
      call: k => k.mix([sing(k, 0, .45, [[0, 196], [1, 392]]), sing(k, .5, .35, [[0, 294], [1, 440]])], { echo: FAR }),
      happy: k => k.mix([sing(k, 0, .15, [[0, 294], [1, 392]]), sing(k, .17, .15, [[0, 330], [1, 494]]), sing(k, .34, .34, [[0, 392], [.6, 659], [1, 587]])], { loud: .9, echo: [.16, .3] }),
      hm: k => k.mix(sing(k, 0, .4, [[0, 196], [.5, 247], [1, 220]]), { loud: .7, echo: [.18, .3] }),
      sad: k => k.mix(sing(k, 0, .8, [[0, 294], [.3, 277], [1, 139]], { vib: [6, .5] }), { loud: .8, echo: FAR }),
      yawn: k => k.mix(sing(k, 0, 1.1, [[0, 123], [.4, 247], [1, 87]]), { loud: .75, echo: [.2, .25] }),
      yelp: k => k.mix(sing(k, 0, .22, [[0, 330], [.5, 784], [1, 494]], { vib: [0, 0] }), { loud: .85, echo: [.15, .25] }),
      horn: k => k.mix([k.chip(0, 1.05, [[0, 87], [.08, 98], [.9, 98], [1, 87]], { duty: .25, env: [[0, .3], [.08, 1], [.85, .9], [1, 0]] }), k.chip(0, 1.05, [[0, 131], [.08, 147], [.9, 147], [1, 131]], { duty: .5, g: .6, env: [[0, .3], [.08, 1], [.85, .9], [1, 0]] })], { echo: [.3, .35] }),
      spout: k => k.mix([k.chip(0, .14, [[0, 900], [1, 6000]], { w: 'noise', env: [[0, .3], [1, 1]] }), k.chip(.14, .85, [[0, 7500], [.5, 10000], [1, 3500]], { w: 'noise', g: .8, env: [[0, 1], [.6, .7], [1, 0]] }), [0, 1, 2, 3, 4].map(i => drop(k, .34 + i * .13, 480 + 160 * ((i * 3) % 4), .45))], { loud: .65 }),
      puff: k => k.mix([k.chip(0, .3, [[0, 3000], [.2, 9000], [1, 3000]], { w: 'noise', env: k.FADE }), drop(k, .16, 620, .4)], { loud: .6 }),
      bubbles: k => k.mix([0, .1, .23, .31, .47].map((t, i) => drop(k, t, 300 + 140 * ((i * 3) % 4), 1 - i * .1)), { loud: .7, echo: [.17, .3] }),
      slap: k => k.mix([k.chip(0, .05, 11000, { w: 'noise', g: 1.3 }), k.chip(0, .16, [[0, 210], [1, 60]], { w: k.TRI, g: 1.5, env: k.DOWN }), k.chip(.04, .22, [[0, 6000], [1, 1800]], { w: 'noise', g: .6, env: k.FADE })], { loud: .9 }),
      sonar: k => k.mix(k.chip(0, .4, 1175, { w: k.TRI, env: k.FADE }), { loud: .5, echo: [.42, .35] }),
      munch: k => k.mix([0, .12].map((t, i) => k.chip(t, .07, 1300 - i * 300, { w: 'noise', env: k.FADE })).concat(drop(k, .05, 220, .5)), { loud: .6 }),
      sneeze: k => k.mix([sing(k, 0, .42, [[0, 165], [1, 392]], { env: [[0, .1], [1, 1]] }), k.chip(.48, .5, [[0, 12000], [1, 2500]], { w: 'noise', env: k.FADE, g: 1.1 }), sing(k, .48, .16, [[0, 659], [1, 220]])]),
      giggle: k => k.mix([0, 1, 2, 3].map(i => sing(k, i * .12, .09, [[0, 330 - i * 14], [1, 494 - i * 20]], { vib: [0, 0] })), { loud: .8, echo: [.14, .2] }),
      thump: k => k.mix([k.chip(0, .24, [[0, 165], [1, 38]], { w: k.TRI, g: 1.8, env: k.DOWN }), k.chip(0, .2, [[0, 5200], [1, 900]], { w: 'noise', env: k.FADE, g: .8 }), drop(k, .16, 260, .5)], { loud: 1 }),
    },
    cues: {
      song: { 6: 'song', 50: 'song' }, spout: { 13: 'spout' }, horn: { 9: 'horn' }, bubbles: again([8, 24, 40], 'bubbles'), slap: again([9, 20, 31], 'slap'), shower: { 4: 'spout' }, sonar: { 3: 'sonar' }, coin: { 6: 'puff', 40: 'coin' },
      wave: { 2: 'hm' }, ask: { 4: 'hm' }, hearts: { 4: 'hm' }, nuzzle: { 6: 'hm' }, ruffle: { 3: 'giggle', 24: 'giggle' }, squirt: { 12: 'puff', 32: 'giggle' }, knock: again([6, 14, 22], 'knock'), call: { 3: 'call' }, thanks: { 6: 'happy' },
      party: { 7: 'happy', 30: 'thump' }, dance: { 1: 'happy' }, proud: { 3: 'fanfare' }, heropose: { 6: 'fanfare' }, smash: { 8: 'hm', 28: 'boom', 34: 'crumble' }, tantrum: { 1: 'sad', 20: 'puff' }, dizzy: { 2: 'sad' }, sulk: { 4: 'sad' }, faint: { 4: 'yelp', 22: 'thump' },
      yawn: { 5: 'yawn' }, banana: { 6: 'hm' }, sneeze: { 13: 'sneeze' }, gulp: again([11, 35], 'gulp'), wake: { 4: 'yelp', 17: 'thump' }, stretch: { 10: 'yawn' }, drink: { 16: 'gulp', 36: 'gulp', 61: 'puff' }, tummy: { 8: 'tummy' }, full: { 6: 'hm' },
      ...Object.fromEntries(['eat', 'eat-krill', 'eat-kelp', 'eat-fish', 'eat-sushi', 'eat-cone'].map(a => [a, meal])),
      drag: { 1: 'yelp' }, shaken: { 1: 'yelp' }, woozy: { 13: 'bubbles' }, fall: { 1: 'yelp' }, land: { 0: 'thump' }, scared: { 1: 'yelp' }, down: { 1: 'yelp', 16: 'thump' }, slip: { 1: 'yelp', 15: 'thump' }, diving: { 5: 'whoosh' }, takeoff: { 6: 'whoosh' }, touchdown: { 10: 'thump' }, jump: { 3: 'hop' }, grow: { 6: 'levelup' },
      ball: { 20: 'knock' }, story: { 30: 'page', 70: 'hm' }, message: { 14: 'pop', 78: 'hm' }, balloon: { 10: 'squeak', 60: 'squeak', 100: 'pop', 116: 'thump' },
      itch: { 9: 'slap', 24: 'slap', 61: 'hm' }, crab: { 22: 'tick', 70: 'giggle', 99: 'tick' }, load: { 13: 'bubbles', 34: 'puff' }, sink: { 8: 'bubbles', 77: 'bubbles' }, give: { 13: 'puff', 31: 'thump' }, take: { 11: 'gulp' },
      hungry: { 22: 'tummy', 87: 'sad' }, beg: { 9: 'clang', 25: 'hm', 77: 'sad' }, wilt: { 8: 'squeak', 20: 'sad', 93: 'puff' }, snore: { 9: 'snore', 57: 'snore', 95: 'puff' },
      duck: { 10: 'squeak', 32: 'waves', 57: 'squeak', 81: 'giggle' }, boat: { 10: 'waves', 32: 'horn', 73: 'splash', 88: 'giggle' }, listen: { 14: 'waves', 61: 'waves', 87: 'happy' }, starry: { 32: 'twinkle', 61: 'hm', 90: 'twinkle' },
      anchored: { 21: 'clang', 42: 'splash', 58: 'thump' }, rainy: { 24: 'spout', 40: 'drip', 61: 'song' }, crew: { 8: 'call', 28: 'calf' }, teach: { 7: 'spout', 29: 'puff', 42: 'puff', 51: 'puff' },
      dick: { 20: 'waves', 64: 'creak', 73: 'slap', 89: 'boom', 101: 'splash' }, ship: { 18: 'gulp', 34: 'creak', 64: 'clang', 90: 'horn' }, jonah: { 11: 'knock', 48: 'yelp', 77: 'hm', 100: 'pop' },
      petunia: { 4: 'wind', 11: 'yelp', 24: 'slide', 93: 'boom', 113: 'aww' }, leap: { 24: 'spout', 38: 'heroic', 74: 'splash', 90: 'happy' }, birds: { 30: 'squeak', 59: 'squeak', 87: 'creak', 95: 'yelp', 119: 'thump' },
      rainbow: { 20: 'spout', 40: 'twinkle', 68: 'riff', 96: 'happy' }, caught: { 32: 'happy', 50: 'hm', 62: 'splash', 76: 'giggle' }, orchestra: { 8: 'strings', 51: 'horn', 99: 'fanfare' },
      containers: { 15: 'clang', 30: 'clang', 49: 'thump', 71: 'creak', 116: 'crumble', 124: 'yelp' }, blocks: { 8: 'bleeps', 60: 'thump', 90: 'thump', 116: 'thump', 123: 'levelup' },
      kaiju: { 10: 'thump', 26: 'thump', 37: 'horn', 56: 'crumble', 96: 'laser', 130: 'boom' }, fluent: { 15: 'song', 75: 'hm', 95: 'song', 129: 'giggle' }, letter: { 15: 'boing', 31: 'squeak', 70: 'boing', 113: 'pop', 125: 'thump' },
      crane: { 15: 'wind', 73: 'yelp', 80: 'whoosh', 84: 'slap', 122: 'thump' }, busstop: { 26: 'drip', 60: 'drip', 79: 'engine', 98: 'creak', 108: 'hm' }, noodle: { 10: 'strings', 46: 'slurp', 71: 'slurp', 98: 'giggle' },
      dune: { 2: 'wind', 60: 'drum', 86: 'crumble', 124: 'horn', 184: 'thump' }, 'steal-magic': { 18: 'drum', 60: 'pop', 107: 'twinkle', 120: 'happy' }, 'steal-ballet': { 8: 'waltz', 60: 'waltz', 114: 'thump', 122: 'giggle' },
      'steal-bow': { 10: 'waves', 29: 'heroic', 53: 'creak', 97: 'yelp', 103: 'splash' }, 'steal-chomp': { 10: 'bubbles', 30: 'bubbles', 54: 'bubbles', 68: 'bubbles', 74: 'gulp', 102: 'happy' },
      frozen: { 13: 'spout', 26: 'ice', 73: 'sad', 83: 'crack', 103: 'crumble' }, snowwhale: { 12: 'snow', 30: 'snow', 50: 'thump', 90: 'happy' }, skate: { 2: 'ice', 26: 'ice' }, off: { 1: 'yawn', 32: 'thump' },
      getup: { 5: 'hm', 19: 'slap', 37: 'happy' },
    },
    /* what he does all day: only heard when you asked to see it */
    soft: {
      idle: { 15: 'hm' }, sway: { 22: 'slap', 63: 'slap' }, stare: { 22: 'hm' }, think: { 14: 'bubbles' }, ponder: { 19: 'bubbles', 46: 'hm' }, pace: { 9: 'slap', 25: 'slap', 41: 'slap' }, work: { 3: 'keys', 24: 'keys' },
      rush: { 12: 'keys', 24: 'keys', 36: 'keys' }, scribe: { 15: 'scribble', 32: 'scribble' }, read: { 18: 'page', 33: 'hm' }, dig: { 18: 'clang', 59: 'clang' }, sleep: { 27: 'snore', 75: 'snore' },
      walk: { 8: 'step', 24: 'step', 40: 'step' }, run: { 2: 'waves', 31: 'waves' }, flee: { 2: 'splash', 26: 'splash' }, sneak: { 13: 'slide' }, fly: { 9: 'whoosh', 33: 'whoosh' }, roll: { 7: 'thump', 40: 'thump' }, roof: { 22: 'hm' },
      peek: { 19: 'hm' }, carry: { 8: 'step', 24: 'step', 40: 'step' },
    },
  };
}
