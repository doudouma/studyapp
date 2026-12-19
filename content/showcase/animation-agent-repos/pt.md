---
slug: animation-agent-repos
name: 14 Repos That Make Your AI Agent Better at Animation
summary: "14 repos de animação para agentes de código: skills, motion web, Lottie, vídeo por código, canvas interativo e exportação de GIF."
category: resource
tags: [Animação, Agentes de IA, Código aberto, Motion Design, Vídeo]
publishedAt: 2026-12-19
updatedAt: 2026-12-19
facts:
  - key: repos
    value: 14 repositórios · 5 camadas
  - key: stars
    value: ~258,8 mil estrelas somadas (2026-12-19)
    highlight: true
  - key: agent-ready
    value: 3 com skills ou MCP · Remotion Skills · Motion · affectUI
  - key: licenses
    value: 13 MIT · remotion-dev/skills não tem arquivo LICENSE
  - key: languages
    value: TypeScript · JavaScript · Python
  - key: outputs
    value: Motion web · Lottie JSON · vídeo MP4 · canvas 2D · GIF
  - key: snapshot
    value: API do GitHub · 2026-12-19
sources:
  - title: flohoeller/affectui — UI para agentes de IA (MIT)
    url: https://github.com/flohoeller/affectui
    publisher: GitHub
  - title: remotion-dev/skills — Remotion Agent Skills
    url: https://github.com/remotion-dev/skills
    publisher: GitHub
  - title: motiondivision/motion — biblioteca de animação Motion (MIT)
    url: https://github.com/motiondivision/motion
    publisher: GitHub
  - title: airbnb/lottie-web — animações do After Effects na web (MIT)
    url: https://github.com/airbnb/lottie-web
    publisher: GitHub
  - title: juliangarnier/anime — engine de animação JavaScript (MIT)
    url: https://github.com/juliangarnier/anime
    publisher: GitHub
  - title: motion-canvas/motion-canvas — motion graphics por código (MIT)
    url: https://github.com/motion-canvas/motion-canvas
    publisher: GitHub
  - title: ManimCommunity/manim — engine de animação matemática em Python (MIT)
    url: https://github.com/ManimCommunity/manim
    publisher: GitHub
  - title: jonobr1/two.js — API de desenho 2D independente de renderizador (MIT)
    url: https://github.com/jonobr1/two.js
    publisher: GitHub
  - title: konvajs/konva — grafo de cena 2D em canvas (MIT)
    url: https://github.com/konvajs/konva
    publisher: GitHub
  - title: CreateJS/TweenJS — biblioteca de tweening JavaScript (MIT)
    url: https://github.com/CreateJS/TweenJS
    publisher: GitHub
  - title: lume/lume — elementos HTML 3D impulsionados por GPU (MIT)
    url: https://github.com/lume/lume
    publisher: GitHub
  - title: mattdesl/gifenc — codificação rápida de GIF em JavaScript (MIT)
    url: https://github.com/mattdesl/gifenc
    publisher: GitHub
  - title: jeremyckahn/shifty — engine de tweening em TypeScript (MIT)
    url: https://github.com/jeremyckahn/shifty
    publisher: GitHub
  - title: franciscop/ola — interpolação suave de números (MIT)
    url: https://github.com/franciscop/ola
    publisher: GitHub
cover:
  src: /showcase/animation-agent-repos.jpg
---

## 14 repos, cinco trabalhos diferentes

"Deixe seu agente de IA melhor em animação" é uma boa lista de compras, não um stack único. Os 14 repositórios abaixo ocupam cinco camadas distintas: skills que dão documentação atual ao modelo, engines de motion web, players de arquivos de designer, ferramentas de vídeo renderizado por código, frameworks de canvas interativo e utilitários pequenos de interpolação ou exportação. Instalar todos na mesma sessão de agente quase sempre só adiciona ruído de contexto.

