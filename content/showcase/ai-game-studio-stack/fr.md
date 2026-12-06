---
slug: ai-game-studio-stack
name: 20 dépôts, un studio de jeu IA gratuit
summary: La liste de 20 dépôts de Leo pour faire des jeux avec l'IA, réordonnée selon l'étape qui bloque vraiment — les cinq que j'installerais aujourd'hui, les quatre qui coûtent plus de contexte qu'ils n'en rendent et les deux qui changent le plus le résultat.
category: resource
tags: [Jeux IA, Open source, Claude Code, MCP, Jeux indés, Three.js]
publishedAt: 2026-12-04
updatedAt: 2026-12-06
author: Leo (@double_burger_2)
externalUrl: https://x.com/double_burger_2/status/2128762823241277481
facts:
  - key: repos
    value: 20 dépôts · 4 étapes
  - key: shortlist
    value: 5 que j'installerais aujourd'hui
    highlight: true
  - key: stars
    value: ~581 k au total le 6 décembre (moteurs inclus)
  - key: licenses
    value: MIT et Apache-2.0, plus un GPL-3.0
  - key: agent
    value: Claude Code · Codex · Antigravity
  - key: author
    value: Leo (@double_burger_2)
  - key: reach
    value: 4,7 k j'aime · 397 reposts · 329 k vues en deux jours
---

## C'est un bon menu, pas un plan d'installation

Le post de Leo est solide. Vingt dépôts avec étoiles, limites et cas d'usage : mieux que la plupart des fils sur le « développement de jeux avec l'IA ».

Mais une liste est un menu. Si vous installez les vingt, vous n'obtenez pas un studio : vous obtenez un agent plus lent et un dossier de dépôts que vous n'ouvrirez plus.

Je le sais parce que j'ai fait cette erreur. Chaque serveur MCP et chaque dossier de skills ralentissent un peu l'agent, et chaque dépôt mis en favori parce que son README était meilleur que mon problème actuel est toujours là, fermé.

J'ai donc réordonné la liste selon la question que je me pose en plein projet : quelle étape bloque maintenant ? Tout le monde a déjà un moteur. Ce qui bloque est plus précis. L'agent lit le code mais ne voit pas la viewport. Le jeu démarre, et personne ne peut prouver qu'il démarre encore après la prochaine modification. L'art, ce sont des boîtes grises. La musique est une boucle de douze secondes. L'idée de mod demande une machine que vous acceptez de casser.

Ce tri transforme vingt dépôts en cinq décisions.

## Trier par panne, pas par étoiles

| Ce qui bloque | À prendre | Pourquoi |
| --- | --- | --- |
| L'agent n'atteint pas l'éditeur | le pont MCP de votre moteur | Il change ce que le modèle peut voir et faire, pas ce qu'il sait |
| Impossible de prouver que le build tourne encore | Playwright | Captures et erreurs console remplacent « ça a l'air bon » par des preuves |
| Tout est une boîte grise | Blender MCP, puis Blender Skills | Le pont donne des mains ; les skills donnent un flux |
| Pas de musique, pas d'impact | ACE-Step 1.5 et pixelfx | Les deux tournent en local et gratuitement ; les deux sont les étapes que le solo saute |
| L'agent écrit du code de jeu générique | un pack de skills pour votre moteur | Six packs avec routeur se disputent la même fenêtre de contexte |
| Vous voulez modder un jeu PC déjà sorti | Universal Modder | Le seul qui touche à un logiciel que vous n'avez pas écrit |

## Les cinq que j'installerais aujourd'hui

### Playwright est l'élément le plus utile de la liste, et ce n'est pas un outil de jeu

Le cas Cinderwatch sur ce site est l'argument. Son dépôt embarque un pilote Chrome headless — wait, shot, eval, click, move, key, plus l'émulation mobile — et un enregistreur fixe à 1/60 s lié à une seed, avec des paramètres d'URL pour la seed, le biome, le niveau, la vitesse et le framerate. Ce n'est pas du test pour le test. C'est ce qui permet d'itérer un jeu en un seul fichier sans qu'un humain rejoue les trois premières minutes à chaque changement.

