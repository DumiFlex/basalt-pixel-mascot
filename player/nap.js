/* While they only stand about, nothing changes between two pictures. A page that says itself when something it is made of
   moves (`naps`, see World) needs no step for every screen frame then: this says how long nothing is due. Anything that glides,
   falls, flies, follows your pointer or belongs to a scene gets every frame, as ever, and World.wake() ends a nap at once. */
const QUIET = 300, // ms without anybody having moved, before the first nap
  SHORT = 20, // ms: less than that isn't worth it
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
    !w.nest?.hop &&
    !(w.nest?.alt > 0) &&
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
