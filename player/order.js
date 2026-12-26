/* Who is drawn in front of whom. Whoever plays in a scene is in front of whoever doesn't, and whoever steals the show is in
   front of the one it steals it from; so is the star of a scene. The rest of the time they stand in the order they came in. */
const BEHIND = 1,
  AMONG = 2,
  TOP = 3;
export { AMONG };

/* the scene for others to look at that it plays in, as its lead or as somebody who takes part */
export const showOf = p => {
  if (p.busy !== 'secret' && p.busy !== 'group') return null;
  const s = p.scene?.open ? p.scene : p.part?.open ? p.part : null;
  return s && !s.crowd?.has(p) ? s : null;
};
export const shows = pets => [...new Set(pets.map(showOf).filter(Boolean))];
/* where each of them belongs right now */
export const wanted = pets => {
  const on = pets.some(showOf);
  return pets.map(p => {
    const s = showOf(p);
    return p.held || (s && (s.thief === p || s.star === p)) ? TOP : s || !on ? AMONG : BEHIND;
  });
};
/* What somebody carries is as far to the front as he is, on top of him: whoever passes in front of him passes in front of it too */
const owners = new WeakMap();
export const carried = (e, p) => {
  if (owners.get(e) !== p) {
    owners.set(e, p);
    p.root.after(e);
  }
  const z = p.tier ?? AMONG;
  if (e.style.zIndex != z) e.style.zIndex = z;
};
const touch = (p, q) =>
  !p.gone && !q.gone && Math.abs(p.x - q.x) < (p.half + q.half) * 1.2 && Math.abs(p.y - q.y) < Math.max(p.high, q.high);

/* What changes now: a scene takes the front at once. Everything else waits until nobody can see it, so two who
   overlap never swap places in front of your eyes. */
export function order(pets) {
  const want = wanted(pets),
    main = p => p.held || showOf(p),
    ahead = (a, i, b, j) => a > b || (a === b && i > j);
  pets.forEach((p, i) => {
    const was = p.tier ?? AMONG,
      to = want[i];
    if (was === to) return;
    const seen = pets.some((q, j) => {
      const at = q.tier ?? AMONG;
      return q !== p && !main(p) && !main(q) && ahead(was, i, at, j) !== ahead(to, i, at, j) && touch(p, q);
    });
    if (seen) return;
    p.tier = to;
    p.root.classList.toggle('pxm-behind', to === BEHIND);
    p.root.classList.toggle('pxm-top', to === TOP);
  });
}
/* how far somebody who plays gets out to either side, a snout or a tail included */
export const wide = p => Math.max(p.half, (p.pack.body.reach || 0) * p.cell);
/* from where to where a scene is played. Whoever is on the way out, or only has a word in it from further off (`apart`), doesn't count */
export const middle = (s, pets) => {
  const l = pets.filter(p => showOf(p) === s && !p.gone && !p.side && p !== s.apart && p.key === s.pet.key),
    u = s.world.unit;
  let a = Infinity,
    b = -Infinity;
  for (const p of l) {
    const r = p === s.pet && p.busy === 'secret' ? Math.max(p.half, (p.pack.W / 2) * p.cell * 0.8) : wide(p) + 2 * u;
    a = Math.min(a, p.x - r);
    b = Math.max(b, p.x + r);
  }
  return [a, b];
};
/* Where somebody who has no part in it goes to be out of the middle: the nearest side with room for it. Nothing when it is
   out of the way already, or when there is no room */
export const outside = (p, [a, b], [x0, x1]) => {
  if (p.x + p.half <= a || p.x - p.half >= b) return undefined;
  const l = [a - p.half - 4, b + p.half + 4].filter(x => x >= x0 && x <= x1);
  return l.sort((x, y) => Math.abs(x - p.x) - Math.abs(y - p.x))[0];
};
