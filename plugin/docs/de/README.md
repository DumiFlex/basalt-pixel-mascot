<a href="https://dumiflex.github.io/pixel-mascots/together.html"><img src="https://dumiflex.github.io/pixel-mascots/site/banner.gif" width="100%" alt="Alle acht Maskottchen in einer Reihe, sie führen nichts Gutes im Schilde"></a>

# Pixel-Maskottchen für DeepSeek Harness

[English](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/README.md) · [中文](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/zh/README.md) · [日本語](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/ja/README.md) · [Español](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/es/README.md) · [Français](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/fr/README.md) · **Deutsch** · [Русский](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/ru/README.md) · [Português](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/pt/README.md)

Acht kleine Maskottchen, die auf deinem Nachrichtenfeld leben. Sie zeigen, was deine Chats tun, sagen dir, wenn einer dich braucht, und zwischendurch essen, wachsen und spielen sie und stellen Unfug an.

## Installation

Öffne in DSH **Plugins**, drücke **Plugin hinzufügen**, gib diesen Namen ein und lade das Fenster neu:

```
dsh-pixel-mascots
```

Oder in einem Terminal, danach DSH neu starten:

```bash
dsh plugin --profile web add dsh-pixel-mascots      # im Browser
dsh plugin --profile desktop add dsh-pixel-mascots  # in der Desktop-App
```

Du brauchst DSH 0.2.2 oder neuer. Gibt es eine neue Version, bringt dir ein Maskottchen ein Päckchen, und das Panel führt dich zur Seite **Plugins**. Es klemmt? In der [Anleitung](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/de/guides/deepseek-harness.md) steht jeder Schritt.

<img src="https://dumiflex.github.io/pixel-mascots/docs/guides/images/deepseek-harness.gif" width="800" alt="Moby auf dem Nachrichtenfeld von DeepSeek Harness: Er plumpst darauf, wenn eine Frage abgeschickt wird, bläst eine Fontäne, während die Antwort geschrieben wird, und singt, wenn sie fertig ist">

## Wer einzieht

