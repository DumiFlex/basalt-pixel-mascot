/* What can be pressed in the terminal: in the panel (terminal-panel.js) and in the sidebar (terminal-care.js). A button is lit
   under the pointer, also one that is picked already, and a little more while it is held down. It is pressed where the
   pointer lets go of it, if that is where it went down.

   createButtons(ctx, theme)
     press(key, label, run, { on, dim, plain, main, children, w, h })
     at      the one the keys are on, by its key
     down    when one was pressed that isn't let go of yet, or 0
     forget()   the window with them is gone */
import { BoxRenderable, RGBA, TextRenderable } from '@opentui/core';

/* so much of b over a */
const mix = (a, b, part) => {
  const [x, y] = [a.toInts(), b.toInts()];
  return RGBA.fromInts(...[0, 1, 2].map(i => Math.round(x[i] + (y[i] - x[i]) * part)), 255);
};

export function createButtons({ renderer }, theme) {
  let over = '',
    pressed = '',
    since = 0;
  const buttons = {
    at: '',
    get down() {
      return since;
    },
    forget() {
      over = pressed = '';
      since = 0;
    },
    press(key, label, run, { on, dim, plain, main, children, w, h = 1 } = {}) {
      const { text, background } = theme(),
        ground = main ? background.action.primary.focused : on ? background.raised.max : background.raised.high,
        base = plain ? undefined : ground,
        /* on its own ground, so it shows on every one of them */
        light = part => mix(ground, main ? text.action.primary.focused : text.base, part),
        colour = () => (over !== key && buttons.at !== key ? base : light(pressed === key ? 0.28 : 0.14));
      const word = new TextRenderable(renderer, {
        content: label,
        fg: main ? text.action.primary.focused : on ? text.action.primary.selected : dim ? text.muted : text.base,
        attributes: on || main ? 1 : 0,
        wrapMode: children ? 'word' : 'none',
        flexShrink: 0,
      });
      const b = new BoxRenderable(renderer, {
        flexShrink: 0,
        flexDirection: 'row',
        columnGap: 1,
        paddingLeft: children ? 0 : 1,
        paddingRight: children ? 0 : 1,
        height: h,
        ...(w ? { width: w } : {}),
        ...(w && !children ? { alignItems: 'center', justifyContent: 'center' } : {}),
        backgroundColor: colour(),
        onMouseOver() {
          over = key;
          b.backgroundColor = colour();
        },
        onMouseOut() {
          if (over === key) over = '';
          if (pressed === key) pressed = '';
          b.backgroundColor = colour();
        },
        onMouseDown(e) {
          if (e.button) return;
          pressed = key;
          since = performance.now();
          b.backgroundColor = colour();
        },
        onMouseUp(e) {
          e.stopPropagation();
          since = 0;
          if (pressed !== key) return;
          pressed = '';
          b.backgroundColor = colour();
          buttons.at = '';
          run();
        },
      });
      for (const c of children ? children(word) : [word]) if (c) b.add(c);
      /* or its words count as selected, and OpenCode takes the next click only for undoing that */
      const plainly = x => {
        x.selectable = false;
        x.getChildren().forEach(plainly);
      };
      plainly(b);
      return b;
    },
  };
  return buttons;
}
