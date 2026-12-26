<!-- Built by tools/build.mjs from player/format.js -->
# The format of a mascot

Every field of `mascot.json`. How to begin is in [README.md](README.md). A name in **bold** has to be there.

## The file, `mascot.json`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`format`** | whole number from 1 to 99 | The version of this format: 1 |
| **`id`** | short name: small letters, digits, dashes | A name nobody else has. Progress is kept under it, so don’t change it later |
| **`name`** | text, up to 24 letters | What it is called |
| `about` | text, up to 120 letters | One line about it |
| `by` | text, up to 60 letters | Who made it |
| **`sheet`** | the sheet | Where the drawings are |
| `feet` | two numbers like [24, 45] | Where it touches the ground, seen from the top left of a picture. Found by itself without it |
| `body` | width and height like [36, 38] | How large the part is you can press. Found by itself without it |
| `faces` | `right` `left` | Which way it looks in the drawings. `right` without it |
| `points` | points | Places on the first standing picture. They move along with it; an animation can say it more exactly |
| **`animations`** | names, each with: an animation | By name. `idle` and `walk` are needed |
| `pictures` | names, each with: a picture | Small pictures for things, food and outfits. Always there: gift, flower, egg, cookie, apple, heart, star, note, drop, snowball |
| `sound` | its sound | What it sounds like. People switch sounds on in the settings |
| `nature` | its nature | What it is like |
| `looks` | how it looks | How it looks at the pointer while it has nothing to do. Without it, it leans over a little and turns round. Needs version 1.2.0 of the plugin for more |
| `things` | list of: fields | What it brings you. Without any: a present, a flower and an egg |
| `foods` | list of: fields | What it eats. Without any: a cookie and an apple |
| `outfits` | list of: fields | Clothes |
| `colours` | list of: fields | Other colours for it |
| `sayings` | list of: text, up to 120 letters | For things with `says` |
| `secrets` | list of: fields | Easter eggs: they happen by themselves now and then. Without any it gets three simple ones |
| `tricks` | list of: fields | What people can ask it for, a button each |
| `when` | list of: fields | How it reacts to what happens |
| `together` | list of: fields | Scenes with the others |
| `achievements` | list of: fields | On top of the ones everybody has |

## `sheet`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`file`** | name of a .png or .webp | The picture with all animations |
| `cell` | width and height like [48, 48] | Size of one picture in the sheet |
| `shrink` | whole number from 1 to 8 | For large drawings: 3 makes one pixel out of 3 by 3 |
| `aseprite` | name of a .json | The JSON that Aseprite exported with it. Every tag is an animation then, and `cell` and `row` aren’t needed |

## `points`

| Field | What it holds | What it is for |
| --- | --- | --- |
| `head` | two numbers like [24, 45] | Where hats sit: the middle of the top of the head |
| `neck` | two numbers like [24, 45] | Where scarves sit |
| `hand` | two numbers like [24, 45] | Where it holds things |
| `mouth` | two numbers like [24, 45] | Where food goes |

## `animations`

| Field | What it holds | What it is for |
| --- | --- | --- |
| `row` | whole number from 0 to 200 | Which row of the sheet, the top one is 0 |
| `from` | whole number from 0 to 200 | The first column, when it isn’t 0 |
| `frames` | whole number from 1 to 60, or list of: whole number from 0 to 400 | How many pictures, or their columns in the order they play, like `[0, 1, 2, 1]`. Without it: all that are drawn in the row |
| `fps` | number from 1 to 30 | Pictures per second. 8 without it |
| `times` | list of: whole number from 20 to 5000 | How long each picture stays, in ms, instead of `fps` |
| `once` | true or false | Ends on its last picture instead of starting over |
| `intro` | whole number from 0 to 60 | So many pictures at the start play only once, such as taking something out |
| `outro` | whole number from 0 to 60 | So many at the end play only once, such as putting it away |
| `speed` | number from 0.05 to 12 | For walking: drawn pixels it moves per picture, so the feet don’t slide |
| `for` | list of: `idle` `quiet` `moment` `thinking` `writing` `tool` `subagents` `calling` `thanks` `compacting` `waiting` `done` `failed` `asleep` `waking` `tap` `tickle` `drag` `shaken` `woozy` `air` `land` `kick` `hungry` `full` `growing` `hello` `meet` `give` `coin` `party` `scared` `sing` `music` `nod` `listen` `mind` `types` `well` `ready` `faint` `revive` `leap` `hero` `slip` `shout` `snubbed` `take` `peek` `over` `bedtime` `goodbye` `takeoff` `snowy` `wet` `catch` `robbed` `pour` `block` `snip` | Moments it is used for, on top of the one it is named after |
| `name` | text, up to 40 letters | What it is called in lists |
| `head` | false, or list of: two numbers like [24, 45] | Where the head is in each picture, for hats. `false`: no hat here |
| `neck` | false, or list of: two numbers like [24, 45] | The same for what goes round the neck |
| `hand` | false, or list of: two numbers like [24, 45] | The same for what it holds |
| `sounds` | false, or names, each with: a word of its voice or a noise | What is heard on which picture, the first one is 0: `{ "0": "step", "3": "happy" }`. Without it they are put where the mouth opens and the feet come down. `false`: silent |

