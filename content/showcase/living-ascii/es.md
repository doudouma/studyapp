---
slug: living-ascii
name: living-ascii
summary: Una foto se convierte en 160.000 briznas al viento y luego en un bucle ASCII sin costura: MIT, three.js y una skill de Claude Code.
category: experiment
tags: [Three.js, GLSL, ASCII, Código abierto, Claude Code]
author: Yusen (yusen-dev)
externalUrl: https://github.com/yusen-dev/living-ascii
publishedAt: 2026-12-12
updatedAt: 2026-12-12
facts:
  - key: author
    value: Yusen (yusen-dev)
  - key: license
    value: MIT · gratis
  - key: strands
    value: 160.000 por fotograma de 1080×1772
    highlight: true
  - key: glyphs
    value: 32 glifos de trazo · 8 ángulos × 4 grosores · celdas de 5×7 px
  - key: loop
    value: 12 s · 30 fps · sin costura por construcción
  - key: render time
    value: ~10 min por bucle de 12 s a 1080 px de ancho
  - key: needs
    value: Node 18+ · navegador con WebGL2 · ffmpeg incluido
  - key: stars
    value: 391 · 13 forks (2026-12-12)
  - key: reach
    value: 220K visitas · 8,2K me gusta en X
sources:
  - title: Yarry en X — publicación de demostración de living-ascii
    url: https://x.com/aiiii498/status/2130876183000883370
    publisher: X
  - title: yusen-dev/living-ascii — código (MIT)
    url: https://github.com/yusen-dev/living-ascii
    publisher: GitHub
  - title: Codrops Discover — living-ascii
    url: https://tympanus.net/codrops/discover/living-ascii/
    publisher: Codrops
cover:
  src: /showcase/living-ascii.jpg
---

## Un clip de 13 segundos que hace algo que los filtros ASCII no hacen

La publicación que se hizo viral empieza con una queja: casi todos los filtros ASCII se limitan a forzar la imagen dentro de una rejilla de caracteres, y al moverse quedan rígidos y se deshacen en ruido. Después muestra la alternativa: una foto reconstruida como unas 160.000 briznas que se mecen, con cada trazo ASCII girando para seguir la brizna que tiene debajo. De lejos parece un campo azotado por el viento; de cerca son caracteres en movimiento.

La afirmación es fácil de comprobar porque el proyecto es MIT y se ejecuta en local. Cloné el repositorio, arranqué el servidor y abrí la muestra por defecto a 1080×1772. El propio indicador de pantalla confirma lo que insinúa el vídeo: 160.000 briznas, viento a 51°, caracteres de cinco por siete píxeles.

Ahí está la idea completa. Casi todas las herramientas de «vídeo ASCII» son un postproceso: muestrean el brillo, eligen un carácter y animan los caracteres. living-ascii anima primero un campo de briznas y después dibuja los caracteres encima. La capa de caracteres no produce el movimiento: se vuelve a derivar de las briznas en cada fotograma.

![La misma hierba en tres pasos: la foto, 160.000 briznas y los glifos de trazo](/showcase/living-ascii-pipeline.jpg)

## Tres pasadas, y la foto elige el viento

1. **Leer la foto como un campo.** La imagen se reduce a 640 px de ancho y se hornea en una textura de cuatro canales: luminancia muy desenfocada (crestas), luminancia poco desenfocada (matas) y un vector de dirección de ángulo duplicado sacado de un tensor de estructura. Las briznas crecen perpendiculares al gradiente de luminancia, así que el grano de la foto se convierte en el grano del campo.
2. **Reconstruirla como briznas.** Unas 160.000 cintas de siete segmentos a 1080×1772, cada una con el color de la zona que cubría en reposo.
3. **Dibujar caracteres encima.** Una segunda pasada registra la orientación de cada brizna por celda de 5×7. La celda elige uno de 32 glifos de trazo (8 ángulos × 4 grosores), ajustados para que cada grosor ilumine el mismo número de píxeles en cualquier ángulo. Sin eso, las briznas horizontales se leerían más oscuras que las diagonales.

El viento por defecto no es una constante: es la dirección dominante de la textura de la foto. Por eso la hierba de la muestra ya se inclina a 51° y la animación la empuja hacia donde la imagen ya apuntaba. La luz funciona igual: un sol gira alrededor de la dirección de luz propia de la imagen, y un valor en grados puede moverlo.

Esa es la diferencia entre una imagen con un filtro y una imagen con una dirección de viento.

## Cómo se ve a escala 1:1 y por qué decide el móvil

Mi primera sorpresa fue que a resolución completa los caracteres apenas se leen. Una celda de 5×7 en un fotograma de 1080 px es una mosquitera: lo que ves es una matriz de puntos con color, no letras. No es un defecto, es la distancia de visionado para la que está diseñado. Reduce el fotograma al ancho de un móvil y los trazos vuelven a fundirse en hierba.

La verificación del propio autor se apoya justo en eso. Toma dos fotogramas separados medio segundo, redúcelos a 360 px de ancho y compara: si el PSNR ronda los 29 dB el balanceo es demasiado sutil; alrededor de 25 dB o menos ya se percibe. Ejecuté esa comprobación con la muestra por defecto y obtuve 20,35 dB, así que el movimiento es inconfundible incluso a un ancho donde no se distingue un solo carácter.

