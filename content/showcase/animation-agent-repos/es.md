---
slug: animation-agent-repos
name: 14 Repos That Make Your AI Agent Better at Animation
summary: "14 repos de animación para agentes de código: skills, motion web, Lottie, vídeo por código, canvas interactivo y exportación GIF."
category: resource
tags: [Animación, Agentes de IA, Código abierto, Diseño de movimiento, Vídeo]
publishedAt: 2026-12-19
updatedAt: 2026-12-19
facts:
  - key: repos
    value: 14 repositorios · 5 capas
  - key: stars
    value: ~258,8 K estrellas combinadas (2026-12-19)
    highlight: true
  - key: agent-ready
    value: 3 con skills o MCP · Remotion Skills · Motion · affectUI
  - key: licenses
    value: 13 MIT · remotion-dev/skills no tiene archivo LICENSE
  - key: languages
    value: TypeScript · JavaScript · Python
  - key: outputs
    value: Motion web · Lottie JSON · vídeo MP4 · canvas 2D · GIF
  - key: snapshot
    value: API de GitHub · 2026-12-19
sources:
  - title: flohoeller/affectui — UI para agentes de IA (MIT)
    url: https://github.com/flohoeller/affectui
    publisher: GitHub
  - title: remotion-dev/skills — Remotion Agent Skills
    url: https://github.com/remotion-dev/skills
    publisher: GitHub
  - title: motiondivision/motion — librería de animación Motion (MIT)
    url: https://github.com/motiondivision/motion
    publisher: GitHub
  - title: airbnb/lottie-web — animaciones de After Effects en la web (MIT)
    url: https://github.com/airbnb/lottie-web
    publisher: GitHub
  - title: juliangarnier/anime — motor de animación JavaScript (MIT)
    url: https://github.com/juliangarnier/anime
    publisher: GitHub
  - title: motion-canvas/motion-canvas — motion graphics por código (MIT)
    url: https://github.com/motion-canvas/motion-canvas
    publisher: GitHub
  - title: ManimCommunity/manim — motor de animación matemática en Python (MIT)
    url: https://github.com/ManimCommunity/manim
    publisher: GitHub
  - title: jonobr1/two.js — API de dibujo 2D independiente del renderizador (MIT)
    url: https://github.com/jonobr1/two.js
    publisher: GitHub
  - title: konvajs/konva — grafo de escena 2D sobre canvas (MIT)
    url: https://github.com/konvajs/konva
    publisher: GitHub
  - title: CreateJS/TweenJS — librería de interpolación JavaScript (MIT)
    url: https://github.com/CreateJS/TweenJS
    publisher: GitHub
  - title: lume/lume — elementos HTML 3D impulsados por GPU (MIT)
    url: https://github.com/lume/lume
    publisher: GitHub
  - title: mattdesl/gifenc — codificación GIF rápida en JavaScript (MIT)
    url: https://github.com/mattdesl/gifenc
    publisher: GitHub
  - title: jeremyckahn/shifty — motor de interpolación en TypeScript (MIT)
    url: https://github.com/jeremyckahn/shifty
    publisher: GitHub
  - title: franciscop/ola — interpolación suave de números (MIT)
    url: https://github.com/franciscop/ola
    publisher: GitHub
cover:
  src: /showcase/animation-agent-repos.jpg
---

## 14 repos, cinco trabajos distintos

"Haz que tu agente de IA sea mejor animando" es una buena lista de compras, no un stack único. Los 14 repositorios caen en cinco capas distintas: skills para dar documentación actual al modelo, motores de motion web, reproductores de archivos de diseñador, herramientas de vídeo renderizado por código, frameworks de canvas interactivo y utilidades pequeñas de interpolación o exportación. Meterlos todos en una misma sesión de agente suele añadir más ruido que capacidad.

Primero ordénalos por lo que tienes que entregar. Si la tarea es una landing en React, un JSON de Lottie del diseñador, un MP4 renderizado o un canvas editable, la lista corta es diferente cada vez.

