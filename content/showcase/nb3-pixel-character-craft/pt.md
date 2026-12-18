---
slug: nb3-pixel-character-craft
name: Nano Banana 3 Pixel Character Craft
summary: Um Agent Skill open source para Nano Banana 3 que reestiliza 12 starters pixel sobre manequins IK CC0 e exporta sprite sheets prontas para jogos.
category: tools
tags: [Agent Skill, Pixel Art, Desenvolvimento de jogos, Nano Banana 3, CC0, Sprite Sheet]
author: cayden970207 · Pixel Barista
externalUrl: https://github.com/cayden970207/nb3-pixel-character-craft
publishedAt: 2026-12-18
updatedAt: 2026-12-18
facts:
  - key: author
    value: cayden970207 · Pixel Barista
  - key: version
    value: V2 (v2.0.1) · lançada entre 14 e 16 de dezembro de 2026
  - key: license
    value: CC0 1.0 para arte e manequins · MIT para código e documentação
  - key: assets
    value: 12 Style Starters · 5 arquétipos de corpo · 14 esqueletos de ações NPC
  - key: frames
    value: 28 folhas de manequins · 1,184 quadros · o autor relata zero cortes
  - key: calls
    value: 1 chamada NB3 para side2 · 3 para topdown4 · 5 para iso8
    highlight: true
  - key: tools
    value: 5 CLIs em Python (uv + Pillow + NumPy) + visualizador local com WASD
  - key: stars
    value: 1,088 estrelas · 126 forks · 5 dias após o lançamento (2026-12-18)
sources:
  - title: cayden970207/nb3-pixel-character-craft — repositório
    url: https://github.com/cayden970207/nb3-pixel-character-craft
    publisher: GitHub
  - title: Pixel Barista — coleção de criação pixel art para jogos
    url: https://github.com/cayden970207/pixel-barista
    publisher: GitHub
  - title: nb3-pixel-scene-craft — skill complementar de cenas isométricas
    url: https://github.com/cayden970207/nb3-pixel-scene-craft
    publisher: GitHub
  - title: pixel-water-and-25d-layers — camadas de água e 2.5D complementares
    url: https://github.com/cayden970207/pixel-water-and-25d-layers
    publisher: GitHub
  - title: Issue #2 — uso do starter cozy_48 em um protótipo SRPG
    url: https://github.com/cayden970207/nb3-pixel-character-craft/issues/2
    publisher: GitHub
  - title: PR #1 — corrigir travamentos por quadros ausentes e deriva de cabeça no QC
    url: https://github.com/cayden970207/nb3-pixel-character-craft/pull/1
    publisher: GitHub
cover:
  src: /showcase/nb3-pixel-character-craft.jpg
---

## A primeira imagem não é um trailer, é uma matriz de teste 3 × 4

O repositório surgiu às 03:00 UTC de 13 de dezembro de 2026. Cinco dias depois tinha 1,088 estrelas e 126 forks. O README abre com uma matriz sóbria de 3 estilos × 4 arquétipos: doze células, cada uma mostrando um quadro extraído de uma tira de caminhada de oito quadros, com a altura medida e um percentual de "leak" — a parte do fundo magenta original que sobra depois do recorte.

`nb3-pixel-character-craft` é um Agent Skill para Nano Banana 3. Ele não tenta convencer o modelo a "desenhar pixel art". Divide o trabalho em um fluxo: escolha um Style Starter incluído, peça ao NB3 para reestilizá-lo no seu personagem, estampe esse personagem sobre um manequim CC0 de dois ossos com IK, extraia os pixels sem perda, espelhe automaticamente as direções restantes e monte uma sprite sheet pronta para o motor.

![Doze células: 3 estilos de arte × 4 arquétipos, medidas a partir de tiras de caminhada de 8 quadros](/showcase/nb3-pixel-matrix.png)

## O que ele vende de verdade: manequins e uma régua

A maior fraqueza dos modelos de imagem é a consistência. Peça oito quadros de caminhada e você recebe oito cabeças diferentes, oito resoluções e uma borda borrada onde deveria haver pixel duro. O skill contorna isso dando ao NB3 quase nada para inventar na hora da animação.

Os manequins são figuras cinzas procedurais movidas por um motor analítico de marcha com IK de dois ossos, com membros codificados em quatro tons para o modelo não confundir esquerda e direita. O personagem é definido uma vez em uma imagem de referência `1:1` e estampado sobre essas poses já construídas. As regras no `SKILL.md` são numéricas: a 2K, pelo menos 10 pixels reais por bloco de pixel virtual; cartões únicos `4:3 2×4` para `iso8` e `topdown4`; cartão `16:9 1×4` para o side-scroller; e um orçamento de detalhe facial por nível em vez de escalar às cegas um único esqueleto.