Classifique primeiro pelo que você precisa entregar. Se a tarefa é uma landing em React, um JSON do Lottie feito pelo designer, um MP4 renderizado ou um canvas editável, a lista curta muda a cada caso.

![Mapa de casos de uso: cinco tipos de saída e os repos que combinam com cada um](/showcase/animation-agent-repos-map.jpg)

| Se a saída for | Comece por | Adicione se precisar |
| --- | --- | --- |
| UI web ou motion em React | Motion, Anime.js | affectUI para peças de interface de agentes |
| Arquivos de animação de designer | Lottie-web | Anime.js para microinterações só de código |
| Vídeo programático | Remotion Skills, Motion Canvas, Manim | gifenc para um preview animado leve |
| Canvas 2D interativo | Konva, Two.js | Lume para HTML 3D declarativo |
| Timing próprio ou exportação | Shifty, Ola, TweenJS, gifenc | — |

## Primeiro, entregue a documentação atual ao agente

Três dos 14 não são engines de animação. São a interface entre o agente e uma engine existente, e são os itens mais "nativos para agentes" da lista.

### remotion-dev/skills — o manual oficial do Remotion (9,8 mil estrelas)

Coleção de Agent Skills mantida pelo Remotion com boas práticas para projetos de vídeo em React: `/remotion-create`, `/remotion-markup`, `/remotion-studio`, `/remotion-render`, `/remotion-maps`, `/remotion-elements`, `/remotion-captions`, `/remotion-saas`, `/remotion-interactivity`, `/remotion-docs`, `/remotion-license`, `/remotion-upgrade` e `/remotion-multimedia`. Instale com `npx remotion skills add` dentro de um projeto Remotion, ou `npx skills add remotion-dev/skills` / `gh skill install remotion-dev/skills` fora dele.

- **Cenários ideais:** vídeos promocionais, clipes sociais com legendas, mapas e rotas animadas, composições editáveis e recursos de vídeo dentro de um SaaS.
- **Atenção:** este repositório não tem arquivo LICENSE próprio. O Remotion tem seus próprios termos de licença, então confira antes de uso comercial.

### motiondivision/motion — motion web de produção com skill oficial (37,0 mil estrelas)

Motion (antes Framer Motion) é a biblioteca de animação mais usada em React, JavaScript e Vue. O lado de agentes é bem completo: `npx motion-ai` instala o skill `/motion` (MIT) e configura os servidores MCP do Motion para Claude Code, Cursor, OpenCode, Gemini CLI e Copilot. O MCP `https://mcp.motion.dev` pesquisa documentação e exemplos atuais; `motion.dev/llms.txt` indexa todas as páginas de docs.

- **Cenários ideais:** interfaces React/Vue, gestos, transições de layout, efeitos ligados ao scroll, molas e coreografias de página.
- **Atenção:** o Motion+ (pago) inclui mais exemplos, APIs premium e recursos do Motion Studio para o agente. A biblioteca em si é MIT.

### flohoeller/affectui — UI de agentes e componentes com movimento (1,9 mil estrelas)

O affectUI entrega componentes React para os dois lados de um produto de IA: peças específicas de agente como Agent Tree, Tool Call Card, Trace Waterfall e Decision Inbox, além de inputs, menus, gráficos, telas, ilustrações e motion. Cada item é um único `.tsx` com estilos embutidos — sem Tailwind, configuração de CSS ou biblioteca de animação. Instale pela CLI do shadcn ou deixe Claude Code, Cursor ou Codex adicionar pelo servidor MCP. O README informa 75 itens gratuitos, com componentes Pro fora do repositório.

- **Cenários ideais:** montar rápido um painel, chat ou observabilidade para agentes de IA; adicionar ilustrações e movimento prontos a um app React sem montar um stack de animação.
- **Atenção:** é primeiro um kit de UI de aplicação, nunca uma engine de animação. O GitHub associa a animação porque inclui componentes de movimento e ilustrações.

## Motion web: Motion, Anime.js, Lottie-web

