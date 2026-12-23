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
    make: {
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
      wake: { 4: 'yelp' }, scared: { 1: 'yelp' }, ko: { 3: 'yelp', 21: 'thump' }, faint: { 4: 'yelp', 16: 'thump' }, slip: { 1: 'yelp', 38: 'thump' },
      takeoff: { 2: 'flap', 16: 'honk' }, touchdown: { 1: 'flap', 16: 'thump' }, jump: { 3: 'hop' }, leap: { 3: 'hop' },
      ball: { 15: 'knock', 51: 'knock', 74: 'glad' }, coin: { 40: 'coin' }, grow: { 6: 'levelup' }, scream: { 44: 'wail' },
    },
  };
}
