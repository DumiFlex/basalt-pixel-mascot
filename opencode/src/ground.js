/* Where the mascots can stand in the terminal. OpenCode doesn't say where its things are, but what it draws is a tree of
   boxes that know their place, and something of ours stands in it (terminal.js). Everything here is in cells. */

const solid = b => {
  const c = b.backgroundColor?.toInts?.();
  return !!c && c[3] > 250;
};
/* the first box in it that has a colour of its own: a message of yours, or what a tool shows */
const card = (b, deep = 3) => {
  if (b.visible === false) return null;
  if (solid(b)) return b;
  if (deep) for (const c of b.getChildren?.() || []) return card(c, deep - 1);
  return null;
};

/* the part of the screen they live on: everything under the tabs */
export function pageOf(host, w, h) {
  for (let b = host.parent; b; b = b.parent)
    if (b.x === 0 && b.width === w && b.height >= h - 3) return { x: 0, y: Math.max(0, b.y), w, h: Math.min(b.height, h - b.y) };
  return { x: 0, y: 0, w, h };
}
/* The list of messages that belongs to the message box our host stands on: { list, cards } */
export function messagesOf(host) {
  const find = (b, deep) => {
    if (b === host || b.visible === false) return null;
    const l = b.getChildren?.() || [];
    if (l.some(c => /^msg_/.test(c.id))) return b;
    for (const c of deep ? l : []) {
      const it = find(c, deep - 1);
      if (it) return it;
    }
    return null;
  };
  for (let b = host.parent, n = 0; b && n < 8; b = b.parent, n++) {
    const inner = find(b, 4);
    if (!inner) continue;
    /* what scrolls is the box around the long one */
    let list = inner;
    while (list.parent && list.parent !== b && list.parent.height !== list.height && list.overflow !== 'hidden')
      list = list.parent;
    return {
      list,
      cards: inner
        .getChildren()
        .map(c => /^msg_/.test(c.id) && card(c))
        .filter(Boolean),
    };
  }
  return { list: null, cards: [] };
}
/* the sidebar around something in it */
export function sidebarOf(host) {
  for (let b = host.parent, n = 0; b && n < 8; b = b.parent, n++) if (solid(b) && b.height > 8) return b;
  return null;
}

/* where what comes after our host begins. There is a row between them, and nobody stands on air */
export function under(host) {
  let own = host;
  while (own.parent && own.parent.height === 0) own = own.parent;
  const l = own.parent?.getChildren?.() || [];
  const next = l.slice(l.indexOf(own) + 1).find(b => b.visible !== false && b.height > 0);
  return next ? next.y : host.y;
}

/* What the player asks its places for: elements that say where they are. rect() gives { x, y, w, h } in cells, or null while
   there is nothing. size: how many pixels a cell has, edge: so many cells at the edges of the page nobody stands on, or a
   tail would end there */
export function createGround({ size, page, edge = 0 }) {
  const kept = new WeakMap();
  const element = rect => ({
    get pad() {
      const r = rect(),
        p = page();
      return r && [r.x - p.x, p.x + p.w - r.x - r.w].map(free => Math.max(0, edge - free) * size()[0]);
    },
    get isConnected() {
      return !!rect();
    },
    contains: () => false,
    getBoundingClientRect() {
      const [cw, ch] = size(),
        r = rect(),
        p = page(),
        [left, top] = [(r.x - p.x) * cw, (r.y - p.y) * ch];
      return { left, top, right: left + r.w * cw, bottom: top + r.h * ch, width: r.w * cw, height: r.h * ch };
    },
  });
  return {
    element,
    /* always the same one for the same box, so they know it again when it moved */
    of(b) {
      if (!kept.has(b))
        kept.set(
          b,
          element(() => (b.isDestroyed ? null : { x: b.x, y: b.y, w: b.width, h: b.height })),
        );
      return kept.get(b);
    },
  };
}

/* How deep the ground is, in cells, from left to right: { x, y, w } each. That is the message box, the last lines of the
   sidebar, and beside a box that isn't as wide as the screen the bottom of it. least: nobody fits on less */
export function depths(page, box, foot, least) {
  const end = foot ? foot.x : page.x + page.w,
    low = page.y + page.h,
    [a, b] = [box.x - page.x < least ? page.x : box.x, end - box.x - box.w < least ? end : box.x + box.w];
  return [
    { x: page.x, y: low, w: a - page.x },
    { x: a, y: box.y, w: b - a },
    { x: b, y: low, w: end - b },
    ...(foot ? [{ x: end, y: foot.y, w: page.x + page.w - end }] : []),
  ].filter(q => q.w > 0);
}
