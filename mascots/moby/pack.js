/* What the player needs to know about Moby the whale. The drawing is in art.js, the longer secrets are in secrets.js. The format is described in ../README.md. */
const { kit, COLOURS: SKINS, W: PIC_W, H: PIC_H, OX: LEFT, OY: TOP, FLOOR: GROUND, FPS: RATE, A: ANIM } = PIXEL_MASCOTS.moby, own = PIXEL_MASCOTS.moby;
const { lerp } = kit, SNOWY = ['winter', 'santa', 'scarf'], LOOKS = own.SLOTS;
/* a single bubble, for one of the secrets: small, middle and large */
const SOLO = Object.fromEntries([4, 5.4, 7].map((r, i) => ['bubble' + i, () => { const l = kit.layer(); kit.ell(l, 36.5, 20.5, r + .5, r + .5, '#3f7fe0'); kit.ell(l, 36.5, 20.5, r - .5, r - .5, '#c9ecffb0'); kit.rect(l, 36 - r * .55, 20 - r * .5, 2, 1, kit.WHITE); kit.rect(l, 36 - r * .6, 20 - r * .5, 1, 2, kit.WHITE); return l; }]));
/* the visitor: a long dark thing with a light that hangs under it */
SOLO.probe = f => { const l = kit.layer(), g = ['#8a8c9c', '#5a5b67', '#c3c6d4'], low = 3 + 2 * Math.sin(f / 9); kit.part(l, q => { kit.rect(q, 6, 12, 60, 13); kit.ell(q, 6, 18.5, 5, 6); kit.ell(q, 66, 18.5, 5, 6); }, ['#23273c', '#3a4060', '#6b7299'], { tidy: false }); for (const x of [14, 26, 45, 57]) kit.rect(l, x, 12, 1, 13, '#23273c'); for (let i = 0; i < 9; i++) kit.rect(l, 10 + i * 6.4, 17, 2, 2, (f >> 2) % 9 === i ? '#8fe6ff' : '#23273c'); kit.line(l, 36, 25, 36, 29 + low, g[1]); kit.part(l, q => kit.ell(q, 36, 31 + low, 3.4, 3.4), f % 16 < 8 ? ['#3a9fc9', '#8fe6ff', '#ffffff'] : ['#2b5f9e', '#5bb8ff', '#c9ecff'], { tidy: false }); return l; };
const KIDS = ['blue', 'orca', 'narwhal', 'beluga', 'pink'];
Object.assign(own, {
  about: 'A small whale. Everything you lose is probably in him', feet: { x: 38 + LEFT, y: GROUND + 1 + TOP }, body: { w: 42, h: 30, over: 8, reach: 33 }, turn: 'flip', faces: -1,
  anims: kit.infoOf(), draw: (id, f, o) => (SOLO[id] ? SOLO[id](f) : kit.frame(id, f, o)), intro: kit.introOf, outro: kit.outroOf, fps: id => ANIM[id]?.fps || RATE,
  states: {
    idle: ['idle', 'idle', 'sway', 'roof', 'stare'], quiet: ['quiet', 'roof'], moment: ['spout', 'yawn', 'banana', 'bubbles', 'song', 'itch', 'crab', 'sneeze', 'shower', 'ball', 'duck'],
    thinking: ['think', 'ponder', 'sink', 'pace'], writing: ['work', 'rush', 'scribe'], tool: ['read', 'sonar', 'dig'], subagents: ['teach'], calling: ['call'], thanks: ['thanks'], compacting: ['gulp', 'load'],
    waiting: ['wave', 'horn', 'slap', 'ask', 'knock'], done: ['party', 'dance', 'proud'], failed: ['tantrum', 'dizzy', 'faint', 'sulk'], asleep: ['sleep', 'snore'], waking: ['wake', 'stretch'], tap: ['hearts', 'nuzzle', 'ruffle'], tickle: ['ruffle', 'squirt'],
    hungry: ['hungry', 'tummy', 'beg', 'wilt'], full: ['full'], kick: ['slap'], growing: ['grow'], hello: ['wave'], meet: ['wave', 'song', 'nuzzle', 'dance'], give: ['give'], take: ['take'], drag: ['drag'], air: ['fall'], land: ['land'],
    music: ['song'], scared: ['scared'], slip: ['slip'], faint: ['down'], revive: ['getup'], shout: ['horn'], stomp: ['slap'], party: ['dance'], leap: ['diving'], hero: ['heropose'], takeoff: ['takeoff'], touchdown: ['touchdown'],
  },
  moves: Object.fromEntries([['walk'], ['run'], ['carry'], ['sneak'], ['roll', { level: 2 }], ['fly', { level: 3 }], ['flee', { hidden: true }], ['skate', { wear: SNOWY, ice: true }]].map(([k, more]) => [k, { id: k, speed: ANIM[k].speed, ...more }])),
  lifts: { at: 9 },                                                               // his take-off: in the air from frame 9
  heavy: .5, pranks: { lullaby: 4, fountain: 3 },                                                // what he starts with the others
  foods: [{ id: 'shrimp', name: 'Shrimp', eat: 'eat' }, { id: 'krill', name: 'Bowl of krill', eat: 'eat-krill' }, { id: 'kelp', name: 'Kelp', eat: 'eat-kelp' }, { id: 'fish', name: 'Fish', eat: 'eat-fish' }, { id: 'sushi', name: 'Sushi', eat: 'eat-sushi', level: 3 }, { id: 'cone', name: 'Ice cream', eat: 'eat-cone', level: 4 }].map(f => ({ ...f, skip: true })),
  things: [
    { id: 'shell', name: 'Seashell', use: 'listen', quick: true }, { id: 'bottle', name: 'Message in a bottle', use: 'stare', says: true }, { id: 'boat', name: 'Toy boat', use: 'boat', quick: true }, { id: 'duck', name: 'Rubber duck', use: 'duck', quick: true }, { id: 'ball', name: 'Beach ball', use: 'ball', quick: true },
    { id: 'starfish', name: 'Starfish', use: 'starry', quick: true }, { id: 'anchor', name: 'Anchor', use: 'anchored', quick: true }, { id: 'umbrella', name: 'Umbrella', use: 'rainy', quick: true }, { id: 'clam', name: 'A clam', gives: 'friend' }, { id: 'gift', name: 'Present', use: 'party', gives: 'snack' }, { id: 'book', name: 'Book', use: 'read' },
  ],
  thing: id => kit.crop(l => kit.ITEMS[id](l, 30, 50)),
  wear: [{ id: 'plain', name: 'Just whale' }, { id: 'sailor', name: 'Sailor hat', level: 2 }, { id: 'bow', name: 'Bow on his tail', level: 2 }, { id: 'snorkel', name: 'Snorkel', level: 3 }, { id: 'scarf', name: 'Tail scarf', level: 3 }, { id: 'winter', name: 'Bobble hat', level: 3, season: 'winter' }, { id: 'tophat', name: 'Top hat', level: 4 }, { id: 'monocle', name: 'Monocle', level: 4 }, { id: 'santa', name: 'Santa hat', level: 4 }, { id: 'ring', name: 'Life ring', level: 5 }, { id: 'party', name: 'Party hat', level: 5 }, { id: 'flowers', name: 'Flowers on his tail', level: 6 }, { id: 'pirate', name: 'Pirate hat', level: 6 }, { id: 'octopus', name: 'Octopus', level: 7 }, { id: 'viking', name: 'Viking helmet', level: 7 }, { id: 'crown', name: 'King of whales', level: 8 }, { id: 'giant', name: 'Big green smasher', level: 9 }, { id: 'sub', name: 'Yellow submarine', level: 10 }],
  colours: [{ id: 'blue', name: 'Blue' }, { id: 'orca', name: 'Orca', level: 2 }, { id: 'beluga', name: 'Beluga', level: 3 }, { id: 'coral', name: 'Coral', level: 4 }, { id: 'narwhal', name: 'Narwhal', level: 5 }, { id: 'mint', name: 'Lagoon', level: 6 }, { id: 'abyss', name: 'Deep sea', level: 7 }].map(c => ({ swatch: SKINS[c.id][0][1], ...c })),
  costume: 'giant', // what he wears among the heroes
  mouth: [19, 8],
  swim: { id: 'walk', deep: 9, say: 'Finally.' },                                                    // when the page is under water (player/water.js)
  crowd: { angry: 'scared', kaiju: 'scared', petunia: 'scared', probe: 'scared', orchestra: 'dance', rainbow: 'dance', fluent: 'laugh', balloon: 'laugh' }, // how the others take his easter eggs
  slots: LOOKS, slotNames: { neck: 'Face and tail' },
  dress: (outfit, colour) => ({ outfit, colour }),
  secrets: [
    { id: 'dick', name: 'Call him Ishmael', hint: 'Somebody has been looking for him for years' }, { id: 'ship', name: 'So that is where it went', hint: 'He has eaten something large' }, { id: 'jonah', name: 'Somebody lives in there', hint: 'There is a light on' }, { id: 'petunia', name: 'Oh no, not again', hint: 'He gets to think about life, briefly' },
    { id: 'leap', name: 'Free at last', hint: 'One big jump, one small friend' }, { id: 'birds', name: 'Over capacity', hint: 'Too many people came at once' }, { id: 'balloon', name: 'Too much air', hint: 'He holds his breath for too long' }, { id: 'rainbow', name: 'A song you cannot get rid of', hint: 'It was everywhere in 2011' },
    { id: 'caught', name: 'It was this big', hint: 'He went fishing' }, { id: 'orchestra', name: 'The deepest voice', hint: 'A great evening at the opera' }, { id: 'lonely', name: 'Somebody answers', hint: 'He sings every night, to nobody', play: SCENES.lonely }, { id: 'angry', name: 'You would not like him hungry', hint: 'Somebody took the last shrimp', play: SCENES.angry },
    { id: 'containers', name: 'It works on his back', hint: 'Somebody needed a place to stack things' }, { id: 'blocks', name: 'The long one', hint: 'He is waiting for one special piece' }, { id: 'kaiju', name: 'Big in the city', hint: 'People run, and one helicopter comes' }, { id: 'fluent', name: 'Somebody speaks whale', hint: 'A small fish with a big accent' },
    { id: 'letter', name: 'He used to be a lamp', hint: 'It happens right before the film' }, { id: 'crane', name: 'One move', hint: 'An old master taught him to stand on one leg. He has none' }, { id: 'busstop', name: 'The night bus is late', hint: 'It rains, and he is not waiting alone' }, { id: 'noodle', name: 'One noodle for two', hint: 'A dinner by candlelight, without the candle' },
    { id: 'dune', name: 'Walk without rhythm', hint: 'Something moves under the sand' }, { id: 'probe', name: 'The call was for him', hint: 'Something up there waits for an answer', play: SCENES.probe }, { id: 'sky', name: 'The night whales fly', hint: 'It happens once a year, when nobody looks', play: SCENES.sky },
    { id: 'pop', name: 'Every last bubble', hint: 'Do not let one of them get away', play: SCENES.pop, byHand: true }, { id: 'wall', name: 'Whale meets glass', hint: 'Throw him at the side of the window, hard', on: 'wall', play: SCENES.wall }, { id: 'space', name: 'The sea above the sea', hint: 'Throw him straight up, out of sight', on: 'space', play: SCENES.space },
    { id: 'frozen', name: 'It was colder than he thought', hint: 'He needs something warm to wear', wear: SNOWY }, { id: 'snowwhale', name: 'A whale made of snow', hint: 'He needs something warm to wear', wear: SNOWY },
  ],
  /* whose easter egg he can take over, and what he makes of it */
  copies:    { 'rollo:magic': 'steal-magic', 'gus:ballet': 'steal-ballet', 'bruno:bow': 'steal-bow', 'rollo:chomp': 'steal-chomp' },
  achievements: [
    { id: 'spout-25', name: 'Thar he blows', how: 'See his fountain 25 times', when: { count: 'anim:spout', of: 25 } }, { id: 'krill-10', name: 'Only 40 million to go', how: 'Give him 10 bowls of krill', when: { count: 'feed:krill', of: 10 } }, { id: 'bottles-5', name: 'Pen pals', how: 'Give him 5 bottles', when: { count: 'item:bottle', of: 5 } }, { id: 'clams-5', name: 'A whole pod', how: 'Open 5 clams', when: { count: 'item:clam', of: 5 } },
    { id: 'hats', name: 'A hat for every wave', how: 'Try on every hat', when: { each: LOOKS.head.map(c => 'wear:' + c) } },
    { id: 'bath', name: 'Bath time', how: 'Give him the duck, the boat and the ball', when: { each: ['item:duck', 'item:boat', 'item:ball'] } }, { id: 'thrown', name: 'Not a flying fish', how: 'Throw him into the glass and into space', when: { secretsOf: ['wall', 'space'] } }, { id: 'inside', name: 'What is in there?', how: 'Find out what he has swallowed', when: { secretsOf: ['ship', 'jonah'] } }, { id: 'kinds', name: 'Seven seas', how: 'Try on all of his colours', when: { each: ['blue', 'orca', 'beluga', 'coral', 'narwhal', 'mint', 'abyss'].map(c => 'colour:' + c) } },
  ],
  sayings: ['It says: send shrimp.', 'I ate it. By accident.', 'It is your own message. You wrote it on Tuesday.', 'Dear whale, please give the boat back.', 'It is empty. That is also an answer.', 'I looked into it, deeply. It is deep.'],
  /* the baby whales */
  little: {
    names: KIDS, w: 32, h: 22, feet: { x: 16, y: 21 }, gap: 22, scale: 1, speed: 20, fps: RATE, total: (i, state) => (state === 'happy' ? 24 : 48),
    draw: (i, state, f, { dir } = {}) => ({ ...kit.picture(32, 22, l => { const air = state === 'jumping', glad = state === 'happy' || state === 'done'; kit.baby(l, 1, 0, f, { kind: i % 5, walk: state === 'walking' || air, open: glad && f % 12 < 7, up: state === 'happy' ? Math.round(2 * Math.abs(Math.sin(f / 3))) : 0, jet: glad ? kit.clamp(Math.sin(f / 24 * Math.PI) * 1.6) : 0 }); if (state === 'working') kit.task(l, i, -9, 0, f); }), flip: dir > 0 }),
  },
});
