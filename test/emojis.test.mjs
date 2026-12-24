/* Every emoji a page offers is there and Discord takes it: 128 x 128 for a still one, 256 KB at most. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { packs } from '../dist/pixel-mascots.mjs';

const site = f =>
  import(`data:text/javascript,${encodeURIComponent(readFileSync(new URL(`../site/${f}`, import.meta.url), 'utf8'))}`);
const { MASCOTS, emojisOf } = await site('emojis.js');
const LIMIT = 256 * 1024;
const folder = id => new URL(`../mascots/${id}/`, import.meta.url);

for (const id of MASCOTS) {
  test(`${id}: the emojis on the page are the ones in the folder`, () => {
    const files = readdirSync(new URL('emojis/', folder(id)));
    assert.deepEqual(
      files.filter(f => f.endsWith('.png')).sort(),
      Object.keys(emojisOf(id))
        .map(k => `${id}_${k}.png`)
        .sort(),
    );
    assert.ok(files.includes(`${id}-emojis.zip`));
    for (const f of files.filter(f => f.endsWith('.png'))) {
      const png = readFileSync(new URL(`emojis/${f}`, folder(id)));
      assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [128, 128], f);
      assert.ok(png.length <= LIMIT, f);
    }
  });
  test(`${id}: every animation has a GIF`, () => {
    const files = readdirSync(new URL('gifs/', folder(id))).filter(f => f.endsWith('.gif'));
    assert.deepEqual(files.map(f => f.slice(0, -4)).sort(), Object.keys(packs.find(p => p.id === id).anims).sort());
  });
  test(`${id}: every animation has an emoji, square and light enough`, () => {
    const files = readdirSync(new URL('gifs/emoji/', folder(id)));
    assert.deepEqual(
      files.sort(),
      Object.keys(packs.find(p => p.id === id).anims)
        .map(k => `${k}.gif`)
        .sort(),
    );
    for (const f of files) {
      const gif = readFileSync(new URL(`gifs/emoji/${f}`, folder(id)));
      assert.equal(gif.readUInt16LE(6), gif.readUInt16LE(8), f);
      assert.ok(gif.length <= LIMIT, f);
    }
  });
}
