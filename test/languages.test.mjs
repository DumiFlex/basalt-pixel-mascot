/* The DeepSeek Harness plugin speaks every language DSH does: nothing may be missing, left over or without its places */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { build } from 'esbuild';
import { packs } from '../dist/pixel-mascots.mjs';
import { WORDS, say } from '../plugin/src/words.js';

const root = new URL('../', import.meta.url),
  read = p => readFileSync(new URL(p, root), 'utf8').replace(/\r\n/g, '\n'),
  json = p => JSON.parse(read(p));
const IDS = ['zh', 'ja', 'es', 'fr', 'de', 'ru', 'pt'],
  LANGS = Object.fromEntries(IDS.map(id => [id, json(`plugin/src/lang/${id}.json`)]));
/* node can't import JSON the way esbuild does */
const { outputFiles } = await build({
  stdin: {
    contents: "export * from './lang.js'; export { say } from './words.js';",
    resolveDir: new URL('plugin/src/', root).pathname,
  },
  bundle: true,
  write: false,
  format: 'esm',
});
const lang = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`);

/* ---- every English text ---- */
const LITERAL = /'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g;
const literals = s =>
  [...s.matchAll(LITERAL)].map(l => (l[1] ?? l[2] ?? l[3]).replace(/\\(.)/g, '$1').replace(/\$\{[^}]*\}/g, '#'));
/* what is written inside say(...) */
function spoken(s) {
  const out = [];
  for (const m of s.matchAll(/\bsays?\(/g)) {
    const from = m.index + m[0].length;
    let i = from,
      depth = 1,
      quote = '';
    for (; i < s.length && depth; i++) {
      const c = s[i];
      if (quote) {
        if (c === '\\') i++;
        else if (c === quote) quote = '';
      } else if ('\'"`'.includes(c)) quote = c;
      else if (c === '(') depth++;
      else if (c === ')') depth--;
    }
    out.push(...literals(s.slice(from, i - 1)));
  }
  return out;
}
const texts = new Set(),
  where = f => (existsSync(new URL(f, root)) ? [read(f)] : []);
for (const p of packs) {
  for (const [at, k] of lang.readable(p)) if (at?.[k]) texts.add(at[k]);
  for (const l of Object.values(p.watches || {})) for (const s of l.slice(1)) texts.add(s);
}
for (const s of [
  ...readdirSync(new URL('player/', root))
    .filter(f => f.endsWith('.js') && !/^(format|custom|noises|voices|sound)/.test(f))
    .map(f => read(`player/${f}`)),
  ...packs.flatMap(p => ['secrets', 'acts', 'pack'].flatMap(f => where(`mascots/${p.id}/${f}.js`))),
])
  for (const x of [...spoken(s), ...literals(s.match(/\b(?:JOKES|WATCHES) = [[{]([^]*?)[\]}];/)?.[1] || '')])
    if (/[A-Z]/.test(x)) texts.add(x);
for (const s of texts) if (!/\p{L}/u.test(s) || s in WORDS) texts.delete(s);

