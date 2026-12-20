---
slug: alderford
name: Alderford
summary: El ARPG isométrico de 7 días de Meng To con GPT-6.3 Astra, Muse Video 2 y Tripo3D, y las tres skills donde están las lecciones reales.
category: experiment
tags: [GPT-6.3 Astra, Three.js, Tripo3D, Muse Video 2, Agent Skills, Juego de navegador]
author: Meng To (@MengTo)
externalUrl: https://x.com/MengTo/status/2134258391199690925
publishedAt: 2026-12-20
updatedAt: 2026-12-20
facts:
  - key: author
    value: Meng To (@MengTo) · fundador de Design+Code y aura.build
  - key: models
    value: GPT-6.3 Astra · Muse Video 2 · Tripo3D
  - key: build time
    value: 7 días · en solitario · un clip de 90 segundos
    highlight: true
  - key: stack
    value: Three.js sobre canvas HTML5 (según post del 18 dic)
  - key: skills
    value: 3 skills nuevas de Alderford · game-vfx · character-rig · aaa-realism-persistence
  - key: license
    value: MIT · repo MengTo/Skills (11,3 mil estrellas)
  - key: local test
    value: comprobaciones Node de game-vfx · 7/7 superadas (2026-12-20)
  - key: playable
    value: Sin enlace jugable en el post · sin modelos ni código del juego en el repo
  - key: reach
    value: 115 mil vistas · 2,3 mil me gusta · 1,7 mil guardados (2026-12-20)
sources:
  - title: Meng To en X — el post de Alderford (7 días, Astra 6.3, Muse Video 2, Tripo3D)
    url: https://x.com/MengTo/status/2134258391199690925
    publisher: X
    date: 2026-12-19
  - title: Meng To en X — rigging de personajes de Tripo3D, incluidas las ocho patas de la Reina Araña
    url: https://x.com/MengTo/status/2133991809546346559
    publisher: X
    date: 2026-12-18
  - title: MengTo/Skills — skills de juego de Alderford
    url: https://github.com/MengTo/Skills#alderford-game-skills
    publisher: GitHub
  - title: game-vfx SKILL.md — flujo de hechizos de vídeo a Three.js y prueba de conductividad del agua
    url: https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/game-vfx/SKILL.md
    publisher: GitHub
  - title: Developers Codex — una lectura práctica de las skills de juego de Alderford
    url: https://developerscodex.com/alderford-game-skills/
    publisher: Developers Codex
    date: 2026-12-19
cover:
  src: /showcase/alderford.jpg
---

## El tuit tiene tres líneas; las notas de construcción están en el repo

El 19 de diciembre de 2026, Meng To — fundador de Design+Code y aura.build — publicó un vídeo 4K de 90 segundos con tres frases: pasó 7 días construyendo este ARPG isométrico con Astra 6.3, llevó los efectos de hechizos de Muse Video 2 a Three.js, hizo todos los personajes en Tripo3D y abrió las skills en `github.com/MengTo/Skills#alderford-game-skills`.

El README llama al juego Alderford. El post no enlaza una versión jugable, un repositorio del juego ni un precio. Lo que sí enlaza es un commit: tres nuevas skills de agente entraron en MengTo/Skills a las 11:37 UTC del 19 de diciembre, 26 minutos antes del tuit.

Al escribir esto, el post tenía unas 115 mil vistas, 2.262 me gusta, 1.732 guardados y 129 respuestas; el repositorio tenía 11.297 estrellas y 1.259 forks. Esas cifras del repo son de toda la colección Skills — landing pages, películas y varios juegos —, no solo de Alderford. Conviene no mezclarlas.

![Ashwyrm, nivel 1, sobre un puente de madera empapado por la lluvia junto a un arroyo y un bote, con la HUD de Alderford abajo](/showcase/alderford.jpg)

## El fotograma muestra una HUD de ARPG concreta; 90 segundos siguen sin hacerlo jugable

El fotograma está lleno de cosas que un jugador reconoce: lluvia sobre un arroyo en el bosque, un puente de madera, un bote amarrado, un héroe llamado Ashwyrm en nivel 1, barras roja y azul a 100/100, una barra de experiencia a 0/100, siete iconos redondos de menú arriba a la derecha, seis huecos de habilidad más indicaciones de esquiva y utilidad abajo, y un aviso de interacción: «Inspect the crossing». Es una interfaz legible, no un tablero de ambiente. Un post del 18 de diciembre añade que los dos jefes corren en Three.js sobre un canvas HTML5, y que el sistema de rigging hecho con Tripo3D y Blender anima cada parte por separado, hasta las ocho patas de la Reina Araña.

No pude jugarlo. Hasta el 20 de diciembre no hay ningún enlace público en el post ni en el README, así que no puedo hablar de controles, sensación de combate, rendimiento, cámara, guardado ni de si existe el bucle completo. El clip de 90 segundos prueba el aspecto; haría falta una versión jugable para probar el juego. Hasta que aparezca, Alderford es una muestra bien iluminada del trabajo del autor, no una demo publicada.

## Lo que Meng To aprendió de verdad está escrito en las tres skills

El README lo dice sin rodeos: «Pasé 7 días construyendo Alderford, un ARPG isométrico. Estas son las tres skills detrás de los hechizos, los personajes y el trabajo que hizo falta para que el mundo se sintiera real». Al leerlas, la construcción deja de parecer un truco de magia. Cada archivo es una lista de fallos concretos que hay que atrapar.

