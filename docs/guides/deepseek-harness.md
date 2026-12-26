# The mascots in DeepSeek Harness

**English** · [中文](../zh/guides/deepseek-harness.md) · [日本語](../ja/guides/deepseek-harness.md) · [Español](../es/guides/deepseek-harness.md) · [Français](../fr/guides/deepseek-harness.md) · [Deutsch](../de/guides/deepseek-harness.md) · [Русский](../ru/guides/deepseek-harness.md) · [Português](../pt/guides/deepseek-harness.md)

They stand on the message box, show what your chats are doing, bring you things, eat, grow and play. This is the place where they can do the most.

<img src="images/deepseek-harness.gif" width="800" alt="Moby on the message box of DeepSeek Harness: he drops onto it when a question is sent, blows a fountain while the answer is written and sings when it is done">

You need DeepSeek Harness (DSH) 0.2.2 or newer, as the desktop app or in the browser.

## Install

1. In DSH, open **Plugins** in the sidebar and press **Add plugin**.
2. Enter `dsh-pixel-mascots` and install it.
3. Reload the window. A small window asks who moves in first.

<img src="images/deepseek-harness.png" width="640" alt="DeepSeek Harness with the window that asks who moves in first: Salty, Rollo, Bruno, Gus, Moby, Brick, Nimbo or Nook">

Or from a terminal. DSH keeps plugins per profile: `web` is the one in the browser, `desktop` the one of the app.

```bash
dsh plugin --profile web add dsh-pixel-mascots
dsh plugin --profile desktop add dsh-pixel-mascots
```

Start DSH anew afterwards.

## First steps

- Click a mascot to say hello, drag it to put it somewhere else, or throw it.
- Right-click it, or press the three dots beside it, for its panel: snacks, outfits, what you have found, and the settings.
- When a chat needs you, a mascot says so. Click it to open that chat.
- The others move in as yours gain levels. **Settings** in the panel can open everything right away.

Too much going on? The moon at the top of the panel makes them quiet, the loudspeaker turns the sounds off. Rather nobody at all? Turn off **Settings › Mascots › Show mascots**, and they all leave until you switch it on again. Levels and clothes stay.

## Update and remove

When there is a new version, one of them brings you a parcel, and the panel has a line about it. **Settings › App** has the switch for that.

The **Update** button in the panel leads to the **Plugins** page, where you install the new version. Open **Pixel mascots** there: the switch turns the plugin off, **Uninstall** removes it.

In a terminal, add it again with the number of the version you want:

```bash
dsh plugin --profile web add dsh-pixel-mascots@1.3.0
dsh plugin --profile web remove dsh-pixel-mascots
```

## If something is off

- **Nobody is there:** reload the window, and look on the **Plugins** page whether the switch of Pixel mascots is on.
- **`required option '--profile <name>' not specified`:** the command needs `--profile web` or `--profile desktop`, as above.
- **It is there in the browser but not in the app, or the other way round:** install it in the other profile too.

Everything they can do, and what the plugin reads and keeps, is in [its README](../../plugin/README.md).