Os três resolvem problemas diferentes. O erro mais fácil é escolher pelo número de estrelas.

### Motion — React em primeiro lugar, com gestos e layout (MIT)

A engine híbrida do Motion combina JavaScript com APIs nativas do navegador para animação acelerada por GPU, com suporte de primeira classe a gestos, molas, transições de layout, efeitos de scroll e timelines. São mais de 450 exemplos oficiais.

- **Cenários ideais:** interfaces React/Vue em que botões, cartões, modais, listas e rotas precisam parecer vivos; componentes com muita interação; equipes que querem uma biblioteca TypeScript bem mantida.

### Anime.js — uma API para CSS, SVG, Canvas e WebGL (76,2 mil estrelas)

É o repositório com mais estrelas da lista por um motivo: uma API pequena e expressiva que funciona com propriedades CSS, SVG, HTML, atributos DOM, Canvas2D, WebGL e WebGPU. A versão 5 adiciona um editor visual e utilitários de stagger.

- **Cenários ideais:** motion do hero em landings, desenho e morphing de SVG, listas e grades escalonadas, animações leves em páginas HTML sem React.
- **Atenção:** a API mudou bastante entre versões maiores; diga ao agente qual versão você usa e não deixe que ele misture exemplos antigos de v3/v4 com docs da v5.

### Lottie-web — reproduza o que os designers fizeram (33,2 mil estrelas)

O Lottie-web renderiza na web animações do After Effects exportadas como JSON pelo Bodymovin; existem players irmãos para Android, iOS e React Native. É um player, não uma API de autoria.

- **Cenários ideais:** usar animações vetoriais prontas do designer em splash, estados vazios, feedback de sucesso/erro ou ilustrações de onboarding; manter movimento rico sem contratar alguém para programá-lo.
- **Atenção:** escrever JSON do Lottie à mão é cansativo para um modelo. No snapshot havia 863 issues abertas e o último push foi em setembro de 2025; para motion gerado do zero por código, Anime.js ou Motion costumam encaixar melhor.

![Os 14 repos de relance: cenário ideal, camada e estrelas de cada um](/showcase/animation-agent-repos-table.jpg)

## Vídeo renderizado por código: Remotion Skills, Motion Canvas, Manim

Quando a entrega é um arquivo de vídeo e não uma página viva, a escolha depende sobretudo da linguagem e do estilo do quadro final.

### Remotion Skills — composições React em MP4 (junto com o Remotion)

Use as skills acima quando o projeto já estiver no Remotion. O agente recebe orientação atualizada para montar composições, adicionar legendas e áudio, renderizar imagens ou vídeos e exportar uma timeline editável do OpenTimelineIO.

- **Cenário ideal:** promos de marketing, vídeos de changelog, clipes de produto com legendas e vídeo guiado por dados que precisa morar num código React.

### Motion Canvas — geradores TypeScript para explainers (21,4 mil estrelas)

Motion Canvas é uma biblioteca TypeScript de animação vetorial programática mais um editor em tempo real. As animações são escritas como funções geradoras, então o código define a sequência passo a passo, e o editor pré-visualiza e sincroniza com a narração.

- **Cenários ideais:** vídeos técnicos explicativos, diagramas de arquitetura, animações de pipeline e sequências de motion graphics cujo ritmo acompanha a narração.
- **Atenção:** é especializada em animação informativa, não em UI web geral. O último push foi em julho de 2026 e havia 182 issues abertas no snapshot.

### Manim — Python para explicar matemática e computação (44,5 mil estrelas)

O Manim Community Edition é o framework por trás dos vídeos matemáticos no estilo 3Blue1Brown. As cenas são classes Python com objetos geométricos, texto em LaTeX e transformações.

- **Cenários ideais:** demonstrações matemáticas, visualização de algoritmos e estruturas de dados, explicações de ML/redes neurais e qualquer aula animada com fórmulas.
- **Atenção:** precisa de uma cadeia com LaTeX e renderização (FFmpeg, Cairo, Pango) e renderiza offline; não é uma biblioteca de animação de navegador e renderizar consome CPU de verdade.

