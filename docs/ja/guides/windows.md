# Windows デスクトップのマスコット

[English](../../guides/windows.md) · [中文](../../zh/guides/windows.md) · **日本語** · [Español](../../es/guides/windows.md) · [Français](../../fr/guides/windows.md) · [Deutsch](../../de/guides/windows.md) · [Русский](../../ru/guides/windows.md) · [Português](../../pt/guides/windows.md)

専用のアプリです。どのプログラムを使っていても、タスクバーとウィンドウの上の縁を歩きます。

<img src="../../guides/images/windows.gif" width="800" alt="Windows のデスクトップ。Cobble は動くウィンドウに乗り、Rollo は別のウィンドウの上を歩き、Bruno はタスクバーから飛び上がり、Gus はウィンドウへ飛んでいきます">

Windows 10 と 11 向けの最初のテスト版で、**まだ公開されていません**。そのためダウンロードはありませんが、自分でビルドできます。

## ビルドとインストール

[Git](https://git-scm.com) と [Node.js](https://nodejs.org) 24 が必要です。PowerShell で:

```powershell
git clone https://github.com/DumiFlex/pixel-mascots.git
cd pixel-mascots
npm ci
cd desktop
npm ci
npm run dist
```

インストーラーは `desktop\dist` にでき、名前は `Pixel-Mascots-Setup-` とバージョンです。署名がないため、Windows が警告することがあります。**詳細情報**、続けて **実行** を押してください。インストールせずに試すには、最後の行の代わりに `npm start` を使います。

## 最初にすること

- マスコットをクリックするとくすぐれます。好きな場所へドラッグでき、右クリックでパネルが開きます。時計のそばのアイコンからもパネルを開けます。そのメニューで全員を帰したり、呼び戻したりできます。
- **Settings › Places** の **Programs** では、プログラムごとに、そのウィンドウの上に立ってよいかを決めます。DeepSeek Harness は自分のマスコットを持てるので、最初から外してあります。
- 使ってよい画面もそこにあります。**Settings › App** では、Windows といっしょに起動するかどうかを決めます。
- ゲームや映画などが画面いっぱいになると、いなくなって、あとで戻ってきます。
- 誰もいないほうがいいですか？**Settings › Mascots › Show mascots** をオフにすると、またオンにするまで全員いなくなります。レベルと服は残ります。

<img src="../../guides/images/windows.png" width="320" alt="アプリのパネル。クリスマスプディングになった Cobble と、試せる帽子">

## 更新と削除

更新するには、`pixel-mascots` フォルダーで `git pull` を実行し、もう一度ビルドして、新しいインストーラーを実行します。削除するには、Windows の設定で **Pixel Mascots** をアンインストールします。レベルと服は `%APPDATA%\Pixel Mascots` に残ります。いらなければそのフォルダーを消してください。

## うまくいかないとき

- **動かない:** Windows でアニメーションがオフになっています。**Settings › App** に、それでも動かすスイッチがあります。
- **あるプログラムを避ける:** **Settings › Places** のいちばん下を見てください。

アプリがあなたについて知ることと、どう作られているかは [README](../../../desktop/README.md)（英語）にあります。
