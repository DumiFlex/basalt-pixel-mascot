/* One line in the terminal's sidebar: whose turn it is, a snack for them, the way into the panel, and a cross that takes the
   line away. It takes no more room than that, for the sidebar is OpenCode's.

   createCare({ ctx, player, stage, shown, hide, open })
     render()   what stands in the sidebar
     beat()     what it says is up to date
     feed()     everybody who is here gets a snack, for /feed */
import { BoxRenderable, TextRenderable } from '@opentui/core';
import { createButtons } from './terminal-button.js';

const LOOK = 500; // ms from one look at what they have to the next

export function createCare({ ctx, player, stage, shown, hide, open }) {
  const { renderer } = ctx,
    theme = () => ctx.theme,
    buttons = createButtons(ctx, theme);
  let root = null,
    pet = '',
    at = 0,
    drawn = '';
  const ask = (...a) => {
    player.ask(stage.store, ...a);
    at = 0;
  };
  const row = children => {
    const b = new BoxRenderable(renderer, { flexDirection: 'row', flexWrap: 'no-wrap', columnGap: 1, flexShrink: 0 });
    for (const c of children) if (c) b.add(c);
    return b;
  };
  const build = menu => {
    const p = menu.pets.find(x => x.foods),
      { press } = buttons,
      /* what there is most of */
      [snack] = p.foods.filter(f => !f.price && f.left).sort((a, b) => b.left - a.left),
      next = menu.pets[(menu.pets.indexOf(p) + 1) % menu.pets.length],
      say = (content, fg) => new TextRenderable(renderer, { content, fg, wrapMode: 'none', flexShrink: 1 });
    for (const c of root.getChildren()) c.destroyRecursively();
    root.add(menu.pets.length > 1 ? press('next', p.name, () => ((pet = next.id), (at = 0))) : say(p.name, theme().text.base));
    root.add(
      row([
        snack ? press('feed', `Feed ×${snack.left}`, () => ask('feed', p.id, snack.id)) : say('No snacks', theme().text.muted),
        press('open', 'Open', () => open(p.id)),
        press('hide', '×', () => (hide(), (at = 0))),
      ]),
    );
  };
  return {
    render() {
      drawn = '';
      return (root = new BoxRenderable(renderer, {
        id: 'pixel-mascots-care',
        flexDirection: 'row',
        justifyContent: 'space-between',
        height: 1,
        flexShrink: 0,
        visible: false,
      }));
    },
    beat() {
      const t = performance.now(),
        { store } = stage;
      if (!root || root.isDestroyed || !store?.world || t - at < LOOK || (buttons.down && t - buttons.down < 600)) return;
      at = t;
      const here = shown() && store.settings.on && store.settings.pets.length > 0;
      if (root.visible !== here) root.visible = here;
      if (!here) return;
      const menu = player.menuOf(store, pet),
        { name, foods } = menu.pets.find(x => x.foods),
        looks = JSON.stringify([menu.pets.map(x => x.id), name, foods, ctx.themeMode]);
      if (looks === drawn) return;
      drawn = looks;
      build(menu);
    },
    feed() {
      const { store } = stage;
      at = 0;
      return store?.world ? player.ask(store, 'feedAll') : 0;
    },
  };
}
