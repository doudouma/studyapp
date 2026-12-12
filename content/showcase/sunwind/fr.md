---
summary: Un test de GPT-6.3 Astra le jour du lancement : un fichier HTML, 1 h 11 et une vallée de tournesols à parcourir à vélo.
tags: [GPT-6.3 Astra, Three.js, Fichier unique, Monde procédural, Jeu navigateur, Test de modèle]
facts:
  - key: build
    value: 1 h 11 · un seul HTML, aucun asset externe
    highlight: true
  - key: model
    value: GPT-6.3 Astra, publié le 12 décembre
  - key: size
    value: 10,3 Mo transférés · 14,8 Mo décodés
  - key: world
    value: Sunwind · Aurelia Valley
  - key: controls
    value: W pédaler · A/D tourner · S freiner · Espace croisière · V cinéma
  - key: author
    value: Token Gremlin — testeur indépendant de modèles
  - key: context
    value: 3 mondes en ~3 heures · 8 % d'un quota Pro de 200 $
  - key: provenance
    value: Chiffres de l'auteur · aucun dépôt ni build log
  - key: reception
    value: 47 K vues · 1 K j'aime · 69 réponses · 14 citations
---

## Il teste le modèle, il ne sort pas un jeu

La bio de Token Gremlin le dit clairement : indépendant, sans lien avec les labos, surtout des opinions, des tests et des builds. Sunwind est un test. GPT-6.3 Astra est le modèle OpenAI daté du 12 décembre. Il a posté le même jour, à 00:54 UTC, avec la plus grande affirmation possible :

> GPT-6.3 Astra a résolu le développement de jeux.
>
> J'ai construit ça en 1 heure et 11 minutes. Un monde 3D entier, qui tourne directement dans le navigateur, dans un seul fichier HTML de moins de 15 Mo. Aucun asset externe.
>
> À ce stade, la seule limite, c'est ma créativité.

Ce n'est pas une critique. C'est une démonstration de force, et la démonstration est le sujet : un traqueur de modèles avec un nouveau modèle de frontière et un chronomètre.

Le même jour, il disait avoir construit trois mondes jouables en environ trois heures, avec plusieurs sous-agents en parallèle, pour 8 % de son quota Pro de 200 $. Le modèle a aussi monté la bande-annonce cinématographique, rendue depuis les jeux en 4K à 60 fps. Sunwind est l'un des trois. Son résumé de cette série : « Honestly, I'm speechless ». À lire comme un test de stress d'un utilisateur avancé, pas comme une production de studio.

## À quoi ressemblent 1 h 11

Vous êtes un cycliste à cape rouge sur un chemin de terre qui traverse une vallée de tournesols. Il y a un étang avec des cygnes, un moulin, des lignes à haute tension et un château flottant avec des cascades. La mini-carte montre la route ; le compteur part de zéro. Les contrôles sont en bas : W pour pédaler, A et D pour tourner, S pour freiner, Espace pour la croisière, V pour la vue cinéma.

J'ai pédalé quelques secondes. Le compteur est monté à 30 km/h, l'odomètre à 0,10 km, et un petit bandeau est apparu : « Sunflower 1 · Tailwind! ». Le château s'est rapproché. La caméra est descendue entre les fleurs. C'est un lieu, pas une capture d'écran.

![Champs de tournesols et château flottant, après une centaine de mètres](/showcase/sunwind-ride.jpg)

Le chiffre du fichier tient. J'ai chargé la page et mesuré le document : 10,3 Mo transférés, 14,8 Mo décodés, sous les 15 Mo annoncés. Les seules autres requêtes étaient les scripts de vérification de Cloudflare. Aucun modèle, texture, audio ou bibliothèque externe n'a été chargé. Le monde est vraiment dans le HTML.

C'est la partie facile à vérifier. Le temps, non.

## Ce qui n'est pas résolu

Je n'ai trouvé ni dépôt ni build log pour Sunwind, seulement le post et le fichier. L'heure et onze minutes est son chiffre. La pièce prouve que le résultat existe ; elle ne prouve pas le chronomètre.

« A résolu le développement de jeux » est son cadre, pas un benchmark. Ce que j'ai vu dans les cent premiers mètres, c'est un diorama de vélo avec un compteur de tournesols, pas une structure de missions. Cela peut changer plus loin ; la démo est d'abord un lieu, ensuite un jeu. La distinction compte parce que la phrase mélange deux réussites différentes : générer un beau monde et concevoir un jeu auquel les gens continuent de jouer.

Les réponses sont rares et curieuses, pas évaluatives. La plus utile est celle de @AmirMushich : « yeah man, this is wild to experiment with... ». Sous le post des trois mondes, Satyajit a écrit « GPT Astra really cooked this time » et mykel « looks good! check your dms! ». Le post a 47 K vues et 1 K j'aime ; ses démos plus grosses ont dépassé 100 K. Personne ne critique encore Sunwind comme un jeu. Les gens réagissent au modèle.

## Ce qui est vraiment devenu bon marché

Le premier monde jouable est désormais bon marché. Soixante et onze minutes pour un lieu cohérent avec un horizon, un château, une route, un HUD et un vélo qui fonctionne, c'est un autre ordre de coût qu'un vertical slice traditionnel. La contrainte du fichier unique impose une discipline : chaque fleur, cygne et moulin est généré, pas importé. C'est pour ça que ça s'ouvre instantanément.

Mais la démo montre aussi où se situe la limite. La direction artistique est la partie humaine : tournesols, cape rouge, lignes à haute tension traversant une vallée fantastique, un château qui semble tombé d'un autre jeu. Ces choix donnent un point de vue à la géométrie générée. Le modèle peut remplir un monde ; quelqu'un doit encore décider ce qui y entre.

« La seule limite, c'est ma créativité » est une meilleure phrase que « le développement de jeux est résolu ». Le goulot de production s'est déplacé. Celui du goût, non.

## Pédale jusqu'au château

> **Donnez-lui dix minutes**
> Appuyez sur W, gardez le château dans le cadre et passez en vue cinéma avec V. Les cent premiers mètres sont la preuve : un monde qui se charge depuis un fichier et bouge sous vous.

Le fichier fait 10,3 Mo. L'affirmation est beaucoup plus grande. Parcourez-le et décidez laquelle des deux vous croyez.
