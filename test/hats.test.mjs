/* Nook looks out through his roof in quiet hours: what is on the roof is the house's, so it stays there and he pushes it aside */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';

const nook = packs.find(p => p.id === 'nook'),
  LOOKS = 92, // he is all the way up
  UP = 58, // the house is where it stays, and nothing has been touched yet
  THINGS = 'tophat beanie santa crown party cat stork stuck ears horseshoe witch parasol lovebirds aerial'.split(' '),
  draw = (outfit, f) => nook.draw('over', f, { outfit, shadow: false }),
  /* the right end of what is up there: the rows above the roof, which is as high as his head is at the bottom */
  roof = [...draw('', UP)].findIndex(Boolean) / nook.W,
  right = px => Math.max(...px.map((c, i) => (c && i < Math.floor(roof) * nook.W ? i % nook.W : 0)));

test('a hat stays on the house, beside him', () => {
  for (const hat of THINGS) {
    const aside = right(draw(hat, LOOKS)) - right(draw(hat, UP));
    assert.ok(aside >= 5, `${hat} stays in his way`);
    /* and he looks out beside it */
    const eyes = px => px.filter(c => /^#fff/i.test(c || '')).length;
    assert.ok(eyes(draw(hat, LOOKS)) > 0, `${hat} hides him`);
  }
});

test('a hat is pushed and pulled, it never leaps', () => {
  for (const hat of ['tophat', 'beanie', 'santa', 'crown', 'party', 'horseshoe', 'parasol']) {
    let last = right(draw(hat, UP));
    for (let f = UP + 1; f < 228; f++) {
      const now = right(draw(hat, f));
      assert.ok(Math.abs(now - last) <= 3, `${hat} leaps at ${f}: ${last} to ${now}`);
      last = now;
    }
    assert.equal(last, right(draw(hat, UP)), `${hat} isn't back where it was`);
  }
});

test('a costume with a roof is opened like a lid, and he looks out of the house', () => {
  const OPEN = 130,
    SHUT = 229; // the lid is down again, and he is still behind the edge
  for (const suit of ['birdhouse', 'beachhut', 'treehouse', 'haunted', 'gingerbread', 'igloo', 'postie']) {
    const width = f => right(draw(suit, f));
    assert.ok(width(OPEN) > width(UP) - 6 && draw(suit, OPEN).some((c, i) => c && !draw(suit, UP)[i]), `${suit} stays shut`);
    const high = f => draw(suit, f).findIndex(Boolean);
    assert.ok(high(OPEN) < high(UP), `${suit}: the roof stands up`);
    assert.equal(high(SHUT), high(UP), `${suit}: and lies where it was`);
  }
});
