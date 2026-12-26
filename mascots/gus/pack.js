/* What the player needs to know about Gus the goose. The drawing is in art.js, the longer secrets are in secrets.js. The format is described in ../README.md. */
const { kit, COLOURS: FEATHERS, W: PIC_W, H: PIC_H, OX: LEFT, OY: TOP, FLOOR: GROUND, FPS: RATE, A: ANIM } = PIXEL_MASCOTS.gus, own = PIXEL_MASCOTS.gus;
const { lerp } = kit, SNOWY = ['winter', 'santa'], LOOKS = own.SLOTS;
/* a single feather, for one of the secrets */
const SOLO = { feather: (f, o) => { const l = kit.layer(); kit.feather(l, 36, 25, 0, o); return l; } };
const KIDS = ['yellow', 'grey', 'gold', 'pink', 'blue'];
Object.assign(own, {
  about: 'A goose. He knows what he did', inspiredBy: 'Desktop Goose and Untitled Goose Game', feet: { x: 38 + LEFT, y: GROUND + 1 + TOP }, body: { seat: 5, w: 38, h: 36, over: 8, reach: 30 }, turn: 'flip', faces: -1,
  anims: kit.infoOf(), draw: (id, f, o) => (SOLO[id] ? SOLO[id](f, o) : kit.frame(id, f, o)), intro: kit.introOf, outro: kit.outroOf, undo: true, stands: id => ANIM[id]?.at && 38 - ANIM[id].at[0], fps: id => ANIM[id]?.fps || RATE,
  gaze: { speed: 9, patience: 12 }, // how it looks at the pointer, see player/gaze.js
  peeks: .26, // how far its feet stay behind the edge of the page when it looks round the corner, in body widths
  states: {
    idle: ['idle', 'idle', 'sway', 'roof', 'stare'], quiet: ['quiet', 'roof'], bedtime: ['off'], peek: ['peek'], over: ['over'], moment: ['jump', 'drink', 'preen', 'yawn', 'flap', 'butterfly', 'puddle', 'sneeze', 'honk', 'nest', 'ball', 'oneleg', 'gum', 'loud', 'selfie'],
    thinking: ['think', 'ponder', 'pace'], writing: ['work', 'rush', 'scribe'], tool: ['read', 'dig', 'mend'], subagents: ['scribe', 'pace', 'loud'], calling: ['honk'], thanks: ['proud'], compacting: ['load', 'nest'],
    waiting: ['honk', 'loud', 'wave', 'ask', 'knock'], done: ['party', 'dance', 'proud'], failed: ['tantrum', 'dizzy', 'faint', 'sulk'], asleep: ['sleep', 'oneleg'], waking: ['wake', 'stretch'], tap: ['hearts', 'nuzzle', 'ruffle'], tickle: ['ruffle', 'snap'],
    hungry: ['hungry', 'tummy', 'wilt', 'beg'], full: ['full'], kick: ['flap'], growing: ['grow'], hello: ['wave'], coin: ['coin'], meet: ['honk', 'wave', 'nuzzle', 'dance'], give: ['give'], take: ['take'], drag: ['drag'], shaken: ['shaken'], woozy: ['woozy'], air: ['fall'], land: ['land'],
    music: ['croon'], ready: ['mic-wait'], early: ['early'], mic: ['mic'], micdrop: ['micdrop'], scared: ['scared'], snatch: ['snatch'], gobble: ['gobble'], burn: ['burn'], slip: ['slip'], sing: ['sing'], faint: ['ko'], revive: ['getup'], shout: ['honk'], snubbed: ['sulk'], leap: ['leap'], party: ['cheer'], hero: ['hero'], takeoff: ['takeoff'], touchdown: ['touchdown'],
  },
  cheats: true, plugs: { id: 'loud', x: 41, y: 14, hits: 30, out: 59 },
  glide: [44, 60],
  pace: { id: 'pace', speed: ANIM.pace.speed },
  moves: Object.fromEntries([['walk'], ['run'], ['flee', { hidden: true }], ['chase', { hidden: true }], ['carry'], ['sneak'], ['fly', { level: 2 }], ['glide', { hidden: true }], ['mine', { hidden: true }], ['skate', { wear: SNOWY, ice: true }]].map(([k, more]) => [k, { id: k, speed: ANIM[k].speed, ...more }])),
  foods: [{ id: 'bread', name: 'Bread', eat: 'eat' }, { id: 'corn', name: 'Corn cob', eat: 'eat-corn' }, { id: 'grass', name: 'Grass', eat: 'eat-grass' }, { id: 'fish', name: 'Fish', eat: 'eat-fish', rarity: 'common' }].map(f => ({ ...f, skip: true })),
  things: [
    { id: 'shoe', name: 'Somebody\'s shoe', use: 'boots', quick: true }, { id: 'note', name: 'A note', use: 'letter', quick: true, says: true }, { id: 'feather', name: 'Feather', use: 'plume', quick: true }, { id: 'egg', name: 'An egg', gives: 'friend' }, { id: 'gift', name: 'Present', use: 'party', gives: 'snack' },
    { id: 'book', name: 'Book', use: 'story', quick: true }, { id: 'puddle', name: 'Bucket of water', use: 'bucket', quick: true }, { id: 'key', name: 'Your key', use: 'bury', quick: true }, { id: 'ball', name: 'Ball', use: 'ball', quick: true },
  ],
  thing: (id, o) => kit.as(o, () => kit.crop(l => kit.ITEMS[id](l, 30, 50))),
  lifts: { run: 3, at: 18 },                                                       // his take-off: runs from frame 3, in the air from 18
  blamed: true, pranks: { chase: 4, wake: 3, fish: 3, hat: 3 }, loves: ['rain'], grabs: .34,                               // what he starts with the others, and how far into `snatch` he has it
  copies:    { 'cobble:sword': 'steal-sword', 'rollo:magic': 'steal-magic', 'moby:orchestra': 'steal-opera', 'bruno:zen': 'steal-zen' },   // whose easter egg he has a version of his own of, after he has watched it
  /* the nest that stays on the page when he gets up, see player/nest.js: how he builds it, sits in it, takes it apart, and gets somebody out of it */
  nest: { ...kit.NEST, build: 'nest', sits: ['nest', 'brood'], apart: 'unnest', torn: kit.torn, pic: kit.nestPic, left: kit.nestLeft, name: 'A nest',
    tools: { sweep: kit.SWEEPS, loud: [24, 36, 59], knife: [44, 60, 84] }, quiet: ['knife'], mine: ['That is MY nest.', 'Out. Now.', 'I built that. Myself.', 'Excuse me?'], back: ['Mine.', 'Still warm. Disgusting.', 'As it should be.'], spite: ['Then nobody gets it.', 'My nest, my rules.'], top: ['Fine. I have a cushion.', 'I can wait.'] },
  steals: .75,                                                                       // other people's things: he rather takes them than kicks them
  costume: 'bat', // what it wears among the heroes
  wear: [{ id: 'plain', name: 'Just feathers' }, { id: 'bow', name: 'Bow tie', rarity: 'common' }, { id: 'tophat', name: 'Top hat', rarity: 'common' }, { id: 'tie', name: 'Office tie', rarity: 'common' }, { id: 'winter', name: 'Winter scarf', rarity: 'common', season: 'winter' }, { id: 'santa', name: 'Santa hat', rarity: 'uncommon', season: 'christmas', auto: false }, { id: 'straw', name: 'Straw hat', rarity: 'uncommon' }, { id: 'bell', name: 'Little bell', rarity: 'uncommon' }, { id: 'sailor', name: 'Sailor hat', rarity: 'uncommon' }, { id: 'party', name: 'Party hat', rarity: 'common' }, { id: 'crown', name: 'Crown', rarity: 'rare' }, { id: 'glitter', name: 'Glitter top hat', rarity: 'rare', season: 'newyear' }, { id: 'post', name: 'Love letters', rarity: 'uncommon', season: 'valentine' }, { id: 'rain', name: 'Rain hat and boots', rarity: 'rare', season: 'spring' }, { id: 'shell', name: 'Egg shell', rarity: 'uncommon', season: 'easter' }, { id: 'cap', name: 'Cap and sunglasses', rarity: 'uncommon', season: 'summer' }, { id: 'flatcap', name: 'Flat cap and scarf', rarity: 'uncommon', season: 'autumn' }, { id: 'vampire', name: 'Vampire cape', rarity: 'rare', season: 'halloween' }, { id: 'bee', name: 'Bee suit', rarity: 'epic' }, { id: 'bat', name: 'Hero of the night', rarity: 'legendary' },
    { id: 'peacock', name: 'Peacock', rarity: 'legendary', season: 'newyear' }, { id: 'berry', name: 'Dipped strawberry', rarity: 'epic', season: 'valentine' }, { id: 'daisy', name: 'Daisy', rarity: 'epic', season: 'spring' }, { id: 'hen', name: 'Mother hen', rarity: 'epic', season: 'easter' }, { id: 'flamingo', name: 'Flamingo', rarity: 'epic', season: 'summer' }, { id: 'fox', name: 'Fox in disguise', rarity: 'legendary', season: 'autumn' }, { id: 'ghost', name: 'Bed sheet ghost', rarity: 'epic', season: 'halloween' }, { id: 'penguin', name: 'Penguin', rarity: 'epic', season: 'winter' }, { id: 'tree', name: 'Christmas tree', rarity: 'legendary', season: 'christmas' }, { id: 'postie', name: 'Star postie', rarity: 'legendary', reward: 'shared' },
  ],
  colours: [{ id: 'white', name: 'White' }, { id: 'grey', name: 'Greylag', rarity: 'common' }, { id: 'brown', name: 'Brown', rarity: 'common' }, { id: 'blossom', name: 'Blossom', rarity: 'uncommon' }, { id: 'lilac', name: 'Lilac', rarity: 'rare' }, { id: 'night', name: 'Black swan', rarity: 'rare' }, { id: 'gold', name: 'Golden goose', rarity: 'epic' }].map(c => ({ swatch: FEATHERS[c.id][0][1], ...c })),
  hands: { items: kit.ITEMS, rect: kit.rect, at: [-1, -8] }, // what he can carry, how a thing is drawn, and where his grip is from the spot his things are drawn at
  /* his mirror as it stands there, from: its bottom middle from his feet */
  props: { mirror: (o = {}, f = 0) => ({ ...kit.crop(l => kit.mirror(l, f, o)), from: [-40.5, 0] }) },
  mouth: [21, 32],
  swim: { id: 'walk', deep: 9 },                                                                     // when the page is under water (player/water.js)
  watches: { notice: ['flap', '!'], warn: ['honk'], ouch: ['ruffle'], blame: ['stare', 'Not me!'], gotcha: ['proud', 'Ha!'], laugh: ['party'] }, // what it does while others are on stage
  crowd: { kong: 'scared', scream: 'scared', knife: 'scared', roll: 'dance', flappy: 'laugh', wall: 'laugh', sling: 'laugh', crate: 'scared', choir: 'dance' }, // how the others take his easter eggs
  recalls: { odds: .5, lines: ['Oh. Right. Wings.', 'I can FLY?', 'Meant to do that.', 'Nearly forgot.'] },    // thrown, he sometimes remembers what the wings are for
  pane: { odds: .05, hit: 'splat', slide: 13, after: ['dizzy', 'honk'], lines: ['Who put that there?', 'I meant to do that.', 'That air was hard.', 'HONK. Move it.', 'Nobody saw that.'] },   // flying, he sometimes finds the side of the window (player/pet.js)
  shake: { after: ['tantrum'] }, // held and shaken: what flies off, and what he thinks of it afterwards
  slots: LOOKS,
  dress: (outfit, colour) => ({ outfit, colour }),
  secrets: [
    { id: 'father', name: 'Somebody\'s father', hint: 'He breathes a bit heavily today' }, { id: 'nils', name: 'All the way to the north', hint: 'A very small boy wants to see the country' }, { id: 'roll', name: 'Never going to give you up', hint: 'You know the rules, and so does he' }, { id: 'door', name: 'Here is Gus', hint: 'The door is locked. That will not stop him' },
    { id: 'crane', name: 'The crane kick', hint: 'If he does it right, nobody can defend' }, { id: 'ring', name: 'His precious', hint: 'One ring to honk them all' }, { id: 'flappy', name: 'One more try', hint: 'Mind the gap' }, { id: 'singin', name: 'Singing in the puddles', hint: 'What a glorious feeling' },
    { id: 'road', name: 'Make way', hint: 'Somebody small has to cross the road' }, { id: 'kong', name: 'King of the skyline', hint: 'He climbed the tallest building he could find' }, { id: 'scream', name: 'A very famous painting', hint: 'It hangs in Oslo, usually without a goose' },
    { id: 'thief', name: 'He has your pointer', hint: 'Do not leave things lying around', play: SCENES.thief }, { id: 'window', name: 'Home delivery', hint: 'He found it on the internet' }, { id: 'knife', name: 'Nobody knows where he got it', hint: 'Everybody stay calm' }, { id: 'crate', name: 'Just a box', hint: 'Nothing to see here' },
    { id: 'mirror', name: 'What he sees in the mirror', hint: 'He is very sure of himself' }, { id: 'ballet', name: 'Swan for a day', hint: 'He has always wanted to dance' }, { id: 'wingman', name: 'Talk to me, goose', hint: 'He has a need for speed' }, { id: 'sling', name: 'Launched at the pigs', hint: 'They took the eggs' },
    { id: 'reeds', name: 'It is laughing at you', hint: 'Something hides in the reeds' }, { id: 'golden', name: 'The golden egg', hint: 'An old story, and he is in it', play: SCENES.clutch }, { id: 'migrate', name: 'Wrong flock', hint: 'Every autumn they fly past', play: SCENES.migrate }, { id: 'choir', name: 'The choir', hint: 'They have been practising', play: SCENES.choir },
    { id: 'feather', name: 'A feather for you', hint: 'Catch it before it lands', play: SCENES.feather, byHand: true }, { id: 'wall', name: 'Goose meets wall', hint: 'Throw him at the side of the window, hard', on: 'wall', play: SCENES.wall }, { id: 'space', name: 'Higher than geese go', hint: 'Throw him straight up, out of sight', on: 'space', play: SCENES.space },
    { id: 'flake', name: 'First snow', hint: 'He needs something warm to wear', wear: SNOWY }, { id: 'snowgoose', name: 'A friend made of snow', hint: 'Dress him for a whole day in the snow', wear: SNOWY },
  ],
  achievements: [
    { id: 'honk-25', name: 'Honk', how: 'Hear him honk 25 times', when: { count: 'anim:honk', of: 25 } }, { id: 'shoes-5', name: 'Shoe collection', how: 'Give him 5 shoes', when: { count: 'item:shoe', of: 5 } }, { id: 'eggs-5', name: 'Mother goose', how: 'Hatch 5 eggs', when: { count: 'item:egg', of: 5 } }, { id: 'keys-5', name: 'Where are my keys', how: 'Let him bury your key 5 times', when: { count: 'item:key', of: 5 } },
    { id: 'thrown', name: 'Not that kind of flying', how: 'Throw him into a wall and into space', when: { secretsOf: ['wall', 'space'] } }, { id: 'trouble', name: 'A horrible day', how: 'See him steal, sneak and wave a knife', when: { secretsOf: ['thief', 'crate', 'knife'] } }, { id: 'feathers', name: 'Every feather', how: 'Try on all of his colours', when: { each: ['white', 'grey', 'brown', 'blossom', 'lilac', 'night', 'gold'].map(c => 'colour:' + c) } },
    { id: 'hats', name: 'Well dressed', how: 'Try on every hat', when: { each: LOOKS.head.map(c => 'wear:' + c) } },
  ],
  post: ['Honk. Your parcel. I only bit it once.'],    // beside a parcel nobody has opened yet (player/post.js)
  sayings: ['Honk.', 'Your bread or your semicolons.', 'I moved one of your brackets. Good luck.', 'It was like that when I got here.', 'Peace was never an option in this meeting.', 'This desk is mine now.'],
  /* the goslings */
  little: {
    names: KIDS, w: 28, h: 22, feet: { x: 14, y: 21 }, gap: 22, scale: 1, speed: 24, fps: RATE, total: (i, state) => (state === 'happy' ? 24 : 48),
    draw: (i, state, f, { dir } = {}) => ({ ...kit.picture(28, 22, l => { const air = state === 'jumping'; kit.gosling(l, 2, 0 - (state === 'happy' ? Math.round(2 * Math.abs(Math.sin(f / 3))) : 0), f, { kind: i % 5, walk: state === 'walking' || air, open: (state === 'happy' || state === 'done') && f % 12 < 7, up: state === 'happy' || state === 'done' ? 2 : 0 }); if (state === 'working') kit.task(l, i, -7, 0, f); }), flip: dir > 0 }),
  },
});
