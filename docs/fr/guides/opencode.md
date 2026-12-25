# Les mascottes dans OpenCode

[English](../../guides/opencode.md) · [中文](../../zh/guides/opencode.md) · [日本語](../../ja/guides/opencode.md) · [Español](../../es/guides/opencode.md) · **Français** · [Deutsch](../../de/guides/opencode.md) · [Русский](../../ru/guides/opencode.md) · [Português](../../pt/guides/opencode.md)

Elles vivent sur la zone de message d'[OpenCode](https://opencode.ai), dans l'app de bureau et dans le terminal, et montrent ce que font tes sessions.

Dans l'app de bureau :

<img src="../../guides/images/opencode-desktop.gif" width="800" alt="L'app de bureau d'OpenCode : Nook suspend des feuilles à un fil pendant qu'une question reçoit sa réponse et agite un drapeau à damier quand c'est fini. Bruno et Gus sont à côté">

Dans le terminal :

<img src="../../guides/images/opencode-terminal.gif" width="800" alt="OpenCode dans le terminal : Nook coupe un ruban et tire un feu d'artifice quand la réponse est prête, Rollo à côté de lui">

Il te faut OpenCode 2.6 ou plus récent, et Git. Le plugin est nouveau et **pas encore sur npm**, donc pour l'instant tu l'ajoutes depuis une copie de ce dépôt.

## Installation

1. Récupère le dépôt, dans un dossier où il peut rester :

   ```bash
   git clone https://github.com/DumiFlex/pixel-mascots.git
   ```

2. Ouvre le fichier de réglages d'OpenCode, ou crée-le s'il n'existe pas : `~/.config/opencode/opencode.json`. Sous Windows, `~` est ton dossier d'utilisateur, `C:\Users\you`.
3. Ajoute le dossier `opencode` du dépôt à `plugins`, avec son chemin complet. Si le fichier a d'autres réglages, garde-les et n'ajoute que cette ligne :

   ```json
   {
     "plugins": ["/home/you/pixel-mascots/opencode"]
   }
   ```

   Sous Windows, écris le chemin avec des barres obliques normales : `"C:/Users/you/pixel-mascots/opencode"`.

4. Ferme OpenCode et relance-le. L'app de bureau demande une fois s'il faut activer le plugin. Puis une fenêtre demande qui emménage.

## Premiers pas

- `/mascots` ouvre leur panneau, `/feed` donne une friandise à tout le monde.
- Dans l'app de bureau, la patte dans la barre de titre permet de nourrir, de faire rapporter et de demander des tours.
- Dans le terminal, ce sont de vraies images là où il sait les afficher (Kitty, Ghostty, WezTerm, foot, Windows Terminal 1.22 ou plus récent), et des caractères pleins partout ailleurs.
- Elles gênent ? **Settings › Sound** dans le panneau a un mode calme.
- Tu préfères ne voir personne ? Désactive **Settings › Mascots › Show mascots** et elles partent toutes jusqu'à ce que tu le réactives. Les niveaux et les tenues restent.

## Mettre à jour et supprimer

Pour mettre à jour, lance `git pull` dans le dossier `pixel-mascots` et relance OpenCode. L'app de bureau demande encore une fois s'il faut activer le plugin.

Pour le supprimer, enlève la ligne de `plugins` et relance OpenCode. Ensuite tu peux supprimer le dossier.

## Si quelque chose cloche

- **Il n'y a personne :** vérifie le chemin dans `opencode.json`. Il doit être complet et finir par `/opencode`.
- **Il n'y en a pas seulement dans l'app de bureau :** elle a demandé s'il fallait activer le plugin et attend un oui, après chaque mise à jour aussi.
- **Elles font de gros carrés dans le terminal :** le terminal ne sait pas afficher d'images, ou tu es dans tmux. **Settings › App** a des blocs plus fins.
- **Elles ont disparu après une mise à jour d'OpenCode :** son interface de plugins pour l'app de bureau est encore expérimentale. [Dis-le-nous](https://github.com/DumiFlex/pixel-mascots/issues).

Il y en a plus dans [son README](../../../opencode/README.md) (en anglais).
