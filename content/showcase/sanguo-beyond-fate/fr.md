---
slug: sanguo-beyond-fate
name: Sanguo: Beyond Fate
summary: Jeu tactique HD-2D des Trois Royaumes développé seul avec du codage IA, Godot, Blender et NB3 : l'ordre en quatre étapes, 149 contrôles et deux bugs attrapés.
category: experiment
tags: [Godot, Blender, NB3, HD-2D, Codage IA, Jeu Indé]
author: AI的岔路口 (WeChat)
externalUrl: https://mp.weixin.qq.com/s/Jaesee7WwbwUm5f_VurUGQ
publishedAt: 2026-12-23
updatedAt: 2026-12-23
facts:
  - key: author
    value: AI的岔路口 · article WeChat
  - key: version
    value: 0.9.8 · jouable du prologue au chapitre 3
  - key: scale
    value: 70 lieux · 105 rues · 529 façades
    highlight: true
  - key: models
    value: NB3 (Nano Banana 3) · codage IA
  - key: stack
    value: Godot · Blender (scripts Python sans interface)
  - key: checks
    value: 132 scripts de jeu · 149 scripts de vérification automatique
  - key: performance
    value: 60 fps · 2 640 images · 95 % ≤ 17,1 ms
  - key: platforms
    value: macOS uniquement pendant le développement · 2560 × 1440
  - key: caveats
    value: Pas de build publique · chapitres suivants non produits
sources:
  - title: AI的岔路口 — Comment j'ai fait un jeu des Trois Royaumes HD-2D avec du codage IA
    url: https://mp.weixin.qq.com/s/Jaesee7WwbwUm5f_VurUGQ
    publisher: WeChat
    date: 2026-12-23
cover:
  src: /showcase/sanguo-beyond-fate.jpg
---

## Un build 0.9.8 avec 529 façades, raconté par son unique développeur

Le 23 décembre 2026, le compte WeChat AI的岔路口 a publié un journal de développement à la première personne sur 《三国·天命之外》 — *Sanguo: Beyond Fate*, titre provisoire —, un jeu tactique HD-2D des Trois Royaumes réalisé avec du codage IA, Godot, Blender et NB3 (Nano Banana 3). L'auteur affirme que le prologue jusqu'au chapitre 3 se joue de bout en bout, que le build local est en 0.9.8 et qu'il tient 60 fps en 2560 × 1440 sur 70 lieux, 105 rues piétonnes et 529 façades de boutiques.

L'article ne contient ni lien de téléchargement ni build jouable, seulement une vidéo de gameplay et cinq cartes de comparaison. Tous les chiffres ci-dessous sont donc rapportés par l'auteur ; je n'ai rien pu rejouer. Ce qui est vérifiable, c'est le raisonnement — et c'est la partie la plus rare.

