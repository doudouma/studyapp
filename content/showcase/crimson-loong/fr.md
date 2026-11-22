---
slug: crimson-loong
name: "Crimson Loong : deux dragons dans un seul fichier HTML"
summary: Fable 5.2 a écrit en three.js un court métrage chinois de 90 secondes — un loong carmin enroulé sur une aiguille karstique, un autre blanc jailli d'une tempête. Le tout tient dans un unique HTML de 1,92 Mo, où chaque maillage, texture, shader et note est généré par le code au chargement.
category: experiment
tags: [Claude Fable 5.2, Three.js, Génération procédurale, HTML mono-fichier, WebGL, Audio temps réel]
publishedAt: 2026-11-16
updatedAt: 2026-11-22
author: 初识Threejs (SuperMMM)
externalUrl: https://chetaslua.github.io/crimson-loong/
facts:
  - key: model
    value: Claude Fable 5.2 · Anthropic
  - key: deliverable
    value: 1 HTML · 1,92 Mo · 90 s · en boucle
    highlight: true
  - key: assets
    value: 0 image · 0 modèle · 0 fichier audio
  - key: library
    value: three.js r180, intégré à la page
  - key: sound
    value: Synthétisé dans un Web Worker → Web Audio API
  - key: scene
    value: Vallée d'automne · érables rouges · salles vermillon · aiguilles karstiques
  - key: source
    value: 1,23 Mo de code · 18 scripts · 1 commande de build
  - key: performance
    value: 60 fps sur GPU de portable Apple Silicon, jusqu'à 3,7 MP
  - key: previous
    value: v1, 60 s avec un dragon · 0,88 Mo
sources:
  - title: 只用Three.js，一个HTML文件造出双龙缠斗，Claude Fable 5.2炸场全网 (en chinois)
    url: https://mp.weixin.qq.com/s/K7ZbrQWvPQOCMgoUqa0xQg
    publisher: 初识Threejs
  - title: ChetasLua/crimson-loong — code et images
    url: https://github.com/ChetasLua/crimson-loong
    publisher: GitHub
  - title: Voir en ligne (un clic pour le son)
    url: https://chetaslua.github.io/crimson-loong/
    publisher: GitHub Pages
  - title: three.js
    url: https://threejs.org
    publisher: three.js
cover:
  src: /showcase/crimson-loong.jpg
---

## Un dragon carmin, un blanc, tout dans le navigateur

Le film est parti d'un post qui circulait en ligne : Fable 5.2 avait fait ça en three.js, sans aucune ressource externe.

On ouvre le lien, un clic pour le son. Un loong carmin s'enroule autour d'une aiguille karstique, la queue sur deux tours, les écailles rougissant dans la lumière de l'après-midi. La vallée est en automne : érables rouges, salles vermillon, cascades, aiguilles de pierre dressées hors de la brume. Un loong blanc se déverse d'un nuage d'orage. Les deux se battent dans le ciel, se percutent, tombent ensemble dans le lac, puis remontent autour d'une perle. Quatre-vingt-dix secondes, et ça repart au début.