La plupart des projets du week-end s'arrêtent à « ça tourne sur ma machine ». Playwright est le moyen le moins cher de déplacer cette ligne d'arrivée : charger le build, attendre, capturer, échouer sur une erreur console, comparer deux images. Pas besoin d'une religion de test. Il faut un script qui dit que le canvas n'est pas noir.

C'est aussi l'élément qui survit le mieux à un changement de modèle. Les captures ne périment pas.

### Blender MCP, et seulement ensuite Blender Skills

37 000 étoiles, GPL-3.0, le pont le plus utilisé du coin 3D de cette liste. Il permet à l'agent de monter des scènes, régler matériaux et lumières, exporter des assets, au lieu d'écrire un script Blender en espérant que ça passe.

Les 94 skills Blender n'ont de sens qu'une fois le pont opérationnel. Avant, c'est un vocabulaire pour une conversation que l'agent ne peut pas avoir.

Une note de licence : GPL-3.0 convient pour utiliser l'outil ; à regarder de plus près si vous redistribuez un paquet qui l'inclut.

### Three.js Game Skills, parce que ce site publie des liens

Dix skills pour la 3D navigateur, un pack de départ d'effets d'armes et de magie, des scripts de jeu automatique et un support natif de Claude Code, Codex et Antigravity. C'est le plus proche des builds en un seul fichier que nous couvrons, et le pack d'effets est la partie qui fait gagner de vrais jours.

Si votre cible est un mini-jeu WeChat, regardez plutôt DSH Game Studio. Sa limite « moins de 4 Mo » n'est pas une note de bas de page : c'est une contrainte de distribution qui décide de l'art disponible.

### pixelfx est le trésor caché

244 effets, chacun un petit morceau de code, exportable en images d'animation. Dans un build en un seul fichier, les effets codés sont déterministes, petits et faciles à régler. Un atlas de textures d'explosions n'est rien de tout cela. La skill Claude Code incluse laisse l'agent dessiner, regarder l'image et corriger : une petite boucle de feedback dans l'étape artistique.

S'il ne fallait garder qu'un des vingt, je garderais celui-là.

### ACE-Step 1.5 est l'étape que tout le monde saute

Moins de 4 Go de VRAM, local, gratuit, illimité, compatible Mac. La musique et les boucles sont là où le projet solo s'arrête, pas là où il commence. Cela transforme « j'ajouterai l'audio plus tard » en tâche de dix minutes.

C'est toute l'installation : un pack de skills pour le moteur, un pont pour les assets, une bibliothèque d'effets, un modèle de musique et un pilote de navigateur qui lance le build chaque nuit. Cinq dépôts, un travail chacun. Les quinze autres restent en favoris.

## Les quatre que je n'installerais pas aujourd'hui

**Claude Code Game Studios** (42 k étoiles, MIT). 49 agents de rôle et 75 skills de flux. Seul, j'ai besoin de trois rôles : quelqu'un pour contester le design, quelqu'un pour écrire le code, quelqu'un pour casser le build. 49 intitulés, c'est un menu de prompts que j'ouvrirai une fois.

**Awesome GameDev Agent Skills** (13,5 k étoiles, 79 skills, 12 moteurs). L'ampleur est l'inverse du levier. Un routeur qui choisit la skill à votre place résout un problème que vous n'avez pas : vous savez déjà quel moteur vous utilisez. Installez le pack de ce moteur.

**TRELLIS.2** (13,4 k étoiles, MIT, 4 milliards de paramètres). L'image vers 3D est vraiment utile pour des props. C'est le mauvais outil pour un personnage riggé, et c'est un engagement GPU. Son dernier push date de juillet 2026, vieux pour ce coin du monde.

**Universal Modder** (10 k étoiles). Pointer un agent vers un jeu PC installé, lire le code, écrire un mod, le tester dans le vrai jeu. C'est l'élément le plus cool et celui au plus grand rayon d'action : anti-cheat, sauvegardes, logiciels que vous n'avez pas écrits. Utilisez une machine à part, ou pas du tout.

## Là où le diagnostic est juste

L'approche de Leo est meilleure que la plupart des fils « jeu + IA » : l'écart est dans le process, le contrôle du moteur, l'art et le playtest. C'est correct, et la liste est organisée autour de ça.

