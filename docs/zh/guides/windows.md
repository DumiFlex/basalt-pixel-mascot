# Windows 桌面上的吉祥物

[English](../../guides/windows.md) · **中文** · [日本語](../../ja/guides/windows.md) · [Español](../../es/guides/windows.md) · [Français](../../fr/guides/windows.md) · [Deutsch](../../de/guides/windows.md) · [Русский](../../ru/guides/windows.md) · [Português](../../pt/guides/windows.md)

一个独立的应用：无论你用什么程序，它们都会沿着任务栏和窗口的上边缘走。

<img src="../../guides/images/windows.gif" width="800" alt="Windows 桌面：Salty 坐在移动的窗口上，Rollo 在另一个窗口上走，Bruno 从任务栏跳起来，Gus 飞到一个窗口上">

这是 Windows 10 和 11 的第一个测试版。

## 安装

1. 打开[下载页面](https://github.com/DumiFlex/pixel-mascots/releases?q=desktop)，选择最新版本的 `Pixel-Mascots-Setup-`。
2. 运行它。它没有签名，所以 Windows 可能会警告你：点 **更多信息**，再点 **仍要运行**。
3. 会有一个窗口问谁搬进来。

想不安装就试试，就改选 zip 文件，解压后启动 **Pixel Mascots**。自己构建的方法在[它的 README](../../../desktop/README.md#working-on-it) 里（英文）。

## 第一步

- 点击吉祥物挠它痒痒，把它拖到任何地方，右键点击打开它的面板。时钟旁边的图标也能打开面板。在它的菜单里可以让大家都离开，也可以叫回来。
- **Settings › Places** 的 **Programs** 部分决定它们能不能站在每个程序的窗口上。DeepSeek Harness 一开始就被排除，因为它可以有自己的吉祥物。
- 它们可以使用的屏幕也在那里。**Settings › App** 里可以设置是否随 Windows 启动。
- 当游戏或电影等占满屏幕时，它们会离开，之后再回来。
- 面板里的 **Time** 有带休息的专注计时器：一只吉祥物带着沙漏在你身边工作，其他的都在睡觉。提醒也在那里：到了你设定的时间，会有一只送来一封信，信会一直放在那里，直到你回应。
- 想一个都不要？关掉 **Settings › Mascots › Show mascots**，它们就全部离开，直到你重新打开。等级和衣服会保留。

<img src="../../guides/images/windows.png" width="320" alt="应用的面板：扮成圣诞布丁的 Salty，还有可以试戴的帽子">

## 更新和移除

有新版本时，它们中的一只会给你送来一个包裹，面板里也会有一行提示。开关在 **Settings › App** 里。

面板里的 **Download** 会下载新版本。运行后，它会替换旧版本。为此，应用每天向 GitHub 查询一次；不会发送任何关于你的信息。要移除，在 Windows 设置里卸载 **Pixel Mascots**。等级和衣服会留在 `%APPDATA%\Pixel Mascots`；不想要了就删除那个文件夹。

## 如果有问题

- **它们站着不动：** Windows 里关闭了动画。**Settings › App** 里有个开关，可以让它们照样动。
- **它们避开某个程序：** 看看 **Settings › Places** 的最下面。

它知道你的哪些信息、是怎么做的，都在 [它的 README](../../../desktop/README.md)（英文）里。
