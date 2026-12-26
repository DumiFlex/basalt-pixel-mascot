# Les mascottes dans Claude

[English](../../guides/claude.md) · [中文](../../zh/guides/claude.md) · [日本語](../../ja/guides/claude.md) · [Español](../../es/guides/claude.md) · **Français** · [Deutsch](../../de/guides/claude.md) · [Русский](../../ru/guides/claude.md) · [Português](../../pt/guides/claude.md)

Elles vivent sur la zone de message, dans l'onglet Code de l'app de bureau de [Claude](https://claude.com/download), et réagissent à ce que fait Claude.

<img src="../../guides/images/claude.gif" width="800" alt="Brick pose des briques pendant qu'une question reçoit sa réponse et danse quand c'est fini. Gus et Rollo travaillent à côté">

Filmé dans notre fenêtre de test, avec un chat inventé.

Il te faut Claude Code 2.1.331 ou plus récent. Elles apparaissent dans les sessions sur ton propre ordinateur, pas dans le cloud ni dans un terminal.

## Installation

Dans un terminal :

```bash
claude plugin install pixel-mascots --marketplace DumiFlex/claude-plugins
```

Si tu n'as que l'app de bureau, ajoute-le à la main. Ouvre le fichier de réglages de Claude Code, ou crée-le s'il n'existe pas : `~/.claude/settings.json`. Sous Windows, `~` est ton dossier utilisateur, `C:\Users\toi`. Si le fichier contient d'autres réglages, garde-les et ajoute ces deux-là :

```json
{
  "extraKnownMarketplaces": {
    "dumiflex": { "source": { "source": "github", "repo": "DumiFlex/claude-plugins" }, "autoUpdate": true }
  },
  "enabledPlugins": { "pixel-mascots@dumiflex": true }
}
```

Avec `autoUpdate`, Claude Code récupère les nouvelles versions tout seul.

Commence ensuite une nouvelle session dans l'onglet Code. Une session déjà ouverte ne les reçoit pas. Si tu les as ajoutées à la main, il faut deux nouvelles sessions : la première ne fait que les télécharger.

## Premiers pas

- `/mascots` ouvre leur panneau : soins, tenues, trouvailles et réglages.
- Attrape-en une avec la souris et lâche-la, ou lance-la.
- Le son est coupé jusqu'à ce que tu l'actives sous **Settings › Sound**.
- Tu préfères ne voir personne ? Désactive **Settings › Mascots › Show mascots** et elles partent toutes jusqu'à ce que tu le réactives. Les niveaux et les tenues restent.

## Mettre à jour et supprimer

Quand il y a une nouvelle version, l'une d'elles t'apporte un colis, et le panneau l'indique sur une ligne. L'interrupteur est sous **Settings › App**.

Avec `"autoUpdate": true` dans le fichier de réglages, comme ci-dessus, Claude Code les met à jour tout seul. Sinon :

```bash
claude plugin marketplace update dumiflex
claude plugin update pixel-mascots@dumiflex
```

Commence ensuite une nouvelle session.

Pour les supprimer :

```bash
claude plugin uninstall pixel-mascots@dumiflex
```

Si tu les as ajoutées à la main, enlève les deux entrées du fichier de réglages.

## Si quelque chose cloche

- **Il n'y a personne :** les sessions dans le cloud et les projets partagés ne peuvent pas les montrer. Commence une nouvelle session sur ton propre ordinateur.
- **Elles sont coupées en haut :** Claude leur donne une bande de hauteur fixe au-dessus de la zone de message, et rien en dehors.
- **Autre chose :** `/mascots facts` note ce qu'elles voient. Mets-le dans [une issue](https://github.com/DumiFlex/pixel-mascots/issues).

Il y en a plus dans [son README](../../../claude/README.md) (en anglais).

Fait par des fans. Sans lien avec Anthropic.
