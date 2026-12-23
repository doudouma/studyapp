---
slug: sanguo-beyond-fate
name: Sanguo: Beyond Fate
summary: Juego táctico HD-2D de los Tres Reinos hecho en solitario con programación por IA, Godot, Blender y NB3: el orden de cuatro pasos, 149 comprobaciones y dos fallos que detectaron.
category: experiment
tags: [Godot, Blender, NB3, HD-2D, Programación con IA, Juego Indie]
author: AI的岔路口 (WeChat)
externalUrl: https://mp.weixin.qq.com/s/Jaesee7WwbwUm5f_VurUGQ
publishedAt: 2026-12-23
updatedAt: 2026-12-23
facts:
  - key: author
    value: AI的岔路口 · artículo de WeChat
  - key: version
    value: 0.9.8 · jugable del prólogo al capítulo 3
  - key: scale
    value: 70 lugares · 105 calles · 529 fachadas
    highlight: true
  - key: models
    value: NB3 (Nano Banana 3) · programación con IA
  - key: stack
    value: Godot · Blender (scripts Python sin interfaz)
  - key: checks
    value: 132 scripts de juego · 149 scripts de comprobación automática
  - key: performance
    value: 60 fps · 2,640 fotogramas · 95% ≤ 17.1 ms
  - key: platforms
    value: Solo macOS durante el desarrollo · 2560 × 1440
  - key: caveats
    value: Sin build pública · capítulos posteriores sin desarrollar
sources:
  - title: AI的岔路口 — Cómo hice un juego de los Tres Reinos HD-2D con programación por IA
    url: https://mp.weixin.qq.com/s/Jaesee7WwbwUm5f_VurUGQ
    publisher: WeChat
    date: 2026-12-23
cover:
  src: /showcase/sanguo-beyond-fate.jpg
---

## Un build 0.9.8 con 529 fachadas, contado por su único desarrollador

El 23 de diciembre de 2026, la cuenta de WeChat AI的岔路口 publicó un diario de desarrollo en primera persona sobre 《三国·天命之外》 — *Sanguo: Beyond Fate*, título provisional —, un juego táctico HD-2D de los Tres Reinos hecho con programación por IA, Godot, Blender y NB3 (Nano Banana 3). El autor afirma que del prólogo al capítulo 3 se puede jugar de principio a fin, que el build local está en 0.9.8 y que mantiene 60 fps a 2560 × 1440 en 70 lugares, 105 calles peatonales y 529 fachadas de tienda.

El artículo no incluye descarga ni build jugable, solo un vídeo de partida y cinco tarjetas comparativas. Todas las cifras son, por tanto, del propio desarrollador; yo no he podido reproducirlas. Lo comprobable es el razonamiento, que es la parte más escasa.

![Escena nocturna del puente con interfaz de diálogo en inglés: "The shoal is north of here. Cross the river and you're behind the watchtower."](/showcase/sanguo-dialogue.jpg)

## Lo útil no es la lista de herramientas, sino un orden de cuatro pasos

El artículo promete explicar cómo evitar abandonar a medias un juego hecho con programación por IA. Su respuesta no es un modelo ni un prompt, sino el orden en que se hizo el trabajo:

| Paso | El enfoque obvio y por qué falla | Lo que hizo el build 0.9.8 |
| --- | --- | --- |
| 1. Fijar el alcance | La IA amplía funciones sin parar; cambiar después la capa visual rompe la base | Prototipar del prólogo al capítulo 3 en 2D básico dentro de Godot y sustituir solo la capa de presentación al final |
| 2. Producir el arte | Modelar 3D a mano no escala; la generación sin restricciones pierde la escala | Scripts Python de Blender para el pueblo; NB3 viste maniquíes blancos para los personajes pixel |
| 3. Cambiar la cámara | La perspectiva callejera se ve muy bien, pero oculta casillas en táctica | Perspectiva de 29° para explorar; proyección ortográfica de 50° al colocar unidades |
| 4. Evitar regresiones | Más escenas significan más roturas; recorrerlas a mano nunca alcanza | 149 scripts de comprobación por línea de comandos de Godot para bloqueos, oclusión y tiempo de fotograma |