![L'ouverture : érables rouges, salles vermillon et aiguilles karstiques, toutes générées par le code](/showcase/crimson-loong-valley.jpg)

*La première image. Les nuages au fond sont des nuages volumétriques cuits par ray marching ; les érables au premier plan oscillent chacun à leur façon.*

Ce n'est pas une vidéo prérendue. La pièce entière est un seul fichier HTML de 1,92 Mo. On le télécharge, on double-clique, il s'ouvre depuis le disque local, et ensuite il ne demande plus rien au réseau. three.js r180 est intégré à la page. Pas de loader, pas de passe de post-traitement, pas de moteur physique, pas de bibliothèque audio.

Le README est catégorique : la page ne contient aucune image, aucun modèle, aucune police, aucun HDRI, aucun fichier son ; aucun URI `data:`, aucun loader en service. Chaque maillage, texture, shader et note est calculé au chargement. Le son est synthétisé dans un Web Worker et joué via la Web Audio API.

## Ouvert, le fichier révèle dix-huit scripts

Ces 1,23 Mo de code ne sont pas entassés dans un seul fichier. `src/` contient 18 scripts JS ordinaires, concaténés dans l'ordre des noms, et `python3 tools/build.py` intègre three.js plus le code dans un HTML unique. Une fois three.js intégré, la page finale pèse 1,92 Mo.

| Script | Ce qu'il construit |
| --- | --- |
| `20_sky.js` | Cumulus par ray marching cuits en couches dérivantes, l'orage, la déchirure, la pluie |
| `30_rock.js` | Aiguilles karstiques et falaises issues de surfaces paramétriques déplacées |
| `35_arch.js` | Portique, salles, pavillons ; lanternes montées en pendules ; tissus |
| `40_flora.js` | Érables, pins du Huangshan, buissons, herbe, plantes de falaise |
| `60_dragon.js` | Les dragons : shader d'écailles, têtes, crinières, humidité, trajectoires et poses |
| `66_wake.js` | Comment plantes, poussière et pierres répondent à un corps qui passe ou à un front de choc |
| `68_water.js` | Lac à miroir plan, courant, cascades, nappes d'étrave et l'éclaboussure |
| `70_fx.js` | Feu, givre, éclairs, faisceau, explosion, embruns, eau secouée |
| `72_air.js` | Brume en mouvement, oiseaux, feuilles, fumée, lucioles, fronts de rafale |
| `80_post.js` | Cible HDR, occlusion ambiante, bloom, étalonnage, lentille |
| `85_audio.js` | La partition et tous les effets, synthétisés |
| `88_film.js` | Feuille de temps, caméra, vent |

Ce qui vaut l'examen, c'est le découpage : ciel, roche, architecture, flore, dragons, eau, effets, air, post et son, un fichier chacun, sans empiéter. Le README donne à ce découpage une justification d'ingénierie : **tout ce qui s'affiche est une fonction pure du temps du film**, donc n'importe quelle image peut être rendue seule, ou dans le désordre. Les effets qui demandent de la mémoire — les anneaux sur le lac, les feuilles arrachées, les lanternes encore balancées — lisent des tables construites une fois au chargement.

Cette contrainte a l'air d'une manie. C'est la raison pour laquelle le film ne se disloque pas en 90 secondes.

## Les commentaires ont explosé les premiers

Le post a dépassé les cent mille vues en une journée. La réaction dominante fut le choc : « Qu'est-ce que je viens de voir ? », « Complètement fou », « Qu'est-ce que Fable 5.2 fabrique avec three.js ?! » — cette dernière en majuscules.

Presque tout le monde s'est arrêté sur le zéro ressource. Il ne s'agissait pas d'appeler une bibliothèque de modèles 3D toute faite, mais de forcer le modèle à tout construire en code pur. Quelqu'un a plaisanté : à ce rythme, quelques prompts de plus suffiraient à refaire *Black Myth: Wukong*. D'autres ont demandé le coût et supposé « ça a dû brûler un milliard de tokens » — c'était une supposition. L'auteur n'a jamais publié de chiffre.

## La moitié que l'auteur a racontée ensuite compte davantage

Dans les réponses, l'auteur a complété le processus. Il a d'abord généré des images de référence dans Midjourney, puis demandé au modèle de les reconstruire en scène JS, avant d'itérer. Il a aussi fait travailler plusieurs agents avec un « tableau de messages » partagé, pour que chaque agent appelle le travail déjà terminé des autres et économise des tokens. Le tout fut une longue suite de boucles, pas une génération unique.

Cette moitié ramène sur terre le récit « un prompt, un film ». Le court est vraiment bon, mais il n'a pas poussé d'un prompt en une passe. Il a été monté par couches : des références pour fixer la direction artistique, des agents pour se répartir les modules, un humain qui regarde et renvoie le travail. Le rôle de Fable 5.2 ici ressemble davantage à celui d'un exécutant patient qu'à celui d'un réalisateur.

## La cohérence est plus dure qu'un dragon

Les commentaires les plus froids sont allés droit au problème :

> **Le difficile, c'est l'auto-cohérence**
>
> Plantes, bâtiments, écailles de dragon, reflets de l'eau, vent : tout doit vivre sous un même ensemble de règles. C'est bien plus difficile que de générer un joli objet isolé.

Le code montre comment ils s'en sont sortis. Le vent n'est pas écrit dix fois à dix endroits : c'est un chunk de shader partagé dans `05_glsl.js`, que le ciel, la flore, l'eau et les bannières appellent tous. La brume et le voile atmosphérique aussi. Quand un dragon passe, la façon dont l'herbe plie et dont poussière et pierres s'envolent est centralisée dans `66_wake.js`. Ainsi, un seul survol courbe les cimes, soulève des feuilles et laisse un anneau sur le lac : trois effets qui concordent parce qu'ils lisent le même événement, pas parce qu'on les a animés pour se rejoindre.

![Deux dragons qui se percutent dans l'orage : écailles, pluie, éclairs et brume partagent le même modèle de lumière et de brouillard](/showcase/crimson-loong-duel.jpg)

*Le duel. Les écailles rouges et les blanches sont deux matériaux, mais la pluie, les éclairs, la brume et la lumière sur les aiguilles sortent d'un seul système.*

## Ce que ça prouve, et ce que ça ne prouve pas

Ce que ça prouve : la génération de code par IA a dépassé le stade du « écris une fonction » et du « écris un petit outil ». Elle peut travailler sur une longue durée et livrer un court 3D complet et autonome, en choisissant exprès la voie la plus dure, sans aucune ressource externe. Fable 5.2 est positionné sur les tâches d'agent à long horizon, et ce film tombe pile dans cette cible.

Ce que ça ne prouve pas mérite d'être dit aussi :

- **Ce n'est pas venu d'un seul prompt.** Les références Midjourney, l'orchestration multi-agents et les boucles répétées sont du travail humain.
- **Une démo n'est pas un benchmark.** Personne n'a relancé le même prompt, personne n'a comparé les modèles.
- **La fréquence d'images vaut pour une machine.** Les 60 fps du README, c'est un GPU de portable Apple Silicon à 3,7 mégapixels au maximum, et la page baisse sa résolution interne quand une image traîne. Sur un téléphone, l'auteur ne dit rien.
- **Le coût est inconnu.** Le « milliard de tokens » des commentaires est une supposition ; aucune facture n'a été publiée.
- **Voir le film n'est pas lire le code.** Quatre-vingt-dix secondes peuvent être superbes, mais la part de réglage manuel ne se voit que dans le code.

## Le voir, ou le démonter

![L'instant où il sort du lac : éclaboussure, embruns et anneaux sur l'eau](/showcase/crimson-loong-lake.jpg)

*Le plongeon et la remontée. L'eau qui se brise relève de `68_water.js`, les embruns qu'elle soulève de `70_fx.js`, et les deux tiennent la même ligne de temps.*

- **En ligne :** [chetaslua.github.io/crimson-loong](https://chetaslua.github.io/crimson-loong/). Un clic ou `M` pour le son, `Espace` met en pause image et son ensemble, et bouger le pointeur pousse un peu la caméra.
- **En local :** téléchargez `index.html` et ouvrez-le dans un navigateur de bureau avec WebGL 2. Ça marche depuis `file://`.
- **Comparer à la v1 :** `v1.html`, c'est 60 secondes, un dragon, 0,88 Mo. Mettez les deux côte à côte et comptez ce que le second dragon a ajouté.
- **Compiler soi-même :** `python3 tools/build.py`. `tools/` contient encore le banc de test de la production : capture d'images par Chrome headless, export de la partition en WAV, sonde de coût par image et diff d'images.

Si vous ne lisez que trois choses, lisez-les dans cet ordre : la feuille de temps de `88_film.js` (le rythme du film est littéralement un emploi du temps), la façon dont `60_dragon.js` peint les écailles dans un shader, et comment `85_audio.js` synthétise une partition entière et tous les effets sans un seul fichier audio.

## Crédits

Compilé à partir de l'article du 16 novembre 2026 « 只用Three.js，一个HTML文件造出双龙缠斗，Claude Fable 5.2炸场全网 », de SuperMMM sur le compte WeChat 初识Threejs. *Crimson Loong* (赤龍) est de ChetasLua ; le code et toutes les images sont publics sur GitHub, et three.js est sous licence MIT. Les trois images de cette page viennent du dossier `stills/` du projet et la couverture est la première image de la vidéo d'origine ; les droits restent à leurs auteurs.
