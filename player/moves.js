/* A drawing that is moved instead of drawn anew: hopping, nodding, falling over. For what has no drawing of its own. */
import { hill } from './util.js';

const TAU = Math.PI * 2;
export const MOVE_FPS = 20,
  MOVE_FRAMES = 28;
/* t goes from 0 to 1. up, side: moved by so many pixels; sx, sy: wider, taller; turn: round its feet; spin: round its middle */
export const MOVES = {
  hop: t => ({ up: 9 * Math.abs(Math.sin(t * TAU)), sy: 1 + 0.07 * Math.cos(t * TAU * 2), sx: 1 - 0.05 * Math.cos(t * TAU * 2) }),
  nod: t => ({ turn: 0.075 * Math.sin(t * TAU) }),
  shake: t => ({ side: Math.round(1.4 * Math.sin(t * TAU * 6)) }),
  squash: t => ({ sy: 1 - 0.24 * hill(t) * Math.cos(t * 6), sx: 1 + 0.15 * hill(t) * Math.cos(t * 6) }),
  droop: t => ({ sy: 1 - 0.15 * Math.sin(Math.min(1, t * 1.4) * Math.PI), turn: 0.05 * hill(t) }),
  fall: t => ({ turn: (TAU / 4) * Math.min(1, t * 2.2) ** 2 }),
  getup: t => ({ turn: (TAU / 4) * (1 - Math.min(1, t * 1.5)) ** 1.5 }),
  grow: t => ({ sx: 1 + 0.16 * hill(t), sy: 1 + 0.16 * hill(t) }),
  lean: t => ({ turn: 0.2 * hill(t) }),
  spin: t => ({ spin: TAU * t * t * (3 - 2 * t), up: 14 * hill(t) }),
  duck: t => ({ sy: 1 - 0.68 * Math.min(1, t * 5, (1 - t) * 5), sx: 1 + 0.16 * Math.min(1, t * 5, (1 - t) * 5) }),
  doze: t => ({ sy: 0.93 + 0.03 * Math.sin(t * TAU), sx: 1.03 - 0.015 * Math.sin(t * TAU) }),
  munch: t => ({ sy: 1 - 0.07 * Math.abs(Math.sin(t * TAU * 2)), sx: 1 + 0.04 * Math.abs(Math.sin(t * TAU * 2)) }),
};
/* Gives the function that moves a picture: every point looks up where it came from. fx, fy: where it stands on a canvas of
   W by H, bw, bh: how large it is, faces: which way it looks in the drawing */
export const mover =
  ({ W, H, fx, fy, faces, bw, bh }) =>
  (src, { up = 0, side = 0, sx = 1, sy = 1, turn = 0, spin = 0 }) => {
    const out = new Array(W * H).fill(null),
      a = -(turn + spin) * faces,
      c = Math.cos(a),
      s = Math.sin(a),
      /* round its middle for a somersault; lying down it rests on its side and not in the ground */
      cy = spin ? bh / 2 : 0,
      lift = up + Math.abs(Math.sin(turn)) * bw * 0.42;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const p = x + 0.5 - fx - side,
          q = y + 0.5 - fy + lift + cy,
          u = Math.floor((p * c - q * s) / sx + fx),
          v = Math.floor((p * s + q * c - cy) / sy + fy);
        if (u >= 0 && v >= 0 && u < W && v < H) out[y * W + x] = src[v * W + u];
      }
    }
    return out;
  };