Cinco tamanhos cobrem as referências indie usuais: `chibi_32` (Pokémon GBA/DS, Minish Cap), `cozy_48` (Stardew Valley, Eastward), `studio_64` (Sea of Stars, Witchbrook), `heroic_128` (Fire Emblem, Octopath HD) e o novo `side_chibi_64` (estilo MapleStory). Doze Style Starters — urbano japonês, xianxia chinês e fantasia ocidental em quatro níveis — dão um ponto de partida limpo em vez de brigar com prompts de texto.

![Quatro arquétipos de corpo caminhando sobre seus manequins CC0](/showcase/nb3-pixel-archetypes.gif)

Toda a arte e os manequins são liberados em CC0 1.0; os cinco scripts Python, o visualizador local e a documentação são MIT. Os scripts rodam sem configuração via `uv run --with pillow --with numpy`. O visualizador é só `python3 -m http.server 8899`: zoom de pixel inteiro, inspetor de bússola em oito direções isométricas e um pequeno pátio de testes WASD.

![Os 12 Style Starters incluídos: quatro arquétipos × três estilos de arte](/showcase/nb3-pixel-starters.png)

## A maior aposta da V2: desenhar o side-scroller uma vez só

A maior mudança da V2 é o `side2`, perspectiva 2D de side-scroller. Ele desacopla cabeça e corpo: um rosto a 24° em três quartos com dois olhos brilhantes visíveis sobre um corpo lateral plano a 72° com sapatos presos em `y = 58–59`. Os quadros de passagem levantam o corpo um pixel inteiro e colocam as duas mãos para fora do cabelo e da roupa, para que cabelo longo ou moletom escuro não engulam o punho da frente. A velocidade recomendada é `180ms` por quadro.

Mais importante para o orçamento: um ciclo completo de caminhada esquerda + direita exige **uma única** chamada NB3 `16:9 1×4`. Gera-se a tira voltada para a direita e a da esquerda é espelhada automaticamente. Uma chamada de referência para o design e uma de ciclo são todo o custo.

O extrator foi reescrito para isso. `--auto-pitch` usa autocorrelação de gradiente para detectar o tamanho exato do bloco de pixel virtual renderizado pelo NB3 (o README lista 6.99×, 7.15× e 8.39× como observações reais), depois aplica limite por slot para impedir que um cabelo cacheado invada o quadro vizinho, fecha buracos magenta internos e remove o halo JPEG do contorno externo. As métricas publicadas pelo autor para três penteados bem diferentes são 0.00% de leak e menos de 1% de "fervura" de pixels na cabeça a 180ms/quadro.

![Três personagens side2 — cabelo ondulado, moletom e cachos — compartilhando um mesmo estilo mestre](/showcase/nb3-pixel-side2-trio.gif)

![Detalhamento dos mesmos três personagens: os quatro quadros pisam na mesma linha de chão](/showcase/nb3-pixel-side2-frames.png)

## De starter colegial a hacker cyberpunk com um único prompt

A prova de ponta a ponta do repositório é fácil de ler porque todos os arquivos intermediários estão versionados. Comece pelo starter urbano japonês `studio_64` (uma colegial de 59px de cardigã e cachecol vinho), reestilize-o como hacker cyberpunk de grade ciano com um prompt (`ref1`, 0.10% de leak), estampe no manequim `iso8` e extraia oito quadros de caminhada (0.04% de leak). O `CASE_META.json` registra a corrida inteira como três chamadas NB3.

A suíte isométrica gera apenas cinco direções canônicas (`S, SE, E, NE, N`); o `assemble_sheet.py` produz `NW`, `W` e `SW` por espelho, cortando 37.5% do custo de geração. O top-down de 4 direções é ainda mais barato: três direções canônicas (`S, E, N`) e a esquerda espelhada a partir da direita. A troca é implícita — qualquer coisa assimétrica no personagem (a mão da espada, a risca do cabelo, texto na camisa) vai inverter nas linhas espelhadas.

![Starter → reestilização cyberpunk em um prompt → manequim IK → caminhada de 8 quadros](/showcase/nb3-pixel-cyberpunk-story.png)

![O ciclo de caminhada do hacker cyberpunk extraído do mesmo fluxo](/showcase/nb3-pixel-cyberpunk.gif)

