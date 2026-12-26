# Die Maskottchen in OpenCode

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · [日本語](../../ja/guides/opencode.md) · [Español](../../es/guides/opencode.md) · [Français](../../fr/guides/opencode.md) · **Deutsch** · [Русский](../../ru/guides/opencode.md) · [Português](../../pt/guides/opencode.md)

Sie leben auf dem Nachrichtenfeld von [OpenCode](https://opencode.ai), in der Desktop-App und im Terminal, und zeigen, was deine Sitzungen tun.

In der Desktop-App:

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="Die Desktop-App von OpenCode: Nook hängt Zettel an eine Leine, während eine Frage beantwortet wird, und schwenkt eine Zielflagge, wenn sie fertig ist. Bruno und Gus stehen daneben">

Im Terminal:

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="OpenCode im Terminal: Nook schneidet ein Band durch und zündet ein Feuerwerk, wenn die Antwort fertig ist, Rollo steht daneben">

Du brauchst OpenCode 2.6 oder neuer.

## Installation

In einem Terminal:

```bash
opencode plugin add opencode-pixel-mascots@latest
```

Mit `@latest` am Ende sucht OpenCode einmal am Tag nach einer neuen Version und installiert sie selbst.

Wenn du nur die Desktop-App hast, trag es von Hand ein. Öffne die Einstellungsdatei von OpenCode oder lege sie an, wenn es keine gibt: `~/.config/opencode/opencode.json`. Unter Windows ist `~` dein Benutzerordner, `C:\Users\du`. Stehen schon andere Einstellungen in der Datei, behalte sie und füge nur diese Zeile hinzu:

```json
{
  "plugins": ["opencode-pixel-mascots@latest"]
}
```

Schließe OpenCode und starte es neu. Die Desktop-App fragt einmal, ob sie das Plugin aktivieren soll. Dann fragt ein Fenster, wer einzieht.

## Erste Schritte

- `/mascots` öffnet ihr Panel, `/feed` gibt allen einen Snack.
- In der Desktop-App gibt es über die Pfote in der Titelleiste Füttern, Bringen und Tricks.
- Im Terminal sind es echte Bilder, wo es sie anzeigen kann (Kitty, Ghostty, WezTerm, foot, Windows Terminal 1.22 oder neuer), und überall sonst Blockzeichen.
- Sind sie im Weg? Unter **Settings › Sound** im Panel gibt es einen Ruhemodus.
- Lieber gar niemand? Schalte **Settings › Mascots › Show mascots** aus, dann gehen alle weg, bis du es wieder einschaltest. Level und Kleidung bleiben.

## Aktualisieren und entfernen

Gibt es eine neue Version, bringt dir eins von ihnen ein Päckchen, und im Panel steht eine Zeile dazu. Den Schalter dafür hat **Settings › App**.

Mit `@latest`, wie oben, geschieht das von selbst. Um sofort zu aktualisieren, drücke **Update** im Panel des Terminals, oder führe dies aus:

```bash
opencode plugin update opencode-pixel-mascots
```

Starte OpenCode danach neu. Die Desktop-App fragt noch einmal, ob sie das Plugin aktivieren soll.

Zum Entfernen nimm es in der Einstellungsdatei aus `plugins` heraus, oder führe dies aus, und starte OpenCode neu:

```bash
opencode plugin remove opencode-pixel-mascots@latest
```

Steht in deiner Einstellungsdatei kein `@latest`? Dann lass es auch hier weg.

## Wenn etwas nicht stimmt

- **Niemand ist da:** Sieh in `opencode.json` nach. `opencode-pixel-mascots` muss unter `plugins` stehen.
- **Nur in der Desktop-App fehlen sie:** Sie hat gefragt, ob sie das Plugin aktivieren soll, und braucht ein Ja, auch nach jedem Update.
- **Im Terminal sehen sie klotzig aus:** Das Terminal kann keine Bilder anzeigen, oder du bist in tmux. **Settings › App** hat feinere Blöcke.
- **Nach einem Update von OpenCode waren sie weg:** Die Plugin-Schnittstelle der Desktop-App ist noch experimentell. [Sag uns Bescheid](https://github.com/DumiFlex/pixel-mascots/issues).

Mehr darüber steht in [seiner README](../../../opencode/README.md) (Englisch).
