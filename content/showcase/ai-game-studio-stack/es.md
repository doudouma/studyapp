---
slug: ai-game-studio-stack
name: 20 repos, un estudio de juegos con IA gratis
summary: La lista de 20 repos de Leo para hacer juegos con IA, reordenada por el paso que de verdad está fallando: los cinco que instalaría hoy, los cuatro que cuestan más contexto del que devuelven y los dos que más cambian el resultado.
category: resource
tags: [Juegos con IA, Código abierto, Claude Code, MCP, Juegos indie, Three.js]
publishedAt: 2026-12-04
updatedAt: 2026-12-06
author: Leo (@double_burger_2)
externalUrl: https://x.com/double_burger_2/status/2128762823241277481
facts:
  - key: repos
    value: 20 repos · 4 etapas
  - key: shortlist
    value: 5 que instalaría hoy
    highlight: true
  - key: stars
    value: ~581k en total el 6 de diciembre (motores incluidos)
  - key: licenses
    value: MIT y Apache-2.0, más un GPL-3.0
  - key: agent
    value: Claude Code · Codex · Antigravity
  - key: author
    value: Leo (@double_burger_2)
  - key: reach
    value: 4,7k me gusta · 397 reposts · 329k vistas en dos días
---

## Es un buen menú, no un plan de instalación

La publicación de Leo está bien hecha. Veinte repos con estrellas, límites y casos de uso: mejor que la mayoría de los hilos de «desarrollo de juegos con IA».

Pero una lista es un menú. Si instalas los veinte, no consigues un estudio: consigues un agente más lento y una carpeta de repos que no volverás a abrir.

Lo sé porque lo hice. Cada servidor MCP y cada carpeta de skills le quitan un poco de velocidad al agente, y cada repo que guardé porque su README era mejor que mi problema actual sigue ahí, cerrado.

Así que reordené la lista por la pregunta que hago a mitad de proyecto: ¿qué paso está fallando ahora? Todo el mundo ya tiene un motor. Lo que falla es más concreto. El agente lee el código pero no ve el viewport. El juego arranca y nadie puede demostrar que sigue arrancando tras el próximo cambio. El arte son cajas grises. La música es un bucle de doce segundos. La idea de mod necesita una máquina que no te importe romper.

Ese cambio convierte veinte repos en cinco decisiones.

## Ordena por fallo, no por estrellas

| Qué falla | Qué usar | Por qué |
| --- | --- | --- |
| El agente no toca el editor | el puente MCP de tu motor | Cambia lo que el modelo puede ver y hacer, no lo que sabe |
| No puedes probar que el build sigue vivo | Playwright | Capturas y errores de consola convierten «se ve bien» en evidencia |
| Todo es una caja gris | Blender MCP y después Blender Skills | El puente le da manos; las skills, un flujo de trabajo |
| Sin música ni impacto | ACE-Step 1.5 y pixelfx | Los dos corren en local y gratis; los dos son pasos que el proyecto solitario salta |
| El agente escribe código de juego genérico | un pack de skills de tu motor | Seis packs con router compiten por la misma ventana de contexto |
| Quieres moddear un juego de PC ya publicado | Universal Modder | El único que toca software que no escribiste |

## Los cinco que instalaría hoy

### Playwright es lo más valioso de la lista y no es una herramienta de juegos

El caso de Cinderwatch en este sitio es el argumento. Su repositorio incluye un driver de Chrome headless —wait, shot, eval, click, move, key y emulación de móvil— y un grabador fijo a 1/60 s atado a una semilla, con parámetros de URL para semilla, bioma, nivel, velocidad y framerate. No es testing por el testing. Es lo que permite iterar un juego de un solo archivo sin que una persona rejuegue los primeros tres minutos en cada cambio.

Casi todos los proyectos de fin de semana terminan en «funciona en mi máquina». Playwright es la forma más barata de mover esa meta: cargar el build, esperar, capturar, fallar si hay un error de consola, comparar dos fotogramas. No necesitas una religión de testing. Necesitas un script que te diga que el canvas no está negro.

Además es lo que mejor sobrevive a un cambio de modelo. Las capturas no caducan.

### Blender MCP, y solo después Blender Skills

37.000 estrellas, GPL-3.0, el puente más usado del rincón 3D de esta lista. Permite al agente montar escenas, ajustar materiales y luces y exportar assets, en vez de escribir un script de Blender y esperar que salga.

Las 94 skills de Blender solo tienen sentido cuando el puente funciona. Antes son un vocabulario para una conversación que el agente no puede tener.

Una nota de licencia: GPL-3.0 está bien para usar la herramienta; míralo dos veces si vas a redistribuir un paquete que la incluya.

### Three.js Game Skills, porque este sitio publica enlaces

Diez skills para 3D en navegador, un pack inicial de efectos de armas y magia, scripts de juego automático y soporte nativo para Claude Code, Codex y Antigravity. Es lo más cercano a los builds de un solo archivo que cubrimos, y el pack de efectos es la parte que ahorra días reales.

Si tu objetivo es un minijuego de WeChat, mira DSH Game Studio. Su límite de «menos de 4 MB» no es una nota al pie: es una restricción de distribución que decide qué arte puedes usar.

### pixelfx es el tapado

244 efectos, cada uno un trozo pequeño de código, exportable como fotogramas de animación. En un build de un solo archivo, los efectos por código son deterministas, pequeños y fáciles de ajustar. Un atlas de texturas de explosiones no es ninguna de las tres cosas. La skill de Claude Code incluida deja que el agente dibuje, mire el fotograma y corrija: un pequeño bucle de feedback dentro del paso de arte.

Si tuviera que quedarme con uno de los veinte, me quedo con este.

