# Make a mascot of your own

A mascot is one or more pictures and a text file, `mascot.json`. No programming: what it can do is a list of steps, and nothing in it is ever run as a program.

1. Take `mascot.json`, `morel.png`, `bee.png` and `bits.png` from this folder, or [as one file](../site/morel.mascot).
2. Draw your own sheet: a row for each animation, its pictures side by side, all cells the same size, looking to the right on a clear background. Only `idle` and `walk` are needed. Everything else is played with those until you draw it.
3. Change `mascot.json`. Every field and every step is in [FORMAT.md](FORMAT.md).
4. Drop the files on [the page for making your own](https://dumiflex.github.io/pixel-mascots/make.html). It says what is wrong and where, lets you try everything, and saves it as a `.mascot`.
5. In DeepSeek Harness: the mascots' **Settings**, then **Add a mascot**.

A `.mascot` is a zip with those files in it. You can also drop a Codex pet (a sheet of 1536 by 1872 and its `pet.json`), or a sheet from Aseprite with the JSON it exports, where every tag is an animation.

Morel is drawn plainly on purpose. It uses nearly every field and every step once, so you can look up how something is written: on [the page](https://dumiflex.github.io/pixel-mascots/make.html) each button shows the lines behind it.

| File | What is in it |
| --- | --- |
| `morel.png` | the sheet, a row for each animation |
| `bee.png` | the same sheet in a bee costume, for an outfit that changes everything |
| `bits.png` | leaf, watering can, acorn, scarf, lantern and cape |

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

## Good to know

- `id` is what its level, snacks and secrets are kept under. Leave it as it is when you make a new version.
- Limits: 8 MB for the file, 128 by 128 for a picture after `shrink`, 400 pictures.
- Large drawings: `"shrink": 3` makes one pixel out of 3 by 3.
- Feet, head and size are found by themselves. When a hat sits wrong, say where the head is with `points`, or for each picture of an animation with `head`.
- `"for": ["done", "party"]` in an animation uses it for those moments.
- In `together`, `"who": "them"` speaks to the other one. It only knows [moments](FORMAT.md#moments), so give it `"or"` when you ask for something special.
