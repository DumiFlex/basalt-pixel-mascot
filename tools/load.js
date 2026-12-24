/* One way to ask any mascot for its drawings, for the tools next to this file. */
const path = require('path');
module.exports = name => {
  const m = require(
    path.isAbsolute(name) || name.startsWith('.') ? path.resolve(name) : path.join(__dirname, '../mascots', name, 'art.js'),
  );
  const own = !!m.A,
    info = own ? m.A : m.anims; // Cobble's file hands out its own list, a wrapped one hands out `anims`
  // all of its names: Cobble hides the ones that are the same without the crew
  return {
    W: m.W,
    H: m.H,
    ids: Object.getOwnPropertyNames(info),
    once: id => !!info[id].once,
    total: id => m.total(id),
    fps: id => (m.fpsOf || m.fps)(id),
    props: id => (own ? !!info[id].item : m.intro(id) > 0), // gets something out first and puts it away after
    draw: (id, f, o = {}) =>
      m.draw(
        id,
        f,
        own
          ? { alone: 1, steady: !info[id].once, item: info[id].speed ? 'gift' : undefined, ...o }
          : { hat: !o.outfit || o.outfit === 'plain' ? '' : o.outfit, item: info[id].group === 'eat' ? undefined : 'mug', ...o },
      ),
  };
};
