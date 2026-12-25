# The mascots in OpenCode

**English** · [中文](../zh/guides/opencode.md) · [日本語](../ja/guides/opencode.md) · [Español](../es/guides/opencode.md) · [Français](../fr/guides/opencode.md) · [Deutsch](../de/guides/opencode.md) · [Русский](../ru/guides/opencode.md) · [Português](../pt/guides/opencode.md)

They live on the message box of [OpenCode](https://opencode.ai), in the desktop app and in the terminal, and show what your sessions are doing.

In the desktop app:

<img src="images/opencode-desktop.gif" width="800" alt="OpenCode's desktop app: Nook hangs papers on a line while a question is answered and waves a chequered flag when it is done. Bruno and Gus stand beside him">

In the terminal:

<img src="images/opencode-terminal.gif" width="800" alt="OpenCode in the terminal: Nook cuts a ribbon and sets off fireworks when the answer is done, Rollo beside him">

You need OpenCode 2.6 or newer, and Git. The plugin is new and **not on npm yet**, so for now you add it from a copy of this repository.

## Install

1. Get the repository, in a folder where it can stay:

   ```bash
   git clone https://github.com/DumiFlex/pixel-mascots.git
   ```

2. Open OpenCode's settings file, or make it if there is none: `~/.config/opencode/opencode.json`. On Windows, `~` is your user folder, `C:\Users\you`.
3. Add the `opencode` folder of the repository to `plugins`, with its whole path. If the file has other settings, keep them and add only this line:

   ```json
   {
     "plugins": ["/home/you/pixel-mascots/opencode"]
   }
   ```

   On Windows, write the path with forward slashes: `"C:/Users/you/pixel-mascots/opencode"`.

4. Close OpenCode and start it again. The desktop app asks once whether to enable the plugin. Then a window asks who moves in.

## First steps

- `/mascots` opens their panel, `/feed` gives everybody a snack.
- In the desktop app, the paw in the title bar has feeding, fetching and tricks.
- In the terminal they are real pictures where it can show them (Kitty, Ghostty, WezTerm, foot, Windows Terminal 1.22 or newer), and block characters everywhere else.
- In the way? **Settings › Sound** in the panel has a quiet mode.
- Rather nobody at all? Turn off **Settings › Mascots › Show mascots**, and they all leave until you switch it on again. Levels and clothes stay.

## Update and remove

To update, run `git pull` in the `pixel-mascots` folder and start OpenCode again. The desktop app asks once more whether to enable the plugin.

To remove it, take the line out of `plugins` and start OpenCode again. After that you can delete the folder.

## If something is off

- **Nobody is there:** check the path in `opencode.json`. It has to be the whole path and end in `/opencode`.
- **Only the desktop app has none:** it asked whether to enable the plugin, and needs a yes, after every update too.
- **They look blocky in the terminal:** the terminal can't show pictures, or you are inside tmux. **Settings › App** has finer blocks.
- **They were gone after an update of OpenCode:** its plugin interface for the desktop app is still experimental. [Tell us](https://github.com/DumiFlex/pixel-mascots/issues).

More about it is in [its README](../../opencode/README.md).
