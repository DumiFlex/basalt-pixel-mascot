/* What Brick sounds like: short, dry and square. Clay on clay, two pincers, and a very small voice. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  const say = (k, at, d, f, o = {}) => k.chip(at, d, f, { duty: .5, env: k.FADE, ...o });
  const tock = (k, at, f = 300, g = 1) => [k.chip(at, .07, [[0, f], [1, f * .55]], { w: k.TRI, env: k.DOWN, g: 1.4 * g }), k.chip(at, .015, 6000, { w: 'metal', g: .5 * g })];
  const meal = { 30: 'crunch', 46: 'crunch', 62: 'crunch' };
  PIXEL_MASCOTS.brick.sounds = {
    hello: 'click',
    little: 'lump',
    make: {
      lump: k => k.mix([say(k, 0, .06, 523), say(k, .09, .09, [[0, 587], [1, 698]])], { loud: .5 }),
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
      click: { 4: 'click', 24: 'click' }, dance: { 1: 'click', 13: 'click', 25: 'click', 37: 'click' }, hammer: again([8, 24, 40], 'hammer'), clang: { 9: 'clang', 20: 'yelp' }, stomp: { 9: 'thump' }, snip: { 17: 'click' }, crack: { 7: 'crack' }, dent: { 16: 'squish' }, tall: { 12: 'squish' }, press: { 10: 'squish' }, pinch: { 11: 'click' }, poked: { 1: 'squish' }, melt: { 20: 'squish' },
      wave: { 2: 'hm' }, ask: { 4: 'hm' }, hearts: { 4: 'hm' }, nuzzle: { 6: 'hm' }, ruffle: { 3: 'happy' }, knock: again([6, 14, 22], 'knock'), call: { 3: 'clang' }, thanks: { 6: 'happy' }, party: { 7: 'happy' }, proud: { 12: 'fanfare' }, heropose: { 6: 'fanfare' }, hug: { 57: 'yelp' }, lift: { 40: 'thump' },
      tantrum: { 1: 'sad' }, dizzy: { 2: 'sad' }, sulk: { 4: 'sad' }, faint: { 4: 'yelp', 22: 'thump' }, yawn: { 5: 'yawn' }, sneeze: { 13: 'pop' }, wake: { 4: 'yelp', 17: 'thump' }, stretch: { 10: 'yawn' }, tummy: { 8: 'tummy' }, full: { 6: 'hm' }, drink: { 31: 'gulp', 44: 'gulp', 57: 'gulp' },
      ...Object.fromEntries(['eat', 'eat-cheese', 'eat-waffle', 'eat-cake', 'eat-lump'].map(a => [a, meal])), 'eat-soup': { 31: 'gulp', 44: 'gulp', 57: 'gulp' },
      drag: { 1: 'yelp' }, shaken: { 1: 'yelp' }, fall: { 1: 'yelp' }, land: { 0: 'thump' }, scared: { 1: 'yelp' }, down: { 1: 'yelp', 16: 'thump' }, slip: { 1: 'yelp', 22: 'thump' }, diving: { 5: 'whoosh' }, takeoff: { 6: 'whoosh' }, touchdown: { 14: 'thump' }, jump: { 3: 'hop' }, grow: { 6: 'levelup' }, coin: { 40: 'coin' },
      jenga: { 88: 'rubble' }, another: { 30: 'hammer', 60: 'hammer', 104: 'rubble', 107: 'yelp' }, igloo: { 124: 'rubble' }, anvil: { 20: 'hm', 53: 'clang', 72: 'thump', 100: 'happy' }, qblock: { 45: 'coin', 69: 'coin', 93: 'knock' }, golem: { 20: 'scribble', 58: 'thump', 74: 'thump', 90: 'thump', 106: 'thump', 130: 'hm' }, claw: { 20: 'engine', 60: 'creak', 106: 'thump', 111: 'happy' }, copper: { 15: 'thump', 48: 'yelp', 107: 'thump', 121: 'thump', 133: 'thump', 146: 'sad' }, dominos: { ...again([46, 54, 62, 70], 'knock'), 90: 'thump' }, rubik: { ...again([30, 44, 58, 72, 86, 100, 114, 128], 'click'), 142: 'fanfare' }, oz: { 30: 'twinkle', 66: 'click', 80: 'click', 94: 'click', 100: 'wind', 135: 'happy' }, portal: { 20: 'laser', 60: 'whoosh', 90: 'laser', 124: 'thump', 136: 'happy' }, 'steal-blocks': { 97: 'thump', 112: 'levelup' }, 'steal-boulder': { 10: 'rubble', 48: 'thump', 88: 'thump', 110: 'hm' }, 'steal-sword': { 20: 'clang', 108: 'fanfare' },
      woozy: { 8: 'sad' }, give: { 11: 'thump', 30: 'hm' }, take: { 14: 'click' }, hungry: { 22: 'tummy', 70: 'sad' }, getup: { 7: 'hm', 20: 'thump' }, off: { 3: 'click', 15: 'thump' }, skate: { 2: 'ice', 26: 'ice' },
      bits: { 9: 'crack', 32: 'knock', 55: 'sad', 72: 'click' }, measure: { 9: 'hm', 35: 'clink', 93: 'happy' }, groove: { 12: 'riff', 60: 'riff' }, pebble: { 14: 'knock', 47: 'hm', 64: 'lump', 96: 'happy' },
      load: { 4: 'fire', 34: 'hm' }, drill: { 5: 'buzz', 35: 'buzz' }, snore: { 11: 'snore', 67: 'snore' }, block: { 3: 'thump', 22: 'hm' }, roll: { 4: 'rubble', 29: 'rubble', 61: 'thump' }, fly: { 7: 'squeak', 31: 'wind' },
      beg: { 13: 'clang', 27: 'hm', 83: 'sad' }, ball: { 23: 'knock', 39: 'boing', 55: 'knock', 71: 'boing', 83: 'happy' }, bricks: { 18: 'knock', 49: 'knock', 81: 'knock', 106: 'thump', 127: 'happy' },
      paint: { 28: 'scribble', 47: 'scribble', 74: 'squish', 114: 'happy' }, tea: { 10: 'clink', 32: 'slurp', 60: 'hm', 85: 'clink' }, yoyo: { 13: 'whoosh', 61: 'whoosh', 76: 'whoosh', 90: 'click', 111: 'happy' },
      potter: { 35: 'squish', 49: 'clang', 64: 'yelp', 82: 'happy' }, crew: { 3: 'hm', 21: 'lump' }, teach: { 23: 'knock', 34: 'lump', 54: 'knock', 74: 'lump', 86: 'happy' },
      pyramid: { 9: 'wind', 46: 'thump', 70: 'thump', 121: 'crumble', 135: 'happy' }, pottery: { 24: 'strings', 51: 'squish', 90: 'squish', 122: 'yelp', 149: 'happy' },
      morph: { 6: 'squish', 30: 'squish', 60: 'squish', 90: 'camera', 117: 'squish', 152: 'happy' }, dali: { 8: 'slide', 47: 'tick', 90: 'tick', 135: 'squish', 154: 'hm' },
      rave: { 10: 'techno', 64: 'techno', 120: 'happy' }, wilson: { 9: 'waves', 27: 'hm', 66: 'waves', 102: 'yelp', 138: 'sad' }, thinker: { 11: 'strings', 80: 'hm', 110: 'tick', 158: 'click' },
      shuffle: { 14: 'funk', 94: 'click', 104: 'funk' }, dig: { 8: 'rustle', 40: 'hammer', 60: 'hammer', 90: 'scrape', 106: 'yelp', 137: 'twinkle', 151: 'happy' }, kiln: { 17: 'creak', 40: 'fire', 86: 'fire', 110: 'bell', 130: 'happy' },
      snowcube: { 6: 'snow', 30: 'snow', 57: 'thump', 100: 'hm', 150: 'happy' }, 'steal-slab': { 17: 'organ', 60: 'hm', 101: 'happy', 131: 'thump' },
    },
    /* what he does all day: only heard when you asked to see it */
    soft: {
      idle: { 3: 'hm' }, sway: { 25: 'knock' }, stare: { 29: 'hm' }, pace: { 8: 'knock', 24: 'knock', 40: 'knock' }, read: { 5: 'page', 30: 'hm' }, walk: { 6: 'step', 18: 'step', 30: 'step', 42: 'step' },
      run: { 12: 'knock', 28: 'knock', 44: 'knock' }, flee: { 2: 'knock', 14: 'knock', 26: 'knock', 38: 'knock' }, sneak: { 9: 'step', 40: 'step' }, roof: { 22: 'hm' }, peek: { 15: 'hm' },
      carry: { 3: 'step', 15: 'step', 27: 'step', 39: 'step' }, think: { 3: 'knock', 22: 'knock' }, ponder: { 38: 'hm' }, work: { 4: 'keys', 24: 'keys' }, rush: { 4: 'keys', 18: 'keys', 30: 'keys' }, scribe: { 5: 'squish', 52: 'squish' },
      sleep: { 23: 'snore', 71: 'snore' },
    },
  };
}
