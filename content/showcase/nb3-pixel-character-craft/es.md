---
slug: nb3-pixel-character-craft
name: Nano Banana 3 Pixel Character Craft
summary: Un Agent Skill open source para Nano Banana 3 que reestiliza 12 starters pixel sobre maniquíes IK CC0 y exporta hojas de sprites listas para juegos.
category: tools
tags: [Agent Skill, Pixel Art, Desarrollo de juegos, Nano Banana 3, CC0, Hoja de sprites]
author: cayden970207 · Pixel Barista
externalUrl: https://github.com/cayden970207/nb3-pixel-character-craft
publishedAt: 2026-12-18
updatedAt: 2026-12-18
facts:
  - key: author
    value: cayden970207 · Pixel Barista
  - key: version
    value: V2 (v2.0.1) · publicada del 14 al 16 de diciembre de 2026
  - key: license
    value: CC0 1.0 para arte y maniquíes · MIT para código y documentación
  - key: assets
    value: 12 Style Starters · 5 arquetipos de cuerpo · 14 esqueletos de acciones NPC
  - key: frames
    value: 28 hojas de maniquíes · 1,184 fotogramas · el autor reporta cero recortes
  - key: calls
    value: 1 llamada NB3 para side2 · 3 para topdown4 · 5 para iso8
    highlight: true
  - key: tools
    value: 5 CLIs en Python (uv + Pillow + NumPy) + un visor local con WASD
  - key: stars
    value: 1,088 estrellas · 126 forks · 5 días tras el lanzamiento (2026-12-18)
sources:
  - title: cayden970207/nb3-pixel-character-craft — repositorio
    url: https://github.com/cayden970207/nb3-pixel-character-craft
    publisher: GitHub
  - title: Pixel Barista — colección de creación pixel art para juegos
    url: https://github.com/cayden970207/pixel-barista
    publisher: GitHub
  - title: nb3-pixel-scene-craft — skill complementario de escenas isométricas
    url: https://github.com/cayden970207/nb3-pixel-scene-craft
    publisher: GitHub
  - title: pixel-water-and-25d-layers — capas de agua y 2.5D complementarias
    url: https://github.com/cayden970207/pixel-water-and-25d-layers
    publisher: GitHub
  - title: Issue #2 — uso del starter cozy_48 en un prototipo SRPG
    url: https://github.com/cayden970207/nb3-pixel-character-craft/issues/2
    publisher: GitHub
  - title: PR #1 — corregir cierres por fotogramas faltantes y deriva de cabeza en el QC
    url: https://github.com/cayden970207/nb3-pixel-character-craft/pull/1
    publisher: GitHub
cover:
  src: /showcase/nb3-pixel-character-craft.jpg
---

## La primera imagen no es un tráiler, es una matriz de prueba 3 × 4

El repositorio apareció a las 03:00 UTC del 13 de diciembre de 2026. Cinco días después tenía 1,088 estrellas y 126 forks. Su README abre con una matriz sobria de 3 estilos × 4 arquetipos: doce celdas, cada una con un fotograma extraído de una tira de caminata de ocho fotogramas, etiquetado con la altura medida y un porcentaje de «leak»: la proporción de fondo magenta original que queda tras recortar.

`nb3-pixel-character-craft` es un Agent Skill para Nano Banana 3. No intenta convencer al modelo de que «dibuje pixel art». Divide el trabajo en un flujo: elige un Style Starter incluido, pide a NB3 que lo reestilice como tu personaje, estampa ese personaje sobre un maniquí CC0 de dos huesos con IK, luego extrae los píxeles sin pérdida, refleja automáticamente las direcciones restantes y ensambla una hoja de sprites lista para el motor.

![Doce celdas: 3 estilos de arte × 4 arquetipos, medidas sobre tiras de caminata de 8 fotogramas](/showcase/nb3-pixel-matrix.png)

## Lo que vende de verdad: maniquíes y una regla

La gran debilidad de los modelos de imagen es la consistencia. Si pides ocho fotogramas de caminata obtienes ocho cabezas distintas, ocho resoluciones y un borde borroso donde debería haber píxel duro. El skill rodea el problema dando a NB3 casi nada que inventar en la fase de animación.

Los maniquíes son figuras grises procedurales movidas por un motor analítico de marcha con IK de dos huesos, con extremidades codificadas en cuatro tonos para que el modelo no confunda izquierda y derecha. El personaje se define una sola vez en una imagen de referencia `1:1` y se estampa sobre esas poses ya construidas. Las reglas de `SKILL.md` son numéricas: a 2K, al menos 10 píxeles reales por bloque de píxel virtual; tarjetas únicas `4:3 2×4` para `iso8` y `topdown4`; tarjeta `16:9 1×4` para el side-scroller; y un presupuesto de detalle facial por nivel en lugar de escalar a ciegas un solo esqueleto.

