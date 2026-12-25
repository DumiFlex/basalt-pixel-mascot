import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { fileOf, serve } from '../tools/site.mjs';

const root = new URL('..', import.meta.url),
  pages = readdirSync(new URL('site/pages/', root));

test('pages live in site/pages, not at the top', () => {
  assert.deepEqual(
    readdirSync(root).filter(f => f.endsWith('.html')),
    [],
    'move it to site/pages/, its address stays the same',
  );
});

test('every page keeps its address, and what it asks for is there', () => {
  assert.equal(fileOf('/'), fileOf('/index.html'));
  for (const page of pages) {
    const file = fileOf('/' + page);
    assert.ok(file, page);
    for (const [, link] of readFileSync(file, 'utf8').matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(\w+:|#)/.test(link)) continue;
      const { pathname } = new URL(link, 'http://x/' + page);
      assert.ok(fileOf(pathname), `${page}: ${link}`);
    }
  }
});

test('the server hands out pages and nothing from outside', async () => {
  const server = await serve(0),
    ask = path => fetch(`http://127.0.0.1:${server.address().port}${path}`);
  try {
    assert.match((await ask('/')).headers.get('content-type'), /text\/html/);
    assert.equal((await ask('/site/style.css?v=1')).status, 200);
    for (const path of ['/nobody.html', '/%2e%2e%2f%2e%2e%2fetc/passwd.txt', '/.git/config', '/site', '/%'])
      assert.equal((await ask(path)).status, 404, path);
  } finally {
    server.close();
  }
});
