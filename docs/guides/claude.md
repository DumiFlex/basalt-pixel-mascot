# The mascots in Claude

**English** · [中文](../zh/guides/claude.md) · [日本語](../ja/guides/claude.md) · [Español](../es/guides/claude.md) · [Français](../fr/guides/claude.md) · [Deutsch](../de/guides/claude.md) · [Русский](../ru/guides/claude.md) · [Português](../pt/guides/claude.md)

They live on the message box in the Code tab of the [Claude](https://claude.com/download) desktop app and react to what Claude is doing.

<img src="images/claude.gif" width="800" alt="Brick lays bricks while a question is answered and dances when it is done. Gus and Rollo work beside him">

Filmed in our test window, with a made-up chat.

You need Claude Code 2.1.331 or newer. They show up in sessions on your own computer, not in the cloud and not in a terminal.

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

Then start a new session in the Code tab. A session that is already open doesn't get them. If you added them by hand, it takes two new sessions: the first only fetches them.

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

Then start a new session.

To remove them:

```bash
claude plugin uninstall pixel-mascots@dumiflex
```

If you added them by hand, take the two entries out of the settings file again.

## If something is off

- **Nobody is there:** sessions in the cloud and shared projects can't show them. Start a new session on your own computer.
- **They are cut off at the top:** Claude gives them a strip of fixed height above the message box, and nothing outside it.
- **Something else:** `/mascots facts` writes down what they see. Put that in [an issue](https://github.com/DumiFlex/pixel-mascots/issues).

More about it is in [its README](../../claude/README.md).

Fan made. Not affiliated with Anthropic.
