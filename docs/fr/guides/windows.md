# Les mascottes sur ton bureau Windows

[English](../../guides/windows.md) · [中文](../../zh/guides/windows.md) · [日本語](../../ja/guides/windows.md) · [Español](../../es/guides/windows.md) · **Français** · [Deutsch](../../de/guides/windows.md) · [Русский](../../ru/guides/windows.md) · [Português](../../pt/guides/windows.md)

Une app à elles : elles marchent le long de la barre des tâches et du bord supérieur de tes fenêtres, quel que soit le programme.

<img src="../../guides/images/windows.gif" width="800" alt="Un bureau Windows : Cobble voyage sur une fenêtre qui bouge, Rollo marche sur une autre, Bruno saute depuis la barre des tâches et Gus vole jusqu'à une fenêtre">

C'est une première version de test pour Windows 10 et 11, **pas encore publiée**, donc il n'y a pas de téléchargement. Tu peux la compiler toi-même.

## Compiler et installer

Il te faut [Git](https://git-scm.com) et [Node.js](https://nodejs.org) 24. Dans PowerShell :

```powershell
git clone https://github.com/DumiFlex/pixel-mascots.git
cd pixel-mascots
npm ci
cd desktop
npm ci
npm run dist
```

Le programme d'installation est alors dans `desktop\dist`, nommé `Pixel-Mascots-Setup-` suivi de la version. Personne ne l'a signé, donc Windows peut t'avertir : **Informations complémentaires**, puis **Exécuter quand même**. Pour les essayer sans installer, utilise `npm start` à la place de la dernière ligne.

## Premiers pas

- Clique sur une mascotte pour la chatouiller, fais-la glisser où tu veux, fais un clic droit pour son panneau. L'icône près de l'horloge ouvre aussi le panneau. Son menu les fait toutes partir, puis revenir.
- **Settings › Places** dit pour chaque programme, sous **Programs**, si elles peuvent se tenir sur ses fenêtres. DeepSeek Harness est exclu dès le début, car il peut avoir ses propres mascottes.
- Les écrans qu'elles peuvent utiliser y sont aussi. **Settings › App** dit si elles démarrent avec Windows.
- Quand quelque chose remplit l'écran, un jeu ou un film, elles le quittent et reviennent après.
- Tu préfères ne voir personne ? Désactive **Settings › Mascots › Show mascots** et elles partent toutes jusqu'à ce que tu le réactives. Les niveaux et les tenues restent.

<img src="../../guides/images/windows.png" width="320" alt="Le panneau de l'app : Cobble en pudding de Noël, et des chapeaux à essayer">

## Mettre à jour et supprimer

Pour mettre à jour, lance `git pull` dans le dossier `pixel-mascots`, compile de nouveau et lance le nouveau programme d'installation. Pour la supprimer, désinstalle **Pixel Mascots** dans les paramètres de Windows. Niveaux et vêtements restent dans `%APPDATA%\Pixel Mascots` ; supprime ce dossier si tu n'en veux plus.

## Si quelque chose cloche

- **Elles ne bougent pas :** les animations sont désactivées dans Windows. **Settings › App** a un interrupteur pour qu'elles bougent quand même.
- **Elles évitent un programme :** regarde tout en bas de **Settings › Places**.

Ce qu'elle sait de toi, et comment elle est faite, est dans [son README](../../../desktop/README.md) (en anglais).
