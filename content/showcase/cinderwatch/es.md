---
summary: "Un tower defense 3D de un solo archivo con piloto automático real: en 30 minutos sin tocar nada cayó dos veces, reinició y aun así llegó a la quinta tierra, con todos los modelos, texturas, sonidos y reglas dentro de un HTML de 1,11 MB."
tags: [Archivo único, Tower defense, Three.js, Claude Fable 5.2, Arte procedural]
facts:
  - key: author
    value: Kevin Ngo (@kevin_t_ngo)
  - key: autopilot
    value: 30 min sin tocar nada · 2 derrotas · tierra 5, oleada 23
    highlight: true
  - key: size
    value: Un index.html de 1,11 MB (691 KB son three.js r170)
  - key: content
    value: 4 torres × 3 niveles · 20 monstruos · 5 tierras · un jefe cada 5 oleadas
  - key: commander
    value: Comandante IA integrado; toma el mando o devuélvelo cuando quieras
  - key: stack
    value: JS nativo · three.js · modelos, texturas y audio procedurales · sin archivos externos
  - key: license
    value: MIT
---

## Treinta minutos con el comandante al mando

Abrí una semilla fija (`#seed=4`), dejé el mando en manos de la IA y usé el propio parámetro de avance rápido del juego para llevar la partida treinta minutos hacia delante. El resultado es más interesante que una demo de «la IA es invencible»: muere.

| Métrica | Resultado |
| --- | --- |
| Tiempo sin tocar nada | 30 minutos |
| Derrotas y reinicios | 2 |
| Al terminar | Tierra 5, oleada global 23, 20 vidas |
| Bajas totales | 1.622 |

Un detalle importa al leer la tabla: cada nueva tierra reinicia las vidas y el oro (300 + 80 × índice de tierra) y sube los multiplicadores de recompensa y daño. Un reinicio no castiga volviendo a la oleada uno; es una economía nueva en otro mapa. El comandante no aguanta treinta minutos con una sola vida; murió dos veces y, en el último reinicio, volvió a llegar a la quinta tierra.

Lo que hace funcionar al piloto automático es también la decisión de producto más inteligente del archivo: el «comandante IA» no es una llamada a un modelo. Es código heurístico local. El juego se abre desde `file://` sin red, nunca espera a una API y corre a 3× sin gastar un token. Aquí «IA» describe una función, no una factura de inferencia.

También comete errores: se le escapan enemigos, cae antes de la quinta tierra y reinicia con las mismas reglas. Eso lo convierte en una base a la que puedes superar, no en un piloto que te termina el juego.

El traspaso de mando es igual de literal. El primer clic en una plataforma te pone al mando y el comandante deja de tocar nada; pulsa `C` o haz clic en su placa para devolvérselo. Mientras mandas tú, la IA no corrige tus errores a escondidas.

## La estética: baja resolución como estilo, no como disculpa

Cinderwatch dibuja la escena 3D a la mitad de resolución y luego apila un tramado ordenado, un desenfoque tilt-shift con profundidad, viñeta y grano de película. El resultado parece un diorama en miniatura iluminado, no un juego de navegador. La luz es la protagonista: la baliza, un brasero en cada torre, flechas en llamas, fogonazos de cañón, cadenas de rayos y sombras en movimiento.

El mejor momento no es el combate. Cuando cae un jefe, la losa que llevas defendiendo se rompe en bloques flotantes y un nuevo campo de batalla se ensambla desde la oscuridad, con otra ruta y otra paleta. Convierte la transición de nivel en la recompensa.

![El campo de batalla se rompe tras un jefe y un nuevo paso se ensambla desde la oscuridad](/showcase/cinderwatch-crumble.jpg)

Le siguen cinco tierras: Ashen Pass, Frostfall, Mirefen, Emberscar y Duskmesa.

![Frostfall, Mirefen, Emberscar y Duskmesa, un panel para cada una](/showcase/cinderwatch-biomes.jpg)

El precio de esa estética es la legibilidad. El fuego es casi siempre lo más brillante de la pantalla, las unidades son pequeñas y el tramado con las sombras móviles puede tragarse el camino en una oleada cargada. El HUD se lee bien —píxeles amarillos sobre negro—, pero vive en las esquinas: el primer minuto se va en encontrar el reloj de oleada y la placa del comandante. Las plataformas iluminadas ayudan, pero el juego te pide mirar alrededor antes de pedirte una decisión.

## Lo que el autor hizo bien: un archivo es un formato de entrega, no un código base

