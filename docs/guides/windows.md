# The mascots on your Windows desktop

**English** · [中文](../zh/guides/windows.md) · [日本語](../ja/guides/windows.md) · [Español](../es/guides/windows.md) · [Français](../fr/guides/windows.md) · [Deutsch](../de/guides/windows.md) · [Русский](../ru/guides/windows.md) · [Português](../pt/guides/windows.md)

An app of their own: they walk along the taskbar and the top edges of your windows, whatever program you use.

<img src="images/windows.gif" width="800" alt="A Windows desktop: Cobble rides on a window that moves, Rollo walks on another, Bruno jumps up from the taskbar and Gus flies onto a window">

It is a first test version for Windows 10 and 11 and **not released yet**, so there is no download. You can build it yourself.

## Build and install

You need [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 24. In PowerShell:

```powershell
git clone https://github.com/DumiFlex/pixel-mascots.git
cd pixel-mascots
npm ci
cd desktop
npm ci
npm run dist
```

The installer is then in `desktop\dist`, named `Pixel-Mascots-Setup-` and the version. Nobody has signed it, so Windows may warn you: **More info**, then **Run anyway**. To try them without installing, use `npm start` instead of the last line.

## First steps

- Click a mascot to tickle it, drag it anywhere, right-click it for its panel. The icon by the clock opens the panel too, and its menu sends everybody away until you bring them back.
- **Settings › Places** has the screens they may use, and says for each program, under **Programs**, whether they may stand on its windows. DeepSeek Harness is left out from the start, because it can have mascots of its own.
- **Settings › App** has whether they start with Windows.
- When something fills the screen, a game or a film, they leave it and come back afterwards.
- Rather nobody at all? Turn off **Settings › Mascots › Show mascots**, and they all leave until you switch it on again. Levels and clothes stay.

<img src="images/windows.png" width="320" alt="The app's panel: Cobble as a Christmas pudding, and hats to try on">

## Update and remove

To update, run `git pull` in the `pixel-mascots` folder, build it again and run the new installer. To remove it, uninstall **Pixel Mascots** in the settings of Windows. Levels and clothes stay in `%APPDATA%\Pixel Mascots`; delete that folder if you don't want them anymore.

## If something is off

- **They stand still:** animations are turned off in Windows. **Settings › App** has a switch to move all the same.
- **They avoid a program:** look under **Settings › Places**, at the end.

What it knows about you, and how it is built, is in [its README](../../desktop/README.md).