![Mapa de casos de uso: cinco tipos de salida y los repos que encajan con cada uno](/showcase/animation-agent-repos-map.jpg)

| Si la salida es | Empieza por | Añade si hace falta |
| --- | --- | --- |
| UI web o motion en React | Motion, Anime.js | affectUI para piezas de interfaz de agentes |
| Archivos de animación de diseñador | Lottie-web | Anime.js para microinteracciones solo de código |
| Vídeo programático | Remotion Skills, Motion Canvas, Manim | gifenc para un preview animado ligero |
| Canvas 2D interactivo | Konva, Two.js | Lume para HTML 3D declarativo |
| Timing propio o exportación | Shifty, Ola, TweenJS, gifenc | — |

## Primero, dale al agente la documentación actual

Tres de los 14 no son motores de animación. Son la interfaz entre el agente y un motor existente, y son lo más "nativo para agentes" de la lista.

### remotion-dev/skills — el manual oficial de Remotion (9,8 K estrellas)

Colección de Agent Skills mantenida por Remotion con buenas prácticas para proyectos de vídeo en React: `/remotion-create`, `/remotion-markup`, `/remotion-studio`, `/remotion-render`, `/remotion-maps`, `/remotion-elements`, `/remotion-captions`, `/remotion-saas`, `/remotion-interactivity`, `/remotion-docs`, `/remotion-license`, `/remotion-upgrade` y `/remotion-multimedia`. Se instala con `npx remotion skills add` dentro de un proyecto Remotion, o con `npx skills add remotion-dev/skills` / `gh skill install remotion-dev/skills` fuera de él.

- **Escenarios ideales:** vídeos promocionales, clips sociales con subtítulos, mapas y rutas animadas, composiciones editables y funciones de vídeo dentro de un SaaS.
- **Ojo:** este repositorio no tiene archivo LICENSE propio. Remotion tiene sus propias condiciones de licencia, así que revísalas antes de un uso comercial.

### motiondivision/motion — motion web de producción con skill oficial (37,0 K estrellas)

Motion (antes Framer Motion) es la librería de animación más habitual en React, JavaScript y Vue. Su parte para agentes está muy completa: `npx motion-ai` instala el skill `/motion` (MIT) y configura los servidores MCP de Motion para Claude Code, Cursor, OpenCode, Gemini CLI y Copilot. El MCP `https://mcp.motion.dev` busca documentación y ejemplos actuales; `motion.dev/llms.txt` indexa todas las páginas de docs.

- **Escenarios ideales:** interfaces React/Vue, gestos, transiciones de layout, efectos ligados al scroll, muelles y coreografías de página.
- **Ojo:** Motion+ (de pago) añade más ejemplos, APIs premium y funciones de Motion Studio para el agente. La librería en sí es MIT.

### flohoeller/affectui — UI de agentes y componentes con movimiento (1,9 K estrellas)

affectUI ofrece componentes React para los dos lados de un producto de IA: piezas específicas de agente como Agent Tree, Tool Call Card, Trace Waterfall y Decision Inbox, además de inputs, menús, gráficos, pantallas, ilustraciones y motion. Cada componente es un solo `.tsx` con los estilos incluidos: no requiere Tailwind, configuración CSS ni librería de animación. Se instala con la CLI de shadcn o se deja añadir a Claude Code, Cursor o Codex mediante el servidor MCP. El README indica 75 piezas gratuitas y componentes Pro fuera del repositorio.

- **Escenarios ideales:** montar rápido un panel, chat u observabilidad para agentes de IA; añadir ilustraciones y movimiento ya hechos a una app React sin cablear un stack de animación.
- **Ojo:** es primero un kit de UI de aplicación, nunca un motor de animación. GitHub lo asocia a animación porque incluye componentes de movimiento e ilustraciones.

## Motion web: Motion, Anime.js, Lottie-web

Los tres resuelven problemas distintos. El error más fácil es elegir por número de estrellas.

