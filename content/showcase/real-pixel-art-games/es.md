---
slug: real-pixel-art-games
name: How to Make Real Pixel Art Games with AI
summary: Ocho reglas para que un juego pixel art con IA deje de verse descuidado: una rejilla, una paleta y una luz, con prompts para el agente.
category: learning
tags: [Pixel Art, Desarrollo de juegos, Agentes IA, Prompts, Guía]
author: Ming Yin (@kalasoo) · Mopan
externalUrl: https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai
publishedAt: 2026-12-12
updatedAt: 2026-12-12
facts:
  - key: author
    value: Ming Yin (@kalasoo) · equipo de Mopan
  - key: format
    value: 8 principios · un prompt por principio · demo jugable
    highlight: true
  - key: demo
    value: Knight Kitten · 320×180 ampliado ×3 · 64 colores
  - key: grid
    value: 640×360 recomendado · personajes de 64–96 px
  - key: palette
    value: 16–64 colores · 4–6 por material, con giro de tono
  - key: skills
    value: 5 skills de agente de código abierto (MIT)
  - key: checks
    value: contar colores · leer en gris · recortes a 1× y ampliados
  - key: reception
    value: 242 puntos · 165 comentarios en Hacker News
  - key: reach
    value: 63,7 K visitas en X (post chino)
sources:
  - title: Mopan — How to Make Real Pixel Art Games with AI
    url: https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai
    publisher: Mopan
  - title: Ming Yin en X — post en inglés
    url: https://x.com/kalasoo/status/2131304167541256250
    publisher: X
  - title: Ming Yin en X — post en chino
    url: https://x.com/kalasoo/status/2131305734633841081
    publisher: X
  - title: Debate en Hacker News
    url: https://news.ycombinator.com/item?id=50849320
    publisher: Hacker News
  - title: WaytoAGI — traducción china en Feishu
    url: https://waytoagi.feishu.cn/wiki/SEmQwI4CSiVenPkLNQfcEz7lnVJ
    publisher: WaytoAGI
cover:
  src: /showcase/real-pixel-art.jpg
---

## Empieza por el fallo, no por las reglas

La guía abre con dos dibujos del mismo combate de Knight Kitten. El de arriba es lo que produce un pipeline de IA cuando nadie le pone límites; el de abajo es la misma escena después de aplicar las ocho reglas. Los números del panel superior son la parte más útil de todo el artículo:

1. Vida y puntuación con una fuente del sistema.
2. Fondo estirado 1,6×, por eso se ve borroso.
3. Degradados y chispas de neón: más de 197.000 colores.
4. Un resplandor de antorcha que no ilumina nada.
5. Un fondo que roba el protagonismo al combate.
6. Un tajo vectorial suave y rotado.
7. Un gatito que no es pixel art: blando y demasiado grande.
8. Un murciélago traído de otro juego.

El panel corregido responde a cuatro de ellos: una sola rejilla de 320×180 ampliada exactamente ×3, 64 colores, una antorcha que solo ilumina las piedras cercanas y una distancia pálida contra un primer plano oscuro para que la pelea se lea.

Ese antes/después enseña mejor que cualquier lista de principios, porque cada error es uno que un agente comete por defecto. El resto del artículo explica por qué ocurre y qué decirle en su lugar.

![El mismo combate, antes y después de las ocho reglas](/showcase/real-pixel-art-before-after.jpg)

## Lo que el equipo hizo de verdad

No es una lista de teóricos. El equipo de Mopan cuenta que leyó lo que escriben los artistas de píxeles que trabajan de verdad y después probó cada idea en sus propios juegos, quedándose solo con las que sobrevivieron. Los nombres que citan son las referencias de siempre: Pedro Medeiros (Celeste), Derek Yu, Slynyrd, Lucas Pope, además de proyectos abiertos como Emberwick y pixelcore.

Dos frases prestadas explican el problema entero. Medeiros, sobre por qué la restricción es el punto: «Tener pocos píxeles significa que cada uno es muy valioso… No vas a poder mostrarlo todo, simplemente no vas a poder». Y sobre mezclar resoluciones: «Cada vez que alguien mezcla resoluciones de pixel art, muere un ángel». Celeste lo resuelve con cuarentena: la interfaz y el mapa 3D son de alta resolución, pero nunca comparten pantalla con el mundo de píxeles.

