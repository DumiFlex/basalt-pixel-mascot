/* What the player needs to know about Salty: which animation fits which moment, what he eats, what he brings, what he
   can earn. The drawing is in art.js and the longer secrets are in secrets.js; the three run in one scope.
   The format is described in ../README.md. */
/* a small picture of its own */
const picture = (w, h, fn) => { const l = layer(), a = ox, b = oy, z = zoom; ox = 0; oy = 0; zoom = 1; fn(l); ox = a; oy = b; zoom = z; const px = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) px.push(l[y * W + x]); return { w, h, px }; };
const gemstone = (d, x, y, [a, b, c]) => part(d, t => { poly(t, [[x, y - 10], [x + 4, y - 6], [x + 2, y], [x - 2, y], [x - 4, y - 6]], b); poly(t, [[x + 1, y - 8], [x + 4, y - 6], [x + 2, y], [x + 1, y]], a); line(t, [[x - 1, y - 8], [x - 2, y - 5]], c); });
const SNACKS = { ember: [L0, L1, L2], frost: [ICE[0], ICE[1], ICE[3]], amethyst: ['#7a4fc0', '#a77ae6', '#e6d3ff'] };
for (const k in SNACKS) ITEMS[k] ??= (l, x, y) => gemstone(l, x, y, SNACKS[k]);

/* another colour of lava: everything that glows turns by so many degrees */
const GLOW = [...new Set([...HOT, L0, L1, L2, ...GEM, '#ffe9b0'])], LAVA = { blue: 185, green: 95, violet: 245 };
const turned = (hex, deg) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), c = M - m, l = (M + m) / 2, s = c ? c / (1 - Math.abs(2 * l - 1)) : 0;
  const h = (c ? (M === r ? ((g - b) / c + 6) % 6 : M === g ? (b - r) / c + 2 : (r - g) / c + 4) : 0) * 60 + deg, k = n => (n + h / 30) % 12, v = n => l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return '#' + [v(0), v(8), v(4)].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
};
const hue = c => { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), M = Math.max(r, g, b), m = Math.min(r, g, b), k = M - m; return k ? (M === r ? ((g - b) / k + 6) % 6 : M === g ? (b - r) / k + 2 : (r - g) / k + 4) * 60 : 0; };
const LAVAS = Object.fromEntries(Object.entries(LAVA).map(([k, deg]) => [k, new Map(GLOW.map(c => [c, turned(c, deg)]))]));

/* The cracks and the tip of the staff glow up and down, through colours that are in no list: the same mixes as in art.js, turned */
const glowing = (P, deg, to) => {
  const cool = mix(COLD, CLAY[1], P.clay), t = c => turned(c, deg), put = (a, b) => { if (a !== b && !to.has(a)) to.set(a, b); };
  if (P.glow > .05) for (const [a, b] of [[L1, L2], [L2, WHITE]]) P.glow < 1 ? put(mix(cool, a, P.glow), mix(cool, t(a), P.glow)) : put(mix(a, b, P.glow - 1), t(mix(a, b, P.glow - 1)));
  if (P.gem > .05) for (const a of GEM) P.gem < 1 ? put(mix('#5b5560', a, P.gem), mix('#5b5560', t(a), P.gem)) : put(mix(a, WHITE, (P.gem - 1) * .7), t(mix(a, WHITE, (P.gem - 1) * .7)));
  return to;
};

/* One frame, easing out of the one before: the pose glides, what was around him shrinks away, a costume goes in a puff. */
const worn_ = P => [P.hat, P.rod, P.moai, P.beard].join();
const frame = (id, f, o = {}) => {
  if (id === 'star-alone') { const d = layer(); ox = OX; oy = OY; ITEMS.star(d, 26, 14, f); return d; }
  const was = o.from, k = was?.P ? o.mix : 1, last = was?.P?._, opts = { ...o, joined: JOIN[last?.id]?.includes(id) }, P = poseAt(id, f, opts);
  if (k < 1) { for (const key in REST) P[key] = lerp(was.P[key], P[key], ease(k)); if (A[last.id].curl && !A[id].curl && k < .8) curl(P, .8 - k); }
  const d = render(P, opts);
  if (k < 1) { if (last.left > 5 && last.id !== id && !opts.joined) { was.rest ??= around(was.P, was.o); pieces(d, was.rest[0], 1 - k, true); pieces(d, was.rest[1], 1 - k); } if (worn_(was.P) !== worn_(P)) puff(d, k * 5 - 1, 0, 18, 1.2); }
  const c = LAVAS[o.lava] && glowing(P, LAVA[o.lava], new Map(LAVAS[o.lava])); if (c) for (let i = 0; i < d.length; i++) if (c.has(d[i])) d[i] = c.get(d[i]); d.P = P; d.o = opts; return d;
};

