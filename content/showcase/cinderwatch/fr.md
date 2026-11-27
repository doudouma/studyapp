---
summary: "Un tower defense 3D dans un seul fichier avec un vrai pilote automatique : en 30 minutes sans y toucher, il a perdu deux fois, redémarré, et atteint quand même la cinquième terre — tous les modèles, textures, sons et règles dans un HTML de 1,11 Mo."
tags: [Fichier unique, Tower defense, Three.js, Claude Fable 5.2, Art procédural]
facts:
  - key: author
    value: Kevin Ngo (@kevin_t_ngo)
  - key: autopilot
    value: 30 min sans y toucher · 2 défaites · terre 5, vague 23
    highlight: true
  - key: size
    value: Un index.html de 1,11 Mo (dont 691 Ko de three.js r170)
  - key: content
    value: 4 tours × 3 niveaux · 20 monstres · 5 terres · un boss toutes les 5 vagues
  - key: commander
    value: Commandant IA intégré ; prenez la main ou rendez-la à tout moment
  - key: stack
    value: JS natif · three.js · modèles, textures et audio procéduraux · aucun fichier externe
  - key: license
    value: MIT
---

## Trente minutes avec le commandant aux commandes

J'ai ouvert une graine fixe (`#seed=4`), laissé le commandement à l'IA et utilisé le paramètre d'avance rapide du jeu pour projeter la partie trente minutes plus loin. Le résultat est plus intéressant qu'une démo « l'IA est invincible » : elle meurt.

| Mesure | Résultat |
| --- | --- |
| Temps sans y toucher | 30 minutes |
| Défaites et redémarrages | 2 |
| À la fin | Terre 5, vague globale 23, 20 vies |
| Éliminations totales | 1 622 |

Un détail compte à la lecture du tableau : chaque nouvelle terre remet les vies à 20 et l'or à 300 + 80 × index de la terre, et augmente les multiplicateurs de prime et de dégâts. Un redémarrage n'est pas un retour punitif à la vague une ; c'est une économie neuve sur une autre carte. Le commandant ne tient pas trente minutes avec une seule vie ; il est tombé deux fois et, au dernier redémarrage, il est revenu jusqu'à la cinquième terre.

Ce qui fait marcher le pilote automatique est aussi la décision produit la plus intelligente du fichier : le « commandant IA » n'est pas un appel à un modèle. C'est du code heuristique local. Le jeu s'ouvre depuis `file://` sans réseau, n'attend jamais une API et tourne à 3× sans dépenser un token. Ici, « IA » décrit une fonctionnalité, pas une facture d'inférence.

Il fait aussi des erreurs : il laisse passer des ennemis, tombe avant la cinquième terre, puis redémarre selon les mêmes règles. Cela en fait une base à battre, pas un pilote qui finit le jeu à votre place.

La passation est tout aussi littérale. Le premier clic sur un emplacement de tour vous met aux commandes et le commandant cesse de toucher à quoi que ce soit ; appuyez sur `C` ou cliquez sur sa plaque pour le reprendre. Pendant que vous commandez, l'IA ne corrige pas vos erreurs en douce.

## Le look : la basse résolution comme style, pas comme excuse

Cinderwatch dessine la scène 3D à peu près en demi-résolution, puis empile un tramage ordonné, un flou tilt-shift lié à la profondeur, une vignette et un grain de pellicule. Le résultat ressemble à un diorama miniature éclairé, pas à un jeu navigateur. La lumière est le personnage principal : la balise, un brasero sur chaque tour, des flèches enflammées, des éclairs de canon, des chaînes d'éclairs et des ombres mouvantes.

Le meilleur moment n'est pas le combat. Quand un boss tombe, la dalle que vous défendiez se fissure en blocs flottants, puis un nouveau champ de bataille s'assemble depuis l'obscurité, avec une autre route et une autre palette. La transition de niveau devient la récompense.