Cinco tamaños cubren las referencias indie habituales: `chibi_32` (Pokémon GBA/DS, Minish Cap), `cozy_48` (Stardew Valley, Eastward), `studio_64` (Sea of Stars, Witchbrook), `heroic_128` (Fire Emblem, Octopath HD) y el nuevo `side_chibi_64` (estilo MapleStory). Doce Style Starters — urbano japonés, xianxia chino y fantasía occidental en cuatro niveles — te dan un punto de partida limpio en lugar de pelear con prompts de texto.

![Cuatro arquetipos de cuerpo caminando sobre sus maniquíes CC0](/showcase/nb3-pixel-archetypes.gif)

Todo el arte y los maniquíes se publican bajo CC0 1.0; los cinco scripts de Python, el visor local y la documentación son MIT. Los scripts funcionan sin configuración con `uv run --with pillow --with numpy`. El visor es solo `python3 -m http.server 8899`: zoom de píxel entero, inspector de brújula en ocho direcciones isométricas y un pequeño patio de pruebas WASD.

![Los 12 Style Starters incluidos: cuatro arquetipos × tres estilos de arte](/showcase/nb3-pixel-starters.png)

## La apuesta principal de V2: dibujar el side-scroller una sola vez

El cambio más grande de V2 es `side2`, una perspectiva 2D de side-scroller. Desacopla cabeza y cuerpo: una cara a 24° en tres cuartos con dos ojos brillantes visibles sobre un cuerpo lateral plano a 72° con zapatos clavados en `y = 58–59`. Los fotogramas de paso elevan el cuerpo un píxel entero y sacan ambas manos fuera del pelo y la ropa, para que una melena larga o una sudadera oscura no se coman el puño delantero. La velocidad recomendada es de `180ms` por fotograma.

Más importante para el presupuesto: un ciclo completo de caminata izquierda + derecha requiere **una sola** llamada NB3 `16:9 1×4`. Se genera la tira hacia la derecha y la izquierda se refleja automáticamente. Una llamada de referencia para el diseño y una de ciclo son todo el gasto.

El extractor se reescribió para esto. `--auto-pitch` usa autocorrelación de gradientes para detectar el tamaño exacto del bloque de píxel virtual que renderiza NB3 (el README cita 6.99×, 7.15× y 8.39× como observaciones reales), luego aplica un límite por ranura para evitar que un peinado rizado invada el fotograma vecino, tapa los huecos magenta encerrados y elimina el halo JPEG del contorno exterior. Las métricas publicadas por el autor para tres peinados muy distintos son 0.00% de leak y menos del 1% de «ebullición» de píxeles en la cabeza a 180ms/fotograma.

![Tres personajes side2 — pelo ondulado, sudadera y rizos — compartiendo un mismo estilo maestro](/showcase/nb3-pixel-side2-trio.gif)

![Desglose de los mismos tres personajes: los cuatro fotogramas pisan la misma línea de suelo](/showcase/nb3-pixel-side2-frames.png)

## De starter escolar a hacker cyberpunk con un solo prompt

La prueba de extremo a extremo del repositorio se lee bien porque todos los archivos intermedios están comprometidos. Parte del starter urbano japonés `studio_64` (una escolar de 59px con cárdigan y bufanda burdeos), reestilízalo como hacker cyberpunk de rejilla cian con un prompt (`ref1`, 0.10% leak), estampálo sobre el maniquí `iso8` y extrae ocho fotogramas de caminata (0.04% leak). `CASE_META.json` registra toda la corrida como tres llamadas NB3.

La suite isométrica solo genera cinco direcciones canónicas (`S, SE, E, NE, N`); `assemble_sheet.py` produce `NW`, `W` y `SW` por espejo, reduciendo el coste de generación un 37.5%. El top-down de 4 direcciones es aún más barato: tres direcciones canónicas (`S, E, N`) y la izquierda se refleja desde la derecha. El intercambio es implícito: cualquier detalle asimétrico (la mano de la espada, la raya del pelo, texto en la camiseta) se invertirá en las filas reflejadas.

![Starter → reestilización cyberpunk en un prompt → maniquí IK → caminata de 8 fotogramas](/showcase/nb3-pixel-cyberpunk-story.png)

![El ciclo de caminata del hacker cyberpunk extraído del mismo flujo](/showcase/nb3-pixel-cyberpunk.gif)

