---
slug: alderford
name: Alderford
summary: O ARPG isométrico de 7 dias de Meng To com GPT-6.3 Astra, Muse Video 2 e Tripo3D, e os três arquivos de skills onde estão as lições reais.
category: experiment
tags: [GPT-6.3 Astra, Three.js, Tripo3D, Muse Video 2, Agent Skills, Jogo de navegador]
author: Meng To (@MengTo)
externalUrl: https://x.com/MengTo/status/2134258391199690925
publishedAt: 2026-12-20
updatedAt: 2026-12-20
facts:
  - key: author
    value: Meng To (@MengTo) · fundador da Design+Code e aura.build
  - key: models
    value: GPT-6.3 Astra · Muse Video 2 · Tripo3D
  - key: build time
    value: 7 dias · sozinho · um clipe de 90 segundos
    highlight: true
  - key: stack
    value: Three.js em canvas HTML5 (segundo post de 18 de dez.)
  - key: skills
    value: 3 novas skills de Alderford · game-vfx · character-rig · aaa-realism-persistence
  - key: license
    value: MIT · repositório MengTo/Skills (11,3 mil estrelas)
  - key: local test
    value: verificações Node de game-vfx · 7/7 aprovadas (2026-12-20)
  - key: playable
    value: Sem link jogável no post · sem modelos nem código do jogo no repositório
  - key: reach
    value: 115 mil visualizações · 2,3 mil curtidas · 1,7 mil salvamentos (2026-12-20)
sources:
  - title: Meng To no X — o post da Alderford (7 dias, Astra 6.3, Muse Video 2, Tripo3D)
    url: https://x.com/MengTo/status/2134258391199690925
    publisher: X
    date: 2026-12-19
  - title: Meng To no X — rigging de personagens Tripo3D, incluindo as oito pernas da Rainha Aranha
    url: https://x.com/MengTo/status/2133991809546346559
    publisher: X
    date: 2026-12-18
  - title: MengTo/Skills — skills de jogo da Alderford
    url: https://github.com/MengTo/Skills#alderford-game-skills
    publisher: GitHub
  - title: game-vfx SKILL.md — fluxo de feitiços de vídeo para Three.js e teste de condutividade da água
    url: https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/game-vfx/SKILL.md
    publisher: GitHub
  - title: Developers Codex — uma leitura prática das skills de jogo da Alderford
    url: https://developerscodex.com/alderford-game-skills/
    publisher: Developers Codex
    date: 2026-12-19
cover:
  src: /showcase/alderford.jpg
---

## O tweet tem três linhas; as notas de construção estão no repositório

Em 19 de dezembro de 2026, Meng To — fundador da Design+Code e da aura.build — publicou um vídeo 4K de 90 segundos com três frases: passou 7 dias construindo este ARPG isométrico com Astra 6.3, levou os efeitos de feitiço do Muse Video 2 para o Three.js, fez todos os personagens no Tripo3D e abriu as skills em `github.com/MengTo/Skills#alderford-game-skills`.

O README dá ao jogo o nome de Alderford. O post não traz link para uma versão jogável, repositório do jogo nem preço. O que ele traz é um commit: três novas skills de agente entraram no MengTo/Skills às 11:37 UTC de 19 de dezembro, 26 minutos antes do tweet.

Na hora em que escrevo, o post tinha cerca de 115 mil visualizações, 2.262 curtidas, 1.732 salvamentos e 129 respostas; o repositório tinha 11.297 estrelas e 1.259 forks. Esses números do repositório são da coleção Skills inteira — landing pages, filmes e vários jogos —, não só da Alderford. Vale não misturar.

![Ashwyrm, nível 1, em uma ponte de madeira encharcada pela chuva perto de um riacho e de um barco, com a HUD de Alderford na parte de baixo](/showcase/alderford.jpg)

## O quadro mostra uma HUD de ARPG concreta; 90 segundos ainda não o tornam jogável

O quadro está cheio de coisas que um jogador reconhece: chuva sobre um riacho na floresta, uma ponte de madeira, um barco atracado, um herói chamado Ashwyrm no nível 1, barras vermelha e azul em 100/100, barra de experiência em 0/100, sete ícones redondos de menu no canto superior direito, seis espaços de habilidade mais dicas de esquiva e utilidade na parte de baixo, e um aviso de interação: "Inspect the crossing". É uma interface legível, não um prancha de clima. Um post de 18 de dezembro acrescenta que os dois chefes rodam em Three.js sobre um canvas HTML5, e que o sistema de rigging feito com Tripo3D e Blender anima cada parte separadamente, até as oito pernas da Rainha Aranha.

Não consegui jogar. Até 20 de dezembro não há link público no post nem no README, então não posso falar de controles, sensação de combate, taxa de quadros, câmera, saves ou de se o loop completo existe. O clipe de 90 segundos prova a aparência; uma versão jogável seria necessária para provar o jogo. Até ela aparecer, encare Alderford como uma mostra bem iluminada do trabalho do autor, não como uma demo lançada.

## O que Meng To de fato aprendeu está escrito nas três skills

O README diz sem rodeios: "Passei 7 dias construindo Alderford, um ARPG isométrico. Estas são as três skills por trás dos feitiços, dos personagens e do trabalho que foi preciso para o mundo parecer real." Ao ler, a construção deixa de parecer truque de mágica. Cada arquivo é uma lista de falhas específicas para pegar.

