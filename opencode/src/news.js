/* Is there a newer version? OpenCode looks once a day by itself, so nobody is asked here: it says so in its list of plugins,
   without saying which one. Shared by the app and the terminal, which have that list in two shapes. */
export const NOTES = 'https://github.com/DumiFlex/pixel-mascots/releases';
/* { version, outdated, target } of these mascots, or null when they come out of a folder: then OpenCode doesn't look */
export function ownEntry(list) {
  for (const q of list || []) {
    const s = q.source?.type ? q.source : { ...q, type: q.source };
    if (s.type === 'package' && /(^|\/)opencode-pixel-mascots(@|$)/.test(s.target || ''))
      return { version: s.version || '', outdated: !!s.outdated && !s.updating, target: s.target };
  }
  return null;
}
/* told to the player: it brings a parcel for it, and the panel has a line */
export function hearNews(store, x) {
  if (x.version) store.version = x.version;
  store.asks = 'OpenCode';
  store.offer(x.outdated ? { key: `after-${x.version || 'this'}`, notes: NOTES } : null);
}
