# Claude のマスコット

[English](../../guides/claude.md) · [中文](../../zh/guides/claude.md) · **日本語** · [Español](../../es/guides/claude.md) · [Français](../../fr/guides/claude.md) · [Deutsch](../../de/guides/claude.md) · [Русский](../../ru/guides/claude.md) · [Português](../../pt/guides/claude.md)

[Claude](https://claude.com/download) のデスクトップアプリの Code タブで、メッセージ入力欄の上に暮らし、Claude のしていることに反応します。

<img src="../../guides/images/claude.gif" width="800" alt="質問に答えている間 Brick がレンガを積み、終わると踊ります。横で Gus と Rollo も働いています">

テスト用のウィンドウで撮影したもので、チャットは架空です。

Claude Code 2.1.331 以降が必要です。自分のパソコンで動くセッションに現れます。クラウドのセッションとターミナルには出ません。

## インストール

ターミナルで:

```bash
claude plugin install pixel-mascots --marketplace DumiFlex/claude-plugins
```

デスクトップアプリだけを使っている場合は、手で追加します。Claude Code の設定ファイル `~/.claude/settings.json` を開きます。なければ作ってください。Windows では `~` はユーザーフォルダー `C:\Users\you` です。ほかの設定があればそのまま残し、この2つを足します:

```json
{
  "extraKnownMarketplaces": {
    "dumiflex": { "source": { "source": "github", "repo": "DumiFlex/claude-plugins" } }
  },
  "enabledPlugins": { "pixel-mascots@dumiflex": true }
}
```

そのあと Code タブで新しいセッションを始めます。すでに開いているセッションには現れません。手で追加した場合は、新しいセッションが2回必要です。1回目はダウンロードするだけです。

## 最初にすること

- `/mascots` でパネルが開きます。お世話、服、見つけたもの、設定があります。
- マウスで持ち上げて放したり、投げたりできます。
- 音は、**Settings › Sound** でオンにするまで出ません。
- 誰もいないほうがいいですか？**Settings › Mascots › Show mascots** をオフにすると、またオンにするまで全員いなくなります。レベルと服は残ります。

## 更新と削除

更新するには:

```bash
claude plugin marketplace update dumiflex
claude plugin update pixel-mascots@dumiflex
```

そのあと新しいセッションを始めます。

削除するには:

```bash
claude plugin uninstall pixel-mascots@dumiflex
```

手で追加した場合は、設定ファイルから2つの項目を消します。

## うまくいかないとき

- **だれもいない:** クラウドのセッションと共有プロジェクトでは表示できません。自分のパソコンで新しいセッションを始めてください。
- **上が切れて見える:** Claude がくれる場所は、メッセージ入力欄の上の決まった高さの帯だけです。
- **そのほか:** `/mascots facts` で、マスコットに見えているものが書き出されます。それを [issue](https://github.com/DumiFlex/pixel-mascots/issues) に貼ってください。

くわしくは [README](../../../claude/README.md)（英語）にあります。

ファンが作ったものです。Anthropic とは関係ありません。
