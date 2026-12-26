<a href="https://dumiflex.github.io/pixel-mascots/together.html"><img src="https://dumiflex.github.io/pixel-mascots/site/banner.gif" width="100%" alt="一列に並んで何かたくらんでいる8体のマスコット"></a>

# DeepSeek Harness のピクセルマスコット

[English](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/README.md) · [中文](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/zh/README.md) · **日本語** · [Español](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/es/README.md) · [Français](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/fr/README.md) · [Deutsch](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/de/README.md) · [Русский](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/ru/README.md) · [Português](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/pt/README.md)

メッセージ入力欄の上で暮らす8体の小さなマスコットです。チャットのようすを見せ、あなたが必要なときは知らせてくれます。その合間に食べて、育って、遊んで、いたずらもします。

## インストール

DSH で **プラグイン** を開き、**プラグインを追加** を押して、この名前を入力し、ウィンドウを再読み込みします。

```
dsh-pixel-mascots
```

またはターミナルから。そのあと DSH を起動し直します。

```bash
dsh plugin --profile web add dsh-pixel-mascots      # ブラウザー
dsh plugin --profile desktop add dsh-pixel-mascots  # デスクトップアプリ
```

DSH 0.2.2 以降が必要です。新しいバージョンが出ると、マスコットが小包を持ってきて、パネルから **プラグイン** ページを開けます。困ったときは、[ガイド](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/ja/guides/deepseek-harness.md) にすべての手順があります。

<img src="https://dumiflex.github.io/pixel-mascots/docs/guides/images/deepseek-harness.gif" width="800" alt="DeepSeek Harness のメッセージ入力欄の上の Moby。質問を送ると飛び乗り、回答が書かれている間は潮を吹き、終わると歌います">

## だれが来るか

