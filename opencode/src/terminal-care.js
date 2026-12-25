/* A few buttons in the terminal's sidebar: the snacks somebody has, a trick or two, and the way into the panel, so nobody has
   to open a window over everything to feed them.

   createCare({ ctx, player, stage, shown, open })
     render()   what stands in the sidebar
     beat()     what it says is up to date
     feed()     everybody who is here gets a snack, for /feed */
import { BoxRenderable, TextRenderable } from '@opentui/core';
import { createButtons } from './terminal-button.js';

const MOST = 3, // snacks beside each other
  LOOK = 500; // ms from one look at what they have to the next

export function createCare({ ctx, player, stage, shown, open }) {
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
  const row = (children, more) => {
    const b = new BoxRenderable(renderer, {
      flexDirection: 'row',
      flexWrap: 'wrap',
      columnGap: 1,
      rowGap: 1,
      flexShrink: 0,
      ...more,
    });
    for (const c of children) if (c) b.add(c);
    return b;
  };
  const say = (content, more) => new TextRenderable(renderer, { content, fg: theme().text.muted, wrapMode: 'word', ...more });
  /* what there is most of comes first, but nothing jumps while they eat: in the order of the panel */
  const has = p => {
    const l = p.foods.filter(f => !f.price && f.left);
    const best = [...l].sort((a, b) => b.left - a.left).slice(0, MOST);
    return l.filter(f => best.includes(f));
  };
  const build = menu => {
    const p = menu.pets.find(x => x.foods),
      { press } = buttons,
      snacks = has(p);
    for (const c of root.getChildren()) c.destroyRecursively();
    const next = menu.pets[(menu.pets.indexOf(p) + 1) % menu.pets.length];
    const parts = [
      row(
        [
          say(p.name, { fg: theme().text.base, attributes: 1 }),
          row(
            [
              menu.pets.length > 1 && press('next', 'Next', () => ((pet = next.id), (at = 0))),
              press('open', 'Open', () => open(p.id)),
            ],
            { flexWrap: 'no-wrap' },
          ),
        ],
        { flexWrap: 'no-wrap', justifyContent: 'space-between' },
      ),
      snacks.length
        ? row(snacks.map(f => press(`feed-${f.id}`, `${f.name} ×${f.left}`, () => ask('feed', p.id, f.id))))
        : say('No snacks left. Finished answers earn more.'),
      row([
        press('fetch', 'Bring me something', () => ask('fetch', p.id)),
        press('trick', 'Show a trick', () => ask('trick', p.id)),
      ]),
    ];
    for (const c of parts) root.add(c);
  };
  return {
    render() {
      drawn = '';
      return (root = new BoxRenderable(renderer, {
        id: 'pixel-mascots-care',
        flexDirection: 'column',
        rowGap: 1,
        flexShrink: 0,
        visible: false,
      }));
    },
    beat() {
      const t = performance.now(),
        { store } = stage;
      if (!root || root.isDestroyed || !store?.world || t - at < LOOK || (buttons.down && t - buttons.down < 600)) return;
      at = t;
      const here = shown() && store.settings.pets.length > 0;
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
