/* Builds the files other projects load. Every folder in mascots/ with an art.js and a pack.js goes in.
     dist/pixel-mascots.mjs   the player and all mascots, for any page: import { createMascots, packs, css } from '...'
     plugin/client.js         the DeepSeek Harness plugin
     opencode/                the OpenCode plugin: opencode/build.mjs says which files
   `node tools/build.mjs --check` fails when any is out of date. */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
import { schema, tables } from '../player/format.js';
import { zip } from '../player/open.js';
import { opencode } from '../opencode/build.mjs';
import { STARTER } from './starter.mjs';

const root = new URL('..', import.meta.url),
  at = p => new URL(p, root),
  read = p => readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n');
const FIRST = ['cobble', 'rollo', 'bruno', 'gus', 'moby'],
  rank = id => FIRST.indexOf(id) + 1 || 99;
const ids = readdirSync(at('mascots/'), { withFileTypes: true })
  .filter(d => d.isDirectory() && existsSync(at(`mascots/${d.name}/pack.js`)))
  .map(d => d.name)
  .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));

/* The drawings are plain scripts, so a page can load one with a script tag. Here each mascot gets a scope of its own.
   Its files (art, secrets, pack, acts, sounds) share that scope and leave the finished pack in PIXEL_MASCOTS. */
const mascot = id =>
  ['art', 'secrets', 'pack', 'acts', 'sounds']
    .filter(f => existsSync(at(`mascots/${id}/${f}.js`)))
    .map(f => read(`mascots/${id}/${f}.js`))
    .join('\n');
const packs = `import { achievementsFor } from ${JSON.stringify(at('player/book.js').pathname)};
import { badge } from ${JSON.stringify(at('player/icons.js').pathname)};
const PIXEL_MASCOTS = {}, HOME = { PIXEL_MASCOTS };
${ids.map(id => `(function (globalThis, module) {\n${mascot(id)}\n})(HOME);`).join('\n')}
export const packs = ${JSON.stringify(ids)}.map(id => { const p = PIXEL_MASCOTS[id]; p.colours ||= []; p.achievements = achievementsFor(p); p.badge = (a, got) => badge(id, a, got); return p; });`;
const plugins = [
  {
    name: 'mascots',
    setup(b) {
      b.onResolve({ filter: /^mascots$/ }, () => ({ path: 'mascots', namespace: 'mascots' }));
      b.onLoad({ filter: /.*/, namespace: 'mascots' }, () => ({ contents: packs, resolveDir: at('player/').pathname }));
    },
  },
];
const make = async (entry, format, banner) =>
  (
    await build({
      entryPoints: [at(entry).pathname],
      bundle: true,
      write: false,
      format,
      target: 'es2022',
      charset: 'utf8',
      legalComments: 'none',
      minifySyntax: true,
      minifyWhitespace: true,
      lineLimit: 180,
      loader: { '.css': 'text', '.woff2': 'dataurl' },
      external: ['react'],
      banner: { js: banner },
      plugins,
      logLevel: 'warning',
    })
  ).outputFiles[0].text;

const out = {
  'dist/pixel-mascots.mjs': await make(
    'player/all.js',
    'esm',
    '/* Built by tools/build.mjs from player/ and mascots/. Change those, not this file. */',
  ),
};
if (existsSync(at('plugin/src/entry.js')))
  out['plugin/client.js'] = await make(
    'plugin/src/entry.js',
    'iife',
    '/* Built by tools/build.mjs from plugin/src, player/ and mascots/. Change those, not this file. */',
  );
Object.assign(out, await opencode(ids));
/* What people need to make a mascot of their own: the starter as one file, the format as a page and for editors */
const line = s => s.replace(/\|/g, '\\|').replace(/\n/g, ' ');
out['site/mascot.schema.json'] = JSON.stringify(schema(), null, 1) + '\n';
out['starter/FORMAT.md'] = `<!-- Built by tools/build.mjs from player/format.js -->
# The format of a mascot

Every field of \`mascot.json\`. How to begin is in [README.md](README.md). A name in **bold** has to be there.
${tables()
  .map(
    t => `
## ${t.title}
${t.about ? `\n${t.about}\n` : ''}
${t.rows.some(r => r.says) ? '| Field | What it holds | What it is for |\n| --- | --- | --- |' : '| Name | What it is |\n| --- | --- |'}
${t.rows
  .map(r => `| ${r.need ? `**\`${r.name}\`**` : `\`${r.name}\``} |${r.says ? ` ${line(r.says)} |` : ''} ${line(r.about)} |`)
  .join('\n')}
`,
  )
  .join('')}`;
out['site/morel.mascot'] = Buffer.from(
  zip(
    STARTER.map(name => ({
      name,
      bytes: name.endsWith('.json') ? new TextEncoder().encode(read(`starter/${name}`)) : readFileSync(at(`starter/${name}`)),
    })),
  ),
);
const same = (file, x) => existsSync(at(file)) && (typeof x === 'string' ? read(file) === x : readFileSync(at(file)).equals(x));
let old = 0;
for (const [file, text] of Object.entries(out)) {
  if (process.argv.includes('--check')) {
    if (!same(file, text)) {
      old++;
      console.error(`${file} is out of date: run npm run build`);
    }
  } else {
    mkdirSync(new URL('.', at(file)), { recursive: true });
    writeFileSync(at(file), text);
    console.log(`${file}: ${ids.join(', ')}, ${Math.round(text.length / 1024)} KB`);
  }
}
process.exit(old ? 1 : 0);
