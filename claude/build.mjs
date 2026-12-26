/* Builds the Claude Code plugin from claude/src, player/ and mascots/ into claude/hooks. tools/build.mjs calls it, and writes
   or checks what it gives: { file: text }. Each mascot is a file of its own, because a mod may not load one over 1 MB. */
import { existsSync, readFileSync } from 'node:fs';
import { build } from 'esbuild';

const root = new URL('..', import.meta.url),
  at = p => new URL(p, root),
  read = p => readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n');
const small = {
    charset: 'utf8',
    legalComments: 'none',
    minifySyntax: true,
    minifyWhitespace: true,
    target: 'es2022',
    logLevel: 'warning',
    format: 'esm',
    write: false,
    lineLimit: 180,
  },
  banner = '/* Built by claude/build.mjs. Change claude/src, player/ or mascots/, not this file. */';
const text = async o => (await build({ ...small, banner: { js: banner }, ...o })).outputFiles[0].text;

export async function claude(ids) {
  const out = {},
    waiting = [];
  for (const id of ids) {
    const code = ['art', 'secrets', 'pack', 'acts', 'sounds']
      .filter(f => existsSync(at(`mascots/${id}/${f}.js`)))
      .map(f => read(`mascots/${id}/${f}.js`))
      .join('\n');
    /* a mascot that waits for something does that on the player's clock (page.js), not on that of the window it is in */
    const waits = /\bsetTimeout\b/.test(code);
    if (waits) waiting.push(id);
    out[`claude/hooks/pack-${id}.js`] = await text({
      stdin: {
        contents: `${waits ? 'let later;\nconst setTimeout = (...a) => later(...a);\nexport const clock = fn => { later = fn; };\n' : ''}const PIXEL_MASCOTS = {}, HOME = { PIXEL_MASCOTS };\n(function (globalThis, module) {\n${code}\n})(HOME);\nexport default PIXEL_MASCOTS.${id};`,
      },
    });
  }
  const mascots = {
    name: 'mascots',
    setup(b) {
      b.onResolve({ filter: /^mascots$/ }, () => ({ path: 'mascots', namespace: 'mascots' }));
      b.onResolve({ filter: /^\.\/addons\.js$/ }, () => ({ path: at('claude/src/no-addons.js').pathname }));
      b.onResolve({ filter: /^\.\/pack-\w+\.js$/ }, a => ({ path: a.path, external: true }));
      b.onLoad({ filter: /.*/, namespace: 'mascots' }, () => ({
        resolveDir: at('player/').pathname,
        contents: `import { achievementsFor } from './book.js';
import { badge } from './icons.js';
${ids.map(id => `import ${id}${waiting.includes(id) ? `, { clock as ${id}Clock }` : ''} from './pack-${id}.js';`).join('\n')}
${waiting.map(id => `${id}Clock(setTimeout);`).join('\n')}
export const packs = [${ids}];
for (const p of packs) { p.colours ||= []; p.achievements = achievementsFor(p); p.badge = (a, got) => badge(p.id, a, got); }`,
      }));
    },
  };
  out['claude/hooks/stage.js'] = await text({
    bundle: true,
    entryPoints: [at('claude/src/stage.js').pathname],
    /* the player's page is ours, never the window this runs in */
    inject: [at('claude/src/page.js').pathname],
    define: {
      'globalThis.devicePixelRatio': 'devicePixelRatio',
      'globalThis.requestIdleCallback': 'undefined',
    },
    plugins: [mascots],
  });
  /* Claude Code reads this one to see what the mod does, so these stay as they were written, except for the version */
  const { version } = JSON.parse(read('claude/package.json'));
  for (const f of ['register', 'panel', 'land', 'letters'])
    out[`claude/hooks/${f}.js`] = `${banner}\n${read(`claude/src/${f}.js`).replace("'0.0.0'", `'${version}'`)}`;
  return out;
}