## `pictures`

| Field | What it holds | What it is for |
| --- | --- | --- |
| `file` | name of a .png or .webp | Another file. Without it, the sheet |
| `at` | left, top, width, height | Which part of it |

## `sound`

| Field | What it holds | What it is for |
| --- | --- | --- |
| `voice` | `robot` `ghost` `kitten` `puppy` `frog` `monster` `slime` `fairy` `elder` `whistler` `none` | How it talks: `robot` clean beeps in small steps, every word a little code; `ghost` a hollow wobble that floats up and down, with an echo; `kitten` small mews that open and close, and a chirp when it is glad; `puppy` short yaps and little whines, always a bit too eager; `frog` round croaks in two halves, the second one always higher; `monster` deep grumbles from something that would like to be bigger; `slime` wet little bubbles that pop at the end of every word; `fairy` tiny bells, a word is a handful of them; `elder` mumbles through a long beard, and has seen it all before; `whistler` whistles instead of talking, and every word is a small tune; `none` only makes noises. Without it, it gets one of them |
| `pitch` | number from -12 to 12 | Half tones higher, or lower with a minus. 12 is twice as high |
| `speed` | number from 0.6 to 1.7 | How fast it talks, 1 is normal |
| `plays` | `trumpet` `guitar` `keys` `marimba` `tuba` `accordion` `drums` `microphone` `voice` | Its instrument when they are a band. `microphone`: it is the singer. `voice` without it: it hums along |
| `enters` | `heroic` `funk` `techno` `surfrock` `riff` `waltz` `ditty` `west` `lullaby` `suspense` `organ` `strings` `spy` `march` `monster` `shanty` `banana` `disco` `lofi` `romance` `savanna` `montage` `temple` `bossa` `news` `musicbox` `toccata` `opera` `desert` `magicshow` `chase` `arcade` `accordion` `dojo` `space` `tiptoe` `choir` `island` `ragtime` `snowtune` `showdown` | The tune when it walks in and steals the show |

## `nature`

| Field | What it holds | What it is for |
| --- | --- | --- |
| `weight` | `light` `heavy` `very-heavy` | What a heavy one lands on shakes, and the others go up in the air |
| `flies` | true or false | Has wings. Needs an animation `fly` |
| `hangs` | true or false | Can hang from the top of the page, upside down |
| `sinks` | true or false | Stays at the bottom when the page is under water |
| `chased` | `run` `ignore` `hide` `hit-back` | What it does when somebody chases it |
| `steals` | number from 0 to 1 | How often it walks off with somebody else’s thing |
| `starts` | names, each with: whole number from 0 to 5 | What it likes to start with the others, 1 to 5: `chase` runs after somebody, `wake` wakes whoever sleeps, `fish` steals a fish, `lullaby` sings somebody to sleep, `tower` they stand on each other, `campfire` lights a fire, `fountain` plays in the water, `bath` takes a bath with somebody, `ride` gives them a ride, `hat` takes a hat, `shock` rubs its feet and gives somebody a shock, `soak` pours water on somebody, with an animation `pour`, `block` stands in the way, with an animation `block`, `unplug` cuts a cable, with an animation `snip`. `shock`, `soak`, `block`, `unplug` need version 1.2.0 of the plugin |

## `looks`