![Scène nocturne sur un pont avec une interface de dialogue en anglais : « The shoal is north of here. Cross the river and you're behind the watchtower. »](/showcase/sanguo-dialogue.jpg)

## Le vrai conseil est un ordre en quatre étapes, pas une liste d'outils

L'article cherche à expliquer comment ne pas abandonner en route un jeu fait avec du codage IA. Sa réponse n'est ni un modèle ni un prompt, mais l'ordre dans lequel le travail a eu lieu :

| Étape | L'approche évidente — et pourquoi elle casse | Ce que le build 0.9.8 a fait |
| --- | --- | --- |
| 1. Fixer le périmètre | L'IA ajoute des fonctions sans cesse ; changer la couche visuelle plus tard casse la base | Prototyper du prologue au chapitre 3 en 2D simple dans Godot, puis ne remplacer que la couche d'affichage à la fin |
| 2. Produire l'art | La 3D modélisée à la main ne passe pas à l'échelle ; la génération libre dérive en échelle | Des scripts Python pour le décor dans Blender ; NB3 habille des mannequins blancs pour les personnages pixel |
| 3. Changer la caméra | La perspective de rue est belle mais masque les cases en tactique | Perspective à 29° pour explorer ; orthographique à 50° au placement des unités |
| 4. Empêcher les régressions | Plus de scènes signifie plus de casse ; les parcours à la main ne couvrent jamais tout | 149 scripts de contrôle en ligne de commande Godot pour blocages, occlusion et temps d'image |

Le reste du texte suit cet ordre, car les outils sont remplaçables et c'est la séquence qui constitue le jugement transférable.

## Étape 1 : couper les fonctions avant que l'IA ne coupe le jeu à ta place

L'avertissement de la première semaine est précis : au début on veut ajouter politique intérieure, construction de villes et collecte de ressources, et un agent de codage allongera volontiers chacune de ces idées. « Si tu ne mets pas de limite, en quelques jours tu obtiens un tas de systèmes à moitié finis qui se battent entre eux », dit l'article (traduit du chinois).

Le périmètre a donc été coupé net : pas de politique intérieure, pas de construction, pas de ressources, pas de gacha. Le combat garde une règle de fer — **un général occupe une case et le nombre de soldats est la seule barre de vie**. Les soldats ordinaires n'agissent jamais seuls ; rencontres, duels et batailles se règlent avec le même calcul numérique.

Aussi important : séparer les règles de l'affichage. De 0.1 à 0.8, le jeu a tourné volontairement avec un art 2D minimal dans Godot pendant que l'auteur terminait le flux du prologue au chapitre 3, la progression de classe, l'appartenance des factions et la compatibilité avec les anciennes sauvegardes, plus 12 pistes originales et des sons d'impact variant selon l'arme. Quand la 0.9 est passée aux scènes 3D avec personnages pixel, les règles et les sauvegardes n'ont presque pas bougé : seuls les nœuds d'affichage ont été remplacés.

## Étape 2 : des scripts Blender pour la ville, NB3 pour les mannequins

![Carte comparative avec deux rangées d'intérieurs HD-2D aux versions 0.9.3 et 0.9.8, intitulées Inn et Blacksmith](/showcase/sanguo-shop-interiors.jpg)

L'auteur pose le problème artistique comme une arithmétique : modeler à la main des scènes 3D puis dessiner des animations pixel image par image ne tient pas sur une personne ; laisser un modèle génératif improviser perd la perspective et la cohérence de style en dix images. Le compromis est peu glamour mais reproductible.

Tout le décor — maisons à toits de tuiles, ponts de bois et garde-corps de rive, plus huit types d'intérieurs comme auberges, casernes, pharmacies et marchés militaires — est généré par des scripts Python pilotant Blender sans interface et exporté en GLB pour Godot. La hauteur des enseignes et le passage devant le comptoir sont liés à des paramètres : quand, sur l'une des 529 façades, le toit est trop serré ou le comptoir bloque le passage, on modifie deux paramètres et on relance une commande Blender, sans déplacer les sommets à la main. Les scripts ont aussi cuit au four des ombres de contact au sol sur 92 scènes ; les ombres d'arbres, la lumière des lanternes et les reflets d'eau restent en temps réel dans Godot, avec une seconde caméra pour le reflet. NB3 a complété les textures de bois, pierre et végétation.

Les personnages demandaient un contrôle plus strict. Les cycles de marche générés directement par image sortent avec des échelles incohérentes et des pieds qui glissent, alors le pipeline part d'un mannequin blanc commun et d'une planche maîtresse qui verrouille couleurs de vêtements et accessoires. NB3 remplit cinq directions, de face jusqu'au dos, en cartes de quatre images : la première moitié référence la planche maîtresse, la seconde référence la première pour contenir la dérive entre images. Les trois directions restantes vers la gauche sont obtenues par miroir, puis le sac et la main de l'arme sont vérifiés séparément.

![Planche de seize images pixel de PNJ sur quatre rangées : balayer, servir le thé, porter l'eau et transporter des charges](/showcase/sanguo-npc-actions.jpg)

Un script Python local découpe la sortie de NB3 en atlas de 1024 × 1024, cases de 128 × 128, point du pied fixé à (64, 110). Dans Godot, ils sont rendus comme des billboards 3D pixel tournés vers la caméra, avec ombre de contact ; la marche boucle sur 8 images par direction et l'attente alterne 4 images. Le script autorise au maximum 1 pixel de calibrage en translation sur des copies et rejette toute planche qui échoue au contrôle qualité au lieu de la rafistoler. Les passants ont eu le même traitement pour balayer, servir le thé, porter l'eau et déplacer des charges.

## Étape 3 : le problème n'était pas la proportion de l'art, c'était la caméra

![Comparaison côte à côte : exploration en perspective à 29° à gauche, tactique en orthographique à 50° à droite](/showcase/sanguo-camera-split.jpg)

Quand la rue miniature a rencontré la grille tactique, le conflit est apparu : avec la caméra basse d'exploration, les personnages du premier rang masquaient les cases de derrière, rendant illisibles la portée de déplacement et les zones d'alerte. L'auteur a fait le calcul de projection sur un canevas logique de 1600 × 900 (rendu en 2560 × 1440) : chaque colonne mesure 72 à 80 pixels, l'objectif à 29° ne laisse que 35 à 39 pixels entre les rangées et les personnages mesurent environ 70 pixels de haut — l'unité de devant masque donc toujours la rangée arrière.

Le réflexe facile est d'écraser l'art. L'auteur l'a refusé et a fait changer la projection de la caméra Godot selon l'état :

1. **Explorer à 29° de perspective** (24,5° en conversation), en gardant la profondeur de la rue et une faible profondeur de champ. Si une branche ou un auvent masque un personnage, seule la petite zone qui couvre le corps s'efface.
2. **Placer les unités en orthographique à 50°**, en coupant la profondeur de champ et en masquant les toits qui cachent les cases. L'écart entre rangées passe à 55–61 pixels et la hauteur des personnages descend vers 50 pixels ; l'anneau de faction et la barre de troupes deviennent immédiatement lisibles.
3. **Les duels au corps à corps descendent à 14°**, en conservant les positions gauche/droite et l'ordre des tours. On peut accélérer ou passer, mais le même calcul tourne derrière, donc les dégâts et les troupes restantes correspondent exactement.

## Étape 4 : transformer l'acceptation en commande, pas en tour de carte

Après la 0.9, le travail le plus usant est devenu la prévention des régressions : réparer aujourd'hui le comptoir de la forge pouvait bloquer demain le passant du coin suivant. Le parcours à la main ne suivait pas, alors l'acceptation a été automatisée aussi. Le projet compte 132 scripts de logique de jeu et 149 scripts de contrôle lancés depuis la ligne de commande Godot avant chaque build local :

- Un script de rues parcourt les 70 lieux et les 529 portes de boutique, cherchant les entrées bloquées et les enseignes qui débordent.
- Un script de piétons simule 10 minutes de marche — 18 000 pas — sur 78 cas d'évitement de coin, surveillant les personnages coincés.
- Un script de combat exécute 7 882 vérifications d'orientation et de contact pour confirmer qu'à l'instant de l'impact le point d'arme tombe simultanément sur des pixels non transparents des deux personnages, et passe au passage 3 000 contrôles audio.
- Des scripts à caméra fixe capturent ancien et nouveau build côte à côte, donc un pilier incliné ne peut plus se cacher.

![Carte comparative de la ville en 0.9.3 et 0.9.8 avec des notes sur le pavage mouillé et la hauteur des maisons](/showcase/sanguo-town-comparison.jpg)

Deux vrais bugs sont sortis de ce dispositif, et leurs chiffres sont la partie la plus convaincante de l'article :

- **Le plan du pont.** Lors d'une seconde visite d'un pont, la caméra rapprochée est entrée dans la canopée de la rive et les feuilles de saule ont couvert presque tout l'écran. Après réglage de la caméra et correction de la règle de masquage du garde-corps, 94 images de chaque build ont été échantillonnées : le pic de pixels vert vif au-dessus de la boîte de dialogue est tombé de 78,13 % à 0,58 %.
- **Le à-coup de la première poussière.** Sur un marché de charrettes, l'image où le personnage fait son premier pas et soulève la poussière est montée à 111 ms contre 17 ms habituels. Les logs montraient un matériau créé paresseusement à la première apparition de la particule. Les deux groupes de particules partagent désormais un matériau d'éclairage et sont préchauffés à l'entrée de la scène. Sur quatre sessions de rendu réel totalisant 2 640 images, la moyenne est restée à 60 fps, 95 % des images sous 17,1 ms et la plus lente sous 32,5 ms.

## Ce que 0.9.8 ne prouve pas encore

- **Ce n'est pas un jeu fini ni vendable.** Le contenu jouable va du prologue au chapitre 3 ; les chapitres suivants ne sont pas produits. L'auteur reconnaît que 0.9.8 est encore loin d'un produit.
- **Mac uniquement.** Les tests de développement ont été faits sur Mac en 2560 × 1440 ; la compatibilité multiplateforme et la publication restent devant.
- **La réutilisation se voit de près.** Caisses lointaines, meules de foin et certains mouvements d'officiers ordinaires trahissent encore leur origine partagée, de l'aveu de l'auteur.
- **Les chiffres sont autodéclarés.** L'article ne propose ni build jouable, ni dépôt, ni téléchargement : les 60 fps, la baisse de 78,13 % à 0,58 % et les 17,1 ms ne sont pas vérifiables indépendamment. Les versions de modèles et les coûts ne sont pas détaillés non plus ; NB3 est seulement identifié comme Nano Banana 3.
- **Les outils ont épargné l'échafaudage, pas le jugement.** La conclusion de l'auteur est mesurée : Godot et Blender avec NB3 et le codage IA abaissent bien le seuil de départ pour le code, les décors et les personnages, mais ils ne suppriment que le travail d'assemblage de l'échafaudage. Pour que le résultat résiste à un examen attentif, il a fallu couper le périmètre tôt et écrire les spécifications d'art et les contrôles d'acceptation dans des scripts.

## Ce que je copierais — et ce que je questionnerais encore

Trois gestes sont clairement réutilisables. D'abord, prouver la boucle dans la représentation la plus simple avant d'améliorer la couche visuelle. Ensuite, générer le décor par scripts paramétriques et filtrer les personnages par un script de contrôle qualité plutôt que de retoucher à la main les planches ratées. Enfin, traiter la projection de caméra et le budget d'image comme des états avec contrôles de régression, pas comme une finition.

Je resterais sceptique sur trois points. Une suite de 149 scripts est un code de plus à maintenir, et lancer une marche simulée de 10 minutes avant chaque build local a son coût en itérations ; l'article ne dit pas combien de temps prend la batterie complète. Une carte de 70 lieux, 105 rues et 529 façades est déjà une surface énorme pour une personne, et les chapitres suivants testeront si l'ordre « d'abord la 2D simple » tient à cette échelle. Et le pipeline de mannequins NB3 est réglé sur le comportement de NB3 : un changement de modèle pourrait casser les hypothèses des planches maîtresses. Surtout, des critères d'acceptation prouvent que le jeu ne casse pas, pas qu'il est amusant. Sans build publique, la sensation de combat, le rythme et l'équilibrage restent non vérifiés.

> **Recommandation principale**
> Copie l'ordre, pas la pile d'outils : termine règles et sauvegardes sous l'affichage le moins coûteux qui fonctionne, fais changer la caméra selon l'état du jeu et écris les contrôles d'acceptation avant que la carte ne grossisse. La discipline de l'auteur — couper les fonctions tôt et refuser de rafistoler à la main des assets générés ratés — est ce qui a empêché un projet de 529 façades de s'effondrer sous ses propres changements.
>
> **À regarder si...** tu es développeur solo avec Godot, Blender et du codage IA et ton projet ne cesse de grossir. Attends un build public avant de prendre 0.9.8 pour preuve de ressenti, d'équilibre ou de finition ; la vraie preuve de l'article est le processus, et cette partie mérite d'être prise au sérieux.