## Canvas 2D interativo e 3D declarativo: Konva, Two.js, Lume

Estes são para coisas que o usuário arrasta, clica ou edita, não para vídeo pré-renderizado.

### Konva — grafo de cena em canvas para editores e quadros brancos (15,4 mil estrelas)

O Konva dá ao HTML5 Canvas um grafo de cena: cada forma tem seus próprios eventos, arraste, transformações, animação, cache e controles de exportação. Há bindings para React, Vue, Svelte e Angular (`react-konva`, `vue-konva`, `svelte-konva`, `ng2-konva`). O projeto se posiciona como framework para editores de design, quadros brancos, diagramas, anotações e mapas.

- **Cenários ideais:** editores canvas com drag-and-drop, ferramentas de recorte e redimensionamento de imagem, quadros brancos, diagramas de nós, ferramentas de anotação e mapas interativos.
- **Atenção:** é um framework de canvas, não um renderizador de vídeo nem uma engine de física. Cenas grandes exigem disciplina manual de performance.

### Two.js — um grafo de cena 2D para SVG, Canvas e WebGL (9,1 mil estrelas)

Two.js é uma API 2D independente de renderizador: a mesma cena pode ser desenhada em SVG, Canvas2D ou WebGL, e essa é sua principal diferença. Também importa SVG com semântica explícita de sanitização (`two.load()` sanitiza, `two.interpret()` confia no DOM existente).

- **Cenários ideais:** jogos e protótipos 2D, arte generativa, animação vetorial que pode precisar trocar de renderizador e cenas 2D leves sem uma engine de jogo completa.
- **Atenção:** é menor que o ecossistema de engines de jogos web, e você ainda vai adicionar física, entrada ou ferramentas de UI por conta própria.

### Lume — elementos HTML 2D/3D (1,9 mil estrelas)

Lume é um kit de elementos HTML personalizados para experiências 2D e 3D interativas movidas por CSS3D, WebGL ou os dois. As cenas são declaradas em HTML, por exemplo `<lume-box size="1 2 3">`, com composição de comportamentos por trás.

- **Cenários ideais:** cenas 3D declarativas embutidas em HTML, interfaces 2.5D, experimentos de produto ou narrativa e desenvolvedores que preferem HTML/CSS a Three.js imperativo.
- **Atenção:** a comunidade é pequena e algumas partes estão marcadas como WIP. Trate como experimento, não como escolha padrão para um app 3D em produção.

## Timing e exportação de baixo nível: Shifty, Ola, TweenJS, gifenc

O último grupo faz o trabalho que fica embaixo de todo o resto: avançar valores no tempo e transformar quadros em um arquivo compartilhável.

### Shifty — engine de tweening TypeScript rápida (1,9 mil estrelas)

Shifty é uma engine de tweening focada em performance, feita para ser encapsulada por ferramentas de nível mais alto. Oferece controle de reprodução, hooks de ciclo de vida, suporte a promises/async e pouquíssimo overhead.

- **Cenários ideais:** construir sua própria timeline ou engine de animação, animação numérica em código Canvas/WebGL próprio e projetos que precisam de controle preciso de tweens com poucas dependências.
- **Atenção:** ele não anima DOM nem CSS para você; espere ter de escrever o callback de render.

### Ola — interpolação suave para números simples (2,2 mil estrelas)

Ola é uma biblioteca minúscula que interpola números, arrays e objetos em tempo real: crie `const pos = Ola({ y: 0 })`, chame `pos.set({ y: 100 })` e leia a cada quadro o valor em evolução. Lida com milhares de instâncias de forma independente.

- **Cenários ideais:** suavizar ponteiro, câmera, scroll ou parâmetros de física; transições de visualização de dados; valores de estado de jogo que perseguem um alvo em vez de saltar de uma vez.
- **Atenção:** não tem timeline, editor de easing nem consciência do DOM; é interpolação puramente numérica.