| Field | What it holds | What it is for |
| --- | --- | --- |
| `eyes` | list of: left, top, width, height | Boxes round its eyes on the first standing picture, a little larger than the eyes. What is inside moves towards the pointer |
| `ahead` | text, up to 40 letters | An animation for when the pointer is in front of it, instead of moving the eyes |
| `up` | text, up to 40 letters | The same for above it |
| `down` | text, up to 40 letters | The same for below it |
| `behind` | text, up to 40 letters | The same for behind it. After a moment it turns round by itself |
| `quick` | whole number from 1 to 5 | How quick it is about it: 1 is slow, 5 is quick, 3 without it |
| `off` | true or false | It doesn’t care about the pointer |

## `things`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`id`** | short name: small letters, digits, dashes | A name for the file |
| **`name`** | text, up to 40 letters | What people see |
| **`picture`** | name of a picture | What it looks like |
| `use` | name of an animation or a state | The animation when somebody clicks it |
| `steps` | list of steps | Or several steps |
| `gives` | `snack` `friend` | You get a snack, or a little one comes out |
| `says` | true or false | It says one of its `sayings` |

## `foods`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`id`** | short name: small letters, digits, dashes | A name for the file |
| **`name`** | text, up to 40 letters | What people see |
| **`picture`** | name of a picture | What it looks like |
| `rarity` | `common` `uncommon` `rare` `epic` `legendary` | Costs coins: 1, 2, 3, 5 or 8. Without it, it is there from the start |
| `season` | `newyear` `valentine` `easter` `halloween` `christmas` `winter` `spring` `summer` `autumn` | A present once this season has begun |

## `outfits`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`id`** | short name: small letters, digits, dashes | A name for the file |
| **`name`** | text, up to 40 letters | What people see |
| **`on`** | `head` `neck` `hand` `full` | Where it goes. One of each can be on at once, `full` goes alone |
| `picture` | name of a picture | The hat, scarf or stick |
| `pin` | two numbers like [24, 45] | The spot of that picture which sits on the head, neck or hand |
| `behind` | true or false | Behind the body, such as a cape |
| `hero` | true or false | Its costume when they are heroes |
| `sheet` | name of a .png or .webp | For `full`: the whole sheet again in other clothes, laid out the same |
| `auto` | true or false | `false`: it doesn’t put this on by itself in its season |
| `rarity` | `common` `uncommon` `rare` `epic` `legendary` | Costs coins: 1, 2, 3, 5 or 8. Without it, it is there from the start |
| `season` | `newyear` `valentine` `easter` `halloween` `christmas` `winter` `spring` `summer` `autumn` | A present once this season has begun |

## `colours`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`id`** | short name: small letters, digits, dashes | A name for the file |
| **`name`** | text, up to 40 letters | What people see |
| **`swatch`** | colour like "#ffd45e" | The dot in the list |
| **`swap`** | names, each with: colour like "#ffd45e" | Colours of the drawing and what they turn into |
| `rarity` | `common` `uncommon` `rare` `epic` `legendary` | Costs coins: 1, 2, 3, 5 or 8. Without it, it is there from the start |
| `season` | `newyear` `valentine` `easter` `halloween` `christmas` `winter` `spring` `summer` `autumn` | A present once this season has begun |

## `secrets`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`id`** | short name: small letters, digits, dashes | A name for the file |
| **`name`** | text, up to 40 letters | What people see |
| **`hint`** | text, up to 100 letters | What people read before they have found it |
| `play` | name of an animation or a state | One animation, when that is all |
| `steps` | list of steps | Or several steps |
| `on` | `wall` `space` | Found by throwing it at the side of the window, or up out of it |
| `level` | whole number from 1 to 20 | From this level on |
| `wear` | short name: small letters, digits, dashes | Only with this outfit on |
| `others` | `scared` `laugh` `dance` | How the others take it. They watch without it |
| `stolen` | another ending | Another ending: somebody walks in and steals the show |

## `stolen`

| Field | What it holds | What it is for |
| --- | --- | --- |
| `by` | `anyone` `one-that-flies` `one-that-hangs` `a-heavy-one` `a-light-one`, or the id of a mascot | Who can. `anyone` without it |
| `often` | number from 0 to 1 | How often somebody does, when somebody is there. 0.5 without it |
| `nice` | true or false | It doesn’t mind |
| **`steps`** | list of steps | What happens instead. `them` is who steals it |

