---
slug: real-pixel-art-games
name: How to Make Real Pixel Art Games with AI
summary: Oito regras para o pixel art feito com IA parar de parecer descuidado: uma grade, uma paleta e uma luz, com prompts para o agente.
category: learning
tags: [Pixel Art, Desenvolvimento de jogos, Agentes de IA, Prompts, Guia]
author: Ming Yin (@kalasoo) · Mopan
externalUrl: https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai
publishedAt: 2026-12-12
updatedAt: 2026-12-12
facts:
  - key: author
    value: Ming Yin (@kalasoo) · equipe Mopan
  - key: format
    value: 8 princípios · um prompt por princípio · demo jogável
    highlight: true
  - key: demo
    value: Knight Kitten · 320×180 ampliado ×3 · 64 cores
  - key: grid
    value: 640×360 recomendado · personagens de 64–96 px
  - key: palette
    value: 16–64 cores · 4–6 por material, com desvio de matiz
  - key: skills
    value: 5 skills de agente open source (MIT)
  - key: checks
    value: contar cores · ler em cinza · recortes em 1× e ampliados
  - key: reception
    value: 242 pontos · 165 comentários no Hacker News
  - key: reach
    value: 63,7 mil visualizações no X (post chinês)
sources:
  - title: Mopan — How to Make Real Pixel Art Games with AI
    url: https://mopan.ai/blog/how-to-make-real-pixel-art-games-with-ai
    publisher: Mopan
  - title: Ming Yin no X — post em inglês
    url: https://x.com/kalasoo/status/2131304167541256250
    publisher: X
  - title: Ming Yin no X — post em chinês
    url: https://x.com/kalasoo/status/2131305734633841081
    publisher: X
  - title: Discussão no Hacker News
    url: https://news.ycombinator.com/item?id=50849320
    publisher: Hacker News
  - title: WaytoAGI — tradução chinesa no Feishu
    url: https://waytoagi.feishu.cn/wiki/SEmQwI4CSiVenPkLNQfcEz7lnVJ
    publisher: WaytoAGI
cover:
  src: /showcase/real-pixel-art.jpg
---

## Comece pelo erro, não pelas regras

O guia abre com dois desenhos da mesma luta de Knight Kitten. O de cima é o que um pipeline de IA produz quando ninguém impõe limites; o de baixo é a mesma cena depois das oito regras. As legendas numeradas do painel superior são a parte mais útil do artigo inteiro:

1. Vida e pontuação com fonte do sistema.
2. Fundo esticado 1,6×, por isso borrado.
3. Degradês e faíscas de neon: mais de 197 mil cores.
4. Um brilho de tocha que não ilumina nada.
5. Um fundo que rouba o foco da luta.
6. Um golpe vetorial suave e rotacionado.
7. Um gatinho que não é pixel art: mole e grande demais.
8. Um morcego tirado de outro jogo.

O painel corrigido responde a quatro deles: uma única grade de 320×180 ampliada exatamente ×3, 64 cores, uma tocha que ilumina só as pedras próximas e uma distância pálida contra um primeiro plano escuro para a luta se ler.

Esse antes/depois ensina melhor do que qualquer lista, porque cada erro é um que o agente comete por padrão. O resto do artigo explica por que acontece e o que dizer no lugar.

![A mesma luta, antes e depois das oito regras](/showcase/real-pixel-art-before-after.jpg)

## O que a equipe realmente fez

Não é uma lista de teóricos. A equipe da Mopan conta que leu o que artistas de pixel art que trabalham de verdade escrevem e depois testou cada ideia nos próprios jogos, ficando só com as que sobreviveram. Os nomes citados são as referências de sempre: Pedro Medeiros (Celeste), Derek Yu, Slynyrd, Lucas Pope, além de projetos abertos como Emberwick e pixelcore.

Duas frases emprestadas explicam o problema todo. Medeiros, sobre por que a restrição é o ponto: «Ter poucos pixels significa que cada um é muito valioso… Você não vai conseguir mostrar tudo, simplesmente não vai». E sobre misturar resoluções: «Toda vez que alguém mistura resoluções de pixel art, um anjo morre». Celeste resolve com quarentena: a interface e o mapa 3D são em alta resolução, mas nunca dividem a tela com o mundo de pixels.

