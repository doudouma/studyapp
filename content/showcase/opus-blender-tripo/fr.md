---
summary: "Le guide de Kensei en 15 étapes pour des modèles 3D prêts pour le jeu : props en code, personnages via Tripo ou GPU local, rigging gratuit."
tags: [Claude Opus 5.5, Blender, Tripo, Jeu vidéo, Flux gratuit, Tutoriel]
facts:
  - key: author
    value: Kensei · @0xKense1
  - key: stack
    value: Claude Code · Opus 5.5 · Blender · Tripo / Hunyuan3D 2.0
  - key: cost per character
    value: 0,60 $ · une vue multiple Tripo, 60 crédits
    highlight: true
  - key: free legs
    value: Props en Python · rig, poids, clips et export dans Blender
  - key: local GPU run
    value: ~4 min par personnage · carte de 8 Go
  - key: tri budgets
    value: 40k héros · 3k foule · 20k limite Roblox par mesh
  - key: proof
    value: Boat Kid — 24 os + 2 os de tissu · 5 clips · IK des mains sur les rames
  - key: reception
    value: 586K vues · 3 032 enregistrements en trois semaines
---

## L'affirmation

Le 6 novembre 2026, Kensei — un « context engineer » autoproclamé, environ 2 200 abonnés — a publié un article en 15 étapes avec une phrase faite pour lancer le débat :

> Ceux qui vous disent que la 3D est difficile sont ceux qui vous vendent la formation. Moi, je l'ai faite gratuitement.

Le flux derrière le slogan est plus étroit qu'il n'y paraît. Il classe chaque objet selon la façon dont on le ferait à la main : « Utilise du code pour tout ce que tu peux mesurer à la règle, et un générateur pour tout ce que tu devrais sculpter. » Caisses, armes, maisons, véhicules et pâtés de maisons entiers sont écrits en Python et construits par Blender. Les personnages et créatures viennent d'un générateur image-vers-3D — Tripo si vous payez au modèle, Hunyuan3D 2.0 si vous avez un GPU — puis passent le reste de leur vie dans Blender : nettoyage, squelette, poids, clips, export.

Il est aussi honnête sur la limite : « Opus est mauvais pour copier une forme organique à partir d'une image : un personnage construit en code ressemble à un robot jouet. »

## Ce qu'il a réellement produit

Ce n'est pas un dossier de cubes de test. Les visuels de l'article — légendés « replayed from the real files », rejoués depuis les fichiers réels — montrent une fille en caban (Boat Kid), un gunfighter en briques sur une moto (Shade), une exploratrice de 70 000 triangles (MILA), un mafieux, un avion de chasse jouet, deux chats et tout un pâté de maisons de personnages secondaires.

Le reçu le plus propre, c'est Boat Kid : une seule génération multivue Tripo pour 0,60 $, nettoyée et décimée à 40 000 faces, 24 os plus 2 os de tissu, 5 clips écrits en code, ramant dans Unity avec un IK des mains sur les rames.

Shade a demandé 3 vues et 60 crédits : 39 306 triangles, 24 os, 16 clips. Les personnages de la ville n'ont rien coûté — 15 modèles sur un GPU de portable de 8 Go, 40 000 triangles chacun, plus une copie à 3 000 triangles pour les foules. Il a fait les copies légères parce que 238 modèles complets à l'écran tombaient à 9 fps.

![Boat Kid : la feuille de concept, le modèle Tripo à trois vues et le personnage dans le jeu](/showcase/opus-blender-tripo-boat-kid.jpg)

## Les deux questions qui revenaient sans arrêt

Une grande partie du guide existe pour répondre à deux questions de lecteurs, et les deux ont la même racine : un outil qui peut regarder une image mais pas la mesurer.

- **Pourquoi les props issus d'une feuille IA arrivent-ils comme des boîtes flottantes ?** Parce que la feuille est en perspective, avec des ombres, et que ses vues se contredisent — un bipied replié sur une vue, ouvert sur une autre. Claude voit l'image mais ne la mesure pas : il devine des coordonnées et les pièces ne se rejoignent pas. La solution est ennuyeuse : demander des vues orthographiques à plat, découper une feuille multivue en fichiers séparés et écrire les dimensions avant que la moindre géométrie existe. « Un mauvais chiffre ici coûte une ligne », écrit-il. « Après la modélisation, ça coûte une reconstruction. »
- **Pourquoi les vêtements s'étirent-ils quand le personnage bouge ?** Parce que le générateur livre une seule coque fusionnée : le manteau est soudé aux jambes, les manches aux mains. Les poids automatiques ne distinguent pas le tissu du corps, donc un bras levé tire le manteau et la poitrine avec lui. La solution n'est pas un meilleur auto-rig, c'est de découper la coque en parties étiquetées et de poser les poids par règles.

