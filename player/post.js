/* A new version of whatever the mascots live in. The host finds out about it and says so with store.offer(); a mascot then
   brings a parcel, once, and whoever unpacks it is shown what is new. The panel has it as well, for as long as it is new. */
import { borrow } from './hands.js';
import { one } from './rules.js';
import { DAY } from './util.js';

const INK = { k: '#5a3a1c', c: '#c98f4e', d: '#a8723a', r: '#e2483f' },
  ROWS = [
    '....rr.rr....',
    '...r..r..r...',
    '....rrrrr....',
    'kkkkkkrkkkkkk',
    'kcccccrccccck',
    'kcccccrccccdk',
    'krrrrrrrrrrrk',
    'kcccccrccccdk',
    'kcccccrccccdk',
    'kcddddrdddddk',
    'kkkkkkkkkkkkk',
  ],
  PICTURE = { w: 13, h: 11, px: ROWS.flatMap(r => [...r].map(c => INK[c] || null)) };
/* it belongs to nobody, and everybody can carry it */
const OFFICE = { id: 'post', thing: () => PICTURE };

const FIRST = 20000, // ms the page is open before anybody brings something
  THERE = 60000, // ms since you last did something here: nobody brings it to an empty room
  AGAIN = 600000, // ms until the next try, when it got lost on the way
  /* ms from one time somebody points at it to the next. After the last one it just lies there: you have seen it by then */
  POINTS = [45000, 180000, 600000, 1800000];

/* is version a later than b? Only what is released counts, so 1.4.0-beta.2 is no later than 1.4.0 */
export function later(a, b) {
  const [x, y] = [a, b].map(v => /^v?(\d+)\.(\d+)\.(\d+)(-)?/.exec(v || ''));
  if (!x || !y || x[4]) return false;
  for (let i = 1; i < 4; i++) if (+x[i] !== +y[i]) return +x[i] > +y[i];
  return !!y[4];
}

/* Asks once a day, and remembers the answer in this browser in between.
     key      where it is remembered        version  the one that runs
     ask()    gives { version, ... } of the newest one, or null
     wanted() whether you want to know      tell(x)  hears what ask() gave when that is later, else null
   Gives { look, stop }. */
export function lookout({ key, version, ask, wanted, tell, wait = 15000 }) {
  let busy = false,
    over = false;
  const kept = () => {
    try {
      return JSON.parse(localStorage.getItem(key)) || {};
    } catch {
      return {};
    }
  };
  const look = async () => {
    if (busy || over || !wanted()) return;
    busy = true;
    let k = kept();
    const age = Date.now() - k.at;
    if (!(age >= 0 && age < (k.failed ? DAY / 24 : DAY))) {
      try {
        k = { at: Date.now(), found: await ask() };
      } catch {
        k = { at: Date.now(), found: k.found, failed: true }; // no connection: what was known before still is
      }
      try {
        localStorage.setItem(key, JSON.stringify(k));
      } catch {
        /* full or blocked: then it is asked again next time */
      }
    }
    busy = false;
    if (!over) tell(later(k.found?.version, version) ? k.found : null);
  };
  const first = setTimeout(look, wait),
    hours = setInterval(look, DAY / 24);
  return {
    look,
    stop() {
      over = true;
      clearTimeout(first);
      clearInterval(hours);
    },
  };
}

const over = ({ pet, run }) => pet.dead || pet.run !== run;
export class Post {
  /* mail: { due() what is new and not unpacked yet, brought(), opened() } from the store */
  constructor(world, mail) {
    this.world = world;
    this.mail = mail;
    this.next = 0;
    this.way = null; // who is on the way with it, and what it was doing then (pet.run)
    this.points = null; // { of, n, at, by } how often somebody has pointed at it, when the next time is, and who did last
    this.opens = null; // the same for who unpacks it
  }
  get thing() {
    const { version } = this.mail.due() || {},
      { t } = this.world;
    return { id: 'parcel', name: version ? t('version', { v: version }) : t('parcelNew'), pic: PICTURE, mail: true };
  }
  /* now and then: is there something to bring, or has it been unpacked in another window? */
  step(t) {
    const w = this.world,
      lies = w.things.mail,
      due = this.mail?.due();
    if (!due) {
      if (lies) w.things.lift(lies, true);
      return;
    }
    /* somebody took it by the collar meanwhile. What is open already is open, so then you see the news */
    if (this.opens && over(this.opens)) {
      if (lies) this.opens = null;
      else return this.show(this.opens.pet);
    }
    if (lies) {
      this.next = t + AGAIN;
      this.way = null;
      this.remind(lies, t);
      return;
    }
    if (this.way) {
      if (!over(this.way)) return;
      this.way = null; // it was called away before it had it in its hands
      this.next = t + AGAIN / 30;
    }
    if (this.opens || t < this.next || t - w.born < FIRST || t - w.touched > THERE || w.calm() || !w.settings.things) return;
    this.bring();
  }
  /* It lies there and nobody has opened it. Now and then somebody goes there, makes it hop and says whose it is; only you
     can open it. Somebody else each time, if there is anybody */
  remind(lies, t) {
    const w = this.world;
    if (this.points?.of !== lies) this.points = { of: lies, n: 0, at: t + POINTS[0], by: lies.pet };
    const { points: q } = this;
    if (t < q.at || this.opens || lies.by || w.still || w.calm() || t - w.touched > THERE) return;
    const l = w.pets.filter(p => w.free(p) && !p.busy && !p.asleep && !p.roof && p.key === lies.surface),
      /* whoever stands beside it already, or two would stand in one place */
      p = l.find(x => Math.abs(x.x - lies.x) < x.half * 3) || one(l.filter(x => x !== q.by)) || l[0];
    if (!p) return;
    q.by = p;
    q.at = t + (POINTS[++q.n] ?? Infinity);
    p.present(lies);
  }
  /* Somebody who has nothing else to do goes and gets it, anybody who can hold it. Gives who that is */
  bring() {
    const w = this.world,
      l = w.pets.filter(p => w.free(p) && !p.busy && !p.asleep && !p.roof),
      p = one(l.filter(q => q.pack.hands)) || one(l);
    if (!p || w.things.mail || !this.mail?.due()) return null;
    this.mail.brought();
    if (w.still) w.things.drop(p, this.thing);
    else {
      p.deliver(this.thing, borrow(p.pack, OFFICE, 'parcel'));
      this.way = { pet: p, run: p.run };
    }
    return p;
  }
  /* A click on it: whoever stands nearest unpacks it, and then you see what is new. Another click, or nobody there to do it,
     and you see it at once */
  open(t) {
    const w = this.world,
      far = p => Math.abs(p.x - t.x) + (p.key === t.surface ? 0 : 1e4),
      p =
        !this.opens && !w.still && w.pets.filter(q => w.free(q, true) && q.key === t.surface).sort((a, b) => far(a) - far(b))[0];
    if (p) {
      p.unwrap(t);
      this.opens = { pet: p, run: p.run };
      return;
    }
    w.things.lift(t, true);
    this.show(this.opens?.pet || t.pet);
  }
  show(p) {
    const w = this.world,
      who = w.pets.includes(p) ? p : w.pets[0];
    this.opens = null;
    this.mail.opened();
    if (who) w.onPanel(who.id, 'care');
  }
  /* thrown away with the other button: it doesn't come again, and the panel still says it */
  toss(t) {
    this.world.things.lift(t, true);
    this.mail.opened();
  }
}
/* what flies out of it */
export const PAPER = ['#ff5f6d', '#ffd34d', '#5fd38a', '#6ea0ff', '#ffffff'];
