/* The front page: a house with somebody in each room. Everything is drawn in the pixels the mascots are drawn in, and each
   of those is a whole number of pixels of the screen. */
import { createMascots, css, packs } from '../dist/pixel-mascots.mjs';
import { ROOM, room, workshop } from './rooms.js?v=131';
import { OVER, SHOP, cloud, earth, kerb, outside, plan, roof, shop, street, walls } from './outside.js?v=131';
import { hash } from './pixels.js?v=131';

const $ = id => document.getElementById(id),
  all = q => [...document.querySelectorAll(q)],
  main = document.querySelector('main'),
  root = document.documentElement;
document.head.append(Object.assign(document.createElement('style'), { textContent: css }));

/* ---- how large a pixel is, and how many rooms go beside each other ---- */
let u = 2,
  cols = 0,
  seen = '';
const worlds = new Map();
function measure() {
  const dpr = devicePixelRatio || 1,
    wide = main.clientWidth * dpr,
    fit = (c, spare) => Math.max(1, Math.floor(wide / (plan(c).w + spare))) / dpr,
    four = fit(4, OVER * 2 + 4);
  cols = four >= 1.3 ? 4 : 2;
  u = cols === 4 ? Math.min(four, 3) : Math.min(fit(2, 4), Math.floor(2.5 * dpr) / dpr);
}
const put = (canvas, picture) => {
  picture.onto(canvas);
  canvas.style.width = `${picture.w * u}px`;
  canvas.style.height = `${picture.h * u}px`;
  return picture;
};
const once = new Map(),
  kept = (key, make) => once.get(key) || (once.set(key, make()), once.get(key));

function draw() {
  measure();
  const f = plan(cols),
    dpr = devicePixelRatio || 1,
    left = Math.round(((main.clientWidth - f.w * u) / 2) * dpr) / dpr;
  root.style.setProperty('--u', `${u}px`);
  root.style.setProperty('--wide', `${f.w * u}px`);
  root.style.setProperty('--left', `${left}px`);
  document.body.dataset.cols = cols;
  const key = [cols, u].join();
  if (key !== seen) {
    seen = key;
    const top = put(
      $('roof'),
      kept(`roof${cols}`, () => roof(cols)),
    );
    $('smoke').style.left = `${(top.smoke.x - OVER) * u}px`;
    put(
      $('walls'),
      kept(`walls${cols}`, () => walls(cols)),
    );
    $('rooms').style.height = `${f.h * u}px`;
    all('.room').forEach((e, i) => {
      const { x, y } = f.at(i);
      Object.assign(e.style, { left: `${x * u}px`, top: `${y * u}px`, width: `${ROOM.w * u}px`, height: `${ROOM.h * u}px` });
      put(
        e.querySelector('canvas'),
        kept(e.dataset.id, () => room(e.dataset.id)),
      );
    });
    all('.shop').forEach(e =>
      put(
        e.querySelector('canvas'),
        kept(e.dataset.id, () => shop(e.dataset.id, e.dataset.colour)),
      ),
    );
    put($('workshop'), kept('workshop', workshop));
    all('.cloud').forEach((e, i) => put(e, cloud(i * 7 + 1)));
    const soil = kept('earth', () => earth().onto(document.createElement('canvas')).toDataURL());
    root.style.setProperty('--earth', `url(${soil})`);
    for (const w of worlds.values()) if (w.world) w.world.unit = u;
  }
  /* what depends on how long the words are */
  const from = main.getBoundingClientRect().top,
    at = e => e.getBoundingClientRect(),
    wall = at($('street')),
    shops = at($('shops')),
    foot = cols === 4 ? at(document.querySelector('.shop canvas')).bottom : shops.bottom,
    ground = foot - from,
    wide = Math.ceil(main.clientWidth / u);
  const size = [wide, Math.round(ground / u), Math.round((foot - wall.top) / u)].join();
  if (draw.size === size + key) return;
  draw.size = size + key;
  put($('front'), street(f.w, Math.round((foot - wall.top) / u)));
  put($('sky'), outside(wide, Math.round(ground / u), (left + (f.w * u) / 2) / u, f.w / 2));
  put($('kerb'), kerb(wide));
  $('pave').style.top = `${ground}px`;
  $('pave').style.height = `${at($('street')).bottom - foot}px`;
}
draw();
new ResizeObserver(draw).observe(main);
document.fonts?.ready.then(draw);

/* ---- somebody in each room ---- */
const FIRST = {
    cobble: 'marshmallow',
    rollo: 'tap-blep',
    bruno: 'bath',
    gus: 'honk',
    moby: 'spout',
    brick: 'click',
    nimbo: 'wave',
    nook: 'wave',
  },
  pets = () => [...worlds.values()].map(w => w.world?.pets[0]).filter(Boolean);
function moveIn(e) {
  const id = e.dataset.id,
    floor = e.querySelector('.floor');
  const mascots = createMascots({
    packs: packs.filter(p => p.id === id),
    cast: packs,
    key: `pixel-mascots-house-${id}`,
    defaults: {
      pets: [id],
      places: ['room'],
      side: 'middle',
      wander: 'some',
      surprises: 'sometimes',
      season: false,
      snacks: false,
      unlocked: true,
      things: 1,
    },
    places: [{ id: 'room', elements: () => [floor] }],
    t: (key, v = {}) =>
      ({ found: `You found a secret: ${v.name}`, badge: `Achievement: ${v.name}`, ball: 'A ball. Throw it', open: v.name })[
        key
      ] || '',
  });
  /* a setting that changes measures them again, and they have the size of the house */
  mascots.subscribe(() => mascots.world && (mascots.world.unit = u));
  return mascots;
}
const doors = new IntersectionObserver(
  l => {
    for (const { target: e, isIntersecting } of l) {
      const id = e.dataset.id;
      let w = worlds.get(id);
      if (isIntersecting && !w?.stop) {
        const fresh = !w;
        if (fresh) worlds.set(id, (w = moveIn(e)));
        w.stop = w.mount(e.querySelector('.layer'));
        w.world.unit = u;
        const p = w.world.pets[0];
        if (fresh && p.pack.anims[FIRST[id]]) p.go(() => p.play(FIRST[id]));
      } else if (!isIntersecting && w?.stop) {
        w.stop();
        w.stop = null;
      }
    }
  },
  { rootMargin: '60px' },
);
all('.room').forEach(e => doors.observe(e));

$('bell').onclick = () => {
  const l = pets();
  if (!l.length || $('house').getBoundingClientRect().top > innerHeight * 0.7) $('house').scrollIntoView({ block: 'start' });
  l.forEach((p, i) => setTimeout(() => (p.dead ? null : p.go(() => p.act('hello'))), 120 + hash(i) * 500));
};
window.house = { pets, worlds };