### Motion — pensado para React, con gestos y layout (MIT)

El motor híbrido de Motion combina JavaScript con APIs nativas del navegador para animación acelerada por GPU, con soporte de primera clase para gestos, muelles, transiciones de layout, efectos de scroll y timelines. Tiene más de 450 ejemplos oficiales.

- **Escenarios ideales:** interfaces React/Vue donde botones, tarjetas, modales, listas y rutas deben sentirse vivos; componentes con mucha interacción; equipos que quieren una librería TypeScript bien mantenida.

### Anime.js — una API para CSS, SVG, Canvas y WebGL (76,2 K estrellas)

Es el repositorio con más estrellas de la lista por una razón: una API pequeña y expresiva que funciona con propiedades CSS, SVG, HTML, atributos DOM, Canvas2D, WebGL y WebGPU. La versión 5 añade un editor visual y utilidades de stagger.

- **Escenarios ideales:** motion del hero en landings, trazado y morphing de SVG, listas y rejillas escalonadas, animaciones ligeras en páginas HTML sin React.
- **Ojo:** la API cambió bastante entre versiones mayores; dile al agente qué versión usas y no dejes que mezcle ejemplos viejos de v3/v4 con docs de v5.

### Lottie-web — reproduce lo que hicieron los diseñadores (33,2 K estrellas)

Lottie-web renderiza en la web animaciones de After Effects exportadas como JSON con Bodymovin; hay reproductores hermanos para Android, iOS y React Native. Es un reproductor, no una API de autoría.

- **Escenarios ideales:** usar animaciones vectoriales existentes del diseñador para splash, estados vacíos, feedback de éxito/error o ilustraciones de onboarding; mantener movimiento rico sin contratar a un animador para que lo programe.
- **Ojo:** escribir JSON de Lottie a mano es tedioso para un modelo. En el snapshot tenía 863 issues abiertos y su último push fue en septiembre de 2025; para motion generado desde cero por código, Anime.js o Motion suelen encajar mejor.

![Los 14 repos de un vistazo: escenario ideal, capa y estrellas de cada uno](/showcase/animation-agent-repos-table.jpg)

## Vídeo renderizado por código: Remotion Skills, Motion Canvas, Manim

Cuando el entregable es un archivo de vídeo y no una página viva, la decisión depende sobre todo del lenguaje y del estilo del fotograma final.

### Remotion Skills — composiciones React a MP4 (junto con Remotion)

Usa los skills anteriores cuando el proyecto ya esté en Remotion. El agente recibe guía actualizada para construir composiciones, añadir subtítulos y audio, renderizar imágenes o vídeos y exportar una timeline editable de OpenTimelineIO.

- **Escenario ideal:** promos de marketing, vídeos de changelog, clips de producto con subtítulos y vídeo guiado por datos que vive en un código React.

### Motion Canvas — generadores TypeScript para explainers (21,4 K estrellas)

Motion Canvas es una librería TypeScript de animación vectorial programática más un editor en tiempo real. Las animaciones se escriben como funciones generador, de modo que el código define la secuencia paso a paso, y el editor previsualiza y sincroniza con la locución.

- **Escenarios ideales:** vídeos técnicos explicativos, diagramas de arquitectura, animaciones de pipelines y secuencias de motion graphics cuyo ritmo sigue a la narración.
- **Ojo:** está especializado en animación informativa, no en UI web general. Su último push fue en julio de 2026 y tenía 182 issues abiertos en el snapshot.

### Manim — Python para explicar matemáticas e informática (44,5 K estrellas)

Manim Community Edition es el framework detrás de los vídeos matemáticos al estilo de 3Blue1Brown. Las escenas son clases Python con objetos geométricos, texto LaTeX y transformaciones.

- **Escenarios ideales:** demostraciones matemáticas, visualización de algoritmos y estructuras de datos, explicaciones de ML/redes neuronales y cualquier lección animada con fórmulas.
- **Ojo:** necesita una cadena de herramientas con LaTeX y render (FFmpeg, Cairo, Pango) y renderiza offline; no es una librería de animación de navegador y renderizar consume CPU de verdad.

