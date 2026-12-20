---
slug: alderford
name: Alderford
summary: L'ARPG isométrique en 7 jours de Meng To avec GPT-6.3 Astra, Muse Video 2 et Tripo3D, et les trois skills où sont les vraies leçons.
category: experiment
tags: [GPT-6.3 Astra, Three.js, Tripo3D, Muse Video 2, Agent Skills, Jeu navigateur]
author: Meng To (@MengTo)
externalUrl: https://x.com/MengTo/status/2134258391199690925
publishedAt: 2026-12-20
updatedAt: 2026-12-20
facts:
  - key: author
    value: Meng To (@MengTo) · fondateur de Design+Code et aura.build
  - key: models
    value: GPT-6.3 Astra · Muse Video 2 · Tripo3D
  - key: build time
    value: 7 jours · en solo · un clip de 90 secondes
    highlight: true
  - key: stack
    value: Three.js sur canvas HTML5 (d'après le post du 18 déc.)
  - key: skills
    value: 3 nouvelles skills Alderford · game-vfx · character-rig · aaa-realism-persistence
  - key: license
    value: MIT · dépôt MengTo/Skills (11,3 k étoiles)
  - key: local test
    value: vérifications Node de game-vfx · 7/7 réussies (2026-12-20)
  - key: playable
    value: Aucun lien jouable dans le post · ni modèles ni code du jeu dans le dépôt
  - key: reach
    value: 115 k vues · 2,3 k likes · 1,7 k signets (2026-12-20)
sources:
  - title: Meng To sur X — le post Alderford (7 jours, Astra 6.3, Muse Video 2, Tripo3D)
    url: https://x.com/MengTo/status/2134258391199690925
    publisher: X
    date: 2026-12-19
  - title: Meng To sur X — le rigging des personnages Tripo3D, dont les huit pattes de la Reine araignée
    url: https://x.com/MengTo/status/2133991809546346559
    publisher: X
    date: 2026-12-18
  - title: MengTo/Skills — les skills de jeu Alderford
    url: https://github.com/MengTo/Skills#alderford-game-skills
    publisher: GitHub
  - title: game-vfx SKILL.md — workflow des sorts de la vidéo à Three.js et test de conductivité de l'eau
    url: https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/game-vfx/SKILL.md
    publisher: GitHub
  - title: Developers Codex — lecture pratique des skills de jeu Alderford
    url: https://developerscodex.com/alderford-game-skills/
    publisher: Developers Codex
    date: 2026-12-19
cover:
  src: /showcase/alderford.jpg
---

## Le tweet tient en trois lignes ; les notes de fabrication sont dans le dépôt

Le 19 décembre 2026, Meng To — fondateur de Design+Code et aura.build — a publié une vidéo 4K de 90 secondes avec trois phrases : il a passé 7 jours à construire cet ARPG isométrique avec Astra 6.3, a fait passer les effets de sorts de Muse Video 2 à Three.js, a créé tous les personnages dans Tripo3D et ouvert les skills sur `github.com/MengTo/Skills#alderford-game-skills`.

Le README nomme le jeu Alderford. Le post ne renvoie ni vers une version jouable, ni vers un dépôt du jeu, ni vers un prix. Ce qu'il lie, c'est un commit : trois nouvelles skills d'agent ajoutées à MengTo/Skills le 19 décembre à 11:37 UTC, soit 26 minutes avant le tweet.

Au moment d'écrire ces lignes, le post comptait environ 115 k vues, 2 262 likes, 1 732 signets et 129 réponses ; le dépôt, 11 297 étoiles et 1 259 forks. Ces chiffres du dépôt concernent toute la collection Skills — landing pages, films et plusieurs jeux —, pas seulement Alderford. Mieux vaut ne pas les mélanger.

![Ashwyrm, niveau 1, sur un pont de bois détrempé par la pluie près d'un ruisseau et d'une barque, avec la HUD d'Alderford en bas](/showcase/alderford.jpg)

## L'image montre une vraie HUD d'ARPG ; 90 secondes ne rendent pas le jeu jouable

L'image est pleine de choses qu'un joueur reconnaît : pluie sur un ruisseau forestier, pont de bois, barque amarrée, héros nommé Ashwyrm niveau 1, barres rouge et bleue à 100/100, barre d'expérience à 0/100, sept icônes rondes de menu en haut à droite, six cases de compétences plus les indications d'esquive et d'utilitaire en bas, et une invite d'interaction : « Inspect the crossing ». C'est une interface lisible, pas une planche d'ambiance. Un post du 18 décembre ajoute que les deux boss tournent dans Three.js sur un canvas HTML5, et que le système de rigging construit avec Tripo3D et Blender anime chaque partie séparément, jusqu'aux huit pattes de la Reine araignée.

Je n'ai pas pu y jouer. Au 20 décembre, aucun lien public n'apparaît dans le post ni dans le README ; je ne peux donc rien dire des contrôles, des sensations de combat, du framerate, de la caméra, des sauvegardes ni de l'existence d'une boucle complète. Le clip de 90 secondes prouve l'apparence ; il faudrait une version jouable pour prouver le jeu. En attendant, Alderford est une démonstration bien éclairée du travail de l'auteur, pas une démo publiée.

## Ce que Meng To a vraiment appris est écrit dans les trois skills

Le README le dit sans détour : « J'ai passé 7 jours à construire Alderford, un ARPG isométrique. Voici les trois skills derrière les sorts, les personnages et le travail qu'il a fallu pour rendre ce monde réel. » En les lisant, la fabrication cesse de ressembler à un tour de magie. Chaque fichier est une liste de ratés précis à repérer.

- `game-vfx` commence par une règle concrète : « Dans Alderford, tu peux mettre de l'eau sous une meute, attendre que le dernier loup y mette le pied et les électrocuter tous d'un seul sort. Un papillon au-dessus de la même flaque reste indemne. » La skill vise à faire survivre cette différence en audio coupé, avec des effets réduits et sous la caméra normale du jeu, pas seulement à faire briller l'éclair.
- `character-rig` s'ouvre sur un avertissement : « un monstre appelé gobelin dans les retours peut être le grand porteur de marteau d'une grotte », puis donne un tableau de symptômes : le plastron flotte au moment de tourner, l'épée traverse la paume, les orteils s'enfoncent seulement dans les escaliers, l'araignée traîne ses huit pattes, le gros ennemi frappe avant que le gourdin n'arrive, le deuxième ennemi se fige avec le premier. Ce sont des notes de fabrication, pas un prompt générique.
- `aaa-realism-persistence` est la plus citable : « Si le héros disparaît derrière un troll, reproduis ce chevauchement avant de polir la cascade. » Et sur l'arrêt : « Un build qui se termine, un minuteur qui expire sur un outil, une belle image fixe, un nombre de lignes et une note qu'on s'attribue à soi-même ne sont pas des tests de fin valables. » C'est une réponse directe à la tendance des agents de code à déclarer victoire trop tôt.

C'est la partie la plus forte de la sortie. Le tweet vend un jeu fait en sept jours ; le dépôt livre la liste des ratés de ces sept jours.

## « De Muse Video 2 à three.js » est une étude mesurée, pas un bouton d'export

La formule ressemble à un pipeline de conversion. `references/video.md` décrit quelque chose de plus lent : choisir un seul sujet et une vue fixe qui correspond à la caméra du jeu, générer un clip avec une plage immobile avant et après, mesurer les horodatages avec `ffprobe` et mapper les repères — dernier filament attaché, premier éclat, diffusion la plus large, décroissance, dernier résidu — sur des paramètres temps réel du shader. Le document dit de traiter le clip comme une étude de mouvement et, si seule une description est disponible, de construire et tester d'après la description. Il avertit aussi de rejeter les références où le sol nage ou la main change de forme, et de ne pas publier le clip original ni les assets du jeu avec le workflow.

Le vrai workflow est donc : vidéo de référence → notes de timing et de forme mesurées → géométrie, matériaux et lumière Three.js construits à la main, avec l'aide de l'agent. C'est plus crédible que « vidéo vers code », et plus de travail que ne le suggère la légende. Le commit n'ajoute aucun clip Muse, aucune séquence de textures ni convertisseur automatique de vidéo en shader.

## La seule partie que j'ai pu exécuter moi-même

J'ai téléchargé le dossier `game-vfx` et lancé les deux commandes données par son SKILL.md, sur Node 24.22.2 :

```
node scripts/water.mjs
node --test scripts/check.test.mjs
```

`water.mjs` a renvoyé un sort `spring-7` qui touche `wolf-1` directement et atteint `wolf-2` par un chemin d'eau. Le fichier de tests a exécuté 7 tests ; les 7 sont passés en environ 49 ms. Les cas couvrent un impact en direct qui respecte un virage et une couche, les murs, marches, portée et expiration qui bloquent un chemin, un sort à sec qui ne trouve aucune cible, et des données invalides qui échouent bruyamment au lieu de tronquer les cibles en silence.

Cela vérifie la règle d'exemple et son harnais de tests — une vraie pièce de la sortie, même petite. Ce n'est pas le système de combat d'Alderford : les fixtures sont une flaque jouet. `character-rig` et `aaa-realism-persistence` sont des checklists en prose sans tests exécutables dans le commit. Le dépôt ne contient ni modèles, ni skins, ni code d'Alderford. Developers Codex, qui a aussi exécuté l'outil d'aide, arrive au même partage : la logique publiée tourne, mais le temps de construction et l'attribution des modèles n'ont pas pu être confirmés indépendamment.

## Jusqu'où va la preuve

| Affirmation | D'où elle vient | Ce qui la trancherait |
| --- | --- | --- |
| 7 jours de construction | Le post et le README de Meng To | Historique de commits, journaux de session ou time-lapse |
| Code écrit avec Astra 6.3 | Le post de Meng To | Prompts et transcriptions de session |
| Tous les personnages créés dans Tripo3D | Le post de Meng To | Les modèles réels et le pipeline d'assets |
| Effets de sorts passés de Muse Video 2 à three.js | Le post de Meng To et `video.md` | Un clip source associé à l'effet en temps réel et aux notes de fabrication |
| Atteint le « réalisme AAA » | Le nom de la skill `aaa-realism-persistence` | Un build jouable testé sur plusieurs scènes, lumières et appareils |
| Les skills portent de vraies leçons de production | Trois SKILL.md dans un dépôt MIT | Un usage indépendant au-delà de la fixture d'un seul auteur |

- Le « réalisme AAA » est l'objectif de la skill, pas un label de qualité certifié.
- Le clip 4K de 90 secondes est une vidéo promo ; il ne montre ni la régularité des images, ni la latence des entrées, ni les temps de chargement, ni le comportement sur un portable moyen.
- Aucun coût, usage de tokens ou détail matériel n'a été partagé : le chiffre de sept jours n'a donc aucun budget associé.
- La licence MIT couvre le texte et les scripts des skills ; elle ne rend pas les modèles Tripo3D ni les clips Muse libres de réutilisation.

## Verdict

> **Lisez les trois fichiers de skills et prenez le clip pour une bande-annonce.** Si vous construisez des jeux Three.js avec un agent de code, `game-vfx`, `character-rig` et `aaa-realism-persistence` sont des notes de terrain d'une précision rare. La règle de la flaque et du papillon, le tableau de symptômes de rigging et le refus d'accepter une belle image comme travail terminé valent d'être repris dès aujourd'hui.
>
> **N'appelez pas ça un jeu publié.** Il n'y a ni lien jouable, ni code du jeu, ni modèles dans la sortie ; tant que personne ne peut l'ouvrir dans un navigateur et y jouer, les sept jours et le label « AAA » restent des affirmations de l'auteur.
