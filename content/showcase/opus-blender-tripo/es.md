---
summary: "La guía de Kensei en 15 pasos para modelos 3D listos para juego: props por código, personajes con Tripo o GPU local, rigging gratis."
tags: [Claude Opus 5.5, Blender, Tripo, Desarrollo de juegos, Flujo gratis, Tutorial]
facts:
  - key: author
    value: Kensei · @0xKense1
  - key: stack
    value: Claude Code · Opus 5.5 · Blender · Tripo / Hunyuan3D 2.0
  - key: cost per character
    value: $0.60 · una vista múltiple de Tripo, 60 créditos
    highlight: true
  - key: free legs
    value: Props en Python · rig, pesos, clips y exportación en Blender
  - key: local GPU run
    value: ~4 min por personaje · tarjeta de 8 GB
  - key: tri budgets
    value: 40k héroe · 3k multitud · 20k límite de Roblox por mesh
  - key: proof
    value: Boat Kid — 24 huesos + 2 de tela · 5 clips · IK de manos en los remos
  - key: reception
    value: 586K visitas · 3.032 guardados en tres semanas
---

## La afirmación

El 6 de noviembre de 2026, Kensei —un "context engineer" autodeclarado con unos 2.200 seguidores— publicó un artículo de 15 pasos con una frase hecha para iniciar una discusión:

> Los que te dicen que el 3D es difícil son los mismos que te venden el curso. Yo lo hice gratis.

El flujo que hay detrás del eslogan es bastante más estrecho. Divide cada objeto según cómo lo harías a mano: "Usa código para todo lo que podrías medir con una regla y un generador para todo lo que tendrías que esculpir". Cajas, armas, casas, vehículos y manzanas enteras de ciudad se escriben en Python y los construye Blender. Los personajes y criaturas salen de un generador imagen-a-3D —Tripo si pagas por modelo, Hunyuan3D 2.0 si tienes GPU— y después pasan el resto de su vida dentro de Blender: limpieza, esqueleto, pesos, clips, exportación.

También es honesto con el límite: "Opus es malo copiando una forma orgánica de una imagen: un personaje construido con código sale como un robot de juguete".

## Lo que realmente publicó

Esto no es una carpeta de cubos de prueba. Las imágenes del artículo —con la leyenda "replayed from the real files", reproducidas desde los archivos reales— incluyen a una niña con abrigo (Boat Kid), a un pistolero de ladrillo sobre una moto (Shade), a una exploradora de 70.000 triángulos (MILA), a un mafioso, a un avión de combate de juguete, a dos gatos y a una manzana entera de personajes secundarios.

El recibo más limpio es Boat Kid: una sola generación multivista de Tripo por $0.60, limpiada y decimada a 40.000 caras, 24 huesos más 2 huesos de tela, 5 clips escritos como código, remando en Unity con IK de manos en los remos.

Shade usó 3 vistas y 60 créditos: 39.306 triángulos, 24 huesos, 16 clips. Los personajes de la ciudad no costaron nada: 15 modelos en una GPU de portátil de 8 GB, 40.000 triángulos cada uno, más una copia de 3.000 triángulos para multitudes. Hizo las copias ligeras porque 238 modelos completos en pantalla bajaban a 9 fps.

![Boat Kid: la hoja de concepto, el modelo de tres vistas de Tripo y el personaje en el juego](/showcase/opus-blender-tripo-boat-kid.jpg)

## Las dos preguntas que no dejaban de llegarle

Buena parte de la guía existe para responder dos preguntas de los lectores, y las dos tienen la misma raíz: una herramienta que puede mirar una imagen pero no puede medirla.

- **¿Por qué los props hechos a partir de una hoja de IA salen como cajas flotantes?** Porque la hoja está en perspectiva, con sombras, y sus vistas se contradicen: un bípode plegado en una vista y abierto en otra. Claude ve la imagen pero no la mide, así que adivina coordenadas y las piezas no encajan. La solución es aburrida: pedir vistas ortográficas planas, separar la hoja multivista en archivos y escribir las dimensiones antes de que exista geometría. "Un número equivocado aquí cuesta una línea", escribe. "Después de modelar, cuesta rehacerlo".
- **¿Por qué se estira la ropa cuando el personaje se mueve?** Porque el generador entrega una sola cáscara fusionada: el abrigo está soldado a las piernas y las mangas a las manos. Los pesos automáticos no distinguen tela de cuerpo, así que un brazo levantado arrastra el abrigo y el pecho. La solución no es un auto-rig mejor, sino dividir la cáscara en partes etiquetadas y asignar pesos con reglas.

