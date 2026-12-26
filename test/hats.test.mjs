/* Nook looks out through his roof in quiet hours: what he has on then is made for his head and not for the house */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';

const nook = packs.find(p => p.id === 'nook'),
  LOOKS = 90, // he is all the way up
  rows = (outfit, f) => {
    const px = nook.draw('over', f, { outfit, shadow: false }),
      out = [];
    for (let y = 0; y < nook.H; y++) {
      const on = [...Array(nook.W).keys()].filter(x => px[y * nook.W + x]);
      if (on.length) out.push({ y, wide: on.at(-1) - on[0] + 1 });
    }
    return out;
  };

test('a hat fits his own head when he looks out of the roof', () => {
  const head = rows('', LOOKS)[0].y; // the lid is as high as his head
  for (const hat of ['tophat', 'party', 'crown', 'beanie', 'santa']) {
    const above = rows(hat, LOOKS).filter(r => r.y < head);
    assert.ok(above.length > 3, `${hat} is not there`);
    assert.ok(Math.max(...above.map(r => r.wide)) <= 18, `${hat} is wider than he can wear`);
    /* the house's own is only ever out of sight when it goes and comes back */
    const seen = [...Array(nook.total('over')).keys()].map(f => rows(hat, f).length);
    assert.ok(Math.min(...seen.slice(28, 40)) === 0, `${hat} goes in plain sight`);
    assert.ok(Math.min(...seen.slice(244, 260)) === 0, `${hat} comes back in plain sight`);
  }
});

test('a chimney or a nest stands beside him and not on his head', () => {
  for (const thing of ['stuck', 'ears', 'witch', 'stork']) {
    /* the right end of its top rows: what is up there, without the house */
    const right = f => {
      const px = nook.draw('over', f, { outfit: thing, shadow: false }),
        top = rows(thing, f)[0].y;
      return Math.max(...px.map((c, i) => (c && i < (top + 8) * nook.W ? i % nook.W : 0)));
    };
    assert.ok(right(LOOKS) - right(52) >= 5, `${thing} stays in his way`);
  }
});
