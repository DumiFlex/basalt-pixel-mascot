/* The server's part of the plugin. The mascots of the desktop app live here (wire.js says why); each of its windows has its
   own. The terminal has them in its own process and needs none of this. */
import { player } from './load.js';

const LEFT = 60000; // a window that said nothing for this long is gone
/* shared by everybody who loads this file: OpenCode sets a plugin up once for every folder it works in */
const plays = (globalThis[Symbol.for('opencode-pixel-mascots')] ||= new Map());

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
  return p.play.beat(x);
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
