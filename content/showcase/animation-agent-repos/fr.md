---
slug: animation-agent-repos
name: 14 Repos That Make Your AI Agent Better at Animation
summary: "14 dépôts d'animation pour agents de code : skills, motion web, Lottie, vidéo rendue par code, canvas interactif et export GIF."
category: resource
tags: [Animation, Agents IA, Open Source, Motion Design, Vidéo]
publishedAt: 2026-12-19
updatedAt: 2026-12-19
facts:
  - key: repos
    value: 14 dépôts · 5 couches
  - key: stars
    value: ~258,8 K étoiles cumulées (2026-12-19)
    highlight: true
  - key: agent-ready
    value: 3 avec skills ou MCP · Remotion Skills · Motion · affectUI
  - key: licenses
    value: 13 MIT · remotion-dev/skills n'a pas de fichier LICENSE
  - key: languages
    value: TypeScript · JavaScript · Python
  - key: outputs
    value: Motion web · Lottie JSON · vidéo MP4 · canvas 2D · GIF
  - key: snapshot
    value: API GitHub · 2026-12-19
sources:
  - title: flohoeller/affectui — UI pour agents IA (MIT)
    url: https://github.com/flohoeller/affectui
    publisher: GitHub
  - title: remotion-dev/skills — Remotion Agent Skills
    url: https://github.com/remotion-dev/skills
    publisher: GitHub
  - title: motiondivision/motion — bibliothèque d'animation Motion (MIT)
    url: https://github.com/motiondivision/motion
    publisher: GitHub
  - title: airbnb/lottie-web — animations After Effects sur le web (MIT)
    url: https://github.com/airbnb/lottie-web
    publisher: GitHub
  - title: juliangarnier/anime — moteur d'animation JavaScript (MIT)
    url: https://github.com/juliangarnier/anime
    publisher: GitHub
  - title: motion-canvas/motion-canvas — motion graphics par le code (MIT)
    url: https://github.com/motion-canvas/motion-canvas
    publisher: GitHub
  - title: ManimCommunity/manim — moteur d'animation mathématique en Python (MIT)
    url: https://github.com/ManimCommunity/manim
    publisher: GitHub
  - title: jonobr1/two.js — API de dessin 2D indépendante du renderer (MIT)
    url: https://github.com/jonobr1/two.js
    publisher: GitHub
  - title: konvajs/konva — graphe de scène 2D sur canvas (MIT)
    url: https://github.com/konvajs/konva
    publisher: GitHub
  - title: CreateJS/TweenJS — bibliothèque de tweening JavaScript (MIT)
    url: https://github.com/CreateJS/TweenJS
    publisher: GitHub
  - title: lume/lume — éléments HTML 3D propulsés par GPU (MIT)
    url: https://github.com/lume/lume
    publisher: GitHub
  - title: mattdesl/gifenc — encodage GIF rapide en JavaScript (MIT)
    url: https://github.com/mattdesl/gifenc
    publisher: GitHub
  - title: jeremyckahn/shifty — moteur de tweening TypeScript (MIT)
    url: https://github.com/jeremyckahn/shifty
    publisher: GitHub
  - title: franciscop/ola — interpolation fluide de nombres (MIT)
    url: https://github.com/franciscop/ola
    publisher: GitHub
cover:
  src: /showcase/animation-agent-repos.jpg
---

## 14 dépôts, cinq métiers différents

« Rendre ton agent IA meilleur en animation » est une bonne liste de courses, pas une stack unique. Les 14 dépôts ci-dessous occupent cinq couches distinctes : des skills qui donnent au modèle une documentation à jour, des moteurs de motion web, des lecteurs de fichiers de designer, des outils de vidéo rendue par code, des frameworks de canvas interactif et de petits utilitaires d'interpolation ou d'export. Tout installer dans une même session d'agent ajoute surtout du bruit de contexte.

Classe d'abord par ce que tu dois livrer. Si la tâche est une landing React, un JSON Lottie fourni par le designer, un MP4 rendu ou un canvas éditable, la short-list change à chaque fois.