## `tricks`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`id`** | short name: small letters, digits, dashes | A name for the file |
| **`name`** | text, up to 40 letters | What people see |
| `play` | name of an animation or a state | One animation, when that is all |
| `steps` | list of steps | Or several steps |

## `when`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`on`** | `done` `failed` `thanks` `tap` `tickle` `waking` `full` `hungry` `growing` `hello` `idle` `arrives` `secret` | When: `done` an answer is finished, `failed` something went wrong, `thanks` the helpers are done, `tap` you click it, `tickle` you click it many times, `waking` it wakes up, `full` it has eaten well, `hungry` it is hungry, `growing` it reaches a new level, `hello` it has just arrived, `idle` nothing is going on, `arrives` somebody else arrives, `secret` it watches somebody else’s easter egg |
| `of` | mascot, or `mascot:easter-egg` | For `arrives` and `secret`: only with this one |
| `often` | number from 0 to 1 | How often, 0.5 is every other time. Always without it |
| `if` | conditions | Only when all of this is so |
| **`steps`** | list of steps | What it does |

## `together`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`id`** | short name: small letters, digits, dashes | A name for the file |
| **`name`** | text, up to 40 letters | What people see |
| `with` | `anyone` `everybody` `one-that-flies` `one-that-hangs` `a-heavy-one` `a-light-one`, or the id of a mascot | Who with. `anyone` without it |
| `only` | `friends` `rivals` | Only with those |
| `starts` | `me` `them` | `them`: the others walk up and start it, such as using something it offers |
| `often` | whole number from 1 to 5 | How much it likes to. 2 without it |
| `mood` | whole number from -4 to 4 | What it does to how they get along: more than 0 makes friends |
| `if` | conditions | Only when all of this is so |
| **`steps`** | list of steps | What happens |

## `achievements`

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`id`** | short name: small letters, digits, dashes | A name for the file |
| **`name`** | text, up to 40 letters | What people see |
| **`how`** | text, up to 100 letters | How to get it |
| **`when`** | what has to be reached | What has to be reached |

## `when`

| Field | What it holds | What it is for |
| --- | --- | --- |
| `count` | counter | `tap` `feed` `play` `wake` `done` `party` `won` `friend`, or `feed:<food>` `item:<thing>` `wear:<outfit>` `anim:<animation>` |
| `of` | whole number from 1 to 10000 | How often |
| `secrets` | whole number from 1 to 60 | So many easter eggs found |
| `secretsOf` | list of: short name: small letters, digits, dashes | These easter eggs found |
| `level` | whole number from 2 to 20 | This level |
| `days` | whole number from 2 to 365 | So many days in a row |

## Step `play`

Plays an animation to its end

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`what`** | name of an animation or a state | One of your animations, or a state. The other one only knows states |
| `or` | a state | For `them`: this instead when it has no such animation |
| `move` | `hop` `nod` `shake` `squash` `droop` `fall` `getup` `grow` `lean` `spin` `duck` `doze` `munch` | Moves the drawing as well |
| `rate` | number from 0.25 to 4 | How fast, 1 is normal |
| `times` | whole number from 1 to 20 | How often |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `keep`

Starts an animation and goes on with the next step while it plays

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`what`** | name of an animation or a state | As in `play` |
| `or` | a state | As in `play` |
| `move` | `hop` `nod` `shake` `squash` `droop` `fall` `getup` `grow` `lean` `spin` `duck` `doze` `munch` | Moves the drawing as well |
| `rate` | number from 0.25 to 4 | How fast, 1 is normal |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `walk`

Walks there

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`to`** | number from -400 to 400, or `them` `on-them` `past-them` `me` `on-me` `past-me` `start` `left` `right` `middle` | A place, or how many drawn pixels forward |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `run`

Runs there

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`to`** | number from -400 to 400, or `them` `on-them` `past-them` `me` `on-me` `past-me` `start` `left` `right` `middle` | As in `walk` |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `jump`

Jumps, up and down again where it is, or to a place

