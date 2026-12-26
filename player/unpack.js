/* What is in it comes out: a present gives a snack, an egg one of the little ones, the parcel the news (post.js). It is opened where it lies, so nothing
   it was made of vanishes. The pictures are the pack's own, cut in two for the lid. */
import { ease, hill, lerp } from './util.js';

const LID = 0.42; // how much of a picture is its lid

/* rows a to b of a picture, the other way round when it lay that way */
const part = (pic, a, b, flip) => {
  const px = [];
  for (let y = a; y < b; y++) for (let x = 0; x < pic.w; x++) px.push(pic.px[y * pic.w + (flip ? pic.w - 1 - x : x)]);
  return { w: pic.w, h: b - a, px };
};
/* its colours without the outline, for the scraps that are left of it */
const inks = pic => {
  const n = new Map();
  for (const c of pic.px) if (c) n.set(c, (n.get(c) || 0) + 1);
  const l = [...n].sort((a, b) => b[1] - a[1]).map(x => x[0]);
  return l.length > 2 ? l.filter(c => parseInt(c.slice(1, 3), 16) + parseInt(c.slice(3, 5), 16) > 110).slice(0, 5) : l;
};

/* s: the scene, t: the thing on the ground, ready(): it is open now and counts as used, out({ x, y, dir }): what comes out,
   from the middle of its opening. */
export async function unpack(s, t, ready, out) {
  const p = s.pet,
    u = s.u,
    pic = t.thing.pic || t.pet.pack.thing(t.thing.id),
    cut = Math.max(1, Math.round(pic.h * LID)),
    x = t.x,
    base = s.ground.y + u,
    dir = Math.sign(x - p.x) || 1,
    from = p.x,
    low = part(pic, cut, pic.h, t.flip),
    top = part(pic, 0, cut, t.flip);
  s.world.things.lift(t);
  const box = s.prop(low, x, base),
    lid = s.prop(top, x, base - box.h),
    /* both at once, leaning over by a little: a is in drawn pixels */
    lean = a => {
      box.at(x + a * u * 0.5, base);
      lid.at(x + a * u, base - box.h);
    };
  /* it gives it a push or two, and something in there pushes back */
  s.set(p.idle());
  for (const far of [4, 6]) {
    await s.carry(260, k => {
      p.x = from + dir * far * u * hill(k);
      lean(k > 0.4 ? dir * 2 * hill((k - 0.4) / 0.6) : 0);
    });
    p.x = from;
    lean(0);
    await s.wait(140);
  }
  await s.carry(620, k => lean(k < 1 ? 1.6 * Math.sin(k * 34) * (0.4 + k * 0.6) : 0));
  ready();
  /* the lid goes up and over, and comes down on the far side */
  const y = base - box.h,
    side = dir * (pic.w * 0.5 + 7) * u;
  s.burst(x, y, inks(pic), 10, 26 * u, 2 * u);
  const gone = s.carry(760, k => {
    lid.at(x + side * k, lerp(y, base, k * k) - 34 * u * hill(k));
    lid.el.style.transform += ` rotate(${k < 1 ? dir * k * Math.PI * 2 : 0}rad)`;
  });
  await out({ x, y, dir });
  await gone;
  /* and what is left falls to pieces, bit by bit from the top */
  const scraps = inks(pic);
  for (const [q, at] of [
    [box, x],
    [lid, x + side],
  ])
    for (let i = 0; i < (s.still ? 0 : 10); i++) {
      const up = q.h * (i < 5 ? 0.7 : 0.3),
        far = ((i % 5) - 2 + Math.random() - 0.5) * u;
      s.bit(at + ((i % 5) - 2) * pic.w * 0.2 * u, base - up, {
        color: scraps[i % scraps.length],
        size: 2 * u,
        to: [
          [far * 5, -(4 + Math.random() * 9) * u],
          [far * 8, up - u],
          [far * 8, up - u, 0],
        ],
        ms: 700 + Math.random() * 500,
      });
    }
  box.away(0);
  lid.away(0);
}

/* the snack jumps over to it, and goes where it keeps them */
export function pocket(s, food, { x, y }) {
  const p = s.pet,
    pic = p.pack.thing(food.id),
    q = s.prop(pic, x, y);
  p.dir = Math.sign(x - p.x) || p.dir;
  return s
    .carry(620, k => {
      const e = ease(k),
        high = p.y - p.pack.body.h * p.cell * 0.3;
      q.at(lerp(x, p.x, e), lerp(y, high, e) - 30 * s.u * hill(k));
      if (k > 0.6) q.el.classList.add('pxm-back'); // behind its back
    })
    .then(() => q.away(0));
}

/* one of the little ones hops out, no bigger than what it was in, and stands there in full size */
export async function hatch(s, { x, y }) {
  const l = s.world.crew.friend(s.pet, x),
    up = s.ground.y - y;
  l.sink = 0;
  l.lift = up;
  l.size = 0.3;
  l.set('happy');
  await s._(
    l.over(620, k => {
      l.size = lerp(0.3, 1, ease(Math.min(1, k * 1.5)));
      l.lift = up * (1 - k * k) + 26 * s.u * hill(k);
    }),
  );
  l.below = false; // it goes the way they all go
  l.set('resting');
  return l;
}
