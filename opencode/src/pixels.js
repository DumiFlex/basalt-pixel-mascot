/* Real pictures in a terminal that can show them (Kitty's or Sixel graphics): every pixel of the mascots, small and sharp.

   A picture takes the cells it lies on for itself, and what is written there is gone. So each is cut into rows of cells that
   hold something, and where nothing is painted it gets what was there before: the colour, and letters built out of blocks
   (like OpenCode's name). Others can't be painted. */
import * as core from '@opentui/core'; // an older one has no pictures, and then there are blocks
import { filled, held } from './cut.js';

const KEPT = 400, // how many pictures wait for being shown again
  PICTURE = 0x40000000; // from here on a character on the screen is no letter, but a piece of a picture

const step = (sum, v) => Math.imul(sum ^ v, 16777619);

export function createPixels(ctx) {
  const { renderer } = ctx,
    images = new Map();
  let letters = { key: '', at: new Map() }; // those built out of blocks, by cell
  const cell = () => {
    const r = renderer.resolution;
    return r && r.width > 0 && r.height > 0 ? [r.width / renderer.terminalWidth, r.height / renderer.terminalHeight] : null;
  };
  /* a piece of the screen: where it is in cells, its pixels, and what tells it from others */
  const piece = (x, y, w, h, px, wide, high) => {
    let sum = step(step(2166136261, wide), high),
      more = 5381;
    for (let i = 0; i < px.length; i++) {
      sum = step(sum, px[i]);
      more = (Math.imul(more, 33) + px[i]) | 0;
    }
    return { x, y, w, h, px, wide, high, key: `${wide} ${high} ${sum} ${more}` };
  };
  /* those shown last stay */
  const image = ({ key, px, wide, high }) => {
    const it = images.get(key) || core.NativeImage.fromRgba(new Uint8Array(px.buffer, px.byteOffset, px.byteLength), wide, high);
    images.delete(key);
    images.set(key, it);
    if (images.size > KEPT) {
      const [old, was] = images.entries().next().value;
      images.delete(old);
      was.dispose();
    }
    return it;
  };
  return {
    cell,
    /* whether this terminal can show pictures */
    get ready() {
      return !!cell() && ['kitty', 'sixel'].includes(core.resolveImageRenderProtocol?.('auto', renderer.capabilities, true));
    },
    /* What is behind a piece of the screen: (x, y, i, j) gives the colour of cell x, y at the spot i, j of it (0 to 1).
       It is read off the screen as it was drawn last. Under a picture the colour is still there, but no letter is, so those
       are kept in mind for as long as `key` stays the same */
    under(x0, y0, w, h, base, key) {
      if (letters.key !== key) letters = { key, at: new Map() };
      const { at: known } = letters,
        seen = new Map();
      let bg = null,
        wide = 0;
      const colour = (from, n) => {
        const [r, g, b, a] = core.RGBA.fromArray(from.subarray(n * 4, n * 4 + 4)).toInts();
        return a > 250 ? ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0 : 0;
      };
      try {
        renderer.currentRenderBuffer.withBuffers(b => {
          wide = b.width;
          const [from, to] = [Math.max(0, y0) * wide, Math.min(b.char.length, Math.max(0, y0 + h) * wide)];
          bg = b.bg.slice(from * 4, to * 4);
          for (let i = from; i < to; i++) {
            const c = b.char[i];
            if (c >= PICTURE) continue;
            if (filled(c, 0, 0) === null) known.delete(i - from);
            else known.set(i - from, [c, colour(b.fg, i)]);
          }
        });
      } catch {
        /* then it is the colour of the theme */
      }
      return (x, y, i = 0, j = 0) => {
        const n = (y0 < 0 ? y + y0 : y) * wide + x + x0;
        if (!bg || n < 0 || n * 4 >= bg.length || x + x0 < 0 || x + x0 >= wide) return base;
        const block = known.get(n);
        if (block?.[1] && filled(block[0], i, j)) return block[1];
        if (!seen.has(n)) seen.set(n, colour(bg, n) || base);
        return seen.get(n);
      };
    },
    /* Cuts a sheet into pictures. under: from above. What comes back goes to show() */
    cut(sheet, k, top, under, wall) {
      const [cw, ch] = cell();
      return held(sheet, k, [cw, ch], top, wall).map(([x, y, w, h]) => {
        const [x0, y0] = [Math.round(x * cw), Math.round(y * ch)],
          [wide, high] = [Math.round((x + w) * cw) - x0, Math.round((y + h) * ch) - y0],
          px = new Uint32Array(wide * high);
        const behind = (i, j) => {
          const [a, b] = [Math.min(x + w - 1, Math.floor(i / cw)), Math.min(y + h - 1, Math.floor(j / ch))];
          return under(a, b, (i + 0.5) / cw - a, (j + 0.5) / ch - b);
        };
        for (let j = 0; j < high; j++)
          for (let i = 0; i < wide; i++) {
            const a = Math.floor((x0 + i) / k),
              b = Math.floor((y0 + j - top) / k);
            px[j * wide + i] = (a < sheet.w && b >= 0 && b < sheet.h && sheet.px[b * sheet.w + a]) || behind(x0 + i, y0 + j);
          }
        return piece(x, y, w, h, px, wide, high);
      });
    },
    /* A painted picture of w by h cells, in tiles, so only those that changed go to the terminal again */
    tiles(px, w, h, tile = w) {
      const [cw, ch] = cell(),
        full = Math.round(w * cw),
        high = Math.round(h * ch),
        out = [];
      for (let x = 0; x < w; x += tile) {
        const x0 = Math.round(x * cw),
          wide = Math.round(Math.min(w, x + tile) * cw) - x0;
        let part = px;
        if (tile < w) {
          part = new Uint32Array(wide * high);
          for (let y = 0; y < high; y++) part.set(px.subarray(y * full + x0, y * full + x0 + wide), y * wide);
        }
        out.push(piece(x, 0, Math.min(tile, w - x), h, part, wide, high));
      }
      return out;
    },
    /* puts pieces on the screen, x and y being the corner */
    show(buf, pieces, x, y) {
      for (const q of pieces) {
        if (y + q.y < 0) continue;
        buf.drawImage(image(q), x + q.x, y + q.y, q.w, q.h, q.wide, q.high);
      }
    },
    stop() {
      for (const x of images.values()) x.dispose();
      images.clear();
    },
  };
}
