/* What Bruno sounds like: low and in no hurry, on the machine's soft voice. The high notes are the bird's. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const CHEST = [[330, 160, 1], [820, 260, .45], [1700, 500, .15]];
  const hum = (k, at, d, f, o = {}) => k.chip(at, d, f, { w: k.throat(130, CHEST), env: k.DOWN, ...o });
  const tweet = (k, at, notes, g = .4) => notes.map((n, i) => k.chip(at + i * .085, .06, [[0, k.note(n)], [.5, k.note(n + 4)], [1, k.note(n)]], { duty: .5, g }));
  PIXEL_MASCOTS.bruno.sounds = {
    hello: 'hello',
    make: {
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
      ball: again([16, 40, 64], 'knock'), coin: { 22: 'tweet', 44: 'coin' }, grow: { 6: 'levelup' },
    },
  };
}