El dato más útil del repositorio no es el 1,11 MB. Es la estructura del código. `index.html` se construye a partir de diecinueve archivos (`00-util.js` a `90-main.js`) más three.js r170 incrustado, y `tools/build.py` los concatena. De 1,11 MB, 691 KB son la biblioteca y unos 400 KB son el juego. «Un solo archivo» es lo que descarga el jugador, no cómo se mantiene el proyecto.

El historial de commits cuenta lo mismo. El primero llega a las 06:18; el último, a las 15:20 del mismo día. Diez commits en nueve horas. Los mensajes son concretos: mantener nítida la zona de juego y calmar el agua; añadir cinco biomas y arreglar la cascada; añadir quince tipos de enemigo y cuatro jefes; hacer el juego táctil; hacer visibles las plataformas vacías; recortar el coste de sombras y desenfoque por fotograma; hacer que los voladores sigan el camino y reajustar la dificultad. La primera generación no es el producto. Las nueve pasadas siguientes sí.

Hay tres decisiones más que merece la pena copiar:

* **Cero archivos de recursos.** Cada modelo, textura y sonido se genera por código. Nada da 404, nada necesita CORS y el archivo se abre sin conexión. La restricción se convierte en dirección de arte.
* **Un comandante que comparte la API del jugador.** El piloto automático construye y mejora con las mismas funciones que la interfaz, así que no puede hacer trampas ni necesita una simulación aparte.
* **Herramientas para ver y repetir.** El repositorio incluye un driver de Chrome headless (`wait`, `shot`, `eval`, `click`, `move`, `key`, además de emulación de móvil) y un grabador a 1/60 s fijo ligado a una semilla. Los parámetros de URL (`seed`, `biome`, `level`, `k`, `ff`, `fps`, `nodof`, `noopt`, `manual`) hacen que una partida sea reproducible. Es la diferencia entre «quedaba bien cuando lo probé» y poder iterar.

## Donde le pondría pegas

**El comandante tiene techo, pero el juego no lo convierte en objetivo.** Murió dos veces y llegó a la oleada 23 en media hora. Es un rival listo; sin embargo, el HUD solo recuerda tu mejor oleada. No hay marca de «supera al comandante», ni registro de qué tierras has superado, ni semilla diaria. El gancho existe; la capa meta no.

**Al tomar el mando, el tablero sigue ocultando información.** El fuego, el tramado y las unidades pequeñas mantienen la ruta cargada; a mitad de oleada cuesta ver qué torre cubre qué tramo. La vista de alcance ayuda, pero no hay una señal de «este es el que va a escapar». Quien juega por primera vez aprende a base de prueba.

**Lo de móvil sigue sin demostrarse.** El README es honesto: lo táctil se probó en la emulación de móvil de Chrome, no en teléfonos reales, y el mando nunca se probó en hardware. El zoom con pellizco, las pulsaciones largas, las áreas seguras y el primer parseo de 1,11 MB en un Android modesto son justo las cosas que un emulador no resuelve.

## Quién debería abrirlo

* **Quien publica cosas en un solo archivo**: lee `tools/build.py`, la cadena de postproceso y el grabador antes de hacer la captura bonita.
* **Quien añade un «modo demo» a un producto**: es un ejemplo limpio de piloto automático real, local y sin coste por uso.
* **Quien aprende three.js**: geometría procedural, postproceso con tramado y un bucle determinista por semilla en un repositorio MIT legible.
* **Quien solo quiere jugar un rato**: los tres primeros minutos merecen mucho la pena.
* **Quien busca progresión a largo plazo**: espera a los retos diarios o a una tabla de puntuación.

## Veredicto

> **En una línea**
> Cinderwatch convierte el «archivo único» de truco en estrategia de distribución: la complejidad se queda en el código y al jugador le queda un doble clic.

> **Lo que le falta**
> La estética y el piloto automático son ganchos fuertes; el juego a largo plazo no ha llegado al mismo nivel. El comandante da una base que superar, pero el juego nunca la plantea como rivalidad: tomar el mando sigue siendo opcional, no urgente.

## Recepción

El tuit del autor reunió 1.811 me gusta y unas 93.500 visualizaciones; la recomendación china de CF长风 sumó 547 me gusta y 44 respuestas. GitHub llegó a 100 estrellas y 27 forks en un día, con licencia MIT. fablelist lo colocó en el puesto 13 de 116 juegos por me gusta; VibeGamer indica una sesión media de tres minutos. Esa media choca con un piloto automático de 30 minutos: el juego puede mantener la pantalla mucho más tiempo del que duran la mayoría de las sesiones.

Las respuestas son casi todas variantes de «increíble, ahora dame catorce de esos» (dan build) o «looks great!» (Silicon Jungle). Casi todo el mundo habla del formato y de la estética. Casi nadie habla de qué haces al tercer día. Eso es a la vez el logro y el siguiente problema.