- `game-vfx` começa com uma regra concreta: "Na Alderford, você pode colocar água sob uma matilha, esperar o último lobo pisar e eletrocutar todos com um só lançamento. Uma mariposa sobre a mesma poça sai ilesa." A skill trata de fazer essa diferença sobreviver ao áudio mudo, aos efeitos reduzidos e à câmera normal do jogo — não só de deixar o raio brilhante.
- `character-rig` abre avisando que "um monstro chamado de goblin no feedback pode ser o grandão com martelo de uma caverna", e depois traz uma tabela de sintomas: peitoral flutua ao girar, espada atravessa a palma, dedos dos pés afundam só em escadas, aranha arrasta as oito pernas, inimigo grande acerta antes de o porrete chegar, segundo inimigo congela junto com o primeiro. São notas de uma construção real, não um prompt genérico.
- `aaa-realism-persistence` é a mais citável: "Se o herói some atrás de um troll, reproduza essa sobreposição antes de polir a cachoeira." E sobre parar: "Um build que termina, um timer que expira numa ferramenta, uma bela imagem parada, uma contagem de linhas e uma nota que você mesmo se dá não são testes de conclusão adequados." É uma resposta direta ao jeito como agentes de código declaram vitória cedo demais.

Essa é a parte mais forte do lançamento. O tweet vende um jogo feito em sete dias; o repositório entrega a lista de falhas desses sete dias.

## "Do Muse Video 2 para o three.js" é um estudo medido, não um botão de exportar

A frase soa como um pipeline de conversão. `references/video.md` descreve algo mais lento: escolher um único assunto e uma visão fixa que corresponda à câmera do jogo, gerar um clipe com um intervalo parado antes e depois, medir os timestamps com `ffprobe` e mapear marcos — último filamento conectado, primeiro clarão, maior expansão, decaimento, último resíduo — para parâmetros ao vivo do shader. O texto diz para tratar o clipe como estudo de movimento e, se só houver uma descrição, construir e testar contra a descrição. Também avisa para rejeitar referências em que o chão flutua ou a mão muda de forma, e para não publicar o clipe original nem os assets do jogo junto do fluxo.

Então o fluxo real é vídeo de referência → notas medidas de tempo e forma → geometria, materiais e luz feitos à mão em Three.js, com ajuda do agente. Isso é mais crível que "vídeo para código", e dá mais trabalho do que a legenda sugere. O commit não adiciona clipe do Muse, sequência de texturas nem conversor automático de vídeo para shader.

## A única parte que eu mesmo consegui rodar

Baixei a pasta `game-vfx` e rodei os dois comandos que o SKILL.md indica, no Node 24.22.2:

```
node scripts/water.mjs
node --test scripts/check.test.mjs
```

`water.mjs` retornou um lançamento `spring-7` que atinge `wolf-1` direto e chega a `wolf-2` por um caminho de água. O arquivo de testes rodou 7 testes; todos os 7 passaram em cerca de 49 ms. Os casos cobrem um acerto ao vivo que respeita curva e camada, paredes, degraus, alcance e expiração bloqueando um caminho, um lançamento a seco que não acha alvos e dados inválidos que falham alto em vez de truncar alvos em silêncio.

Isso verifica a regra de exemplo e seu harness de testes — uma peça real, embora pequena, do lançamento. Não é o sistema de combate da Alderford: as fixtures são uma poça de brinquedo. `character-rig` e `aaa-realism-persistence` são checklists em prosa sem testes executáveis no commit. O repositório não traz modelos, skins nem código da Alderford. O Developers Codex, que também rodou o helper, chegou à mesma divisão: a lógica publicada roda, mas o tempo de construção e a atribuição dos modelos não puderam ser confirmados de forma independente.

## Onde a evidência para

| Afirmação | De onde vem | O que resolveria |
| --- | --- | --- |
| 7 dias para construir | O post e o README de Meng To | Histórico de commits, logs de sessão ou um time-lapse |
| Código escrito com Astra 6.3 | O post de Meng To | Prompts e transcrições de sessão |
| Todos os personagens feitos no Tripo3D | O post de Meng To | Os modelos reais e o pipeline de assets |
| Efeitos de feitiço foram do Muse Video 2 para o three.js | O post de Meng To mais `video.md` | Um clipe-fonte junto do efeito ao vivo e notas de construção |
| Alcança "realismo AAA" | O nome da skill `aaa-realism-persistence` | Um build jogável testado em cenas, luzes e dispositivos |
| As skills carregam lições reais de produção | Três SKILL.md num repositório MIT | Uso independente além da fixture de um autor |

- "Realismo AAA" é a meta da skill, não um selo de qualidade certificado.
- O clipe 4K de 90 segundos é um vídeo promocional; não mostra regularidade de quadros, latência de entrada, tempos de carregamento nem comportamento num notebook médio.
- Nenhum custo, uso de tokens ou detalhe de hardware foi compartilhado, então o número de sete dias não tem orçamento associado.
- A licença MIT cobre o texto e os scripts das skills; não torna modelos do Tripo3D nem clipes do Muse livres para reutilização.

## Veredito

> **Leia os três arquivos de skills e trate o clipe como trailer.** Se você constrói jogos em Three.js com um agente de código, `game-vfx`, `character-rig` e `aaa-realism-persistence` são notas de campo raras de tão específicas. A regra da poça e da mariposa, a tabela de sintomas de rigging e a recusa em aceitar uma imagem bonita como trabalho concluído valem ser copiadas hoje.
>
> **Não chame de jogo lançado.** Não há link jogável, código do jogo nem modelos no lançamento; até alguém conseguir abrir no navegador e jogar, a promessa de sete dias e o rótulo "AAA" continuam sendo afirmações do autor.
