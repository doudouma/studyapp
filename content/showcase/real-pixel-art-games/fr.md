---
slug: real-pixel-art-games
name: How to Make Real Pixel Art Games with AI
summary: Huit règles pour qu'un jeu pixel art par IA cesse de paraître bâclé : une grille, une palette, une lumière, et des prompts pour l'agent.
category: learning
tags: [Pixel Art, Développement de jeux, Agents IA, Prompts, Guide]
author: Ming Yin (@kalasoo) · Mopan
externalUrl: https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai
publishedAt: 2026-12-12
updatedAt: 2026-12-12
facts:
  - key: author
    value: Ming Yin (@kalasoo) · équipe Mopan
  - key: format
    value: 8 principes · un prompt par principe · une démo jouable
    highlight: true
  - key: demo
    value: Knight Kitten · 320×180 agrandi ×3 · 64 couleurs
  - key: grid
    value: 640×360 recommandé · personnages de 64–96 px
  - key: palette
    value: 16–64 couleurs · 4–6 par matériau, avec décalage de teinte
  - key: skills
    value: 5 skills d'agent open source (MIT)
  - key: checks
    value: compter les couleurs · lire en gris · recadrages 1× et agrandis
  - key: reception
    value: 242 points · 165 commentaires sur Hacker News
  - key: reach
    value: 63,7 K vues sur X (post chinois)
sources:
  - title: Mopan — How to Make Real Pixel Art Games with AI
    url: https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai
    publisher: Mopan
  - title: Ming Yin sur X — post en anglais
    url: https://x.com/kalasoo/status/2131304167541256250
    publisher: X
  - title: Ming Yin sur X — post en chinois
    url: https://x.com/kalasoo/status/2131305734633841081
    publisher: X
  - title: Discussion sur Hacker News
    url: https://news.ycombinator.com/item?id=50849320
    publisher: Hacker News
  - title: WaytoAGI — traduction chinoise sur Feishu
    url: https://waytoagi.feishu.cn/wiki/SEmQwI4CSiVenPkLNQfcEz7lnVJ
    publisher: WaytoAGI
cover:
  src: /showcase/real-pixel-art.jpg
---

## Commencez par le raté, pas par les règles

Le guide s'ouvre sur deux dessins du même combat de Knight Kitten. Celui du haut est ce que produit un pipeline d'IA quand personne ne lui impose de contraintes ; celui du bas est la même scène après les huit règles. Les légendes numérotées du panneau du haut sont la partie la plus utile de tout l'article :

1. Vie et score dans une police système.
2. Fond étiré 1,6×, donc flou.
3. Dégradés et étincelles néon : plus de 197 000 couleurs.
4. Un halo de torche qui n'éclaire rien.
5. Un fond qui vole la vedette au combat.
6. Un coup d'épée vectoriel lissé et pivoté.
7. Un chaton qui n'est pas du pixel art : mou, trop grand.
8. Une chauve-souris empruntée à un autre jeu.

Le panneau corrigé répond à quatre d'entre eux : une seule grille 320×180 agrandie exactement ×3, 64 couleurs, une torche qui n'éclaire que les pierres proches, et un lointain pâle contre un premier plan sombre pour que le combat se lise.

Cet avant/après enseigne mieux que n'importe quelle liste, parce que chaque erreur est une erreur par défaut de l'agent. Le reste de l'article explique pourquoi elle arrive et quoi dire à la place.

![Le même combat, avant et après les huit règles](/showcase/real-pixel-art-before-after.jpg)

## Ce que l'équipe a vraiment fait

Ce n'est pas une liste de théoriciens. L'équipe Mopan raconte avoir lu ce qu'écrivent les artistes pixel qui travaillent vraiment, puis avoir testé chaque idée dans ses propres jeux, en ne gardant que celles qui survivaient. Les noms cités sont les références du métier : Pedro Medeiros (Celeste), Derek Yu, Slynyrd, Lucas Pope, plus des projets ouverts comme Emberwick et pixelcore.

Deux phrases empruntées expliquent tout le problème. Medeiros, sur la contrainte comme point de départ : « Avoir peu de pixels signifie que chacun est très précieux… Vous ne pourrez pas tout montrer, c'est tout. » Et sur les résolutions mélangées : « Chaque fois que quelqu'un mélange des résolutions de pixel art, un ange meurt. » Celeste règle ça par la quarantaine : l'interface et la carte 3D sont en haute résolution, mais ne partagent jamais l'écran avec le monde en pixels.

