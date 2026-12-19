---
slug: astra-snowboarding
name: Astra Snowboarding
summary: L'expérience de 12 heures de Leo avec GPT-6.3 Astra : un jeu de snowboard navigateur sans moteur, montré dans un clip de 38 secondes.
category: experiment
tags: [GPT-6.3 Astra, Three.js, Jeu navigateur, Vibe Coding, Snowboard]
author: Leo (@Leo_Elory)
externalUrl: https://x.com/Leo_Elory/status/2134018037150023849
publishedAt: 2026-12-18
updatedAt: 2026-12-19
facts:
  - key: author
    value: Leo (@Leo_Elory) · construit @EloryAI
  - key: models
    value: GPT-6.3 Astra
  - key: build time
    value: 12 heures · en solo · sans moteur de jeu
    highlight: true
  - key: stack
    value: Navigateur + Three.js (selon la presse) · code pur
  - key: session cost
    value: ~20 % du quota hebdomadaire d'un forfait à 100 $ (~5 $) · estimation de l'auteur
  - key: shown
    value: Clip de 38 secondes · 1920×1080
  - key: playable
    value: Pas encore de version publique (2026-12-19)
  - key: reach
    value: 2,3 M de vues · 3,7 K likes · 1,5 K favoris (2026-12-19)
sources:
  - title: Leo sur X — le post du snowboard
    url: https://x.com/Leo_Elory/status/2134018037150023849
    publisher: X
  - title: Leo sur X — « je construis une plateforme où j'hébergerai tous mes jeux »
    url: https://x.com/Leo_Elory/status/2134088737722445972
    publisher: X
  - title: VibeGamer — la démo de descente en snowboard de Leo réalisée en 12 heures avec Astra 6.3 et Three.js
    url: https://vibegamer.io/blog/leo-elory-astra-6-3-snowboarding-demo
    publisher: VibeGamer
cover:
  src: /showcase/astra-snowboarding.jpg
---

## Leo a passé 12 heures à demander une seule descente à Astra

Le 18 décembre 2026, Leo (@Leo_Elory) — un développeur dont la bio indique « building @EloryAI » — a publié un clip de 38 secondes avec quatre lignes de texte : il a demandé à GPT-6.3 Astra de lui faire un jeu de snowboard de descente. Il y a passé 12 heures de travail. Sans moteur de jeu, juste du code. Ça tourne dans le navigateur.

C'est tout ce que le public a pour l'instant : une légende, un clip, et aucun lien pour y jouer. La vidéo s'ouvre sur un rider en veste orange qui appuie sa courbe dans la poudreuse sur une crête enneigée, avec des pics alpins déchiquetés et un soleil doré bas derrière lui. L'image est belle. Ce n'est pas encore un jeu que l'on peut prendre en main.

![Un snowboardeur en veste orange qui carve sur une crête alpine sous un soleil bas](/showcase/astra-snowboarding.jpg)

## Ce que 38 secondes peuvent dire, et ce qu'elles ne peuvent pas

À voir le clip seul, la descente paraît continue : le rider enchaîne les virages, soulève un nuage de neige et garde sa trajectoire vers la crête. Ce que le clip ne peut pas montrer, c'est tout ce qui fait d'un jeu un jeu — un écran de départ, une boucle de score, la sensation d'une chute, la réaction des contrôles, une piste construite à la main ou générée, ou la tenue du framerate sur un portable ordinaire.

Je n'ai pas pu y jouer ; au 19 décembre 2026, il n'y a pas de version publique. C'est donc le récit de l'auteur et une vidéo, pas un test en main. La lecture la plus honnête est d'y voir un carnet de développement avec une bande-annonce attachée.

## Le chiffre qui rend le post intéressant

Dans les réponses, Leo estimait que la session de 12 heures avait consommé environ 20 % du quota hebdomadaire de son abonnement à 100 $ — à peu près 5 $ en termes d'abonnement, ou autour de 200 $ si c'était facturé en crédits d'API bruts, selon l'article de VibeGamer. C'est la comptabilité de l'auteur lui-même, pas une facture, et personne ne l'a vérifiée.