C'est là que l'article devient utile : les échecs sont le programme, pas un supplément. Une section finale liste les symptômes — deuxième visage à l'arrière du crâne, queue en trop, bottes à l'envers, disques blancs dus à des normales de longueur nulle — et renvoie chacun à l'étape qui l'évite.

## Trois routes, un seul pipeline

Il ne prétend pas qu'il existe un outil magique. La route dépend de l'objet et du budget :

| Route | Pour quoi faire | Coût | Où ça casse |
| --- | --- | --- | --- |
| Python dans Blender | props, bâtiments, véhicules, meubles | 0 $ par modèle | les formes organiques deviennent des robots jouets |
| GPU local (Hunyuan3D 2.0) | personnages et créatures à partir d'une feuille | 0 $, mais il faut un GPU | les versions 8 Go adoucissent les visages et fusionnent les mains ; plafond de 40k faces ; la licence exclut l'UE, le Royaume-Uni et la Corée du Sud |
| API Tripo (multivue) | personnages et créatures texturés | 0,20–0,60 $ par modèle | un chat détaillé est revenu à 1 974 649 triangles et a quand même demandé du nettoyage |

Les étapes 08 à 15 — nettoyer, découper, articulations, poids, tests de pose, clips, export — sont identiques sur les trois routes et gratuites dans Blender. C'est le vrai argument du texte : le générateur est le plus petit poste de la facture, et la partie que tout le monde dit difficile, le rigging, est celle qu'on peut désormais écrire sous forme de règles.

