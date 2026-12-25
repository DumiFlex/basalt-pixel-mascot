/* What other DSH plugins get: ctx.pixelMascots (docs/guides/other-plugins.md). A mistake in somebody's description is told in
   the console and breaks neither their plugin nor ours: they get a handle that does nothing, with what was wrong in `problems`. */
const nothing = why => ({ problems: [why], react: () => false, say: () => false, remove() {} });

export const createService = store => ({
  /* what a plugin brings, until remove() */
  add(description) {
    try {
      const { react, say, remove } = store.extend(description);
      /* reactions run in the middle of somebody else's work, so they never throw there */
      const safe =
        fn =>
        (...l) => {
          try {
            return fn(...l);
          } catch (e) {
            console.error(e);
            return false;
          }
        };
      return { problems: [], react: safe(react), say: safe(say), remove };
    } catch (e) {
      console.error(e);
      return nothing(e.message);
    }
  },
  /* a picture file as a drawing: one pixel of it is one pixel of a mascot */
  async picture(url) {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.src = url;
    await image.decode();
    const { naturalWidth: w, naturalHeight: hi } = image;
    if (w > 256 || hi > 256) throw new Error(`pixelMascots: ${url} is ${w} by ${hi}, the largest is 256 by 256`);
    const canvas = Object.assign(document.createElement('canvas'), { width: w, height: hi }),
      x = canvas.getContext('2d', { willReadFrequently: true });
    x.drawImage(image, 0, 0);
    const { data } = x.getImageData(0, 0, w, hi),
      hex = n => n.toString(16).padStart(2, '0');
    const px = Array.from({ length: w * hi }, (_, i) => {
      const [r, g, b, a] = data.subarray(i * 4, i * 4 + 4);
      return a < 128 ? null : `#${hex(r)}${hex(g)}${hex(b)}`;
    });
    return { w, h: hi, px };
  },
});
