/* Every emoji a page offers is there and Discord takes it: 128 x 128 for a still one, 256 KB at most. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { packs } from '../dist/pixel-mascots.mjs';

const site = f =>
  import(`data:text/javascript,${encodeURIComponent(readFileSync(new URL(`../site/${f}`, import.meta.url), 'utf8'))}`);
const { MASCOTS, emojisOf } = await site('emojis.js');
const { SMALL } = await site('small.js');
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
  test(`${id}: every GIF is square and light enough, or has a lighter copy`, () => {
    for (const f of readdirSync(new URL('gifs/', folder(id))).filter(f => f.endsWith('.gif'))) {
      const name = f.slice(0, -4),
        gif = readFileSync(new URL(`gifs/${f}`, folder(id))),
        small = new URL(`gifs/small/${f}`, folder(id));
      assert.equal(gif.readUInt16LE(6), gif.readUInt16LE(8), f);
      assert.equal(existsSync(small), gif.length > LIMIT, f);
      assert.equal(!!SMALL[id]?.includes(name), gif.length > LIMIT, `${f} in site/small.js`);
      if (gif.length > LIMIT) assert.ok(readFileSync(small).length <= LIMIT, `small ${f}`);
    }
  });
}
