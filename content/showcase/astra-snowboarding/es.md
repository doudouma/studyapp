---
slug: astra-snowboarding
name: Astra Snowboarding
summary: El experimento de 12 horas de Leo con GPT-6.3 Astra: un juego de snowboard en el navegador sin motor, mostrado solo en un clip de 38 s.
category: experiment
tags: [GPT-6.3 Astra, Three.js, Juego de navegador, Vibe Coding, Snowboard]
author: Leo (@Leo_Elory)
externalUrl: https://x.com/Leo_Elory/status/2134018037150023849
publishedAt: 2026-12-18
updatedAt: 2026-12-19
facts:
  - key: author
    value: Leo (@Leo_Elory) · construye @EloryAI
  - key: models
    value: GPT-6.3 Astra
  - key: build time
    value: 12 horas · en solitario · sin motor de juego
    highlight: true
  - key: stack
    value: Navegador + Three.js (según cobertura) · puro código
  - key: session cost
    value: ~20% de la cuota semanal de un plan de $100 (~$5) · estimación del autor
  - key: shown
    value: Clip de 38 segundos · 1920×1080
  - key: playable
    value: Sin versión pública todavía (2026-12-19)
  - key: reach
    value: 2,3 M de vistas · 3,7 K me gusta · 1,5 K guardados (2026-12-19)
sources:
  - title: Leo en X — la publicación del juego de snowboard
    url: https://x.com/Leo_Elory/status/2134018037150023849
    publisher: X
  - title: Leo en X — "estoy construyendo una plataforma donde alojaré todos mis juegos"
    url: https://x.com/Leo_Elory/status/2134088737722445972
    publisher: X
  - title: VibeGamer — el demo de descenso en snowboard de Leo hecho en 12 horas con Astra 6.3 y Three.js
    url: https://vibegamer.io/blog/leo-elory-astra-6-3-snowboarding-demo
    publisher: VibeGamer
cover:
  src: /showcase/astra-snowboarding.jpg
---

## Leo pasó 12 horas pidiéndole a Astra una sola bajada

El 18 de diciembre de 2026, Leo (@Leo_Elory) —un desarrollador cuya biografía dice "building @EloryAI"— publicó un clip de 38 segundos con cuatro líneas de texto: le pidió a GPT-6.3 Astra que le hiciera un juego de snowboard de descenso. Le llevó 12 horas de trabajo. Sin motor de juego, solo código. Corre en el navegador.

Ese es todo el registro público hasta ahora: una frase, un clip y ningún enlace para jugarlo. El vídeo abre con un rider con chaqueta naranja inclinándose en un giro sobre una cresta nevada, con picos alpinos afilados y un sol bajo y dorado detrás. Es una imagen muy buena. Todavía no es un juego que puedas tocar.

![Un snowboarder con chaqueta naranja trazando curvas sobre una cresta alpina bajo un sol bajo](/showcase/astra-snowboarding.jpg)

## Qué pueden y qué no pueden decirte 38 segundos

Solo con el clip, el descenso se ve continuo: el rider encadena giros, levanta una nube de nieve y mantiene la trayectoria hacia la cresta. Lo que el clip no puede mostrar es todo lo que convierte a un juego en juego: una pantalla de inicio, un bucle de puntuación, cómo se siente caerse, cómo responden los controles, si la pista está hecha a mano o generada, o cómo aguanta la tasa de fotogramas en un portátil normal.

No pude jugarlo yo; a 19 de diciembre de 2026 no hay versión pública. Así que esto es el relato del autor y un vídeo, no una prueba de juego. La lectura más honesta es tomarlo como un diario de desarrollo con un tráiler pegado.

## La cifra que hace que la publicación valga la pena

En las respuestas, Leo estimó que la sesión de 12 horas consumió cerca del 20 % de la cuota semanal de su suscripción de $100 —unos $5 en términos de suscripción, o alrededor de $200 si se facturara como créditos de API, según el artículo de VibeGamer. Es la contabilidad del propio autor, no una factura, y nadie la ha comprobado.