const THINGS = [
  { id: 'mug', name: 'Mug of lava', use: 'drink' }, { id: 'scroll', name: 'Scroll', use: 'scribe', says: true }, { id: 'marsh', name: 'Marshmallow', use: 'marshmallow' }, { id: 'star', name: 'Star', use: 'toss' }, { id: 'gift', name: 'Present', use: SCENES.gift, gives: 'snack' }, { id: 'book', name: 'Book', use: 'read' },
  { id: 'shroom', name: 'Strange mushroom', use: SCENES.shroom }, { id: 'pebble', name: 'Sleeping pebble', gives: 'friend' },
];
const JOBS = ['hammer', 'read', 'think'];
PIXEL_MASCOTS.cobble = {
  id: 'cobble', name: 'Salty', about: 'A small boulder with a big hat', basedOn: { what: 'the mascot of Basalt', owner: 'the Basalt project' }, W, H, feet: { x: px(26) + OX, y: row(FLOOR) + 1 }, body: { w: Math.round(34 * SIZE), h: Math.round(44 * SIZE), over: Math.round(10 * SIZE), lays: Math.round(25 * SIZE) }, turn: 'dir', heavy: 1, quakes: { slam: 23 },
  anims: { ...Object.fromEntries([...ANIMS, ...Object.keys(SOLO)].map(k => [k, { name: A[k].name, group: A[k].group, once: !!A[k].once }])) },
  draw: frame, total: (id, cycles = 1) => (id === 'star-alone' ? 48 : total(id, cycles)), intro: id => (A[id]?.item ? PULL : 0), outro: id => (A[id]?.item ? PULL : 0), fps: id => (A[id] ? fpsOf(id) : FPS),
  gaze: { speed: 4.5, patience: 16, turns: false }, // how it looks at the pointer, see player/gaze.js
  peeks: 0, // how far its feet stay behind the edge of the page when it looks round the corner, in body widths
  states: {
    idle: ['idle', 'idle', 'sway', 'stars'], quiet: ['idle'], bedtime: ['stone'], peek: ['peek'], over: ['over'], snowy: ['snowman', 'lights', 'carols'], moment: ['hatslip', 'relight', 'chip', 'yawn', 'firefly', 'twirl', 'sneeze', 'glow', 'cairn', 'pushups', 'solo', 'slam', 'fishing', 'marshmallow', 'bubble'],
    thinking: ['think', 'ponder', 'deep', 'guess'], writing: ['work', 'scribe', 'turbo', 'juggle', 'gauge'], tool: ['read', 'search', 'cast'], subagents: ['conduct'], calling: ['tapcall'], thanks: ['cheer'], compacting: ['quantize', 'charge', 'load'],
    waiting: ['wave', 'ask', 'knock', 'tap-foot'], done: ['fireworks', 'hattoss', 'dance'], failed: ['cold', 'dizzy', 'grumpy', 'overload'], asleep: ['sleep', 'campfire'], tale: ['tale'], waking: ['wake', 'stretch'], tap: ['hearts', 'bow'], tickle: ['giggle', 'pop'],
    hungry: ['rumble', 'crave', 'lowfire', 'plate', 'tempted'], full: ['stuffed', 'hearts', 'crystals'], kick: ['giggle'], growing: ['charge', 'glow'], hello: ['hello'], coin: ['coin'], meet: ['bow', 'hearts', 'wave', 'dance'], give: ['give'], take: ['take'], woozy: ['dizzy'], drag: ['drag'], shaken: ['shaken'], air: ['fall'], land: ['land'],
    music: ['guitar'], ready: ['guitar-wait'], scared: ['scared'], sing: ['sing'], faint: ['ko'], revive: ['getup'], leap: ['leap'], party: ['cheer-all'], hero: ['hero'], slip: ['slip'], catch: ['fish-show'], robbed: ['fish-robbed'], stomp: ['slam'], // for scenes with the others
  },
  glide: [32, 50],
  moves: { walk: { id: 'walk', speed: 1.5 }, run: { id: 'run', speed: 3 }, carry: { id: 'carry', speed: 3 }, roll: { id: 'roll', speed: A.roll.speed, level: 2 }, broom: { id: 'fly', speed: 3, level: 2 }, slide: { id: 'slide', speed: A.slide.speed || 3.5, wear: ['santa', 'frost', 'woolly'], ice: true }, boulder: { id: 'boulder', speed: 4.4, hidden: true }, flee: { id: 'flee', speed: 3, hidden: true } },
  cuts: { play: 'steal-wire', bites: [28, 46, 64], at: [30, 40], word: 'FSSS', burns: true, side: 1, tell: 'relight' }, fishes: { first: ['fish-bite'], item: 'lavafish', at: -34 }, spell: { play: 'cast', f: 15, at: [22, 40], side: -1 }, pranks: { campfire: 3, story: 3, spell: 5 }, insulated: true,      // what he starts with the others
  foods: [{ id: 'ember', name: 'Ember crystal', eat: 'eat' }, { id: 'frost', name: 'Frost crystal', eat: 'eat' }, { id: 'amethyst', name: 'Amethyst', eat: 'eat' }, { id: 'cake', name: 'Slice of cake', eat: 'cake', skip: true, rarity: 'common' }],
  things: THINGS, thing: id => picture(20, 18, l => ITEMS[id](l, 9, 16, 0)),
  wear: [{ id: 'plain', name: 'Orange hat' }, { id: 'woolly', name: 'Woolly hat', rarity: 'common', season: 'winter', auto: false }, { id: 'frost', name: 'Frost hat', rarity: 'common', season: 'winter', auto: false }, { id: 'santa', name: 'Santa hat', rarity: 'uncommon', season: 'christmas' }, { id: 'straw', name: 'Straw hat', rarity: 'uncommon' }, { id: 'party', name: 'Party hat', rarity: 'common' }, { id: 'blue', name: 'Apprentice hat', rarity: 'rare' }, { id: 'tophat', name: 'Top hat', rarity: 'common' }, { id: 'miner', name: 'Miner helmet', rarity: 'rare' }, { id: 'grey', name: 'Pilgrim hat', rarity: 'rare' }, { id: 'flowers', name: 'Flowers', rarity: 'rare' }, { id: 'crown', name: 'Crown', rarity: 'rare' }, { id: 'none', name: 'No hat', rarity: 'rare' },
    { id: 'midnight', name: 'Midnight hat', rarity: 'rare', season: 'newyear' }, { id: 'meadow', name: 'Meadow hat', rarity: 'uncommon', season: 'spring' }, { id: 'bunny', name: 'Hat with ears', rarity: 'uncommon', season: 'easter' }, { id: 'maple', name: 'Hat of leaves', rarity: 'uncommon', season: 'autumn' }, { id: 'pumpkin', name: 'Pumpkin head', rarity: 'rare', season: 'halloween' },
    { id: 'scarf', name: 'Blue scarf', rarity: 'common' }, { id: 'bow', name: 'Bow tie', rarity: 'common' }, { id: 'amulet', name: 'Amulet', rarity: 'uncommon' }, { id: 'beard', name: 'Long beard', rarity: 'rare' },
    { id: 'oak', name: 'Ember staff' }, { id: 'crook', name: 'Lantern staff', rarity: 'common' }, { id: 'flake', name: 'Ice staff', rarity: 'common', season: 'winter', auto: false }, { id: 'cane', name: 'Candy cane', rarity: 'uncommon', season: 'christmas', auto: false }, { id: 'sprout', name: 'Living staff', rarity: 'uncommon' }, { id: 'amethyst', name: 'Amethyst staff', rarity: 'rare' }, { id: 'moon', name: 'Moon staff', rarity: 'rare' }, { id: 'heart', name: 'Heart staff', rarity: 'uncommon', season: 'valentine' }, { id: 'lolly', name: 'Ice lolly staff', rarity: 'uncommon', season: 'summer' },
    { id: 'moss', name: 'Overgrown', rarity: 'epic' }, { id: 'hood', name: 'Hooded knight', rarity: 'epic' }, { id: 'clay', name: 'Rock hero', rarity: 'legendary' },
    { id: 'disco', name: 'Disco ball', rarity: 'legendary', season: 'newyear' }, { id: 'quartz', name: 'Rose crystal', rarity: 'epic', season: 'valentine' }, { id: 'cactus', name: 'Cactus in bloom', rarity: 'epic', season: 'spring' }, { id: 'chick', name: 'Fresh from the egg', rarity: 'epic', season: 'easter' }, { id: 'beach', name: 'Beach ball', rarity: 'epic', season: 'summer' }, { id: 'acorn', name: 'Acorn', rarity: 'epic', season: 'autumn' }, { id: 'cauldron', name: 'Bubbling cauldron', rarity: 'legendary', season: 'halloween' }, { id: 'snow', name: 'Snowman', rarity: 'epic', season: 'winter' }, { id: 'pudding', name: 'Christmas pudding', rarity: 'epic', season: 'christmas' }, { id: 'postie', name: 'Star postie', rarity: 'legendary', reward: 'shared' },
  ],
  costume: 'clay',                                                                                       // what he wears among the heroes
  /* what others take from him, exactly as it is in his own drawings. from: its bottom middle from his feet; grip: where you hold it */
  props: {
    sword: { ...picture(11, 20, l => blade(l, 5, 18)), from: [1.5, 26], grip: [5, 5] },
    glove: { ...picture(13, 15, l => { mitt(l, 6, 6); STONES.forEach((c, i) => put(l, ...onMitt(6, 6, i), c)); }), from: [23.5, 15] },
  },
  hands: { items: ITEMS, rect, at: [0, -1], hook: [1, 5] }, // what he can carry, how a thing is drawn, and where his grip is from the spot his things are drawn at
  mouth: [5, 15], bald: 'none', hot: true,                                                   // for the scenes with the others: where his mouth is, what he wears without a hat, and that water boils around him
  swim: { sinks: true, after: 'sneeze', say: 'Rocks do not float.' },                                // when the page is under water (player/water.js)
  watches: { notice: ['tap-foot', '!'], warn: ['wave', '$?!'], ouch: ['hatslip'], blame: ['grumpy', 'Typical.'], gotcha: ['tap-foot', 'I knew it.'], laugh: ['giggle'] }, // what it does while others are on stage
  crowd: { lava: 'scared', green: 'scared', rps: 'laugh', press: 'scared', moai: 'laugh', space: 'scared', dragon: 'scared', giant: 'scared', melt: 'scared', chase: 'laugh', party: 'dance', joke: 'laugh', broom: 'laugh', snowball: 'laugh' }, // how the others take his easter eggs
  shake: { bits: o => ['#6d6a7a', '#8a8494', '#4a4756', LAVA[o.lava] ? turned(L1, LAVA[o.lava]) : L1], after: ['grumpy', 'relight'] }, // held and shaken: what flies off, and what he thinks of it afterwards
  slots: SLOTS, brings: { santa: 'cane', frost: 'flake', woolly: 'crook' }, // the staff that comes with a hat, for when only the hat is taken
  colours: [{ id: 'lava', name: 'Lava', swatch: L1 }, { id: 'blue', name: 'Blue flame', swatch: turned(L1, LAVA.blue), rarity: 'common' }, { id: 'green', name: 'Green flame', swatch: turned(L1, LAVA.green), rarity: 'uncommon' }, { id: 'violet', name: 'Violet flame', swatch: turned(L1, LAVA.violet), rarity: 'rare' }],
  dress: (outfit, lava) => ({ outfit, lava }),
  /* what comes from outside, see player/addons.js. Only what glows takes a colour, turned by as much as it is away from lava */
  tailor: { ...tailor, colour: (id, c) => { if (!c) { delete LAVA[id]; delete LAVAS[id]; return; } const deg = (hue(c[1]) - hue(L1) + 360) % 360; LAVA[id] = deg; LAVAS[id] = new Map(GLOW.map(x => [x, turned(x, deg)])); } },
  secrets: [
    { id: 'pass', name: 'You shall not pass', hint: 'On a bridge, long ago' }, { id: 'champ', name: 'Went the distance', hint: 'All those stairs' }, { id: 'moai', name: 'From an island', hint: 'It is, after all, an easter egg' }, { id: 'sword', name: 'The sword in the stone', hint: 'Only one can pull it out' },
    { id: 'boulder', name: 'The temple of the boulder', hint: 'Run', play: SCENES.boulder }, { id: 'broom', name: 'The apprentice', hint: 'He asked for help with the cleaning' }, { id: 'saber', name: 'An elegant staff', hint: 'From a more civilized age' }, { id: 'snap', name: 'All six stones', hint: 'Perfectly balanced' },
    { id: 'uphill', name: 'One must imagine him happy', hint: 'Almost at the top' }, { id: 'moon', name: 'Flew past the moon', hint: 'He phones home', play: SCENES.moon }, { id: 'wish', name: 'Made a wish', hint: 'Catch it before it is gone', play: SCENES.wish, byHand: true },
    { id: 'wall', name: 'Rock meets wall', hint: 'Throw him at the side of the window, hard', on: 'wall', play: SCENES.wall }, { id: 'space', name: 'Went to space', hint: 'Throw him straight up, out of sight', on: 'space', play: SCENES.space }, { id: 'chase', name: 'Stop, thief', hint: 'Somebody wants his star', play: SCENES.chase },
    { id: 'dragon', name: 'Met the lodger', hint: 'Something lives in the hat' }, { id: 'melt', name: 'Too hot', hint: 'It gets warm in there' }, { id: 'snowball', name: 'Hit by a snowball', hint: 'He needs a winter hat', wear: ['santa', 'frost', 'woolly'] }, { id: 'party', name: 'Threw a party', hint: 'Everybody is invited', play: SCENES.party },
    { id: 'giant', name: 'Really big', hint: 'He heard you call him small', play: SCENES.giant }, { id: 'magic', name: 'The scarf trick', hint: 'There is always more', play: 'scarves' }, { id: 'joke', name: 'Heard a rock joke', hint: 'He has been practising', play: SCENES.joke }, { id: 'pebbles', name: 'Raining pebbles', hint: 'Look up', play: SCENES.pebbles },
    { id: 'crystals', name: 'What is inside', hint: 'A crack in the rock' },
    { id: 'lava', name: 'The floor is lava', hint: 'Everybody else would mind' }, { id: 'green', name: 'Behind you', hint: 'Do you hear a fuse?' }, { id: 'rps', name: 'Always the same', hint: 'Rock, paper, scissors' },
    { id: 'mount', name: 'The fifth one', hint: 'There is still room in the mountain' }, { id: 'press', name: 'Under pressure', hint: 'What coal turns into' },
  ],
  achievements: [
    { id: 'movies', name: 'Film night', how: 'See all nine famous scenes', when: { secretsOf: ['pass', 'champ', 'moai', 'sword', 'boulder', 'broom', 'saber', 'snap', 'uphill'] } }, { id: 'lava-10', name: 'Served hot', how: 'Give him 10 mugs of lava', when: { count: 'item:mug', of: 10 } },
    { id: 'marsh-5', name: 'Campfire stories', how: 'Toast 5 marshmallows', when: { count: 'item:marsh', of: 5 } }, { id: 'pebble-5', name: 'Pebble whisperer', how: 'Wake 5 sleeping pebbles', when: { count: 'item:pebble', of: 5 } }, { id: 'cairn-3', name: 'Patience of a stone', how: 'Watch him stack stones 3 times', when: { count: 'anim:cairn', of: 3 } },
    { id: 'thrown', name: 'Rock and throw', how: 'Throw him into a wall and into space', when: { secretsOf: ['wall', 'space'] } },
  ],
  post: ['This one is for you. It is not a hat. I checked.'],    // beside a parcel nobody has opened yet (player/post.js)
  sayings: ['Whoever reads this is warm-hearted.', 'Water the moss one. It gets grumpy.', 'A smaller model that fits beats a bigger one that swaps.', 'Good answers cool slowly.', 'Commit before you experiment.', 'The bug is in the line you are sure about.', 'It is a shopping list. Hats, mostly.'],
  /* the pebbles */
  little: {
    names: CREW, w: 26, h: 28, feet: { x: 13, y: 26 }, gap: 20, scale: 1, speed: 26, fps: FPS, total: (i, state) => (state === 'done' ? 24 : 32),
    draw: (i, state, f, o) => picture(26, 28, l => kid(l, 13, 25, CREW[i % CREW.length], f, { job: { walking: 'walk', star: 'star', done: 'carry', working: JOBS[(i + (f >> 7)) % 3] }[state], hop: state === 'walking' || state === 'star' ? Math.round(2 * Math.abs(Math.sin(f / 2))) : 0, face: o.dir, mood: state === 'happy' || state === 'done' ? 'happy' : 0 })),
  },
};
