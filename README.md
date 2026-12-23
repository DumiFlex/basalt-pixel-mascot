<img src="site/logo.png" width="96" alt="">

# Pixel mascots

Small living mascots, drawn in code. No images, no libraries.

See **[Cobble](https://dumiflex.github.io/pixel-mascots/)**, **[Rollo](https://dumiflex.github.io/pixel-mascots/rollo.html)**, **[Bruno](https://dumiflex.github.io/pixel-mascots/bruno.html)** and **[Gus](https://dumiflex.github.io/pixel-mascots/gus.html)** live: click, throw, send a message, click what you are brought, or leave them alone and watch.

## Cobble

A living pixel art version of the mascot of [Basalt](https://github.com/jesdga95/basalt), a local inference engine. "Cobble" is a nickname for this version only.

<p><img src="mascots/cobble/gifs/hello.gif" width="280" alt="Waving hello"> <img src="mascots/cobble/gifs/crew.gif" width="280" alt="Running the pebble crew"> <img src="mascots/cobble/gifs/slam.gif" width="280" alt="Shaking the ground"></p>

There are 109 animations: waiting, getting peckish, loading a model, thinking, writing, using tools, running a crew of pebbles as subagents, done, failed, asleep, ten easter eggs and more. Each one is also a GIF in [`mascots/cobble/gifs/`](mascots/cobble/gifs).

## Rollo

A chameleon, and the mascot of the ComfyUI Wildcard Pipeline. He walks on whatever you give him and hangs from what is above.

<p><img src="mascots/rollo/gifs/hello.gif" width="250" alt="Saying hello"> <img src="mascots/rollo/gifs/work-laptop.gif" width="250" alt="At a laptop"> <img src="mascots/rollo/gifs/hang-gum.gif" width="250" alt="Bubble gum, upside down"></p>

There are 137 animations, each also a GIF in [`mascots/rollo/gifs/`](mascots/rollo/gifs).

## Bruno

A capybara, and the bird that lives on him. He does the lying down, the bird does the work.

<p><img src="mascots/bruno/gifs/work.gif" width="250" alt="The bird types"> <img src="mascots/bruno/gifs/bath.gif" width="250" alt="A hot bath"> <img src="mascots/bruno/gifs/crew.gif" width="250" alt="Giving the little ones a lift"></p>

There are 99 animations, each also a GIF in [`mascots/bruno/gifs/`](mascots/bruno/gifs).

## Gus

A goose. He knows what he did.

<p><img src="mascots/gus/gifs/honk.gif" width="250" alt="Honking"> <img src="mascots/gus/gifs/window.gif" width="250" alt="Dragging in a window"> <img src="mascots/gus/gifs/crew.gif" width="250" alt="Marching with the goslings"></p>

There are 96 animations, each also a GIF in [`mascots/gus/gifs/`](mascots/gus/gifs).

## In DeepSeek Harness

[`plugin/`](plugin) puts them into DSH: they show what your chats are doing, bring you things, eat, grow, play and have secrets to find. It works next to the Claude Code Style plugin. How to install it is in [its README](plugin/README.md).

## Use one on a page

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
| [`mascots/`](mascots) | One folder per mascot: `art.js` (drawings), `pack.js` (what the player needs to know), `secrets.js`, `gifs/`. [How to add one](mascots/README.md) |
| [`player/`](player) | What makes them live on a page: moving, reacting, levels, saving. No libraries |
| [`plugin/`](plugin) | The DeepSeek Harness plugin |
| [`dist/`](dist) | The player and all mascots in one file, made by `npm run build` |
| [`test/`](test) | Tests, run with `npm test` |
| [`site/`](site) | The live pages' script, styles and pictures; the `.html` pages stay in the root for GitHub Pages |
| [`tools/`](tools) | Builds the files above, checks an animation for jumps and clipping, draws contact sheets, makes the GIFs |

To run the pages on your computer, serve the folder (`python -m http.server`) and open `index.html`, or `rollo.html`, `bruno.html` or `gus.html`.

## Tools

They need Node, and Python with Pillow and NumPy for the pictures.

```bash
node tools/check.js cobble                      # jumps, pop-ins, clipping, stray holes, per animation
python tools/sheet.py cobble hello:0:20 wave    # frames side by side in sheet.png
python tools/gifs.py cobble                     # every GIF again
```

## Credits

Cobble is fan art. The Basalt character belongs to the Basalt project, and this repository is not an official part of it. The code is under the [MIT license](LICENSE).