El resto del texto sigue ese orden, porque las herramientas son reemplazables y la secuencia es el criterio que se puede trasladar.

## Paso 1: recortar funciones antes de que la IA recorte el juego por ti

La advertencia de la primera semana es concreta: al empezar apetece añadir política interior, construcción de ciudades y recolección de recursos, y un agente de programación ampliará con gusto cada una de esas ideas. «Si no pones límite, en unos días tendrás un montón de sistemas a medio terminar que se pelean entre sí», dice el artículo (traducido del chino).

Así que el alcance se recortó con dureza: sin política interior, sin construcción, sin recursos, sin gacha. El combate conserva una regla de hierro: **un general ocupa una casilla y el número de tropas es la única barra de vida**. Los soldados rasos nunca actúan solos; encuentros, duelos y batallas se resuelven con el mismo cálculo numérico.

Tan importante es separar reglas de presentación. De 0.1 a 0.8 el juego usó a propósito arte 2D básico dentro de Godot mientras el autor terminaba del prólogo al capítulo 3 el flujo, la ascensión de clases, la propiedad de facciones y la compatibilidad con partidas antiguas, además de 12 pistas originales y sonidos de golpe que cambian según el arma. Cuando 0.9 pasó a escenas 3D con personajes pixel, las reglas y los guardados apenas se movieron: solo se sustituyeron los nodos de presentación.

## Paso 2: scripts de Blender para el pueblo, NB3 para los maniquíes

![Tarjeta comparativa con dos filas de interiores HD-2D en las versiones 0.9.3 y 0.9.8, etiquetadas Inn y Blacksmith](/showcase/sanguo-shop-interiors.jpg)

El autor plantea el problema artístico como una cuenta: modelar a mano escenas 3D y dibujar después animaciones pixel a pixel no cabe en una persona; dejar improvisar a un modelo generativo pierde perspectiva y coherencia de estilo a las diez imágenes. El compromiso es poco glamuroso y repetible.

Todas las escenas del entorno — casas de tejado, puentes de madera y barandillas de ribera, más ocho tipos de interiores como posadas, cuarteles, farmacias y mercados militares — se generan con scripts Python que manejan Blender sin interfaz y exportan GLB para Godot. La altura de los letreros y el paso junto al mostrador están ligados a parámetros: cuando en alguna de las 529 fachadas el tejado queda apretado o el mostrador bloquea el paso, se editan dos parámetros y se relanza un comando de Blender, sin arrastrar vértices a mano. Los scripts también hornearon sombras de contacto en 92 escenas; las sombras de árboles, la luz de faroles y los reflejos del agua quedan en tiempo real en Godot, con una segunda cámara para el reflejo acuático. NB3 completó texturas de madera, piedra y plantas.

Los personajes exigían más control. Los ciclos de caminar generados directamente por imagen salen con escalas inconsistentes y pies deslizantes, así que el proceso parte de un maniquí blanco común y una hoja maestra que fija colores de ropa y accesorios. NB3 ocupa cinco direcciones de frente a espalda en tarjetas de cuatro fotogramas: la primera mitad referencia la hoja maestra y la segunda la primera mitad para contener la deriva entre fotogramas. Las tres direcciones restantes hacia la izquierda se obtienen por espejo y después se revisan por separado el bolso y la mano del arma.

![Hoja de dieciséis fotogramas pixel de NPC en cuatro filas: barrer, servir té, acarrear agua y transportar carga](/showcase/sanguo-npc-actions.jpg)

