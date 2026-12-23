/* What Brick sounds like: short, dry and square. Clay on clay, two pincers, and a very small voice. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const say = (k, at, d, f, o = {}) => k.chip(at, d, f, { duty: .5, env: k.FADE, ...o });
  const tock = (k, at, f = 300, g = 1) => [k.chip(at, .07, [[0, f], [1, f * .55]], { w: k.TRI, env: k.DOWN, g: 1.4 * g }), k.chip(at, .015, 6000, { w: 'metal', g: .5 * g })];
  const meal = { 30: 'crunch', 46: 'crunch', 62: 'crunch' };
  PIXEL_MASCOTS.brick.sounds = {
    hello: 'click',
    make: {
      click: k => k.mix([tock(k, 0, 900), tock(k, .11, 1100)].flat(), { loud: .75 }),
      hm: k => k.mix([say(k, 0, .08, 196), say(k, .1, .12, 220)], { loud: .6 }),
      happy: k => k.mix([say(k, 0, .07, 262), say(k, .09, .07, 330), say(k, .18, .16, 392)], { loud: .75 }),
      sad: k => k.mix([say(k, 0, .14, 220), say(k, .17, .3, [[0, 185], [1, 147]])], { loud: .65 }),
      yelp: k => k.mix(say(k, 0, .16, [[0, 262], [.4, 587], [1, 392]]), { loud: .75 }),
      yawn: k => k.mix(say(k, 0, .8, [[0, 147], [.4, 247], [1, 110]], { env: k.SWELL }), { loud: .55 }),
      clang: k => k.mix([k.chip(0, .5, 1240, { w: 'metal', env: k.DOWN }), k.chip(0, .5, [[0, 523], [1, 519]], { duty: .125, env: k.DOWN, g: .8 })], { loud: .85, echo: [.14, .25] }),
      hammer: k => k.mix([k.chip(0, .06, [[0, 330], [1, 120]], { w: k.TRI, g: 1.6, env: k.DOWN }), k.chip(0, .1, 2600, { w: 'metal', g: .5, env: k.DOWN })], { loud: .75 }),
      crack: k => k.mix([0, .05, .13].map((t, i) => k.chip(t, .05, 7000 - i * 1500, { w: 'noise', env: k.DOWN })).concat(tock(k, .02, 420)), { loud: .8 }),
      crunch: k => k.mix([0, .09].map((t, i) => k.chip(t, .06, 1700 - i * 400, { w: 'noise', env: k.FADE })), { loud: .6 }),
      rubble: k => k.mix([0, .06, .11, .19, .27, .38].flatMap((t, i) => [...tock(k, t, 260 - i * 22, 1 - i * .1), k.chip(t, .06, 1500, { w: 'noise', env: k.FADE, g: .5 })]), { loud: .9 }),
      squish: k => k.mix([k.chip(0, .18, [[0, 180], [.5, 420], [1, 140]], { w: k.TRI }), k.chip(0, .16, [[0, 900], [1, 2400]], { w: 'noise', g: .3, env: k.SWELL })], { loud: .65 }),
    },
    cues: {
      click: { 4: 'click', 24: 'click' }, dance: { 1: 'click', 13: 'click', 25: 'click', 37: 'click' }, hammer: again([8, 24, 40], 'hammer'), clang: { 9: 'clang' }, stomp: { 9: 'thump' }, snip: { 17: 'click' }, crack: { 7: 'crack' }, dent: { 16: 'squish' }, tall: { 12: 'squish' }, press: { 10: 'squish' }, pinch: { 11: 'click' }, poked: { 1: 'squish' }, melt: { 20: 'squish' },
      wave: { 2: 'hm' }, ask: { 4: 'hm' }, hearts: { 4: 'hm' }, nuzzle: { 6: 'hm' }, ruffle: { 3: 'happy' }, knock: again([6, 14, 22], 'knock'), call: { 3: 'clang' }, thanks: { 6: 'happy' }, party: { 7: 'happy' }, proud: { 12: 'fanfare' }, heropose: { 6: 'fanfare' }, hug: { 57: 'yelp' }, lift: { 40: 'thump' },
      tantrum: { 1: 'sad' }, dizzy: { 2: 'sad' }, sulk: { 4: 'sad' }, faint: { 4: 'yelp', 22: 'thump' }, yawn: { 5: 'yawn' }, sneeze: { 13: 'pop' }, wake: { 4: 'yelp' }, stretch: { 10: 'yawn' }, tummy: { 8: 'tummy' }, full: { 6: 'hm' }, drink: { 31: 'gulp', 44: 'gulp', 57: 'gulp' },
      ...Object.fromEntries(['eat', 'eat-cheese', 'eat-waffle', 'eat-cake', 'eat-lump'].map(a => [a, meal])), 'eat-soup': { 31: 'gulp', 44: 'gulp', 57: 'gulp' },
      drag: { 1: 'yelp' }, shaken: { 1: 'yelp' }, fall: { 1: 'yelp' }, land: { 0: 'thump' }, scared: { 1: 'yelp' }, down: { 1: 'yelp', 16: 'thump' }, slip: { 1: 'yelp' }, diving: { 5: 'whoosh' }, takeoff: { 6: 'whoosh' }, touchdown: { 14: 'thump' }, jump: { 3: 'hop' }, grow: { 6: 'levelup' }, coin: { 40: 'coin' },
      jenga: { 88: 'rubble' }, another: { 104: 'rubble' }, igloo: { 124: 'rubble' }, anvil: { 53: 'clang', 72: 'thump' }, qblock: { 45: 'coin', 69: 'coin', 93: 'knock' }, golem: again([58, 74, 90, 106], 'thump'), claw: { 106: 'thump' }, copper: again([15, 107, 121, 133], 'thump'), dominos: { ...again([46, 54, 62, 70], 'knock'), 90: 'thump' }, rubik: { ...again([30, 44, 58, 72, 86, 100, 114, 128], 'click'), 142: 'fanfare' }, oz: { ...again([66, 80, 94], 'click') }, portal: { 124: 'thump' }, 'steal-blocks': { 97: 'thump', 112: 'levelup' }, 'steal-boulder': { 48: 'thump' }, 'steal-sword': { 20: 'clang', 108: 'fanfare' },
    },
  };
}
