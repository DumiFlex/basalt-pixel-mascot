/* The links at the foot of the website, and those for a tip: the same everywhere, and only beside mascots that are nobody else's */
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { packs } from '../dist/pixel-mascots.mjs';
import { TIPS } from '../plugin/src/tips.js';

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const pages = readdirSync(new URL('../site/pages/', import.meta.url));
const pageOf = id => (id === 'cobble' ? 'index.html' : `${id}.html`);

test('the website asks on the pages of our own mascots and on none of the others', () => {
  const others = [...packs.filter(p => p.basedOn).map(p => pageOf(p.id)), 'together.html'];
  for (const page of pages)
    for (const { name, url } of TIPS)
      assert.equal(
        read(`site/pages/${page}`).includes(`<a href="${url}">${name}</a>`),
        !others.includes(page),
        `${page}: ${name}`,
      );
});

test('the Windows app opens every one of them in the browser, and nothing that only looks like one', () => {
  const main = read('desktop/main/main.js'),
    [ours, tip] = [/if \(\/(.+)\/\.test\(url\) \|\|/, /TIP = \/(.+)\/;/].map(r => new RegExp(r.exec(main)[1]));
  for (const { url } of TIPS) assert.ok(ours.test(url) || tip.test(url), url);
  for (const url of [
    'https://ko-fi.com/somebody',
    'https://ko-fi.com/dumiflex.example.com',
    'https://paypal.me/somebody',
    'https://paypal.me/DumiFlex.example.com',
    'http://paypal.me/DumiFlex',
  ])
    assert.ok(!ours.test(url) && !tip.test(url), url);
});

test('every page of the website links to the Impressum', () => {
  for (const page of pages)
    assert.ok(read(`site/pages/${page}`).includes('<a href="https://wp.dumiflex.dev/impressum">Impressum</a>'), page);
});