| Field | What it holds | What it is for |
| --- | --- | --- |
| `to` | number from -400 to 400, or `them` `on-them` `past-them` `me` `on-me` `past-me` `start` `left` `right` `middle` | As in `walk` |
| `high` | whole number from 4 to 160 | How high, in drawn pixels |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `fly`

Flies there. One that has no wings jumps

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`to`** | number from -400 to 400, or `them` `on-them` `past-them` `me` `on-me` `past-me` `start` `left` `right` `middle` | As in `walk` |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `leave`

Goes out of sight by the nearer side

| Field | What it holds | What it is for |
| --- | --- | --- |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `return`

Comes back in

| Field | What it holds | What it is for |
| --- | --- | --- |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `turn`

Turns round

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`to`** | `them` `me` `left` `right` `round` | Which way it looks then |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `wait`

Waits

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`ms`** | whole number from 0 to 10000 | Thousandths of a second |

## Step `say`

Says something in a bubble

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`text`** | text, up to 120 letters, or list of: text, up to 120 letters | The words, or a list to take one from |
| `ms` | whole number from 500 to 10000 | How long it stays there |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `burst`

Little squares fly off

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`colours`** | list of: colour like "#ffd45e" | Which colours they have |
| `from` | `head` `middle` `feet` `front` | Where they come from |
| `count` | whole number from 1 to 40 | How many |
| `far` | whole number from 10 to 200 | How far they fly |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `throw`

Throws a picture

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`picture`** | name of a picture | What it throws |
| `at` | `them` `me` `ahead` `up` | Where to |
| `count` | whole number from 1 to 12 | How many, one after another |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `show`

Puts a picture there. It goes when the scene ends

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`picture`** | name of a picture | What to show |
| `at` | `here` `front` `behind` `above` `left` `right` `middle` | Where |
| `ms` | whole number from 100 to 30000 | How long it stays. Without it: to the end |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `shake`

The ground shakes

| Field | What it holds | What it is for |
| --- | --- | --- |
| `force` | whole number from 1 to 10 | How hard |

## Step `dark`

Darkens the page behind them

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`how`** | number from 0 to 0.8 | 0 is light again |

## Step `grow`

Gets bigger or smaller. It is back to normal when the scene ends

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`size`** | number from 0.4 to 2.5 | 1 is normal |
| `ms` | whole number from 0 to 4000 | How long that takes |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `little`

Little ones of its own come, do something and go again

| Field | What it holds | What it is for |
| --- | --- | --- |
| `act` | `happy` `jumping` `working` `resting` | What they do |
| `count` | whole number from 1 to 5 | How many |
| `ms` | whole number from 500 to 15000 | How long they stay |

## Step `sound`

Makes a noise. Needs version 1.2.0 of the plugin, an older one refuses the file. For what belongs to a drawing, use `sounds` of that animation

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`what`** | a word of its voice, a noise or a tune | What is heard |
| `pitch` | number from 0.5 to 2 | Higher or lower, 1 is normal |
| `loud` | number from 0.1 to 1 | How loud. 0.8 without it |
| `who` | `me` `them` | `them` is the other one in a scene. Without it, it is your mascot |

## Step `everybody`

All who are free join in

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`what`** | `party` `race` `heroes` `snow` | What they do |

## Step `repeat`

Does some steps several times

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`times`** | whole number from 1 to 20 | How often |
| **`steps`** | list of steps | What |

## Step `all`

Does several steps at the same time

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`steps`** | list of steps | What |

## Step `one-of`

Takes one of several lists by chance

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`lists`** | list of: list of steps | The lists of steps |

## Step `if`

Only when something is so

| Field | What it holds | What it is for |
| --- | --- | --- |
| **`is`** | conditions | All of these |
| **`then`** | list of steps | What it does then |
| `else` | list of steps | What it does otherwise |

## Conditions, for `if` and `is`

| Field | What it holds | What it is for |
| --- | --- | --- |
| `level` | whole number from 1 to 20 | From this level on |
| `mood` | `friends` `rivals` `neither` | How the two get along |
| `wears` | short name: small letters, digits, dashes | It has this outfit on |
| `here` | short name: small letters, digits, dashes | This mascot is out as well |
| `hour` | two hours like [22, 6] | From this hour to that one, also over midnight |
| `season` | `newyear` `valentine` `easter` `halloween` `christmas` `winter` `spring` `summer` `autumn` | In this season |
| `room` | whole number from 0 to 2000 | So many drawn pixels free in front of it |
| `chance` | number from 0 to 1 | So often, 0.5 is every other time |

