<a href="https://dumiflex.github.io/pixel-mascots/together.html"><img src="https://dumiflex.github.io/pixel-mascots/site/banner.gif" width="100%" alt="八只吉祥物排成一排，正打着坏主意"></a>

# DeepSeek Harness 的像素吉祥物

[English](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/README.md) · **中文** · [日本語](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/ja/README.md) · [Español](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/es/README.md) · [Français](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/fr/README.md) · [Deutsch](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/de/README.md) · [Русский](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/ru/README.md) · [Português](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/pt/README.md)

八只住在消息框上的小吉祥物。它们会显示你的对话在做什么，有对话需要你时告诉你，其余时间就吃东西、成长、玩耍、捣蛋。

## 安装

在 DSH 中打开 **插件**，点击 **添加插件**，输入这个名称，然后重新加载窗口：

```
dsh-pixel-mascots
```

或者在终端里安装，然后重启 DSH：

```bash
dsh plugin --profile web add dsh-pixel-mascots      # 浏览器版
dsh plugin --profile desktop add dsh-pixel-mascots  # 桌面应用版
```

需要 DSH 0.2.2 或更高版本。有新版本时，一只吉祥物会送来一个包裹，面板会带你去 **插件** 页面。遇到困难？[指南](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/zh/guides/deepseek-harness.md) 里有每一步。

<img src="https://dumiflex.github.io/pixel-mascots/docs/guides/images/deepseek-harness.gif" width="800" alt="DeepSeek Harness 消息框上的 Moby：发送问题时它扑通落下来，写回答时喷水，写完就唱歌">

## 谁会搬进来

