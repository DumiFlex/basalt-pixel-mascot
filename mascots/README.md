# Adding a mascot

This is about mascots drawn in code that come with the project. For one made of pictures that people add themselves, see [starter](../starter/README.md).

A mascot is a folder here with up to five plain scripts. `npm run build` finds every folder that has a `pack.js` and puts it into the player.

This page says what the files look like. What a mascot needs to have, how it behaves and where else it has to turn up is in [the standard for our mascots](../docs/MASCOTS.md). Read that first.

| File         | What is in it                                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------- |
| `art.js`     | The drawings and animations. It can also work alone on a page with a script tag                                                   |
| `secrets.js` | Optional: secrets that need more than one animation                                                                               |
| `acts.js`    | Optional: special moves people can ask for, `{ id, name, play }`; `play` is an animation or a scene like the ones in `secrets.js` |
| `pack.js`    | What the player needs to know, left in `PIXEL_MASCOTS.<id>`                                                                       |
| `sounds.js`  | Optional: what it sounds like                                                                                                     |

They share one scope, in that order, so `pack.js` can use whatever `art.js` declares. Nothing leaks to other mascots.

Then run:

```bash
npm install
npm run build
npm test                          # is everything there, can every picture be drawn
node tools/check.js <id>          # jumps, pop-ins and clipping, per animation
```

To see it move, run `npm start` and open `/tools/play.html` there.

## The pack

```js
PIXEL_MASCOTS.pip = {
  id: 'pip',
  name: 'Pip',
  about: 'A small bird',
  // basedOn (only for fan art): { what: 'the mascot of Nest', owner: 'the Nest project' }. The plugin then says so, and
  // the same sentence belongs on its page and in NOTICE.md, which also says what the license covers.
  // inspiredBy: 'Some Game', when some of its tricks come from somewhere: said in the same places, and in CREDITS.md
  W: 100,
  H: 80, // size of a drawing
  feet: { x: 50, y: 70 }, // where it touches the ground
  body: { w: 30, h: 40, over: 8 }, // what you can press; over: how far a hat sticks out above it
  // body.seat (optional): how far above the ground it sits in a nest somebody built, 6 without it
  // body.back (optional): how high its back is, where somebody can sit on top of it. Without it that is just under its head
  // lays (optional): how far from it a thing it brings ends up, when that isn't reach
  // reach (optional): how far in front of it things lie when it puts down, picks up or eats
  turn: 'dir', // 'dir': draw() gets dir and turns by itself. 'flip': the player mirrors it
  faces: 1, // with 'flip': the way the drawings look, 1 is right

  anims: { hop: { name: 'Hopping', group: 'Getting around', once: false } }, // group: one of the names in site/kinds.mjs
  draw: (id, frame, options) => pixels, // W * H colours, null where nothing is
  total: (id, cycles) => frames,
  intro: id => frames,
  outro: id => frames,
  fps: id => number,
  // intro and outro: getting a prop out and putting it away again
  // undo (optional): true when the intro looks right backwards. Whoever is interrupted while still getting it out puts it back that way
  // hold (optional): id => [from, to, thrown] or nothing: from which to which frame of the part that repeats the thing is in his hand.
  //   Until `from` he is still taking it out, from `to` on he puts it away. After `thrown` it is in the air and has to land first

  states,
  moves,
  foods,
  things,
  thing,
  wear,
  colours,
  dress,
  gaze, // optional, how it looks at the pointer while it stands there, see below
  secrets,
  achievements,
  sayings,
  little,
};
```

`draw` gets `cycles`, `dir`, `lx` and `ly` (where to look, -1 to 1, only for a pack with `gaze: { eyes: true }`), `gaze` (looking at the pointer, see below), `item` (what it holds), `lying` (that thing is on the ground in front of him: the first frame after the `intro` shows it there, and he picks it up), `from` and `mix` (the last drawing and how far to have moved on from it, for smooth changes), `flip` (true while the player shows the drawing mirrored, so mirror letters and they can be read), and whatever `dress` returned.

### Looking at the pointer