Cela reste le détail le plus utile du fil, parce qu'il transforme « 12 heures » en repère auquel un autre créateur solo peut se comparer. Le temps sans le coût masque la vraie contrainte du coding agentique : un jeu navigateur en une journée impressionne moins s'il avale discrètement un mois de quota.

| Affirmation | D'où elle vient | Ce qui la confirmerait |
| --- | --- | --- |
| 12 heures de travail | Le post original de Leo | Journaux de session, commits ou un time-lapse |
| Sans moteur de jeu, juste du code | Le post original de Leo | Le code source ou l'inspection du build |
| Réalisé avec Three.js | La couverture de VibeGamer, pas le post | Le code source |
| ~20 % du quota hebdomadaire | Leo en réponse, via VibeGamer | Tableau de bord d'usage ou facture |
| Tourne dans le navigateur | Le post de Leo + le clip 1080p | Un lien jouable, testé sur ordinateur et mobile |

## « Sans moteur », l'affirmation à creuser

Si la légende est exacte, il n'y a derrière ni projet Unity ni projet Godot — juste du code navigateur et un moteur de rendu, que VibeGamer identifie comme Three.js. C'est un choix sensé pour un prototype solo : un simple bundle web s'ouvre depuis une URL, se partage avec un ami et se charge sur n'importe quelle machine équipée d'un navigateur, sans pipeline d'export.

Cela rend aussi la formule facile à surinterpréter. « Sans moteur de jeu » ne veut pas dire « sans bibliothèques » ni « tout depuis zéro ». Sans le code ni le prompt, impossible de savoir quelle part de la montagne, de l'éclairage et du rider est procédurale, quelle part relève d'une astuce de shader, et quel travail d'assets se cache derrière la vidéo. L'affirmation est plausible ; elle n'est pas encore vérifiable.

## Puis Internet a réclamé le lien

Le post a voyagé bien au-delà du compte de Leo, qui comptait 1 530 abonnés au moment de la vérification. Au 19 décembre — environ 16 heures après la publication — X affichait près de 2,3 millions de vues, 3 696 likes, 183 reposts, 1 483 favoris et 314 réponses, plus 107 autres posts citant le sien. Les réponses étaient dominées par une seule demande : on y joue où ?

La réponse de Leo est arrivée environ cinq heures après le post d'origine : « A lot of people are asking for a link to play it. I'm building a platform where I will host all my games from. Follow @EloryAI. » Cette suite a récolté 83 K vues et 94 likes de plus. C'est une séquence très 2026 : la démo se taille un public, puis on annonce une plateforme d'hébergement pour le récupérer. L'écart entre le clip viral et le build absent, voilà la vraie histoire.

## Où l'enthousiasme doit s'arrêter

- Le post original ne contient ni lien jouable, ni dépôt, ni prompt, ni liste de crédits. Tout ce qui dépasse « navigateur + code » vient de la presse secondaire ou des réponses.
- Un clip de 38 secondes ne prouve pas une boucle de jeu complète. Il montre un tronçon de descente, pas une progression, un score, un échec ou une rejouabilité.
- Le coût est une estimation donnée par l'auteur en réponse et arrondie par un article tiers. À prendre comme repère, pas comme benchmark.
- La plateforme d'hébergement @EloryAI promise n'était pas en ligne au moment d'écrire ces lignes : « j'hébergerai tous mes jeux » est un plan annoncé, pas une fonctionnalité livrée.

## Verdict

> **À suivre si** vous observez ce qu'une personne peut livrer en une journée de travail avec un modèle de code de pointe, et que la partie peu glamour vous intéresse : quota consommé, nombre d'itérations, et si une démo devient quelque chose de jouable.
>
> **À ne pas classer comme** « Astra a construit un jeu de snowboard complet en 12 heures ». C'est une expérience navigateur de 12 heures montrée en 38 secondes, sans version jouable au moment d'écrire ces lignes. Ce qui est intéressant, c'est le flux de travail et sa transparence sur les coûts — pas un jeu fini que l'on pourrait comparer fonction par fonction.
