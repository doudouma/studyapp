---
slug: living-ascii
name: living-ascii
summary: Une photo devient 160 000 brins balancés par le vent, puis une boucle ASCII sans couture — MIT, three.js et un skill pour Claude Code.
category: experiment
tags: [Three.js, GLSL, ASCII, Open source, Claude Code]
author: Yusen (yusen-dev)
externalUrl: https://github.com/yusen-dev/living-ascii
publishedAt: 2026-12-12
updatedAt: 2026-12-12
facts:
  - key: author
    value: Yusen (yusen-dev)
  - key: license
    value: MIT · gratuit
  - key: strands
    value: 160 000 par image de 1080×1772
    highlight: true
  - key: glyphs
    value: 32 glyphes de trait · 8 angles × 4 graisses · cellules de 5×7 px
  - key: loop
    value: 12 s · 30 fps · sans couture par construction
  - key: render time
    value: ~10 min par boucle de 12 s en 1080 px de large
  - key: needs
    value: Node 18+ · navigateur WebGL2 · ffmpeg fourni
  - key: stars
    value: 391 · 13 forks (2026-12-12)
  - key: reach
    value: 220 K vues · 8,2 K j'aime sur X
sources:
  - title: Yarry sur X — publication de démonstration de living-ascii
    url: https://x.com/aiiii498/status/2130876183000883370
    publisher: X
  - title: yusen-dev/living-ascii — code source (MIT)
    url: https://github.com/yusen-dev/living-ascii
    publisher: GitHub
  - title: Codrops Discover — living-ascii
    url: https://tympanus.net/codrops/discover/living-ascii/
    publisher: Codrops
cover:
  src: /showcase/living-ascii.jpg
---

## Un clip de 13 secondes qui fait ce que les filtres ASCII ne font pas

Le post qui a circulé commence par un reproche : la plupart des filtres ASCII se contentent de forcer l'image dans une grille de caractères, et dès que ça bouge, le résultat est raide et se dissout en bruit. Vient ensuite l'alternative : une photo reconstruite en quelque 160 000 brins qui ondulent, chaque trait ASCII tournant pour suivre le brin qu'il recouvre. De loin, on voit un champ balayé par le vent ; de près, des caractères en mouvement.

L'affirmation est facile à vérifier, puisque le projet est sous licence MIT et tourne en local. J'ai cloné le dépôt, lancé le serveur et ouvert l'exemple par défaut en 1080×1772. L'affichage à l'écran confirme ce que suggère la vidéo : 160 000 brins, vent à 51°, caractères de cinq pixels sur sept.

C'est toute l'idée. La plupart des outils de « vidéo ASCII » sont un post-traitement : on échantillonne la luminosité, on choisit un caractère, on anime les caractères. living-ascii anime d'abord un champ de brins, puis dessine les caractères par-dessus. La couche de caractères ne produit pas le mouvement : elle est recalculée à partir des brins à chaque image.

![La même herbe en trois étapes : la photo, 160 000 brins et les glyphes de trait](/showcase/living-ascii-pipeline.jpg)

## Trois passes, et c'est la photo qui choisit le vent

1. **Lire la photo comme un champ.** L'image est ramenée à 640 px de large et cuite dans une texture à quatre canaux : une luminance très floutée (les crêtes), une luminance peu floutée (les touffes) et un vecteur de direction à angle doublé issu d'un tenseur de structure. Les brins poussent perpendiculairement au gradient de luminance : le grain de la photo devient le grain du champ.
2. **La reconstruire en brins.** Environ 160 000 rubans à sept segments en 1080×1772, chacun portant la couleur de la zone qu'il couvrait au repos.
3. **Dessiner les caractères par-dessus.** Une seconde passe enregistre l'orientation de chaque brin par cellule de 5×7. La cellule choisit l'un des 32 glyphes de trait (8 angles × 4 graisses), ajustés pour que chaque graisse allume le même nombre de pixels quel que soit l'angle. Sans ça, les brins horizontaux paraîtraient plus sombres que les diagonaux.

Le vent par défaut n'est pas une constante : c'est la direction dominante de la texture de la photo. L'herbe de l'exemple penche donc déjà à 51°, et l'animation la pousse là où l'image pointait. La lumière suit la même logique : un soleil tourne autour de la direction lumineuse de l'image, et une valeur en degrés peut le déplacer.

C'est la différence entre une image avec un filtre et une image avec une direction de vent.

## Ce que ça donne à l'échelle 1:1, et pourquoi le téléphone tranche

Ma première surprise : en pleine résolution, les caractères sont presque illisibles. Une cellule de 5×7 dans une image de 1080 px, c'est une moustiquaire : on voit une matrice de points colorés, pas des lettres. Ce n'est pas un défaut, c'est la distance de vision pour laquelle l'objet est conçu. Réduisez l'image à la largeur d'un téléphone et les traits se fondent de nouveau dans l'herbe.

La vérification de l'auteur repose exactement là-dessus. Prenez deux images espacées d'une demi-seconde, réduisez-les à 360 px de large et comparez : si le PSNR approche 29 dB, le balancement est trop discret ; autour de 25 dB ou moins, il se voit. J'ai fait ce contrôle sur l'exemple par défaut et obtenu 20,35 dB : le mouvement est indéniable, même à une largeur où aucun caractère n'est résolu.