## Canvas 2D interactivo y 3D declarativo: Konva, Two.js, Lume

Estos son para cosas que el usuario arrastra, hace clic o edita, no para vídeo pre-renderizado.

### Konva — grafo de escena canvas para editores y pizarras (15,4 K estrellas)

Konva da a HTML5 Canvas un grafo de escena: cada forma tiene sus propios eventos, comportamiento de arrastre, transformaciones, animación, caché y controles de exportación. Hay bindings para React, Vue, Svelte y Angular (`react-konva`, `vue-konva`, `svelte-konva`, `ng2-konva`). El proyecto se define como framework para editores de diseño, pizarras, diagramas, anotaciones y mapas.

- **Escenarios ideales:** editores canvas con drag-and-drop, herramientas de recorte y escalado de imagen, pizarras, diagramas de nodos, herramientas de anotación y mapas interactivos.
- **Ojo:** es un framework de canvas, no un renderizador de vídeo ni un motor de física. Las escenas grandes exigen disciplina manual de rendimiento.

### Two.js — un grafo de escena 2D para SVG, Canvas y WebGL (9,1 K estrellas)

Two.js es una API 2D independiente del renderizador: la misma escena puede dibujarse en SVG, Canvas2D o WebGL, y esa es su principal diferencia. También importa SVG con semántica de saneamiento explícita (`two.load()` sanea, `two.interpret()` confía en el DOM existente).

- **Escenarios ideales:** juegos y prototipos 2D, arte generativo, animación vectorial que puede necesitar otro renderizador y escenas 2D ligeras sin un motor de juego completo.
- **Ojo:** es más pequeño que el ecosistema de motores de juego web, y todavía tendrás que añadir física, entrada o herramientas de UI por tu cuenta.

### Lume — elementos HTML 2D/3D (1,9 K estrellas)

Lume es un kit de elementos HTML personalizados para experiencias 2D y 3D interactivas impulsadas por CSS3D, WebGL o ambos. Las escenas se declaran en HTML, por ejemplo `<lume-box size="1 2 3">`, con composición de comportamientos detrás.

- **Escenarios ideales:** escenas 3D declarativas incrustadas en HTML, interfaces 2.5D, experimentos de producto o narrativa y desarrolladores que prefieren HTML/CSS antes que Three.js imperativo.
- **Ojo:** la comunidad es pequeña y algunas partes están marcadas como WIP. Trátalo como experimento, no como opción por defecto para una app 3D en producción.

## Timing y exportación de bajo nivel: Shifty, Ola, TweenJS, gifenc

El último grupo hace el trabajo que queda debajo de todo lo demás: avanzar valores en el tiempo y convertir fotogramas en un archivo compartible.

### Shifty — motor de interpolación TypeScript rápido (1,9 K estrellas)

Shifty es un motor de tweening centrado en rendimiento, pensado para que lo envuelvan herramientas de más alto nivel. Ofrece control de reproducción, hooks de ciclo de vida, soporte de promesas/async y muy poca sobrecarga.

- **Escenarios ideales:** construir tu propia timeline o motor de animación, animación numérica en Canvas/WebGL propio y proyectos que necesitan control preciso de tweens con pocas dependencias.
- **Ojo:** no anima DOM ni CSS por ti; tendrás que escribir el callback de render.

### Ola — interpolación suave para números simples (2,2 K estrellas)

Ola es una librería minúscula que interpola números, arrays y objetos en tiempo real: creas `const pos = Ola({ y: 0 })`, llamas a `pos.set({ y: 100 })` y lees cada fotograma el valor en evolución. Gestiona miles de instancias de forma independiente.

- **Escenarios ideales:** suavizar punteros, cámara, scroll o parámetros de física; transiciones de visualización de datos; valores de estado de juego que persiguen un objetivo en vez de saltar de golpe.
- **Ojo:** no tiene timeline, editor de easing ni conocimiento del DOM; es interpolación puramente numérica.

