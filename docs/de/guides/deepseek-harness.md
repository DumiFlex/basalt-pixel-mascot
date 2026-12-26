# Die Maskottchen in DeepSeek Harness

[English](../../guides/deepseek-harness.md) · [中文](../../zh/guides/deepseek-harness.md) · [日本語](../../ja/guides/deepseek-harness.md) · [Español](../../es/guides/deepseek-harness.md) · [Français](../../fr/guides/deepseek-harness.md) · **Deutsch** · [Русский](../../ru/guides/deepseek-harness.md) · [Português](../../pt/guides/deepseek-harness.md)

Sie stehen auf dem Nachrichtenfeld, zeigen, was deine Chats tun, bringen dir Dinge, essen, wachsen und spielen. Hier können sie am meisten.

<img src="../../guides/images/deepseek-harness.gif" width="800" alt="Moby auf dem Nachrichtenfeld von DeepSeek Harness: Er plumpst darauf, wenn eine Frage abgeschickt wird, bläst eine Fontäne, während die Antwort geschrieben wird, und singt, wenn sie fertig ist">

Du brauchst DeepSeek Harness (DSH) 0.2.2 oder neuer, als Desktop-App oder im Browser.

## Installation

1. Öffne in DSH **Plugins** in der Seitenleiste und drücke **Plugin hinzufügen**.
2. Gib `dsh-pixel-mascots` ein und installiere es.
3. Lade das Fenster neu. Ein kleines Fenster fragt, wer zuerst einzieht.

<img src="../../guides/images/deepseek-harness.png" width="640" alt="DeepSeek Harness mit dem Fenster, das fragt, wer zuerst einzieht: Salty, Rollo, Bruno, Gus, Moby, Brick, Nimbo oder Nook">

Oder in einem Terminal. DSH verwaltet Plugins pro Profil: `web` ist das im Browser, `desktop` das der App.

```bash
dsh plugin --profile web add dsh-pixel-mascots
dsh plugin --profile desktop add dsh-pixel-mascots
```

Starte DSH danach neu.

## Erste Schritte

- Klicke auf ein Maskottchen, um hallo zu sagen, zieh es woandershin oder wirf es.
- Ein Rechtsklick darauf oder die drei Punkte daneben öffnen sein Panel: Snacks, Outfits, was du gefunden hast, und die Einstellungen.
- Wenn ein Chat dich braucht, sagt es dir ein Maskottchen. Klicke darauf, um diesen Chat zu öffnen.
- Die anderen ziehen ein, wenn deine Level aufsteigen. In den **Einstellungen** im Panel kannst du alles sofort öffnen.

Zu viel los? Der Mond oben im Panel macht sie ruhig, der Lautsprecher schaltet den Ton aus. Lieber gar niemand? Schalte **Einstellungen › Maskottchen › Maskottchen zeigen** aus, dann gehen alle weg, bis du es wieder einschaltest. Level und Kleidung bleiben.

## Aktualisieren und entfernen

Gibt es eine neue Version, bringt dir eins von ihnen ein Päckchen, und im Panel steht eine Zeile dazu. Den Schalter dafür hat **Einstellungen › App**.

Der Knopf **Aktualisieren** im Panel führt zur Seite **Plugins**, wo du die neue Version installierst. Unter **Pixel-Maskottchen** dort: Der Schalter schaltet das Plugin aus, **Deinstallieren** entfernt es.

In einem Terminal füge es noch einmal hinzu, mit der Nummer der Version, die du willst:

```bash
dsh plugin --profile web add dsh-pixel-mascots@1.3.0
dsh plugin --profile web remove dsh-pixel-mascots
```

## Wenn etwas nicht stimmt

- **Niemand ist da:** Lade das Fenster neu und sieh auf der Seite **Plugins** nach, ob der Schalter der Pixel-Maskottchen an ist.
- **`required option '--profile <name>' not specified`:** Der Befehl braucht `--profile web` oder `--profile desktop`, wie oben.
- **Im Browser ist es da, in der App nicht, oder umgekehrt:** Installiere es auch im anderen Profil.

Alles, was sie können, und was das Plugin liest und behält, steht in [seiner README](../../../plugin/docs/de/README.md).
