/* What Rollo sounds like: quick little blips that slide, and a run of notes for every change of colour. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const eep = (k, at, d, a, b, c = a, o = {}) => k.chip(at, d, [[0, a], [.5, b], [1, c]], { duty: .25, env: k.DOWN, ...o });
  const munch = again([3, 16, 29], 'munch');
  PIXEL_MASCOTS.rollo.sounds = {
    hello: 'glad',
    little: 'kid',
    make: {
      kid: k => k.mix([eep(k, 0, .07, 1175, 1760), eep(k, .1, .1, 1397, 2093, 1568)], { loud: .5 }),
      hello: k => k.mix([eep(k, 0, .09, 659, 880, 784), eep(k, .12, .17, 784, 1175, 988)], { echo: [.1, .2] }),
      tongue: k => k.mix([k.chip(0, .11, [[0, 240], [1, 1760]], { duty: .25 }), k.chip(.11, .03, 7000, { w: 'metal' }), k.chip(.14, .11, [[0, 1760], [1, 220]], { duty: .25, env: k.DOWN }), k.chip(.27, .05, [[0, 330], [1, 660]], { w: k.TRI })], { loud: .75 }),
      colours: k => k.mix([72, 76, 79, 84, 88, 91, 96].map((n, i) => k.chip(i * .067, .11, k.note(n), { duty: [.5, .25, .125], arp: [1, 1.26, 1.5], env: k.FADE, g: 1 - i * .07 })), { loud: .6, echo: [.13, .35] }),
      glad: k => k.mix([eep(k, 0, .08, 784, 1047), eep(k, .1, .08, 988, 1319), eep(k, .2, .2, 1175, 1760, 1568, { vib: [12, .6] })], { loud: .85, echo: [.1, .2] }),
      giggle: k => k.mix([0, 1, 2, 3, 4].map(i => eep(k, i * .09, .06, 1047 - i * 60, 1480 - i * 70)), { loud: .75 }),
      coo: k => k.mix([eep(k, 0, .3, 523, 659, 587, { duty: .5, vib: [14, .7], g: .8 })], { loud: .6 }),
      eek: k => k.mix(eep(k, 0, .22, 880, 2093, 1568, { duty: .125, arp: [1, 1.06] }), { loud: .85 }),
      yawn: k => k.mix(eep(k, 0, .7, 440, 830, 330, { duty: .5, env: k.SWELL }), { loud: .6 }),
      sneeze: k => k.mix([eep(k, 0, .15, 587, 784, 880, { env: [[0, .2], [1, .8]] }), k.chip(.2, .12, [[0, 14000], [1, 4000]], { w: 'noise', env: k.FADE }), eep(k, .2, .1, 1568, 880, 523), [84, 91, 96].map((n, i) => k.chip(.36 + i * .05, .06, k.note(n), { duty: .5, g: .4, env: k.FADE }))]),
      munch: k => k.mix([0, .08].map((t, i) => k.chip(t, .045, 4600 - i * 1400, { w: 'noise', env: k.FADE })), { loud: .55 }),
      hammer: k => k.mix([k.chip(0, .05, 2600, { w: 'metal', env: k.FADE }), k.chip(0, .09, [[0, 330], [1, 130]], { w: k.TRI, env: k.FADE })], { loud: .7 }),
      sad: k => k.mix([eep(k, 0, .16, 659, 622, 587, { duty: .5 }), eep(k, .19, .34, 523, 494, 349, { duty: .5, vib: [8, .5] })], { loud: .7 }),
      fire: k => k.mix([eep(k, 0, .12, 880, 1760), k.chip(.12, .75, [[0, 900], [.2, 2600], [1, 1000]], { w: 'noise', vib: [9, 2], env: [[0, 1], [.7, .7], [1, 0]] })], { loud: .75 }),
      toot: k => k.mix(k.chip(0, .5, [[0, 392], [.1, 466], [.9, 466], [1, 370]], { duty: .125, arp: [1, .97] }), { loud: .75 }),
      roll: k => k.mix([0, .05, .11, .18, .27, .38].map((t, i) => k.chip(t, .03, 3000 - (i % 3) * 700, { w: 'metal', env: k.FADE })), { loud: .55 }),
    },
    cues: {
      'tap-blep': { 0: 'tongue' }, 'tap-hearts': { 1: 'coo' }, 'tap-nuzzle': { 3: 'coo' }, 'tickle-giggle': { 1: 'giggle', 22: 'giggle' }, 'tickle-roll': { 6: 'giggle', 24: 'giggle' },
      'think-colours': { 2: 'colours' }, 'done-cheer': { 6: 'glad' }, 'done-party': { 1: 'glad' }, 'done-flip': { 6: 'whoosh', 25: 'glad' }, 'done-card': { 8: 'fanfare' }, party: { 10: 'toot' },
      snack: { 20: 'tongue', 30: 'munch' }, 'hang-snack': { 20: 'tongue' }, yawn: { 8: 'yawn' }, 'hang-yawn': { 8: 'yawn' }, sneeze: { 7: 'sneeze' }, 'hang-sneeze': { 7: 'sneeze' }, 'hang-tap': { 1: 'coo' },
      'wait-hop': { 1: 'hop', 13: 'hop' }, 'wait-wave': { 4: 'hello' }, 'wait-sign': { 4: 'hello' }, hello: { 5: 'hello' }, 'build-hammer': again([7, 19, 31], 'hammer'), dice: { 6: 'roll' }, gum: { 34: 'pop' }, 'hang-gum': { 34: 'pop' },
      eat: munch, 'eat-cookie': munch, 'eat-berry': munch, sip: again([4, 20], 'gulp'), chilli: { 2: 'munch', 12: 'fire' }, hungry: { 13: 'tummy' }, full: { 4: 'coo' }, 'tidy-eat': { 8: 'gulp' },
      'stuck-dizzy': { 2: 'sad' }, 'stuck-shrug': { 6: 'sad' }, 'stuck-faint': { 1: 'eek', 14: 'thump' }, 'wake-jump': { 0: 'eek' }, 'wake-stretch': { 6: 'yawn' }, fright: { 0: 'eek' }, faint: { 0: 'eek', 13: 'thump' }, flattened: { 0: 'thump' },
      'drag-paddle': { 1: 'eek' }, landing: { 0: 'thump' }, leap: { 3: 'hop' }, slip: { 1: 'eek', 21: 'thump' }, 'egg-worry': { 1: 'eek' },
      'fish-catch': { 4: 'eek', 18: 'glad' }, 'fish-robbed': { 4: 'sad' }, coin: { 34: 'coin' }, grow: { 32: 'levelup' }, hero: { 2: 'fanfare' },
      tailchase: { 13: 'thump', 37: 'thump' }, 'work-catch': { 8: 'tongue', 20: 'tongue', 32: 'tongue', 44: 'tongue' }, 'build-blocks': { 13: 'knock', 37: 'knock' }, 'long-music': { 6: 'riff' }, 'long-coffee': { 15: 'gulp' },
      'tidy-sweep': { 13: 'rustle', 37: 'rustle' }, shaken: { 1: 'eek' }, woozy: { 7: 'sad' }, ball: { 6: 'boing', 30: 'thump' }, float: { 5: 'squeak', 28: 'wind' }, jump: { 8: 'hop', 38: 'thump' },
      'off-bindle': { 12: 'rustle', 36: 'sad' }, 'off-hide': { 13: 'colours' }, fishing: { 13: 'whoosh', 37: 'drip' }, 'fish-boot': { 18: 'splash', 37: 'sad' }, 'fish-huff': { 12: 'toot', 24: 'toot', 36: 'fire' },
      'play-ball': { 3: 'knock', 24: 'knock', 37: 'glad' }, take: { 11: 'coo' }, groove: { 5: 'riff' }, snowman: { 13: 'snow', 30: 'snow', 37: 'glad' }, 'hat-on': { 25: 'rustle' }, 'cap-off': { 25: 'rustle' },
      give: { 7: 'coo', 23: 'thump' }, art: { 13: 'scribble', 25: 'colours', 37: 'scribble' }, 'hang-music': { 6: 'riff' }, 'hang-wave': { 6: 'hello' }, slide: { 6: 'ice', 30: 'ice' }, hide: { 13: 'colours' }, 'fish-show': { 13: 'glad' },
      revive: { 9: 'eek', 26: 'coo' }, edge: { 17: 'eek' }, 'steal-mirror': { 25: 'coo', 44: 'twinkle', 68: 'colours', 90: 'glad' }, 'steal-fine': { 5: 'fire', 29: 'coo', 36: 'fire', 63: 'sad' },
      'steal-saber': { 6: 'saber', 27: 'tongue', 49: 'saber', 79: 'giggle' }, 'steal-snap': { 11: 'twinkle', 25: 'pop', 46: 'wind', 85: 'giggle' }, 'hang-dangle': { 19: 'creak', 41: 'eek' }, 'egg-spider': { 6: 'whoosh', 30: 'hello' },
      'egg-spin': { 5: 'whoosh' }, 'hang-shiver': { 4: 'eek', 30: 'tick' }, 'egg-run': { 2: 'eek', 24: 'step' }, 'egg-hit': { 3: 'splat', 25: 'sad' }, 'egg-nose': { 13: 'coo' }, 'egg-lick': { 13: 'slurp' },
      'egg-ew': { 8: 'splat', 20: 'eek' }, 'egg-egg': { 8: 'crack', 30: 'squeak' }, 'egg-yarn': { 4: 'roll' }, 'egg-snowed': { 1: 'snow', 13: 'thump', 30: 'eek' }, 'egg-fin': { 4: 'suspense' }, 'egg-land': { 9: 'boom', 25: 'heroic' },
      'egg-rocket': { 3: 'fire', 33: 'glad' }, 'egg-ufo': { 5: 'ufo', 28: 'eek' }, 'egg-saucer': { 5: 'ufo' }, 'egg-chute': { 2: 'wind', 30: 'glad' }, 'egg-canopy': { 4: 'wind' }, 'egg-sleigh': { 5: 'bell', 28: 'bell', 36: 'glad' },
      'egg-firefly': { 5: 'buzz', 25: 'tongue', 39: 'twinkle' }, 'egg-rein': { 4: 'bell', 28: 'bell' }, 'egg-bubble': { 1: 'bubbles', 36: 'pop' }, 'egg-ghost': { 7: 'ufo', 38: 'giggle' },
      'egg-magic': { 1: 'drum', 25: 'pop', 37: 'twinkle' }, 'egg-hat': { 22: 'pop', 36: 'eek' }, 'egg-dodge': { 7: 'whoosh', 20: 'whoosh', 33: 'giggle' }, 'egg-bullet': { 4: 'whoosh' }, 'egg-pipe': { 4: 'slide' },
      'egg-coin': { 4: 'coin' }, 'egg-chomp': { 1: 'munch', 16: 'munch', 32: 'munch' }, 'egg-spook': { 3: 'bleeps' }, 'egg-runner': { 6: 'bleeps', 30: 'hop' }, 'egg-over': { 5: 'lose' }, 'egg-wire': { 6: 'suspense', 30: 'tick' },
      'egg-disco': { 3: 'riff' }, 'egg-plane': { 4: 'whoosh' }, 'egg-eyes': { 7: 'suspense', 42: 'eek' },
    },
    /* what he does all day: only heard when you asked to see it */
    soft: {
      'idle-calm': { 13: 'coo' }, 'idle-sway': { 13: 'coo' }, 'idle-front': { 13: 'hello' }, look: { 13: 'coo' }, 'think-slots': { 7: 'tick', 25: 'tick' }, 'think-eyes': { 13: 'coo' }, 'work-laptop': { 4: 'keys', 18: 'keys', 36: 'keys' },
      'work-pencil': { 1: 'scribble', 25: 'scribble' }, 'search-glass': { 13: 'coo' }, 'search-book': { 13: 'page', 37: 'page' }, 'sleep-flat': { 10: 'snore' }, 'sleep-cap': { 10: 'snore' },
      walk: { 8: 'step', 20: 'step', 32: 'step', 44: 'step' }, sneak: { 8: 'step', 32: 'step' }, peek: { 12: 'coo' }, hang: { 22: 'coo' }, 'hang-walk': { 4: 'step', 24: 'step' }, 'hang-sleep': { 10: 'snore' }, hold: { 13: 'coo' },
      carry: { 8: 'step', 24: 'step', 40: 'step' }, 'hang-front': { 13: 'hello' }, 'hang-read': { 13: 'page', 37: 'page' },
    },
  };
}
