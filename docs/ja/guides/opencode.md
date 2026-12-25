# OpenCode のマスコット

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · **日本語** · [Español](../../es/guides/opencode.md) · [Français](../../fr/guides/opencode.md) · [Deutsch](../../de/guides/opencode.md) · [Русский](../../ru/guides/opencode.md) · [Português](../../pt/guides/opencode.md)

[OpenCode](https://opencode.ai) のデスクトップアプリとターミナルで、メッセージ入力欄の上に暮らし、セッションのようすを見せます。

デスクトップアプリ:

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="OpenCode のデスクトップアプリ。質問に答えている間 Nook が紙をひもに吊るし、終わるとチェッカーフラッグを振ります。横に Bruno と Gus">

ターミナル:

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="ターミナルの OpenCode。答えが終わると Nook がリボンを切って花火を上げます。横に Rollo">

OpenCode 2.6 以降と Git が必要です。プラグインは新しく、**まだ npm にない** ため、今はこのリポジトリのコピーから追加します。

## インストール

1. 置いたままにできるフォルダーに、リポジトリを取得します。

   ```bash
   git clone https://github.com/DumiFlex/pixel-mascots.git
   ```

2. OpenCode の設定ファイルを開きます。なければ作ります: `~/.config/opencode/opencode.json`。Windows では `~` はユーザーフォルダー `C:\Users\you` です。
3. リポジトリの `opencode` フォルダーを、完全なパスで `plugins` に追加します。ほかの設定があればそのまま残し、この行だけを足します。

   ```json
   {
     "plugins": ["/home/you/pixel-mascots/opencode"]
   }
   ```

   Windows では、パスを普通のスラッシュで書きます: `"C:/Users/you/pixel-mascots/opencode"`。

4. OpenCode を閉じて、もう一度起動します。デスクトップアプリは、プラグインを有効にするか一度たずねます。そのあと、だれが来るかをたずねるウィンドウが出ます。

## 最初にすること

- `/mascots` でパネルが開き、`/feed` で全員におやつをあげます。
- デスクトップアプリでは、タイトルバーの肉球から、ごはん、取ってこい、芸ができます。
- ターミナルでは、表示できるところ（Kitty、Ghostty、WezTerm、foot、Windows Terminal 1.22 以降）では本物の画像、それ以外ではブロック文字になります。
- じゃまですか？パネルの **Settings › Sound** に静かモードがあります。
- 誰もいないほうがいいですか？**Settings › Mascots › Show mascots** をオフにすると、またオンにするまで全員いなくなります。レベルと服は残ります。

## 更新と削除

更新するには、`pixel-mascots` フォルダーで `git pull` を実行し、OpenCode を起動し直します。デスクトップアプリは、プラグインを有効にするかもう一度たずねます。

削除するには、`plugins` からその行を消して OpenCode を起動し直します。そのあとフォルダーを消せます。

## うまくいかないとき

- **だれもいない:** `opencode.json` のパスを確かめてください。完全なパスで、最後が `/opencode` になっている必要があります。
- **デスクトップアプリにだけいない:** プラグインを有効にするかたずねられたとき、「はい」と答える必要があります。更新のたびにも必要です。
- **ターミナルでカクカクに見える:** ターミナルが画像を表示できないか、tmux の中です。**Settings › App** に、より細かいブロックがあります。
- **OpenCode の更新後に消えた:** デスクトップアプリ用のプラグインの仕組みは、まだ実験的です。[知らせてください](https://github.com/DumiFlex/pixel-mascots/issues)。

くわしくは [README](../../../opencode/README.md)（英語）にあります。