|                                                                                        |                                                                  |                                                           |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------- |
| <img src="https://dumiflex.github.io/pixel-mascots/site/cobble.svg" width="40" alt=""> | [**Salty**](https://dumiflex.github.io/pixel-mascots/salty.html)           | 一块戴着大帽子的小石头                                    |
| <img src="https://dumiflex.github.io/pixel-mascots/site/rollo.svg" width="40" alt="">  | [**Rollo**](https://dumiflex.github.io/pixel-mascots/rollo.html) | 一只还会挂在标题栏上的变色龙                              |
| <img src="https://dumiflex.github.io/pixel-mascots/site/bruno.svg" width="40" alt="">  | [**Bruno**](https://dumiflex.github.io/pixel-mascots/bruno.html) | 一只水豚，和包揽所有活儿的小鸟                            |
| <img src="https://dumiflex.github.io/pixel-mascots/site/gus.svg" width="40" alt="">    | [**Gus**](https://dumiflex.github.io/pixel-mascots/gus.html)     | 一只爱拿别人东西的鹅                                      |
| <img src="https://dumiflex.github.io/pixel-mascots/site/moby.svg" width="40" alt="">   | [**Moby**](https://dumiflex.github.io/pixel-mascots/moby.html)   | 我们版本的 DeepSeek：一只小鲸鱼，你弄丢的东西大多被他吞了 |
| <img src="https://dumiflex.github.io/pixel-mascots/site/brick.svg" width="40" alt="">  | [**Brick**](https://dumiflex.github.io/pixel-mascots/brick.html) | 我们版本的 Claude：一小块黏土                             |
| <img src="https://dumiflex.github.io/pixel-mascots/site/nimbo.svg" width="40" alt="">  | [**Nimbo**](https://dumiflex.github.io/pixel-mascots/nimbo.html) | 我们版本的 ChatGPT：一朵屏幕上有脸的云                    |
| <img src="https://dumiflex.github.io/pixel-mascots/site/nook.svg" width="40" alt="">   | [**Nook**](https://dumiflex.github.io/pixel-mascots/nook.html)   | 我们版本的 OpenCode：一座小房子，而且有人在家             |

第一只由你来选。它升级后，其他伙伴会陆续搬来，也可以在设置里让大家一次到齐。

## 你会得到什么

- **看得见对话在做什么。** 它们随着回答一起思考、写作、使用工具。有对话需要你时，吉祥物会告诉你，点它就能打开那个对话。
- **有它们在很好玩。** 喂它们、扔它们、给它们打扮，看看它们会对彼此做什么。
- **有很多东西等你发现。** 每只吉祥物都有自己的秘密和成就。
- **它们不碍事。** 你打字时它们不动，会从按钮前让开，还有安静模式。声音点一下就能关掉。
- **可以添加你自己的。** 用几张图片就能 [做一只](https://dumiflex.github.io/pixel-mascots/make.html)，不用编程。

## 怎么用

- **点击** 吉祥物打个招呼，**拖动** 它换个地方，或者把它扔出去。
- **右键点击** 它，或点旁边的三个点，打开它的面板：零食、服装、发现和设置。
- 在面板里，月亮让它们安静，喇叭控制声音，加号让新伙伴进来。

它可以单独使用，也可以和 Claude Code Style 插件一起用。

<details>
<summary><b>它们会做的一切</b></summary>

- **状态。** 它们随着回答一起思考、写作、使用工具。子代理会以小帮手的样子出现。有对话需要你时，吉祥物会告诉你，点它就能打开那个对话。
- **照顾。** 完成的回答会换来零食。喂食和玩耍能获得经验。帽子、颈饰，以及 Salty 的法杖可以混搭。没有谁会饿坏，也不会丢失任何东西。
- **玩耍。** 扔它们、挠它们痒痒、给它们传球。它们带给你的东西，点一下就会发生点什么；如果放着不管，它们会自己用。
- **注视。** 指针靠近时它们会看过来，有的转眼睛，有的转整个脑袋。可以在设置里关掉。
- **在一起。** 它们开派对、赛跑、打雪仗、扮成英雄，躲开 Salty 的大石头和 Rollo 的毛线球，还会用、踢或偷彼此的东西。它们也玩捉迷藏和足球，泡澡、拍合影、交换帽子，围观彼此的秘密并抢走风头，最后成为朋友或对手。赛跑和足球由 Bruno 的小鸟当裁判，有黄牌也有红牌。乐队里每只都有一件乐器，Gus 负责话筒。当间谍吊在钢丝上时，总会有谁把它剪断。
- **性格。** Gus 追着别人跑，嘎嘎地叫醒睡着的伙伴，还偷鱼（Salty 钓的是岩浆鱼）。Bruno 毫不在意，Rollo 会隐身，Salty 会还手。Moby 唱歌哄大家睡觉，站在 Bruno 身上很舒服，谁从冰上滑过，就会留下一些冰让别人滑倒。
- **节奏。** 彩蛋、游戏和其他大场面要排队，稀有的笑料始终稀有。
- **金币。** 每升一级得一枚金币，你们见面的每一天也有一枚，极少数时候吉祥物会自己找到一枚。服装、颜色和新种类的零食要 1 到 5 枚。
- **季节。** 新年、情人节、春天、复活节、夏天、秋天、万圣节、圣诞节和冬天，都会给每只带来能穿的东西。到了季节就免费，而且永久归它们，也可以提前买。节日期间它们会自己戴上小东西，每天不同，到了当天就穿上整套。
- **搬进来。** 第一只吉祥物由你来选。其他的会随着已有吉祥物升级而来，也可以花 5 枚金币提前请来。有一个设置能立刻全部开放。
- **发现。** 每只吉祥物都有自己的秘密和成就。已经找到的秘密可以关掉，这样只有你点它时才会播放。
- **你自己的。** 在设置里，_添加宠物_ 可以接收吉祥物文件、Codex 宠物或 Aseprite 的图表。搬进来之前你就能看到它怎么动，出了问题也会告诉你是哪里不对。开始只要两个动画，再用一份步骤列表就能给它彩蛋、特殊动作以及和别人的场景。它也会看你的指针，还可以有十种现成声音中的一种、配合画面的音效和一件乐队乐器。[做一只](https://dumiflex.github.io/pixel-mascots/make.html)：不用编程。
- **来自其他插件。** Hardware Monitor、Comfy Chat 和 Clean Paste 会带来帽子、零食、把戏和可以站的地方，吉祥物也会对它们作出反应：显卡发烫时它们会流汗。标签会说明东西来自哪里，每个插件都有一个开关。[用在你自己的插件里](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/other-plugins.md)。
- **声音。** 一开始就开着，音量一半：Gus 嘎嘎叫，Moby 唱歌，Bruno 的小鸟啾啾叫，就像老式掌机一样。选一只吉祥物，它会打招呼。面板顶部的喇叭可以关掉声音，下面的滑块调节音量。声音可以从它们所在的一侧传来，也可以两耳相同：在设置里选。每个动画都有音效，彩蛋有自己的曲子，它们在一起时还会唱圣诞颂歌，每只都有自己的嗓音和声部。你打字时、安静模式下或页面隐藏时，不会有声音。
- **安静。** 让它们坐着不动、只从边缘探头，或者藏起来，可以一直如此，也可以只在两个时间点之间。默认情况下，你打字时它们不动。

Gus、Moby、Brick 和 Nimbo 会飞到你的消息和侧边栏的卡片上，Rollo 挂在标题栏下面，大家还会爬上对话旁边显示的内容，你可以把任何一只放在任何地方。脚下的页面消失时，它们会掉下来，再爬回去。

如果挡住了按钮，它们会走开；指针在按钮上时，它们会变透明。

在对话中，面板会作为右侧边栏的标签页打开（DSH 自带的，或 dsh-better-sidebar 的），在其他地方则是一个小窗口；有一个设置能让它始终是窗口。设置里的“从头开始”会清除一只或所有吉祥物的进度。

</details>

## 它读取和保存什么

它读取这个窗口中对话的状态（运行中、等待中、已完成），不读取里面写了什么。它每天通过 DSH 向 npm 查询一次最新版本，可以在 **设置 › 应用** 里关掉。除此之外，它不发送任何内容。设置和进度保存在你的 DSH 配置和这个浏览器中。

你自己添加的吉祥物是 DSH 主目录（`~/.dsh`）里 `pixel-mascots` 中的文件，所以每个浏览器都有，而且只有登录后的你能访问。如果 DSH 没有网页服务器，就由这个浏览器保存。吉祥物文件里只有图片和一份步骤列表，其中任何内容都不会作为程序运行。

## 更多

[更新内容](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/CHANGELOG.md)（英文） · [看看活生生的它们](https://dumiflex.github.io/pixel-mascots/together.html) · [Claude、ChatGPT、OpenCode 和 Windows 上的吉祥物](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/zh/guides/README.md) · [报告问题](https://github.com/DumiFlex/pixel-mascots/issues)

想从仓库运行，请克隆仓库并添加 `plugin` 文件夹：`dsh plugin --profile web add path/to/pixel-mascots/plugin`。

## 致谢

Salty 是以 [Basalt](https://github.com/jesdga95/basalt) 的吉祥物为原型的粉丝作品，与 Basalt 项目无关。Moby 是以 DeepSeek 的鲸鱼为原型的粉丝作品，与 DeepSeek 无关。Brick 是以 Claude 以及 Claude Code 的吉祥物 Clawd 为原型的粉丝作品，与 Anthropic 无关。Nimbo 是以 ChatGPT 以及 Codex 应用里的伙伴为原型的粉丝作品，与 OpenAI 无关。Nook 是以 OpenCode 的标志为原型的粉丝作品，与 OpenCode 项目无关。

Gus 的一些把戏受 Desktop Goose 和 Untitled Goose Game 启发，与它们无关。Moby 的一些把戏受 Docker 的鲸鱼启发，与 Docker 无关。许多彩蛋和服装是在向电影、游戏和梗致敬，全部由我们自己绘制：见 [致谢](https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md)（英文）。

代码和图画采用 MIT 许可证。[NOTICE.md](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/NOTICE.md) 说明了吉祥物的原型。
