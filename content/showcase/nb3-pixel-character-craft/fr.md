---
slug: nb3-pixel-character-craft
name: Nano Banana 3 Pixel Character Craft
summary: Un Agent Skill open source pour Nano Banana 3 qui restyle 12 starters pixel sur des mannequins IK CC0 et exporte des feuilles de sprites prêtes pour le jeu.
category: tools
tags: [Agent Skill, Pixel Art, Développement de jeu, Nano Banana 3, CC0, Feuille de sprites]
author: cayden970207 · Pixel Barista
externalUrl: https://github.com/cayden970207/nb3-pixel-character-craft
publishedAt: 2026-12-18
updatedAt: 2026-12-18
facts:
  - key: author
    value: cayden970207 · Pixel Barista
  - key: version
    value: V2 (v2.0.1) · publiée du 14 au 16 décembre 2026
  - key: license
    value: CC0 1.0 pour l'art et les mannequins · MIT pour le code et la doc
  - key: assets
    value: 12 Style Starters · 5 archétypes de corps · 14 squelettes d'actions PNJ
  - key: frames
    value: 28 feuilles de mannequins · 1,184 images · l'auteur annonce zéro coupe
  - key: calls
    value: 1 appel NB3 pour side2 · 3 pour topdown4 · 5 pour iso8
    highlight: true
  - key: tools
    value: 5 CLIs Python (uv + Pillow + NumPy) + une visionneuse locale WASD
  - key: stars
    value: 1,088 étoiles · 126 forks · 5 jours après le lancement (2026-12-18)
sources:
  - title: cayden970207/nb3-pixel-character-craft — dépôt
    url: https://github.com/cayden970207/nb3-pixel-character-craft
    publisher: GitHub
  - title: Pixel Barista — collection de création pixel art pour jeux
    url: https://github.com/cayden970207/pixel-barista
    publisher: GitHub
  - title: nb3-pixel-scene-craft — skill complémentaire de scènes isométriques
    url: https://github.com/cayden970207/nb3-pixel-scene-craft
    publisher: GitHub
  - title: pixel-water-and-25d-layers — calques eau et 2.5D complémentaires
    url: https://github.com/cayden970207/pixel-water-and-25d-layers
    publisher: GitHub
  - title: Issue #2 — utilisation du starter cozy_48 dans un prototype SRPG
    url: https://github.com/cayden970207/nb3-pixel-character-craft/issues/2
    publisher: GitHub
  - title: PR #1 — corriger les plantages d'images manquantes et la dérive de tête dans le QC
    url: https://github.com/cayden970207/nb3-pixel-character-craft/pull/1
    publisher: GitHub
cover:
  src: /showcase/nb3-pixel-character-craft.jpg
---

## La première image n'est pas une bande-annonce, c'est une matrice de test 3 × 4

Le dépôt est apparu à 03:00 UTC le 13 décembre 2026. Cinq jours plus tard, il comptait 1,088 étoiles et 126 forks. Son README s'ouvre sur une matrice sobre de 3 styles × 4 archétypes : douze cases, chacune montrant une image extraite d'une bande de marche de huit images, avec la hauteur mesurée et un pourcentage de « leak » — la part du fond magenta d'origine qui reste après le détourage.

`nb3-pixel-character-craft` est un Agent Skill pour Nano Banana 3. Il ne cherche pas à convaincre le modèle de « dessiner du pixel art ». Il découpe le travail en chaîne : choisir un Style Starter fourni, demander à NB3 de le restyler en votre personnage, estampiller ce personnage sur un mannequin CC0 à deux os avec IK, extraire les pixels sans perte, refléter automatiquement les directions restantes et assembler une feuille de sprites directement exploitable par le moteur.

