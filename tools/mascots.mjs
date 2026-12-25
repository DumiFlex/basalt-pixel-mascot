/* Every folder in mascots/ with an art.js and a pack.js, as something to import from 'mascots' in a bundle made by esbuild */
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const root = new URL('..', import.meta.url),
  at = p => new URL(p, root),
  read = p => readFileSync(at(p), 'utf8').replace(/\r\n/g, '\n'),
  file = p => fileURLToPath(at(p)).replaceAll('\\', '/');
const FIRST = ['cobble', 'rollo', 'bruno', 'gus', 'moby'],
  rank = id => FIRST.indexOf(id) + 1 || 99;
export const ids = readdirSync(at('mascots/'), { withFileTypes: true })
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
const packs = `import { achievementsFor } from ${JSON.stringify(file('player/book.js'))};
import { badge } from ${JSON.stringify(file('player/icons.js'))};
const PIXEL_MASCOTS = {}, HOME = { PIXEL_MASCOTS };
${ids.map(id => `(function (globalThis, module) {\n${mascot(id)}\n})(HOME);`).join('\n')}
export const packs = ${JSON.stringify(ids)}.map(id => { const p = PIXEL_MASCOTS[id]; p.colours ||= []; p.achievements = achievementsFor(p); p.badge = (a, got) => badge(id, a, got); return p; });`;
export const plugins = [
  {
    name: 'mascots',
    setup(b) {
      b.onResolve({ filter: /^mascots$/ }, () => ({ path: 'mascots', namespace: 'mascots' }));
      b.onLoad({ filter: /.*/, namespace: 'mascots' }, () => ({ contents: packs, resolveDir: file('player/') }));
    },
  },
];