A equipe também é honesta sobre o limite: seguir as regras não garante um jogo bonito. Composição, tema e gosto continuam fazendo o trabalho pesado. Mas quebre uma regra e o resultado fica tosco. É uma promessa bem mais estreita e útil do que «a IA faz bom pixel art».

## As oito regras são oito formas de errar

O guia vai um princípio por erro comum, e por isso se lê como notas de campo, não como manifesto.

**Uma grade.** Escolha a tela em pixels de arte antes de desenhar: 320×180 como Celeste, ou 640×360, recomendado pela documentação do Godot porque escala em números inteiros para telas comuns. Depois desenhe cada asset para essa grade. Misturar tamanhos tem nome, mixels, e é o sinal mais visível.

**Escala inteira, câmera suave.** Amplie uma vez, ×2 ou ×3, com vizinho mais próximo. Um ×2,5 faz alguns pixels ocuparem dois pixels de tela e outros três, então os contornos engrossam e afinam ao mover. Para a câmera ficar suave, mova o mundo em pixels inteiros e aplique a fração restante na escala da tela.

**Uma paleta.** De 16 a 64 cores, com rampas de quatro a seis passos por material. Rampas boas desviam a matiz: sombras para azul e roxo, luzes para amarelo. O valor importa mais que a matiz: deixe a captura em cinza e o herói e os perigos ainda precisam se separar. O dithering suaviza o banding, mas o padrão tem de se mover com o mundo, senão ele rasteja.

**Uma luz.** Escolha uma direção, normalmente superior esquerda, e faça todo asset concordar. Ilumine com blocos planos, não com degradês. Os erros têm nome: o sombreado travesseiro escurece todas as bordas como se a luz viesse do espectador, o banding alinha as cores em escadas que expõem a grade, e um círculo amarelo semitransparente não é uma tocha.

**Profundidade por camadas.** Céu, montanhas distantes, árvores próximas, camada jogável, primeiro plano. O distante é mais pálido e lento; a camada jogável carrega o contraste. O erro amador mais comum é um fundo tão claro e ocupado quanto as plataformas; além disso, o primeiro plano nunca deve cobrir algo onde dá para ficar em pé.

**Movimento em pixels inteiros.** Anime quadro a quadro, segure poses-chave para dar peso e nunca rotacione ou escale sprites por código. Seis a oito quadros bastam para correr. Partículas descem pela paleta em vez de desaparecer com transparência.

**Arte gerada sobre a grade.** Modelos de imagem pintam a aparência do pixel art sem a grade: pixels de tamanhos diferentes, centenas de cores quase iguais, bordas moles. Ajuste cada imagem à própria densidade, pegue uma cor por célula (a mais comum, nunca a média), reduza à paleta e deixe a transparência dura. O aviso é direto: «A IA não faz ideia do que é um pixel».

**Regras como números.** Troque adjetivos por um brief: tamanho da tela, do tile, altura do personagem, paleta, direção da luz, contorno, ordem das camadas, quadros, fonte. «Pixel art» invoca a ideia média do modelo; números podem ser conferidos.

![Os oito princípios, uma peça cada](/showcase/real-pixel-art-principles.jpg)

## Eu contei as cores

O que dava para verificar sem conta era a contagem de cores, então recortei os dois painéis do jogo e contei valores RGB únicos. O painel «antes» tem 194.843 cores; o artigo diz 197 mil+. O painel «depois», no tamanho nativo de 960×540 — exatamente 320×180 em ×3 —, tem 66. O orçamento declarado é 64; as duas extras parecem artefato de exportação na borda.

É um detalhe pequeno, mas é a diferença entre uma sensação e uma especificação. Também explica por que o «depois» se lê como uma imagem só: é uma grade e uma paleta, não um monte de assets que por acaso combinam.

A demo é Knight Kitten e o link leva ao workspace da Mopan, que pede conta, então não pude testar o ciclo de caminhada nem os controles. No Hacker News testaram, e não foram gentis.

## O prompt é o entregável

