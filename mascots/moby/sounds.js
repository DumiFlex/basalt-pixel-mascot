/* What Moby sounds like: long, round notes that answer themselves from far away, and a lot of water. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const sing = (k, at, d, f, o = {}) => k.chip(at, d, f, { w: k.table(t => Math.sin(6.2832 * t) + .28 * Math.sin(12.566 * t) + .12 * Math.sin(18.85 * t)), env: k.SWELL, vib: [5, .25], ...o });
  const drop = (k, at, f, g = 1) => k.chip(at, .07, [[0, f], [1, f * 2.3]], { w: k.TRI, env: k.DOWN, g });
  const FAR = [.24, .4];
  const meal = { 13: 'gulp', 26: 'munch', 38: 'munch' };
  PIXEL_MASCOTS.moby.sounds = {
    hello: 'song',
    make: {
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
      party: { 7: 'happy', 30: 'thump' }, dance: { 1: 'happy' }, proud: { 3: 'fanfare' }, heropose: { 6: 'fanfare' }, smash: { 30: 'thump' }, tantrum: { 1: 'sad', 20: 'puff' }, dizzy: { 2: 'sad' }, sulk: { 4: 'sad' }, faint: { 4: 'yelp', 22: 'thump' },
      yawn: { 5: 'yawn' }, banana: { 6: 'hm' }, sneeze: { 13: 'sneeze' }, gulp: again([11, 35], 'gulp'), wake: { 4: 'yelp', 17: 'thump' }, stretch: { 10: 'yawn' }, drink: { 16: 'gulp', 36: 'gulp', 61: 'puff' }, tummy: { 8: 'tummy' }, full: { 6: 'hm' },
      ...Object.fromEntries(['eat', 'eat-krill', 'eat-kelp', 'eat-fish', 'eat-sushi', 'eat-cone'].map(a => [a, meal])),
      drag: { 1: 'yelp' }, shaken: { 1: 'yelp' }, woozy: { 13: 'bubbles' }, fall: { 1: 'yelp' }, land: { 0: 'thump' }, scared: { 1: 'yelp' }, down: { 1: 'yelp', 16: 'thump' }, slip: { 1: 'yelp' }, diving: { 5: 'whoosh' }, takeoff: { 6: 'whoosh' }, touchdown: { 10: 'thump' }, jump: { 3: 'hop' }, grow: { 6: 'levelup' },
      ball: { 20: 'knock' }, balloon: { 100: 'pop' },
    },
  };
}
