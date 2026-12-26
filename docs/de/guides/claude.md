# Die Maskottchen in Claude

[English](../../guides/claude.md) · [中文](../../zh/guides/claude.md) · [日本語](../../ja/guides/claude.md) · [Español](../../es/guides/claude.md) · [Français](../../fr/guides/claude.md) · **Deutsch** · [Русский](../../ru/guides/claude.md) · [Português](../../pt/guides/claude.md)

Sie leben auf dem Nachrichtenfeld im Code-Tab der Desktop-App von [Claude](https://claude.com/download) und reagieren auf das, was Claude tut.

<img src="../../guides/images/claude.gif" width="800" alt="Brick mauert, während eine Frage beantwortet wird, und tanzt, wenn sie fertig ist. Gus und Rollo arbeiten daneben">

Gefilmt in unserem Testfenster, mit einem erfundenen Chat.

Du brauchst Claude Code 2.1.331 oder neuer. Sie erscheinen in Sitzungen auf deinem eigenen Computer, nicht in der Cloud und nicht im Terminal.

## Installation

In einem Terminal:

```bash
claude plugin install pixel-mascots --marketplace DumiFlex/claude-plugins
```

Wenn du nur die Desktop-App hast, trag es von Hand ein. Öffne die Einstellungsdatei von Claude Code oder lege sie an, wenn es keine gibt: `~/.claude/settings.json`. Unter Windows ist `~` dein Benutzerordner, `C:\Users\du`. Stehen schon andere Einstellungen in der Datei, behalte sie und füge diese beiden hinzu:

```json
{
  "extraKnownMarketplaces": {
    "dumiflex": { "source": { "source": "github", "repo": "DumiFlex/claude-plugins" }, "autoUpdate": true }
  },
  "enabledPlugins": { "pixel-mascots@dumiflex": true }
}
```

Mit `autoUpdate` holt Claude Code neue Versionen von selbst.

Starte dann eine neue Sitzung im Code-Tab. Eine schon offene Sitzung bekommt sie nicht. Hast du sie von Hand eingetragen, braucht es zwei neue Sitzungen: Die erste holt sie nur.

## Erste Schritte

- `/mascots` öffnet ihr Panel: Pflege, Outfits, Funde und Einstellungen.
- Nimm eines mit der Maus hoch und lass es los, oder wirf es.
- Der Ton ist aus, bis du ihn unter **Settings › Sound** einschaltest.
- Lieber gar niemand? Schalte **Settings › Mascots › Show mascots** aus, dann gehen alle weg, bis du es wieder einschaltest. Level und Kleidung bleiben.

## Aktualisieren und entfernen

Gibt es eine neue Version, bringt dir eins von ihnen ein Päckchen, und im Panel steht eine Zeile dazu. Den Schalter dafür hat **Settings › App**.

Mit `"autoUpdate": true` in der Einstellungsdatei, wie oben, aktualisiert Claude Code sie selbst. Sonst:

```bash
claude plugin marketplace update dumiflex
claude plugin update pixel-mascots@dumiflex
```

Starte danach eine neue Sitzung.

Zum Entfernen:

```bash
claude plugin uninstall pixel-mascots@dumiflex
```

Hast du sie von Hand eingetragen, nimm die beiden Einträge wieder aus der Einstellungsdatei.

## Wenn etwas nicht stimmt

- **Niemand ist da:** Sitzungen in der Cloud und geteilte Projekte können sie nicht zeigen. Starte eine neue Sitzung auf deinem eigenen Computer.
- **Oben sind sie abgeschnitten:** Claude gibt ihnen einen Streifen mit fester Höhe über dem Nachrichtenfeld, und nichts außerhalb.
- **Etwas anderes:** `/mascots facts` schreibt auf, was sie sehen. Schick uns das in [einem Issue](https://github.com/DumiFlex/pixel-mascots/issues).

Mehr darüber steht in [seiner README](../../../claude/README.md) (Englisch).

Von Fans gemacht. Nicht mit Anthropic verbunden.