L'équipe est aussi honnête sur la limite : respecter les règles ne garantit pas un beau jeu. La composition, le sujet et le goût font toujours le gros du travail. Mais cassez une règle et le résultat paraît grossier. C'est une promesse bien plus étroite et plus utile que « l'IA fait du bon pixel art ».

## Les huit règles sont huit façons de rater

Le guide suit un principe par erreur courante, et se lit donc comme des notes de terrain, pas comme un manifeste.

**Une grille.** Choisissez le canevas en pixels d'art avant de dessiner : 320×180 comme Celeste, ou 640×360, recommandé par la doc de Godot parce qu'il se met à l'échelle en nombres entiers sur les écrans courants. Puis dessinez chaque asset pour cette grille. Mélanger les tailles a un nom, les mixels, et c'est le signe le plus visible.

**Mise à l'échelle entière, caméra fluide.** Agrandissez une fois, ×2 ou ×3, en plus proche voisin. Un ×2,5 fait que certains pixels d'art occupent deux pixels d'écran et d'autres trois : les contours s'épaississent et s'affinent au mouvement. Pour une caméra fluide, déplacez le monde en pixels entiers et appliquez la fraction restante à l'échelle de l'écran.

**Une palette.** De 16 à 64 couleurs, avec des rampes de quatre à six pas par matériau. Les bonnes rampes décalent la teinte : ombres vers le bleu et le violet, lumières vers le jaune. La valeur compte plus que la teinte : passez la capture en gris, le héros et les dangers doivent encore se distinguer. Le tramage adoucit les bandes, mais le motif doit bouger avec le monde, sinon il rampe.

**Une lumière.** Choisissez une direction, souvent en haut à gauche, et faites obéir tous les assets. Éclairez par aplats, pas par dégradés. Les erreurs ont un nom : l'ombrage oreiller assombrit chaque bord comme si la lumière venait du spectateur, le banding aligne les couleurs en escaliers qui trahissent la grille, et un cercle jaune semi-transparent n'est pas une torche.

**La profondeur par calques.** Ciel, montagnes lointaines, arbres proches, calque jouable, premier plan. Le lointain est plus pâle et plus lent ; le calque jouable porte le contraste. L'erreur amateur la plus courante est un fond aussi lumineux et chargé que les plateformes ; et le premier plan ne doit jamais cacher ce sur quoi on peut se tenir.

**Le mouvement en pixels entiers.** Animez image par image, tenez les poses clés pour donner du poids, et ne faites jamais tourner ou étirer un sprite par code. Six à huit images suffisent pour courir. Les particules descendent dans la palette au lieu de disparaître en transparence.

**L'art généré sur la grille.** Les modèles d'image peignent l'apparence du pixel art sans la grille : pixels de tailles variables, centaines de couleurs presque identiques, bords mous. Alignez chaque image sur sa propre densité, prenez une couleur par cellule (la plus fréquente, jamais la moyenne), réduisez à la palette et rendez la transparence dure. L'avertissement est net : « L'IA n'a aucune idée de ce qu'est un pixel. »

**Des règles en chiffres.** Remplacez les adjectifs par un brief : taille du canevas, des tuiles, hauteur du personnage, palette, direction de la lumière, contour, ordre des calques, nombre d'images, police. « Pixel art » convoque l'idée moyenne du modèle ; les chiffres se vérifient.

![Les huit principes, une vignette chacun](/showcase/real-pixel-art-principles.jpg)

## J'ai compté les couleurs

Ce que je pouvais vérifier sans compte, c'était le nombre de couleurs : j'ai recadré les deux panneaux du jeu et compté les valeurs RVB uniques. Le panneau « avant » en contient 194 843 ; l'article annonce 197 000+. Le panneau « après », à sa taille native de 960×540 — exactement 320×180 en ×3 —, en contient 66. Le budget annoncé est 64 ; les deux de plus ressemblent à des artefacts d'export sur le bord.

C'est un détail, mais c'est la différence entre une impression et une spécification. Cela explique aussi pourquoi l'« après » se lit comme une seule image : une grille et une palette, pas un tas d'assets qui se trouvent bien ensemble.

La démo est Knight Kitten et le lien mène au workspace de Mopan, qui demande un compte : je n'ai donc pas pu tester le cycle de marche ni les contrôles. Sur Hacker News, ils l'ont fait, et sans ménagement.

## Le prompt est le livrable

La partie la plus réutilisable est le brief à copier, parce qu'il transforme le goût en contraintes que l'agent peut suivre. La version complète est longue ; la structure est ce qui compte :

