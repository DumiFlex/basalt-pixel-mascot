# Die Maskottchen auf deinem Windows-Desktop

[English](../../guides/windows.md) · [中文](../../zh/guides/windows.md) · [日本語](../../ja/guides/windows.md) · [Español](../../es/guides/windows.md) · [Français](../../fr/guides/windows.md) · **Deutsch** · [Русский](../../ru/guides/windows.md) · [Português](../../pt/guides/windows.md)

Eine eigene App: Sie laufen auf der Taskleiste und den Oberkanten deiner Fenster, egal welches Programm du benutzt.

<img src="../../guides/images/windows.gif" width="800" alt="Ein Windows-Desktop: Cobble fährt auf einem Fenster mit, das sich bewegt, Rollo läuft auf einem anderen, Bruno springt von der Taskleiste hoch, und Gus fliegt auf ein Fenster">

Es ist eine erste Testversion für Windows 10 und 11 und **noch nicht veröffentlicht**, also gibt es keinen Download. Du kannst sie selbst bauen.

## Bauen und installieren

Du brauchst [Git](https://git-scm.com) und [Node.js](https://nodejs.org) 24. In PowerShell:

```powershell
git clone https://github.com/DumiFlex/pixel-mascots.git
cd pixel-mascots
npm ci
cd desktop
npm ci
npm run dist
```

Das Installationsprogramm liegt dann in `desktop\dist` und heißt `Pixel-Mascots-Setup-` plus Version. Niemand hat es signiert, deshalb warnt Windows dich vielleicht: **Weitere Informationen**, dann **Trotzdem ausführen**. Um sie ohne Installation auszuprobieren, nimm `npm start` statt der letzten Zeile.

## Erste Schritte

- Klicke auf ein Maskottchen, um es zu kitzeln, zieh es irgendwohin, Rechtsklick öffnet sein Panel. Das Symbol neben der Uhr öffnet es auch. In seinem Menü schickst du alle weg und holst sie zurück.
- **Settings › Places** sagt für jedes Programm unter **Programs**, ob sie auf seinen Fenstern stehen dürfen. DeepSeek Harness ist von Anfang an ausgenommen, weil es eigene Maskottchen haben kann.
- Dort stehen auch die Bildschirme, die sie benutzen dürfen. **Settings › App** hat, ob sie mit Windows starten.
- Wenn etwas den Bildschirm füllt, ein Spiel oder ein Film, gehen sie weg und kommen danach zurück.
- Lieber gar niemand? Schalte **Settings › Mascots › Show mascots** aus, dann gehen alle weg, bis du es wieder einschaltest. Level und Kleidung bleiben.

<img src="../../guides/images/windows.png" width="320" alt="Das Panel der App: Cobble als Plumpudding, und Hüte zum Anprobieren">

## Aktualisieren und entfernen

Zum Aktualisieren führe `git pull` im Ordner `pixel-mascots` aus, baue die App noch einmal und starte das neue Installationsprogramm. Zum Entfernen deinstalliere **Pixel Mascots** in den Einstellungen von Windows. Level und Kleidung bleiben in `%APPDATA%\Pixel Mascots`; lösche den Ordner, wenn du sie nicht mehr willst.

## Wenn etwas nicht stimmt

- **Sie stehen still:** Animationen sind in Windows ausgeschaltet. **Settings › App** hat einen Schalter, damit sie sich trotzdem bewegen.
- **Sie meiden ein Programm:** Sieh ganz unten unter **Settings › Places** nach.

Was sie über dich weiß und wie sie gebaut ist, steht in [ihrer README](../../../desktop/README.md) (Englisch).