Eso es lo útil del artículo: los fallos son el temario, no un añadido. Hay una sección final de síntomas —una segunda cara en la nuca, una cola extra, botas mirando hacia atrás, discos blancos por normales de longitud cero— y cada uno vuelve al paso que lo evita.

## Tres rutas, un solo pipeline

No finge que haya una herramienta mágica. La ruta depende del objeto y del presupuesto:

| Ruta | Para qué sirve | Coste | Dónde falla |
| --- | --- | --- | --- |
| Python en Blender | props, edificios, vehículos, muebles | $0 por modelo | las formas orgánicas salen como robots de juguete |
| GPU local (Hunyuan3D 2.0) | personajes y criaturas desde una hoja | $0, pero necesita GPU | las versiones de 8 GB suavizan caras y fusionan manos; tope de 40k caras; la licencia excluye la UE, el Reino Unido y Corea del Sur |
| API de Tripo (multivista) | personajes y criaturas con textura | $0.20–$0.60 por modelo | un gato detallado volvió con 1.974.649 triángulos y aun así necesitó limpieza |

Los pasos 08 a 15 —limpiar, dividir, articulaciones, pesos, pruebas de pose, clips, exportar— son iguales en las tres rutas y gratis en Blender. Ese es el argumento real del texto: el generador es la partida más pequeña de la factura, y la parte que todos dicen que es difícil, el rigging, es la que ahora puedes escribir como reglas.

![Tres rutas de entrada, un solo pipeline de salida: el mapa del artículo](/showcase/opus-blender-tripo-map.jpg)

## Las reglas de pesos que arreglan la manga

La página a la que otro creador manda explícitamente a sus lectores es la de los pesos. La secuencia es lo bastante concreta para copiarla:

1. Divide la cáscara fusionada en partes antes de que exista ningún hueso.
2. Etiqueta las partes por posición además de por color. Un parche oscuro del abrigo etiquetado como "bufanda" sigue a la bufanda y deja un agujero en la espalda.
3. Coloca las articulaciones sobre una rejilla que puedas leer. Un hombro 3 cm más alto estira toda la manga.
4. Usa los nombres de hueso de Mixamo (Hips, Spine, LeftArm…) para que el importador Humanoid de Unity mapee el rig solo. Los animales llevan sus propias articulaciones y se importan como Generic.
5. Nunca suavices pesos entre dos partes etiquetadas. El suavizado filtra el hueso de la mano dentro del abrigo y saca una púa. Suaviza solo alrededor de hombros, codos y rodillas, dentro de una misma parte.
6. Fusiona vértices antes de asignar pesos. Los vértices duplicados de la costura reciben pesos distintos y se abren al moverse.

También publica el fallo de su propio sistema. En este personaje, las reglas arreglaron la ropa pero empeoraron el giro de cabeza y el paso: el cuello, con peso en el pecho, toca la cabeza, y el peso de la cadera baja por los muslos. El paso 12 es una prueba de pose donde esas costuras se corrigen vértice a vértice. "Una pose que se ve mal sigue necesitando tus ojos", escribe.

![Pesos automáticos a la izquierda, pesos por reglas a la derecha](/showcase/opus-blender-tripo-weights.jpg)

## Las cuentas: cuatro minutos, cuarenta mil triángulos, sesenta centavos

Los precios son desarmantemente concretos:

- Tripo vende 1 crédito por $0.01. Un modelo multivista cuesta 20–30 créditos como geometría pelada, más 10–30 de textura. Con textura detallada, calcula unos 60 créditos: $0.60. Las tareas fallidas o canceladas no se cobran.
- Tripo también vende retopología (10–40 créditos) y auto-rig (25 créditos). Los pasos 08 a 12 hacen ambas cosas en Blender gratis, y ahí está el grueso del ahorro.
- En una tarjeta de portátil de 8 GB, Hunyuan3D 2.0 tardó unos 4 minutos por modelo. La especificación oficial pide 16 GB de memoria de vídeo; la versión portátil cambia detalle por caber en la tarjeta pequeña.
- Los presupuestos de triángulos son los que los motores aplican de verdad: 20.000 por mesh en Roblox, 40.000–70.000 para un héroe de Unity, 3.000 para multitudes.

La comparación de los gatos es la imagen más clara del intercambio: el mismo animal tiene 40.000 triángulos desde la GPU local y 1.974.649 desde la vista múltiple detallada de Tripo. Ninguno está mal. Uno es un asset de juego; el otro es un escaneo del que todavía hay que sacar un asset de juego.