|                                                                                        |                                                                  |                                                                         |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ----------------------------------------------------------------------- |
| <img src="https://dumiflex.github.io/pixel-mascots/site/cobble.svg" width="40" alt=""> | [**Salty**](https://dumiflex.github.io/pixel-mascots/)           | 大きな帽子をかぶった小さな岩                                            |
| <img src="https://dumiflex.github.io/pixel-mascots/site/rollo.svg" width="40" alt="">  | [**Rollo**](https://dumiflex.github.io/pixel-mascots/rollo.html) | タイトルバーにもぶら下がるカメレオン                                    |
| <img src="https://dumiflex.github.io/pixel-mascots/site/bruno.svg" width="40" alt="">  | [**Bruno**](https://dumiflex.github.io/pixel-mascots/bruno.html) | カピバラと、仕事を全部こなす鳥                                          |
| <img src="https://dumiflex.github.io/pixel-mascots/site/gus.svg" width="40" alt="">    | [**Gus**](https://dumiflex.github.io/pixel-mascots/gus.html)     | 人のものを持っていくガチョウ                                            |
| <img src="https://dumiflex.github.io/pixel-mascots/site/moby.svg" width="40" alt="">   | [**Moby**](https://dumiflex.github.io/pixel-mascots/moby.html)   | 私たちが考えた DeepSeek。なくしたもののほとんどを飲み込んだ小さなクジラ |
| <img src="https://dumiflex.github.io/pixel-mascots/site/brick.svg" width="40" alt="">  | [**Brick**](https://dumiflex.github.io/pixel-mascots/brick.html) | 私たちが考えた Claude。小さな粘土のブロック                             |
| <img src="https://dumiflex.github.io/pixel-mascots/site/nimbo.svg" width="40" alt="">  | [**Nimbo**](https://dumiflex.github.io/pixel-mascots/nimbo.html) | 私たちが考えた ChatGPT。画面に顔が映る雲                                |
| <img src="https://dumiflex.github.io/pixel-mascots/site/nook.svg" width="40" alt="">   | [**Nook**](https://dumiflex.github.io/pixel-mascots/nook.html)   | 私たちが考えた OpenCode。小さな家で、中に誰かいます                     |

最初の1体はあなたが選びます。ほかのみんなは、その子のレベルが上がるとやってきます。設定で一度に全員を呼ぶこともできます。

## できること

- **チャットのようすがわかります。** 回答に合わせて考え、書き、ツールを使います。チャットがあなたを必要としているときはマスコットが知らせ、クリックするとそのチャットが開きます。
- **いるだけで楽しい。** ごはんをあげる、投げる、着せ替える。おたがいに何をするかも見ものです。
- **見つけるものがたくさん。** どのマスコットにも、自分だけの秘密と実績があります。
- **じゃまをしません。** 入力中はじっとして、ボタンの前からはどきます。静かモードもあります。音はワンクリックで消せます。
- **自分のマスコットを追加できます。** 数枚の画像から [作れます](https://dumiflex.github.io/pixel-mascots/make.html)。プログラミングは不要です。

## 使い方

- マスコットを **クリック** するとあいさつします。**ドラッグ** すると別の場所へ動かせて、投げることもできます。
- **右クリック**、または横の3つの点を押すと、パネルが開きます。おやつ、衣装、発見、設定があります。
- パネルの月は静かにするボタン、スピーカーは音、プラスは新しい仲間を呼ぶボタンです。

単独でも、Claude Code Style プラグインといっしょでも動きます。

<details>
<summary><b>すること全部</b></summary>

- **ようす。** 回答に合わせて考え、書き、ツールを使います。サブエージェントは小さな助手として現れます。チャットがあなたを必要としているときはマスコットが知らせ、クリックするとそのチャットが開きます。
- **お世話。** 回答が終わるとおやつがもらえます。ごはんと遊びで経験値が入ります。帽子、首に着けるもの、Salty なら杖も組み合わせられます。おなかをすかせて倒れることも、何かが失われることもありません。
- **遊ぶ。** 投げる、くすぐる、ボールをパスする。持ってきたものはクリックすると何かが起きます。置いたままにすると、自分たちで使います。
- **見る。** ポインターが近づくとそちらを見ます。目で追う子も、頭ごと向ける子もいます。設定で切れます。
- **みんなで。** パーティー、かけっこ、雪合戦をし、ヒーローに変装し、Salty の岩や Rollo の毛糸玉から逃げ、おたがいのものを使ったり、けったり、盗んだりします。かくれんぼやサッカーもするし、お風呂に入り、集合写真を撮り、帽子を取りかえ、ほかの子の秘密を見物して見せ場を奪い、最後は友だちかライバルになります。かけっことサッカーの審判は Bruno の鳥で、イエローカードもレッドカードも出します。バンドではそれぞれに楽器があり、マイクは Gus です。そしてスパイがワイヤーにぶら下がっていると、だれかが切ります。
- **性格。** Gus はみんなを追いかけ、寝ている子を鳴き声で起こし、魚を盗みます（Salty が釣るのは溶岩の魚）。Bruno は気にせず、Rollo は透明になり、Salty はやり返します。Moby は歌でみんなを眠らせ、Bruno の上は立ち心地がよく、氷の上をすべった子は、ほかの子がすべる氷を残していきます。
- **ペース。** イースターエッグやゲームなどの大きな場面は順番を待ち、めったに見られないネタはめったに出ません。
- **コイン。** レベルが上がるたびに1枚、会った日ごとにも1枚。ごくまれにマスコットが見つけることもあります。衣装、色、新しい種類のおやつは 1 から 5 枚です。
- **季節。** 新年、バレンタイン、春、イースター、夏、秋、ハロウィン、クリスマス、冬には、それぞれに着るものが届きます。季節が来れば無料でそのまま持っていられ、早くほしければ買えます。お祝いの時期には小さなものを自分で身に着け、毎日ちがうものになり、当日は衣装をまるごと着ます。
- **引っ越し。** 最初のマスコットはあなたが選びます。ほかのみんなは、いる子のレベルが上がるか、5 コインで早めにやってきます。設定ですぐに全部開くこともできます。
- **発見。** どのマスコットにも、自分だけの秘密と実績があります。見つけた秘密はオフにでき、そうするとクリックしたときだけ再生されます。
- **自分のマスコット。** 設定の _マスコットを追加_ には、マスコットファイル、Codex のペット、Aseprite のシートを入れられます。引っ越してくる前に動きを確かめられ、問題があれば何がおかしいか読めます。始めるにはアニメーション2つで十分です。手順のリストを書くと、イースターエッグ、特別な動き、ほかの子との場面が加わります。ポインターも見るし、用意された10種類の声の1つ、絵に合わせた音、バンドの楽器も持てます。[作り方](https://dumiflex.github.io/pixel-mascots/make.html): プログラミングは不要です。
- **ほかのプラグインから。** Hardware Monitor、Comfy Chat、Clean Paste が帽子、おやつ、芸、立てる場所を持ってきます。マスコットはそれらに反応し、グラフィックカードが熱くなると汗をかきます。どこから来たものかはバッジでわかり、プラグインごとにスイッチがあります。[自分のプラグインで使うには](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/other-plugins.md)。
- **音。** 最初からオンで、音量は半分です。昔の携帯ゲーム機のように、Gus は鳴き、Moby は歌い、Bruno の鳥はさえずります。マスコットを選ぶとあいさつします。パネルの上にあるスピーカーで消せて、その下のスライダーで音量を変えられます。音は両耳で同じに聞こえます。いる側から聞こえるようにするには、設定でステレオを選びます。どのアニメーションにも音があり、イースターエッグには専用の曲があり、いっしょにいるとそれぞれの声とパートでクリスマスの歌を歌います。入力中、静かモード、ページが隠れているときは何も聞こえません。
- **静かに。** じっと座らせる、縁からのぞくだけにする、隠れさせる。いつもか、2つの時刻の間だけにできます。最初の設定では、入力中はじっとしています。

Gus、Moby、Brick、Nimbo はメッセージやサイドバーのカードまで飛び、Rollo はタイトルバーの下にぶら下がり、みんなチャットの横に出ているものに登ります。だれでも好きな場所に置けます。足もとのページがなくなると落ちて、また登ってきます。

ボタンの前に立っていたらどきます。ポインターがボタンの上にあるときは透けて見えます。

チャットではパネルが右サイドバーのタブとして開き（DSH のものか dsh-better-sidebar のもの）、ほかの場所では小さなウィンドウになります。設定で、どこでもウィンドウにできます。設定の「最初からやり直す」は、1体または全員の進みぐあいを消します。

</details>

## 読むものと保存するもの

このウィンドウのチャットの状態（実行中、待機中、完了）を読みます。書かれている内容は読みません。1日に1回、DSH を通して npm に最新のバージョンを確認します（**設定 › アプリ** でオフにできます）。それ以外は何も送りません。設定と進みぐあいは、DSH のプロファイルとこのブラウザーに保存されます。

自分で追加したマスコットは、DSH のホームフォルダー（`~/.dsh`）の `pixel-mascots` にあるファイルです。そのためどのブラウザーでも使え、サインインしたあなただけが見られます。DSH にウェブサーバーがないところでは、このブラウザーに保存されます。マスコットファイルの中身は画像と手順のリストで、プログラムとして実行されることはありません。

## もっと

[新着情報](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/CHANGELOG.md)（英語） · [全員をライブで見る](https://dumiflex.github.io/pixel-mascots/together.html) · [Claude、ChatGPT、OpenCode、Windows のマスコット](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/ja/guides/README.md) · [問題を報告する](https://github.com/DumiFlex/pixel-mascots/issues)

リポジトリから使うには、クローンして `plugin` フォルダーを追加します: `dsh plugin --profile web add path/to/pixel-mascots/plugin`。

## クレジット

Salty は [Basalt](https://github.com/jesdga95/basalt) のマスコットをもとにしたファンメイドのマスコットです。Basalt プロジェクトとは関係ありません。Moby は DeepSeek のクジラをもとにしたファンメイドのマスコットです。DeepSeek とは関係ありません。Brick は Claude と、Claude Code のマスコット Clawd をもとにしたファンメイドのマスコットです。Anthropic とは関係ありません。Nimbo は ChatGPT と、Codex アプリの相棒をもとにしたファンメイドのマスコットです。OpenAI とは関係ありません。Nook は OpenCode のロゴをもとにしたファンメイドのマスコットです。OpenCode プロジェクトとは関係ありません。

Gus のいたずらの一部は Desktop Goose と Untitled Goose Game から着想を得ています。どちらとも関係ありません。Moby の芸の一部は Docker のクジラから着想を得ています。Docker とは関係ありません。イースターエッグや衣装の多くは映画、ゲーム、ミームへのオマージュで、絵はすべて自分たちで描いています。[クレジット](https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md)（英語）を見てください。

コードと絵は MIT ライセンスです。マスコットが何をもとにしているかは [NOTICE.md](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/NOTICE.md) にあります。
