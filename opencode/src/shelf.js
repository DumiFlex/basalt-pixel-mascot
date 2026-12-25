/* The pictures of the app. They come from the server as PNGs, each with a name or a number, and the app decodes them on the
   side. Only so many stay decoded; one that is needed again is decoded again. */
const ROOM = 48e6, // bytes of decoded pictures at most
  FAR = 90, // whoever is that much further on didn't walk there
  LINE = 6, // pictures on their way at most
  WARM = 45, // ms until a picture is on the screen after it was asked for the first time
  COLD = 100, // and when it wasn't drawn for so long that starts anew, for then it may be gone from there again
  CLEAR = 0.01; // so clear that nobody sees it, and still it is painted
/* While somebody moves the mouse or types, the app fades in and out whatever comes, goes or changes how clear it is. Seen
   twenty times a second that makes everybody see-through. So nothing of ours fades, and a picture that takes over is a new
   thing to the app instead of one that gets clearer */
export const AT_ONCE = { enter: 'none', exit: 'none' };
export const nameOf = (image, seen) => (seen === 1 ? `${image}` : `${image} on its way`);
export function createShelf(Images, now = Date.now) {
  const files = new Map(), // name -> [w, h, png as text], w and h in pixels
    there = new Map(), // name -> { id, size, ready }, the one that was shown last at the end
    lines = new Map(); // who -> the picture it shows and those on their way, as [name, place, whether it was seen]
  let used = 0,
    waiting = false; // a picture is about to take over
  const drop = name => {
    const p = there.get(name);
    if (!p) return;
    Images.Release(p.id);
    used -= p.size;
    there.delete(name);
  };
  const get = name => {
    let p = there.get(name);
    if (p) there.delete(name);
    else {
      const file = files.get(name);
      if (!file) return null;
      const id = Images.FromEncoded(Uint8Array.fromBase64(file[2]));
      if (id == null) return null;
      p = { id, size: file[0] * file[1] * 4, ready: false, from: 0, at: 0, times: 0 };
      used += p.size;
    }
    there.set(name, p);
    /* the app may put a picture away and decode it anew, so ask every time */
    const { status } = Images.State(p.id);
    p.ready = status === 'loaded';
    p.failed = status === 'failed';
    return p;
  };
  /* A picture that is decoded still isn't there when it is drawn for the first time: the app leaves it out for a frame. So it
     is drawn where nobody sees it before it counts */
  const warm = (p, waited) => {
    const t = now();
    if (!p.ready || (!waited && t - p.at > COLD)) Object.assign(p, { from: t, times: 0 });
    p.at = t;
    return p.ready && ++p.times > 2 && t - p.from >= WARM;
  };
  /* a picture that was at one place, with its feet at another */
  const stand = (was, to, carried) => {
    if (was === to || !was || !(to?.length > 3)) return was; // of new clothes nobody may know the size yet
    const x = to[0] + (to[2] - was[2]) / 2,
      y = to[1] + to[3] - was[3];
    return carried || Math.hypot(x - was[0], y - was[1]) < FAR ? [x, y, ...was.slice(2)] : was;
  };
  return {
    take(l) {
      for (const n in l) files.set(n, l[n]);
    },
    /* the server won't ask for these anymore */
    lose: l => l.forEach(n => files.delete(String(n))),
    has: name => files.has(name) || there.has(name),
    /* the image, or null while it isn't here */
    still(name) {
      const p = get(name);
      return p?.ready ? p.id : null;
    },
    /* Who shows picture n now, at that place: gives what to draw, as [image, place, opacity]. While n is on its way, the one
       before is shown in its place (feet on feet), so nobody waits for a picture to get on, and n lies over it, unseen. When the next one is wanted before n is there, both are on their
       way, so quick ones follow each other just as quickly */
    show(who, n, place, carried) {
      n = String(n);
      const l = lines.get(who) || [];
      lines.set(who, l);
      let fresh = null; // nobody waited for this one yet, the others are drawn since they came
      if (l.at(-1)?.[0] === n) l.at(-1)[1] = place;
      else l.push((fresh = [n, place]));
      /* One that never comes holds nobody up. Of too many the newest but one goes: those that wait longest are nearly there, and
         without them nothing would ever arrive while loading is slow */
      for (let j = l.length - 2; j > 0; j--) if (!get(l[j][0]) || there.get(l[j][0]).failed) l.splice(j, 1);
      if (l.length > LINE) l.splice(-2, 1);
      const seen = l.map(q => get(q[0]));
      let i = l.length - 1;
      const done = seen.map((p, j) => !!p && warm(p, l[j] !== fresh));
      while (i > 0 && !done[i]) i--;
      l.splice(0, i);
      if (done[i]) l[0][2] = true; // it was on the screen
      if (l.length > 1 || !done[i]) waiting = true;
      return l
        .map(([, was, shown], j) => {
          const p = seen[i + j],
            at = stand(was, place, carried);
          return p && [p.id, at, j === 0 && shown && p.ready ? 1 : CLEAR];
        })
        .filter(Boolean);
    },
    /* whether to draw again although nothing else is new */
    waits() {
      const is = waiting;
      waiting = false;
      return is;
    },
    tidy() {
      for (const name of [...there.keys()]) {
        if (used < ROOM) break;
        drop(name);
      }
    },
    /* the server counts anew. What is decoded stays, so nothing blinks */
    forget: () => files.clear(),
    clear() {
      files.clear();
      lines.clear();
      for (const name of [...there.keys()]) drop(name);
    },
  };
}
