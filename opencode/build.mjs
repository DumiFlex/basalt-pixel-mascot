/* Builds the OpenCode plugin. tools/build.mjs calls it, and writes or checks what it gives: { file: text }.
     opencode/server.mjs         OpenCode's server, where the mascots of the desktop app live
     opencode/gui/init.js        the desktop app, which only draws them
     opencode/tui.mjs            the terminal
     opencode/packs/stage.cjs    the player, for both
     opencode/packs/pack-*.cjs   the mascots, a file each */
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
  lineLimit: 180,
  write: false,
  bundle: true,
  external: ['@opencode/*', '@opentui/*', 'node:*'],
  banner: { js: '/* Built by opencode/build.mjs from opencode/src, player/ and mascots/. Change those, not this file. */' },
};
const text = async o => (await build({ ...small, ...o })).outputFiles[0].text,
  src = f => [at(`opencode/src/${f}`).pathname];

export async function opencode(ids) {
  const out = {};
  for (const id of ids) {
    const code = ['art', 'secrets', 'pack', 'acts', 'sounds']
      .filter(f => existsSync(at(`mascots/${id}/${f}.js`)))
      .map(f => read(`mascots/${id}/${f}.js`))
      .join('\n');
    out[`opencode/packs/pack-${id}.cjs`] = await text({
      format: 'cjs',
      /* a mascot that waits for something does that on the player's clock (page.js) */
      stdin: {
        contents: `let later = null;
const PIXEL_MASCOTS = {}, HOME = { PIXEL_MASCOTS };
(function (globalThis, module, setTimeout) {\n${code}\n})(HOME, undefined, (...a) => later(...a));
exports.pack = PIXEL_MASCOTS.${id};
exports.clock = fn => { later = fn; };`,
      },
    });
  }
  out['opencode/packs/stage.cjs'] = await text({
    entryPoints: src('play.js'),
    format: 'cjs',
    /* the player's page is ours, never that of whoever this runs in */
    inject: src('page.js'),
    define: { 'globalThis.devicePixelRatio': 'devicePixelRatio', 'globalThis.requestIdleCallback': 'undefined' },
    plugins: [
      {
        name: 'mascots',
        setup(b) {
          b.onResolve({ filter: /^mascots$/ }, () => ({ path: 'mascots', namespace: 'mascots' }));
          b.onResolve({ filter: /^\.\/pack-\w+\.cjs$/ }, a => ({ path: a.path, external: true }));
          b.onLoad({ filter: /.*/, namespace: 'mascots' }, () => ({
            resolveDir: at('player/').pathname,
            contents: `import { achievementsFor } from './book.js';
import { badge } from './icons.js';
const all = [${ids.map(id => `require('./pack-${id}.cjs')`).join(', ')}];
export const packs = all.map(({ pack: p, clock }) => { clock(setTimeout); p.colours ||= []; p.achievements = achievementsFor(p); p.badge = (a, got) => badge(p.id, a, got); return p; });`,
          }));
        },
      },
    ],
  });
  out['opencode/server.mjs'] = await text({ entryPoints: src('server.js'), format: 'esm' });
  /* what the app's interpreter knows */
  out['opencode/gui/init.js'] = await text({ entryPoints: src('desktop.js'), format: 'cjs', target: 'es2021' });
  /* OpenCode looks for its own imports with a pattern that wants a space after `from` */
  out['opencode/tui.mjs'] = (await text({ entryPoints: src('terminal.js'), format: 'esm' })).replace(/from(?="@op)/g, 'from ');
  return out;
}
