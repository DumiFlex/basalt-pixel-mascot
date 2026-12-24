# Make a mascot of your own

A mascot is one or more pictures and a text file, `mascot.json`. No programming: what it can do is a list of steps, and nothing in it is ever run as a program.

1. Take `mascot.json`, `morel.png`, `bee.png` and `bits.png` from this folder, or [as one file](../site/morel.mascot).
2. Draw your own sheet: a row for each animation, its pictures side by side, all cells the same size, looking to the right on a clear background. Only `idle` and `walk` are needed. Everything else is played with those until you draw it.
3. Change `mascot.json`. Every field and every step is in [FORMAT.md](FORMAT.md).
4. Drop the files on [the page for making your own](https://dumiflex.github.io/pixel-mascots/make.html). It says what is wrong and where, lets you try everything, and saves it as a `.mascot`.
5. In DeepSeek Harness: the mascots' **Settings**, then **Add a mascot**.

A `.mascot` is a zip with those files in it. You can also drop a Codex pet (a sheet of 1536 by 1872 and its `pet.json`), or a sheet from Aseprite with the JSON it exports, where every tag is an animation.

Morel is drawn plainly on purpose. It uses nearly every field and every step once, so you can look up how something is written: on [the page](https://dumiflex.github.io/pixel-mascots/make.html) each button shows the lines behind it.

| File        | What is in it                                                          |
| ----------- | ---------------------------------------------------------------------- |
| `morel.png` | the sheet, a row for each animation                                    |
| `bee.png`   | the same sheet in a bee costume, for an outfit that changes everything |
| `bits.png`  | leaf, watering can, acorn, scarf, lantern and cape                     |

## The smallest one

```json
{
  "format": 1,
  "id": "morel",
  "name": "Morel",
  "sheet": { "file": "morel.png", "cell": [40, 40] },
  "animations": { "idle": { "row": 0 }, "walk": { "row": 1, "fps": 12 } }
}
```

## Sounds

Nobody has to record anything. Under **Sounds** on [the page](https://dumiflex.github.io/pixel-mascots/make.html) you choose and hear everything, and this is what it writes:

```json
"sound": { "voice": "frog", "pitch": 2, "speed": 1.1, "plays": "guitar", "enters": "surfrock" }
```

- `voice` is one of ten. Each can say ten words, such as `hello`, `laugh` or `effort`. Without `sound` it still gets one, always the same.
- The words and the steps are put on your pictures by themselves: where the mouth opens, a foot comes down, or it lands. To place them yourself, give the animation `"sounds": { "3": "pop", "4": "call" }`: picture 3 (the first one is 0) makes a pop. `"sounds": false` keeps it silent.
- `plays` is its instrument in the band. It gets a drawing of that without you making one. In the carol it sings along in its own voice.
- `enters` is the tune when it steals the show in somebody else's easter egg. When somebody steals the show in one of yours, `stolen` in that easter egg can be an ending of your own.
- In a list of steps, `{ "do": "sound", "what": "boom" }` makes a noise. [All of them](FORMAT.md#noises).

## Looking at the pointer

It does that by itself: it leans over a little, and turns round when the pointer goes behind it. With `looks` it can do more, from version 1.2.0 of the plugin on. Under **Looking** on [the page](https://dumiflex.github.io/pixel-mascots/make.html) you click where the eyes are and try it with your own pointer. This is what it writes:

```json
"looks": { "eyes": [[18, 24, 4, 5], [23, 24, 4, 5]], "quick": 3 }
```

- `eyes` are boxes on the first standing picture: left, top, width, height. Make them a little larger than the eyes: what is inside moves about in them.
- Or draw it yourself: `ahead`, `up`, `down` and `behind` are names of animations it shows when the pointer is there. The ones you leave out it does by itself.
- `quick` goes from 1 (slow) to 5, and `"off": true` is for one that doesn't care.

## Good to know

- `id` is what its level, snacks and secrets are kept under. Leave it as it is when you make a new version.
- Limits: 8 MB for the file, 128 by 128 for a picture after `shrink`, 400 pictures.
- Large drawings: `"shrink": 3` makes one pixel out of 3 by 3.
- Feet, head and size are found by themselves. When a hat sits wrong, say where the head is with `points`, or for each picture of an animation with `head`.
- `"for": ["done", "party"]` in an animation uses it for those moments.
- In `together`, `"who": "them"` speaks to the other one. It only knows [moments](FORMAT.md#moments), so give it `"or"` when you ask for something special.
