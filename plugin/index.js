/* The host half gives the settings a place in the profile, and your own mascots one in the DSH home. Everything you see is
   in client.js. */
import { createRequire } from 'node:module';
import { serve } from './files.js';

async function schema() {
  const ok = s => (typeof s?.object === 'function' ? s : null);
  try {
    const s = ok(createRequire(process.argv[1] || process.execPath)('@deepseek-ai/schemastery'));
    if (s) return s;
  } catch {
    /* another layout: try the normal way */
  }
  try {
    const m = await import('@deepseek-ai/schemastery');
    return ok(m.default) || ok(m.Schema);
  } catch {
    return null;
  }
}
const Schema = await schema();
const field = () => {
  const f = Schema.any();
  return typeof f.volatile === 'function' ? f.volatile() : f;
};

/* without a schema the mascots still work; their settings then live in the browser only */
export const Config = Schema ? Schema.object({ settings: field(), save: field() }) : undefined;

export function apply(ctx) {
  ctx.inject?.(['settings'], scope => {
    if (typeof scope.settings?.configure === 'function')
      scope.effect(() => scope.settings.configure({ auto: false }, ctx.fiber), 'pixel-mascots: own settings card');
  });
  /* a desktop app may have no web server: the browser keeps the files then */
  ctx.inject?.(['webServer'], serve);
}
