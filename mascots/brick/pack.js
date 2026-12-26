/* What the player needs to know about Brick the clay block. The drawing is in art.js, the longer secrets are in secrets.js. The format is described in ../README.md. */
const own = PIXEL_MASCOTS.brick, { kit, COLOURS: SKINS, W: PIC_W, H: PIC_H, OX: LEFT, OY: TOP, FLOOR: GROUND, FPS: RATE, A: ANIM } = own;
const { lerp } = kit, SNOWY = ['beanie', 'santa', 'scarf'], LOOKS = own.SLOTS;
/* the slabs people stack */
const SOLO = Object.fromEntries([['#b4553a', '#d97757', '#f2a283'], ['#b98f55', '#e3bd80', '#f6dcaa'], ['#8a2f28', '#c4553f', '#e58a70']].map((c, i) => ['slab' + i, () => { const l = kit.layer(), u = PIC_W / 2 - LEFT, v = PIC_H / 2 - TOP; kit.whole(u, v, () => { kit.part(l, q => kit.rect(q, u - 16, v - 5, 32, 10), c, { tidy: false }); for (const x of [-10, 0, 10]) kit.rect(l, u + x - 2, v - 2, 3, 3, c[0]); }); return l; }]));
/* what stands about in his longer secrets, each around the middle of the picture: a stone, a small one pushing it, who lives in the pyramid, a domino, the claw */
const MIDX = PIC_W / 2 - LEFT, MIDY = PIC_H / 2 - TOP, alone = fn => (f = 0) => { const l = kit.layer(); kit.whole(MIDX, MIDY, () => fn(l, MIDX, MIDY, f)); return l; };
const LIMESTONE = ['#b98f55', '#e3bd80', '#f6dcaa'], LINEN = ['#b3a98c', '#e6dfc6', '#fbf7e8'], STEEL = ['#6d748c', '#a9b0c6', '#e2e6f2'];
const stone = (l, u, v) => { kit.part(l, q => kit.rect(q, u - 9, v - 5, 18, 10), LIMESTONE, { tidy: false }); for (const [x, y] of [[-5, -1], [3, 2], [1, -3]]) kit.rect(l, u + x, v + y, 2, 1, LIMESTONE[0]); };
const mummy = (l, u, v, f, sits) => {
  const h = !sits && f % 8 < 4 ? 1 : 0, y = v - h; if (!sits) for (const [x, on] of [[-4, h], [2, !h]]) kit.part(l, q => kit.rect(q, u + x, v + 5 - (on ? 1 : 0), 3, 4), LINEN, { tidy: false });
  kit.part(l, q => kit.rect(q, u - 7, y - 8 + (sits ? 3 : 0), 14, 14), LINEN, { tidy: false }); const t = y - 8 + (sits ? 3 : 0); kit.rect(l, u - 6, t + 4, 12, 4, '#2a2230'); for (const x of [-4, 2]) kit.rect(l, u + x, t + 5, 2, f % 40 < 3 ? 1 : 2, '#ffd84d'); for (const [x, b] of [[-6, 2], [1, 9], [-6, 11]]) kit.rect(l, u + x, t + b, 6, 1, LINEN[0]);
  kit.part(l, q => kit.rect(q, u - 13, t + 7 + (sits ? 2 : h), 7, 3), LINEN, { tidy: false }); kit.rect(l, u + 7, t + 10, 2, 1, LINEN[1]); kit.rect(l, u + 9, t + 11 + h, 3, 1, LINEN[1]);
};
const claw = (l, u, v, o) => { for (const s of [-1, 1]) for (const [k, c] of [[3, kit.INK], [1, STEEL[2]]]) { const a = [[u + s * 3, v - 9], [u + s * (8 + 5 * o), v - 6], [u + s * (9 + 6 * o), v + 3], [u + s * (3 + 7 * o), v + 9]]; for (let i = 1; i < a.length; i++) kit.line(l, ...a[i - 1], ...a[i], c, k); } kit.part(l, q => kit.rect(q, u - 5, v - 13, 10, 6), STEEL, { tidy: false }); kit.rect(l, u - 2, v - 11, 4, 2, '#e0393f'); };
Object.assign(SOLO, {
  stone: alone(stone), haul: alone((l, u, v, f) => { kit.baby(l, u + 15, v + 6, f, { kind: 2, walk: true }); stone(l, u, v); }), mate: alone((l, u, v, f) => kit.baby(l, u, v + 6, f, { kind: 2, walk: true })),
  mummy: alone((l, u, v, f) => mummy(l, u, v, f)), throne: alone((l, u, v, f) => mummy(l, u, v, f, true)),
  domino: alone((l, u, v) => { kit.part(l, q => kit.rect(q, u - 4, v - 13, 8, 26), ['#b9bccb', '#f4f1ea', '#ffffff'], { tidy: false }); kit.rect(l, u - 3, v, 6, 1, '#8d90a5'); for (const [x, y] of [[-2, -10], [1, -5], [-2, -5], [1, -10], [0, 6]]) kit.rect(l, u + x, v + y, 2, 2, '#2a2230'); }),
  clawopen: alone((l, u, v) => claw(l, u, v, 1)), clawshut: alone((l, u, v) => claw(l, u, v, 0)),
});
const hats = LOOKS.head.filter(c => !['rocket', 'hearts', 'nest', 'chocbunny', 'dropped', 'squirrel', 'candle'].includes(c));
Object.assign(own, {
  about: 'Our take on Claude: a small block of clay, solid in every sense', basedOn: { what: 'Claude, and on Clawd, the mascot of Claude Code', owner: 'Anthropic' }, feet: { x: 36 + LEFT, y: GROUND + 1 + TOP }, body: { w: 34, h: 28, over: 8, reach: 24 }, turn: 'flip', faces: -1,
  anims: kit.infoOf(), draw: (id, f, o) => (SOLO[id] ? SOLO[id](f) : kit.frame(id, f, o)), intro: kit.introOf, outro: kit.outroOf, hold: id => ANIM[id]?.up, undo: true, stands: id => ANIM[id]?.at && (36 - ANIM[id].at[0]) * kit.SIZE, fps: id => ANIM[id]?.fps || RATE,
  gaze: { speed: 5, patience: 14, turns: false }, // how it looks at the pointer, see player/gaze.js
  peeks: 0, // how far its feet stay behind the edge of the page when it looks round the corner, in body widths
  states: {
    idle: ['idle', 'idle', 'sway', 'roof', 'stare'], quiet: ['quiet', 'roof'], bedtime: ['off'], peek: ['peek'], over: ['over'], moment: ['jump', 'click', 'bits', 'dent', 'tall', 'measure', 'groove', 'pebble', 'yawn', 'sneeze', 'ball', 'yoyo'],
    thinking: ['think', 'ponder', 'pace'], writing: ['work', 'rush', 'scribe'], tool: ['hammer', 'drill', 'read'], subagents: ['hammer', 'measure', 'work'], calling: ['clang'], thanks: ['party'], compacting: ['press', 'load'],
    waiting: ['wave', 'clang', 'ask', 'knock'], done: ['party', 'dance', 'proud'], failed: ['tantrum', 'dizzy', 'faint', 'crack', 'sulk'], asleep: ['sleep', 'snore'], waking: ['wake', 'stretch'], tap: ['hearts', 'nuzzle', 'poked'], tickle: ['ruffle', 'pinch'],
    hungry: ['hungry', 'tummy', 'beg', 'melt'], full: ['full'], kick: ['stomp'], growing: ['grow'], hello: ['wave'], coin: ['coin'], meet: ['wave', 'click', 'nuzzle', 'dance'], give: ['give'], take: ['take'], drag: ['drag'], shaken: ['shaken'], woozy: ['woozy'], air: ['fall'], land: ['land'],
    music: ['drums'], listen: ['tunes'], nod: ['nod'], mind: ['mind'], types: ['types'], well: ['well'], ready: ['drums-wait'], scared: ['scared'], slip: ['slip'], unmoved: ['stare'], faint: ['down'], revive: ['getup'], shout: ['clang'], stomp: ['stomp'], party: ['dance'], leap: ['diving'], hero: ['heropose'], takeoff: ['takeoff'], touchdown: ['touchdown'], block: ['block'], sing: ['sing'], snip: ['snip'], wet: ['melt'],
  },
  glide: [26, 38],
  pace: { id: 'walk', speed: ANIM.walk.speed },                                     // slower than when it is going somewhere
  moves: Object.fromEntries([['walk', { rate: 1.7 }], ['run', { rate: 1.7 }], ['carry', { rate: 1.7 }], ['sneak'], ['roll', { level: 2 }], ['fly', { rate: 1.7, level: 3 }], ['flee', { hidden: true }], ['skate', { wear: SNOWY, ice: true }]].map(([k, more]) => [k, { id: k, speed: ANIM[k].speed, ...more }])),
  cuts: { play: 'steal-wire', bites: [30, 46, 62], at: [50, 29], word: 'SNIP', tell: 'click' }, heavy: .7, insulated: true, pranks: { unplug: 5, block: 4, tower: 3, campfire: 2 },                                                  // what he starts with the others
  foods: [{ id: 'bread', name: 'Loaf of bread', eat: 'eat' }, { id: 'water', name: 'Glass of water', eat: 'drink' }, { id: 'cheese', name: 'Cheese', eat: 'eat-cheese' }, { id: 'waffle', name: 'Waffle', eat: 'eat-waffle' }, { id: 'soup', name: 'Hot soup', eat: 'eat-soup' }, { id: 'cake', name: 'Slice of cake', eat: 'eat-cake', rarity: 'common' }, { id: 'lump', name: 'Lump of clay', eat: 'eat-lump', rarity: 'uncommon' }],
  things: [
    { id: 'bricks', name: 'Small bricks', use: 'bricks', quick: true }, { id: 'weight', name: 'Dumbbell', use: 'lift', quick: true }, { id: 'paint', name: 'Pot of paint', use: 'paint', quick: true }, { id: 'level', name: 'Spirit level', use: 'measure', quick: true }, { id: 'cup', name: 'Cup of tea', use: 'tea', quick: true }, { id: 'yoyo', name: 'Yo-yo', use: 'yoyo', quick: true },
    { id: 'cactus', name: 'Cactus', use: 'hug', quick: true }, { id: 'ball', name: 'Ball', use: 'ball', quick: true }, { id: 'jar', name: 'Jar of notes', use: 'memo', quick: true, says: true }, { id: 'bowl', name: 'Crooked bowl', use: 'potter', gives: 'friend' }, { id: 'gift', name: 'Present', use: 'party', gives: 'snack' }, { id: 'book', name: 'Book', use: 'story', quick: true },
  ],
  thing: id => kit.crop(l => kit.ITEMS[id](l, 30, 50)),
  wear: [
    { id: 'plain', name: 'Just clay' }, { id: 'hardhat', name: 'Hard hat', rarity: 'common' }, { id: 'cone', name: 'Traffic cone', rarity: 'common' }, { id: 'party', name: 'Party hat', rarity: 'common' }, { id: 'tophat', name: 'Top hat', rarity: 'common' }, { id: 'duck', name: 'Rubber duck', rarity: 'uncommon' }, { id: 'chef', name: 'Chef hat', rarity: 'uncommon' }, { id: 'crown', name: 'Crown', rarity: 'rare' }, { id: 'tungsten', name: 'Tungsten cube', rarity: 'rare' },
    { id: 'bowtie', name: 'Bow tie', rarity: 'common' }, { id: 'shades', name: 'Sunglasses', rarity: 'uncommon' }, { id: 'moustache', name: 'Moustache', rarity: 'rare' }, { id: 'medal', name: 'Medal', rarity: 'rare' },
    { id: 'beanie', name: 'Woolly hat', rarity: 'common', season: 'winter' }, { id: 'scarf', name: 'Scarf', rarity: 'common', season: 'winter' }, { id: 'santa', name: 'Santa hat', rarity: 'uncommon', season: 'christmas', auto: false }, { id: 'lights', name: 'String of lights', rarity: 'uncommon', season: 'christmas' }, { id: 'rocket', name: 'New Year rocket', rarity: 'uncommon', season: 'newyear' }, { id: 'hearts', name: 'Two bouncing hearts', rarity: 'uncommon', season: 'valentine' }, { id: 'nest', name: 'Nest with a robin', rarity: 'common', season: 'spring' }, { id: 'chocbunny', name: 'Bitten chocolate bunny', rarity: 'uncommon', season: 'easter' }, { id: 'dropped', name: 'Dropped ice cream', rarity: 'uncommon', season: 'summer' }, { id: 'squirrel', name: 'Squirrel with an acorn', rarity: 'common', season: 'autumn' }, { id: 'candle', name: 'Dripping candle', rarity: 'uncommon', season: 'halloween' },
    { id: 'clock', name: 'Two minutes to midnight', rarity: 'epic', season: 'newyear' }, { id: 'letter', name: 'Love letter', rarity: 'epic', season: 'valentine' }, { id: 'flowerbox', name: 'Window box', rarity: 'epic', season: 'spring' }, { id: 'eggs', name: 'Box of eggs', rarity: 'epic', season: 'easter' }, { id: 'castle', name: 'Sandcastle', rarity: 'epic', season: 'summer' }, { id: 'crate', name: 'Harvest crate', rarity: 'epic', season: 'autumn' }, { id: 'telly', name: 'Haunted television', rarity: 'epic', season: 'halloween' }, { id: 'chimney', name: 'Chimney with a visitor', rarity: 'legendary', season: 'christmas' },
    { id: 'toast', name: 'Slice of toast', rarity: 'epic' }, { id: 'blazer', name: 'Shopkeeper', rarity: 'epic' }, { id: 'robot', name: 'Giant robot', rarity: 'epic' }, { id: 'hero', name: 'Shield captain', rarity: 'legendary' },
    { id: 'postie', name: 'Star postie', rarity: 'legendary', reward: 'shared' },
  ],
  colours: [{ id: 'clay', name: 'Clay' }, { id: 'sand', name: 'Sandstone', rarity: 'common' }, { id: 'slate', name: 'Slate', rarity: 'common' }, { id: 'moss', name: 'Moss', rarity: 'uncommon' }, { id: 'berry', name: 'Berry', rarity: 'uncommon' }, { id: 'china', name: 'Blue china', rarity: 'rare' }, { id: 'coal', name: 'Glowing coal', rarity: 'epic' }].map(c => ({ swatch: SKINS[c.id].skin[1], ...c })),
  costume: 'hero', // what he wears among the heroes
  hands: { items: kit.ITEMS, rect: kit.rect, at: [0, -1], hook: [0, 2], up: true, whole: kit.whole, cell: kit.cell }, // what he can carry, how a thing is drawn, and where his grip is from the spot his things are drawn at
  mouth: [5, 11], swim: { id: 'walk', sinks: true, after: 'melt', say: 'I do not float.' },
  watches: { notice: ['tall', '!'], warn: ['wave', '$!'], ouch: ['dent'], blame: ['click', 'Again?'], gotcha: ['stomp', 'Aha!'], laugh: ['ruffle'] }, // what it does while others are on stage
  crowd: { claw: 'scared', anvil: 'scared', jenga: 'laugh', shuffle: 'dance', rave: 'dance', golem: 'scared', rubik: 'laugh', dominos: 'laugh', right: 'laugh', tungsten: 'scared', bridge: 'laugh' }, // how the others take his easter eggs
  shake: { bits: o => kit.clayOf(o), after: 'stare' },
  slots: LOOKS, slotNames: { neck: 'Face and front' },
  dress: (outfit, colour) => ({ outfit, colour }),
  secrets: [
    { id: 'pyramid', name: 'Wonder number eight', hint: 'One stone was still missing at the top', play: SCENES.pyramid }, { id: 'jenga', name: 'The steady hand', hint: 'He only takes one. It is always the wrong one' }, { id: 'copper', name: 'One star, bad copper', hint: 'The oldest complaint in the world has reached him' },
    { id: 'army', name: 'Guarded for two thousand years', hint: 'He has a lot of cousins under a field', play: SCENES.army }, { id: 'claw', name: 'The claw has chosen', hint: 'He looks up, and is full of hope', play: SCENES.claw },
    { id: 'rave', name: 'The crabs are gone', hint: 'Somebody has to keep the beach dancing', play: SCENES.rave }, { id: 'wilson', name: 'His best friend floats away', hint: 'He has been on the island for too long' }, { id: 'oz', name: 'Four red shoes', hint: 'Follow the road. He has the shoes for it' }, { id: 'another', name: 'Just another one', hint: 'He did not need any education' },
    { id: 'qblock', name: 'Good for one coin', hint: 'He hangs around until somebody jumps' }, { id: 'golem', name: 'The word on his forehead', hint: 'An old story from Prague' }, { id: 'thinker', name: 'Thinking since 1904', hint: 'He sits down and turns into art' }, { id: 'shuffle', name: 'You cannot touch this', hint: 'The trousers came first' },
    { id: 'rubik', name: 'Forty-three quintillion ways', hint: 'And only one of them is right' }, { id: 'portal', name: 'The cube is his friend', hint: 'Speedy thing goes in, speedy thing comes out' }, { id: 'dig', name: 'Two thousand years later', hint: 'Dig carefully, he is asleep' }, { id: 'dominos', name: 'Who pushed the first one?', hint: 'It started a long way from here', play: SCENES.dominos },
    { id: 'anvil', name: 'Harder than it looks', hint: 'In cartoons it always hits somebody' }, { id: 'kiln', name: 'A thousand degrees', hint: 'He goes in dull and comes out shiny' }, { id: 'rival', name: 'The one with the screen', hint: 'There is somebody he does not like to talk about', play: SCENES.rival }, { id: 'stack', name: 'A straight tower', hint: 'Help him, with a steady finger', play: SCENES.stack, byHand: true },
    { id: 'wall', name: 'Among friends', hint: 'Throw him at the side of the window, hard', on: 'wall', play: SCENES.wall }, { id: 'space', name: 'Seen from very far away', hint: 'Throw him straight up, out of sight', on: 'space', play: SCENES.space }, { id: 'igloo', name: 'Bricks of snow', hint: 'He needs something warm to wear', wear: SNOWY }, { id: 'snowcube', name: 'A snowman with corners', hint: 'Dress him for a whole day in the snow', wear: SNOWY },
    { id: 'right', name: 'He never says no', hint: 'Tell him that two and two is five' }, { id: 'tungsten', name: 'Management of a very small shop', hint: 'He sells one thing, and it is heavy' }, { id: 'bridge', name: 'For one day he was a bridge', hint: 'It is long, it is orange, and it is often in the fog' },
  ],
  /* whose easter egg he can take over, and what he makes of it */
  copies: { 'cobble:sword': 'steal-sword', 'moby:blocks': 'steal-blocks', 'bruno:slab': 'steal-slab', 'cobble:boulder': 'steal-boulder' },
  achievements: [
    { id: 'click-25', name: 'Click, click', how: 'See him snap his pincers 25 times', when: { count: 'anim:click', of: 25 } }, { id: 'lump-5', name: 'You are what you eat', how: 'Give him 5 lumps of clay', when: { count: 'feed:lump', of: 5 } }, { id: 'bricks-10', name: 'Building permit', how: 'Give him small bricks 10 times', when: { count: 'item:bricks', of: 10 } }, { id: 'cactus-5', name: 'Free hugs', how: 'Give him the cactus 5 times', when: { count: 'item:cactus', of: 5 } },
    { id: 'hats', name: 'A flat place for a hat', how: 'Try on every hat', when: { each: hats.map(c => 'wear:' + c) } }, { id: 'thrown', name: 'Flies like a brick', how: 'Throw him into the wall and into space', when: { secretsOf: ['wall', 'space'] } }, { id: 'museum', name: 'Museum piece', how: 'Find the pyramid, the army, the thinker and the dig', when: { secretsOf: ['pyramid', 'army', 'thinker', 'dig'] } }, { id: 'glazes', name: 'Every glaze', how: 'Try on all of his colours', when: { each: own.OUTFITS && Object.keys(SKINS).map(c => 'colour:' + c) } },
  ],
  post: ['A parcel for you. Very good corners.'],    // beside a parcel nobody has opened yet (player/post.js)
  sayings: ['It says: this side up.', 'I kept this one. It is flat.', 'Measure twice. Then ask somebody.', 'A list of walls I like. It is long.', 'Good corners. That is all it says.', 'Dear Brick, please get off my foot.'],
  /* the small blocks */
  little: {
    names: ['clay', 'blue', 'yellow', 'green', 'violet'], w: 34, h: 24, feet: { x: 17, y: 23 }, gap: 22, scale: 1, speed: 20, fps: RATE, total: (i, state) => (state === 'happy' ? 24 : 48),
    draw: (i, state, f, { dir, like } = {}) => ({ ...kit.as(like, () => kit.picture(34, 24, l => { const air = state === 'jumping', glad = state === 'happy' || state === 'done'; kit.baby(l, 1, 0, f, { kind: i % 5, walk: state === 'walking' || air, up: state === 'happy' ? Math.round(3 * Math.abs(Math.sin(f / 3))) : 0, happy: glad, arms: glad && f % 12 < 7 }); if (state === 'working') kit.task(l, i, -10, 0, f); })), flip: dir > 0 }),
  },
});