En mode `flow` — les brins sans la couche de glyphes — la même image paraît photographique. C'est le meilleur argument : ce sont les brins qui travaillent, pas le filtre.

![La couche ASCII en 1080 px de large, où chaque caractère n'est qu'un point de 5×7](/showcase/living-ascii-ascii.jpg)

L'exemple par défaut est vertical, 1080×1772, d'où les fonds d'écran publiés : une découpe bureau en 3840×2160 et une découpe téléphone en 1290×2796. Rendez à la taille où l'image sera montrée : les glyphes font cinq pixels de large, et les agrandir les renvoie à l'état de pâte.

## Là où ça échoue, visiblement

Le README est d'une honnêteté rafraîchissante : les bâtiments, les visages et le texte fonctionnent moins bien, parce que les brins étalent les contours nets. Je l'ai testé avec le logo du projet lui-même. En 1080×450, il a produit 40 632 brins, et le résultat échoue exactement comme annoncé : les contre-formes des lettres se bouchent, les bords brillent, et la petite ligne de légende en bas se réduit à une traînée de points. Une typographie lisible ne survit pas à ce pipeline.

La seconde limite tient au flux de travail, pas au shader. Il n'y a pas d'application hébergée. On lance `npm start`, on place une image dans `input/` et on pilote tout par paramètres d'URL (`img`, `wind`, `light`, `amp`, `density`, `width`, `height`, `focus`, `t`, `export`). Une boucle de 12 secondes en 1080 px prend une dizaine de minutes, et l'onglet doit rester au premier plan pendant tout ce temps : il rend image par image et envoie des PNG à un serveur local qui appelle ffmpeg. C'est un outil qu'on laisse tourner, pas un jouet web.

![Le logo du projet passé dans le pipeline : contre-formes bouchées, petite légende disparue](/showcase/living-ascii-text.jpg)

Pas de tableau de bord, pas de galerie de presets, aucun moyen de prévisualiser sa propre image sans éditer l'URL. Deux pull requests de la communauté — un panneau d'upload et un correctif pour que les exports ne s'écrasent plus — étaient encore non fusionnées à la date de cet article.

## Le fichier de skill est la vraie documentation

Le fichier le plus utile du dépôt n'est pas le README, mais `SKILL.md`, qui permet à Claude Code de faire tout le travail : juger si l'image convient, régler vent et lumière, exporter, puis vérifier. Les contrôles sont concrets : boucle sans couture via `npm run check`, mouvement à taille de téléphone via PSNR, couleur comparée par bandes de luminosité, aucune tache noire.

Il contient aussi une liste « pièges déjà résolus — gardez-les résolus » qui se lit comme les cicatrices des versions précédentes :

- Le MSAA extrapole les varyings un peu hors de 0–1, `pow()` renvoie NaN, et le mipmap étale cela en carrés noirs.
- Tout terme en mouvement qui ne se répète pas un nombre entier de fois par boucle casse la couture.
- Un bruit qui dérive doit utiliser une fonction périodique à période entière.
- Les traits doivent être ajustés pour que chaque graisse allume le même nombre de pixels à tous les angles.
- Les hautes lumières gardent leur saturation et ne tirent vers le crème chaud qu'au sommet ; les blanchir perd la couleur, les saturer fait néon.
- Les ombres gardent des traits fins plus un halo pour se lire comme couleur sombre, pas comme noir.

La phrase la plus précieuse du projet est celle qui prévient qu'il ne faut pas « corriger » le manque d'éclat en poussant l'exposition ou la saturation des traits, parce que c'est ainsi que les versions précédentes sont devenues surexposées et fluorescentes. C'est une erreur précise, consignée pour ne pas être refaite.

## Réception : sauvegardé comme technique

Le post a fait ce que le clip promettait : environ 220 K vues, 8,2 K j'aime et 6,2 K enregistrements en deux jours. Le rapport entre enregistrements et j'aime est le plus intéressant : les gens ont sauvegardé la méthode, pas seulement la vidéo. Codrops l'a mis en avant dans Discover, et le dépôt compte 391 étoiles et 13 forks.

Cet écart entre vues et étoiles colle à sa forme : c'est un moteur de rendu local avec une boucle de dix minutes, pas un site qu'on essaie en un clic.

L'effet le plus révélateur est la réutilisation en aval. Un autre projet, paprika3d, distribue living-ascii comme modèle de skill et ajoute une passe ASCII temps réel pour des scènes 3D, ce qui suggère que la méthode — d'abord les brins, ensuite les glyphes — voyage plus loin que la démo.

## Verdict

> **À utiliser pour** l'herbe, le blé, les poils, les cheveux, les roseaux, l'encre et les coups de pinceau, l'eau balayée par le vent : toute photo qui a déjà une direction que le vent peut suivre. Rendez à la taille où l'image sera montrée.
>
> **À éviter pour** les portraits, les bâtiments, la typographie et les captures d'interface. Le pipeline mange les bords nets par conception, et aucun réglage ne les ramène.

Le prix d'entrée : un Node installé, dix minutes par boucle et un onglet qu'on ne peut pas toucher. En échange, on obtient ce que presque aucun filtre ASCII n'a : des caractères attachés à quelque chose qui bouge vraiment.
