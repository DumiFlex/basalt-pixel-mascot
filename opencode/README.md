# Pixel mascots for OpenCode

Eight small mascots that live on OpenCode's message box, in the desktop app and in the terminal. They show what your sessions are doing: thinking, writing, using a tool, sending out helpers, waiting for you, done or failed. In between they wander about, bring you things, eat, grow, play together and have secrets to find.

<p><img src="docs/app.png" width="800" alt="The desktop app: the mascots on the message box, the paw in the title bar, and the panel with Nook on the stage"></p>
<p><img src="docs/terminal.png" width="800" alt="The terminal: the mascots on the message box, and one line in the sidebar for feeding"></p>
<p><img src="docs/terminal-places.png" width="800" alt="The terminal: Gus on a message, Rollo hanging under the tabs, Salty in the sidebar and Bruno on the message box"></p>
<p><img src="docs/terminal-panel.png" width="800" alt="The terminal: the panel with Salty on his stage, portraits, snacks and things to do"></p>

## Install

```bash
opencode plugin add opencode-pixel-mascots@latest
```

With `@latest` OpenCode looks for a new version once a day and installs it by itself. Then start OpenCode anew. With only the desktop app, add it to `plugins` in `~/.config/opencode/opencode.json` yourself:

```json
{ "plugins": ["opencode-pixel-mascots@latest"] }
```

It needs OpenCode 2.6 or newer. The [guide](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/guides/opencode.md) goes through it step by step. The desktop app asks once whether to enable the plugin, and again after every update.

## Use

- The first time, a window asks who moves in. The others follow for coins, which finished answers earn.
- `/mascots` opens the panel, and so does "Pixel mascots" in the command palette. The three dots beside a mascot do the same.
- `/feed` gives everybody a snack. In the desktop app, the paw in the title bar opens a small menu for feeding, fetching and tricks; a click anywhere else closes it. In the terminal, one line in the sidebar feeds whoever's turn it is, and its cross takes the line away. Settings › App turns both off and on.
- What you want to watch, like feeding or a trick, closes the panel when it lies over them. Trying on clothes and settings leave it open.
- Click them, stroke them, pick them up and put them down somewhere else.
- In the terminal's panel, the arrows or Tab go from button to button, Enter presses, and 1 to 5 change the page.
- In the app they can make sounds. Settings › Sound has the volume; all the way down is off.
- Are they in the way? Settings › Sound has a quiet mode: sit still, only peek or hide.

## In the desktop app

- In a session they walk on the message box and beside it, and Rollo hangs under the title. Settings › Places turns places off. On other pages they have the message box or the bottom of the window. OpenCode doesn't tell a plugin where messages or the sidebar are, so they can't stand on those.
- Drop Rollo on or just below the title, and he hangs there. The others walk about on their own; Settings › Places says how much.
- With the side panel open they walk on into it, up to the right edge of the window.
- They come and go at the edge of the page: off the message box they jump, or fly. While the window is put away they hardly use the processor.
- They stay awake while you write, send or change pages, and for 20 minutes while the app is in front. After that they fall asleep, and wake up when you are back.

## In the terminal

- They walk on the message box and in the sidebar. Rollo can hang under the tabs, and Gus flies up to your messages; the others stay there when you put them there. Settings › Places turns places off.
- Where the terminal can show pictures, they are pictures: every pixel, small and sharp, and the panel looks like the one of the app. That takes Kitty's or Sixel graphics, which Kitty, Ghostty, WezTerm, foot and Windows Terminal (1.22 or newer) have, for example.
- Anywhere else, and inside tmux, they are drawn with block characters, so any terminal with 24-bit colour will do. Settings › App has finer ones, if your font knows them (Cascadia Code does since 2404.23).
- Small is the usual size, and Tiny in a window with fewer than 28 rows. Large is twice as big, for a large window.
- In pictures, they step aside while one of OpenCode's own windows is open.
- There is no sound.
- The pointer needs a terminal that passes it on. Without one, `/mascots` still does everything.

## Good to know

- The app and the terminal keep their own mascots: levels, coins and clothes are not shared between them.
- Nothing is sent anywhere. They only hear from OpenCode that something started or ended, never what you or the model write. The app part looks at how long your message is, to know how high the message box gets, and keeps that to itself.
- **About** says which version is running. When OpenCode knows of a newer one, a mascot brings a parcel and the panel has a line about it. In the terminal its **Update** installs the new version; in the app it opens OpenCode's settings, and About says when a newer one is on your computer already and only a restart is missing. **Settings › App › Tell me about new versions** turns the parcel and the line off.
- OpenCode's plugin interface for the desktop app is still marked experimental, so an update of OpenCode can break this until the plugin follows.

The code is in `src/`. `npm run build` in the folder above makes `server.mjs`, `tui.mjs`, `gui/init.js` and `packs/` from it. Based on what, and what the license covers, is in [NOTICE.md](NOTICE.md).