- `game-vfx` empieza con una regla concreta: «En Alderford puedes poner agua bajo una manada, esperar a que el último lobo pise y electrocutarlos a todos con un solo lanzamiento. Una polilla sobre el mismo charco queda libre». La skill trata de que esa diferencia sobreviva al audio silenciado, a los efectos reducidos y a la cámara normal del juego, no solo de que el rayo brille.
- `character-rig` abre advirtiendo de que «un monstruo al que en los comentarios llaman goblin puede ser el grandullón con martillo de una cueva», y luego da una tabla de síntomas: la coraza flota al girar, la espada atraviesa la palma, los dedos de los pies se hunden solo en escaleras, la araña arrastra las ocho patas, el enemigo grande golpea antes de que llegue el garrote, el segundo enemigo se congela con el primero. Son notas de una construcción real, no un prompt genérico.
- `aaa-realism-persistence` es la más citable: «Si el héroe desaparece detrás de un trol, reproduce esa superposición antes de pulir la cascada». Y sobre cuándo parar: «Una build que termina, un temporizador que expira, una imagen bonita, un número de líneas y una nota que te pones a ti mismo no son pruebas válidas de terminación». Es una respuesta directa a cómo los agentes de programación cantan victoria demasiado pronto.

Esta es la mejor parte del lanzamiento. El tuit vende un juego hecho en siete días; el repo entrega la lista de fallos de esos siete días.

## «De Muse Video 2 a three.js» es un estudio medido, no un botón de exportar

La frase suena a una tubería de conversión. `references/video.md` describe algo más lento: elegir un solo sujeto y una vista fija que coincida con la cámara del juego, generar un clip con un intervalo quieto antes y después, medir los tiempos con `ffprobe` y mapear hitos —último filamento conectado, primer destello, mayor extensión, decaimiento, último residuo— a parámetros en vivo del shader. Dice que se trate el clip como un estudio de movimiento y que, si solo hay una descripción, se construya y pruebe contra la descripción. También avisa de rechazar referencias donde el suelo flote o la mano cambie de forma, y de no publicar el clip original ni los assets del juego junto al flujo.

Así que el flujo real es vídeo de referencia → notas medidas de tiempo y forma → geometría, materiales y luz hechos a mano en Three.js, con ayuda del agente. Es más creíble que «vídeo a código», y más trabajo del que sugiere el pie de foto. El commit no añade ningún clip de Muse, ninguna secuencia de texturas ni un conversor automático de vídeo a shader.

## La única parte que pude ejecutar yo mismo

Descargué la carpeta `game-vfx` y ejecuté los dos comandos que da su SKILL.md, en Node 24.22.2:

```
node scripts/water.mjs
node --test scripts/check.test.mjs
```

`water.mjs` devolvió un lanzamiento `spring-7` que alcanza a `wolf-1` directamente y llega a `wolf-2` por un camino de agua. El archivo de pruebas ejecutó 7 tests; los 7 pasaron en unos 49 ms. Los casos cubren un impacto en vivo que respeta un giro y una capa, muros, escalones, alcance y expiración que bloquean el camino, un lanzamiento en seco que no encuentra objetivos y datos malos que fallan en voz alta en vez de recortar objetivos en silencio.

Eso verifica la regla de ejemplo y su arnés de pruebas: una pieza real, aunque pequeña, del lanzamiento. No es el sistema de combate de Alderford; los fixtures son un charco de juguete. `character-rig` y `aaa-realism-persistence` son listas en prosa sin pruebas ejecutables en el commit. El repo no incluye modelos, pieles ni código de Alderford. Developers Codex, que también ejecutó el helper, llegó a la misma división: la lógica publicada funciona, pero el tiempo de construcción y la atribución de modelos no se pudieron confirmar de forma independiente.

## Hasta dónde llega la evidencia

| Afirmación | De dónde viene | Qué lo resolvería |
| --- | --- | --- |
| 7 días de construcción | El post y el README de Meng To | Historial de commits, registros de sesión o un time-lapse |
| Código escrito con Astra 6.3 | El post de Meng To | Prompts y transcripciones de sesión |
| Todos los personajes hechos en Tripo3D | El post de Meng To | Los modelos reales y el pipeline de assets |
| Los efectos de hechizos pasaron de Muse Video 2 a three.js | El post de Meng To más `video.md` | Un clip fuente junto al efecto en vivo y notas de construcción |
| Alcanza «realismo AAA» | El nombre de la skill `aaa-realism-persistence` | Una build jugable probada en escenas, luces y dispositivos |
| Las skills contienen lecciones reales de producción | Tres SKILL.md en un repo MIT | Uso independiente más allá del fixture de un autor |

- «Realismo AAA» es el objetivo de la skill, no un sello de calidad certificado.
- El clip 4K de 90 segundos es un vídeo promocional; no puede mostrar ritmo de fotogramas, latencia de entrada, tiempos de carga ni comportamiento en un portátil medio.
- No se compartieron costes, uso de tokens ni hardware, así que la cifra de siete días no tiene presupuesto asociado.
- La licencia MIT cubre el texto y los scripts de las skills; no hace que los modelos de Tripo3D ni los clips de Muse se puedan reutilizar gratis.

## Veredicto

> **Lee los tres archivos de skills y toma el clip como tráiler.** Si construyes juegos Three.js con un agente de programación, `game-vfx`, `character-rig` y `aaa-realism-persistence` son notas de campo inusualmente concretas. La regla del charco y la polilla, la tabla de síntomas de rigging y la negativa a aceptar una imagen bonita como trabajo terminado valen la pena hoy mismo.
>
> **No lo llames juego publicado.** No hay enlace jugable, ni código del juego, ni modelos en el lanzamiento; hasta que alguien pueda abrirlo en un navegador y jugarlo, la promesa de siete días y la etiqueta «AAA» siguen siendo afirmaciones del autor.