![Oito direções isométricas montadas com cinco tiras geradas e três espelhadas](/showcase/nb3-pixel-iso8.gif)

![Suíte completa top-down de 4 direções com uma demo jogável em WASD](/showcase/nb3-pixel-topdown.gif)

## Catorze ações cotidianas, sem móveis de propósito

Há uma segunda biblioteca para a vida dos NPCs: catorze esqueletos universais de ação para `studio_64` — dormir na cama, cochilar na mesa, conversar, discutir, comemorar, brindar com chá, comer de uma tigela, beliscar, levar um susto, suspirar, inclinar-se, acenar, espreguiçar e aplaudir. Cada uma tem 2 ou 4 direções e quatro quadros, custando de uma a duas chamadas NB3.

O detalhe que as torna úteis é a regra `propScope`. Ações marcadas `none` devem conter zero mobiliário embutido; ações `handheld` só podem desenhar a xícara ou tigela pequena, nunca a mesa ou o banco. Isso mantém os sprites compatíveis com as mesas e cadeiras do jogo ordenadas em Y, em vez de obrigar você a desenhar a casa de chá inteira em volta de uma animação.

![Referência xianxia studio_64 e três ações universais nas direções SE / SW / NE / NW](/showcase/nb3-pixel-actions.png)

## A parte mais interessante do repositório é o histórico de commits

Tudo aconteceu em menos de cinco dias, e os números de versão são barulhentos como em projetos reais. Só em 13 de dezembro: v1.0 às 03:00, ajuste de escala do `studio_64` às 04:06, estabilizador rígido de cabeça/chapéu às 04:49, formato de cartão único `2×4` às 12:49, correção de paridade 1:1 às 14:13. No dia 14 vieram o balanço natural dos braços e depois toda a suíte V2 `side2` com o extrator auto-pitch. No dia 16, a v2.0.1 apertou a cabeça para "zero oscilação horizontal" e adicionou costuras simétricas de braço e parte interna da coxa em `S`/`N`.

As issues abertas são pequenas e específicas. O PR #1 de LeCod101, "Fix missing-frame crashes and incorrect head drift in sprite sheet QC", continua aberto. A Issue #2 é um agradecimento de alguém que já usa o starter `cozy_48` em um protótipo SRPG. A Issue #3 pede simplesmente personagens pixel de jogos. Para um repositório de cinco dias com mais de mil estrelas, três issues abertas e um PR pendente é uma fila silenciosa — o impulso ainda não corresponde a uma comunidade visível de colaboradores.

## Onde não confiar totalmente nos números da capa

- A própria matriz admite a exceção. No `MATRIX_META.json`, as duas amostras `heroic_128` de xianxia e fantasia ocidental registram 3.66% e 3.75% de leak, enquanto a maioria das outras células fica entre 0.00% e 0.42%. A manchete "0.00% de leak" vale para os casos side2 citados, não para todos os ativos do repositório.
- "100% clean-room, zero cortes" é a auditoria do próprio autor. A divisão CC0/MIT é clara e útil, mas as contagens de quadros e percentuais de leak são autorrelatados, não verificados por um benchmark externo.
- Ainda exige Nano Banana 3. O Modo B ("retransmissão web sem API") permite usar Gemini / Flow / AI Studio manualmente e colocar as imagens em `raw/`, mas dá mais trabalho manual do que o modo automático.
- O espelhamento automático é um truque de orçamento, não uma verdade universal. Designs assimétricos viram bem; personagens com gestos específicos talvez precisem gerar os dois lados.
- Ele exporta sprites, não um jogo. O guia de motores traz pivôs e FPS para Godot 4, Unity, Phaser 3 e RPG Maker, mas cenas, água e camadas de jogo vivem em repositórios complementares separados.

## Conclusão

> **Ideal para** desenvolvedores indie que já usam Nano Banana 3 e querem um fluxo de sprites reproduzível com números reais: uma referência de estilo, manequins IK CC0, extração sem perda e campos de QC honestos. O ciclo de uma chamada do `side2` e as 14 ações são as peças mais diretamente reutilizáveis.
>
> **Não espere** um sistema de personagens pronto. O repositório dá uma régua forte e uma biblioteca cuidadosa, mas você ainda escolhe o personagem, aprova a direção piloto e convive com as assimetrias espelhadas. Verifique os números de leak no seu próprio nível antes de confiar no cartaz.

Teste com `git clone` em `.agents/skills/`, abra o `viewer/index.html` via `python3 -m http.server` e rode uma direção piloto antes de pagar pela folha completa de oito direções.
