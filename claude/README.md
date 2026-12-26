# Pixel mascots for Claude Code

Eight pixel mascots that live on top of the message box in the Code tab of the Claude desktop app. They walk over the chat, react to what Claude is doing, can be picked up and thrown, earn snacks and wear outfits.

You need Claude Code 2.1.331 or newer. They only show up in the desktop app: a terminal has too little room for them.

## Install

In a terminal:

```bash
claude plugin install pixel-mascots --marketplace DumiFlex/claude-plugins
```

If you only have the desktop app, add it by hand. Open Claude Code's settings file, or make it if there is none: `~/.claude/settings.json`. On Windows, `~` is your user folder, `C:\Users\you`. If the file has other settings, keep them and add these two:

```json
{
  "extraKnownMarketplaces": {
    "dumiflex": { "source": { "source": "github", "repo": "DumiFlex/claude-plugins" }, "autoUpdate": true }
  },
  "enabledPlugins": { "pixel-mascots@dumiflex": true }
}
```

`autoUpdate` lets Claude Code fetch new versions by itself.

Then start a new session in the Code tab, on your own computer. A session that is already open doesn't get them. If you added them by hand, the first new session only fetches them, so start another one.

While installing, Claude Code may warn that a hook could approve or rewrite tool calls. That is how the mascots see that Claude is working: they count the running tools and pass every call on unchanged ([register.js](src/register.js)). Nothing about you or your work is sent anywhere. Once a day they read one number from GitHub, the newest version ([package.json](package.json)); **Settings › App › Tell me about new versions** turns that off.

## First steps

- `/mascots` opens their panel: care, outfits, finds and settings.
- Pick one up with the mouse and let go, or throw him.
- Sound is off until you turn it on under **Settings › Sound**.
- Rather nobody at all? Turn off **Settings › Mascots › Show mascots**, and they all leave until you switch it on again. Levels and clothes stay.

## Update and remove

When there is a new version, one of them brings you a parcel, and the panel has a line about it. **Settings › App** has the switch for that.

With `"autoUpdate": true` in the settings file, as above, Claude Code updates them by itself. Otherwise:

```bash
claude plugin marketplace update dumiflex
claude plugin update pixel-mascots@dumiflex
```

Then start a new session. To remove them:

```bash
claude plugin uninstall pixel-mascots@dumiflex
```

If you added them by hand, take the two entries out of the settings file again.

## If something is off

- **Nobody is there:** sessions in the cloud and shared projects can't show them, only sessions on your own computer. Then start a new session.
- **They are cut off at the top:** Claude gives them a strip of fixed height above the message box, and nothing outside it.
- **Something else:** `/mascots facts` writes down what they see. Put that in [an issue](https://github.com/DumiFlex/pixel-mascots/issues).

## Working on it

`npm run build` builds `hooks/` from `src/`, `../player` and `../mascots`. Tests: `claude plugin validate .` and `claude plugin test .`

The plugin has no version of its own on purpose: Claude Code then takes the commit, so what is on `main` is what people get.
What people read is the number in [package.json](package.json), and the mascots of everybody with an older one bring a parcel when it goes up on `main`.
So raise it with every release.
The marketplace is [DumiFlex/claude-plugins](https://github.com/DumiFlex/claude-plugins), one file that points here. This repository
can't be one itself: Claude Code would download all of it, GIFs included.

How it draws, and what to keep to when changing it:

- Each sheet of the stage is a `Client` with its own clock. A Client may redraw only after it heard something itself.
- One tree, one set of props and one post hold at most 100,000 characters.
- The panel never grows longer than its room (`parts()` and `rowsIn()` in `src/panel.js`): Claude asks for it again on every scrolled row,
  which makes a long one jump. Long lists get Back and Next.
- A Box with a border gets a padding from the app unless it says `padding: 0`, and grows by it.
- How wide the app opens the panel is the app's choice (about half). The width it is dragged to is remembered.
- The room above the message box is Claude's: 14 rows, whatever the size of the window.
  They stand on the message box and on messages inside that strip. The sidebar and other panels are out of reach.
- A Client runs in a hidden frame of the app, shared by all of them: never assign to its globals. `src/page.js` stands in for the page.
- `register.js`, `panel.js`, `land.js` and `letters.js` are the hooks side and are copied as they are.
- Show mascots off (`settings.on`): they walk out, then the player's clock and sound stop and the stage only looks four times a second
  whether they are wanted again. It can't go away itself, because the panel gets everything from it.
- Other plugins can't reach this one in Claude, so `src/no-addons.js` stands in for `player/addons.js`.
- `/mascots facts` tells how fast it draws, what was stopped, and the last changes of the room (`lately`).

### Several sessions

All open sessions have the same mascots. Each looks every three seconds whether another one changed something, so a switch such as
the volume counts everywhere. Of the settings only what was changed is written, and progress is put together (`mergeSaves`).

## Credits

Fan made. Not affiliated with Anthropic. Claude and Claude Code are trademarks of Anthropic. What the mascots are based on is in [NOTICE.md](NOTICE.md).
