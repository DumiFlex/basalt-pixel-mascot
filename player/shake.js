/* You hold it and shake it: back and forth, fast. What comes of that is in the pack:
     shake: { bits: [colours] or dress => [colours], flicker: true, out: [ids of its things], from: 'mouth', after: ['grumpy'] }
   bits are the crumbs that fly off, flicker changes its colour at every turn, out is what may fall out of it, and after is
   what it does once the world stands still again. The states `shaken` (in the air) and `woozy` (afterwards) are optional. */
import { NEVER, now } from './util.js';
import { one } from './rules.js';
import { Scene } from './scene.js';

const SWING = 14, // this far back, in pixels of the page, is a change of direction
  QUICK = 330, // and it has to come this soon after the one before
  STARTS = 3,
  DIZZY = 7, // so many turns make it dizzy
  LOOSE = [9, 24]; // at these turns something may fall out
const rnd = (a, b) => a + Math.random() * (b - a);

export class Shake {
  constructor(pet) {
    this.pet = pet;
    this.row = 0; // turns without a pause
    this.n = 0; // turns while it was really shaken
    this.on = false;
    this.last = 0;
  }
  /* where the hand is now */
  move(x, y) {
    const p = (this.far ||= { x, y }),
      d = [x - p.x, y - p.y],
      long = Math.hypot(...d);
    if (long < (this.way ? 6 : SWING)) return;
    const to = [d[0] / long, d[1] / long],
      along = this.way ? to[0] * this.way[0] + to[1] * this.way[1] : 1;
    if (along > -0.4)
      this.far = { x, y }; // on, or around a bend
    else if (long > SWING) {
      this.far = { x, y };
      this.turn();
    } else return;
    this.way = to;
  }
  turn() {
    const t = now();
    this.row = t - this.last < QUICK ? this.row + 1 : 1;
    this.last = t;
    if (this.row < STARTS) return;
    const { pet } = this,
      how = pet.pack.shake || {};
    this.n++;
    if (!this.on) {
      this.on = true;
      pet.loop(pet.pick(pet.has('shaken') ? 'shaken' : 'drag'), pet.has('shaken') ? {} : { rate: 1.8 });
      if (this.n === 1) {
        this.loot = pet.world.lucky(1 / 8) ? 'coin' : '';
        pet.world.count(pet, 'shaken');
        pet.world.together.gape(pet);
      }
    }
    if (how.flicker && pet.pack.colours.length > 1) {
      this.colour = one(pet.pack.colours.filter(c => c.id !== this.colour)).id;
      pet.player.dress = pet.pack.dress(pet.wears, this.colour);
      pet.player.redraw = true;
    }
    if (how.bits) this.crumbs(typeof how.bits === 'function' ? how.bits(pet.player.dress) : how.bits, how.from);
    if (LOOSE.includes(this.n)) this.spill(how);
  }
  /* the pause after the last turn */
  step() {
    if (this.on && now() - this.last > QUICK) {
      this.on = false;
      this.calm();
      this.pet.loop(this.pet.pick('drag'));
    }
  }
  /* its own colour again */
  calm() {
    if (!this.colour) return;
    this.colour = '';
    this.pet.player.dress = this.pet.pack.dress(this.pet.wears, this.pet.colour);
    this.pet.player.redraw = true;
  }
  get dizzy() {
    return this.n >= DIZZY;
  }
  /* a point on its body, or its mouth */
  spot(from) {
    const p = this.pet,
      { mouth, feet, body } = p.pack;
    if (from === 'mouth' && mouth)
      return [p.x + (mouth[0] - feet.x) * p.cell * (p.mirrored ? -1 : 1), p.y - (feet.y - mouth[1]) * p.cell];
    return [p.x + rnd(-0.4, 0.4) * body.w * p.cell, p.y - rnd(0.2, 0.8) * body.h * p.cell];
  }
  crumbs(colours, from) {
    const stage = this.pet.scene,
      u = this.pet.world.unit;
    if (!stage) return;
    for (let i = 0; i < 3; i++) {
      const side = rnd(-1, 1) * 26 * u;
      stage.bit(...this.spot(from), {
        color: one(colours),
        size: Math.round(rnd(1, 2.4)) * u,
        to: [
          [side * 0.6, -rnd(4, 14) * u],
          [side, rnd(8, 20) * u],
          [side * 1.2, rnd(50, 80) * u, 0],
        ],
        ms: rnd(500, 800),
      });
    }
  }
  /* something it had in there. It lands on whatever is below */
  spill({ out, from }) {
    const p = this.pet,
      w = p.world,
      [x, y] = this.spot(from),
      s = w
        .standing(p)
        .filter(q => !q.hang && x >= q.x0 && x <= q.x1 && q.y >= p.y - 4)
        .sort((a, b) => a.y - b.y)[0];
    if (!s) return;
    const fall = { on: s.key, x, alt: w.still ? 0 : Math.max(1, s.y - y) };
    let t;
    if (this.loot === 'coin') {
      this.loot = '';
      w.save.purse.found++;
      w.store();
      w.count(p, 'coin');
      t = w.things.coin(p, x, fall);
    } else {
      const l = p.pack.things.filter(q => (out ? out.includes(q.id) : true));
      if (!w.settings.things || !l.length || (!out && this.n > LOOSE[0])) return;
      t = w.things.drop(p, one(l), fall);
    }
    if (!w.still) [t.v, t.vx] = [-260, rnd(-90, 90)];
  }
  /* back on its feet, and the feet don't know which way is down */
  async after() {
    const p = this.pet,
      how = p.pack.shake || {};
    await p.act(p.has('woozy') ? 'woozy' : 'failed');
    if (how.after) await p.play(one(how.after));
  }
}
/* what the hand does while it holds one */
export const hold = async pet => {
  pet.scene = new Scene(pet);
  await NEVER;
};