![Ocho direcciones isométricas ensambladas con cinco tiras generadas y tres reflejadas](/showcase/nb3-pixel-iso8.gif)

![Suite completa top-down de 4 direcciones con una demo jugable WASD](/showcase/nb3-pixel-topdown.gif)

## Catorce acciones cotidianas, sin muebles a propósito

Hay una segunda biblioteca para la vida de los NPC: catorce esqueletos universales de acciones para `studio_64` — dormir en cama, dormitar en un escritorio, charlar, discutir, celebrar, brindar con té, comer de un cuenco, picar algo, sobresaltarse, suspirar, inclinarse, saludar, estirarse y aplaudir. Cada uno es de 2 o 4 direcciones y cuatro fotogramas, con un coste de una a dos llamadas NB3.

El detalle que los hace útiles es la regla `propScope`. Las acciones marcadas `none` deben contener cero mobiliario integrado; las marcadas `handheld` solo pueden dibujar la pequeña taza o el cuenco, nunca la mesa ni el taburete. Así los sprites encajan detrás de las mesas y sillas del juego ordenadas en Y, en vez de obligarte a dibujar la tetería entera alrededor de una animación.

![Referencia xianxia studio_64 y tres acciones universales en direcciones SE / SW / NE / NW](/showcase/nb3-pixel-actions.png)

## La parte más interesante del repo es su historial de commits

Todo ocurrió en menos de cinco días, y los números de versión son ruidosos como en los proyectos reales. Solo el 13 de diciembre: v1.0 a las 03:00, ajuste de escala de `studio_64` a las 04:06, estabilizador rígido de cabeza/sombrero a las 04:49, formato de tarjeta única `2×4` a las 12:49, corrección de paridad 1:1 a las 14:13. El 14 llegaron el balanceo natural de brazos y luego toda la suite V2 `side2` con el extractor auto-pitch. El 16, la v2.0.1 apretó la cabeza a «cero vaivén horizontal» y añadió costuras simétricas de brazo y muslo en `S`/`N`.

Los issues abiertos son pequeños y concretos. El PR #1 de LeCod101, «Fix missing-frame crashes and incorrect head drift in sprite sheet QC», sigue abierto. El Issue #2 agradece el proyecto: su autor ya usa el starter `cozy_48` en un prototipo SRPG. El Issue #3 pide simplemente personajes pixel para juegos. Para un repositorio de cinco días con más de mil estrellas, tres issues abiertos y un PR pendiente es una cola silenciosa: el impulso todavía no se corresponde con una comunidad visible de colaboradores.

## Dónde no creer del todo las cifras de portada

- La matriz admite la excepción. En `MATRIX_META.json`, las dos muestras `heroic_128` de xianxia y fantasía occidental registran 3.66% y 3.75% de leak, mientras la mayoría de las celdas están entre 0.00% y 0.42%. El titular de «0.00% leak» es cierto para sus casos side2 nombrados, no para todos los activos.
- «100% clean-room, cero recortes» es la auditoría del propio autor. La división CC0/MIT es clara y útil, pero los conteos de fotogramas y los porcentajes de leak son autoinformados, no verificados por un benchmark externo.
- Sigue necesitando Nano Banana 3. El Modo B («retransmisión web sin API») permite usar Gemini / Flow / AI Studio a mano y soltar imágenes en `raw/`, pero es más trabajo manual que el modo automático.
- El autoespejo es un truco de presupuesto, no una verdad universal. Los diseños asimétricos se voltean limpios; los personajes con gestos específicos quizá necesiten generar ambos lados.
- Exporta sprites, no un juego. La guía de motores da pivotes y FPS para Godot 4, Unity, Phaser 3 y RPG Maker, pero escenas, agua y capas de juego viven en repositorios complementarios aparte.

## Conclusión

> **Ideal para** desarrolladores indie que ya usan Nano Banana 3 y quieren un flujo reproducible con números reales: una referencia de estilo, maniquíes IK CC0, extracción sin pérdida y campos de QC honestos. El ciclo de una llamada de `side2` y las 14 acciones son las piezas más reutilizables.
>
> **No esperes** un sistema de personajes terminado. El repo da una regla sólida y una biblioteca cuidada, pero sigues eligiendo el personaje, aprobando la dirección piloto y conviviendo con las asimetrías reflejadas. Verifica los números de leak en tu propio nivel antes de confiar en el cartel.

Pruébalo con `git clone` dentro de `.agents/skills/`, abre `viewer/index.html` con `python3 -m http.server` y ejecuta una dirección piloto antes de pagar la hoja completa de ocho direcciones.