## Places, for `to`

Or a number: so many drawn pixels forward, a negative one is backward.

| Name | What it is |
| --- | --- |
| `them` | Beside the other one |
| `on-them` | On top of the other one |
| `past-them` | On the other side of the other one |
| `me` | Beside your mascot, for who: them |
| `on-me` | On top of your mascot |
| `past-me` | On the other side of your mascot |
| `start` | Where it was at the beginning |
| `left` | The left end |
| `right` | The right end |
| `middle` | The middle |

## Moves, for `move`

The player moves the drawing by itself, on top of the animation.

| Name | What it is |
| --- | --- |
| `hop` | Little jumps |
| `nod` | Rocks from side to side |
| `shake` | Trembles |
| `squash` | Squashed and back |
| `droop` | Sinks into itself |
| `fall` | Falls over |
| `getup` | Gets up from lying there |
| `grow` | Swells up and back |
| `lean` | Leans forward and back |
| `spin` | Turns a somersault |
| `duck` | Makes itself flat |
| `doze` | Breathes slowly |
| `munch` | Chews |

## Moments

An animation with one of these names, or with it in its `for`, plays then. All are optional.

| Name | What it is |
| --- | --- |
| `idle` | Standing there |
| `quiet` | Standing there while you type or in quiet mode |
| `moment` | Something small it does by itself now and then |
| `thinking` | A chat is thinking |
| `writing` | A chat is writing |
| `tool` | A chat uses a tool |
| `subagents` | Helpers are at work |
| `calling` | Calls its helpers |
| `thanks` | Thanks somebody |
| `compacting` | A chat tidies up what it knows |
| `waiting` | A chat needs you |
| `done` | An answer is finished |
| `failed` | Something went wrong |
| `asleep` | Sleeping |
| `waking` | Waking up |
| `tap` | You clicked it |
| `tickle` | You clicked it many times |
| `drag` | You carry it |
| `shaken` | You hold it and shake it. Without it: drag, only faster |
| `woozy` | It is dizzy from that. Without it: failed |
| `air` | Falling or jumping |
| `land` | Its feet touch the ground |
| `kick` | Kicks or throws something |
| `hungry` | Dreams of food |
| `full` | Has eaten well |
| `growing` | A new level |
| `hello` | Has just arrived |
| `meet` | Says hello to one of the others |
| `give` | Puts down what it brought |
| `coin` | Has found a coin |
| `party` | Dances with the others |
| `scared` | Gets a fright |
| `sing` | Sings along with the others |
| `music` | Plays its instrument. Without it: stands there with the one it `plays` |
| `nod` | Listens to music and nods along, eight beats in four seconds |
| `listen` | Takes out what it hears its music with. Without it: only nods along |
| `mind` | You are typing: sits quietly and looks down at your text |
| `types` | You are typing for a while: takes something out and types along |
| `well` | You have stopped after typing for a while: a small nod |
| `ready` | Waits with its instrument until it is its turn |
| `faint` | Falls over and stays there |
| `revive` | Gets up again |
| `leap` | Crouches and jumps |
| `hero` | Strikes a pose |
| `slip` | Slips on ice |
| `shout` | Makes a noise |
| `snubbed` | Is offended |
| `take` | Takes something in its hand |
| `peek` | Looks in from the side of the page |
| `over` | Looks over the edge in quiet hours. Without it: stands there, only lower |
| `bedtime` | Goes to bed |
| `goodbye` | Leaves for good |
| `takeoff` | Runs up before it flies |
| `snowy` | Something it only does in winter |
| `wet` | Somebody poured water on it |
| `catch` | Stands in goal, or catches something |
| `robbed` | Somebody took its thing |
| `pour` | Pours water on somebody from above, for `soak` |
| `block` | Stands in the way with its arms out, for `block` |
| `snip` | Cuts or pulls a cable, for `unplug` |

## Words of its voice

For `sounds` and the step `sound`.

| Name | What it is |
| --- | --- |
| `hello` | Hello |
| `happy` | That went well |
| `sad` | That didn’t |
| `scared` | A fright |
| `yawn` | Tired |
| `hm` | Let me think |
| `laugh` | Funny |
| `angry` | Not funny |
| `effort` | Something heavy |
| `call` | Over here! |

