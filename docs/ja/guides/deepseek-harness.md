# DeepSeek Harness のマスコット

[English](../../guides/deepseek-harness.md) · [中文](../../zh/guides/deepseek-harness.md) · **日本語** · [Español](../../es/guides/deepseek-harness.md) · [Français](../../fr/guides/deepseek-harness.md) · [Deutsch](../../de/guides/deepseek-harness.md) · [Русский](../../ru/guides/deepseek-harness.md) · [Português](../../pt/guides/deepseek-harness.md)

メッセージ入力欄の上に立ち、チャットのようすを見せ、ものを持ってきて、食べて、育って、遊びます。いちばん多くのことができる場所です。

<img src="../../guides/images/deepseek-harness.gif" width="800" alt="DeepSeek Harness のメッセージ入力欄の上の Moby。質問を送ると飛び乗り、回答が書かれている間は潮を吹き、終わると歌います">

デスクトップアプリまたはブラウザーの DeepSeek Harness（DSH）0.2.2 以降が必要です。

## インストール

1. DSH のサイドバーで **プラグイン** を開き、**プラグインを追加** を押します。
2. `dsh-pixel-mascots` と入力してインストールします。
3. ウィンドウを再読み込みします。最初にだれが来るかをたずねる小さなウィンドウが出ます。

<img src="../../guides/images/deepseek-harness.png" width="640" alt="最初にだれが来るかをたずねるウィンドウが出た DeepSeek Harness: Salty、Rollo、Bruno、Gus、Moby、Brick、Nimbo、Nook">

またはターミナルから。DSH はプラグインをプロファイルごとに管理します。`web` はブラウザー、`desktop` はアプリのものです。

```bash
dsh plugin --profile web add dsh-pixel-mascots
dsh plugin --profile desktop add dsh-pixel-mascots
```

そのあと DSH を起動し直します。

## 最初にすること

- マスコットをクリックするとあいさつします。ドラッグすると別の場所へ動かせて、投げることもできます。
- 右クリックするか、横の3つの点を押すと、パネルが開きます。おやつ、衣装、見つけたもの、設定があります。
- チャットがあなたを必要としているときは、マスコットが知らせます。クリックするとそのチャットが開きます。
- ほかのみんなは、いる子のレベルが上がるとやってきます。パネルの **設定** で、すぐに全部開くこともできます。

にぎやかすぎますか？パネルの上の月で静かになり、スピーカーで音が消えます。誰もいないほうがいいですか？**設定 › マスコット › マスコットを表示** をオフにすると、またオンにするまで全員いなくなります。レベルと服は残ります。

## 更新と削除

新しいバージョンが出ると、だれかが小包を持ってきて、パネルにも1行表示されます。切り替えは **設定 › アプリ** にあります。

パネルの **更新** ボタンで **プラグイン** ページが開き、そこで新しいバージョンをインストールします。同じページで **ピクセルマスコット** を開くと、スイッチでプラグインをオフにでき、**アンインストール** で削除できます。

ターミナルでは、入れたいバージョンの番号を付けてもう一度追加します:

```bash
dsh plugin --profile web add dsh-pixel-mascots@1.3.0
dsh plugin --profile web remove dsh-pixel-mascots
```

## うまくいかないとき

- **だれもいない:** ウィンドウを再読み込みし、**プラグイン** ページでピクセルマスコットのスイッチがオンか確かめてください。
- **`required option '--profile <name>' not specified`:** 上のとおり、コマンドに `--profile web` か `--profile desktop` が必要です。
- **ブラウザーにはいるのにアプリにはいない、またはその逆:** もう一方のプロファイルにもインストールしてください。

できることの全部と、プラグインが読むもの、保存するものは [README](../../../plugin/docs/ja/README.md) にあります。
