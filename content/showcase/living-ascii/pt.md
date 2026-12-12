---
slug: living-ascii
name: living-ascii
summary: Uma foto vira 160 mil fios balançados pelo vento e depois um loop ASCII sem emenda — MIT, three.js e uma skill para o Claude Code.
category: experiment
tags: [Three.js, GLSL, ASCII, Código aberto, Claude Code]
author: Yusen (yusen-dev)
externalUrl: https://github.com/yusen-dev/living-ascii
publishedAt: 2026-12-12
updatedAt: 2026-12-12
facts:
  - key: author
    value: Yusen (yusen-dev)
  - key: license
    value: MIT · grátis
  - key: strands
    value: 160.000 por quadro de 1080×1772
    highlight: true
  - key: glyphs
    value: 32 glifos de traço · 8 ângulos × 4 espessuras · células de 5×7 px
  - key: loop
    value: 12 s · 30 fps · sem emenda por construção
  - key: render time
    value: ~10 min por loop de 12 s com 1080 px de largura
  - key: needs
    value: Node 18+ · navegador com WebGL2 · ffmpeg incluído
  - key: stars
    value: 391 · 13 forks (2026-12-12)
  - key: reach
    value: 220 mil visualizações · 8,2 mil curtidas no X
sources:
  - title: Yarry no X — post de demonstração do living-ascii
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

## Um clipe de 13 segundos que faz o que filtros ASCII não fazem

O post que viralizou começa com uma reclamação: quase todo filtro ASCII apenas força a imagem dentro de uma grade de caracteres, e quando ela se mexe o resultado fica duro e se desfaz em ruído. Aí vem a alternativa: uma foto reconstruída como cerca de 160 mil fios que balançam, com cada traço ASCII girando para acompanhar o fio que está embaixo. De longe parece um campo ao vento; de perto são caracteres em movimento.

A afirmação é fácil de conferir, porque o projeto é MIT e roda local. Clonei o repositório, subi o servidor e abri a amostra padrão em 1080×1772. O próprio indicador na tela confirma o que o vídeo sugere: 160 mil fios, vento a 51°, caracteres de cinco por sete pixels.

É aí que está a ideia inteira. Quase toda ferramenta de "vídeo ASCII" é pós-processamento: mede o brilho, escolhe um caractere, anima os caracteres. O living-ascii anima primeiro um campo de fios e depois desenha os caracteres por cima. A camada de caracteres não produz o movimento: ela é recalculada a partir dos fios a cada quadro.

![A mesma grama em três etapas: a foto, 160 mil fios e os glifos de traço](/showcase/living-ascii-pipeline.jpg)

## Três passadas, e a foto escolhe o vento

1. **Ler a foto como um campo.** A imagem é reduzida para 640 px de largura e assada numa textura de quatro canais: luminância muito desfocada (cristas), luminância pouco desfocada (tufos) e um vetor de direção de ângulo dobrado vindo de um tensor de estrutura. Os fios crescem perpendiculares ao gradiente de luminância, então o grão da foto vira o grão do campo.
2. **Reconstruí-la como fios.** Cerca de 160 mil fitas de sete segmentos em 1080×1772, cada uma carregando a cor da área que cobria em repouso.
3. **Desenhar caracteres por cima.** Uma segunda passada registra a direção de cada fio por célula de 5×7. A célula escolhe um de 32 glifos de traço (8 ângulos × 4 espessuras), ajustados para que cada espessura acenda o mesmo número de pixels em qualquer ângulo. Sem isso, fios horizontais pareceriam mais escuros que os diagonais.

O vento padrão não é uma constante: é a direção dominante da textura da foto. Por isso a grama da amostra já se inclina a 51° e a animação a empurra para onde a imagem já apontava. A luz segue a mesma lógica: um sol gira em torno da direção de luz da própria imagem, e um valor em graus pode movê-lo.

Essa é a diferença entre uma imagem com filtro e uma imagem com direção de vento.

## Como fica em 1:1 e por que o celular decide

Minha primeira surpresa foi que, em resolução cheia, os caracteres quase não se leem. Uma célula de 5×7 num quadro de 1080 px é uma tela mosquiteiro: o que se vê é uma matriz de pontos colorida, não letras. Não é defeito, é a distância de visualização para a qual a coisa foi desenhada. Reduza o quadro para a largura de um celular e os traços voltam a se fundir em grama.

A verificação do próprio autor se apoia nisso. Pegue dois quadros separados por meio segundo, reduza para 360 px de largura e compare: se o PSNR ficar perto de 29 dB o balanço é sutil demais; em torno de 25 dB ou menos ele aparece. Rodei essa checagem na amostra padrão e deu 20,35 dB, ou seja, o movimento é inconfundível mesmo numa largura em que nenhum caractere é resolvido.