Un script Python local corta la salida de NB3 en atlas de 1024 × 1024 con celdas de 128 × 128 y el punto del pie fijado en (64, 110). En Godot se dibujan como billboards 3D pixelados orientados a la cámara, con sombra de contacto; el ciclo de caminar usa 8 fotogramas por dirección y la espera alterna 4. El script permite como máximo 1 píxel de calibración de traslación sobre copias y rechaza la hoja que no pasa el control de calidad en lugar de colarla en el proyecto. Los transeúntes recibieron el mismo trato para barrer, servir té, acarrear agua y mover carga.

## Paso 3: el problema no era la proporción del arte, era la cámara

![Comparación lado a lado: exploración con perspectiva de 29° a la izquierda, táctica ortográfica de 50° a la derecha](/showcase/sanguo-camera-split.jpg)

Cuando la escena callejera en miniatura se encontró con la rejilla táctica, surgió el conflicto: con la cámara baja de exploración, los personajes de la fila delantera tapaban las casillas de detrás y no se veían el rango de movimiento ni las zonas de alerta. El autor hizo la cuenta de proyección sobre un lienzo lógico de 1600 × 900 (renderizado a 2560 × 1440): cada columna mide 72–80 píxeles, la lente de 29° deja solo 35–39 píxeles entre filas y los personajes miden unos 70 píxeles de alto, así que una unidad delantera tapa siempre la fila trasera.

El reflejo fácil es aplastar el arte. El autor lo descartó y hizo que la cámara de Godot cambie de proyección según el estado:

1. **Explorar a 29° de perspectiva** (24.5° en conversación), conservando profundidad de calle y poca profundidad de campo. Si una rama o un alero tapa a un personaje, solo se desvanece la porción que cubre el cuerpo.
2. **Colocar unidades en ortográfica de 50°**, sin profundidad de campo y ocultando los tejados que tapan casillas. La separación entre filas pasa a 55–61 píxeles y la altura del personaje baja a unos 50 píxeles: el anillo de facción y la barra de tropas se leen de inmediato.
3. **Duelos cuerpo a cuerpo a 14°**, manteniendo posiciones izquierda/derecha y orden de turno. Se puede acelerar o saltar la animación, pero el mismo cálculo corre detrás, así que el daño y las tropas restantes coinciden exactamente.

## Paso 4: convertir la aceptación en un comando, no en una vuelta por el mapa

Después de 0.9, lo más pesado fue evitar regresiones: arreglar hoy el mostrador de la herrería podía bloquear mañana a un peatón en la esquina siguiente. Recorrer el mapa a mano no daba abasto, así que la aceptación también se automatizó. El proyecto tiene 132 scripts de lógica y 149 scripts de comprobación que se ejecutan desde la línea de comandos de Godot antes de cada build local:

- Un script de calles recorre los 70 lugares y las 529 puertas, buscando entradas bloqueadas y letreros que se salen del marco.
- Un script de peatones simula 10 minutos de caminata — 18,000 pasos — en 78 casos de esquive de esquinas, vigilando personajes atascados.
- Un script de combate hace 7,882 comprobaciones de orientación y contacto para verificar que en el instante del golpe el punto de impacto cae a la vez sobre píxeles no transparentes de ambos personajes, y de paso cubre 3,000 comprobaciones de audio.
- Scripts de cámara fija capturan build viejo y nuevo en paralelo, así que una columna torcida no se esconde.

![Tarjeta comparativa del pueblo en 0.9.3 y 0.9.8 con notas sobre el pavimento mojado y la altura de las casas](/showcase/sanguo-town-comparison.jpg)

Dos fallos reales salieron de este sistema, y sus números son la parte más convincente del artículo:

