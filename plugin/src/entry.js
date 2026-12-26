/* Puts the mascots into DSH: one layer over the window, a line above the message box and one in the sidebar for them to
   stand on, the panel, and a settings card. The mascots themselves come from ../../player and ../../mascots. */
import { createMascots, createShelf, css, packs } from '../../player/all.js';
import own from './style.css';
import font from './jersey-10.woff2';
import { createSignals } from './signals.js';
import { profile } from './profile.js';
import { createUi } from './ui.js';
import { rival } from './rival.js';
import { createService } from './service.js';
import { spots, typing } from './spots.js';
import { say } from './words.js';
import { createTongue } from './lang.js';
import { widths } from './width.js';
import { updates } from './updates.js';

const NAME = 'dsh-pixel-mascots',
  ROW = 'pixel-mascots';
/* the Claude style plugin keeps a mascot of its own at the right of the message box */
const homeSide = place => {
  const b = document.body,
    m = b.getAttribute('data-dsh-claude-mascot');
  return b.hasAttribute('data-dsh-claude-style') && m !== null && m !== 'off' && place === 'box' ? 'left' : 'right';
};

const profileOf = ctx => {
  try {
    return ctx.get('configForms')?.get(ROW) || null;
  } catch {
    return null; // an older DSH: this browser keeps them
  }
};

window.__ModuleLoader__.load({
  id: NAME,
  factory(require) {
    const React = require('react'),
      h = React.createElement;
    return {
      inject: ['slots'],
      apply(ctx) {
        const marks = { box: new Set(), sidebar: new Set() };
        let signals = null,
          side = null;
        /* DSH marks the message box itself; the line above it is only the second best, because it can be wider or further up */
        const box = {
          id: 'box',
          elements: () => {
            const l = document.querySelectorAll('[data-composer-card]');
            return l.length ? [...l] : marks.box.size ? [...marks.box] : typing();
          },
        };
        /* the sidebar ends where its list does; a look that moves things there may hide our own line */
        const foot = {
          id: 'sidebar',
          elements: () => {
            const l = document.querySelectorAll('[data-sidebar-scrollport]');
            return l.length ? [...l] : [...marks.sidebar];
          },
          at: e => e.getBoundingClientRect()[e.hasAttribute('data-sidebar-scrollport') ? 'bottom' : 'top'],
        };
        const tongue = createTongue();
        const store = createMascots({
          packs,
          key: NAME,
          t: say,
          line: tongue.line,
          starter: true,
          homeSide,
          onOpen: id => signals?.open(id),
          /* the sidebar of the open chat, DSH's own or the one from dsh-better-sidebar; without a chat it is the window */
          onPanel: (id, tab) => {
            if (store.settings.panel !== 'side' || !side) return false;
            const before = store.docked;
            store.docked = id;
            if (tab) store.tab = tab;
            try {
              side.openTab(NAME);
            } catch {
              store.docked = before;
              return false;
            }
            store.open = null;
            store.tell();
            return true;
          },
          quakes: () => document.getElementById('root'),
          places: [box, { id: 'floor' }, foot, ...spots()],
          defaults: { places: ['box', 'sidebar', 'chat', 'cards', 'panel', 'ceiling'], sound: true },
        });
        const shelf = createShelf({ store, name: NAME, url: 'pixel-mascots/files' });
        if (localStorage.getItem(`${NAME}.debug`)) window.pixelMascots = store; // to look inside from the console
        const start = layer => {
          const stop = store.mount(layer),
            w = store.world;
          const away = shelf.start();
          signals = createSignals(
            ctx,
            x => w.onState(x),
            (k, id) => w.onMoment(k, id && { id, name: signals?.nameOf(id) }),
          );
          return () => {
            away();
            signals.dispose();
            signals = null;
            stop();
          };
        };
        const ui = createUi(React, store, marks, start),
          put = (name, options, view) => ctx.slots.inject(name, () => ctx.slots.register({ name, ...options }, view));
        ctx.effect(() => {
          const s = document.createElement('style');
          s.dataset.plugin = NAME;
          /* headings in the same letters as on the website, without asking anybody else for them */
          s.textContent = `@font-face{font-family:'Pixel Mascots';src:url(${font}) format('woff2')}${css}${own}`;
          document.head.append(s);
          return () => s.remove();
        }, `${NAME}: style`);
        /* nobody is asked who moves in before the profile had its say; an older DSH has none */
        ctx.effect(() => {
          const wait = setTimeout(() => {
            store.known = true;
            store.tell();
          }, 4000);
          return () => clearTimeout(wait);
        }, `${NAME}: first mascot`);
        ctx.inject(['locale'], scope => {
          const follow = () => tongue.use(scope.locale.getLocale().active, store);
          scope.effect(() => {
            follow();
            const away = scope.locale.subscribe(follow);
            return () => {
              away();
              tongue.use('en', store);
            };
          }, `${NAME}: language`);
        });
        ctx.effect(() => store.subscribe(() => tongue.fresh(store)), `${NAME}: words of new mascots`);
        ctx.inject(['configForms'], scope => {
          scope.effect(() => profile(profileOf(scope), store), `${NAME}: profile`);
          scope.effect(() => rival(id => scope.get('configForms')?.get(id), store), `${NAME}: Claude Style's mascot`);
        }); // whenever it turns up
        ctx.inject(['sidebarRight', 'sidebarRightTabs'], scope => {
          scope.effect(() => {
            side = scope.sidebarRight;
            return () => {
              side = null;
            };
          }, `${NAME}: sidebar`);
          scope.effect(() => widths(NAME), `${NAME}: sidebar width`);
          scope.effect(
            () =>
              scope.sidebarRightTabs.register({
                id: NAME,
                kind: NAME,
                title: () => say('tabTitle'),
                guide: [
                  { id: 'open', order: 90, title: () => say('tabTitle'), description: () => say('tabHelp'), icon: ui.Icon },
                ],
              }),
            `${NAME}: sidebar page`,
          );
          scope.effect(
            () =>
              scope.slots.inject('sidebar.right.pane.tab', () =>
                scope.slots.register({ name: 'sidebar.right.pane.tab', key: NAME }, ui.Dock),
              ),
            `${NAME}: sidebar body`,
          );
        });
        ctx.inject(['remote', 'remote.pluginManager'], scope =>
          scope.effect(() => updates(scope, store, NAME), `${NAME}: new versions`),
        );
        /* other plugins: ctx.inject(['pixelMascots'], ...) */
        ctx.effect(() => ctx.reflect.provide('pixelMascots', createService(store)), `${NAME}: for other plugins`);
        put('shell.overlay', { id: ROW, order: 5 }, ui.Layer);
        put('shell.overlay', { id: `${ROW}-panel`, order: 60 }, ui.Panel);
        put('conversation.input.dock', { id: ROW, order: 100 }, () => h(ui.Mark, { id: 'box' }));
        put('sidebar.footer.action', { id: ROW, order: 100 }, () => h(ui.Mark, { id: 'sidebar' }));
        put('plugins.bundle.config', { key: NAME }, ui.Card);
      },
    };
  },
});
