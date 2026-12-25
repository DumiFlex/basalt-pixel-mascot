/* The server's part of the plugin. The mascots of the desktop app live here (wire.js says why); each of its windows has its
   own. The terminal has them in its own process and needs none of this. */
import { readFileSync, statSync } from 'node:fs';
import { player } from './load.js';

const LEFT = 60000; // a window that said nothing for this long is gone
/* shared by everybody who loads this file: OpenCode sets a plugin up once for every folder it works in */
const plays = (globalThis[Symbol.for('opencode-pixel-mascots')] ||= new Map());

/* Which version this is, for the panel. Someone who runs it out of a folder gets a new one there while the old one still runs */
const here = f => new URL(f, import.meta.url),
  stamp = () => {
    try {
      return Math.max(...['./packs/stage.cjs', './server.mjs', './gui/init.js'].map(f => statSync(here(f)).mtimeMs));
    } catch {
      return 0;
    }
  },
  started = stamp(),
  two = n => String(n).padStart(2, '0'),
  dated = t => {
    const d = new Date(t);
    /* files out of a package all have the same old date, which says nothing */
    return d.getFullYear() < 2020
      ? ''
      : `${two(d.getDate())}/${two(d.getMonth() + 1)}/${d.getFullYear()}, ${two(d.getHours())}:${two(d.getMinutes())}`;
  };
let version = '';
try {
  ({ version } = JSON.parse(readFileSync(here('./package.json'), 'utf8')));
} catch {
  /* then there is only the date */
}

export function beat({ window, kept, ...x }) {
  const t = Date.now();
  for (const [k, p] of plays)
    if (t - p.at > LEFT) {
      p.play.stop();
      plays.delete(k);
    }
  let p = plays.get(window);
  if (!p) {
    /* the app has to say first what it kept: the server may have been started anew */
    if (!kept) return { lost: true };
    plays.set(window, (p = { play: player().createPlay({ kept }) }));
  }
  p.at = t;
  const out = p.play.beat(x);
  if (x.panel && !x.panel.quick && t - (p.told || 0) > 5000) {
    p.told = t;
    out.about = { version, at: dated(started), newer: stamp() > started };
  }
  return out;
}
const any = { type: 'object' };
export default {
  id: 'pixel-mascots',
  async setup(ctx) {
    await ctx.rpc?.register(
      { id: 'pixel-mascots', methods: { beat: { input: any, output: any }, leave: { input: any, output: any } }, events: {} },
      {
        beat: async x => beat(x),
        leave: async ({ window }) => {
          plays.get(window)?.play.stop();
          plays.delete(window);
          return {};
        },
      },
    );
  },
};