La section moteurs a aussi raison pour une raison moins évidente : les fichiers de projet en texte brut rendent un moteur sympathique à l'agent. Godot stocke scènes et scripts en texte ; three.js est un fichier ; Unity et Unreal sont des projets binaires avec une couche de texte par-dessus. Si vous voulez que l'agent lise le projet, choisissez le moteur qui le permet.

Les cas de ce site se situent aux deux extrémités de la liste. Cinderwatch réunit un fichier de 1,11 Mo, zéro asset externe et un enregistreur à seed fixe dans le même build : la preuve que l'acceptation automatisée n'est pas un bonus. AI Fishing Game a pris l'autre route avec Blender MCP et Godot, et l'a payée avec un forfait Claude Max qui a atteint sa limite en quelques jours, forçant Codex à prendre le relais. Les deux finissent au même endroit : branchez d'abord l'étape, comptez les installations ensuite.

## Ce que la liste ne dit pas

- **Les étoiles mesurent la distribution, pas l'adéquation.** Un moteur à 121 k n'est pas meilleur qu'un pack à 3 k pour votre problème. Et les chiffres bougent : OhMyGame est passé de 4,9 k dans le post à 5,5 k en deux jours ; pixelfx de 10,7 k à 11,4 k.
- **Les packs de skills vieillissent le plus vite.** Ils encodent le comportement d'un modèle, et les mises à jour les cassent. Fixez un commit et gardez une copie qui marche.
- **Chaque outil MCP est une taxe de contexte.** Cinquante outils sur quatre serveurs peuvent chasser votre vrai code. Installez un pont à la fois et vérifiez que l'agent écrit toujours bien.
- **Aucun dépôt ne dit si le jeu est amusant.** Playwright prouve que le build n'est pas cassé. Pas qu'il vaut la peine d'être joué.
- **Le document de design reste le vôtre.** Vingt dépôts améliorent l'exécution. Aucun ne décide ce que fait le joueur dans les trente premières secondes.
- **La facture n'est pas le logiciel.** Les vingt sont gratuits. Le GPU, l'abonnement à l'agent et les heures passées à câbler des MCP ne le sont pas.

## Une entrée en 90 minutes

1. **Dix minutes :** choisissez la cible de distribution, puis le moteur. Un lien signifie three.js ou Phaser ; Steam signifie Godot ou Unity.
2. **Vingt minutes :** installez le MCP de ce moteur et prouvez la boucle. L'agent crée un cube, le déplace, prend une capture. S'il n'y arrive pas, le reste de la liste n'a aucune importance.
3. **Vingt minutes :** installez Playwright et écrivez un script : charger le build, attendre trois secondes, capturer, échouer sur une erreur console.
4. **Vingt minutes :** construisez la plus petite boucle complète : une entrée, un état d'échec, un état de victoire. Sans art.
5. **Vingt minutes :** seulement maintenant, ajoutez un pack de skills, pixelfx et ACE-Step. Les ajouter avant l'étape quatre, c'est comme ça que le dossier se remplit et que le jeu ne sort jamais.

## Verdict

> **En une ligne**
> La liste mérite d'être mise en favori ; l'ordre mérite d'être ignoré. Installez d'abord les boucles de feedback, le studio ensuite.

> **Le bémol**
> Le diagnostic est juste et le menu généreux. Mais vingt dépôts sont un catalogue de pièces, et un studio est un ordre d'opérations. Les deux éléments qui changeront votre production sont les moins spécifiques au jeu : un pilote de navigateur qui prouve que le build tourne encore, et un pont qui laisse l'agent voir l'éditeur.

## Réception

Le post a récolté 4,7 k j'aime, 397 reposts et 329 k vues en deux jours, avec 102 réponses. C'est la suite « jeux » de la liste UI/UX que Leo a publiée le 30 novembre — dix-sept dépôts frontend, même format : un numéro, des étoiles, une ligne sur la limite et un lien.

Le format est facile à copier. La question difficile vient après : est-ce que j'installe les vingt ? Le post n'y répond pas. Ce texte essaie.