A parte mais reutilizável é o brief que dá para copiar, porque transforma gosto em restrições que o agente consegue seguir. A versão completa é longa; a estrutura é o que importa:

- Tela 640×360, só escala inteira, o espaço extra mostra mais mundo.
- Tiles de chão 32×32, herói de 64 px, todo asset desenhado nessa escala.
- Uma paleta de 32–48 cores, 4–6 por material, escuros roxo, luzes amarelo, nenhuma outra cor.
- Luz da superior esquerda, manchas planas, sem degradê, sem sombreado travesseiro, lâmpadas como dois ou três anéis.
- Contornos mais claros no lado iluminado; nenhum no fundo.
- Céu, montanhas, floresta, camada do herói, primeiro plano escasso; mais longe é mais lento e pálido.
- Animação quadro a quadro, 6–8 para andar, sem rotacionar ou esticar sprites.
- Uma única fonte de pixels, em múltiplos inteiros.
- Evitar: linhas de CRT, pôr do sol synthwave, chuva de neon, cogumelos brilhantes, contorno preto em tudo.

Depois é preciso fechar o ciclo: faça o agente olhar e medir. Conte as cores na tela, confira se cada pixel de arte tem o mesmo tamanho, passe para cinza para testar legibilidade, recorte a área mais movimentada em 1× e ampliada, e entregue a um agente que não viu o jogo. Uma frase do pixelcore merece ser roubada: «A primeira versão que funciona é um blockout, não o entregável».

## As skills são o atalho

O artigo não finge que o prompt basta. Aponta cinco skills de agente com licença MIT, instaláveis com `npx skills add`: codixel (imagem de referência para folha de sprites animada), pixel-art-studio (o agente escreve um script que coloca cada pixel, depois revisa e corrige), pixelcore (pixel art com luz e camadas no próprio motor WebGL2), aseprite-ai-artist (desenha dentro do Aseprite) e sprite-stacking (quatro vistas viram uma pilha de fatias que gira).

A prova é Emberwick, uma demo de plataforma sem nenhum arquivo de imagem. Cada pixel é desenhado pelo código, numa grade de 640×360 com paleta de 72 cores, e o autor diz que foi «feita com Fable 5.2 e fal MCP em um dia». Parece feita à mão porque o código segue as regras, não porque o modelo deu sorte.

![Emberwick: sem arquivos de imagem, cada pixel desenhado por código](/showcase/real-pixel-art-emberwick.jpg)

## Recepção: a versão corrigida também é corrigida

O guia viajou. O post chinês tem 63,7 mil visualizações e cerca de mil salvamentos, o inglês foi publicado no Hacker News e o WaytoAGI traduziu e publicou no Feishu. No HN alcançou 242 pontos e 165 comentários: muita gente disposta a discutir por pixels.

A crítica é concreta, e por isso serve. Acharam subpixels no «depois» e um contorno de espada que pula entre um e dois pixels; alguém notou que o gatinho da demo troca a maça de mão no meio do ciclo de caminhada; outro disse que o texto parece assistido por LLM porque a expressão «, and» aparece 56 vezes. O criador do Pixel Snapper, uma das ferramentas citadas, acrescentou que alinhar não basta para material profissional.

A defesa é igualmente concreta. Quem não desenha diz que o guia finalmente dá algo verificável; um comentarista adorou Knight Kitten e pediu cem fases; outro aprendeu termos como parallax e valor. O resumo mais justo está no próprio fio: fazer um bom jogo de pixel art exige esforço real, com ou sem IA.

## Veredito

> **Use como** checklist antes de o agente desenhar qualquer coisa: uma grade, escala inteira, uma paleta, uma luz, camadas com profundidade, movimento em pixels inteiros, arte gerada ajustada à grade e um brief feito de números. Não vai dar gosto ao jogo, mas segura o descuido óbvio.
>
> **Não espere** que as regras sobrevivam ao contato com uma demo. O «depois» do próprio artigo ainda tem uma espada tremendo e um subpixel perdido, e o Hacker News os achou. As regras sobem o piso, não o teto.

O hábito mais útil do texto é o último: faça o agente olhar, contar e comparar, e depois olhar de novo. É também a única parte que melhora a cada jogo que você publica.
