# OpenCode 里的吉祥物

[English](../../guides/opencode.md) · **中文** · [日本語](../../ja/guides/opencode.md) · [Español](../../es/guides/opencode.md) · [Français](../../fr/guides/opencode.md) · [Deutsch](../../de/guides/opencode.md) · [Русский](../../ru/guides/opencode.md) · [Português](../../pt/guides/opencode.md)

它们住在 [OpenCode](https://opencode.ai) 的消息框上，桌面应用和终端里都有，会显示你的会话在做什么。

在桌面应用中：

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="OpenCode 桌面应用：回答问题时 Nook 把纸挂在绳子上，完成后挥动格子旗。Bruno 和 Gus 站在旁边">

在终端中：

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="终端里的 OpenCode：回答完成后 Nook 剪彩并放烟花，Rollo 在旁边">

需要 OpenCode 2.6 或更高版本，以及 Git。插件是新的，**还没有上 npm**，所以目前要从本仓库的副本添加。

## 安装

1. 把仓库下载到一个可以长期存放的文件夹：

   ```bash
   git clone https://github.com/DumiFlex/pixel-mascots.git
   ```

2. 打开 OpenCode 的设置文件，没有就新建一个：`~/.config/opencode/opencode.json`。在 Windows 上，`~` 是你的用户文件夹 `C:\Users\you`。
3. 把仓库的 `opencode` 文件夹以完整路径添加到 `plugins`。如果文件里有其他设置，请保留，只加这一行：

   ```json
   {
     "plugins": ["/home/you/pixel-mascots/opencode"]
   }
   ```

   在 Windows 上，路径用正斜杠书写：`"C:/Users/you/pixel-mascots/opencode"`。

4. 关闭 OpenCode 再重新启动。桌面应用会问一次是否启用插件。然后会有一个窗口问谁搬进来。

## 第一步

- `/mascots` 打开它们的面板，`/feed` 给大家一份零食。
- 在桌面应用中，标题栏的爪印可以喂食、让它们取东西和表演把戏。
- 在终端里，能显示图片的地方（Kitty、Ghostty、WezTerm、foot、Windows Terminal 1.22 或更高版本）是真正的图片，其他地方用方块字符。
- 碍事了？面板的 **Settings › Sound** 里有安静模式。
- 想一个都不要？关掉 **Settings › Mascots › Show mascots**，它们就全部离开，直到你重新打开。等级和衣服会保留。

## 更新和移除

要更新，在 `pixel-mascots` 文件夹里运行 `git pull`，再重新启动 OpenCode。桌面应用会再问一次是否启用插件。

要移除，从 `plugins` 里删掉那一行，再重新启动 OpenCode。之后就可以删除文件夹。

## 如果有问题

- **一只都没有：** 检查 `opencode.json` 里的路径。必须是完整路径，并以 `/opencode` 结尾。
- **只有桌面应用里没有：** 它问过是否启用插件，需要你同意，每次更新后也一样。
- **在终端里看起来是一块一块的：** 终端不能显示图片，或者你在 tmux 里。**Settings › App** 里有更细的方块。
- **OpenCode 更新后它们不见了：** 它给桌面应用的插件接口还是实验性的。[告诉我们](https://github.com/DumiFlex/pixel-mascots/issues)。

更多内容在 [它的 README](../../../opencode/README.md)（英文）里。