- Écran 640×360, mise à l'échelle entière uniquement, l'espace en plus montre plus de monde.
- Tuiles de sol 32×32, héros de 64 px, chaque asset dessiné à cette échelle.
- Une palette de 32–48 couleurs, 4–6 par matériau, sombres vers le violet, lumières vers le jaune, aucune autre couleur.
- Lumière en haut à gauche, aplats, pas de dégradés, pas d'ombrage oreiller, lampes en deux ou trois anneaux.
- Contours plus clairs côté éclairé ; aucun sur le fond.
- Ciel, montagnes, forêt, calque du héros, premier plan rare ; plus c'est loin, plus c'est lent et pâle.
- Animation image par image, 6–8 pour marcher, pas de sprite pivoté ni étiré.
- Une seule police pixel, en multiples entiers.
- À éviter : lignes CRT, couchers de soleil synthwave, pluie néon, champignons lumineux, contours noirs partout.

Ensuite, il faut fermer la boucle : faites regarder et mesurer à l'agent. Comptez les couleurs à l'écran, vérifiez que chaque pixel d'art fait la même taille, passez en gris pour tester la lisibilité, recadrez la zone la plus chargée en 1× et agrandie, et confiez-la à un agent qui n'a pas vu le jeu. Une phrase de pixelcore mérite d'être volée : « La première version qui marche est un blockout, pas le livrable. »

## Les skills sont le raccourci

L'article ne prétend pas que le prompt suffit. Il cite cinq skills d'agent sous licence MIT, installables avec `npx skills add` : codixel (image de référence vers planche de sprites animée), pixel-art-studio (l'agent écrit un script qui place chaque pixel, puis vérifie et corrige), pixelcore (pixel art éclairé et en calques sur son propre moteur WebGL2), aseprite-ai-artist (dessine dans Aseprite) et sprite-stacking (quatre vues transformées en pile de tranches qui tourne).

La preuve est Emberwick, une démo de plateforme sans aucun fichier image. Chaque pixel est dessiné par le code, sur une grille 640×360 avec une palette de 72 couleurs, et son auteur dit qu'elle a été « faite avec Fable 5.2 et fal MCP en un jour ». Elle paraît faite à la main parce que le code respecte les règles, pas parce que le modèle a eu de la chance.

![Emberwick : aucun fichier image, chaque pixel dessiné par le code](/showcase/real-pixel-art-emberwick.jpg)

## Réception : la version corrigée est encore corrigée

Le guide a voyagé. Le post chinois a 63,7 K vues et un millier d'enregistrements, l'anglais a été publié sur Hacker News, et WaytoAGI l'a traduit et republié sur Feishu. Sur HN, il a atteint 242 points et 165 commentaires : beaucoup de gens prêts à se disputer sur des pixels.

La critique est précise, donc utile. On a trouvé des sous-pixels dans l'« après » et un contour d'épée qui saute entre un et deux pixels ; quelqu'un a remarqué que le chaton de la démo change la masse de main au milieu du cycle de marche ; un autre a dit que le texte semble assisté par un LLM parce que la chaîne « , and » apparaît 56 fois. Le créateur de Pixel Snapper, un des outils cités, ajoute qu'aligner ne suffit pas pour du matériel professionnel.

La défense est tout aussi concrète. Ceux qui ne dessinent pas disent que le guide leur donne enfin quelque chose de vérifiable ; un commentateur a adoré Knight Kitten et en veut cent niveaux ; un autre a appris des termes comme parallaxe et valeur. Le résumé le plus juste est dans le fil : faire un bon jeu pixel art demande un vrai effort, avec ou sans IA.

## Verdict

> **À utiliser comme** liste de contrôle avant que l'agent dessine quoi que ce soit : une grille, une mise à l'échelle entière, une palette, une lumière, des calques pour la profondeur, un mouvement en pixels entiers, de l'art généré aligné et un brief fait de chiffres. Ça ne donnera pas du goût au jeu, mais ça arrête le bâclé évident.
>
> **N'espérez pas** que les règles survivent au contact d'une démo. L'« après » de l'article a encore une épée tremblante et un sous-pixel perdu, et Hacker News les a trouvés. Les règles relèvent le plancher, pas le plafond.

L'habitude la plus utile du texte est la dernière : faites regarder, compter et comparer à l'agent, puis regarder encore. C'est aussi la seule partie qui s'améliore à chaque jeu publié.
