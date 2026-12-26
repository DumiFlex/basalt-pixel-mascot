# Pixel Mascots for Windows

The same mascots, living on your desktop instead of in a page. They walk along the taskbar and the top edges of your windows. A first test version, for Windows 10 and 11. How to get it: [the guide](../docs/guides/windows.md).

## What they do there

- **Ride along** when you move a window, and fall off when you pull it away hard or shake it.
- **Play catch** from one window to another, and **hide behind** one.
- **Have a look** at a window you have just opened.
- **Leave a screen** that shows something in full screen, a game or a film, and come back afterwards.
- **Shake a window** they come down on, if they are heavy and you switch it on: Salty most, then Brick and Moby. It moves a few pixels for a third of a second and ends where it was. On the taskbar it is the window in front. Maximised windows and programs that are left alone never shake.
- **Gus takes your pointer**, if you let him (Settings › Behaviour, off from the start): now and then he flies a round with it. Pull the mouse and he pulls back; a firm pull has it back in about half a second, and he never holds on for longer than two and a half. Never while you drag, type or have something in full screen.
- **Keep you company** while you type: they look to the window you write in, one types along now and then, and you get a nod after a long stretch.
- **Listen along** while music plays: they nod to it, and now and then each takes out what it hears its music with. They get hungry with a low battery, go to bed early at night, and welcome you back.

Clicks go through to your windows, except on a mascot itself. Click one to tickle it, drag it anywhere, right-click it for its panel. The icon by the clock opens the panel too, and its menu sends everybody away or brings them back. That is the same switch as **Show mascots**, the first setting: the app remembers it, and while nobody is out it looks at nothing. When you ask a mascot for something and it stands behind the panel, the panel closes, so you can see it.

**Settings › Places** has the screens they may use, and says at its end for every program whether they may stand on its edges or stay off it. DeepSeek Harness is left alone from the start, because it can have mascots of its own. When you use it in a browser, the browser is the program.

**Settings › App** has start with Windows and hiding them from recordings. With animations turned off in Windows they hold still; then the app asks once whether they may move all the same, and there is a switch for it.

## What it knows about you

Only from the outside: where windows are, which program they belong to, which one is in front, where the pointer is, whether something plays, and how long ago you last did something. It never reads titles or contents, never listens to the keyboard, moves your pointer only if you allow Gus to, and moves your windows only for the short shake you can switch on. It connects to one thing: once a day it asks GitHub for the newest version of this app, and sends nothing about you. **Settings › App › Tell me about new versions** turns that off. Its own window lies over your screens, but screenshot programs that let you pick a window, ShareX for example, pass it over. Only while you type in the panel can ShareX see it. Settings and progress are in `%APPDATA%\Pixel Mascots\mascots`.

## Working on it

```bash
npm ci                  # in the repository, once
cd desktop && npm ci
npm start               # on Windows
npm run dist            # the installer and a zip, in desktop/dist
```

| File              | What it does                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| `main/main.js`    | One see-through window over all screens, the tray, and what the page gets to know                     |
| `main/win.js`     | Asks Windows (through [koffi](https://koffi.dev)) for windows, screens and the pointer                |
| `main/places.js`  | Works out edges, floors, and which screens are free. Tested in `test/desktop.test.mjs`                |
| `main/shaker.js`  | Shakes a window for a moment and puts it back                                                         |
| `main/thief.js`   | When Gus may have your pointer, and when he has to let go                                             |
| `main/media.js`   | Whether music plays, in a process of its own                                                          |
| `main/newest.js`  | Picks the newest version of this app, and the right file of it, from the releases on GitHub           |
| `src/desk.js`     | The places the player sees: an element per edge, moved along with the real window                     |
| `src/life.js`     | Everything they do because they live on a desktop                                                     |
| `src/ask.js`      | The question whether they may move although animations are off in Windows                             |
| `src/settings.js` | The app's own part of the settings. The rest of the panel is the plugin's                             |
| `try/try.mjs`     | Tries the built app on a real Windows. Runs for every pull request that changes something here        |
| `try/look.mjs`    | Looks at it on a computer somebody works on: every screen, at its own scale, without the real pointer |

The `desktop` workflow builds the installer and keeps it with the run.

A release: raise `version` in `package.json` and `package-lock.json`, and write what is new under that version in [CHANGELOG.md](CHANGELOG.md), on `dev`. When `dev` goes into `main`, the `desktop-release` workflow builds that version, tries it on Windows and puts it on GitHub as `desktop-v` and the version. A version that is out already is left alone.
