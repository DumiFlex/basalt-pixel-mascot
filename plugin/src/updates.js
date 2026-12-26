/* Is there a newer version of this plugin? DSH knows: it is what its own Plugins page asks when you look for updates, so it
   goes to the npm registry this DSH uses. That page is also where the button leads, because updating is up to DSH. */
import { lookout } from '../../player/post.js';

const NOTES = 'https://github.com/DumiFlex/pixel-mascots/releases/tag/v';
const get = async answer => {
  const a = await answer;
  if (!a.ok) throw new Error(a.error?.message);
  return a.value;
};
/* the newest one that this DSH can install. versions: newest first, as DSH gives them */
export const newestOf = versions => versions.find(v => v.bundle && !v.prerelease && !v.deprecated && !v.incompatible);

export function updates(ctx, store, name) {
  const { pluginManager: npm } = ctx.remote;
  let look = null,
    over = false;
  const page = () => {
    try {
      return ctx.get('pluginNavigation');
    } catch {
      return null;
    }
  };
  (async () => {
    const own = (await get(npm.listBundles({}))).find(b => b.name === name);
    if (over || !own?.version) return;
    store.version = own.version;
    /* put there from a folder or from Git: whoever did that knows how to get a newer one */
    if (own.update === 'registry') {
      store.asks = 'npm';
      look = lookout({
        key: `${name}.newest`,
        version: own.version,
        wanted: () => store.settings.updates,
        async ask() {
          const l = await get(npm.listVersions(name, {}));
          if (l.status !== 'listed') throw new Error(l.reason);
          const v = newestOf(l.versions);
          return v ? { version: v.version } : null;
        },
        tell: x =>
          store.offer(
            x && {
              version: x.version,
              notes: NOTES + x.version,
              ...(page() && {
                update() {
                  store.show(null);
                  page()?.openBundle(name);
                },
              }),
            },
          ),
      });
    }
    store.tell();
  })().catch(() => {}); // an older DSH: nobody asks
  let on = store.settings.updates;
  const away = store.subscribe(() => {
    if (on !== store.settings.updates && (on = store.settings.updates)) look?.look();
  });
  return () => {
    over = true;
    look?.stop();
    away();
    store.offer(null);
  };
}