### CreateJS/TweenJS — la librería de tweens clásica (3,8 K estrellas)

TweenJS es la librería de tweens encadenables de la suite CreateJS: `.to(...).wait(...).call(...)`, timelines e interpolación de propiedades CSS. Es estable y conocida, pero su último push en el snapshot fue en diciembre de 2023.

- **Escenarios ideales:** mantener un proyecto CreateJS/EaselJS existente o escribir un tween encadenado muy simple.
- **Ojo:** para proyectos nuevos, Motion, Anime.js o Shifty están más activos y mejor cubiertos por la documentación actual.

### mattdesl/gifenc — codificación GIF rápida en JS (663 estrellas)

gifenc es un codificador GIF de bajo nivel para navegador y Node.js. Incluye cuantizador rápido y mapeo de paleta, soporta paletas por fotograma y Web Workers, y su README reporta unos 2,1 segundos para 150 fotogramas de 1024×1024 en Chrome con workers. Está optimizado para gráficos planos sencillos, no para vídeo fotográfico, y no tiene dithering.

- **Escenarios ideales:** convertir una animación canvas o una secuencia de fotogramas generada por el agente en un GIF para docs, previews sociales o demos de PR; exportar en el navegador sin servidor.
- **Ojo:** solo codifica; acompáñalo del renderizador que dibuje los fotogramas y prueba el banding de color en fotos.

## Tres recetas de instalación

1. **Landing o UI de producto en React:** empieza con Motion y el skill `/motion` vía `npx motion-ai`; añade Anime.js solo para un efecto SVG o stagger concreto; incorpora Lottie-web solo si un diseñador entrega un JSON; suma affectUI si también necesitas componentes de panel para agentes.
2. **Vídeo o explainer:** Remotion con `npx remotion skills add` para promos React; Motion Canvas para explainers técnicos con voz; Manim cuando las fórmulas u objetos matemáticos son el centro; gifenc para un preview en bucle pequeño.
3. **Editor canvas interactivo:** Konva (más `react-konva` en React) para arrastrar, redimensionar, seleccionar y exportar; Two.js si necesitas flexibilidad de renderizador SVG/Canvas/WebGL; gifenc para publicar un preview animado rápido.

## Dónde dejan de importar las 258 K estrellas

- **Las estrellas miden alcance, no encaje.** Anime.js (76,2 K) y Manim (44,5 K) dominan el total. Un codificador de 663 estrellas como gifenc puede ser justo la pieza que falta para una tarea.
- **Solo tres repos tienen superficie nativa para agentes.** Remotion Skills trae Agent Skills, Motion ofrece `motion-ai` y MCP, y affectUI se instala por shadcn o MCP. Los otros 11 son librerías convencionales: pásale su documentación o un `llms.txt` en vez de suponer que el modelo conoce la API actual.
- **Licencias mayormente limpias, con una excepción.** 13 repos son MIT; `remotion-dev/skills` no tiene archivo LICENSE, y las condiciones propias de Remotion rigen el uso de Remotion.
- **El mantenimiento varía.** Lottie-web (último push en septiembre de 2025, 863 issues abiertos), TweenJS (diciembre de 2023) y gifenc (septiembre de 2024) avanzan más despacio que los repos activos en 2026.
- **Aquí no hay benchmarks.** Las estrellas y descripciones salen del snapshot de la API de GitHub del 2026-12-19; este artículo no probó las librerías en comparación directa.

## Veredicto

> **Si solo instalas tres:** Motion con el skill `/motion` para interfaces web, Remotion Skills para vídeo y Konva para canvas interactivo. Añade gifenc cuando necesites publicar un GIF de preview.
>
> **No** metas los 14 en el mismo contexto de agente y lo llames stack de animación. Empareja el repo con el entregable, dale al agente la documentación actual y deja las herramientas de bajo nivel (Shifty, Ola, TweenJS) para cuando construyas tú el motor de animación.