![Douze cases : 3 styles d'art × 4 archétypes, mesurées sur des bandes de marche de 8 images](/showcase/nb3-pixel-matrix.png)

## Ce qu'il vend vraiment : des mannequins et une règle

Le grand point faible des modèles d'image, c'est la cohérence. Demandez huit images de marche et vous obtenez huit têtes différentes, huit résolutions et un bord flou là où devrait apparaître un pixel net. Le skill contourne le problème en ne laissant presque rien à inventer à NB3 au moment de l'animation.

Les mannequins sont des silhouettes grises procédurales animées par un moteur de marche IK analytique à deux os, avec des membres codés en quatre tons pour que le modèle ne confonde pas la gauche et la droite. Le personnage est défini une seule fois dans une image de référence `1:1`, puis estampillé sur ces poses déjà construites. Les règles de `SKILL.md` sont numériques : à 2K, au moins 10 pixels réels par bloc de pixel virtuel ; cartes uniques `4:3 2×4` pour `iso8` et `topdown4` ; carte `16:9 1×4` pour le side-scroller ; et un budget de détail du visage par niveau au lieu de redimensionner aveuglément un seul squelette.

Cinq tailles couvrent les références indés habituelles : `chibi_32` (Pokémon GBA/DS, Minish Cap), `cozy_48` (Stardew Valley, Eastward), `studio_64` (Sea of Stars, Witchbrook), `heroic_128` (Fire Emblem, Octopath HD) et le nouveau `side_chibi_64` (style MapleStory). Douze Style Starters — urbain japonais, xianxia chinois et fantasy occidentale sur quatre niveaux — offrent un point de départ propre plutôt que de se battre avec des prompts texte.

![Quatre archétypes de corps marchant sur leurs mannequins CC0](/showcase/nb3-pixel-archetypes.gif)

Tous les éléments d'art et les mannequins sont publiés sous CC0 1.0 ; les cinq scripts Python, la visionneuse locale et la documentation sont sous MIT. Les scripts tournent sans configuration via `uv run --with pillow --with numpy`. La visionneuse, c'est juste `python3 -m http.server 8899` : zoom au pixel entier, inspecteur en boussole des huit directions isométriques et petite cour de test WASD.

![Les 12 Style Starters fournis : quatre archétypes × trois styles d'art](/showcase/nb3-pixel-starters.png)

## Le grand pari de la V2 : dessiner le side-scroller une seule fois

Le changement principal de la V2 est `side2`, une perspective 2D de side-scroller. Il dissocie la tête et le corps : un visage à 24° en trois quarts avec deux yeux brillants visibles repose sur un corps latéral plat à 72° avec des chaussures fixées en `y = 58–59`. Les images de passage soulèvent le corps d'un pixel entier et sortent les deux mains hors des cheveux et des vêtements, pour qu'une longue chevelure ou un sweat sombre n'engloutisse pas le poing avant. La vitesse de lecture conseillée est de `180ms` par image.

Plus important pour le budget : un cycle complet de marche gauche + droite ne demande **qu'un seul** appel NB3 `16:9 1×4`. La bande vers la droite est générée, celle vers la gauche est reflétée automatiquement. Un appel de référence pour le design, un appel de cycle : c'est tout le coût.

L'extracteur a été réécrit pour cela. `--auto-pitch` utilise l'autocorrélation de gradient pour détecter la taille exacte du bloc de pixel virtuel rendu par NB3 (le README cite 6.99×, 7.15× et 8.39× comme observations réelles), puis applique un bornage par emplacement pour empêcher une coiffure bouclée de déborder sur l'image voisine, bouche les trous magenta internes et supprime le halo JPEG du contour extérieur. Les métriques publiées par l'auteur pour trois coiffures très différentes sont 0.00% de leak et moins de 1% de « bouillonnement » de pixels de tête à 180ms/image.

![Trois personnages side2 — cheveux ondulés, sweat, boucles — partageant un même style maître](/showcase/nb3-pixel-side2-trio.gif)

![Décomposition des mêmes trois personnages : les quatre images posent sur la même ligne de sol](/showcase/nb3-pixel-side2-frames.png)

## Du starter lycéenne à la hacker cyberpunk avec un seul prompt

La preuve de bout en bout du dépôt se lit facilement car tous les fichiers intermédiaires sont versionnés. Partez du starter urbain japonais `studio_64` (une lycéenne de 59px en cardigan et écharpe bordeaux), restylez-la en hacker cyberpunk grille cyan avec un prompt (`ref1`, 0.10% de leak), estampillez sur le mannequin `iso8` et extrayez huit images de marche (0.04% de leak). `CASE_META.json` enregistre toute la course en trois appels NB3.

La suite isométrique ne génère que cinq directions canoniques (`S, SE, E, NE, N`) ; `assemble_sheet.py` produit `NW`, `W` et `SW` par miroir, réduisant le coût de génération de 37.5%. Le top-down 4 directions est encore moins cher : trois directions canoniques (`S, E, N`) et la gauche est reflétée depuis la droite. Le compromis est implicite — tout détail asymétrique (main du sabre, raie des cheveux, texte sur le tee-shirt) s'inversera sur les lignes reflétées.

![Starter → restyle cyberpunk en un prompt → mannequin IK → marche en 8 images](/showcase/nb3-pixel-cyberpunk-story.png)

![Le cycle de marche de la hacker cyberpunk extrait de la même chaîne](/showcase/nb3-pixel-cyberpunk.gif)

![Huit directions isométriques assemblées à partir de cinq bandes générées et trois reflétées](/showcase/nb3-pixel-iso8.gif)

![Suite complète top-down 4 directions avec une démo jouable en WASD](/showcase/nb3-pixel-topdown.gif)

## Quatorze actions du quotidien, sans meubles volontairement

Une seconde bibliothèque sert la vie des PNJ : quatorze squelettes d'actions universelles pour `studio_64` — dormir au lit, somnoler au bureau, discuter, se disputer, acclamer, trinquer au thé, manger dans un bol, grignoter, sursauter, soupirer, s'incliner, saluer, s'étirer et applaudir. Chacune est en 2 ou 4 directions et quatre images, pour un à deux appels NB3.

Le détail qui les rend utiles est la règle `propScope`. Les actions marquées `none` ne doivent contenir aucun mobilier intégré ; les actions `handheld` ne peuvent dessiner que la petite tasse ou le bol, jamais la table ni le tabouret. Ainsi les sprites s'insèrent derrière les tables et chaises triées en Y du jeu, au lieu de vous forcer à dessiner toute la maison de thé autour d'une animation.

![Référence xianxia studio_64 et trois actions universelles en directions SE / SW / NE / NW](/showcase/nb3-pixel-actions.png)

## La partie la plus intéressante du dépôt, c'est son historique de commits

Tout s'est passé en moins de cinq jours, et les numéros de version sont bruyants comme dans les vrais projets. Rien que le 13 décembre : v1.0 à 03:00, correction d'échelle `studio_64` à 04:06, stabilisateur rigide tête/chapeau à 04:49, format de carte unique `2×4` à 12:49, correction de parité 1:1 à 14:13. Le 14 sont arrivés le balancement naturel des bras puis toute la suite V2 `side2` avec l'extracteur auto-pitch. Le 16, la v2.0.1 a resserré la tête à « zéro oscillation horizontale » et ajouté des coutures symétriques de bras et de cuisse en `S`/`N`.

Les issues ouvertes sont petites et précises. La PR #1 de LeCod101, « Fix missing-frame crashes and incorrect head drift in sprite sheet QC », reste ouverte. L'issue #2 remercie le projet : son auteur utilise déjà le starter `cozy_48` dans un prototype SRPG. L'issue #3 demande simplement des personnages pixel pour jeux. Pour un dépôt de cinq jours avec plus de mille étoiles, trois issues ouvertes et une PR en attente, c'est une file bien calme — l'élan ne correspond pas encore à une communauté visible de contributeurs.

## Où ne pas croire entièrement aux chiffres de couverture

- La matrice elle-même admet l'exception. Dans `MATRIX_META.json`, les deux échantillons `heroic_128` xianxia et fantasy occidentale affichent 3.66% et 3.75% de leak, alors que la plupart des autres cases tournent entre 0.00% et 0.42%. Le titre « 0.00% de leak » vaut pour ses cas side2 nommés, pas pour tous les éléments du dépôt.
- « 100% clean-room, zéro coupe » est l'audit de l'auteur lui-même. Le partage CC0/MIT est clair et utile, mais le nombre d'images et les pourcentages de leak sont auto-déclarés, non vérifiés par un benchmark externe.
- Il faut toujours Nano Banana 3. Le mode B (« relais web sans API ») permet d'utiliser Gemini / Flow / AI Studio à la main et de déposer les images dans `raw/`, mais c'est plus manuel que le mode automatique.
- Le miroir automatique est une astuce de budget, pas une vérité universelle. Les designs asymétriques se retournent proprement ; les personnages à gestes spécifiques devront peut-être générer les deux côtés.
- Il exporte des sprites, pas un jeu. Le guide moteurs donne pivots et FPS pour Godot 4, Unity, Phaser 3 et RPG Maker, mais les scènes, l'eau et les calques de jeu vivent dans des dépôts complémentaires séparés.

## Conclusion

> **Idéal pour** les développeurs indés qui utilisent déjà Nano Banana 3 et veulent une chaîne de sprites reproductible avec de vrais chiffres : une référence de style, des mannequins IK CC0, une extraction sans perte et des champs de QC honnêtes. Le cycle en un appel de `side2` et les 14 actions sont les pièces les plus directement réutilisables.
>
> **N'espérez pas** un système de personnage fini. Le dépôt donne une règle solide et une bibliothèque soignée, mais vous choisissez encore le personnage, validez la direction pilote et acceptez les asymétries reflétées. Vérifiez les chiffres de leak sur votre propre niveau avant de croire l'affiche.

Essayez avec `git clone` dans `.agents/skills/`, ouvrez `viewer/index.html` via `python3 -m http.server` et lancez une direction pilote avant de payer la feuille complète des huit directions.