![Trois routes en entrée, un seul pipeline en sortie — la carte de l'article](/showcase/opus-blender-tripo-map.jpg)

## Les règles de poids qui réparent la manche

La page vers laquelle un autre créateur renvoie explicitement ses lecteurs, c'est celle des poids. La séquence est assez précise pour être copiée :

1. Découpez la coque fusionnée en parties avant qu'un seul os existe.
2. Étiquetez les parties par position autant que par couleur. Un morceau sombre du manteau étiqueté « écharpe » suit l'écharpe et laisse un trou dans le dos.
3. Placez les articulations sur une grille lisible. Une épaule 3 cm trop haut étire toute la manche.
4. Utilisez les noms d'os Mixamo (Hips, Spine, LeftArm…) pour que l'importateur Humanoid d'Unity mappe le rig tout seul. Les animaux ont leurs propres articulations et s'importent en Generic.
5. Ne lissez jamais les poids entre deux parties étiquetées. Le lissage fait fuir l'os de la main dans le manteau et en fait sortir une pointe. Ne lissez qu'autour des épaules, coudes et genoux, à l'intérieur d'une même partie.
6. Fusionnez les sommets avant de peindre les poids. Les sommets dupliqués sur la couture reçoivent des poids différents et s'ouvrent au mouvement.

Il publie aussi l'échec de son propre système. Sur ce personnage, les règles ont réparé les vêtements mais aggravé le tour de tête et le pas : le col, pondéré sur la poitrine, touche la tête, et le poids de la hanche descend le long des cuisses. L'étape 12 est un test de pose où ces coutures se corrigent sommet par sommet. « Une pose qui semble fausse a encore besoin de vos yeux », écrit-il.

![Poids automatiques à gauche, poids définis par règles à droite](/showcase/opus-blender-tripo-weights.jpg)

## Les comptes : quatre minutes, quarante mille triangles, soixante centimes

Les prix sont d'une précision désarmante :

- Tripo vend 1 crédit pour 0,01 $. Un modèle multivue coûte 20 à 30 crédits en géométrie nue, plus 10 à 30 pour la texture. Avec la texture détaillée, comptez environ 60 crédits — 0,60 $. Les tâches échouées ou annulées ne sont pas facturées.
- Tripo vend aussi la retopologie (10 à 40 crédits) et l'auto-rig (25 crédits). Les étapes 08 à 12 font les deux gratuitement dans Blender, et c'est là que se trouve l'essentiel de l'économie.
- Sur une carte de portable de 8 Go, Hunyuan3D 2.0 a pris environ 4 minutes par modèle. La spécification officielle demande 16 Go de mémoire vidéo ; la version portable échange du détail contre la place sur la petite carte.
- Les budgets de triangles sont ceux que les moteurs appliquent vraiment : 20 000 par mesh sur Roblox, 40 000 à 70 000 pour un héros Unity, 3 000 pour les foules.

La comparaison des chats est l'image la plus claire de l'échange : le même animal fait 40 000 triangles sur le GPU local et 1 974 649 avec la multivue détaillée de Tripo. Aucun n'est faux. L'un est un asset de jeu ; l'autre est un scan dont il faut encore tirer un asset de jeu.

![Le même chat, deux routes : 40 000 triangles sur un GPU de 8 Go, 1 974 649 via Tripo](/showcase/opus-blender-tripo-cat.jpg)

## Ce que les lecteurs en ont fait

L'article n'est pas un coup viral ; c'est un post à enregistrer pour plus tard. En trois semaines, il a cumulé 586 862 vues, 1 140 likes et 3 032 enregistrements, avec 118 reposts, 14 citations et 14 réponses. Le rapport enregistrements/likes, environ 2,7 pour 1, trahit l'usage : les gens l'archivaient pour l'exécuter, pas pour applaudir.

Les suites se lisent comme un journal de travail, pas comme un tour de victoire. Un jour plus tard, il a publié une seule génération Tripo nettoyée et riggée dans Blender (23 930 vues). Deux jours après, il a fait passer le même personnage par Fable 5.2 et Opus 5.5 et publié les deux factures : Fable a pris 36 minutes, 25 os et 2 clips pour environ 61 $ ; Opus a pris 21 minutes, 25 os et 8 clips pour environ 28 $. Son conseil tiré de ce test est la phrase la plus copiable du fil : « fais-lui vérifier son propre travail avec des chiffres : prise à moins de 1 cm de la paume, exactement 2 yeux dans la texture, étirement de la cape sous 3x. »

L'évaluation tierce la plus solide vient d'un autre créateur. Le 27 novembre, RhinoX a publié un cours 3D complet (36 173 vues) et, à l'étape exacte où les personnages générés s'effondrent souvent, a envoyé ses lecteurs chez Kensei : « Des vêtements qui s'étirent quand un bras bouge, c'est le problème le plus courant des personnages générés. La solution, ce sont des règles de poids par partie du corps, et @0xKense1 le couvre étape par étape. »

La mise à jour de Kensei du 27 novembre est la plus pratique : le même pipeline reconstruit autour de dépôts gratuits — rembg pour retirer le fond, le SDK Python de Tripo, Blender MCP, Expy Kit pour une hiérarchie d'os prête pour le jeu, le retargeting et Wiggle 2 pour le tissu, le rendu en CLI et les outils Blender d'Epic pour Unreal —, plus « 13 dépôts gratuits » et le prompt Claude Code dans les commentaires.

## Là où ça casse encore

- **Ce n'est pas un seul clic.** Il faut un abonnement Claude payant, Claude Code, Blender et soit une clé API, soit un GPU. Chaque étape est gardée dans un fichier `.py` pour pouvoir être rejouée : vous maintenez donc un petit pipeline au lieu d'appuyer sur un bouton.
- **Le maillage généré n'a pas de géométrie en réserve.** Les grands mouvements d'épaule déchirent l'aisselle ; il conseille de rester près de la pose de repos. Tissu, col et hanches demandent encore un travail manuel des coutures après les règles.
- **La route locale a une frontière de licence.** La licence de Hunyuan3D 2.0 exclut l'UE, le Royaume-Uni et la Corée du Sud. Pour un usage commercial sur ces marchés, cette route est exclue.
- **Les générations payantes punissent les mauvaises entrées.** Une vue dans le mauvais emplacement peut donner au personnage un deuxième visage à l'arrière du crâne ; c'est une reprise payante. Vérifiez les vues avant de les envoyer.
- **Les limites des moteurs ne sont pas des suggestions.** Roblox plafonne un mesh à 20 000 triangles et quatre os par sommet ; 1024 px est la taille de texture sûre ; les maillages riggés doivent s'exporter avec Apply Transform désactivé, car la documentation de Blender le marque comme cassé avec les armatures.
- **Les 0,60 $ ne couvrent que la génération.** Ils n'incluent ni l'abonnement Claude, ni votre temps, ni le nettoyage qui rend le maillage utilisable. Les props sont réellement gratuits au modèle ; les personnages sont bon marché, pas gratuits.

## Verdict

> **Recommandation principale**
>
> Lisez-le comme un manuel de terrain, pas comme une promesse. Si vous avez besoin de props, bâtiments ou véhicules, la route Python est le flux 3D gratuit le plus fiable publié à ce jour. Si vous avez besoin de personnages, prévoyez 0,60 $ et un après-midi pour le premier : l'argent est anecdotique, le vrai travail, c'est la peinture des poids.

Si vous ne copiez que six choses :

1. Demandez des vues orthographiques avant tout le reste.
2. Écrivez les dimensions et vérifiez-les vous-même.
3. Une partie par prompt, dans une session neuve.
4. Mettez les règles qui ne changent pas dans `CLAUDE.md`, pas dans chaque prompt.
5. Découpez et étiquetez la coque avant le rig ; ne lissez jamais les poids entre parties.
6. Faites vérifier le modèle par des chiffres, puis regardez quand même le rendu.
