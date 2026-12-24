/* Real pictures in a terminal that can show them (Kitty's or Sixel graphics): every pixel of the mascots, small and sharp.

   A picture takes the cells it lies on for itself, and what is written there is gone. So each is cut into rows of cells that
   hold something, and where nothing is painted it gets the colour that was there before. */
import * as core from '@opentui/core'; // an older one has no pictures, and then there are blocks
import { held } from './cut.js';

const KEPT = 400; // how many pictures wait for being shown again

const step = (sum, v) => Math.imul(sum ^ v, 16777619);

export function createPixels(ctx) {
  const { renderer } = ctx,
    images = new Map();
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
    /* the colours behind the cells of a piece of the screen, as it was drawn last: (x, y) gives one */
    under(x0, y0, w, h, base) {
      let bg = null,
        wide = 0;
      const seen = new Map();
      try {
        renderer.currentRenderBuffer.withBuffers(b => {
          wide = b.width;
          bg = b.bg.slice(Math.max(0, y0) * wide * 4, Math.max(0, y0 + h) * wide * 4);
        });
      } catch {
        /* then it is the colour of the theme */
      }
      return (x, y) => {
        const at = ((y0 < 0 ? y + y0 : y) * wide + x + x0) * 4;
        if (!bg || at < 0 || at + 4 > bg.length || x + x0 < 0 || x + x0 >= wide) return base;
        if (!seen.has(at)) {
          const [r, g, b, a] = core.RGBA.fromArray(bg.subarray(at, at + 4)).toInts();
          seen.set(at, a > 250 ? ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0 : base);
        }
        return seen.get(at);
      };
    },
    /* Cuts a sheet into pictures. under(x, y): the colour behind a cell. What comes back goes to show() */
    cut(sheet, k, top, under) {
      const [cw, ch] = cell();
      return held(sheet, k, [cw, ch], top).map(([x, y, w, h]) => {
        const [x0, y0] = [Math.round(x * cw), Math.round(y * ch)],
          [wide, high] = [Math.round((x + w) * cw) - x0, Math.round((y + h) * ch) - y0],
          px = new Uint32Array(wide * high);
        for (let j = 0; j < high; j++)
          for (let i = 0; i < wide; i++) {
            const a = Math.floor((x0 + i) / k),
              b = Math.floor((y0 + j - top) / k);
            px[j * wide + i] =
              (a < sheet.w && b >= 0 && b < sheet.h && sheet.px[b * sheet.w + a]) ||
              under(Math.min(x + w - 1, Math.floor((x0 + i) / cw)), Math.min(y + h - 1, Math.floor((y0 + j) / ch)));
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