### CreateJS/TweenJS — a biblioteca de tweens clássica (3,8 mil estrelas)

TweenJS é a biblioteca de tweens encadeáveis da suíte CreateJS: `.to(...).wait(...).call(...)`, timelines e tweening de propriedades CSS. É estável e conhecida, mas seu último push no snapshot foi em dezembro de 2023.

- **Cenários ideais:** manter um projeto CreateJS/EaselJS existente ou escrever um tween encadeado bem simples.
- **Atenção:** para projetos novos, Motion, Anime.js ou Shifty estão mais ativos e melhor cobertos pela documentação atual.

### mattdesl/gifenc — codificação rápida de GIF em JS (663 estrelas)

gifenc é um codificador GIF de baixo nível para navegador e Node.js. Inclui quantizador rápido e mapeamento de paleta, suporta paletas por quadro e Web Workers, e o README relata cerca de 2,1 segundos para 150 quadros de 1024×1024 no Chrome com workers. É otimizado para gráficos planos simples, não para vídeo fotográfico, e não tem dithering.

- **Cenários ideais:** transformar uma animação de canvas ou uma sequência de quadros gerada pelo agente em GIF para docs, previews sociais ou demos de PR; exportar no navegador sem servidor.
- **Atenção:** ele só codifica; combine com o renderizador que desenha os quadros e teste banding de cor em fotos.

## Três receitas de instalação

1. **Landing ou UI de produto em React:** comece com Motion e o skill `/motion` via `npx motion-ai`; adicione Anime.js só para um efeito SVG ou stagger específico; inclua Lottie-web apenas se um designer fornecer um JSON; some affectUI se também precisar de componentes de painel para agentes.
2. **Vídeo ou explainer:** Remotion com `npx remotion skills add` para promos em React; Motion Canvas para explainers técnicos com voz; Manim quando fórmulas ou objetos matemáticos forem o centro; gifenc para um preview em loop pequeno.
3. **Editor canvas interativo:** Konva (mais `react-konva` no React) para arrastar, redimensionar, selecionar e exportar; Two.js se precisar de flexibilidade de renderizador SVG/Canvas/WebGL; gifenc para publicar um preview animado rápido.

## Onde as 258 mil estrelas deixam de significar algo

- **Estrelas medem alcance, não encaixe.** Anime.js (76,2 mil) e Manim (44,5 mil) dominam o total. Um codificador de 663 estrelas como gifenc pode ser exatamente a peça que falta para uma tarefa.
- **Só três repos têm superfície nativa para agentes.** Remotion Skills traz Agent Skills, Motion oferece `motion-ai` e MCP, e affectUI instala por shadcn ou MCP. Os outros 11 são bibliotecas convencionais: entregue a documentação ou um `llms.txt` em vez de supor que o modelo conhece a API atual.
- **Licenças majoritariamente limpas, com uma exceção.** 13 repos são MIT; `remotion-dev/skills` não tem arquivo LICENSE, e os termos próprios do Remotion regem o uso do Remotion.
- **A manutenção varia.** Lottie-web (último push em setembro de 2025, 863 issues abertas), TweenJS (dezembro de 2023) e gifenc (setembro de 2024) andam mais devagar que os repos ativos em 2026.
- **Aqui não há benchmarks.** Estrelas e descrições vêm do snapshot da API do GitHub de 2026-12-19; este artigo não testou as bibliotecas em comparação direta.

## Veredito

> **Se instalar só três:** Motion com o skill `/motion` para interfaces web, Remotion Skills para vídeo e Konva para canvas interativo. Adicione gifenc quando precisar publicar um GIF de preview.
>
> **Não** junte os 14 no mesmo contexto de agente e chame isso de stack de animação. Case o repo com a entrega, dê ao agente a documentação atual e deixe as ferramentas de baixo nível (Shifty, Ola, TweenJS) para quando você mesmo estiver construindo a engine de animação.
