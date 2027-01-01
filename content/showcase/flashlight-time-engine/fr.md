---
slug: flashlight-time-engine
name: Flashlight Time Engine
summary: Un ingénieur d'OpenAI a créé avec GPT-6.3 Astra un moteur C++ où le temps n'avance que sous la lampe ; le goût compte encore, dit-il.
category: ai
tags: [GPT-6.3 Astra, Moteur de jeu, C++, Ray tracing, Simulation physique, Programmation IA]
author: Justin Ankrom (@jankrom123)
externalUrl: https://x.com/jankrom123/status/2138474705061310571
publishedAt: 2027-01-01
updatedAt: 2027-01-01
facts:
  - key: author
    value: Justin Ankrom (@jankrom123) · ingénieur OpenAI, ex-Meta
  - key: model
    value: GPT-6.3 Astra · moteur et physique en C++ depuis zéro
  - key: mechanic
    value: Le temps n'avance que là où le faisceau de la lampe tombe
  - key: simulation
    value: Jusqu'à 10 M de particules d'eau · 1 M+ cellules de feu · 120 Hz de temps local
    highlight: true
  - key: context
    value: Jour 6 de “12 days of Astra” · a raté les 3 premiers, promis les 9 restants
  - key: status
    value: Démo technique jouable · sans objectif · aucun lien public dans les posts
  - key: reception
    value: 7,7 M de vues · 66,9 K likes · 23,2 K signets (1er janv. 2027)
  - key: quote reach
    value: Décryptage espagnol de Nozel · 206 K vues
  - key: build cost
    value: Temps de construction et dépense de tokens non divulgués
sources:
  - title: Justin Ankrom sur X — I built a game where time only moves wherever I shine my flashlight
    url: https://x.com/jankrom123/status/2138474705061310571
    publisher: X
    date: 2026-12-31
  - title: Nozel (@Nozelcode) sur X — décryptage espagnol de la démo
    url: https://x.com/Nozelcode/status/2138655704365867455
    publisher: X
    date: 2026-12-31
  - title: Justin Ankrom sur X — “game developers are going to thrive more than ever”
    url: https://x.com/jankrom123/status/2138571831590182943
    publisher: X
    date: 2026-12-31
  - title: Justin Ankrom sur X — comment il itère avec des références visuelles et sonores
    url: https://x.com/jankrom123/status/2136987218535129126
    publisher: X
    date: 2026-12-27
  - title: Justin Ankrom sur X — “Right now, no objective”
    url: https://x.com/jankrom123/status/2138496070820745694
    publisher: X
    date: 2026-12-31
  - title: Jared Friedman sur X — défi 12 days of Astra
    url: https://x.com/snowmaker/status/2136520967828746624
    publisher: X
    date: 2026-12-25
  - title: Tao Media — Justin Ankrom Uses Astra 6.3 to Build a C++ Demo Where Flashlight Beams Control Time
    url: https://tao.media/justin-ankrom-uses-astra-6-3-to-build-a-cpp-demo-where-flashlight-beams-control-time
    publisher: Tao Media
    date: 2026-12-31
cover:
  src: /showcase/flashlight-time-engine.jpg
---

## Le faisceau est l’horloge

Un faisceau de lampe torche balaie une plage figée en plein désastre : une vague géante se courbe au-dessus d’un pick-up de secours rouge suspendu en l’air, des palmiers pliés derrière. Là où la lumière tombe, l’eau explose en gouttelettes et le pick-up se met à bouger. Là où la lumière part, cette partie du monde se fige de nouveau.

C’est tout l’accroche de la démo de 54 secondes de Justin Ankrom. Sa description tient en une phrase : “I built a game where time only moves wherever I shine my flashlight.” Le clip ressemble à une bande-annonce de jeu AAA, d’où la première réaction de beaucoup de gens : est-ce réel ? Sa réponse est étonnamment précise sur l’échelle et sur les limites : “Yes, my game is real. Yes, it's playable. And yes, it's a tech demo.”

Ce qui est intéressant, ce n’est pas seulement qu’un modèle ait écrit un moteur de rendu. C’est la façon dont un ingénieur expérimenté décrit ce qui l’a impressionné, ce qui reste non résolu, et ce qu’il veut que les autres en retiennent.

## Son jugement personnel : une fonction adorée, une limite assumée