El equipo también es honesto con el límite: seguir las reglas no garantiza un juego bonito. La composición, el tema y el gusto siguen haciendo el trabajo pesado. Pero rompe una regla y el resultado se ve tosco. Es una promesa mucho más estrecha y útil que «la IA hace buen pixel art».

## Las ocho reglas son ocho formas de fallar

La guía va un principio por error común, y por eso se lee como notas de campo y no como un manifiesto.

**Una rejilla.** Elige el lienzo en píxeles de arte antes de dibujar: 320×180 como Celeste, o 640×360, que recomienda la documentación de Godot porque escala en números enteros a pantallas comunes. Después dibuja cada asset para esa rejilla. Mezclar tamaños tiene nombre, mixels, y es la señal más visible.

**Escalado entero, cámara suave.** Amplía una vez, ×2 o ×3, con vecino más cercano. Un ×2,5 hace que unos píxeles ocupen dos píxeles de pantalla y otros tres, así que los contornos engordan y adelgazan al moverse. Para que la cámara sea suave, mueve el mundo en píxeles enteros y aplica la fracción sobrante a escala de pantalla.

**Una paleta.** De 16 a 64 colores, con rampas de cuatro a seis pasos por material. Las buenas rampas giran el tono: sombras hacia azul y violeta, luces hacia amarillo. El valor importa más que el tono: pasa la captura a gris y el héroe y los peligros tienen que seguir separándose. El tramado suaviza las bandas, pero el patrón debe moverse con el mundo o se arrastra.

**Una luz.** Elige una dirección, normalmente arriba a la izquierda, y haz que todos los assets la respeten. Ilumina con grupos planos, no con degradados. Los errores tienen nombre: el sombreado almohada oscurece todos los bordes como si la luz viniera del espectador, el banding alinea los colores en escaleras que delatan la rejilla, y un círculo amarillo semitransparente no es una antorcha.

**Profundidad por capas.** Cielo, montañas lejanas, árboles cercanos, capa jugable, primer plano. Lo lejano es más pálido y lento; la capa jugable lleva el contraste. El error amateur más común es un fondo tan brillante y cargado como las plataformas; además, el primer plano nunca debe tapar algo sobre lo que puedas estar de pie.

**Movimiento en píxeles enteros.** Anima fotograma a fotograma, mantén las poses clave para dar peso y no rotes ni escales sprites por código. Seis a ocho fotogramas bastan para correr. Las partículas bajan por la paleta en vez de desvanecerse con transparencia.

**Arte generado sobre la rejilla.** Los modelos de imagen pintan el aspecto del pixel art sin la rejilla: píxeles de tamaños distintos, cientos de colores casi iguales, bordes blandos. Ajusta cada imagen a su propia densidad, toma un color por celda (el más común, nunca la media), reduce a la paleta y haz la transparencia dura. El aviso es directo: «La IA no tiene ni idea de qué es un píxel».

**Reglas como números.** Cambia adjetivos por un brief: tamaño de lienzo, de tile, altura del personaje, paleta, dirección de luz, contorno, orden de capas, número de fotogramas, fuente. «Pixel art» convoca la idea media del modelo; los números se pueden comprobar.

![Los ocho principios, una pieza cada uno](/showcase/real-pixel-art-principles.jpg)

## Conté los colores

Lo que podía verificar sin cuenta era el recuento de colores, así que recorté los dos paneles del juego y conté valores RGB únicos. El panel «antes» tiene 194.843 colores; el artículo dice 197.000+. El panel «después», a su tamaño nativo de 960×540 —exactamente 320×180 a ×3—, tiene 66. El presupuesto declarado es 64; los dos extra parecen artefactos de exportación en el borde.

Es un detalle pequeño, pero marca la diferencia entre una sensación y una especificación. También explica por qué el «después» se lee como una sola imagen: es una rejilla y una paleta, no un montón de assets que coinciden.

La demo es Knight Kitten y el enlace lleva al workspace de Mopan, que pide cuenta, así que no pude probar el ciclo de caminar ni los controles. En Hacker News sí lo hicieron, y no fueron amables.

## El prompt es el entregable

