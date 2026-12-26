/* What the player needs to know about Nook the house. The drawing is in art.js, the longer secrets are in secrets.js. The format is described in ../README.md. */
const own = PIXEL_MASCOTS.nook, { kit, COLOURS: SKINS, W: PIC_W, H: PIC_H, OX: LEFT, OY: TOP, FLOOR: GROUND, FPS: RATE, A: ANIM } = own;
const { lerp } = kit, SNOWY = ['beanie', 'santa', 'scarf', 'stuck'], LOOKS = own.SLOTS;
const hats = LOOKS.head.filter(c => !['beanie', 'santa', 'stuck', 'horseshoe', 'lovebirds', 'stork', 'ears', 'parasol', 'swallows', 'witch'].includes(c));
Object.assign(own, {
  about: 'Our take on OpenCode: a small house on two legs, and somebody is home', basedOn: { what: 'the OpenCode logo', owner: 'the OpenCode project' }, feet: { x: 38 + LEFT, y: GROUND + 1 + TOP }, body: { w: 31, h: 37, over: 8, reach: 24 }, turn: 'flip', faces: -1,
  anims: kit.infoOf(), draw: (id, f, o) => kit.frame(id, f, o), intro: kit.introOf, outro: kit.outroOf, stands: id => ANIM[id]?.at && (38.5 - ANIM[id].at[0]) * kit.SIZE, fps: id => ANIM[id]?.fps || RATE,
  gaze: { speed: 6, patience: 18, turns: false }, // how he looks at the pointer, see player/gaze.js. The house stays where it is, he goes to that side of the window
  peeks: .03, // how far his feet stay behind the edge of the page when he looks round the corner, in body widths
  states: {
    idle: ['idle', 'idle', 'sway', 'lounge', 'stare', 'hide'], quiet: ['quiet', 'roof'], bedtime: ['off'], peek: ['peek'], over: ['over'], moment: ['jump', 'drink', 'yawn', 'sneeze', 'blinds', 'switch', 'mouse', 'water', 'bird', 'dusting', 'ball'],
    thinking: ['think', 'rounds', 'lamp', 'pace'], writing: ['work', 'rush', 'scribe'], tool: ['torch', 'read', 'toolbox', 'hammer'], subagents: ['toolbox', 'work', 'hammer'], calling: ['bell'], thanks: ['flag'], compacting: ['load', 'unpack'],
    waiting: ['wave', 'bell', 'sign', 'ask', 'knock'], done: ['party', 'rave', 'flag', 'ribbon'], failed: ['burnt', 'slam', 'error', 'dizzy', 'faint'], asleep: ['sleep', 'snore', 'nightcap'], waking: ['wake', 'stretch'], tap: ['hearts', 'nuzzle', 'ring', 'tickled'], tickle: ['ruffle', 'bucket'],
    hungry: ['hungry', 'tummy', 'beg', 'bare'], full: ['full'], kick: ['slam'], growing: ['grow'], hello: ['wave'], coin: ['coin'], meet: ['wave', 'welcome', 'nuzzle', 'ring'], give: ['give'], take: ['take'], drag: ['drag'], shaken: ['shaken'], woozy: ['woozy'], air: ['fall'], land: ['land'],
    music: ['squeeze'], ready: ['squeeze-wait'], scared: ['scared'], slip: ['slip'], faint: ['down'], revive: ['getup'], snubbed: ['slam'], hide: ['hide'], party: ['rave'], leap: ['diving'], hero: ['heropose'], pour: ['bucket'], sing: ['sing'],
  },
  glide: [22, 44],
  pace: { id: 'walk', speed: ANIM.walk.speed },
  moves: Object.fromEntries([['walk', { rate: 1.9 }], ['run', { rate: 1.7 }], ['carry', { rate: 1.9 }], ['sneak'], ['roll', { level: 2 }], ['flee', { hidden: true }], ['skate', { wear: SNOWY, ice: true }]].map(([k, more]) => [k, { id: k, speed: ANIM[k].speed, ...more }])),
  cuts: { play: 'steal-wire', bites: [20, 36, 52], at: [44, 23], word: 'SNIP', tell: 'hide' }, heavy: .7,
  pranks: { housecall: 5, campfire: 3, fountain: 3, tower: 2, wake: 2 }, // what he starts with the others
  foods: [{ id: 'cookie', name: 'Cookie', eat: 'eat' }, { id: 'pie', name: 'Pie from the window sill', eat: 'eat-pie' }, { id: 'pickle', name: 'Very big pickle', eat: 'eat-pickle' }, { id: 'sandwich', name: 'Sandwich', eat: 'eat-sandwich' }, { id: 'soup', name: 'Soup of the day', eat: 'eat-soup' }, { id: 'noodles', name: 'Noodles to take away', eat: 'eat-noodles', rarity: 'common' }, { id: 'mug', name: 'Cup of tea', eat: 'drink', rarity: 'common' }],
  things: [
    { id: 'ball', name: 'Ball', use: 'ball', quick: true }, { id: 'book', name: 'Book', use: 'story', quick: true, says: true }, { id: 'brush', name: 'Pot of paint', use: 'paint', quick: true }, { id: 'scope', name: 'Telescope', use: 'stargaze', quick: true }, { id: 'can', name: 'Watering can', use: 'garden', quick: true }, { id: 'key', name: 'His own key', use: 'locked', quick: true },
    { id: 'mat', name: 'Welcome mat', use: 'welcome', quick: true, gives: 'friend' }, { id: 'duck', name: 'Rubber duck', use: 'bath', quick: true }, { id: 'record', name: 'Record', use: 'gramophone', quick: true }, { id: 'gift', name: 'Present', use: 'party', gives: 'snack' }, { id: 'domino', name: 'Lost domino', use: 'ribbon', gives: 'friend' },
  ],
  thing: id => kit.crop(l => kit.ITEMS[id](l, 30, 50)),
  wear: [
    { id: 'plain', name: 'Just the house' }, { id: 'tophat', name: 'Top hat', rarity: 'common' }, { id: 'party', name: 'Party hat', rarity: 'common' }, { id: 'vane', name: 'Weathercock', rarity: 'uncommon' }, { id: 'aerial', name: 'Aerial', rarity: 'uncommon' }, { id: 'cat', name: 'A cat on the roof', rarity: 'uncommon' }, { id: 'washing', name: 'Washing day', rarity: 'rare' }, { id: 'crown', name: 'Crown', rarity: 'rare' },
    { id: 'bowtie', name: 'Bow tie', rarity: 'common' }, { id: 'number', name: 'House number', rarity: 'common' }, { id: 'curtains', name: 'Curtains', rarity: 'uncommon' }, { id: 'shades', name: 'Sunglasses', rarity: 'uncommon' }, { id: 'ivy', name: 'Ivy', rarity: 'uncommon' }, { id: 'open', name: 'Open for business', rarity: 'rare' },
    { id: 'beanie', name: 'Woolly hat', rarity: 'common', season: 'winter' }, { id: 'scarf', name: 'Scarf', rarity: 'common', season: 'winter' }, { id: 'santa', name: 'Santa hat', rarity: 'uncommon', season: 'christmas', auto: false }, { id: 'stuck', name: 'Somebody is stuck in the chimney', rarity: 'rare', season: 'christmas' }, { id: 'wreath', name: 'Wreath', rarity: 'uncommon', season: 'christmas' }, { id: 'horseshoe', name: 'Lucky horseshoe', rarity: 'uncommon', season: 'newyear' }, { id: 'lovebirds', name: 'Lovebirds', rarity: 'uncommon', season: 'valentine' },
    { id: 'stork', name: 'Stork and nest', rarity: 'uncommon', season: 'spring' }, { id: 'ears', name: 'Easter ears', rarity: 'uncommon', season: 'easter' }, { id: 'parasol', name: 'Parasol', rarity: 'uncommon', season: 'summer' }, { id: 'swallows', name: 'Swallows, about to leave', rarity: 'common', season: 'autumn' }, { id: 'witch', name: 'She missed the turn', rarity: 'uncommon', season: 'halloween' },
    { id: 'stand', name: 'Firework stand', rarity: 'epic', season: 'newyear' }, { id: 'lovelock', name: 'Love lock', rarity: 'epic', season: 'valentine' }, { id: 'birdhouse', name: 'Birdhouse', rarity: 'epic', season: 'spring' }, { id: 'rabbit', name: 'Easter rabbit', rarity: 'epic', season: 'easter' }, { id: 'beachhut', name: 'Beach hut', rarity: 'epic', season: 'summer' }, { id: 'treehouse', name: 'Tree house', rarity: 'epic', season: 'autumn' }, { id: 'haunted', name: 'Haunted house', rarity: 'epic', season: 'halloween' }, { id: 'igloo', name: 'Igloo', rarity: 'epic', season: 'winter' }, { id: 'gingerbread', name: 'Gingerbread house', rarity: 'legendary', season: 'christmas' },
    { id: 'arcade', name: 'Arcade machine', rarity: 'epic' }, { id: 'fridge', name: 'Fridge with a light in it', rarity: 'epic' }, { id: 'caped', name: 'Safe house', rarity: 'legendary' },
    { id: 'postie', name: 'Star postie', rarity: 'legendary', reward: 'shared' },
    { id: 'court', name: 'Throne room', rarity: 'legendary', reward: 'tip' },
  ],
  colours: [{ id: 'paper', name: 'Paper' }, { id: 'night', name: 'Night', rarity: 'common' }, { id: 'oak', name: 'Oak', rarity: 'common' }, { id: 'barn', name: 'Barn', rarity: 'uncommon' }, { id: 'harbour', name: 'Harbour', rarity: 'uncommon' }, { id: 'plum', name: 'Plum', rarity: 'rare' }, { id: 'gold', name: 'Gold', rarity: 'epic' }].map(c => ({ swatch: SKINS[c.id].f[1], ...c })),
  costume: 'caped', // what he wears among the heroes
  hands: { items: kit.ITEMS, rect: kit.rect, at: [0, -1], hook: [0, 2], up: true, whole: kit.whole, cell: kit.cell }, // what he can carry, how a thing is drawn, and where his grip is from the spot his things are drawn at
  mouth: [3, 15], swim: { id: 'walk', deep: 12, say: 'We have a pool now.' },
  watches: { notice: ['lounge'], warn: ['wave', '$! Behind you!'], ouch: ['scared', 'Come in and sit down.'], blame: ['blinds', 'I saw everything.'], gotcha: ['switch', 'I had the light on.'], laugh: ['ruffle'] }, // what he does while others are on stage: he is the neighbour at the window
  crowd: { bigbad: 'scared', baba: 'scared', whack: 'laugh', puppet: 'laugh', jack: 'scared', football: 'laugh', rmrf: 'scared', tap: 'laugh', rooms: 'laugh', lift: 'laugh' }, // how the others take his easter eggs
  shake: { bits: dress => { const c = SKINS[dress?.colour] || SKINS.paper; return [c.f[1], c.s[1], '#c98f56']; }, after: 'hammer' },
  slots: LOOKS, slotNames: { head: 'On the roof', neck: 'On the front' },
  dress: (outfit, colour) => ({ outfit, colour }),
  secrets: [
    { id: 'matrix', name: 'He sees it now', hint: 'It is raining, but only in there, and it is green' }, { id: 'lighthouse', name: 'A light for the ships', hint: 'Somebody out there is looking for the way home', play: SCENES.lighthouse }, { id: 'vim', name: 'How do I leave this', hint: 'It is easy to get in' }, { id: 'sudo', name: 'The magic word', hint: 'You have to ask properly' },
    { id: 'fork', name: 'Now there are two', hint: 'Open source means that anybody may do this to him' }, { id: 'rooms', name: 'Bigger on the inside', hint: 'How many fit in there?' }, { id: 'baba', name: 'On chicken legs', hint: 'He has a relative in the woods' }, { id: 'bigbad', name: 'Huff, and also puff', hint: 'His third cousin was made of straw', play: SCENES.bigbad },
    { id: 'rear', name: 'Across the courtyard', hint: 'It is hot, he has nothing to do, and there are other windows' }, { id: 'whack', name: 'One of these times', hint: 'He is quicker than a hammer' }, { id: 'puppet', name: 'He is behind you', hint: 'The window is just the right size for a small theatre' },
    { id: 'train', name: 'The window seat', hint: 'Not every house stays where it is', play: SCENES.train }, { id: 'lift', name: 'There are other tenants', hint: 'Going up?' }, { id: 'tumble', name: 'Forty degrees', hint: 'Somebody has to do the washing' }, { id: 'tap', name: 'Indoor pool', hint: 'He left the tap running' },
    { id: 'magritte', name: 'Whatever this is', hint: 'Somebody painted him with an apple in the way' }, { id: 'droste', name: 'All the way down', hint: 'What does a house with somebody in it have in it?' }, { id: 'jack', name: 'Wait for it', hint: 'There is a handle on the side, and a tune you know' },
    { id: 'rmrf', name: 'Read it before you press enter', hint: 'The shortest way to a very big garden' }, { id: 'rubber', name: 'The best colleague he has', hint: 'It never says a word, and it is always right' }, { id: 'demons', name: 'Yes, it runs on him', hint: 'It runs on everything with a screen' }, { id: 'football', name: 'Can we have it back?', hint: 'The children next door have a good left foot' },
    { id: 'balcony', name: 'Wherefore', hint: 'A window, a moon, and somebody below with a lute' }, { id: 'parcel', name: 'We missed you today', hint: 'He was in the whole day' },
    { id: 'wall', name: 'Semi-detached', hint: 'Throw him at the side of the window, hard', on: 'wall', play: SCENES.wall }, { id: 'space', name: 'A room with a view', hint: 'Throw him straight up, out of sight', on: 'space', play: SCENES.space }, { id: 'advent', name: 'One for every day', hint: 'Dress him warmly, and count to twenty-four', wear: SNOWY }, { id: 'narnia', name: 'Through the wardrobe', hint: 'In the cold months the wardrobe is longer than it looks', wear: SNOWY },
  ],
  /* whose easter egg he can take over, and what he makes of it */
  copies: { 'gus:door': 'steal-door', 'nimbo:hal': 'steal-hal', 'cobble:pass': 'steal-pass', 'brick:qblock': 'steal-qblock' },
  achievements: [
    { id: 'pies-10', name: 'Left out to cool', how: 'Give him 10 pies', when: { count: 'feed:pie', of: 10 } }, { id: 'rings-25', name: 'Ding dong ditch', how: 'Ring his doorbell 25 times', when: { count: 'anim:ring', of: 25 } }, { id: 'mats-5', name: 'Open house', how: 'Give him the welcome mat 5 times', when: { count: 'item:mat', of: 5 } }, { id: 'garden-5', name: 'Best kept window box', how: 'Give him the watering can 5 times', when: { count: 'item:can', of: 5 } },
    { id: 'hats', name: 'Under one roof', how: 'Try on everything for the roof', when: { each: hats.map(c => 'wear:' + c) } }, { id: 'thrown', name: 'Moving house', how: 'Throw him into the wall and into space', when: { secretsOf: ['wall', 'space'] } }, { id: 'shell', name: 'Read the manual', how: 'Find how to leave, how to ask, the other one and the empty lot', when: { secretsOf: ['vim', 'sudo', 'fork', 'rmrf'] } }, { id: 'painted', name: 'Seven coats of paint', how: 'Try on all of his colours', when: { each: Object.keys(SKINS).map(c => 'colour:' + c) } },
  ],
  post: ['It did not fit through my door. So it must be yours.'],    // beside a parcel nobody has opened yet (player/post.js)
  sayings: ['It ends well. They get a bigger kitchen.', 'Chapter one: the door. Chapter two: the window.', 'The butler lived in the wall the whole time.', 'A thriller about damp. I could not put it down.', 'It says: location, location, location.', 'The cat did it. The one on the roof.'],
  /* the small houses */
  little: {
    names: ['paper', 'harbour', 'barn', 'oak', 'plum'], w: 34, h: 24, feet: { x: 17, y: 23 }, gap: 22, scale: 1, speed: 20, fps: RATE, total: (i, state) => (state === 'happy' ? 24 : 48),
    draw: (i, state, f, { dir, like } = {}) => ({ ...kit.as(like, () => kit.picture(34, 24, l => { const air = state === 'jumping', glad = state === 'happy' || state === 'done'; kit.baby(l, 1, 0, f, { kind: i % 5, walk: state === 'walking' || air, up: state === 'happy' ? Math.round(3 * Math.abs(Math.sin(f / 3))) : 0, happy: glad, arms: glad && f % 12 < 7 }); if (state === 'working') kit.task(l, i, -10, 0, f); })), flip: dir > 0 }),
  },
});
