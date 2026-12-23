/* What Cobble sounds like: a small voice from inside a rock, gravel when he moves, and bright runs for his magic. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const ROCK = [[480, 200, 1], [1150, 300, .6], [2400, 500, .3]];
  const word = (k, at, d, a, b, o = {}) => k.chip(at, d, [[0, a], [1, b]], { w: k.throat(130, ROCK, .4), arp: [1, 1, .92], env: k.DOWN, ...o });
  const gravel = (k, at, n, g = .3) => Array.from({ length: n }, (_, i) => k.chip(at + i * .042, .025, [5200, 3100, 6900, 4100][i % 4], { w: 'metal', env: k.FADE, g: g * (1 - i / n / 1.4) }));
  PIXEL_MASCOTS.cobble.sounds = {
    hello: 'hello',
    make: {
      hello: k => k.mix([word(k, 0, .13, 98, 117), word(k, .16, .24, 147, 98), gravel(k, .05, 3, .15)]),
      laugh: k => k.mix([0, 1, 2, 3].map(i => [word(k, i * .125, .08, 165 - i * 8, 117), gravel(k, i * .125 + .03, 1, .2)]).flat(), { loud: .9 }),
      grunt: k => k.mix([word(k, 0, .17, 110, 82, { arp: [1, .84] }), gravel(k, .05, 3, .2)], { loud: .85 }),
      wah: k => k.mix(word(k, 0, .3, 262, 131, { vib: [14, 1.2] }), { loud: .85 }),
      yawn: k => k.mix([k.chip(0, .9, [[0, 87], [.35, 139], [1, 62]], { w: k.throat(130, ROCK, .4), arp: [1, 1, .92], env: k.SWELL }), gravel(k, .3, 8, .1)], { loud: .75 }),
      thud: k => k.mix([k.chip(0, .32, [[0, 175], [.3, 60], [1, 30]], { w: k.TRI, g: 2, env: k.DOWN }), k.chip(0, .4, [[0, 3600], [.2, 1200], [1, 260]], { w: 'noise', env: k.FADE }), gravel(k, .2, 7, .35)], { loud: 1.1 }),
      thump: k => k.mix([k.chip(0, .16, [[0, 160], [1, 45]], { w: k.TRI, g: 1.7, env: k.DOWN }), k.chip(0, .08, 1500, { w: 'noise', env: k.FADE }), gravel(k, .06, 4)], { loud: .9 }),
      magic: k => k.mix([k.chip(0, .26, [[0, 196], [1, 1568]], { duty: .125, arp: [1, 1.5], env: [[0, .2], [1, .8]] }), [84, 88, 91, 96, 100, 103].map((n, i) => k.chip(.26 + i * .05, .1, k.note(n), { duty: .5, env: k.FADE, g: .7 }))], { loud: .75, echo: [.14, .35] }),
      gem: k => k.mix([91, 98].map((n, i) => k.chip(i * .06, .16, k.note(n), { duty: .25, env: k.FADE })), { loud: .55, echo: [.12, .3] }),
      chip: k => k.mix(gravel(k, 0, 6, .7), { loud: .55 }),
      munch: k => k.mix([gravel(k, 0, 3, .8), word(k, 0, .05, 98, 82, { g: .5 })], { loud: .6 }),
      steam: k => k.mix(k.chip(0, .32, [[0, 7000], [1, 11000]], { w: 'noise', env: k.FADE }), { loud: .5 }),
      sneeze: k => k.mix([word(k, 0, .36, 87, 196, { env: [[0, .1], [1, .9]] }), k.chip(.42, .26, [[0, 9000], [1, 900]], { w: 'noise', env: k.FADE, g: 1.1 }), word(k, .42, .13, 262, 110), gravel(k, .55, 7, .4)]),
      rocket: k => k.mix([[0, 523], [.12, 659], [.24, 784]].map(([t, f]) => [k.chip(t, .1, [[0, f], [1, f * 2.2]], { duty: .25, g: .6 }), k.chip(t + .1, .2, [[0, 9000], [1, 1500]], { w: 'noise', env: k.FADE, g: .6 })]).flat(), { loud: .7 }),
      sad: k => k.mix([word(k, 0, .2, 147, 131), word(k, .24, .42, 123, 78, { vib: [7, .5] })], { loud: .8 }),
      roar: k => k.mix([k.chip(0, .8, [[0, 110], [.3, 165], [1, 55]], { duty: .25, arp: [1, .75, 1.12], env: k.SWELL }), k.chip(.1, .7, [[0, 900], [.4, 2600], [1, 500]], { w: 'noise', env: k.SWELL, g: .8 })], { loud: 1 }),
    },
    cues: {
      hello: { 6: 'hello' }, wave: { 4: 'hello' }, ask: { 4: 'hello' }, bow: { 8: 'hello' }, giggle: { 1: 'laugh', 24: 'laugh' }, hearts: { 1: 'gem' }, pop: { 8: 'pop' }, chip: { 12: 'chip', 34: 'laugh' },
      cast: { 8: 'magic' }, twirl: { 4: 'whoosh' }, relight: { 12: 'gem' }, glow: { 8: 'gem' }, crystals: { 10: 'gem', 26: 'gem' }, quantize: { 20: 'thump' }, gauge: { 6: 'gem' }, bubble: { 58: 'pop' },
      slam: { 10: 'grunt', 23: 'thud' }, land: { 0: 'thump' }, fall: { 1: 'wah' }, drag: { 1: 'grunt' }, shaken: { 1: 'wah' }, knock: again([1, 13], 'knock'), 'tap-foot': again([4, 16], 'knock'), pushups: { 6: 'grunt', 30: 'grunt' },
      yawn: { 7: 'yawn' }, stretch: { 8: 'yawn' }, wake: { 8: 'wah', 22: 'thump' }, sneeze: { 1: 'sneeze' }, grumpy: { 15: 'steam', 39: 'steam' }, overload: { 10: 'steam', 40: 'steam' }, dizzy: { 2: 'sad' }, cold: { 2: 'sad' },
      eat: again([12, 22, 32], 'munch'), stuffed: { 8: 'grunt' }, rumble: { 10: 'tummy' }, coin: { 38: 'coin' }, fireworks: { 5: 'rocket', 44: 'laugh' }, hattoss: { 6: 'hop' }, dance: { 2: 'laugh' }, 'cheer-all': { 2: 'laugh' }, hero: { 4: 'fanfare' },
      scared: { 1: 'wah' }, ko: { 2: 'wah', 20: 'thud' }, slip: { 1: 'wah', 26: 'thump' }, leap: { 3: 'hop' }, charge: { 4: 'magic' }, dragon: { 40: 'roar' }, 'fish-robbed': { 6: 'sad' },
    },
  };
}
