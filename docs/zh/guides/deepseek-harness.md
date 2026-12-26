# DeepSeek Harness 里的吉祥物

[English](../../guides/deepseek-harness.md) · **中文** · [日本語](../../ja/guides/deepseek-harness.md) · [Español](../../es/guides/deepseek-harness.md) · [Français](../../fr/guides/deepseek-harness.md) · [Deutsch](../../de/guides/deepseek-harness.md) · [Русский](../../ru/guides/deepseek-harness.md) · [Português](../../pt/guides/deepseek-harness.md)

它们站在消息框上，显示你的对话在做什么，给你带东西，吃东西、成长、玩耍。这里是它们本领最多的地方。

<img src="../../guides/images/deepseek-harness.gif" width="800" alt="DeepSeek Harness 消息框上的 Moby：发送问题时它扑通落下来，写回答时喷水，写完就唱歌">

需要 DeepSeek Harness（DSH）0.2.2 或更高版本，桌面应用或浏览器都行。

## 安装

1. 在 DSH 的侧边栏中打开 **插件**，点击 **添加插件**。
2. 输入 `dsh-pixel-mascots` 并安装。
3. 重新加载窗口。会有一个小窗口问你谁先搬进来。

<img src="../../guides/images/deepseek-harness.png" width="640" alt="DeepSeek Harness，小窗口在问谁先搬进来：Salty、Rollo、Bruno、Gus、Moby、Brick、Nimbo 还是 Nook">

或者在终端里安装。DSH 按配置分别管理插件：`web` 是浏览器的，`desktop` 是桌面应用的。

```bash
dsh plugin --profile web add dsh-pixel-mascots
dsh plugin --profile desktop add dsh-pixel-mascots
```

之后重启 DSH。

## 第一步

- 点击吉祥物打个招呼，拖动它换个地方，或者把它扔出去。
- 右键点击它，或点旁边的三个点，打开它的面板：零食、服装、你发现的东西和设置。
- 有对话需要你时，吉祥物会告诉你。点它就能打开那个对话。
- 你的吉祥物升级后，其他伙伴会搬进来。在面板的 **设置** 里可以立刻全部开放。

太热闹了？面板顶部的月亮让它们安静，喇叭关掉声音。想一个都不要？关掉 **设置 › 宠物 › 显示宠物**，它们就全部离开，直到你重新打开。等级和衣服会保留。

## 更新和移除

有新版本时，它们中的一只会给你送来一个包裹，面板里也会有一行提示。开关在 **设置 › 应用** 里。

面板里的 **更新** 按钮会打开 **插件** 页面，在那里安装新版本。在同一页面打开 **像素吉祥物**：开关可以停用插件，**卸载** 可以移除它。

在终端里，带上你想要的版本号再添加一次：

```bash
dsh plugin --profile web add dsh-pixel-mascots@1.3.0
dsh plugin --profile web remove dsh-pixel-mascots
```

## 如果有问题

- **一只都没有：** 重新加载窗口，并在 **插件** 页面查看像素吉祥物的开关是否打开。
- **`required option '--profile <name>' not specified`：** 命令需要 `--profile web` 或 `--profile desktop`，如上所示。
- **浏览器里有，应用里没有，或者反过来：** 在另一个配置里也安装一次。

它们会的一切，以及插件读取和保存什么，都在 [它的 README](../../../plugin/docs/zh/README.md) 里。
