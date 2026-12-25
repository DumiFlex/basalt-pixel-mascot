/* What docs/MASCOTS.md says about the sides of the picture, for every animation */
import test from 'node:test';
import assert from 'node:assert/strict';
import { packs } from '../dist/pixel-mascots.mjs';

/* On a page the picture has no sides, so what is cut open there looks broken, and what comes in there comes out of nowhere.
   Dark ink at the side is a finished outline that touches it. The first seven have some that may: scenery that is
   wider than they are, waves, flames and blasts, and what shoots past in one or two pictures */
const WIDE = {
  cobble: ['broom'],
  // prettier-ignore
  rollo: 'peek fishing fish-catch fish-boot fish-huff fish-show fish-robbed steal-saber egg-firefly egg-hat egg-dodge egg-runner egg-over'.split(' '),
  bruno: ['fine', 'surf', 'slab', 'steal-boulder', 'steal-caught'],
  gus: ['loud', 'flappy', 'steal-zen'],
  moby: ['ship', 'petunia', 'caught', 'kaiju', 'steal-wire', 'steal-ballet'],
  brick: ['another'],
};
const light = c => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  return 0.3 * r + 0.6 * g + 0.1 * b > 75;
};

for (const p of packs)
  test(`nothing of ${p.name} comes through the side of the picture`, () => {
    const { W, H } = p,
      strict = p.id === 'nook',
      look = { ...p.dress(p.wear[0].id, p.colours[0].id), dir: p.faces },
      open = (d, x) => {
        let n = 0;
        for (let y = 0; y < H; y++) if (d[y * W + x] && (strict || light(d[y * W + x]))) n++;
        return strict ? n > 0 : n > 2;
      },
      wrong = [];
    for (const move of Object.keys(p.anims)) {
      if (WIDE[p.id]?.includes(move)) continue;
      for (let f = 0, n = p.total(move); f < n; f += strict ? 1 : 8) {
        const d = p.draw(move, f, look);
        if (open(d, 0) || open(d, W - 1) || (strict && d.slice(0, W).some(Boolean))) {
          wrong.push(`${move}, picture ${f}`);
          break;
        }
      }
    }
    assert.deepEqual(wrong, []);
  });
