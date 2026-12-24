/* A sheet (blocks.js) on OpenCode's screen */
import { RGBA } from '@opentui/core';

const colours = new Map();
export const rgba = v => {
  if (!colours.has(v)) colours.set(v, RGBA.fromInts(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, v >>> 24));
  return colours.get(v);
};
/* how a sheet is put on the screen, x and y being its corner */
export const painter = (buf, x0, y0) => [
  (x, y, char, over, under) =>
    x0 + x >= 0 && y0 + y >= 0 && buf.setCellWithAlphaBlending(x0 + x, y0 + y, char, rgba(over), rgba(under)),
  (x, y, text, over, under, bold) =>
    y0 + y >= 0 && buf.drawText(text, x0 + x, y0 + y, rgba(over), under ? rgba(under) : undefined, bold ? 1 : 0),
];