![Le champ de bataille se fissure après un boss et un nouveau passage s'assemble dans le noir](/showcase/cinderwatch-crumble.jpg)

Cinq terres se succèdent : Ashen Pass, Frostfall, Mirefen, Emberscar et Duskmesa.

![Frostfall, Mirefen, Emberscar et Duskmesa, un panneau chacune](/showcase/cinderwatch-biomes.jpg)

Le prix de ce look, c'est la lisibilité. Le feu est presque toujours l'élément le plus lumineux de l'écran, les unités sont petites, et le tramage avec les ombres mouvantes peut engloutir la route pendant une vague chargée. Le HUD est lisible — des pixels jaunes sur noir — mais il vit dans les coins : la première minute sert à trouver le compteur de vague et la plaque du commandant. Les emplacements lumineux aident, mais le jeu vous demande de regarder autour avant de vous demander une décision.

## Ce que l'auteur a bien fait : un fichier est un format de livraison, pas une base de code

Le fait le plus utile du dépôt n'est pas le 1,11 Mo. C'est la structure du code. `index.html` est construit à partir de dix-neuf fichiers (`00-util.js` à `90-main.js`) plus three.js r170 intégré, et `tools/build.py` les concatène. Sur 1,11 Mo, 691 Ko sont la bibliothèque et environ 400 Ko sont le jeu. « Fichier unique » décrit ce que télécharge le joueur, pas la façon dont le projet est maintenu.

L'historique des commits raconte la même histoire. Le premier arrive à 06:18 ; le dernier à 15:20 le même jour. Dix commits en neuf heures. Les messages sont précis : garder la zone de jeu nette et calmer l'eau ; ajouter cinq biomes et réparer la cascade ; ajouter quinze types d'ennemis et quatre boss ; rendre le jeu tactile ; rendre les emplacements vides visibles ; réduire le coût des ombres et du flou par image ; faire suivre la route aux volants et réajuster la difficulté. La première génération n'est pas le produit. Les neuf passes suivantes le sont.

Trois autres décisions valent d'être copiées :

* **Zéro fichier de ressource.** Chaque modèle, texture et son est généré par le code. Rien ne renvoie 404, rien n'a besoin de CORS, et le fichier s'ouvre hors ligne. La contrainte devient la direction artistique.
* **Un commandant qui partage l'API du joueur.** Le pilote automatique construit et améliore avec les mêmes fonctions que l'interface : il ne peut pas tricher et n'a pas besoin d'une simulation séparée.
* **Des outils pour voir et rejouer.** Le dépôt fournit un pilote Chrome headless (`wait`, `shot`, `eval`, `click`, `move`, `key`, plus l'émulation mobile) et un enregistreur à 1/60 s fixe lié à une graine. Les paramètres d'URL (`seed`, `biome`, `level`, `k`, `ff`, `fps`, `nodof`, `noopt`, `manual`) rendent une partie reproductible. C'est la différence entre « ça avait l'air bien quand j'ai essayé » et pouvoir itérer.

## Là où je retirerais des points

**Le commandant a un plafond, mais le jeu n'en fait pas un objectif.** Il est tombé deux fois et a plafonné à la vague 23 en une demi-heure. C'est un rival tout trouvé ; pourtant le HUD ne retient que votre meilleure vague. Pas de marque « bats le commandant », pas de trace des terres déjà passées, pas de graine quotidienne. L'accroche existe ; la couche meta, non.

**Une fois aux commandes, le plateau cache encore des informations.** Le feu, le tramage et les petites unités chargent la route ; en pleine vague, difficile de voir quelle tour couvre quel tronçon. L'aperçu de portée aide, mais il manque un signal « c'est celui-là qui va passer ». Les nouveaux joueurs apprennent à l'essai.

**Le mobile reste à prouver.** Le README est honnête : le tactile a été testé dans l'émulation mobile de Chrome, pas sur de vrais téléphones, et la manette n'a jamais été testée sur du matériel. Le zoom par pincement, les appuis longs, les zones sûres et le premier parsing de 1,11 Mo sur un Android modeste sont exactement ce qu'un émulateur ne peut pas trancher.

## Qui devrait l'ouvrir

* **Ceux qui publient en fichier unique** : lisez `tools/build.py`, la chaîne de post-traitement et l'enregistreur avant de faire la jolie capture.
* **Ceux qui ajoutent un « mode démo » à un produit** : un exemple propre de pilote automatique réel, local et gratuit à l'usage.
* **Ceux qui apprennent three.js** : géométrie procédurale, post-traitement tramé et boucle déterministe par graine dans un dépôt MIT lisible.
* **Ceux qui veulent juste jouer un moment** : les trois premières minutes valent vraiment le coup.
* **Ceux qui cherchent une progression longue** : attendez les défis quotidiens ou un classement.

## Verdict

> **En une ligne**
> Cinderwatch transforme le « fichier unique » d'exploit en stratégie de distribution : la complexité reste dans le code, le joueur n'a qu'à double-cliquer.

> **Ce qui manque**
> Le look et le pilote automatique sont de bons hameçons ; le jeu sur la durée n'a pas suivi. Le commandant donne une base à battre, mais le jeu n'en fait jamais une rivalité : prendre la main reste optionnel, pas urgent.

## Réception

Le tweet de l'auteur a récolté 1 811 likes et environ 93 500 vues ; la recommandation chinoise de CF长风 a ajouté 547 likes et 44 réponses. GitHub a atteint 100 étoiles et 27 forks en un jour, sous licence MIT. fablelist le classe 13e sur 116 jeux par likes ; VibeGamer indique une session moyenne de trois minutes. Cette moyenne jure avec un pilote automatique de 30 minutes : le jeu peut tenir l'écran bien plus longtemps que la plupart des sessions.

Les réponses sont presque toutes des variantes de « incroyable, donne-m'en quatorze » (dan build) ou « looks great! » (Silicon Jungle). Presque tout le monde parle du format et du look. Presque personne ne parle de ce qu'on fait le troisième jour. C'est à la fois la réussite et le problème suivant.
