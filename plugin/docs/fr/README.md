<a href="https://dumiflex.github.io/pixel-mascots/together.html"><img src="https://dumiflex.github.io/pixel-mascots/site/banner.gif" width="100%" alt="Les huit mascottes en rang, elles préparent un mauvais coup"></a>

# Mascottes en pixels pour DeepSeek Harness

[English](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/README.md) · [中文](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/zh/README.md) · [日本語](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/ja/README.md) · [Español](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/es/README.md) · **Français** · [Deutsch](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/de/README.md) · [Русский](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/ru/README.md) · [Português](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/docs/pt/README.md)

Huit petites mascottes qui vivent sur ta zone de message. Elles montrent ce que font tes chats, te préviennent quand l'un d'eux a besoin de toi, et entre-temps elles mangent, grandissent, jouent et font des bêtises.

## Installation

Dans DSH, ouvre **Plugins**, clique sur **Ajouter un plugin**, saisis ce nom et recharge la fenêtre :

```
dsh-pixel-mascots
```

Ou depuis un terminal, puis redémarre DSH :

```bash
dsh plugin --profile web add dsh-pixel-mascots      # dans le navigateur
dsh plugin --profile desktop add dsh-pixel-mascots  # dans l'app de bureau
```

Il te faut DSH 0.2.2 ou plus récent. Quand il y a une nouvelle version, une mascotte t'apporte un colis et le panneau te mène à la page **Plugins**. Bloqué ? Le [guide](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/fr/guides/deepseek-harness.md) donne toutes les étapes.

<img src="https://dumiflex.github.io/pixel-mascots/docs/guides/images/deepseek-harness.gif" width="800" alt="Moby sur la zone de message de DeepSeek Harness : il tombe dessus quand une question part, souffle un jet d'eau pendant que la réponse s'écrit et chante quand elle est finie">

## Qui emménage

