/* DSH opens its sidebar over nearly half the window, which is right for files and far too much for a small panel, and it
   has one width for all pages. So ours gets a width of its own: it is taken when our page comes up and given back when it
   goes. DSH has no call for that; what it has is the handle you drag, and this drags it. Without a handle (a phone, full
   screen, another sidebar) everything stays as DSH has it. */
const WIDE = 420, // pixels, until you drag it yourself
  NEAR = 6;

const seen = e => !!e && e.getClientRects().length > 0 && e.offsetWidth > 0;
const open = () => [...document.querySelectorAll('[data-sidebar-right-open][data-sidebar-right-panel=push]')].find(seen);
const widthOf = panel => parseFloat(panel.style.getPropertyValue('--dsh-sidebar-right-panel-width')) || panel.offsetWidth;

/* the same three events a mouse gives, without holding on to a pointer that isn't there */
export function drag(handle, by) {
  const x = handle.getBoundingClientRect().left,
    at = clientX => ({ bubbles: true, cancelable: true, button: 0, pointerId: 987, clientX });
  Object.assign(handle, { setPointerCapture() {}, releasePointerCapture() {}, hasPointerCapture: () => false });
  handle.dispatchEvent(new PointerEvent('pointerdown', at(x)));
  handle.dispatchEvent(new PointerEvent('pointerup', at(x + by)));
  for (const k of ['setPointerCapture', 'releasePointerCapture', 'hasPointerCapture']) delete handle[k];
}

/* own: how wide you made our page. others: what the other pages had when ours took over, null while it hasn't */
export function next({ own, others }, { ours, width }) {
  if (ours) {
    if (others === null) return { own, others: width, to: own ?? (width > WIDE ? WIDE : width) };
    return { own: Math.abs(width - (own ?? WIDE)) > NEAR && width !== others ? width : own, others, to: width };
  }
  return { own, others: null, to: others ?? width };
}

export function widths(name) {
  const key = `${name}.width`;
  let now = { own: null, others: null },
    moved = 0;
  try {
    const { own, others } = JSON.parse(localStorage.getItem(key)) || {};
    for (const [k, v] of Object.entries({ own, others })) if (Number.isFinite(v)) now[k] = v;
  } catch {
    /* it starts anew */
  }
  const look = () => {
    const panel = open();
    if (!panel || Date.now() < moved) return;
    const dock = [...panel.querySelectorAll('.pxm-dock')].find(seen),
      width = widthOf(panel),
      ours = !!dock && dock.offsetWidth > width - 24; // beside another page it is the width of both
    if (!ours && now.others === null) return;
    const handle = document.querySelector('[data-side=rightbar]');
    if (!handle || handle.hasAttribute('data-dragging')) return;
    const { to, ...then } = next(now, { ours, width });
    if (Math.abs(to - width) > NEAR) {
      drag(handle, width - to);
      moved = Date.now() + 400; // it slides there
    }
    if (then.own !== now.own || then.others !== now.others) {
      now = then;
      localStorage.setItem(key, JSON.stringify(now));
    }
  };
  const timer = setInterval(look, 150);
  return () => clearInterval(timer);
}