- **El plano del puente.** En una segunda visita a un puente, la cámara se metió en la copa de los árboles de la orilla y las hojas de sauce taparon casi toda la pantalla. Tras ajustar la cámara y corregir la regla de ocultación de la barandilla, se muestrearon 94 fotogramas de cada build: el pico de píxeles verde brillante sobre el cuadro de diálogo bajó de 78.13% a 0.58%.
- **El tirón del primer polvo.** En un mercado de carros, el fotograma en que el personaje da el primer paso y levanta polvo subió a 111 ms frente a los 17 ms habituales. Los registros mostraron que el material se creaba de forma perezosa al aparecer la partícula. Se hizo que ambos grupos de partículas compartieran un material de luz y se precargaran al entrar en la escena. En cuatro tandas de render real con 2,640 fotogramas en total, la media sostuvo 60 fps, el 95% de los fotogramas quedó en 17.1 ms o menos y el más lento no pasó de 32.5 ms.

## Lo que 0.9.8 todavía no demuestra

- **No es un juego terminado ni vendible.** Lo jugable va del prólogo al capítulo 3; los capítulos posteriores no están desarrollados. El autor reconoce que 0.9.8 aún está lejos de ser un producto.
- **Solo Mac.** Las pruebas se hicieron en un Mac a 2560 × 1440; el soporte multiplataforma y la publicación quedan para más adelante.
- **La reutilización se nota de cerca.** Cajas lejanas, montones de heno y algunos movimientos de oficiales corrientes aún delatan su origen compartido, según el propio autor.
- **Las cifras son autoinformadas.** El artículo no ofrece build jugable, repositorio ni descarga, así que los 60 fps, el paso de 78.13% a 0.58% y los 17.1 ms no se pueden verificar de forma independiente. Tampoco se detallan versiones de modelo ni costes; NB3 solo se identifica como Nano Banana 3.
- **Las herramientas ahorraron el andamiaje, no el criterio.** La conclusión del autor es mesurada: Godot y Blender con NB3 y programación por IA bajan el umbral inicial para código, escenas y personajes, pero solo eliminan el trabajo de montar el andamiaje. Para que el resultado aguante una mirada de cerca sigue haciendo falta recortar alcance pronto y escribir especificaciones de arte y comprobaciones de aceptación en scripts.

## Lo que copiaría y lo que seguiría cuestionando

Tres movimientos son claramente reutilizables. Primero, probar el bucle completo en la representación más simple antes de mejorar la capa visual. Segundo, construir el entorno con scripts paramétricos y filtrar los personajes con un script de control de calidad en vez de arreglar hojas defectuosas a mano. Tercero, tratar la proyección de cámara y el presupuesto de fotograma como estados con comprobaciones de regresión, no como un pulido final.

Seguiría escéptico en tres puntos. Un conjunto de 149 scripts es otro código que mantener, y ejecutar una caminata simulada de 10 minutos antes de cada build local tiene su coste de iteración; el artículo no dice cuánto tarda la batería completa. Un mapa de 70 lugares, 105 calles y 529 fachadas ya es una superficie enorme para una persona, y los capítulos futuros pondrán a prueba si el orden «primero 2D básico» aguanta esa escala. Además, el proceso de maniquíes con NB3 está ajustado al comportamiento de NB3: un cambio de modelo podría romper las suposiciones de las hojas maestras. Y sobre todo: los criterios de aceptación prueban que el juego no se rompe, no que sea divertido. Sin demo pública, la sensación de combate, el ritmo y el equilibrio siguen sin verificar.

> **Recomendación principal**
> Copia el orden, no la pila de herramientas: termina reglas y guardados sobre la presentación más barata que funcione, haz que la cámara cambie según el estado del juego y escribe las comprobaciones de aceptación antes de que crezca el mapa. La disciplina del autor — recortar funciones pronto y negarse a retocar a mano activos generados defectuosos — es lo que evitó que un proyecto de 529 fachadas se derrumbara bajo sus propios cambios.
>
> **Míralo si...** eres desarrollador en solitario con Godot, Blender y programación por IA y tu proyecto no deja de crecer. Espera a una build pública antes de tomar 0.9.8 como prueba de tacto, equilibrio o acabado; la evidencia real del artículo es el proceso, y esa parte merece tomarse en serio.