|                                                                                        |                                                                  |                                                                                                    |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| <img src="https://dumiflex.github.io/pixel-mascots/site/cobble.svg" width="40" alt=""> | [**Salty**](https://dumiflex.github.io/pixel-mascots/)           | ein kleiner Felsbrocken mit einem großen Hut                                                       |
| <img src="https://dumiflex.github.io/pixel-mascots/site/rollo.svg" width="40" alt="">  | [**Rollo**](https://dumiflex.github.io/pixel-mascots/rollo.html) | ein Chamäleon, das auch an der Titelleiste hängt                                                   |
| <img src="https://dumiflex.github.io/pixel-mascots/site/bruno.svg" width="40" alt="">  | [**Bruno**](https://dumiflex.github.io/pixel-mascots/bruno.html) | ein Capybara und der Vogel, der die ganze Arbeit macht                                             |
| <img src="https://dumiflex.github.io/pixel-mascots/site/gus.svg" width="40" alt="">    | [**Gus**](https://dumiflex.github.io/pixel-mascots/gus.html)     | eine Gans, die Dinge nimmt, die ihr nicht gehören                                                  |
| <img src="https://dumiflex.github.io/pixel-mascots/site/moby.svg" width="40" alt="">   | [**Moby**](https://dumiflex.github.io/pixel-mascots/moby.html)   | unsere Version von DeepSeek: ein kleiner Wal, der das meiste verschluckt hat, was du verloren hast |
| <img src="https://dumiflex.github.io/pixel-mascots/site/brick.svg" width="40" alt="">  | [**Brick**](https://dumiflex.github.io/pixel-mascots/brick.html) | unsere Version von Claude: ein kleiner Block aus Ton                                               |
| <img src="https://dumiflex.github.io/pixel-mascots/site/nimbo.svg" width="40" alt="">  | [**Nimbo**](https://dumiflex.github.io/pixel-mascots/nimbo.html) | unsere Version von ChatGPT: eine Wolke mit einem Gesicht auf einem Bildschirm                      |
| <img src="https://dumiflex.github.io/pixel-mascots/site/nook.svg" width="40" alt="">   | [**Nook**](https://dumiflex.github.io/pixel-mascots/nook.html)   | unsere Version von OpenCode: ein kleines Haus, und es ist jemand zu Hause                          |

Das erste suchst du aus. Die anderen folgen, wenn es Level aufsteigt, oder mit einer Einstellung alle auf einmal.

## Was du bekommst

- **Du siehst, was deine Chats tun.** Sie denken, schreiben und benutzen Werkzeuge im Takt der Antwort. Wenn ein Chat dich braucht, sagt es dir ein Maskottchen, und ein Klick darauf öffnet diesen Chat.
- **Es macht Spaß, sie um sich zu haben.** Füttere sie, wirf sie, zieh sie an und sieh zu, was sie einander antun.
- **Es gibt viel zu entdecken.** Jedes Maskottchen hat eigene Geheimnisse und Erfolge.
- **Sie sind dir nicht im Weg.** Sie halten still, während du tippst, gehen Knöpfen aus dem Weg und haben einen Ruhemodus. Der Ton ist mit einem Klick aus.
- **Du kannst eigene hinzufügen.** [Mach eines](https://dumiflex.github.io/pixel-mascots/make.html) aus ein paar Bildern, ganz ohne Programmieren.

## So geht es

- **Klicke** auf ein Maskottchen, um hallo zu sagen, **zieh** es woandershin oder wirf es.
- **Rechtsklick** darauf, oder die drei Punkte daneben, öffnet sein Panel: Snacks, Outfits, Funde und Einstellungen.
- Im Panel macht der Mond sie ruhig, der Lautsprecher ist der Ton, und das Plus lässt jemand Neuen herein.

Es funktioniert allein und neben dem Plugin Claude Code Style.

<details>
<summary><b>Alles, was sie tun</b></summary>

- **Status.** Sie denken, schreiben und benutzen Werkzeuge im Takt der Antwort. Subagenten erscheinen als kleine Helfer. Wenn ein Chat dich braucht, sagt es dir ein Maskottchen, und ein Klick darauf öffnet diesen Chat.
- **Pflege.** Fertige Antworten bringen Snacks. Füttern und Spielen gibt Erfahrung. Hut, etwas um den Hals und bei Salty ein Stab lassen sich mischen. Niemand verhungert, und nichts geht je verloren.
- **Spielen.** Wirf sie, kitzle sie, spiel ihnen den Ball zu. Was sie dir bringen, tut etwas, wenn du darauf klickst; lässt du es liegen, benutzen sie es selbst.
- **Schauen.** Kommt dein Zeiger in die Nähe, sehen sie ihn an, manche mit den Augen, manche mit dem ganzen Kopf. Eine Einstellung schaltet das aus.
- **Zusammen.** Sie feiern Partys, laufen um die Wette, machen Schneeballschlachten, verkleiden sich als Helden, rennen vor Saltys Felsbrocken und Rollos Wollknäuel weg und benutzen, treten oder klauen die Sachen der anderen. Sie spielen auch Verstecken und Fußball, baden, machen Gruppenfotos, tauschen Hüte, sehen sich die Geheimnisse der anderen an und stehlen ihnen die Show, und am Ende sind sie Freunde oder Rivalen. Bei Rennen und Fußball ist Brunos Vogel der Schiedsrichter, mit gelben und roten Karten. Die Band hat ein Instrument für jeden und Gus am Mikrofon. Und wenn der Spion an seinem Draht hängt, schneidet ihn jemand durch.
- **Charaktere.** Gus jagt die anderen, honkt Schläfer wach und klaut Fische (Salty fängt Lavafische). Bruno ist alles egal, Rollo macht sich unsichtbar, Salty schlägt zurück. Moby singt alle in den Schlaf, auf Bruno steht man gut, und wer über das Eis rutscht, lässt welches liegen, auf dem die anderen ausrutschen.
- **Tempo.** Easter Eggs, Spiele und andere große Szenen warten, bis sie dran sind, und seltene Gags bleiben selten.
- **Münzen.** Jedes neue Level bringt eine Münze, jeder Tag, an dem ihr euch seht, auch, und ganz selten findet ein Maskottchen eine. Outfits, Farben und neue Snacksorten kosten 1 bis 5.
- **Saison.** Neujahr, Valentinstag, Frühling, Ostern, Sommer, Herbst, Halloween, Weihnachten und Winter bringen jedem etwas zum Anziehen. Es ist kostenlos, sobald die Saison da ist, und bleibt dann ihres, oder du kaufst es früher. Zu Festzeiten ziehen sie von selbst etwas Kleines an, jeden Tag etwas anderes, und am Tag selbst das ganze Kostüm.
- **Einziehen.** Dein erstes Maskottchen suchst du aus. Die anderen folgen, wenn deine Level aufsteigen, oder früher für 5 Münzen. Eine Einstellung öffnet alles sofort.
- **Funde.** Jedes Maskottchen hat eigene Geheimnisse und Erfolge. Ein gefundenes Geheimnis kannst du abschalten, dann läuft es nur, wenn du darauf klickst.
- **Eigene.** In den Einstellungen nimmt _Maskottchen hinzufügen_ eine Maskottchendatei, ein Codex-Pet oder ein Sheet aus Aseprite. Du siehst, wie es sich bewegt, bevor es einzieht, und liest, was nicht stimmt, wenn etwas nicht stimmt. Zwei Animationen reichen für den Anfang, und eine Liste von Schritten gibt ihm Easter Eggs, besondere Tricks und Szenen mit den anderen. Es schaut auch deinem Zeiger nach und kann eine von zehn fertigen Stimmen, Geräusche zu seinen Bildern und ein Instrument für die Band haben. [Mach eines](https://dumiflex.github.io/pixel-mascots/make.html): ganz ohne Programmieren.
- **Aus anderen Plugins.** Hardware Monitor, Comfy Chat und Clean Paste bringen Hüte, Snacks, Tricks und Plätze zum Stehen mit, und die Maskottchen reagieren auf sie: Sie schwitzen, wenn deine Grafikkarte heiß wird. Ein Schild sagt, woher etwas kommt, und jedes Plugin hat einen Schalter. [Für dein eigenes Plugin](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/other-plugins.md).
- **Ton.** Von Anfang an eingeschaltet, mit halber Lautstärke: Gus honkt, Moby singt und Brunos Vogel zwitschert, wie auf einer alten Handkonsole. Wähle ein Maskottchen, und es sagt hallo. Der Lautsprecher oben im Panel schaltet ihn aus, der Regler darunter stellt die Lautstärke ein. Sie klingen auf beiden Ohren gleich. Willst du sie von der Seite hören, auf der sie sind, wähle in den Einstellungen Stereo. Jede Animation hat ihre Geräusche, Easter Eggs haben eigene Melodien, und zusammen singen sie ein Weihnachtslied, jeder mit eigener Stimme und eigenem Part. Während du tippst, im Ruhemodus oder wenn die Seite verdeckt ist, ist nichts zu hören.
- **Ruhe.** Lass sie stillsitzen, nur über den Rand schauen oder sich verstecken, immer oder zwischen zwei Uhrzeiten. Von Haus aus halten sie still, während du tippst.

Gus, Moby, Brick und Nimbo fliegen zu deinen Nachrichten und zu den Karten in der Seitenleiste hinauf, Rollo hängt unter der Titelleiste, alle klettern auf das, was neben dem Chat angezeigt wird, und du kannst jeden überall hinsetzen. Verschwindet eine Seite unter ihren Füßen, fallen sie und klettern zurück.

Sie gehen von Knöpfen weg, vor denen sie stehen, und werden durchsichtig, wenn dein Zeiger auf einem ist.

In einem Chat öffnet sich das Panel als Tab der rechten Seitenleiste (der von DSH oder der von dsh-better-sidebar), sonst als kleines Fenster; mit einer Einstellung bleibt es überall ein Fenster. In den Einstellungen löscht „Neu anfangen“ den Fortschritt eines Maskottchens oder aller.

</details>

## Was es liest und behält

Es liest den Zustand deiner Chats in diesem Fenster (läuft, wartet, fertig), nicht, was darin steht. Einmal am Tag lässt es DSH bei npm nach der neuesten Version fragen; **Einstellungen › App** kann das abschalten. Sonst sendet es nichts. Einstellungen und Fortschritt bleiben in deinem DSH-Profil und in diesem Browser.

Maskottchen, die du selbst hinzufügst, sind Dateien in `pixel-mascots` in deinem DSH-Ordner (`~/.dsh`), also hat sie jeder Browser, und nur du kommst angemeldet an sie heran. Wo DSH keinen Webserver hat, behält dieser Browser sie. Eine Maskottchendatei enthält Bilder und eine Liste von Schritten, und nichts darin wird je als Programm ausgeführt.

## Mehr

[Was ist neu](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/CHANGELOG.md) (Englisch) · [Alle live sehen](https://dumiflex.github.io/pixel-mascots/together.html) · [Maskottchen in Claude, ChatGPT, OpenCode und unter Windows](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/de/guides/README.md) · [Ein Problem melden](https://github.com/DumiFlex/pixel-mascots/issues)

Um es aus dem Repository zu nutzen, klone es und füge den Ordner `plugin` hinzu: `dsh plugin --profile web add path/to/pixel-mascots/plugin`.

## Danksagung

Salty ist ein Fan-Maskottchen nach dem Vorbild des Maskottchens von [Basalt](https://github.com/jesdga95/basalt). Keine Verbindung zum Basalt-Projekt. Moby ist ein Fan-Maskottchen nach dem Vorbild des DeepSeek-Wals. Keine Verbindung zu DeepSeek. Brick ist ein Fan-Maskottchen nach dem Vorbild von Claude und von Clawd, dem Maskottchen von Claude Code. Keine Verbindung zu Anthropic. Nimbo ist ein Fan-Maskottchen nach dem Vorbild von ChatGPT und des Begleiters in der Codex-App. Keine Verbindung zu OpenAI. Nook ist ein Fan-Maskottchen nach dem Vorbild des OpenCode-Logos. Keine Verbindung zum OpenCode-Projekt.

Einige Tricks von Gus sind von Desktop Goose und Untitled Goose Game inspiriert. Keine Verbindung zu ihnen. Einige Tricks von Moby sind vom Wal von Docker inspiriert. Keine Verbindung dazu. Viele Easter Eggs und Kostüme sind eine Verbeugung vor Filmen, Spielen und Memes, alle in unseren eigenen Zeichnungen: siehe die [Danksagungen](https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md) (Englisch).

Der Code und die Zeichnungen stehen unter der MIT-Lizenz. In [NOTICE.md](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/NOTICE.md) steht, worauf die Maskottchen beruhen.
