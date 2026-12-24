/* Looking at the pointer. Where a mascot looks is worked out here, once per frame from the one place the world knows the
   pointer to be. How it looks is up to its drawing, which gets `gaze`:
     k       0 to 1, how much of it is looking right now
     x, y    where: -1 is far to the left or up, 1 to the right or down, in the drawing before it is mirrored
     qk, qx, qy   the same, quicker, for a part of it that sees everything first
   Rollo only moves his eyes, and those follow all the time. */
import { clamp } from './rules.js';

export const NEAR = 360, // px from it, at normal size: what is further off doesn't matter to it
  FULL = 160; // px: from here on it can't turn any further
/* what a pack may change with `gaze`: how quick it is, how many seconds it takes an interest, whether it turns round for it */
export const TEMPER = { speed: 5, patience: 14, turns: true };
const REST = 25, // seconds it has had enough of it then
  BEHIND = 0.9; // seconds until it turns round to what is behind it, for one that is as quick as most

const ease = (dt, speed) => 1 - Math.exp(-dt * speed);

export class Gaze {
  constructor(temper) {
    this.temper = { ...TEMPER, ...temper };
    this.k = this.qk = this.x = this.y = this.qx = this.qy = 0;
    this.mid = { k: 0, x: 0, y: 0 };
    this.spent = this.rest = this.back = 0;
  }
  /* dx, dy: from its head to the pointer, or null when there is nothing to look at. unit: its size, 1 is normal.
     Gives 1 or -1 when it should turn round to that side, else 0 */
  step(dt, at, unit, dir) {
    const { speed, patience, turns } = this.temper,
      near = at && Math.hypot(at.dx, at.dy) < NEAR * Math.max(1, unit);
    /* it takes an interest for a while, and then it has seen enough */
    if (this.rest > 0) this.rest = Math.max(0, this.rest - dt);
    else if (near) {
      this.spent += dt;
      if (this.spent > patience) [this.rest, this.spent] = [REST, 0];
    } else this.spent = Math.max(0, this.spent - dt / 2);
    const on = near && !this.rest,
      { mid } = this,
      a = ease(dt, speed * 2);
    if (on) {
      const x = clamp(at.dx / FULL, -1, 1),
        y = clamp(at.dy / FULL, -1, 1);
      /* nothing to swing over from when it only just looks up */
      if (this.k < 0.02 && mid.k < 0.02) {
        Object.assign(mid, { x, y });
        Object.assign(this, { x, y, qx: x, qy: y });
      }
      const q = ease(dt, speed * 3);
      this.qx += (x - this.qx) * q;
      this.qy += (y - this.qy) * q;
      mid.x += (x - mid.x) * a;
      mid.y += (y - mid.y) * a;
    }
    this.x += (mid.x - this.x) * a;
    this.y += (mid.y - this.y) * a;
    this.qk += ((on ? 1 : 0) - this.qk) * ease(dt, speed * 3);
    mid.k += ((on ? 1 : 0) - mid.k) * a;
    this.k += (mid.k - this.k) * a;
    /* behind its back: its head goes first, and when it stays there the rest of it follows */
    const side = on && at.dx * dir < -45 * unit;
    this.back = side ? this.back + dt : 0;
    if (!turns || this.back * speed < BEHIND * TEMPER.speed) return 0;
    this.back = 0;
    return -dir;
  }
  /* something else goes on: it isn't looking any more */
  stop() {
    this.k = this.qk = this.mid.k = this.back = 0;
  }
  /* for the drawing; flip: it is shown mirrored */
  view(flip) {
    if (this.k < 0.01 && this.qk < 0.01) return undefined;
    const s = flip ? -1 : 1;
    return { k: this.k, x: this.x * s, y: this.y, qk: this.qk, qx: this.qx * s, qy: this.qy };
  }
}
