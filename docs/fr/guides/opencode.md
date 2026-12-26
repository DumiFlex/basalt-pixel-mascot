# Les mascottes dans OpenCode

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · [日本語](../../ja/guides/opencode.md) · [Español](../../es/guides/opencode.md) · **Français** · [Deutsch](../../de/guides/opencode.md) · [Русский](../../ru/guides/opencode.md) · [Português](../../pt/guides/opencode.md)

Elles vivent sur la zone de message d'[OpenCode](https://opencode.ai), dans l'app de bureau et dans le terminal, et montrent ce que font tes sessions.

Dans l'app de bureau :

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="L'app de bureau d'OpenCode : Nook suspend des feuilles à un fil pendant qu'une question reçoit sa réponse et agite un drapeau à damier quand c'est fini. Bruno et Gus sont à côté">

Dans le terminal :

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="OpenCode dans le terminal : Nook coupe un ruban et tire un feu d'artifice quand la réponse est prête, Rollo à côté de lui">

Il te faut OpenCode 2.6 ou plus récent.

## Installation

Dans un terminal :

```bash
opencode plugin add opencode-pixel-mascots@latest
```

Avec `@latest` à la fin, OpenCode cherche une nouvelle version une fois par jour et l'installe tout seul.

Si tu n'as que l'app de bureau, ajoute-le à la main. Ouvre le fichier de réglages d'OpenCode, ou crée-le s'il n'existe pas : `~/.config/opencode/opencode.json`. Sous Windows, `~` est ton dossier utilisateur, `C:\Users\toi`. Si le fichier contient d'autres réglages, garde-les et ajoute seulement cette ligne :

```json
{
  "plugins": ["opencode-pixel-mascots@latest"]
}
```

Ferme OpenCode et relance-le. L'app de bureau demande une fois s'il faut activer le plugin. Puis une fenêtre demande qui emménage.

## Premiers pas

- `/mascots` ouvre leur panneau, `/feed` donne une friandise à tout le monde.
- Dans l'app de bureau, la patte dans la barre de titre permet de nourrir, de faire rapporter et de demander des tours.
- Dans le terminal, ce sont de vraies images là où il sait les afficher (Kitty, Ghostty, WezTerm, foot, Windows Terminal 1.22 ou plus récent), et des caractères pleins partout ailleurs.
- Elles gênent ? **Settings › Sound** dans le panneau a un mode calme.
- Tu préfères ne voir personne ? Désactive **Settings › Mascots › Show mascots** et elles partent toutes jusqu'à ce que tu le réactives. Les niveaux et les tenues restent.

## Mettre à jour et supprimer

Quand il y a une nouvelle version, l'une d'elles t'apporte un colis, et le panneau l'indique sur une ligne. L'interrupteur est sous **Settings › App**.

Avec `@latest`, comme ci-dessus, cela se fait tout seul. Pour mettre à jour tout de suite, choisis **Update** dans le panneau du terminal, ou lance :

```bash
opencode plugin update opencode-pixel-mascots
```

Relance ensuite OpenCode. L'app de bureau demande encore une fois s'il faut activer le plugin.

Pour le supprimer, enlève-le de `plugins` dans le fichier de réglages, ou lance ceci, puis relance OpenCode :

```bash
opencode plugin remove opencode-pixel-mascots@latest
```

Pas de `@latest` dans ton fichier de réglages ? Alors enlève-le ici aussi.

## Si quelque chose cloche

- **Il n'y a personne :** regarde dans `opencode.json`. `opencode-pixel-mascots` doit être sous `plugins`.
- **Il n'y en a pas seulement dans l'app de bureau :** elle a demandé s'il fallait activer le plugin et attend un oui, après chaque mise à jour aussi.
- **Elles font de gros carrés dans le terminal :** le terminal ne sait pas afficher d'images, ou tu es dans tmux. **Settings › App** a des blocs plus fins.
- **Elles ont disparu après une mise à jour d'OpenCode :** son interface de plugins pour l'app de bureau est encore expérimentale. [Dis-le-nous](https://github.com/DumiFlex/pixel-mascots/issues).

Il y en a plus dans [son README](../../../opencode/README.md) (en anglais).