Le préféré d’Ankrom, ce n’est ni le nombre de particules ni le ray tracing. C’est la **simulation locale du temps** : “Time is simulated independently across different parts of the world, down to individual water droplets and tiny pockets of fire. 120 times a second, the engine calculates how much light reaches each one and determines how fast time moves for it.”

Ce choix dit beaucoup de son goût. Presque toutes les démos techniques courent après un grand chiffre — dix millions de particules, quatre millions de polygones. Ankrom choisit la mécanique qui change le comportement du monde, puis la mesure à l’échelle d’une goutte. “VERY impressed by how well the physics simulation turned out”, ajoute-t-il. C’est le jugement d’un créateur, pas une puce de communiqué.

Il est tout aussi direct sur ce que la démo n’est pas. À la question « y a-t-il un objectif ? », il répond : “Right now, no objective. Just wanted to make a cool ass world with this concept.” Il y a une plage, un feu sur un radeau, une lampe et une règle temporelle ; il n’y a ni progression, ni histoire, ni multijoueur, ni raison de rejouer. Dans son long message, il dit que c’est “nowhere near a fully fleshed out game with a compelling gameplay loop” — et pourtant que c’est cool.

Il sait aussi distinguer la partie impressionnante de la partie difficile. Deux jours avant, il écrivait : “we're past the visual slop era, you just need to be creative and good at prompting. But still requires lots of iteration on gameplay loop and making it fun. The actual ‘game’ part isn't solved yet.”

## Ce qu’Astra 6.3 a réellement construit

Selon Ankrom, GPT-6.3 Astra a écrit le moteur de jeu et le moteur physique de zéro en C++. La liste des systèmes est longue :

- Simulation de fluides sur GPU avec jusqu’à 10 millions de particules d’eau.
- Feu volumétrique simulé sur plus d’un million de cellules.
- Dynamique des corps rigides maison, mouvement du feuillage et déformation du sable.
- Pipeline de rendu maison avec ray tracing accéléré par le matériel, éclairage HDR, réflexions et réfraction.
- Un calcul de lumière par élément 120 fois par seconde pour fixer sa vitesse de simulation locale.

![Vue à la première personne d’un palmier et d’une vague pendant que le faisceau de la lampe éclaire l’eau](/showcase/flashlight-time-engine-wave.jpg)

Dans la vidéo, la lampe est pointée sur une vague qui se brise autour du pick-up ; plus tard, le même faisceau éclaire un radeau et le feu s’étend. La simulation locale permet à différentes zones d’une même scène d’avancer à des vitesses différentes : des gouttes d’eau figées pendant que les flammes voisines montent.

C’est ce que Nozel (@Nozelcode) a relayé en espagnol à ses 213 K abonnés : « Astra 6.3 a construit son propre moteur graphique et physique de zéro en C++ », suivi des particules, du ray tracing et du temps local. Sa version parle de « BRUTAL » et conclut que « l’IA ne crée plus seulement des jeux, elle construit les moteurs qui les rendent possibles ». Il laisse de côté le contexte prudent fourni par l’auteur original.

## Le jugement derrière la démo : qui l’a construite

Une réponse doutait que l’auteur comprenne vraiment le code. Sa réplique est directe : “I'm an engineer at openai and was at meta before. I know how to code.”

Cela compte à la lecture de la démo. Ankrom n’est pas quelqu’un qui tape une phrase pour la première fois et reçoit un jeu fini. Il travaille chez OpenAI sur les Emerging Products et est passé par Meta. Il utilise le modèle dans un domaine où il peut juger le résultat : le fluide est-il crédible, l’éclairage tient-il, la physique se comporte-t-elle ? Son expérience personnelle fait partie de l’artefact.

Il situe aussi le projet comme un défi, pas un lancement produit. Après avoir manqué les trois premiers jours du défi “12 days of Astra”, il a promis un nouveau jeu pour chacun des neuf jours restants. Cette démo est le jour six. Le défi, annoncé par Jared Friedman avec l’équipe OpenAI, offrait 8 500 dollars de crédits OpenAI aux meilleurs projets 3D. Ce contexte explique la vitesse et le format démo.

## Son flux de travail : références, voix, critiques et beaucoup de direction

Ankrom a décrit sa méthode dans un autre fil, à propos d’un jeu de paintball antérieur. C’est concret et peu glamour :