const places = s => (s.match(/\{\w+\}|#/g) || []).sort().join();
for (const id of IDS)
  test(`${id}: every text is there, with its places, and nothing is left over`, () => {
    const { words, texts: mine } = LANGS[id];
    assert.deepEqual(Object.keys(words), Object.keys(WORDS));
    assert.deepEqual(
      [...texts].filter(s => !mine[s]),
      [],
      'these are missing in "texts"',
    );
    assert.deepEqual(
      Object.keys(mine).filter(s => !texts.has(s)),
      [],
      'nobody says these anymore',
    );
    for (const [a, b] of [...Object.keys(words).map(k => [WORDS[k], words[k]]), ...Object.entries(mine)]) {
      assert.ok(b.trim(), a);
      assert.equal(places(b), places(a), `${a} => ${b}`);
    }
  });

/* ---- switching ---- */
test('the words, the packs and the bubbles change with the language, and back again', () => {
  const pack = { id: 'x', foods: [{ name: 'Apple' }, { name: 'Zorkfruit' }], sayings: ['When in doubt, change colour.'] },
    late = { id: 'y', foods: [{ name: 'Apple' }] };
  let told = 0;
  const store = { packs: [pack], tell: () => told++ },
    tongue = lang.createTongue();
  const { de, fr } = LANGS;
  tongue.use('de', store);
  assert.equal(lang.say('close'), de.words.close);
  assert.deepEqual(
    pack.foods.map(f => f.name),
    [de.texts.Apple, 'Zorkfruit'],
  );
  assert.equal(
    tongue.line('5 of 12. The rest got away.'),
    de.texts['# of #. The rest got away.'].replace('#', '5').replace('#', '12'),
  );
  assert.equal(tongue.line('nobody wrote this down'), 'nobody wrote this down');
  store.packs.push(late);
  tongue.fresh(store);
  assert.equal(late.foods[0].name, de.texts.Apple);
  tongue.use('fr-CA', store);
  assert.deepEqual(
    [pack, late].map(p => p.foods[0].name),
    [fr.texts.Apple, fr.texts.Apple],
  );
  tongue.use('xx', store);
  assert.deepEqual(
    [pack.foods[0].name, pack.sayings[0], lang.say('close')],
    ['Apple', 'When in doubt, change colour.', WORDS.close],
  );
  assert.equal(told, 3);
});
test('the other apps stay English', () => assert.equal(say('close'), WORDS.close));

/* ---- the Plugins page of DSH, the READMEs and the guides ---- */
const ALL = ['en', ...IDS],
  GITHUB = 'https://github.com/DumiFlex/pixel-mascots/blob/main/';
/* where each page lies, in English and translated */
const PAGES = {
  'README.md': id => `docs/${id}/README.md`,
  'plugin/README.md': id => `plugin/docs/${id}/README.md`,
  'plugin/docs/DETAIL.md': id => `plugin/docs/${id}/DETAIL.md`,
};
for (const guide of readdirSync(new URL('docs/guides/', root)).filter(f => f.endsWith('.md')))
  PAGES['docs/guides/' + guide] = id => `docs/${id}/guides/${guide}`;

test("DSH's Plugins page has a name, a description and a text in every language", () => {
  for (const id of ALL) {
    const { meta } = json(`plugin/locale/${id}.json`);
    assert.ok(meta.title && meta.description, id);
    assert.equal(meta.detail, id === 'en' ? 'docs/DETAIL.md' : `docs/${id}/DETAIL.md`);
  }
});
test('every translated page has the parts of the English one', () => {
  const shape = text => ({
    headings: text.match(/^#+ /gm),
    points: (text.match(/^\s*(?:-|\d+\.) /gm) || []).length,
    rows: (text.match(/^\|/gm) || []).length,
    code: (text.match(/^\s*```[^]*?^\s*```/gm) || []).map(c => c.replace(/(\s#|\/\/) .*$/gm, '')),
    pictures: (text.match(/<img [^>]*src="[^"]+/g) || []).map(s => s.split('/').pop()),
    links: (text.match(/\]\([^)]+\)/g) || []).length,
  });
  for (const [english, path] of Object.entries(PAGES))
    for (const id of IDS) assert.deepEqual(shape(read(path(id))), shape(read(english)), path(id));
});
test('links between the pages lead somewhere', () => {
  const heads = text =>
    [...text.replace(/^\s*```[^]*?^\s*```/gm, '').matchAll(/^#+ (.+)$/gm)].map(m =>
      m[1]
        .toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}_\- ]/gu, '')
        .replaceAll(' ', '-'),
    );
  for (const [english, path] of Object.entries(PAGES))
    for (const at of [english, ...IDS.map(path)]) {
      const text = read(at).replace(/^\s*```[^]*?^\s*```/gm, '');
      for (const [, a, b] of text.matchAll(/\]\(([^)\s]+)\)|(?:href|src|srcset)="([^"]+)"/g)) {
        const link = a || b;
        if (/^https?:/.test(link) && !link.startsWith(GITHUB)) continue;
        const to = link.startsWith(GITHUB) ? new URL(link.slice(GITHUB.length), root) : new URL(link, new URL(at, root));
        const hash = decodeURIComponent(to.hash.slice(1));
        to.hash = '';
        assert.ok(existsSync(to), `${at}: ${link}`);
        if (hash) assert.ok(heads(readFileSync(to, 'utf8')).includes(hash), `${at}: ${link}`);
      }
    }
});
test('every page leads to all its other languages', () => {
  for (const [english, path] of Object.entries(PAGES)) {
    if (english.endsWith('DETAIL.md')) continue;
    for (const at of [english, ...IDS.map(path)]) {
      const bar = read(at).match(/^.*(?:\*\*|\[)English.*$/m)?.[0] || '';
      assert.equal((bar.match(/\]\(/g) || []).length, IDS.length, at);
    }
  }
});
