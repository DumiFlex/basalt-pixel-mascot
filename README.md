# Basalt's mascot in pixels

A living pixel art version of the mascot of [Basalt](https://github.com/jesdga95/basalt), a local inference engine.

<p><img src="gifs/hello.gif" width="252" alt="Waving hello"> <img src="gifs/work.gif" width="252" alt="Sending out tokens"> <img src="gifs/pop.gif" width="252" alt="Erupting"></p>

**[See it live](https://dumiflex.github.io/basalt-pixel-mascot/)**: click it, pick it up, send it a message, or leave it alone and watch.

There are 52 animations: waiting, loading a model, thinking, writing, using tools, done, failed, asleep and more. Each one is also a GIF in [`gifs/`](gifs).

## Use it

`mascot.js` is one file with no images and no libraries.

```html
<canvas id="wizard" style="width:252px; image-rendering:pixelated"></canvas>
<script src="mascot.js"></script>
<script>
  const wizard = new Mascot(document.getElementById('wizard'));

  wizard.play('think', { cycles: 0 });   // loops until you play something else
  wizard.play('fireworks').then(() => wizard.play('idle', { cycles: 0 }));
</script>
```

- `play(name, options)` glides into an animation and returns a promise that resolves when it ends. `cycles` is how many times a looping one runs, and `0` means until the next `play`.
- `look(x, y)` turns the eyes while waiting. Both go from -1 to 1.
- `new Mascot(canvas, { santa: true })` puts on the winter hat.
- `ANIMS` lists every name.
- The canvas is 84 x 70 pixels. Scale it by whole numbers to keep the pixels even.
- People who ask their system for less motion get still poses.

## Files

| File | What it is |
| --- | --- |
| `mascot.js` | The drawing, the animations and the player |
| `stage.js`, `index.html` | The live page |
| `gifs/` | Every animation, with a transparent background |

To run the page on your computer, open `index.html` in a browser.

## Credits

This is fan art. The character belongs to the Basalt project, and this repository is not an official part of it. The code is under the [MIT license](LICENSE).