No modo `flow` — os fios sem a camada de glifos — o mesmo quadro parece fotográfico. É o melhor argumento de que quem faz o trabalho são os fios, não o filtro.

![A camada ASCII com 1080 px de largura, onde cada caractere é um ponto de 5×7](/showcase/living-ascii-ascii.jpg)

A amostra padrão é vertical, 1080×1772, e é por isso que os papéis de parede publicados são um recorte de desktop em 3840×2160 e outro de celular em 1290×2796. Renderize no tamanho em que você vai mostrar: os glifos têm cinco pixels e ampliá-los devolve os caracteres a uma pasta disforme.

## Onde falha, de forma visível

O README é honesto: prédios, rostos e texto funcionam pior porque os fios borram contornos duros. Testei com o próprio logotipo do projeto. Em 1080×450 ele gerou 40.632 fios e o resultado falha exatamente como previsto: os vazados das letras se fecham, as bordas brilham e a linha pequena embaixo vira um borrão de pontos. Tipografia legível não sobrevive a esse processo.

O segundo limite é o fluxo de trabalho, não o shader. Não existe aplicativo hospedado. Você roda `npm start`, coloca uma imagem em `input/` e controla tudo por parâmetros de URL (`img`, `wind`, `light`, `amp`, `density`, `width`, `height`, `focus`, `t`, `export`). Um loop de 12 segundos a 1080 px leva uns dez minutos, e a aba do navegador precisa ficar na frente o tempo todo enquanto renderiza quadro a quadro e envia PNGs para um servidor local que chama o ffmpeg. É uma ferramenta para deixar rodando, não um brinquedo web.

![O logotipo do projeto passando pelo processo: vazados fechados, texto pequeno sumido](/showcase/living-ascii-text.jpg)

Não há painel, nem galeria de presets, nem jeito de pré-visualizar sua própria imagem sem editar a URL. Dois pull requests da comunidade — um painel de upload e uma correção para as exportações não se sobrescreverem — continuavam sem merge na data deste texto.

## O arquivo de skill é a documentação de verdade

O arquivo mais útil do repositório não é o README, e sim `SKILL.md`, que deixa o Claude Code fazer o trabalho inteiro: julgar se a imagem serve, ajustar vento e luz, exportar e verificar. As checagens são concretas: loop sem emenda com `npm run check`, movimento no tamanho de celular via PSNR, cor comparada por faixas de brilho, nenhum ponto preto.

Ele também traz uma lista de "armadilhas já resolvidas — mantenha resolvidas" que parece tecido cicatricial de versões anteriores:

- O MSAA extrapola varyings um pouco fora de 0–1, `pow()` devolve NaN e o mipmap espalha isso em quadrados pretos.
- Qualquer termo em movimento que não se repita um número inteiro de vezes por loop quebra a emenda.
- Ruído que deriva precisa de uma função periódica com período inteiro.
- Os traços precisam ser ajustados para que cada espessura acenda o mesmo número de pixels em todos os ângulos.
- Altas luzes mantêm a saturação e só puxam para creme quente no topo; branquear perde a cor, saturar parece neon.
- Sombras mantêm traços finos e um brilho para ler como cor escura, não como preto.

A frase mais valiosa do projeto é a que avisa para não "consertar" a falta de brilho aumentando a exposição ou a saturação dos traços, porque foi assim que versões anteriores ficaram estouradas e fluorescentes. É um erro específico, registrado para não ser repetido.

## Recepção: salvo como técnica

O post fez o que o clipe prometia: cerca de 220 mil visualizações, 8,2 mil curtidas e 6,2 mil salvamentos em dois dias. A proporção de salvamentos é o dado interessante: as pessoas guardaram o método, não só o vídeo. O Codrops destacou no Discover, e o repositório está em 391 estrelas e 13 forks.

Essa distância entre visualizações e estrelas combina com o formato: é um renderizador local com loop de dez minutos, não um site para testar em um clique.

O efeito mais revelador é o reúso a jusante. Outro projeto, o paprika3d, distribui o living-ascii como modelo de skill e acrescenta uma passada ASCII em tempo real para cenas 3D, o que sugere que o método — primeiro fios, depois glifos — viaja mais longe que a demo.

## Veredito

> **Use para** grama, trigo, pelos, cabelo, juncos, tinta e pinceladas, água mexida pelo vento: qualquer foto que já tenha uma direção para o vento seguir. Renderize no tamanho em que será exibida.
>
> **Evite para** retratos, prédios, tipografia e capturas de interface. O processo come bordas duras por projeto, e nenhum ajuste as traz de volta.

O custo de entrada é um Node instalado, dez minutos por loop e uma aba de navegador que você não pode tocar. Em troca vem o que quase nenhum filtro ASCII tem: caracteres presos a algo que realmente se move.