Aun así es el detalle más útil del hilo, porque convierte "12 horas" en algo con lo que otro creador en solitario puede compararse. El tiempo sin el coste esconde la verdadera restricción del coding agéntico: un juego de navegador en un día impresiona menos si en silencio se bebe un mes de cuota.

| Afirmación | De dónde sale | Qué la confirmaría |
| --- | --- | --- |
| 12 horas de trabajo | La publicación original de Leo | Registros de sesión, commits o un time-lapse |
| Sin motor de juego, solo código | La publicación original de Leo | Código fuente o inspección del build |
| Hecho con Three.js | Cobertura de VibeGamer, no la publicación | Código fuente |
| ~20 % de la cuota semanal | Leo en respuestas, vía VibeGamer | Panel de uso o recibo |
| Corre en el navegador | Publicación de Leo + clip 1080p | Un enlace jugable, probado en escritorio y móvil |

## "Sin motor" es la afirmación que hay que pinchar

Si el texto es exacto, detrás no hay un proyecto de Unity ni de Godot —solo código de navegador y un renderizador, que VibeGamer identifica como Three.js. Es una elección con sentido para un prototipo en solitario: un paquete web corriente se abre desde una URL, se comparte con un amigo y carga en cualquier máquina con navegador, sin pipeline de exportación.

También hace que la frase sea fácil de sobreinterpretar. "Sin motor de juego" no es lo mismo que "sin librerías" ni que "todo desde cero". Sin el código ni el prompt, no hay forma de saber cuánto de la montaña, la iluminación y el rider es procedural, cuánto es un truco de shaders o cuánto trabajo de assets hay detrás del vídeo. La afirmación es plausible; aún no es verificable.

## Y entonces internet pidió el enlace

La publicación viajó mucho más lejos que la cuenta de Leo, que tenía 1.530 seguidores cuando la consulté. Hasta el 19 de diciembre —unas 16 horas después de publicarse— X mostraba unos 2,3 millones de vistas, 3.696 me gusta, 183 retuits, 1.483 guardados y 314 respuestas, más otras 107 publicaciones citándola. Las respuestas estaban dominadas por una sola pregunta: ¿dónde se juega?

La respuesta de Leo llegó unas cinco horas después del post original: "A lot of people are asking for a link to play it. I'm building a platform where I will host all my games from. Follow @EloryAI." Esa réplica sumó otras 83 K de vistas y 94 me gusta. Es una secuencia muy de 2026: el demo consigue audiencia y luego se anuncia una plataforma de alojamiento para atraparla. La brecha entre el clip viral y el build ausente es la historia real.

## Dónde debe parar el entusiasmo

- No hay enlace jugable, repositorio, prompt ni lista de créditos en la publicación original. Todo lo técnico más allá de "navegador + código" sale de cobertura secundaria o de las respuestas.
- Un clip de 38 segundos no demuestra un bucle de juego completo. Muestra un tramo de descenso, no progresión, puntuación, fallo ni rejugabilidad.
- La cifra de coste es una estimación que el autor dio en respuestas y que un tercero redondeó. Tómala como referencia, no como benchmark.
- La plataforma de alojamiento @EloryAI prometida no estaba activa al escribir esto, así que "alojar todos mis juegos" es un plan declarado, no una función lanzada.

## Veredicto

> **Míralo si** sigues lo que una persona puede sacar en una jornada de trabajo con un modelo de código de frontera, y te importa la parte poco glamurosa: cuota consumida, número de iteraciones y si un demo se convierte en algo jugable.
>
> **No lo archives como** "Astra construyó un juego completo de snowboard en 12 horas". Es un experimento de navegador de 12 horas mostrado en 38 segundos, sin versión jugable al escribir esto. Lo interesante es el flujo de trabajo y su transparencia de costes, no un juego terminado que puedas comparar función por función.