|                                                                                        |                                                                  |                                                                                            |
| -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| <img src="https://dumiflex.github.io/pixel-mascots/site/cobble.svg" width="40" alt=""> | [**Salty**](https://dumiflex.github.io/pixel-mascots/)           | un petit rocher avec un grand chapeau                                                      |
| <img src="https://dumiflex.github.io/pixel-mascots/site/rollo.svg" width="40" alt="">  | [**Rollo**](https://dumiflex.github.io/pixel-mascots/rollo.html) | un caméléon qui se pend aussi à la barre de titre                                          |
| <img src="https://dumiflex.github.io/pixel-mascots/site/bruno.svg" width="40" alt="">  | [**Bruno**](https://dumiflex.github.io/pixel-mascots/bruno.html) | un capybara, et l'oiseau qui fait tout le travail                                          |
| <img src="https://dumiflex.github.io/pixel-mascots/site/gus.svg" width="40" alt="">    | [**Gus**](https://dumiflex.github.io/pixel-mascots/gus.html)     | une oie qui prend des choses qui ne sont pas à elle                                        |
| <img src="https://dumiflex.github.io/pixel-mascots/site/moby.svg" width="40" alt="">   | [**Moby**](https://dumiflex.github.io/pixel-mascots/moby.html)   | notre version de DeepSeek : une petite baleine qui a avalé presque tout ce que tu as perdu |
| <img src="https://dumiflex.github.io/pixel-mascots/site/brick.svg" width="40" alt="">  | [**Brick**](https://dumiflex.github.io/pixel-mascots/brick.html) | notre version de Claude : un petit bloc d'argile                                           |
| <img src="https://dumiflex.github.io/pixel-mascots/site/nimbo.svg" width="40" alt="">  | [**Nimbo**](https://dumiflex.github.io/pixel-mascots/nimbo.html) | notre version de ChatGPT : un nuage avec un visage sur un écran                            |
| <img src="https://dumiflex.github.io/pixel-mascots/site/nook.svg" width="40" alt="">   | [**Nook**](https://dumiflex.github.io/pixel-mascots/nook.html)   | notre version d'OpenCode : une petite maison, et il y a quelqu'un                          |

Tu choisis la première. Les autres suivent quand elle gagne des niveaux, ou toutes d'un coup avec un réglage.

## Ce que tu y gagnes

- **Tu vois ce que font tes chats.** Elles réfléchissent, écrivent et utilisent des outils en même temps que la réponse. Quand un chat a besoin de toi, une mascotte le dit, et un clic dessus ouvre ce chat.
- **Elles sont amusantes.** Nourris-les, lance-les, habille-les, et regarde ce qu'elles se font entre elles.
- **Il y a beaucoup à trouver.** Chaque mascotte a ses propres secrets et succès.
- **Elles ne te gênent pas.** Elles se tiennent tranquilles pendant que tu écris, s'écartent des boutons et ont un mode calme. Un clic coupe le son.
- **Tu peux ajouter les tiennes.** [Crée-en une](https://dumiflex.github.io/pixel-mascots/make.html) à partir de quelques images, sans programmer.

## Comment s'en servir

- **Clique** sur une mascotte pour lui dire bonjour, **fais-la glisser** pour la mettre ailleurs, ou lance-la.
- **Clic droit** dessus, ou les trois points à côté, pour son panneau : friandises, tenues, trouvailles et réglages.
- Dans le panneau, la lune les calme, le haut-parleur est le son, et le plus fait entrer quelqu'un de nouveau.

Il marche tout seul et à côté du plugin Claude Code Style.

<details>
<summary><b>Tout ce qu'elles font</b></summary>

- **État.** Elles réfléchissent, écrivent et utilisent des outils en même temps que la réponse. Les sous-agents apparaissent comme de petits assistants. Quand un chat a besoin de toi, une mascotte le dit, et un clic dessus ouvre ce chat.
- **Soins.** Les réponses terminées rapportent des friandises. Nourrir et jouer donne de l'expérience. Un chapeau, quelque chose autour du cou et, pour Salty, un bâton peuvent se mélanger. Personne ne meurt de faim et rien n'est jamais perdu.
- **Jeu.** Lance-les, chatouille-les, passe-leur le ballon. Ce qu'elles t'apportent fait quelque chose quand tu cliques dessus ; si tu le laisses traîner, elles s'en servent elles-mêmes.
- **Regard.** Quand ton pointeur s'approche, elles le regardent, certaines avec les yeux, d'autres avec toute la tête. Un réglage arrête cela.
- **Ensemble.** Elles font la fête, la course, des batailles de boules de neige, se déguisent en héros, fuient le rocher de Salty et la pelote de Rollo, et utilisent, poussent ou volent les affaires des autres. Elles jouent aussi à cache-cache et au football, prennent des bains et des photos de groupe, échangent leurs chapeaux, regardent les secrets des autres et leur volent la vedette, et finissent amies ou rivales. Aux courses et au football, l'oiseau de Bruno est l'arbitre, avec cartons jaunes et rouges. L'orchestre a un instrument pour chacune, et Gus au micro. Et quand l'espion pend à son fil, quelqu'un le coupe.
- **Caractères.** Gus poursuit les autres, réveille les dormeurs en cacardant et vole du poisson (Salty attrape des poissons de lave). Bruno s'en fiche, Rollo se rend invisible, Salty riposte. Moby endort tout le monde en chantant, Bruno est confortable pour se tenir dessus, et qui glisse sur la glace en laisse un peu pour faire glisser les autres.
- **Rythme.** Les easter eggs, les jeux et les autres grandes scènes attendent leur tour, et les gags rares restent rares.
- **Pièces.** Chaque nouveau niveau rapporte une pièce, chaque jour où vous vous voyez aussi, et très rarement une mascotte en trouve une. Tenues, couleurs et nouvelles sortes de friandises coûtent de 1 à 5.
- **Saisons.** Nouvel An, Saint-Valentin, printemps, Pâques, été, automne, Halloween, Noël et hiver apportent à chacune quelque chose à porter. C'est gratuit dès que la saison est là et elles le gardent, ou tu l'achètes avant. En période de fête, elles mettent d'elles-mêmes un petit quelque chose, différent chaque jour, et le costume entier le jour même.
- **Emménager.** Tu choisis ta première mascotte. Les autres suivent quand celles que tu as gagnent des niveaux, ou plus tôt pour 5 pièces. Un réglage ouvre tout de suite tout.
- **Trouvailles.** Chaque mascotte a ses propres secrets et succès. Un secret trouvé peut être désactivé, pour ne se jouer que quand tu cliques dessus.
- **Les tiennes.** Dans les réglages, _Ajouter une mascotte_ accepte un fichier de mascotte, un pet Codex ou une planche d'Aseprite. Tu la vois bouger avant qu'elle emménage, et tu lis ce qui ne va pas si quelque chose ne va pas. Deux animations suffisent pour commencer, et une liste d'étapes lui donne des easter eggs, des mouvements spéciaux et des scènes avec les autres. Elle regarde aussi ton pointeur, et peut avoir une des dix voix toutes prêtes, des sons sur ses images et un instrument pour l'orchestre. [Crée-en une](https://dumiflex.github.io/pixel-mascots/make.html) : sans programmer.
- **D'autres plugins.** Hardware Monitor, Comfy Chat et Clean Paste apportent des chapeaux, des friandises, des tours et des endroits où se tenir, et les mascottes y réagissent : elles transpirent quand ta carte graphique chauffe. Une étiquette dit d'où vient chaque chose, et chaque plugin a un interrupteur. [Pour ton propre plugin](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/other-plugins.md).
- **Son.** Activé dès le début, à mi-volume : Gus cacarde, Moby chante et l'oiseau de Bruno gazouille, comme sur une vieille console portable. Choisis une mascotte et elle dit bonjour. Le haut-parleur en haut du panneau le coupe, et le curseur en dessous règle le volume. Le son est le même dans les deux oreilles. Pour les entendre du côté où elles sont, choisis stéréo dans les réglages. Chaque animation a ses sons, les easter eggs ont leurs propres airs, et ensemble elles chantent un chant de Noël, chacune avec sa voix et sa partie. On n'entend rien pendant que tu écris, en mode calme ou quand la page est cachée.
- **Calme.** Laisse-les assises, juste à regarder par-dessus le bord, ou cachées, toujours ou entre deux heures. Par défaut, elles se tiennent tranquilles pendant que tu écris.

Gus, Moby, Brick et Nimbo volent jusqu'à tes messages et aux cartes de la barre latérale, Rollo se pend sous la barre de titre, tout le monde grimpe sur ce qui s'affiche à côté du chat, et tu peux mettre n'importe qui n'importe où. Quand une page disparaît sous leurs pieds, elles tombent, puis remontent.

Elles s'éloignent des boutons devant lesquels elles se tiennent, et deviennent transparentes quand ton pointeur est sur l'un d'eux.

Dans un chat, le panneau s'ouvre comme un onglet de la barre latérale droite (celle de DSH ou celle de dsh-better-sidebar), ailleurs comme une petite fenêtre ; un réglage le garde en fenêtre partout. Dans les réglages, « Recommencer » efface les progrès d'une mascotte ou de toutes.

</details>

## Ce que le plugin lit et garde

Il lit l'état de tes chats dans cette fenêtre (en cours, en attente, fini), pas ce qui y est écrit. Une fois par jour, il fait demander à npm par DSH quelle est la version la plus récente ; **Réglages › App** permet de le désactiver. À part cela, il n'envoie rien. Les réglages et les progrès restent dans ton profil DSH et dans ce navigateur.

Les mascottes que tu ajoutes toi-même sont des fichiers dans `pixel-mascots`, dans ton dossier DSH (`~/.dsh`) : tous les navigateurs les ont donc, et toi seul y accèdes une fois connecté. Là où DSH n'a pas de serveur web, c'est ce navigateur qui les garde. Un fichier de mascotte contient des images et une liste d'étapes, et rien de ce qu'il contient n'est jamais exécuté comme un programme.

## Plus

[Nouveautés](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/CHANGELOG.md) (en anglais) · [Les voir toutes en direct](https://dumiflex.github.io/pixel-mascots/together.html) · [Les mascottes dans Claude, ChatGPT, OpenCode et sous Windows](https://github.com/DumiFlex/pixel-mascots/blob/main/docs/fr/guides/README.md) · [Signaler un problème](https://github.com/DumiFlex/pixel-mascots/issues)

Pour l'utiliser depuis le dépôt, clone-le et ajoute le dossier `plugin` : `dsh plugin --profile web add path/to/pixel-mascots/plugin`.

## Crédits

Salty est une mascotte de fan d'après la mascotte de [Basalt](https://github.com/jesdga95/basalt). Sans lien avec le projet Basalt. Moby est une mascotte de fan d'après la baleine de DeepSeek. Sans lien avec DeepSeek. Brick est une mascotte de fan d'après Claude, et d'après Clawd, la mascotte de Claude Code. Sans lien avec Anthropic. Nimbo est une mascotte de fan d'après ChatGPT, et d'après le compagnon de l'app Codex. Sans lien avec OpenAI. Nook est une mascotte de fan d'après le logo d'OpenCode. Sans lien avec le projet OpenCode.

Certains tours de Gus s'inspirent de Desktop Goose et d'Untitled Goose Game. Sans lien avec eux. Certains tours de Moby s'inspirent de la baleine de Docker. Sans lien avec eux. Beaucoup d'easter eggs et de costumes sont des clins d'œil à des films, des jeux et des mèmes, tous dans nos propres dessins : voir les [crédits](https://github.com/DumiFlex/pixel-mascots/blob/main/CREDITS.md) (en anglais).

Le code et les dessins sont sous licence MIT. [NOTICE.md](https://github.com/DumiFlex/pixel-mascots/blob/main/plugin/NOTICE.md) dit de quoi les mascottes s'inspirent.
