/* The desktop as the player sees it: an element for every edge somebody can stand on or hang from, moved along with the
   real windows. Positions come from the main process, in pixels of the layer. */
export function createDesk({ layer, marks }) {
  const lines = new Map(), // key: { el, kind, ...edge }
    byEl = new WeakMap();
  let desk = null,
    panel = null; // where the panel is: nobody stands behind it
  const line = (key, kind, e) => {
    let l = lines.get(key);
    if (!l) {
      l = { key, kind, el: marks.appendChild(document.createElement('i')), vx: 0, vy: 0, at: 0, born: performance.now() };
      lines.set(key, l);
      byEl.set(l.el, l);
    }
    const t = performance.now(),
      dt = Math.max(8, t - l.at) / 1000;
    if (l.y !== undefined) {
      /* How fast it goes, over the last few looks: all of the window, the part you see changes when it slides behind
         another. One that got another size doesn't move */
      const [a, b] = e.all || [e.x0, e.x1],
        [c, d] = l.all || [l.x0, l.x1],
        fresh = t - l.at < 200,
        vx = fresh && Math.abs(b - a - (d - c)) < 2 ? (a - c) / dt : 0,
        vy = fresh ? (e.y - l.y) / dt : 0;
      l.vx += (vx - l.vx) * 0.5;
      l.vy += (vy - l.vy) * 0.5;
      l.moved = a !== c || e.y !== l.y;
    }
    Object.assign(l, e, { at: t });
    Object.assign(l.el.style, { left: `${e.x0}px`, top: `${e.y}px`, width: `${e.x1 - e.x0}px` });
    return key;
  };
  const of = kind => [...lines.values()].filter(l => l.kind === kind).map(l => l.el);
  /* all of it, with the part something lies in front of */
  const whole = e => {
    const l = byEl.get(e),
      { left } = layer.getBoundingClientRect();
    return { x0: l.all[0] + left, x1: l.all[1] + left };
  };
  return {
    get now() {
      return desk;
    },
    /* gives the edges that moved, and the windows that weren't there before */
    take(d) {
      const first = !desk,
        wins = new Set((desk?.edges || []).map(e => e.win));
      desk = d;
      const [x, y] = d.at || [0, 0];
      for (const e of [layer, marks])
        Object.assign(e.style, { left: `${-x}px`, top: `${-y}px`, width: `${d.w}px`, height: `${d.h}px` });
      const keys = new Set([
        ...d.floors.flatMap((f, i) => {
          f = { ...f, all: [f.x0, f.x1] };
          if (!panel || panel.y1 < f.y - 40 || panel.y0 > f.y || panel.x1 < f.x0 || panel.x0 > f.x1)
            return [line(`floor${i}`, 'floor', f)];
          const parts = [
            { ...f, x1: Math.min(f.x1, panel.x0) },
            { ...f, x0: Math.max(f.x0, panel.x1) },
          ];
          const l = parts.map((p, n) => p.x1 - p.x0 > 120 && line(`floor${i}${n ? 'b' : ''}`, 'floor', p)).filter(Boolean);
          return l.length ? l : [line(`floor${i}`, 'floor', f)];
        }),
        ...d.ceilings.map((f, i) => line(`ceiling${i}`, 'ceiling', f)),
        ...d.edges.map(e => line(e.key, 'windows', e)),
      ]);
      for (const [k, l] of lines)
        if (!keys.has(k)) {
          l.el.remove();
          lines.delete(k);
        }
      return {
        moved: [...lines.values()].filter(l => l.kind === 'windows' && l.moved),
        fresh: first ? [] : d.edges.filter(e => !wins.has(e.win)),
      };
    },
    /* the floor ends at the panel while it is open */
    aside(rect) {
      panel = rect;
      if (desk) this.take(desk);
    },
    screens: () => desk?.screens || [],
    /* the screen this point is on, or the nearest */
    screenAt(x, y) {
      const off = s => Math.hypot(Math.max(s.x0 - x, x - s.x1, 0), Math.max(s.y0 - y, y - s.y1, 0));
      return this.screens().reduce((a, s) => (!a || off(s) < off(a) ? s : a), null);
    },
    /* what this mascot stands on, when that is a window */
    under(pet) {
      const l = byEl.get(pet.world.surface(pet.on)?.el);
      return l?.kind === 'windows' ? l : null;
    },
    lineOf: el => byEl.get(el),
    places: [
      { id: 'floor', elements: () => of('floor'), of: whole },
      {
        id: 'windows',
        apart: true,
        elements: () => of('windows'),
        of: whole,
      },
      { id: 'ceiling', hang: true, elements: () => of('ceiling') },
    ],
  };
}
