/* Reads the player and its mascots, a new copy with every call: it has one page and one clock, so each window needs its own.
   Not with `require`: OpenCode's terminal puts a loader of its own in front of that, which can't do these files. */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { compileFunction } from 'node:vm';

const need = createRequire(import.meta.url);
const load = name => {
  const filename = fileURLToPath(new URL(`./packs/${name}`, import.meta.url)),
    module = { exports: {} };
  compileFunction(readFileSync(filename, 'utf8'), ['module', 'exports', 'require'], { filename })(module, module.exports, x =>
    x.startsWith('./') ? load(x.slice(2)) : need(x),
  );
  return module.exports;
};
export const player = () => load('stage.cjs');
