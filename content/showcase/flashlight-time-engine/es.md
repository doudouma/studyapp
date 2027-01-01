---
slug: flashlight-time-engine
name: Flashlight Time Engine
summary: Un ingeniero de OpenAI creó con GPT-6.3 Astra un motor C++ donde el tiempo solo avanza bajo la linterna; dice que el gusto aún decide.
category: ai
tags: [GPT-6.3 Astra, Motor de juego, C++, Ray tracing, Simulación física, Programación con IA]
author: Justin Ankrom (@jankrom123)
externalUrl: https://x.com/jankrom123/status/2138474705061310571
publishedAt: 2027-01-01
updatedAt: 2027-01-01
facts:
  - key: author
    value: Justin Ankrom (@jankrom123) · ingeniero de OpenAI, ex-Meta
  - key: model
    value: GPT-6.3 Astra · motor y física en C++ desde cero
  - key: mechanic
    value: El tiempo solo avanza donde apunta el haz de la linterna
  - key: simulation
    value: Hasta 10 M de partículas de agua · 1 M+ celdas de fuego · 120 Hz de tiempo local
    highlight: true
  - key: context
    value: Día 6 de “12 days of Astra” · falló los 3 primeros, prometió los 9 restantes
  - key: status
    value: Demo técnica jugable · sin objetivo · sin enlace público en los posts
  - key: reception
    value: 7,7 M vistas · 66,9 K me gusta · 23,2 K guardados (1 ene 2027)
  - key: quote reach
    value: Desglose en español de Nozel · 206 K vistas
  - key: build cost
    value: Tiempo de construcción y gasto de tokens no revelados
sources:
  - title: Justin Ankrom en X — I built a game where time only moves wherever I shine my flashlight
    url: https://x.com/jankrom123/status/2138474705061310571
    publisher: X
    date: 2026-12-31
  - title: Nozel (@Nozelcode) en X — desglose en español de la demo
    url: https://x.com/Nozelcode/status/2138655704365867455
    publisher: X
    date: 2026-12-31
  - title: Justin Ankrom en X — “game developers are going to thrive more than ever”
    url: https://x.com/jankrom123/status/2138571831590182943
    publisher: X
    date: 2026-12-31
  - title: Justin Ankrom en X — cómo itera con referencias visuales y de audio
    url: https://x.com/jankrom123/status/2136987218535129126
    publisher: X
    date: 2026-12-27
  - title: Justin Ankrom en X — “Right now, no objective”
    url: https://x.com/jankrom123/status/2138496070820745694
    publisher: X
    date: 2026-12-31
  - title: Jared Friedman en X — reto 12 days of Astra
    url: https://x.com/snowmaker/status/2136520967828746624
    publisher: X
    date: 2026-12-25
  - title: Tao Media — Justin Ankrom Uses Astra 6.3 to Build a C++ Demo Where Flashlight Beams Control Time
    url: https://tao.media/justin-ankrom-uses-astra-6-3-to-build-a-cpp-demo-where-flashlight-beams-control-time
    publisher: Tao Media
    date: 2026-12-31
cover:
  src: /showcase/flashlight-time-engine.jpg
---

## El haz es el reloj

Un haz de linterna barre una playa congelada en medio del desastre: una ola gigante se curva sobre una camioneta de rescate roja suspendida en el aire, con palmeras dobladas detrás. Donde cae la luz, el agua estalla en gotas y la camioneta empieza a moverse. Donde la luz se va, esa parte del mundo vuelve a quedarse quieta.

Ese es todo el gancho de la demo de 54 segundos de Justin Ankrom. Su descripción cabe en una frase: “I built a game where time only moves wherever I shine my flashlight.” El clip parece el avance de un juego AAA, y por eso la primera reacción de mucha gente fue preguntar si era real. Su respuesta es inusualmente precisa sobre la escala y sobre los límites: “Yes, my game is real. Yes, it's playable. And yes, it's a tech demo.”

Lo interesante no es solo que un modelo escribiera un renderizador. Es cómo un ingeniero con experiencia describe lo que le impresionó, lo que sigue sin resolver y lo que quiere que saquemos de todo esto.

