# Die Maskottchen in OpenCode

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · [日本語](../../ja/guides/opencode.md) · [Español](../../es/guides/opencode.md) · [Français](../../fr/guides/opencode.md) · **Deutsch** · [Русский](../../ru/guides/opencode.md) · [Português](../../pt/guides/opencode.md)

Sie leben auf dem Nachrichtenfeld von [OpenCode](https://opencode.ai), in der Desktop-App und im Terminal, und zeigen, was deine Sitzungen tun.

In der Desktop-App:

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="Die Desktop-App von OpenCode: Nook hängt Zettel an eine Leine, während eine Frage beantwortet wird, und schwenkt eine Zielflagge, wenn sie fertig ist. Bruno und Gus stehen daneben">

Im Terminal:

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="OpenCode im Terminal: Nook schneidet ein Band durch und zündet ein Feuerwerk, wenn die Antwort fertig ist, Rollo steht daneben">

Du brauchst OpenCode 2.6 oder neuer und Git. Das Plugin ist neu und **noch nicht auf npm**, deshalb fügst du es vorerst aus einer Kopie dieses Repositorys hinzu.

## Installation

1. Hol dir das Repository, in einen Ordner, wo es bleiben kann:

   ```bash
   git clone https://github.com/DumiFlex/pixel-mascots.git
   ```

2. Öffne die Einstellungsdatei von OpenCode oder lege sie an, wenn es keine gibt: `~/.config/opencode/opencode.json`. Unter Windows ist `~` dein Benutzerordner, `C:\Users\you`.
3. Füge den Ordner `opencode` des Repositorys mit seinem ganzen Pfad zu `plugins` hinzu. Hat die Datei andere Einstellungen, behalte sie und ergänze nur diese Zeile:

   ```json
   {
     "plugins": ["/home/you/pixel-mascots/opencode"]
   }
   ```

   Schreib den Pfad unter Windows mit normalen Schrägstrichen: `"C:/Users/you/pixel-mascots/opencode"`.

4. Schließe OpenCode und starte es neu. Die Desktop-App fragt einmal, ob sie das Plugin aktivieren soll. Dann fragt ein Fenster, wer einzieht.

## Erste Schritte

- `/mascots` öffnet ihr Panel, `/feed` gibt allen einen Snack.
- In der Desktop-App gibt es über die Pfote in der Titelleiste Füttern, Bringen und Tricks.
- Im Terminal sind es echte Bilder, wo es sie anzeigen kann (Kitty, Ghostty, WezTerm, foot, Windows Terminal 1.22 oder neuer), und überall sonst Blockzeichen.
- Sind sie im Weg? Unter **Settings › Sound** im Panel gibt es einen Ruhemodus.
- Lieber gar niemand? Schalte **Settings › Mascots › Show mascots** aus, dann gehen alle weg, bis du es wieder einschaltest. Level und Kleidung bleiben.

## Aktualisieren und entfernen

Zum Aktualisieren führe `git pull` im Ordner `pixel-mascots` aus und starte OpenCode neu. Die Desktop-App fragt noch einmal, ob sie das Plugin aktivieren soll.

Zum Entfernen nimm die Zeile aus `plugins` heraus und starte OpenCode neu. Danach kannst du den Ordner löschen.

## Wenn etwas nicht stimmt

- **Niemand ist da:** Prüfe den Pfad in `opencode.json`. Es muss der ganze Pfad sein und auf `/opencode` enden.
- **Nur in der Desktop-App fehlen sie:** Sie hat gefragt, ob sie das Plugin aktivieren soll, und braucht ein Ja, auch nach jedem Update.
- **Im Terminal sehen sie klotzig aus:** Das Terminal kann keine Bilder anzeigen, oder du bist in tmux. **Settings › App** hat feinere Blöcke.
- **Nach einem Update von OpenCode waren sie weg:** Die Plugin-Schnittstelle der Desktop-App ist noch experimentell. [Sag uns Bescheid](https://github.com/DumiFlex/pixel-mascots/issues).

Mehr darüber steht in [seiner README](../../../opencode/README.md) (Englisch).