En modo `flow` —las briznas sin la capa de glifos— el mismo fotograma parece fotográfico. Es el mejor argumento de que el trabajo lo hacen las briznas, no el filtro.

![La capa ASCII a 1080 px de ancho, donde cada carácter es una mota de 5×7](/showcase/living-ascii-ascii.jpg)

La muestra por defecto es vertical, 1080×1772, y por eso los fondos publicados son un recorte de escritorio de 3840×2160 y otro de móvil de 1290×2796. Renderiza al tamaño al que lo vas a mostrar: los glifos miden cinco píxeles y ampliarlos devuelve los caracteres a una pasta informe.

## Dónde falla, y se nota

El README es honesto: edificios, caras y texto funcionan peor porque las briznas emborronan los contornos duros. Lo probé con el propio logotipo del proyecto. A 1080×450 generó 40.632 briznas y el resultado falla exactamente como advierte el texto: los contras de las letras se rellenan, los bordes brillan y la línea pequeña de abajo se deshace en un manchón de puntos. La tipografía legible no sobrevive a este proceso.

El segundo límite es el flujo de trabajo, no el shader. No hay aplicación alojada. Arrancas `npm start`, pones una imagen en `input/` y lo controlas todo con parámetros de URL (`img`, `wind`, `light`, `amp`, `density`, `width`, `height`, `focus`, `t`, `export`). Un bucle de 12 segundos a 1080 px tarda unos diez minutos, y la pestaña del navegador tiene que quedarse delante todo el tiempo mientras renderiza fotograma a fotograma y envía PNG a un servidor local que llama a ffmpeg. Es una herramienta que dejas corriendo, no un juguete web.

![El logotipo del proyecto pasado por el proceso: contras rellenos, texto pequeño desaparecido](/showcase/living-ascii-text.jpg)

No hay panel, ni galería de presets, ni forma de previsualizar tu propia imagen sin editar la URL. Dos pull requests de la comunidad —un panel de subida y un arreglo para que las exportaciones no se sobrescriban— seguían sin fusionar al escribir esto.

## El archivo de skill es la documentación real

El archivo más útil del repositorio no es el README, sino `SKILL.md`, que permite a Claude Code hacer todo el trabajo: juzgar si la imagen encaja, ajustar viento y luz, exportar y verificar. Las comprobaciones son concretas: bucle sin costura con `npm run check`, movimiento a tamaño de móvil con PSNR, color comparado por bandas de brillo, ausencia de motas negras.

También incluye una lista de «errores ya resueltos: no los vuelvas a introducir» que se lee como tejido cicatricial de versiones anteriores:

- El MSAA extrapola los varyings un poco fuera de 0–1, `pow()` devuelve NaN y el mipmapping lo extiende en cuadrados negros.
- Cualquier término en movimiento que no se repita un número entero de veces por bucle rompe la costura.
- El ruido que deriva debe usar una función periódica con periodo entero.
- Los trazos deben ajustarse para que cada grosor ilumine el mismo número de píxeles en todos los ángulos.
- Las luces mantienen su saturación y solo viran hacia crema cálido en el extremo superior; blanquearlas pierde el color, saturarlas parece neón.
- Las sombras mantienen trazos finos y un resplandor para leerse como color oscuro, no como negro.

La frase más valiosa del proyecto es la que avisa de no «arreglar» la falta de brillo subiendo la exposición o la saturación de los trazos, porque así fue como versiones anteriores quedaron quemadas y fluorescentes. Es un error concreto, registrado para no repetirlo.

## Recepción: guardado como técnica

La publicación hizo lo que el clip buscaba: unas 220.000 visitas, 8,2K me gusta y 6,2K guardados en dos días. La relación entre guardados y me gusta es lo interesante: la gente guardaba el método, no solo el vídeo. Codrops lo destacó en Discover y el repositorio está en 391 estrellas y 13 forks.

Esa distancia entre visitas y estrellas encaja con su forma: es un renderizador local con un bucle de diez minutos, no una web que se prueba con un clic.

El efecto más revelador es la reutilización posterior. Otro proyecto, paprika3d, distribuye living-ascii como plantilla de skill y añade una pasada ASCII en tiempo real para escenas 3D, lo que sugiere que el método —primero briznas, después glifos— viaja más lejos que la demo.

## Veredicto

> **Úsalo para** hierba, trigo, pelo, pieles, juncos, tinta y pinceladas, agua agitada por el viento: cualquier foto que ya tenga una dirección que el viento pueda seguir. Renderiza al tamaño al que se verá.
>
> **Evítalo para** retratos, edificios, tipografía y capturas de interfaz. El proceso se come los bordes duros por diseño, y ningún ajuste los devuelve.

El coste de entrada es un Node instalado, diez minutos por bucle y una pestaña que no puedes tocar. A cambio obtienes lo que casi ningún filtro ASCII tiene: caracteres pegados a algo que de verdad se mueve.