![El mismo gato, dos rutas: 40.000 triángulos en una GPU de 8 GB, 1.974.649 desde Tripo](/showcase/opus-blender-tripo-cat.jpg)

## Lo que hicieron los lectores con él

El artículo no es un golpe viral; es una entrada para guardar y usar luego. En tres semanas acumuló 586.862 visitas, 1.140 me gusta y 3.032 guardados, con 118 reposts, 14 citas y 14 respuestas. La relación guardados/me gusta, de unas 2,7 a 1, lo delata: la gente lo archivaba para ejecutarlo, no para aplaudirlo.

Los seguimientos se leen como un diario de trabajo, no como una vuelta de la victoria. Un día después publicó una sola generación de Tripo limpiada y con rig en Blender (23.930 visitas). Dos días más tarde pasó el mismo personaje por Fable 5.2 y Opus 5.5 y publicó ambas facturas: Fable tardó 36 minutos, 25 huesos y 2 clips por unos $61; Opus tardó 21 minutos, 25 huesos y 8 clips por unos $28. Su consejo de esa prueba es la frase más copiable del hilo: "haz que compruebe su propio trabajo con números: agarre a menos de 1 cm de la palma, exactamente 2 ojos en la textura, estiramiento de capa por debajo de 3x".

La evaluación de terceros más fuerte vino de otro creador. El 27 de noviembre, RhinoX publicó un curso completo de 3D (36.173 visitas) y, justo en el paso donde los personajes generados suelen romperse, mandó a sus lectores con Kensei: "Que la ropa se estire cuando se mueve un brazo es el problema más común de los personajes generados. La solución son reglas de pesos por parte del cuerpo, y @0xKense1 lo explica paso a paso".

La actualización del propio Kensei del 27 de noviembre es la más práctica: el mismo pipeline reconstruido con repos gratuitos —rembg para quitar el fondo, el SDK de Python de Tripo, Blender MCP, Expy Kit para una jerarquía de huesos lista para el juego, retargeting y Wiggle 2 para la tela, render por CLI y las herramientas de Blender de Epic para Unreal—, más "13 repos gratis" y el prompt de Claude Code en los comentarios.

## Dónde sigue rompiéndose

- **No es un solo clic.** Necesitas un plan de Claude de pago, Claude Code, Blender y una API key o una GPU. Cada paso se guarda como un archivo `.py` para poder repetirlo, así que mantienes un pequeño pipeline en vez de pulsar un botón.
- **La malla generada no tiene geometría de sobra.** Los giros grandes de hombro rompen la axila; él recomienda mantenerlos cerca de la pose de reposo. La ropa, el cuello y la cadera todavía necesitan trabajo manual de costuras después de las reglas.
- **La ruta local tiene frontera de licencia.** La licencia de Hunyuan3D 2.0 excluye la UE, el Reino Unido y Corea del Sur. Para trabajo comercial en esos mercados, esa ruta queda fuera.
- **Las generaciones de pago castigan las malas entradas.** Una vista en la ranura equivocada puede darle al personaje una segunda cara en la nuca; eso es un rehacer pagado. Revisa las vistas antes de enviarlas.
- **Los límites del motor no son sugerencias.** Roblox limita un mesh a 20.000 triángulos y cuatro huesos por vértice; 1024 px es el tamaño de textura seguro; las mallas con rig deben exportarse con Apply Transform desactivado porque la propia documentación de Blender lo marca como roto con armaduras.
- **Los $0.60 son solo generación.** No incluyen el plan de Claude, tu tiempo ni la limpieza que hace usable la malla. Los props sí son gratis por modelo; los personajes son baratos, no gratis.

## Veredicto

> **Recomendación principal**
>
> Léelo como un manual de campo, no como una promesa. Si necesitas props, edificios o vehículos, la ruta de Python es el flujo 3D gratuito más fiable publicado hasta ahora. Si necesitas personajes, reserva $0.60 y una tarde para el primero: el dinero es trivial, el trabajo real son los pesos.

Si solo copias seis cosas:

1. Pide vistas ortográficas antes que cualquier otra cosa.
2. Escribe las dimensiones y compruébalas tú.
3. Una parte por prompt, en una sesión nueva.
4. Pon las reglas que no cambian en `CLAUDE.md`, no en cada prompt.
5. Divide y etiqueta la cáscara antes de hacer el rig; nunca suavices pesos entre partes.
6. Haz que el modelo se verifique con números y, aun así, mira el render.
