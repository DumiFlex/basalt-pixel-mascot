/* Stands in for player/addons.js: Claude gives other plugins no way to reach this one, and all that checks what they bring is
   a quarter of the file */
export const createAddons = () => ({
  list: [],
  avoid: () => [],
  fit() {},
  strip() {},
  tune: () => false,
  extend() {
    throw new Error('Not in Claude');
  },
});