- **Partir de références.** Pour le paintball, il a utilisé des vidéos à la première personne et des photos de vrais matchs, puis décrit des détails précis : chemins boueux, billes de peinture au sol, respiration et coéquipiers criant leurs positions.
- **Parler plutôt que taper.** Il passe plusieurs minutes à « rambling to the model in voice to text » sur ce que le jeu doit montrer, ressentir et sonner. “AI isn't magic, it can't read your thoughts.”
- **Mettre un conseil de critiques.** Dans son prompt nocturne pour Codex, il demande au modèle de créer trois sous-agents — spécialiste graphisme/cinématographie, spécialiste physique/animation/immersion et directeur créatif/technique brutal — et d’itérer jusqu’à ce que les trois donnent 10/10 partout.
- **Corriger tôt.** “When you see the model going in a direction you don't like… articulate exactly what you want.” Il insiste : le jeu n’est pas sorti d’un seul coup. Sans références du monde réel, il génère d’abord des images jusqu’à trouver une esthétique, puis ancre le projet dessus.
- **Être honnête sur le coût.** Son prompt nocturne est conçu pour “burn through your tokens”. Il n’a pas publié la dépense de tokens ni le temps de construction de cette démo, et dit que les boucles de jeu de qualité demandent encore beaucoup d’itérations.

Ce flux est la partie la plus transférable de l’histoire. Le résultat vient de longues notes vocales, de collecte de références, de planches d’images, de corrections répétées et de critiques — pas d’un prompt unique.

## Ce qu’il pense des développeurs de jeux

Les réactions virales sont vite devenues « les développeurs de jeux sont finis ». Ankrom refuse ce cadrage : “I actually think the exact opposite is going to happen. I think game developers are going to thrive more than ever before AND we're going to see a massive increase in the number of people building games. The overall pie is going to get a LOT bigger.”

Son raisonnement est précis. Les développeurs expérimentés pourront prototyper plus vite et consacrer plus de temps au gameplay, au monde, à l’interaction, à l’histoire et à la direction artistique. Ceux qui n’avaient ni temps ni compétences pourront donner vie à leurs idées. Sa ligne de résumé est presque une thèse : “AI is a tool. creativity, taste, vision and effort still matter.”

![Le faisceau de la lampe enflamme un radeau sur la plage pendant que l’eau voisine reste figée](/showcase/flashlight-time-engine-fire.jpg)

## Ce que je n’ai pas pu vérifier

J’ai regardé le clip de 54 secondes et lu les fils d’Ankrom, mais aucun build public ni dépôt n’est lié dans le post d’origine ou les réponses que j’ai lues. Je n’ai donc pas pu lancer la démo, vérifier le frame rate sur un GPU ordinaire, ni tester si la mécanique tient plus de quelques secondes. Qu’elle soit jouable est son affirmation ; je peux confirmer la vidéo, pas le build.

Plusieurs chiffres restent aussi ouverts :

- **Coût de construction :** ni tokens, ni nombre de prompts, ni heures pour cette démo.
- **Matériel :** la vidéo est en 4K, mais machine et frame rate ne sont pas indiqués.
- **Profondeur :** selon lui, pas d’objectif, de progression ni de boucle de rejeu.
- **Attribution :** il dit que le modèle a écrit le moteur, mais la part d’architecture, de débogage et d’optimisation venue de la direction humaine n’est pas détaillée.

Pour trancher, il faudrait un build ou un dépôt public, une trace représentative des prompts et itérations, un benchmark sur un GPU connu et une session de jeu longue sans coupes. D’ici là, à traiter comme la démonstration d’une mécanique et d’un flux de travail, pas comme la preuve que l’IA a résolu la partie difficile du développement de jeux.

## Verdict

> **À regarder si…**
> Vous vous intéressez à l’évolution des outils de jeu assistés par modèle. La mécanique est réellement astucieuse, et le plus utile reste le commentaire d’Ankrom : horloges locales, une démo sans objectif, et une méthode fondée sur références, notes vocales, critiques et itération.
>
> **À ne pas surinterpréter si…**
> Vous pensez qu’un clip de 54 secondes prouve la fin des développeurs de jeux. L’auteur dit le contraire, et sa liste honnête de manques — sans objectif, sans progression, sans build publique, coût inconnu — est le bon cadre de lecture.