![Carte des cas d'usage : cinq types de livrable et les dépôts adaptés à chacun](/showcase/animation-agent-repos-map.jpg)

| Si le livrable est | Commence par | Ajoute si besoin |
| --- | --- | --- |
| UI web ou motion React | Motion, Anime.js | affectUI pour les composants d'interface d'agents |
| Fichiers d'animation de designer | Lottie-web | Anime.js pour les micro-interactions 100 % code |
| Vidéo programmatique | Remotion Skills, Motion Canvas, Manim | gifenc pour un aperçu animé léger |
| Canvas 2D interactif | Konva, Two.js | Lume pour du HTML 3D déclaratif |
| Timing custom ou export | Shifty, Ola, TweenJS, gifenc | — |

## D'abord, donner au agent la documentation à jour

Trois des 14 ne sont pas des moteurs d'animation. Ce sont les interfaces entre l'agent et un moteur existant, et les éléments les plus « natifs agent » de la liste.

### remotion-dev/skills — le manuel officiel Remotion (9,8 K étoiles)

Une collection d'Agent Skills maintenue par Remotion, avec les bonnes pratiques pour les projets vidéo React : `/remotion-create`, `/remotion-markup`, `/remotion-studio`, `/remotion-render`, `/remotion-maps`, `/remotion-elements`, `/remotion-captions`, `/remotion-saas`, `/remotion-interactivity`, `/remotion-docs`, `/remotion-license`, `/remotion-upgrade` et `/remotion-multimedia`. Installation avec `npx remotion skills add` dans un projet Remotion, ou `npx skills add remotion-dev/skills` / `gh skill install remotion-dev/skills` ailleurs.

- **Scénarios adaptés :** vidéos promotionnelles, clips sociaux sous-titrés, cartes et itinéraires animés, compositions éditables et fonctionnalités vidéo dans un SaaS.
- **Attention :** ce dépôt n'a pas de fichier LICENSE propre. Remotion a ses propres conditions de licence ; vérifie-les avant un usage commercial.

### motiondivision/motion — motion web de production avec skill officiel (37,0 K étoiles)

Motion (ex-Framer Motion) est la bibliothèque d'animation de référence pour React, JavaScript et Vue. Le volet agent est particulièrement complet : `npx motion-ai` installe le skill `/motion` (MIT) et configure les serveurs MCP de Motion pour Claude Code, Cursor, OpenCode, Gemini CLI et Copilot. Le MCP `https://mcp.motion.dev` cherche la documentation et les exemples à jour ; `motion.dev/llms.txt` indexe toutes les pages de docs.

- **Scénarios adaptés :** interfaces React/Vue, gestes, transitions de layout, effets liés au scroll, ressorts et chorégraphies de page.
- **Attention :** Motion+ (payant) ajoute des exemples, des API premium et des fonctions Motion Studio pour l'agent. La bibliothèque elle-même est MIT.

### flohoeller/affectui — UI d'agents et composants animés (1,9 K étoiles)

affectUI fournit des composants React pour les deux faces d'un produit IA : des pièces spécifiques aux agents comme Agent Tree, Tool Call Card, Trace Waterfall et Decision Inbox, ainsi que des inputs, menus, graphiques, écrans, illustrations et du motion. Chaque élément est un seul `.tsx` avec ses styles inclus — sans Tailwind, config CSS ni bibliothèque d'animation. Installation via la CLI shadcn, ou ajout par Claude Code, Cursor ou Codex via le serveur MCP. Le README annonce 75 éléments gratuits, avec des composants Pro hors du dépôt.

- **Scénarios adaptés :** monter vite un tableau de bord, un chat ou une interface d'observabilité pour agents IA ; ajouter des illustrations et du motion prêts à l'emploi à une app React sans câbler une stack d'animation.
- **Attention :** c'est d'abord un kit UI d'application, jamais un moteur d'animation. GitHub le classe côté animation parce qu'il inclut des composants animés et des illustrations.

## Motion web : Motion, Anime.js, Lottie-web

Les trois répondent à des besoins différents. L'erreur la plus facile est de choisir au nombre d'étoiles.

### Motion — pensé pour React, gestes et layout inclus (MIT)

Le moteur hybride de Motion combine JavaScript et les API natives du navigateur pour une animation accélérée par GPU, avec un support de premier plan des gestes, ressorts, transitions de layout, effets liés au scroll et timelines. Plus de 450 exemples officiels sont fournis.

- **Scénarios adaptés :** interfaces React/Vue où boutons, cartes, modales, listes et routes doivent prendre vie ; composants très interactifs ; équipes qui veulent une bibliothèque TypeScript bien maintenue.

### Anime.js — une API pour CSS, SVG, Canvas et WebGL (76,2 K étoiles)

C'est le dépôt le plus étoilé de la liste, pour une raison simple : une API petite et expressive qui marche avec les propriétés CSS, SVG, HTML, attributs DOM, Canvas2D, WebGL et WebGPU. La version 5 ajoute un éditeur visuel et des utilitaires de stagger.

- **Scénarios adaptés :** motion du hero sur une landing, tracé et morphing SVG, listes et grilles en cascade, animations légères sur des pages HTML sans React.
- **Attention :** l'API a beaucoup changé entre versions majeures ; indique à l'agent la version utilisée et ne le laisse pas mélanger des exemples v3/v4 avec la doc v5.

### Lottie-web — lire ce que les designers ont fait (33,2 K étoiles)

Lottie-web lit sur le web des animations After Effects exportées en JSON par Bodymovin ; des lecteurs frères existent pour Android, iOS et React Native. C'est un lecteur, pas une API d'autorat.

- **Scénarios adaptés :** réutiliser une animation vectorielle existante du designer pour un splash, un état vide, un feedback succès/erreur ou une illustration d'onboarding ; garder un motion riche sans animateur codeur.
- **Attention :** écrire du JSON Lottie à la main est pénible pour un modèle. Au snapshot : 863 issues ouvertes et dernier push en septembre 2025 ; pour du motion généré de zéro par code, Anime.js ou Motion conviennent souvent mieux.

![Les 14 dépôts en un coup d'œil : scénario adapté, couche et étoiles](/showcase/animation-agent-repos-table.jpg)

## Vidéo rendue par code : Remotion Skills, Motion Canvas, Manim

Quand le livrable est un fichier vidéo et non une page vivante, le choix dépend surtout du langage et du style de l'image finale.

### Remotion Skills — des compositions React vers le MP4 (avec Remotion)

Utilise les skills ci-dessus quand le projet est déjà sur Remotion. L'agent reçoit des conseils à jour pour construire des compositions, ajouter sous-titres et audio, rendre des images ou des vidéos et exporter une timeline éditable OpenTimelineIO.

- **Scénario adapté :** promos marketing, vidéos de changelog, clips produit sous-titrés et vidéo pilotée par les données qui doit vivre dans un codebase React.

### Motion Canvas — des générateurs TypeScript pour les explainers (21,4 K étoiles)

Motion Canvas est une bibliothèque TypeScript d'animation vectorielle programmatique doublée d'un éditeur temps réel. Les animations s'écrivent comme des fonctions générateur : le code décrit la séquence étape par étape, et l'éditeur prévisualise et synchronise avec la voix off.

- **Scénarios adaptés :** vidéos techniques explicatives, schémas d'architecture, animations de pipeline et séquences de motion graphics calées sur la narration.
- **Attention :** c'est spécialisé dans l'animation informative, pas dans l'UI web générale. Dernier push en juillet 2026 et 182 issues ouvertes au snapshot.

### Manim — Python pour expliquer maths et informatique (44,5 K étoiles)

Manim Community Edition est le framework derrière les vidéos mathématiques façon 3Blue1Brown. Les scènes sont des classes Python avec objets géométriques, texte LaTeX et transformations.

- **Scénarios adaptés :** démonstrations mathématiques, visualisation d'algorithmes et de structures de données, explications ML/réseaux de neurones et toute leçon animée avec formules.
- **Attention :** il faut une chaîne LaTeX et rendu (FFmpeg, Cairo, Pango) et le rendu se fait hors ligne ; ce n'est pas une bibliothèque d'animation navigateur, et le rendu consomme vraiment du CPU.

## Canvas 2D interactif et 3D déclaratif : Konva, Two.js, Lume

Ceux-là servent à ce que l'utilisateur glisse, clique ou édite — pas à la vidéo pré-rendue.

### Konva — graphe de scène canvas pour éditeurs et tableaux blancs (15,4 K étoiles)

Konva donne un graphe de scène au HTML5 Canvas : chaque forme a ses propres événements, glisser-déposer, transformations, animations, cache et contrôles d'export. Des bindings existent pour React, Vue, Svelte et Angular (`react-konva`, `vue-konva`, `svelte-konva`, `ng2-konva`). Le projet se présente comme un framework pour éditeurs de design, tableaux blancs, diagrammes, annotations et cartes.

- **Scénarios adaptés :** éditeurs canvas drag-and-drop, outils de recadrage et redimensionnement d'image, tableaux blancs, diagrammes de nœuds, outils d'annotation et cartes interactives.
- **Attention :** c'est un framework canvas, pas un moteur de rendu vidéo ni un moteur physique. Les grandes scènes demandent une discipline manuelle de performance.

### Two.js — un graphe de scène 2D pour SVG, Canvas et WebGL (9,1 K étoiles)

Two.js est une API 2D indépendante du renderer : la même scène peut s'afficher en SVG, Canvas2D ou WebGL, et c'est sa principale différence. Il importe aussi des SVG avec une sémantique d'assainissement explicite (`two.load()` assainit, `two.interpret()` fait confiance au DOM existant).

- **Scénarios adaptés :** jeux et prototypes 2D, art génératif, animation vectorielle qui pourrait changer de renderer et scènes 2D légères sans moteur de jeu complet.
- **Attention :** l'écosystème est plus petit que celui des moteurs de jeu web, et il faudra ajouter physique, entrées ou outils UI toi-même.

### Lume — éléments HTML 2D/3D (1,9 K étoiles)

Lume est un kit d'éléments HTML personnalisés pour des expériences 2D et 3D interactives propulsées par CSS3D, WebGL ou les deux. Les scènes se déclarent en HTML, par exemple `<lume-box size="1 2 3">`, avec une composition de comportements derrière.

- **Scénarios adaptés :** scènes 3D déclaratives intégrées au HTML, interfaces 2.5D, expériences produit ou narratives et développeurs qui préfèrent HTML/CSS à Three.js impératif.
- **Attention :** la communauté est petite et certaines parties sont marquées WIP. À traiter comme une expérimentation, pas comme le choix par défaut d'une app 3D en production.

## Timing et export bas niveau : Shifty, Ola, TweenJS, gifenc

Le dernier groupe fait le travail qui se trouve sous tout le reste : faire évoluer des valeurs dans le temps et transformer des images en fichier partageable.

### Shifty — moteur de tweening TypeScript rapide (1,9 K étoiles)

Shifty est un moteur de tweening axé performance, pensé pour être encapsulé par des outils de plus haut niveau. Il offre le contrôle de lecture, des hooks de cycle de vie, le support des promesses/async et très peu d'overhead.

- **Scénarios adaptés :** construire sa propre timeline ou son moteur d'animation, animer des nombres dans du code Canvas/WebGL custom et des projets qui veulent un contrôle précis des tweens avec peu de dépendances.
- **Attention :** il n'anime ni le DOM ni le CSS à ta place ; il faut écrire le callback de rendu.

### Ola — interpolation fluide de nombres simples (2,2 K étoiles)

Ola est une minuscule bibliothèque qui interpole en temps réel des nombres, tableaux et objets : `const pos = Ola({ y: 0 })`, `pos.set({ y: 100 })`, puis on lit la valeur qui évolue à chaque frame. Elle gère des milliers d'instances indépendamment.

- **Scénarios adaptés :** lisser pointeur, caméra, scroll ou paramètres physiques ; transitions de dataviz ; valeurs d'état de jeu qui poursuivent une cible au lieu de sauter d'un coup.
- **Attention :** pas de timeline, pas d'éditeur d'easing, aucune conscience du DOM ; c'est de l'interpolation purement numérique.

### CreateJS/TweenJS — la bibliothèque de tweens classique (3,8 K étoiles)

TweenJS est la bibliothèque de tweens chaînables de la suite CreateJS : `.to(...).wait(...).call(...)`, timelines et tweening de propriétés CSS. Elle est stable et connue, mais son dernier push au snapshot date de décembre 2023.

- **Scénarios adaptés :** maintenir un projet CreateJS/EaselJS existant ou écrire un tween chaîné très simple.
- **Attention :** pour un nouveau projet, Motion, Anime.js ou Shifty sont plus actifs et mieux couverts par la documentation actuelle.

### mattdesl/gifenc — encodage GIF rapide en JS (663 étoiles)

gifenc est un encodeur GIF bas niveau pour navigateur et Node.js. Il inclut un quantifieur rapide et un mapping de palette, gère les palettes par frame et les Web Workers ; le README annonce environ 2,1 secondes pour 150 frames en 1024×1024 sous Chrome avec workers. Il est optimisé pour les graphismes plats simples, pas pour la vidéo photo, et ne fait pas de dithering.

- **Scénarios adaptés :** transformer une animation canvas ou une séquence de frames générée par l'agent en GIF pour la doc, des aperçus sociaux ou des démos de PR ; exporter côté navigateur sans serveur.
- **Attention :** il encode seulement ; associe-le au renderer qui dessine les frames et teste le banding sur les photos.

## Trois recettes d'installation

1. **Landing ou UI produit en React :** commence par Motion et le skill `/motion` via `npx motion-ai` ; ajoute Anime.js seulement pour un effet SVG ou stagger précis ; prends Lottie-web seulement si un designer fournit un JSON ; ajoute affectUI si tu as aussi besoin de composants de tableau de bord pour agents.
2. **Vidéo ou explainer :** Remotion avec `npx remotion skills add` pour les promos React ; Motion Canvas pour les explainers techniques avec voix off ; Manim quand les formules ou objets mathématiques sont au centre ; gifenc pour un petit aperçu en boucle.
3. **Éditeur canvas interactif :** Konva (plus `react-konva` en React) pour glisser, redimensionner, sélectionner et exporter ; Two.js si tu as besoin de flexibilité de renderer SVG/Canvas/WebGL ; gifenc pour publier vite un aperçu animé.

## Où les 258 K étoiles cessent d'être un signal

- **Les étoiles mesurent la portée, pas l'adéquation.** Anime.js (76,2 K) et Manim (44,5 K) dominent le total. Un encodeur à 663 étoiles comme gifenc peut être exactement la pièce qui manque à une tâche.
- **Trois dépôts seulement ont une surface native agent.** Remotion Skills apporte des Agent Skills, Motion propose `motion-ai` et un MCP, et affectUI s'installe par shadcn ou MCP. Les 11 autres sont des bibliothèques classiques : fournis leur doc ou un `llms.txt` au lieu de supposer que le modèle connaît l'API actuelle.
- **Des licences globalement propres, avec un trou.** 13 dépôts sont MIT ; `remotion-dev/skills` n'a pas de fichier LICENSE, et les conditions propres à Remotion régissent l'usage de Remotion.
- **La maintenance varie.** Lottie-web (dernier push septembre 2025, 863 issues ouvertes), TweenJS (décembre 2023) et gifenc (septembre 2024) avancent moins vite que les dépôts actifs en 2026.
- **Pas de benchmarks ici.** Les étoiles et descriptions viennent du snapshot de l'API GitHub du 2026-12-19 ; cet article n'a pas testé les bibliothèques les unes contre les autres.

## Verdict

> **Si tu n'en installes que trois :** Motion avec le skill `/motion` pour les interfaces web, Remotion Skills pour la vidéo et Konva pour le canvas interactif. Ajoute gifenc quand il faut publier un GIF d'aperçu.
>
> **N'installe pas** les 14 dans un même contexte d'agent en appelant ça une stack d'animation. Associe le dépôt au livrable, donne à l'agent la documentation à jour et garde les outils bas niveau (Shifty, Ola, TweenJS) pour le moment où tu construis toi-même le moteur d'animation.
