# Pixel mascots

Small living mascots, drawn in code. No images, no libraries.

**[See them live](https://dumiflex.github.io/pixel-mascots/)**: click, throw, send a message, click what you are brought, or leave them alone and watch.

## Cobble

A living pixel art version of the mascot of [Basalt](https://github.com/jesdga95/basalt), a local inference engine. "Cobble" is a nickname for this version only.

<p><img src="mascots/cobble/gifs/hello.gif" width="280" alt="Waving hello"> <img src="mascots/cobble/gifs/crew.gif" width="280" alt="Running the pebble crew"> <img src="mascots/cobble/gifs/slam.gif" width="280" alt="Shaking the ground"></p>

There are 99 animations: waiting, getting peckish, loading a model, thinking, writing, using tools, running a crew of pebbles as subagents, done, failed, asleep, ten easter eggs and more. Each one is also a GIF in [`mascots/cobble/gifs/`](mascots/cobble/gifs).

## Use it

[`mascots/cobble/art.js`](mascots/cobble/art.js) is all you need.

```html
<canvas id="cobble" style="width:300px; image-rendering:pixelated"></canvas>
<script src="art.js"></script>
<script>
  const cobble = new Mascot(document.getElementById('cobble'));

  cobble.play('think', { cycles: 0 });   // loops until you play something else
  cobble.play('fireworks').then(() => cobble.play('idle', { cycles: 0 }));
</script>
```

- `play(name, options)` glides into an animation and returns a promise that resolves when it ends. `cycles` is how many times a looping one runs, and `0` means until the next `play`.
- `look(x, y)` turns the eyes while waiting. Both go from -1 to 1.
- `new Mascot(canvas, { outfit: 'santa' })` dresses it for winter. The outfits are `plain`, `santa`, `frost` and `woolly`, each with its own staff. Set `cobble.opts.outfit` to change it later.
- `cobble.opts.speed = 1.5` plays everything faster.
- `ANIMS` lists every name.
- The canvas is 100 x 80 pixels. Scale it by whole numbers to keep the pixels even.
- People who ask their system for less motion get still poses.

## Folders

| Folder | What is in it |
| --- | --- |
| [`mascots/`](mascots) | One folder per mascot: `art.js` (drawing, animations, player) and `gifs/` with a transparent background |
| [`site/`](site) | The live page's script, styles and pictures; `index.html` stays in the root for GitHub Pages |
| [`tools/`](tools) | Checks an animation for jumps and clipping, draws contact sheets, makes the GIFs |

To run the page on your computer, open `index.html` in a browser.

## Tools

They need Node, and Python with Pillow and NumPy for the pictures.

```bash
node tools/check.js cobble                      # jumps, pop-ins, clipping, stray holes, per animation
python tools/sheet.py cobble hello:0:20 wave    # frames side by side in sheet.png
python tools/gifs.py cobble                     # every GIF again
```

## Credits

Cobble is fan art. The character belongs to the Basalt project, and this repository is not an official part of it. The code is under the [MIT license](LICENSE).
