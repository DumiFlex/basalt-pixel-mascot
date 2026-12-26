/* What the page About is made of: who signs the letter, its stamps, and links that open everywhere */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { packs } from '../dist/pixel-mascots.mjs';
import { LINKS, STAMPS, TIPS, crewOf, partsOf } from '../plugin/src/tips.js';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

test('the letter is signed by everybody who comes with the project, and by nobody somebody added', () => {
  assert.deepEqual(
    crewOf([...packs, { ...packs[0], id: 'mine', custom: true }, { ...packs[0], id: 'theirs', from: 'x' }]).map(x => x.id),
    packs.map(p => p.id),
  );
});

test('every way to leave a tip has its stamp, 12 by 11', () => {
  for (const { id } of TIPS) {
    assert.deepEqual(new Set(STAMPS[id].map(l => l.length)), new Set([12]), id);
    assert.equal(STAMPS[id].length, 11, id);
    assert.ok(
      partsOf(id).every(q => q[3]),
      id,
    );
  }
});

test('the Windows app opens every one of them in the browser, and nothing that only looks like one', () => {
  const main = read('desktop/main/main.js'),
    [ours, tip] = [/if \(\/(.+)\/\.test\(url\) \|\|/, /TIP = \/(.+)\/;/].map(r => new RegExp(r.exec(main)[1]));
  for (const url of [...TIPS.map(x => x.url), ...LINKS.map(x => x[1])]) assert.ok(ours.test(url) || tip.test(url), url);
  for (const url of [
    'https://ko-fi.com/somebody',
    'https://ko-fi.com/dumiflex.example.com',
    'https://paypal.me/somebody',
    'https://paypal.me/DumiFlex.example.com',
    'http://paypal.me/DumiFlex',
  ])
    assert.ok(!ours.test(url) && !tip.test(url), url);
});
