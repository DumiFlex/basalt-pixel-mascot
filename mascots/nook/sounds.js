/* What Nook sounds like: somebody talking from inside a small house, with a door, a blind and a doorbell to go with it. */
{
  const again = (l, what) => Object.fromEntries(l.map(f => [f, what]));
  /* he talks through the window, so it is a small round voice with a room behind it */
  const talk = (k, at, d, l, o = {}) => {
    const p = [l].flat(),
      f = p.length < 2 ? p[0] : p.map((v, i) => [i / (p.length - 1), v]);
    return k.chip(at, d, f, { w: k.throat(p[p.length >> 1], [[480, 220, 1], [1150, 300, 0.45]], 0.7), env: k.FADE, ...o }); // prettier-ignore
  };
  const say = (k, l, loud = 0.65) => k.mix(l.map(([at, d, f, o]) => talk(k, at, d, f, o)), { loud, echo: [0.07, 0.22] }); // prettier-ignore
  const wood = (k, at, f, g = 1) => [
    k.chip(at, 0.07, [[0, f * 1.6], [1, f]], { w: k.TRI, env: k.DOWN, g: 1.3 * g }), // prettier-ignore
    k.chip(at, 0.03, 2600, { w: 'noise', env: k.DOWN, g: 0.5 * g }),
  ];
  const slats = (k, n, a, b) => Array.from({ length: n }, (_, i) => k.chip(i * 0.035, 0.022, a + ((b - a) * i) / n, { w: 'noise', env: k.DOWN, g: 0.8 })); // prettier-ignore
  const meal = { 39: 'munch', 50: 'munch', 70: 'munch', 88: 'happy' };
  /* he goes down for it, rummages about, and there it is; afterwards it flies back in, and something in there breaks */
  const got = { 5: 'rummage', 14: 'pop' },
    thrown = { 9: 'whoosh', 21: 'crash', 34: 'hm' },
    put = { 9: 'whoosh', 17: 'thump' };
  PIXEL_MASCOTS.nook.sounds = {
    hello: 'doorbell',
    little: 'cheep',
    tone: 64,
    sing: (k, n, d) => talk(k, 0, d, k.note(n), { env: k.sung(d), g: 1.1 }),
    make: {
      cheep: k => k.mix([talk(k, 0, 0.07, [880, 1047]), talk(k, 0.09, 0.12, [988, 1319])], { loud: 0.5, echo: [0.07, 0.2] }),
      happy: k => say(k, [[0, 0.09, 330], [0.1, 0.09, 415], [0.2, 0.2, [494, 523]]]), // prettier-ignore
      hm: k => say(k, [[0, 0.1, 262], [0.12, 0.17, [277, 311]]]), // prettier-ignore
      sad: k => say(k, [[0, 0.16, 330], [0.18, 0.16, 294], [0.36, 0.36, [262, 208]]]), // prettier-ignore
      yelp: k => say(k, [[0, 0.22, [392, 880, 587]]], 0.72), // prettier-ignore
      yawn: k => say(k, [[0, 0.95, [208, 370, 330, 147], { env: k.SWELL, vib: [5, 0.4] }]]), // prettier-ignore
      chuckle: k => say(k, [0, 1, 2, 3, 4].map(i => [i * 0.1, 0.07, [494, 440, 523, 440, 392][i]]), 0.6),
      grumble: k => say(k, [[0, 0.12, [175, 156]], [0.15, 0.1, 165], [0.28, 0.28, [156, 117]]], 0.7), // prettier-ignore
      munch: k => k.mix([0, 0.11, 0.22].flatMap(at => [k.chip(at, 0.06, 1500, { w: 'noise', env: k.DOWN, g: 0.8 }), talk(k, at, 0.05, 220, { g: 0.6 })]), { loud: 0.55 }), // prettier-ignore
      /* ding, and a little lower dong */
      doorbell: k => k.mix([[0, 659], [0.32, 523]].flatMap(([at, f]) => [k.chip(at, 0.7, f, { w: k.TRI, env: k.FADE }), k.chip(at, 0.3, f * 4, { w: k.TRI, env: k.DOWN, g: 0.25 })]), { loud: 0.65, echo: [0.16, 0.25] }), // prettier-ignore
      blind: k => k.mix([...slats(k, 9, 2600, 1500), ...wood(k, 0.33, 170, 0.8)], { loud: 0.55 }),
      blindup: k => k.mix(slats(k, 11, 1400, 4200), { loud: 0.5 }),
      door: k => k.mix([k.chip(0, 0.06, [[0, 210], [1, 60]], { w: k.TRI, env: k.DOWN, g: 1.7 }), k.chip(0, 0.12, 1900, { w: 'noise', env: k.DOWN, g: 0.9 }), ...wood(k, 0.13, 140, 0.4)], { loud: 0.8, echo: [0.09, 0.25] }), // prettier-ignore
      rummage: k => k.mix([[0, 180], [0.09, 260], [0.16, 150], [0.27, 300], [0.36, 200]].flatMap(([at, f], i) => [...wood(k, at, f, 0.7), i % 2 ? k.chip(at, 0.05, 5200, { w: 'metal', env: k.DOWN, g: 0.4 }) : []]), { loud: 0.55 }), // prettier-ignore
      /* whatever that was, it was not alone on the shelf */
      crash: k =>
        k.mix(
          [
            k.chip(0, 0.3, [[0, 5200], [1, 900]], { w: 'noise', env: k.DOWN, g: 1.1 }), // prettier-ignore
            ...wood(k, 0, 110, 1.2),
            ...[0.05, 0.13, 0.2, 0.31, 0.46].map((at, i) =>
              k.chip(at, 0.09, [1900, 2600, 2200, 3100, 2700][i], { w: 'metal', env: k.DOWN, g: 0.8 - i * 0.1 }),
            ),
            ...wood(k, 0.52, 240, 0.5),
          ],
          { loud: 0.75, echo: [0.08, 0.2] },
        ),
      snip: k => k.mix([k.chip(0, 0.05, [[0, 3200], [1, 5200]], { w: 'metal', env: k.DOWN }), k.chip(0.07, 0.05, 6200, { w: 'metal', env: k.DOWN, g: 1.2 })], { loud: 0.6 }), // prettier-ignore
      /* a switch: down, and it snaps */
      click: k => k.mix([0, 0.045].map((t, i) => k.chip(t, 0.018, 1900 + 1300 * i, { w: 'metal', env: k.FADE })), { loud: 0.4 }),
      ding: k => k.mix([k.chip(0, 0.6, 1175, { w: k.TRI, env: k.FADE }), k.chip(0, 0.25, 3525, { w: k.TRI, env: k.DOWN, g: 0.3 })], { loud: 0.6, echo: [0.1, 0.25] }), // prettier-ignore
      /* the whole house comes down on both feet */
      floor: k => k.mix([k.chip(0, 0.16, [[0, 150], [1, 45]], { w: k.TRI, env: k.DOWN, g: 1.8 }), k.chip(0, 0.07, 1300, { w: 'noise', env: k.DOWN, g: 0.7 }), k.chip(0.1, 0.05, 4200, { w: 'metal', env: k.DOWN, g: 0.3 }), k.chip(0.17, 0.05, 4700, { w: 'metal', env: k.DOWN, g: 0.2 })], { loud: 0.8 }), // prettier-ignore
      cluck: k => k.mix([0, 0.12, 0.22].flatMap((at, i) => k.chip(at, i < 2 ? 0.07 : 0.2, i < 2 ? 520 : [[0, 560], [0.4, 900], [1, 620]], { duty: 0.25, env: k.DOWN, g: 0.9 })), { loud: 0.55 }), // prettier-ignore
      blast: k => k.mix([k.chip(0, 0.05, 6000, { w: 'noise', g: 1.2 }), k.chip(0.01, 0.4, [[0, 3000], [1, 300]], { w: 'noise', env: k.FADE }), k.chip(0.01, 0.2, [[0, 160], [1, 50]], { w: k.TRI, env: k.DOWN, g: 1.5 })], { loud: 0.8 }), // prettier-ignore
    },
    ends: {
      types: { first: { 8: 'creak', 18: 'thump' }, last: { 4: 'creak' } },
      tunes: { first: { 2: 'creak', 14: 'click', 19: 'click' }, last: { 14: 'click', 20: 'creak' } },
      bell: { first: got, last: thrown },
      sign: { first: { ...got, 30: 'slide' }, last: thrown },
      beg: { first: got, last: thrown },
      hammer: { first: { ...got, 31: 'tick' }, last: thrown },
      work: { first: { 6: 'crack', 14: 'crack', 26: 'creak' }, last: { 4: 'slide' } },
      rush: { first: { 4: 'keys', 16: 'keys', 27: 'creak' }, last: { 6: 'rustle', 18: 'rustle', 30: 'thump' } },
      scribe: { first: { 6: 'creak', 20: 'rustle' }, last: { 10: 'rustle', 30: 'creak' } },
      torch: { first: { 7: 'click', 20: 'click' }, last: { 9: 'click' } },
      read: { first: { 5: 'rummage', 13: 'pop', 28: 'wind' }, last: { 6: 'thump', 18: 'whoosh', 25: 'thump' } },
      bare: { first: { 4: 'blind', 18: 'blindup' }, last: { 4: 'blind', 18: 'blindup' } },
      dusting: { first: got, last: put },
      flag: { first: got, last: put },
      shovel: { first: got, last: thrown },
      squeeze: { first: got, last: put },
      unpack: { first: { 6: 'patter' }, last: { 8: 'patter' } },
      sleep: { first: { 6: 'hm', 18: 'yawn', 40: 'blind' } },
      nightcap: { first: { 6: 'yawn', 34: 'click' } },
    },
    cues: {
      well: { 6: 'click', 16: 'click' },
      tunes: { 0: 'groove' },
      nod: { 0: 'groove' },
      run: { 10: 'rummage' },
      shovel: { 8: 'rustle', 18: 'whoosh', 35: 'rustle', 45: 'whoosh', 62: 'rustle', 72: 'happy', 86: 'whoosh', 92: 'floor', 99: 'grumble' },
      roll: { 0: 'floor', 12: 'thump', 24: 'crash', 30: 'yelp', 36: 'thump' },
      flee: { 2: 'yelp', 26: 'yelp', 38: 'rummage' },
      dizzy: { 2: 'sad', 26: 'creak' },
      faint: { 5: 'yelp', 18: 'crash', 40: 'hm', 66: 'floor' },
      wake: { 4: 'yelp', 17: 'floor', 32: 'hm' },
      stretch: { 8: 'yawn', 30: 'creak', 54: 'happy' },
      ask: { 4: 'hm' },
      knock: { 8: 'knock', 14: 'knock', 20: 'knock' },
      hearts: { 6: 'happy', 26: 'chuckle' },
      nuzzle: { 6: 'creak', 26: 'hm' },
      ruffle: { 3: 'chuckle', 22: 'chuckle', 40: 'happy' },
      tickled: { 6: 'doorbell', 26: 'chuckle', 50: 'happy' },
      ring: { 3: 'doorbell', 28: 'hm', 58: 'happy' },
      bucket: { 6: 'rummage', 33: 'splash', 44: 'crackle', 60: 'chuckle' },
      drag: { 1: 'yelp', 25: 'creak' },
      shaken: { 1: 'crash' },
      woozy: { 4: 'sad', 20: 'rummage' },
      fall: { 1: 'yelp' },
      land: { 1: 'floor', 14: 'rummage', 36: 'hm' },
      jump: { 7: 'hop', 25: 'floor' },
      give: { 8: 'creak', 23: 'thump', 40: 'happy' },
      take: { 10: 'pop' },
      hungry: { 8: 'tummy', 52: 'hm' },
      full: { 8: 'hm', 52: 'creak' },
      tummy: { 20: 'tummy' },
      grow: { 6: 'levelup', 26: 'creak', 44: 'happy' },
      scared: { 1: 'yelp', 14: 'rummage', 27: 'rummage' },
      down: { 1: 'yelp', 14: 'crash' },
      getup: { 6: 'hm', 24: 'floor', 32: 'happy' },
      slip: { 1: 'yelp', 22: 'crash', 46: 'grumble' },
      diving: { 5: 'whoosh', 20: 'floor' },
      off: { 3: 'click', 9: 'blind' },
      skate: { 2: 'ice', 26: 'ice' },
      coin: { 8: 'rummage', 34: 'whoosh', 46: 'coin' },
      yawn: { 5: 'yawn' },
      sneeze: { 6: 'yawn', 19: 'pop', 32: 'blind', 58: 'hm' },
      blinds: { 5: 'blind', 27: 'blindup', 47: 'blind', 61: 'blindup', 76: 'happy' },
      switch: { 10: 'click', 24: 'click', 34: 'click', 62: 'click', 70: 'happy', 90: 'click' },
      mouse: { 14: 'squeak', 58: 'crackle', 68: 'squeak', 106: 'hm' },
      water: { 6: 'rummage', 27: 'thump', 40: 'drip', 52: 'twinkle', 92: 'creak' },
      bird: { 6: 'flap', 22: 'hop', 36: 'whistle', 66: 'happy', 78: 'whistle', 110: 'flap' },
      dusting: { 6: 'rustle', 18: 'rustle', 30: 'rustle', 42: 'rustle' },
      wave: { 2: 'happy' },
      bell: { 2: 'bell', 18: 'bell' },
      sign: { 4: 'thump', 34: 'hm' },
      slam: { 6: 'grumble', 14: 'door', 44: 'blindup', 58: 'blind' },
      burnt: { 12: 'fire', 26: 'yelp', 44: 'buzz', 76: 'sad' },
      error: { 9: 'buzz', 22: 'pop', 31: 'pop', 40: 'pop', 49: 'pop', 78: 'sad' },
      beg: { 6: 'tummy', 44: 'hm' },
      rave: { 0: 'techno' },
      flag: { 4: 'whoosh', 24: 'happy' },
      ribbon: { 10: 'whoosh', 24: 'rummage', 50: 'snip', 62: 'fanfare' },
      party: { 4: 'happy', 17: 'floor', 39: 'floor', 50: 'chuckle' },
      heropose: { 3: 'wind', 17: 'floor', 28: 'fanfare' },
      call: { 9: 'boing', 28: 'cheep', 31: 'boing', 50: 'cheep' },
      crew: { 2: 'cheep' },
      teach: { 8: 'hm', 34: 'tiptoe', 66: 'cheep', 80: 'cheep' },
      thanks: { 8: 'pop', 20: 'cheep', 24: 'pop', 36: 'cheep' },
      squeeze: { 0: 'part' },
      ball: { 18: 'whoosh', 30: 'thump', 56: 'thump', 82: 'thump', 106: 'pop', 114: 'happy' },
      story: { 20: 'page', 36: 'hm', 52: 'page', 66: 'chuckle', 84: 'page', 90: 'knock' },
      paint: { 18: 'scribble', 34: 'scribble', 50: 'scribble', 66: 'scribble', 90: 'happy', 124: 'bubbles' },
      stargaze: { 10: 'creak', 30: 'tick', 44: 'twinkle', 66: 'happy', 90: 'twinkle' },
      garden: { 24: 'thump', 32: 'drip', 44: 'bubbles', 60: 'twinkle', 90: 'happy' },
      locked: { 20: 'click', 24: 'click', 36: 'blind', 52: 'hm', 60: 'yelp', 82: 'rummage', 113: 'blindup', 124: 'hm' },
      welcome: { 16: 'whoosh', 30: 'thump', 56: 'happy', 82: 'cheep' },
      bath: { 22: 'splash', 34: 'bubbles', 50: 'squeak', 66: 'ditty', 118: 'gulp', 130: 'happy' },
      gramophone: { 22: 'creak', 30: 'crackle', 36: 'waltz', 122: 'scratch', 134: 'happy' },
      drink: { 20: 'slurp', 32: 'gulp', 56: 'gulp', 78: 'happy' },
      eat: meal,
      'eat-pie': meal,
      'eat-pickle': { ...meal, 50: 'crack' },
      'eat-sandwich': { ...meal },
      'eat-soup': { 39: 'slurp', 56: 'slurp', 72: 'gulp', 88: 'happy' },
      'eat-noodles': { 39: 'slurp', 54: 'slurp', 70: 'slurp', 88: 'happy' },
      /* easter eggs */
      matrix: { 12: 'techno', 44: 'whoosh', 56: 'whoosh', 90: 'hm', 118: 'drip', 126: 'tick', 152: 'happy' },
      lighthouse: { 8: 'waves', 22: 'horn', 40: 'shanty', 90: 'bell', 122: 'happy', 150: 'waves' },
      vim: { 12: 'keys', 32: 'buzz', 46: 'buzz', 60: 'keys', 79: 'buzz', 96: 'keys', 111: 'buzz', 124: 'keys', 138: 'cheep', 162: 'crack', 182: 'happy' }, // prettier-ignore
      sudo: { 24: 'cheep', 60: 'grumble', 86: 'cheep', 113: 'hm', 130: 'rummage', 172: 'cheep' },
      fork: { 6: 'slide', 27: 'clang', 40: 'boing', 66: 'pop', 86: 'happy', 124: 'hm', 162: 'whoosh', 176: 'tada' },
      rooms: { 6: 'ragtime', 36: 'boing', 56: 'boing', 76: 'boing', 96: 'boing', 116: 'boing', 144: 'choir', 186: 'happy' },
      baba: { 10: 'cluck', 40: 'organ', 72: 'cluck', 80: 'rustle', 96: 'rustle', 116: 'creak', 126: 'pop', 142: 'hm', 150: 'cluck' },
      bigbad: { 4: 'monster', 50: 'hm', 66: 'wind', 82: 'wind', 118: 'wind', 134: 'wind', 160: 'boom', 170: 'chuckle', 188: 'slide' }, // prettier-ignore
      rear: { 6: 'rummage', 20: 'suspense', 70: 'tick', 120: 'click', 158: 'sting', 170: 'yelp', 198: 'hm' },
      whack: { 6: 'arcade', 30: 'thump', 56: 'thump', 82: 'thump', 108: 'thump', 116: 'chuckle', 140: 'happy', 168: 'whoosh' },
      puppet: { 18: 'ragtime', 76: 'cheep', 90: 'cheep', 132: 'thump', 140: 'thump', 148: 'thump', 176: 'happy' },
      train: { 22: 'creak', 26: 'whistle', 44: 'engine', 72: 'montage', 104: 'whistle', 134: 'happy', 180: 'bell' },
      lift: { 10: 'door', 16: 'bossa', 28: 'ding', 72: 'ding', 78: 'disco', 114: 'ding', 156: 'hm', 188: 'door' },
      advent: { 10: 'musicbox', 24: 'blindup', 66: 'blindup', 108: 'blindup', 150: 'blindup', 158: 'tada', 176: 'happy' },
      narnia: { 10: 'rummage', 24: 'creak', 34: 'snowtune', 60: 'snow', 84: 'snow', 122: 'hm', 178: 'happy' },
      tumble: { 8: 'door', 18: 'bubbles', 40: 'waltz', 60: 'splash', 112: 'engine', 130: 'rummage', 148: 'ding', 162: 'sad' },
      tap: { 6: 'drip', 14: 'drip', 24: 'waves', 50: 'bubbles', 72: 'gulp', 84: 'bubbles', 126: 'splash', 134: 'flap', 164: 'happy' }, // prettier-ignore
      magritte: { 12: 'romance', 34: 'hm', 60: 'hm', 106: 'munch', 122: 'munch', 150: 'happy' },
      droste: { 16: 'rummage', 28: 'space', 62: 'hm', 80: 'hm', 100: 'wind', 154: 'boing', 164: 'sad' },
      jack: { 8: 'blind', 14: 'musicbox', 80: 'rummage', 97: 'boing', 100: 'cheep', 112: 'chuckle', 172: 'creak', 188: 'happy' },
      rmrf: { 8: 'keys', 42: 'click', 48: 'slide', 90: 'wind', 124: 'keys', 150: 'magic', 188: 'happy' },
      rubber: { 6: 'squeak', 36: 'hm', 50: 'hm', 66: 'hm', 80: 'hm', 94: 'hm', 142: 'ding', 166: 'happy', 200: 'squeak' },
      demons: { 16: 'riff', 50: 'grumble', 58: 'blast', 76: 'blast', 94: 'blast', 104: 'monster', 120: 'blast', 168: 'happy' },
      football: { 34: 'thump', 44: 'crack', 46: 'crash', 58: 'cheep', 84: 'grumble', 112: 'whoosh', 130: 'cheep', 158: 'blind', 164: 'thump', 174: 'thump' }, // prettier-ignore
      balcony: { 14: 'blind', 26: 'romance', 58: 'blindup', 72: 'happy', 112: 'whoosh', 126: 'cheep', 142: 'romance' },
      parcel: { 34: 'happy', 66: 'cheep', 86: 'rustle', 128: 'hm', 150: 'grumble', 186: 'rustle' },
      'steal-wire': { 20: 'snip', 36: 'snip', 52: 'snip', 66: 'happy' },
      'steal-door': { 6: 'blind', 36: 'crack', 54: 'crack', 72: 'crack', 96: 'blindup', 106: 'grumble' },
      'steal-hal': { 8: 'space', 30: 'cheep', 64: 'blindup', 72: 'happy', 118: 'boing', 128: 'cheep' },
      'steal-pass': { 14: 'heroic', 30: 'thump', 54: 'happy', 84: 'boing', 106: 'boing', 128: 'boing' },
      'steal-qblock': { 8: 'slide', 20: 'arcade', 56: 'coin', 82: 'coin', 108: 'coin', 122: 'hm', 156: 'floor' },
    },
    /* what he does all day: softer, unless you asked to see it */
    soft: {
      types: { 3: 'key', 8: 'key', 13: 'key', 18: 'key', 23: 'key', 28: 'key', 33: 'key', 38: 'key', 41: 'ding', 51: 'key', 56: 'key', 61: 'key', 66: 'key', 71: 'key', 76: 'key', 81: 'key', 86: 'key', 89: 'ding' }, // prettier-ignore
      idle: { 30: 'hm' },
      sway: { 24: 'creak', 72: 'creak' },
      sneak: { 12: 'creak', 36: 'creak' },
      roof: { 34: 'hm' },
      peek: { 14: 'hm', 72: 'creak' },
      lounge: { 10: 'creak', 46: 'whistle' },
      hide: { 8: 'rummage', 38: 'hm', 66: 'chuckle' },
      load: { 0: 'creak', 12: 'creak', 24: 'creak', 36: 'creak' },
      think: { 4: 'hm' },
      rounds: again([4, 12, 20, 28, 36, 52, 60, 68, 76, 84], 'step'),
      lamp: { 30: 'click', 34: 'click', 52: 'hm' },
      work: { 4: 'keys', 20: 'keys', 36: 'keys' },
      rush: { 2: 'keys', 12: 'keys', 22: 'keys', 32: 'keys', 42: 'keys' },
      scribe: { 6: 'creak', 26: 'rustle', 38: 'creak', 58: 'rustle' },
      unpack: { 13: 'thump', 37: 'thump', 61: 'thump' },
      torch: { 6: 'tick', 48: 'hm' },
      read: { 6: 'page', 40: 'hm', 66: 'page' },
      toolbox: { 6: 'clink', 18: 'clang', 30: 'clink', 52: 'rummage', 70: 'clink', 74: 'clang', 78: 'clink', 94: 'thump' },
      hammer: { 7: 'knock', 19: 'knock', 31: 'knock', 43: 'knock' },
      bare: { 4: 'creak', 60: 'hm' },
      sleep: { 24: 'snore', 72: 'snore' },
      snore: { 8: 'snore', 30: 'blindup', 56: 'snore', 78: 'blind' },
      nightcap: { 24: 'snore', 72: 'snore' },
    },
  };
}