## Su veredicto personal: una función que adora y un límite que admite

Lo favorito de Ankrom no es el número de partículas ni el ray tracing. Es la **simulación local del tiempo**: “Time is simulated independently across different parts of the world, down to individual water droplets and tiny pockets of fire. 120 times a second, the engine calculates how much light reaches each one and determines how fast time moves for it.”

Esa elección dice mucho de su criterio. Casi todas las demos técnicas persiguen un número enorme: diez millones de partículas, cuatro millones de polígonos. Ankrom elige la mecánica que cambia el comportamiento del mundo y la mide a escala de una gota. “VERY impressed by how well the physics simulation turned out”, añade. Es el juicio de un creador, no una viñeta de nota de prensa.

También es directo sobre lo que la demo no es. Cuando le preguntan si hay un objetivo, responde: “Right now, no objective. Just wanted to make a cool ass world with this concept.” Hay playa, fuego en una balsa, una linterna y una regla temporal; no hay progresión, historia, multijugador ni una razón para seguir jugando. En su texto largo dice que está “nowhere near a fully fleshed out game with a compelling gameplay loop”, pero que aun así es genial.

Y distingue la parte impresionante de la parte difícil. Dos días antes escribió: “we're past the visual slop era, you just need to be creative and good at prompting. But still requires lots of iteration on gameplay loop and making it fun. The actual ‘game’ part isn't solved yet.”

## Qué construyó realmente Astra 6.3

Según Ankrom, GPT-6.3 Astra escribió tanto el motor de juego como el de física desde cero en C++. La lista de sistemas es larga:

- Simulación de fluidos en GPU con hasta 10 millones de partículas de agua.
- Fuego volumétrico simulado en más de un millón de celdas.
- Dinámica de cuerpos rígidos propia, movimiento de follaje y deformación de arena.
- Pipeline de render propio con ray tracing acelerado por hardware, iluminación HDR, reflejos y refracción.
- Un cálculo de luz por elemento a 120 veces por segundo para fijar su velocidad de simulación local.

![Vista en primera persona de una palmera y una ola mientras el haz de la linterna ilumina el agua](/showcase/flashlight-time-engine-wave.jpg)

En el vídeo, la linterna apunta a una ola gigante y el agua estalla alrededor de la camioneta; después, el mismo haz ilumina una balsa y el fuego crece y se extiende. La simulación local permite que distintas zonas de la misma escena avancen a velocidades distintas: gotas de agua detenidas mientras las llamas cercanas suben.

Eso es lo que Nozel (@Nozelcode) amplificó en español para sus 213 K seguidores: “Astra 6.3 ha construido su propio motor gráfico y de físicas desde cero en C++”, seguido de partículas, ray tracing y tiempo local. Su versión lo presenta como “BRUTAL” y cierra diciendo que “la IA ya no solo está creando videojuegos, también está construyendo los motores que los hacen posibles”. Se queda fuera el contexto más cauto que dio el autor original.

## El juicio detrás de la demo: quién la construyó

Una respuesta dudó de que el autor entendiera de verdad el código. La contestación fue directa: “I'm an engineer at openai and was at meta before. I know how to code.”

Eso importa al leer la demo. Ankrom no es alguien que escribe una frase por primera vez y recibe un juego terminado. Trabaja en Emerging Products de OpenAI y antes estuvo en Meta. Usa el modelo en un terreno donde puede juzgar el resultado: si el fluido parece creíble, si la iluminación funciona, si la física se comporta. Su experiencia personal forma parte del artefacto.

También lo sitúa como un reto, no como un lanzamiento de producto. Después de fallar los tres primeros días del reto “12 days of Astra”, prometió un juego nuevo para cada uno de los nueve días restantes. Esta demo es el día seis. El reto, anunciado por Jared Friedman con el equipo de OpenAI, ofrecía 8.500 dólares en créditos de OpenAI a los mejores proyectos 3D. Ese contexto explica la velocidad y el formato demo.

## Su flujo de trabajo: referencias, voz, críticos y mucha dirección

Ankrom explicó su método en otro hilo, sobre un juego de paintball anterior. Es práctico y nada glamuroso:

