/* While they only stand about, nothing changes between two pictures, so no step is taken for every screen frame then: this says
   how long nothing is due. Anything that glides, falls, flies, follows your pointer or belongs to a scene gets every frame, as
   ever, and World.wake() ends a nap at once. A page tells by itself when what they stand on may move (`listen`). A host that
   knows better says so with `naps`, see World. */
const QUIET = 300, // ms without anybody having moved, before the first nap
  SHORT = 12, // ms: less than that isn't worth it
  LONG = 100; // and this is the longest

const asleep = p =>
  !p.moves.length &&
  !p.held &&
  !p.air &&
  !p.scene &&
  !p.shake &&
  !p.side &&
  !p.leaving &&
  !(p.part && p.part.open) &&
  p.busy !== 'group' &&
  !(p.gaze && (p.gaze.k > 0.001 || p.gaze.qk > 0.001 || p.gaze.mid.k > 0.001 || p.gaze.back));
export function calm(w, t) {
  return (
    t - w.stirred > QUIET &&
    !w.parting.size &&
    !w.littles.size &&
    !w.toy &&
    !w.water &&
    !w.tag.on &&
    !w.together.dangers.size &&
    !w.together.ice.list.size &&
    w.things.all.every(q => !q.by && !q.vx && !(q.alt > 0)) &&
    w.pets.every(asleep)
  );
}
/* ms until the next picture of anybody, or 0 for no nap. Whoever has the same pace changes at the same moment: the first
   picture stays a blink longer for that, and from then on they all come exactly when they are due */
export function nap(w, t) {
  if (!calm(w, t)) return 0;
  let next = t + LONG;
  for (const { player: q } of w.pets) {
    const each = 1000 / (q.pack.fps(q.id) * q.rate),
      due = q.t0 + (q.f + 1) * each,
      on = Math.ceil(due / each - 0.01) * each;
    if (on - due > 1) q.t0 += on - due;
    next = Math.min(next, q.redraw ? t : Math.max(due, on));
  }
  return next - t > SHORT ? next - t : 0;
}

/* Whatever can move the page under them: then they get every frame again, for a moment at least. What none of this notices is
   seen with the next picture, a tenth of a second later at most. see(elements) says what they stand on now */
export function listen(world) {
  if (typeof ResizeObserver === 'undefined') return null;
  const stir = () => {
      world.stirred = performance.now();
      world.wake();
    },
    foreign = e => {
      if (!world.layer.contains(e.target)) stir();
    },
    dragged = e => {
      if (e.buttons) stir();
    },
    known = new Set(), // an observer reports everything once when it starts
    sizes = new ResizeObserver(l => {
      let news = false;
      for (const { target } of l)
        if (known.has(target)) news = true;
        else known.add(target);
      if (!news) return;
      if (world.dozed) world.step(performance.now()); // still in time for the same picture of the screen
      stir();
    }),
    on = [
      ['scroll', stir],
      ['resize', stir],
      ['transitionrun', foreign],
      ['animationstart', foreign],
      ['pointermove', dragged],
    ],
    how = { passive: true, capture: true };
  for (const [name, fn] of on) addEventListener(name, fn, how);
  let seen = new Set();
  return {
    see(elements) {
      const now = new Set(elements.filter(e => e instanceof Element)); // a host may give a place without one
      for (const e of seen)
        if (!now.has(e)) {
          sizes.unobserve(e);
          known.delete(e);
        }
      for (const e of now) if (!seen.has(e)) sizes.observe(e);
      seen = now;
    },
    stop() {
      for (const [name, fn] of on) removeEventListener(name, fn, how);
      sizes.disconnect();
    },
  };
}