## Noises

For the same. They sound alike whoever makes them.

| Name | What it is |
| --- | --- |
| `step` | A foot comes down |
| `patter` | Little feet, quickly |
| `gallop` | A few heavy steps |
| `hop` | Jumps off |
| `boing` | Bounces |
| `thump` | Something heavy lands |
| `knock` | Knocks |
| `pop` | Pops up or out |
| `whoosh` | Something quick goes by |
| `flap` | Wings |
| `slide` | Slides or drops, whistling |
| `gulp` | Swallows |
| `slurp` | Drinks |
| `tummy` | An empty stomach |
| `snore` | Asleep |
| `giggle` | Giggles in its own voice |
| `squeak` | Squeaks in its own voice |
| `splash` | Water |
| `drip` | One drop |
| `bubbles` | Under water |
| `waves` | The sea |
| `wind` | Wind |
| `rustle` | Leaves or paper |
| `page` | Turns a page |
| `scribble` | Writes by hand |
| `key` | One key |
| `keys` | Typing |
| `tick` | A clock |
| `camera` | Takes a picture |
| `bell` | A small bell |
| `gong` | A large one |
| `clink` | Glass |
| `clang` | Metal |
| `twinkle` | Something magic |
| `coin` | A coin |
| `levelup` | A new level |
| `fanfare` | Ta-da, on trumpets |
| `tada` | Look at that |
| `lose` | Didn’t work |
| `aww` | What a pity |
| `crowd` | People cheer |
| `boo` | People don’t |
| `whistle` | Whistles after somebody |
| `drum` | A few beats |
| `drumroll` | What is it going to be? |
| `crack` | Something breaks |
| `crumble` | And falls apart |
| `boom` | An explosion |
| `fire` | Fire |
| `crackle` | A small one |
| `laser` | Pew |
| `saber` | A sword made of light |
| `ufo` | Not from here |
| `engine` | An engine |
| `horn` | A car |
| `creak` | An old door |
| `scrape` | Something is pushed along |
| `splat` | Something soft hits a wall |
| `snow` | Steps in the snow |
| `ice` | Skates |
| `buzz` | A bee |
| `moo` | A cow |
| `baa` | A sheep |

## Tunes

| Name | What it is |
| --- | --- |
| `enters` | And for the step `sound`: `heroic` `funk` `techno` `surfrock` `riff` `waltz` `ditty` `west` `lullaby` `suspense` `organ` `strings` `spy` `march` `monster` `shanty` `banana` `disco` `lofi` `romance` `savanna` `montage` `temple` `bossa` `news` `musicbox` `toccata` `opera` `desert` `magicshow` `chase` `arcade` `accordion` `dojo` `space` `tiptoe` `choir` `island` `ragtime` `snowtune` `showdown` |

## Names for several moments

Draw one of these and it is used wherever you have drawn nothing closer.

| Name | What it is |
| --- | --- |
| `walk` | Walking. Needed |
| `run` | Running. Without it, it walks faster |
| `carry` | Walking with something in its hand |
| `sneak` | Walking on tiptoe |
| `flee` | Running from something |
| `fly` | Flying, for one with "flies" |
| `swim` | When the page is under water |
| `work` | For thinking, writing and tool |
| `read` | For tool |
| `sleep` | For asleep and compacting |
| `happy` | For done, thanks, party, hello, tap and other good moments |
| `sad` | For failed, hungry and snubbed |
| `fall` | For air and drag |
| `jump` | For leap and air |
| `wave` | For hello, waiting, calling and meet |
| `eat` | Eating |

## What `when` can wait for

After `on`: it does your steps when this happens.

| Name | What it is |
| --- | --- |
| `done` | an answer is finished |
| `failed` | something went wrong |
| `thanks` | the helpers are done |
| `tap` | you click it |
| `tickle` | you click it many times |
| `waking` | it wakes up |
| `full` | it has eaten well |
| `hungry` | it is hungry |
| `growing` | it reaches a new level |
| `hello` | it has just arrived |
| `idle` | nothing is going on |
| `arrives` | somebody else arrives |
| `secret` | it watches somebody else’s easter egg |