### ACE-Step 1.5 es el paso que todos saltan

Menos de 4 GB de VRAM, local, gratis, ilimitado, compatible con Mac. La música y los bucles son donde se para un proyecto solitario, no donde empieza. Esto convierte «ya añadiré audio» en una tarea de diez minutos.

Esa es toda la instalación: un pack de skills para el motor, un puente para los assets, una biblioteca de efectos, un modelo de música y un driver de navegador que ejecuta el build cada noche. Cinco repos, un trabajo cada uno. Los otros quince se quedan en favoritos.

## Los cuatro que no instalaría hoy

**Claude Code Game Studios** (42k estrellas, MIT). 49 agentes de rol y 75 skills de flujo. Cuando trabajo solo necesito tres roles: alguien que discuta el diseño, alguien que escriba el código y alguien que rompa el build. 49 títulos son un menú de prompts que abriré una vez.

**Awesome GameDev Agent Skills** (13,5k estrellas, 79 skills, 12 motores). La amplitud es lo contrario del apalancamiento. Un router que elige la skill por ti resuelve un problema que no tienes: ya sabes qué motor usas. Instala el pack de ese motor.

**TRELLIS.2** (13,4k estrellas, MIT, 4B parámetros). Imagen a 3D sirve de verdad para props. Es la herramienta equivocada para un personaje con esqueleto, y es un compromiso de GPU. Su último push fue en julio de 2026, viejo para este rincón del mundo.

**Universal Modder** (10k estrellas). Apunta un agente a un juego de PC instalado, lee el código, escribe un mod y pruébalo en el juego real. Es lo más llamativo y lo de mayor radio de daño: anti-cheat, partidas guardadas, software que no escribiste. Usa una máquina aparte o no lo uses.

## Dónde acierta el diagnóstico

El enfoque de Leo es mejor que la mayoría de los hilos de «desarrollo de juegos con IA»: la brecha está en el proceso, el control del motor, el arte y el playtesting. Es correcto, y la lista está organizada alrededor de eso.

La sección de motores también acierta por una razón menos obvia: los archivos de proyecto en texto plano son lo que hace amigable un motor para el agente. Godot guarda escenas y scripts como texto; three.js es un archivo; Unity y Unreal son proyectos binarios con una capa de texto encima. Si quieres que el agente lea el proyecto, elige el motor que se lo permita.

Los casos de este sitio están en los dos extremos de la lista. Cinderwatch reúne un archivo de 1,11 MB, cero assets externos y un grabador con semilla fija en el mismo build: la prueba de que la aceptación automática no es un extra. AI Fishing Game tomó el otro camino con Blender MCP y Godot, y lo pagó con un plan Claude Max que llegó a su límite en días y obligó a que Codex tomara el relevo. Los dos terminan en el mismo sitio: conecta primero el paso, cuenta instalaciones después.

## Lo que la lista no dice

- **Las estrellas miden distribución, no encaje.** Un motor de 121k no es mejor que un pack de 3k para tu problema. Y los números se mueven: OhMyGame pasó de 4,9k en la publicación a 5,5k en dos días; pixelfx, de 10,7k a 11,4k.
- **Los packs de skills caducan rápido.** Codifican cómo se comporta un modelo, y las actualizaciones los rompen. Fija un commit y guarda una copia que funcione.
- **Cada herramienta MCP es un impuesto de contexto.** Cincuenta herramientas en cuatro servidores pueden desplazar tu código real. Instala un puente por vez y comprueba que el agente sigue escribiendo bien.
- **Ningún repo te dice si el juego es divertido.** Playwright prueba que el build no está roto. No prueba que valga la pena jugarlo.
- **El documento de diseño sigue siendo tuyo.** Veinte repos mejoran la ejecución. Ninguno decide qué hace el jugador en los primeros treinta segundos.
- **La factura no es el software.** Los veinte son gratis. La GPU, la suscripción al agente y las horas de cablear MCP no lo son.

## Una entrada de 90 minutos

1. **Diez minutos:** elige el destino de distribución y luego el motor. Un enlace significa three.js o Phaser; Steam significa Godot o Unity.
2. **Veinte minutos:** instala el MCP de ese motor y demuestra el bucle. El agente crea un cubo, lo mueve y hace una captura. Si no puede, nada más de la lista importa.
3. **Veinte minutos:** instala Playwright y escribe un script: carga el build, espera tres segundos, captura y falla si hay un error de consola.
4. **Veinte minutos:** construye el bucle completo más pequeño: una entrada, un estado de derrota, uno de victoria. Sin arte.
5. **Veinte minutos:** solo ahora añade un pack de skills, pixelfx y ACE-Step. Añadirlos antes del paso cuatro es cómo la carpeta se llena y el juego nunca sale.

## Veredicto

> **En una línea**
> La lista merece guardarse; el orden merece ignorarse. Instala primero los bucles de feedback y después el estudio.

> **El pero**
> El diagnóstico es correcto y el menú es generoso. Pero veinte repos son un catálogo de piezas, y un estudio es un orden de operaciones. Las dos cosas que cambiarán tu producción son las menos específicas del juego: un driver de navegador que demuestre que el build sigue vivo y un puente que deje al agente ver el editor.

## Recepción

La publicación acumuló 4,7k me gusta, 397 reposts y 329k vistas en dos días, con 102 respuestas. Es la secuela para juegos de la lista de UI/UX que Leo publicó el 30 de noviembre —diecisiete repos de frontend, el mismo formato: número, estrellas, una línea sobre el límite y un enlace.

El formato es fácil de copiar. La pregunta difícil viene después: ¿instalo los veinte? La publicación no la responde. Este texto intenta hacerlo.
