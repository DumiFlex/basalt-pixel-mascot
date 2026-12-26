/* The mascot on the stage of the panel, alive, in what it wears or is trying on. It needs only the pack.
   play({ pet, wear, colour, cue: [n, animation, options] }) sets it, step(now) gives { pack, px } */
export function createActor(packs, still = () => false) {
  const now = { n: null, id: '', f: 0, opts: {}, pet: '', last: 0, asked: false };
  let props = null,
    px = null;
  const idle = pack => {
    const l = pack.states.idle;
    Object.assign(now, {
      id: Math.random() < 0.7 ? l[0] : l[Math.floor(Math.random() * l.length)],
      f: 0,
      opts: {},
      asked: false,
    });
  };
  const act = (pack, id, opts) => {
    if (!pack.anims[id]) id = pack.states[id]?.[0];
    if (id) Object.assign(now, { id, opts, f: opts.skip ? pack.intro(id) : 0, asked: true, last: 0 });
  };
  return {
    set(p) {
      props = p;
    },
    tap() {
      const pack = packs.find(p => p.id === props?.pet);
      if (pack) act(pack, 'tap', {});
    },
    step(t) {
      const pack = packs.find(p => p.id === props?.pet);
      if (!pack) return null;
      const [n = 0, what, opts] = props.cue || [];
      if (now.pet !== pack.id) {
        now.pet = pack.id;
        now.n ??= n;
        now.last = 0;
        idle(pack);
      }
      if (n !== now.n) {
        now.n = n;
        act(pack, what, opts || {});
      }
      if (px && t - now.last < 1000 / pack.fps(now.id) - 8) return { pack, px };
      now.last = t;
      if (still()) now.f = now.asked ? Math.floor(pack.total(now.id) * 0.55) : 0;
      else if (++now.f >= pack.total(now.id)) idle(pack);
      const { skip, ...look } = now.opts;
      px = pack.draw(now.id, Math.min(now.f, pack.total(now.id) - 1), {
        ...pack.dress(look.wear || props.wear, props.colour),
        ...look,
        lying: skip,
        cycles: 1,
      });
      return { pack, px };
    },
  };
}