- **Partir de referencias.** Para el paintball usó vídeos en primera persona y fotos de partidas reales, y luego describió detalles concretos: caminos embarrados, bolas de pintura por el suelo, respiración y voces de compañeros cantando posiciones.
- **Hablar en vez de escribir.** Dedica varios minutos a “rambling to the model in voice to text” sobre cómo debe verse, sentirse y sonar el juego. “AI isn't magic, it can't read your thoughts.”
- **Usar un consejo de críticos.** En su prompt nocturno para Codex pide al modelo que genere tres subagentes — especialista en gráficos/fotografía, especialista en física/animación/inmersión y un director creativo/técnico brutal — y que siga iterando hasta que los tres den 10/10 en cada categoría.
- **Corregir pronto.** “When you see the model going in a direction you don't like… articulate exactly what you want.” Insiste en que el juego no salió de un solo intento. Sin referencias del mundo real, primero genera imágenes hasta encontrar una estética y luego ancla el proyecto ahí.
- **Ser honesto con el coste.** Su prompt nocturno está hecho para “burn through your tokens”. No ha publicado el gasto de tokens ni el tiempo de construcción de esta demo, y dice que los bucles de juego de calidad siguen necesitando mucha iteración.

Ese flujo es lo más transferible de la historia. El resultado salió de notas de voz largas, recopilación de referencias, tableros de imágenes, correcciones repetidas y críticos, no de un único prompt.

## Qué piensa de los desarrolladores de juegos

Las reacciones virales pronto se convirtieron en “los desarrolladores de juegos están acabados”. Ankrom lo rechaza: “I actually think the exact opposite is going to happen. I think game developers are going to thrive more than ever before AND we're going to see a massive increase in the number of people building games. The overall pie is going to get a LOT bigger.”

Su razonamiento es concreto. Los desarrolladores con experiencia podrán prototipar mecánicas más rápido y dedicar más tiempo a gameplay, mundo, interacción, historia y dirección artística. Quienes antes no tenían tiempo o habilidades podrán dar vida a sus ideas. Su resumen es casi una tesis: “AI is a tool. creativity, taste, vision and effort still matter.”

![El haz de la linterna prende fuego a una balsa en la playa mientras el agua cercana sigue congelada](/showcase/flashlight-time-engine-fire.jpg)

## Lo que no pude verificar

Vi el clip de 54 segundos y leí los hilos de Ankrom, pero no hay una build pública ni un repositorio enlazados en el post original ni en las respuestas que leí. Así que no pude ejecutar la demo, comprobar los FPS en una GPU normal ni probar si la mecánica aguanta más de unos segundos de juego. Que sea jugable es afirmación suya; lo que puedo confirmar es el vídeo, no la build.

Tampoco están cerrados varios números:

- **Coste de construcción:** ni tokens, ni número de prompts, ni horas para esta demo.
- **Hardware:** el vídeo es 4K, pero no se indica máquina ni frame rate.
- **Profundidad:** según él mismo, no tiene objetivo, progresión ni bucle de repetición.
- **Atribución:** dice que el modelo escribió el motor, pero no se desglosa cuánto de la arquitectura, depuración y optimización vino de dirección humana.

Para resolverlo haría falta una build o repositorio público, una transcripción representativa de prompts e iteraciones, un benchmark en una GPU conocida y una sesión de juego largo sin cortes. Hasta entonces, trátese como una demostración de una mecánica y de un flujo de trabajo, no como prueba de que la IA ya resolvió la parte difícil del desarrollo de juegos.

## Veredicto

> **Míralo si…**
> Te interesa hacia dónde va el desarrollo de juegos asistido por modelos. La mecánica es realmente ingeniosa y lo más útil es el comentario de Ankrom: relojes locales, una demo sin objetivo y un método basado en referencias, notas de voz, críticos e iteración.
>
> **No lo sobreinterpretes si…**
> Crees que un clip de 54 segundos demuestra el fin de los desarrolladores. El autor dice lo contrario, y su propia lista honesta de huecos —sin objetivo, sin progresión, sin build pública, coste desconocido— es el marco correcto.
