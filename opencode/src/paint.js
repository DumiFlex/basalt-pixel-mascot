/* A sheet (blocks.js) on OpenCode's screen */
import { RGBA } from '@opentui/core';

const colours = new Map();
export const rgba = v => {
  if (!colours.has(v)) colours.set(v, RGBA.fromInts(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, v >>> 24));
  return colours.get(v);
};
/* how a sheet is put on the screen, x and y being its corner. from: nothing is painted left of this column */
export const painter = (buf, x0, y0, from = 0) => [
  (x, y, char, over, under) =>
    x0 + x >= from && y0 + y >= 0 && buf.setCellWithAlphaBlending(x0 + x, y0 + y, char, rgba(over), rgba(under)),
  (x, y, text, over, under, bold) => {
    const off = Math.max(0, from - x0 - x);
    if (y0 + y >= 0 && off < text.length)
      buf.drawText(text.slice(off), x0 + x + off, y0 + y, rgba(over), under ? rgba(under) : undefined, bold ? 1 : 0);
  },
];