La parte más reutilizable es el brief que se puede copiar, porque convierte el gusto en restricciones que un agente puede seguir. La versión completa es larga; la estructura es lo que importa:

- Pantalla 640×360, solo escalado entero, el espacio extra muestra más mundo.
- Tiles de suelo de 32×32, héroe de 64 px, todo dibujado a esa escala.
- Una paleta de 32–48 colores, 4–6 por material, oscuros violeta, luces amarillas, ningún otro color.
- Luz desde arriba a la izquierda, manchas planas, sin degradados, sin sombreado almohada, lámparas como dos o tres anillos.
- Contornos más claros en el lado iluminado; ninguno en el fondo.
- Cielo, montañas, bosque, capa del héroe, primer plano escaso; lo lejano más lento y pálido.
- Animación fotograma a fotograma, 6–8 para caminar, sin rotar ni estirar sprites.
- Una sola fuente de píxeles, en múltiplos enteros.
- Evitar: líneas CRT, atardeceres synthwave, lluvia de neón, setas brillantes, contornos negros en todo.

Después hay que cerrar el bucle: haz que el agente mire y mida. Cuenta los colores en pantalla, comprueba que cada píxel de arte mide lo mismo, pasa a gris para probar la legibilidad, recorta la zona más cargada a 1× y ampliada, y dásela a un agente que no haya visto el juego. Una frase de pixelcore merece ser robada: «La primera versión que funciona es un blockout, no el entregable».

## Las skills son el atajo

El artículo no finge que el prompt baste. Señala cinco skills de agente con licencia MIT que se instalan con `npx skills add`: codixel (imagen de referencia a hoja de sprites animada), pixel-art-studio (el agente escribe un script que coloca cada píxel, luego revisa y corrige), pixelcore (pixel art con luz y capas sobre su propio motor WebGL2), aseprite-ai-artist (dibuja dentro de Aseprite) y sprite-stacking (cuatro vistas convertidas en una pila de cortes que gira).

La prueba es Emberwick, una demo de plataformas sin ningún archivo de imagen. Cada píxel lo dibuja el código, en una rejilla de 640×360 con una paleta de 72 colores, y su autor dice que la hizo «con Fable 5.2 y fal MCP en un día». Parece hecha a mano porque el código respeta las reglas, no porque el modelo tuviera suerte.

![Emberwick: sin archivos de imagen, cada píxel dibujado por código](/showcase/real-pixel-art-emberwick.jpg)

## Recepción: la versión corregida también se corrige

La guía viajó. El post chino tiene 63,7 K visitas y unos mil guardados, el inglés se publicó en Hacker News y WaytoAGI lo tradujo y lo publicó en Feishu. En HN alcanzó 242 puntos y 165 comentarios: mucha gente dispuesta a discutir por píxeles.

La crítica es concreta, y por eso sirve. Encontraron subpíxeles en el «después» y un contorno de espada que salta entre uno y dos píxeles; alguien vio que el gatito de la demo cambia la maza de mano a mitad del ciclo de caminar; otro dijo que el texto parece asistido por un LLM porque la cadena «, and» aparece 56 veces. El creador de Pixel Snapper, una de las herramientas citadas, añadió que alinear no basta para material profesional.

La defensa es igual de concreta. Quienes no dibujan dicen que la guía por fin les da algo comprobable; a un comentarista le encantó Knight Kitten y le pidió cien niveles; otro aprendió términos como parallax y valor. El resumen más justo está en el propio hilo: hacer un buen juego de pixel art exige esfuerzo real, con IA o sin ella.

## Veredicto

> **Úsalo como** lista de comprobación antes de que tu agente dibuje nada: una rejilla, escalado entero, una paleta, una luz, capas con profundidad, movimiento en píxeles enteros, arte generado ajustado a la rejilla y un brief hecho de números. No hará que el juego tenga gusto, pero frena lo obviamente descuidado.
>
> **No esperes** que las reglas sobrevivan al contacto con una demo. El «después» del propio artículo todavía tiene una espada temblorosa y un subpíxel perdido, y Hacker News los encontró. Las reglas suben el suelo, no el techo.

El hábito más útil del texto es el último: haz que el agente mire, cuente y compare, y luego mire otra vez. Es también lo único que mejora con cada juego que publicas.
