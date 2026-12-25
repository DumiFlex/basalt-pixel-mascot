/* The side panel of the app slides in and out, and the page and the message box give way with it. The app says at once how wide
   the panel will be, but not how far it is. So this is the spring it goes by, and where everybody is meanwhile. */
const TIME = 0.3, // the spring of the app: about so many seconds, without a bounce
  REST = 600; // ms after which nobody sees it move any more

export function createSlide(now = Date.now) {
  let way = null;
  const spot = () => {
    if (now() - way.since > 2 * REST) return way.to;
    const t = ((now() - way.since) / 1000) * ((2 * Math.PI) / TIME);
    return way.to + (way.from - way.to) * (1 + t) * Math.exp(-t);
  };
  return {
    /* how wide the panel is now, when it is to be that wide. It only slides while the rest is `like` before: in another session
       or another window it is there at once */
    to(wide, like, still) {
      if (way?.like !== like || still) way = { from: wide, to: wide, like, since: -Infinity };
      else if (way.to !== wide) way = { from: spot(), to: wide, like, since: now() };
      return spot();
    },
    get on() {
      return !!way && now() - way.since < REST;
    },
  };
}

/* Something that wide at x on a page like `was` is where on one like `is`? Both are { left, right, w }: the ends of the message
   box and of all there is. Whoever is on the message box stays at the same part of it, and so do those in the room on either
   side, as in the server. Gives a share of the width of the message box, and how many points from there */
export function ride(was, is, x, wide) {
  const c = x + wide / 2;
  if (c <= was.left) return [0, (was.left ? c / was.left - 1 : 0) * is.left - wide / 2];
  if (c < was.right) return [(c - was.left) / (was.right - was.left), -wide / 2];
  const room = was.w - was.right;
  return [1, (room ? (c - was.right) / room : 0) * (is.w - is.right) - wide / 2];
}