While it has nothing to do, a mascot looks at the pointer when that comes near. `player/gaze.js` works out where to and how much; the drawing gets `gaze: { k, x, y, qk, qx, qy }`: `k` from 0 to 1 is how much of it is looking, `x` and `y` from -1 to 1 are where to, and the ones with a `q` are the same but quicker, for a part that sees everything first (Bruno's bird). Move whatever shows it best: the eyes when they are large, else the neck, the head or the whole body. Do it in the pose, so that hats and costumes move along.

`gaze` in the pack is its temper: `speed` (5), `patience` (seconds until it has seen enough, 14), `turns` (whether it turns round to what is behind it, true). `eyes: true` is for eyes that follow all the time, like Rollo's, and `gaze: false` is for one that doesn't care.

### `states`

Lists of animation ids. One is picked at random; repeat one to see it more often.

| When                         | States                                                                                                                                                                                          |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Alone                        | `idle` `quiet` `moment` `hungry` `full` `asleep` `waking` `hello` `meet`                                                                                                                        |
| Chat status                  | `thinking` `writing` `tool` `subagents` `calling` `thanks` `compacting` `waiting` `done` `failed`                                                                                               |
| Your hand                    | `tap` `tickle` `drag` `shaken` `woozy` `air` `land` `kick`                                                                                                                                      |
| With the others              | `party` `scared` `faint` `revive` `leap` `hero`, and `flat` (optional): run over by something that rolls                                                                                        |
| Its character (all optional) | `slip` on somebody's ice, `shout`, `snubbed`; being chased or woken: `unmoved` doesn't care, `hide` can't be seen, `stomp` hits back; a stolen fish: `catch` `robbed`, `snatch` `gobble` `burn` |
| Things and levels            | `give` `take` (optional) `growing`, and `coin` (optional): finds a coin, which ends up 34 to 35 drawn pixels in front of it, or `coinAt` pixels when the pack has that                          |

Optional, for when it is alone: `peek` looks round the corner at the edge of the page (it uses `idle` without one; `peeks` in the pack says how far its feet stay behind the edge, in body widths), `bedtime` is how it goes to bed and must end in the pose the first of `asleep` begins with, `snowy` are moments for the winter months, and `goodbye` is how it disappears when it is switched off, instead of walking out by the side (with `moves.leave`, if it has that). `edge` looks down before it jumps off something. `wakes: { asleep: waking }` in the pack ties a way to wake up to a way to sleep, for one that still has its nightcap on.

`over` is for quiet hours, when they only look over the edge they stand on, each in its own way: the `intro` goes down behind the edge, the part that repeats comes up, has a look and goes down again, and the `outro` climbs back up. The player leaves it where it stands, so everything below the feet stays empty. About halfway through the part that repeats it is up, that is the picture for people who want no movement. Without `over` it just stands there, only lower.

`quiet` is what plays while you type or in quiet mode, so keep it calm. `hungry` moments are jokes: a mascot never suffers or begs.

### Getting on stage

Nothing in a drawing starts in mid-air or at the side of the picture, see [the standard](../docs/MASCOTS.md#two-rules). Three helpers in `art.js` do the work for Bruno, Gus, Moby, Brick and Nimbo, and Nook has his own:

- `climb(d, x, half, fn)` is for whoever comes from outside. Draw them at `x`, also when that is outside the picture: as far out as they are, they are that much behind the edge everybody stands on.
- `sunk(d, k, h, fn)`, called `rise` with Brick and Nimbo, lets a thing of height `h` come up from behind that edge, `k` from 0 to 1.
- `rect` turns with what it is on, at every angle. So put a stripe on a tool with it, and draw both in one `inFrame`.

In a scene, `s.prop()` returns `up()` and `down()` for the same.

### `moves`

`{ walk: { id, speed, rate } }`. `speed` is how many drawn pixels it moves per frame, so make it match the feet. `walk` and `carry` are needed. `run` is used for longer ways. Any other one turns up now and then on a stroll, and may have a `level`, a list of outfits in `wear`, or `hidden: true` for secrets only.

`ice: true` on a move leaves ice behind, and the others may slip on it. `chase` is how it runs after somebody.

`flee` is how it runs from something that rolls behind it; without one it uses `run`.

A mascot that can hang from the top has `hang: { feet, up, walk, states }` as well.

### Things, food and looks

- `things`: `{ id, name, use }`. `use` is an animation id or a scene (see below). `gives: 'snack'` or `'friend'` and `says: true` add something to it. Every thing must do something, and is drawn until it is gone: an animation that uses it says so with `item` (then it takes it out and puts it away), and a scene that eats it up calls `s.used()`. Something with `gives` opens by itself, where it lies, or hatches when it is a friend. `quick: true` uses it where it lies instead of picking it up first; the pack's `stands: id => …` then says how many art pixels before the thing it stops, so that the animation starts with it in the same place. Whatever it holds drops to the ground when it is interrupted.
- `pranks` (optional): what it starts with the others by itself and how much it likes to, such as `{ chase: 4, wake: 3 }`. The scenes are in `player/pranks.js`: `chase`, `wake` (somebody who sleeps), `fish` (takes somebody's catch), `lullaby`, `tower`, `campfire`, and in `player/plays.js`: `fountain`, `bath`, `ride`, `hat`, `tongue`, `story`. Hide and seek, football, the photo and other scenes in there need nothing: everybody can start them. The pesky ones are in `player/pesky.js`: `block` (needs a state `block`), `unplug` (needs a state `snip`, on somebody with `charges`), `soak` (needs a state `pour`), `shock`; `behind` and `shove` are for everybody. The ones that are meant well are in `player/mischief.js`: `peck` and `nest` (need `rider`), `spell` (needs `spell`), `setfree` (likes the food `fish`), `morning`, `hatjet`
- `fishes` (optional): `{ first: [animations], item, at }` for one that goes fishing and can lose its catch: what plays until it has it, what it is, and how far in front of it that hangs. Needs the states `catch` and `robbed`
- `recalls` (optional, needs `moves.fly`): `{ odds, lines }`. When you throw it, it sometimes remembers in mid-air that it can fly: how often, 0 to 1, and what it says then
- `pane` (optional, needs `moves.fly`): `{ odds, hit, slide, after, lines }`. Now and then it flies into the side of the window: how often instead of a walk, 0 to 1, the drawing that hits the glass (its foremost pixel is kept on the glass), the frame from which it slides down, what it plays on the ground afterwards, and what it says with the last of those
- `cheats: true` (optional): it is tempted to cheat in races and football three times as often as the others, see `player/referee.js`
- `plugs` (optional): an animation in which the ball gets stuck when it keeps goal: `{ id, x, y, hits, out }`, where the ball sits (in drawn pixels in front of its feet and above them) and the frames in which it goes in and comes out
- `glide` (optional, needs the state `slip`): `[from, to]`, the frames of `slip` in which it lies there. When you throw it onto ice at an angle it slides along like that, and then gets up
- `nest` (optional): something it builds that stays on the page when it goes, see `player/nest.js`. `build`, `sits` and `apart` are the animations in which it builds it, sits in it and takes it apart from beside it (`gap`: how far away it stands then). They draw it themselves, and leave it out with the option `laid`, once it lies on the page. `pic(high)` gives the two pictures of it, `far` behind whoever sits in it and `near` in front, `left(id, f)` how much of it there is when the animation is interrupted, and `torn(f)` how high it still is. `tools` are the animations with which it drives somebody out, with the frames that hit, and `quiet` those of them that make no noise. `mine`, `back`, `spite` and `top` are what it says
- `shake` (optional): what happens when you hold it and shake it. `bits` are the colours of the crumbs that fly off (or `dress => [colours]`, when they follow what it wears), `flicker: true` changes its colour at every turn, `out` are the ids of its things that can fall out (all of them without it), `from: 'mouth'` lets them come out of its mouth, `after` is what it plays once it's no longer dizzy. The states `shaken` (in your hand) and `woozy` (on the ground again) are optional too
- `heavy` (optional): 0 to 1. What it lands on shakes and everybody there feels it: a wobble far away, a hop nearer, thrown off right beside it, all of it less for those who are heavy themselves, and not at all for whoever is heavier
- `quakes` (optional): animations in which it hits the ground itself, and on which frame, such as `{ slam: 23 }`. The others feel that like a landing
- `insulated`, `loves: ['rain']`, a state `wet` (optional), for the scenes in `player/pesky.js`: it feels no electric shock, it likes getting rained on, and what rain does to it. `charges: { play, cut, item, at, from, to }` says that it can be unplugged: the animation in which it charges, the one that follows when the cable is cut (started with `skip`), the item it charges from, how many art pixels in front of its feet that stands, and between which frames it is plugged in
- `swim` (optional): for when the page is under water. `{ id, deep }` is the animation it swims in and how many drawn pixels of it stay under the surface; `{ sinks: true, after }` stays at the bottom and does `after` when it is dry. `say` is what it says. Without it, it swims in its walk
- `crowd` (optional): how the others take its secrets when they stand near, `{ flood: 'scared', cub: 'laugh' }`, or `'dance'`. Without it they just watch
- `watches` (optional): what it does by itself while others are on stage, `{ notice, warn, ouch, blame, gotcha, laugh }`, each `[animation, words]`. The words may be left out, and a `$` in them becomes the name of whoever it is about. A scene asks for them with `s.react('ouch')`; what a pack leaves out is a plain look for everybody
- `rider` (optional): `{ id, without }`, somebody small who lives on it and can fly off: its item, and the option of the drawing that leaves it out
- `spell` (optional): `{ play, f, at, side }`, how it does magic on somebody's snack in the scene `spell`: the animation, the frame in which the magic leaves, the art pixel it leaves from, and the side it can only turn to
- `brings` (optional): `{ hat: hand }`, what it holds with a hat when nothing else is picked for the hand. It keeps that when somebody takes the hat
- `copies` (optional): `{ 'rollo:magic': 'steal-magic' }`, its own version of somebody else's secret, which it may play after watching
- `lifts` (optional): for a take-off that starts with a run, `{ run, at }`: the frames where it starts to run and where its feet leave the ground
- `props` (optional): what others take from it in `player/twists.js`, as pictures made by the same functions that draw the easter egg, with `from` (the bottom middle, from its feet) and `grip`. `hands: { items, rect, at }` lets it carry what it takes from somebody else: its list of items, how it draws a rectangle, and where its grip is from the spot its items are drawn at. `up: true` is for a hand (a sword is held upright), and then `whole` and `cell` of its art go with it, so the fingers close round the hilt. Things others brought (`player/hands.js`) are given to it the same way, standing on their bottom middle like its own. Without `hands` the picture follows its mouth
- `cuts` (optional): how it cuts the wire a spy hangs on, in `player/twists.js`: `{ play, bites, at, word, tell }` are the animation, the three frames in which it goes at the wire (it gets thinner each time, the third is through), where that touches the wire (art pixels in front of its feet and above them), what is written beside it, and the animation that gives it away afterwards. `eats: true` takes the wire in its mouth, `sparks: true` and `burns: true` send sparks or flames from it, `side: 1` always stands to the right of it. Without `cuts` it never does it
- `blamed: true` (optional): gets the blame when somebody else has done it
- `mouth`, `bald`, `hot`, `tongue` (optional), for the scenes in `player/plays.js` and `twists.js`: where its mouth is in the drawing, the outfit it wears when somebody takes its hat, whether bath water boils around it, and `tongue: { open, at, colour }`, the animation with its mouth open, where the tongue starts, and its colour, for one long enough to snatch things
- `steals` (optional): how often it walks off with somebody else's thing instead of playing with it, 0 to 1
- `foods`: `{ id, name, eat, rarity }`
- `thing(id, dress)`: the picture of either one, as `{ w, h, px }`, in the colours of whoever it came from
- `wear` and `colours`: `{ id, name, rarity, season }`, colours also with a `swatch`. `rarity` is `common` `uncommon` `rare` `epic` or `legendary` and decides the price: 1, 2, 3, 5 or 8 coins; leave it out for what it has from the start. A single piece is `rare` at most, a colour `epic`, and a whole costume `epic` or `legendary`. Something that many mascots have, such as a crown, is equally rare for all of them. `season` is `newyear` `valentine` `easter` `halloween` `christmas` `winter` `spring` `summer` or `autumn`: free once that has begun. In the first six it puts it on by itself (small things in turn, a whole costume on the day itself), unless you add `auto: false`. The first outfit is the one it starts with `reward: '<award>'` instead of a season makes it a present the page gives with `award('<award>')`, never for sale; `rarity` is then only its badge.
- `slots` (optional): `{ head: [ids], neck: [ids], hand: [ids], full: [ids] }`, which outfits go together. One of `head`, `neck` and `hand` each can be on at once, and `draw` then gets them joined, as in `scarf+tophat+cane` (always neck, head, hand); a costume in `full` goes alone. The first outfit can be in a slot: then it is what is there when nothing else of that slot is. `slotNames` gives a group another title, such as `{ neck: 'Face and tail' }`
- `dress(wear, colour)`: the options `draw` gets for that look
- `costume` (optional): the outfit it puts on when everybody plays heroes. Without it, `hero` brings its own
- `sayings`: lines for things with `says`

### `sounds` (optional)

What you hear while sound is on. Everything is worked out in code, the way an old handheld would play it; there are no files.

```js
PIXEL_MASCOTS.gus.sounds = {
  hello: 'honk', // what you hear when somebody picks it, or switches sounds on
  little: 'gosling', // what his little ones say when they are happy or done
  cues: { honk: { 8: 'honk', 26: 'honk' } }, // animation: { frame: sound }
  soft: { think: { 11: 'mutter' } }, // the same for what he does all day: softer when he does it by himself
  make: { honk: k => k.mix([k.chip(0, 0.07, 294), k.chip(0.07, 0.25, 494, { duty: 0.125 })]) },
};
```

- `cues`: frames count from where the animation itself begins, without taking a prop out, so they are the ones in `art.js`. One that goes round and round is only heard the first time
- `make`: `k.chip(start, seconds, pitch, { w, duty, arp, vib, env, g })` is one voice. `w` is `'pulse'`, `'noise'`, `'metal'`, `k.TRI`, or a wave of your own from `k.table(fn)` or `k.throat(pitch, form)`. A pitch or `env` can be a line, `[[0, 300], [1, 500]]`. `k.tune(start, [[note, frames], ...])` plays a melody, and `k.mix(parts, { loud, echo })` puts it all together, as loud as everybody else
- About 60 sounds are there for everybody, from `coin` and `thump` to `camera` and `thunder` (`SHARED` in `player/sound.js`)
- Tunes for easter eggs are in `player/tunes.js`, all of them our own: no known melodies, not even a few notes. A tune stops when its animation ends
- `sing: (k, n, d) => [...]` is one note of the carol in his voice (`n` a half tone, `d` seconds); without it he hums
- `tone` is the half tone he talks at (60 is the middle C). His giggle and his squeak are made from it and `sing`
- Every animation needs a sound in `cues` or `soft`. One that is silent on purpose is named in `QUIET` in `test/sound.test.mjs`; the tests fail for any other
- No footsteps: walking, running, carrying and pacing make no step sound, for anybody. It gets annoying within minutes. Running may have a voice (a honk, a grunt), which is heard once when it sets off by itself. Feet are only heard in a story: `sneak` (silent outside of a scene), `flee`, or a gag of its own
- Leave out what goes on for long, such as working

### `secrets`

`{ id, name, hint, play }`. Without `play` the animation with the same id runs. The name is shown once found, the hint before that.

- `level`, `wear`, `needs: 'ceiling'`: only then
- `on: 'wall'` or `'space'`: found by throwing it there
- `byHand: true`: the scene calls `s.found()` itself, for a secret you have to do something for

A `play` function gets a stage:

```js
play: async s => {
  await s.walk(s.inside(s.pet.x + 80));
  const friend = s.little();
  await friend.rise();
  await s.play('wave');
  s.burst(s.pet.x, s.ground.y - 60, ['#fff', '#ffd45e']);
};
```

Mascots leave by the nearer side: `s.duck()` walks out at that end and `s.rise()` walks back in. They only go straight down when there is no side, such as on the roof. Little ones do the same; `s.little({ below: true })` makes one come up where it is, out of an egg or a basket.

The others can take part. `s.danger(() => x, half)` tells them that something big rolls along the ground: they see it coming, run, jump over it, and now and then one is too slow. `s.everybody('heroes')` (or `party` `race` `snow`) turns the end of a scene into one for all. `s.invite()` gives those who are free, and `guest.do(async pet => …)` tells one what to do.

Somebody who isn't here can come by: `const v = await s.visit('nimbo')` walks that mascot in from the side, in its own drawings, and `v.do(x => x.play('wave'))` or `v.say('Hello')` work like they do for a guest. It walks out again when the scene is over. The answer is `null` when the page doesn't have that mascot (`packs` and `cast` of `createMascots`), or is on stage already.

All it can do is in [`player/scene.js`](../player/scene.js). Whatever a scene puts on the stage goes away by itself when it ends or is interrupted.

### `achievements`

Every mascot gets the common ones from [`player/book.js`](../player/book.js). Add your own as `{ id, name, how, when }`, where `when` is one of:

| `when`                                        | Reached                 |
| --------------------------------------------- | ----------------------- |
| `{ count: 'tap', of: 100 }`                   | a counter gets there    |
| `{ each: ['item:mug', 'item:star'] }`         | all of these happened   |
| `{ secretsOf: ['pass', 'moai'] }`             | these secrets are found |
| `{ secrets: 5 }` `{ level: 5 }` `{ days: 7 }` | as many as that         |

Counters: `tap` `wake` `play` `feed` `done` `crew`, and `feed:<food>`, `item:<thing>`, `wear:<outfit>`, `anim:<animation>`.

Draw its picture in [`tools/badges.mjs`](../tools/badges.mjs), 24 by 24 pixels, and run `node tools/badges.mjs player/icon-data.js`. Without one it shows a question mark.

### `little`

The small ones that stand for subagents and help in secrets: `{ names, w, h, feet, gap, scale, speed, fps, total(i, state), draw(i, state, frame, options) }`. The states are `resting` `walking` `working` `done` `happy` `jumping`. `options.like` is the dress of the big one, for little ones that look like it. While helpers are at work these are on the page, so the pack's `calling`, `subagents` and `thanks` must not draw little ones too.
