---
summary: "O guia de Kensei em 15 passos para modelos 3D prontos para jogo: props por código, personagens com Tripo ou GPU local, rigging grátis."
tags: [Claude Opus 5.5, Blender, Tripo, Desenvolvimento de jogos, Fluxo grátis, Tutorial]
facts:
  - key: author
    value: Kensei · @0xKense1
  - key: stack
    value: Claude Code · Opus 5.5 · Blender · Tripo / Hunyuan3D 2.0
  - key: cost per character
    value: $0,60 · uma vista múltipla do Tripo, 60 créditos
    highlight: true
  - key: free legs
    value: Props em Python · rig, pesos, clipes e exportação no Blender
  - key: local GPU run
    value: ~4 min por personagem · placa de 8 GB
  - key: tri budgets
    value: 40k herói · 3k multidão · 20k limite do Roblox por mesh
  - key: proof
    value: Boat Kid — 24 ossos + 2 de tecido · 5 clipes · IK de mãos nos remos
  - key: reception
    value: 586K visualizações · 3.032 salvamentos em três semanas
---

## A afirmação

Em 6 de novembro de 2026, Kensei — um "context engineer" autodeclarado com cerca de 2.200 seguidores — publicou um artigo de 15 passos com uma frase feita para começar briga:

> Quem diz que 3D é difícil é a mesma pessoa que está te vendendo o curso. Eu fiz de graça.

O fluxo por trás do slogan é bem mais estreito. Ele divide cada objeto pelo modo como você o faria à mão: "Use código para tudo que dá para medir com uma régua e um gerador para tudo que você teria que esculpir". Caixotes, armas, casas, veículos e quarteirões inteiros são escritos em Python e construídos pelo Blender. Personagens e criaturas vêm de um gerador imagem-para-3D — Tripo se você paga por modelo, Hunyuan3D 2.0 se tem GPU — e depois passam o resto da vida dentro do Blender: limpeza, esqueleto, pesos, clipes, exportação.

Ele também é honesto sobre o limite: "O Opus é ruim em copiar uma forma orgânica de uma imagem: um personagem feito por código sai como um robô de brinquedo".

## O que ele realmente entregou

Não é uma pasta de cubos de teste. As imagens do artigo — legendadas "replayed from the real files", reproduzidas dos arquivos reais — incluem uma menina de sobretudo (Boat Kid), um pistoleiro de blocos em uma moto (Shade), uma exploradora de 70.000 triângulos (MILA), um mafioso, um avião de brinquedo, dois gatos e um quarteirão inteiro de personagens de fundo.

O recibo mais limpo é o Boat Kid: uma única geração multivista do Tripo por $0,60, limpa e decimada para 40.000 faces, 24 ossos mais 2 ossos de tecido, 5 clipes escritos como código, remando no Unity com IK de mãos nos remos.

Shade usou 3 vistas e 60 créditos: 39.306 triângulos, 24 ossos, 16 clipes. Os personagens da cidade não custaram nada — 15 modelos numa GPU de notebook de 8 GB, 40.000 triângulos cada, mais uma cópia de 3.000 triângulos para multidões. Ele fez as cópias leves porque 238 modelos completos na tela rodavam a 9 fps.

![Boat Kid: a folha de conceito, o modelo de três vistas do Tripo e o personagem no jogo](/showcase/opus-blender-tripo-boat-kid.jpg)

## As duas perguntas que não paravam de chegar

Boa parte do guia existe para responder duas perguntas dos leitores, e as duas têm a mesma raiz: uma ferramenta que consegue olhar uma imagem, mas não consegue medi-la.

- **Por que props feitos a partir de uma folha de IA saem como caixas flutuando?** Porque a folha está em perspectiva, com sombras, e as vistas discordam entre si — um bipé dobrado numa vista e aberto em outra. O Claude vê a imagem, mas não mede, então chuta coordenadas e as peças não se encontram. A solução é sem graça: pedir vistas ortográficas planas, separar a folha multivista em arquivos e escrever as dimensões antes de existir qualquer geometria. "Um número errado aqui custa uma linha", ele escreve. "Depois de modelar, custa refazer."
- **Por que a roupa estica quando o personagem se move?** Porque o gerador entrega uma única casca fundida: o casaco soldado às pernas, as mangas às mãos. Os pesos automáticos não distinguem tecido de corpo, então um braço levantado arrasta o casaco e o peito. A solução não é um auto-rig melhor; é dividir a casca em partes etiquetadas e definir pesos por regras.

É aí que o artigo fica útil: as falhas são o currículo, não um extra. Há uma seção final de sintomas — segunda cara na nuca, cauda extra, botas apontando para trás, discos brancos por normais de comprimento zero — e cada um volta para o passo que o evita.

## Três rotas, um pipeline

Ele não finge que existe uma ferramenta mágica. A rota depende do objeto e do orçamento:

| Rota | Para que serve | Custo | Onde quebra |
| --- | --- | --- | --- |
| Python no Blender | props, prédios, veículos, móveis | $0 por modelo | formas orgânicas viram robôs de brinquedo |
| GPU local (Hunyuan3D 2.0) | personagens e criaturas a partir de uma folha | $0, mas precisa de GPU | versões de 8 GB amaciam rostos e fundem mãos; teto de 40k faces; a licença exclui UE, Reino Unido e Coreia do Sul |
| API do Tripo (multivista) | personagens e criaturas com textura | $0,20–$0,60 por modelo | um gato detalhado voltou com 1.974.649 triângulos e ainda precisou de limpeza |

Os passos 08 a 15 — limpar, dividir, articulações, pesos, testes de pose, clipes, exportar — são iguais nas três rotas e grátis no Blender. Esse é o argumento real do texto: o gerador é o menor item da conta, e a parte que todo mundo diz que é difícil, o rigging, é a que agora dá para escrever como regras.

![Três rotas de entrada, um pipeline de saída — o mapa do artigo](/showcase/opus-blender-tripo-map.jpg)

## As regras de peso que consertam a manga

A página para a qual outro criador manda explicitamente seus leitores é a dos pesos. A sequência é específica o bastante para copiar:

1. Divida a casca fundida em partes antes de existir qualquer osso.
2. Etiquete as partes por posição além de cor. Um remendo escuro do casaco marcado como "cachecol" segue o cachecol e deixa um buraco nas costas.
3. Coloque as articulações numa grade que dê para ler. Um ombro 3 cm mais alto estica a manga inteira.
4. Use os nomes de ossos do Mixamo (Hips, Spine, LeftArm…) para o importador Humanoid do Unity mapear o rig sozinho. Animais usam articulações próprias e entram como Generic.
5. Nunca suavize pesos entre duas partes etiquetadas. A suavização vaza o osso da mão para dentro do casaco e puxa um espinho. Suavize só em ombros, cotovelos e joelhos, dentro de uma mesma parte.
6. Mescle vértices antes de pintar pesos. Vértices duplicados na costura recebem pesos diferentes e abrem ao mover.

Ele também publica a falha do próprio conjunto de regras. Neste personagem, as regras consertaram a roupa mas pioraram o giro da cabeça e o passo: a gola, com peso no peito, encosta na cabeça, e o peso do quadril desce pelas coxas. O passo 12 é um teste de pose em que essas costuras são corrigidas vértice por vértice. "Uma pose que parece errada ainda precisa dos seus olhos", ele escreve.

![Pesos automáticos à esquerda, pesos por regras à direita](/showcase/opus-blender-tripo-weights.jpg)

## A conta: quatro minutos, quarenta mil triângulos, sessenta centavos

Os preços são desarmantemente concretos:

- O Tripo vende 1 crédito por $0,01. Um modelo multivista custa 20–30 créditos como geometria pura, mais 10–30 de textura. Com textura detalhada, conte uns 60 créditos: $0,60. Tarefas que falham ou são canceladas não são cobradas.
- O Tripo também vende retopologia (10–40 créditos) e auto-rig (25 créditos). Os passos 08 a 12 fazem as duas coisas no Blender de graça, e é aí que está a maior economia.
- Numa placa de notebook de 8 GB, o Hunyuan3D 2.0 levou cerca de 4 minutos por modelo. A especificação oficial pede 16 GB de memória de vídeo; a versão portátil troca detalhe por caber na placa menor.
- Os orçamentos de triângulos são os que os motores realmente aplicam: 20.000 por mesh no Roblox, 40.000–70.000 para um herói de Unity, 3.000 para multidões.

A comparação dos gatos é a imagem mais clara da troca: o mesmo animal tem 40.000 triângulos na GPU local e 1.974.649 na vista múltipla detalhada do Tripo. Nenhum está errado. Um é um asset de jogo; o outro é um escaneamento do qual ainda é preciso fazer um asset de jogo.

![O mesmo gato, duas rotas: 40.000 triângulos numa GPU de 8 GB, 1.974.649 do Tripo](/showcase/opus-blender-tripo-cat.jpg)

## O que os leitores fizeram com isso

O artigo não é um golpe viral; é um post para salvar e usar depois. Em três semanas, acumulou 586.862 visualizações, 1.140 curtidas e 3.032 salvamentos, com 118 reposts, 14 citações e 14 respostas. A razão salvamentos/curtidas, de cerca de 2,7 para 1, denuncia: as pessoas estavam arquivando para executar, não aplaudindo.

As atualizações seguintes parecem um diário de trabalho, não uma volta triunfal. Um dia depois ele postou uma única geração do Tripo limpa e rigada no Blender (23.930 visualizações). Dois dias depois passou o mesmo personagem pelo Fable 5.2 e pelo Opus 5.5 e publicou as duas contas: o Fable levou 36 minutos, 25 ossos e 2 clipes por cerca de $61; o Opus levou 21 minutos, 25 ossos e 8 clipes por cerca de $28. A dica daquele teste é a frase mais copiável do fio: "faça ele conferir o próprio trabalho com números: empunhadura a menos de 1 cm da palma, exatamente 2 olhos na textura, esticamento da capa abaixo de 3x".

A avaliação externa mais forte veio de outro criador. Em 27 de novembro, RhinoX publicou um curso completo de 3D (36.173 visualizações) e, exatamente no passo em que personagens gerados costumam desmoronar, mandou os leitores para Kensei: "Roupa que estica quando o braço se move é o problema mais comum de personagens gerados. A solução são regras de peso por parte do corpo, e @0xKense1 cobre isso passo a passo".

A atualização do próprio Kensei em 27 de novembro é a mais prática: o mesmo pipeline reconstruído com repositórios gratuitos — rembg para tirar o fundo, o SDK Python do Tripo, Blender MCP, Expy Kit para uma hierarquia de ossos pronta para jogo, retargeting e Wiggle 2 para tecido, render por CLI e as ferramentas de Blender da Epic para Unreal —, mais "13 repositórios gratuitos" e o prompt do Claude Code nos comentários.

## Onde ainda quebra

- **Não é um clique.** Você precisa de um plano pago do Claude, Claude Code, Blender e uma API key ou GPU. Cada passo fica salvo como um arquivo `.py` para poder ser repetido, o que significa manter um pequeno pipeline em vez de apertar um botão.
- **A malha gerada não tem geometria sobrando.** Giros grandes de ombro rasgam a axila; ele recomenda manter os giros perto da pose de repouso. Roupa, gola e quadril ainda precisam de trabalho manual nas costuras depois das regras.
- **A rota local tem fronteira de licença.** A licença do Hunyuan3D 2.0 exclui a UE, o Reino Unido e a Coreia do Sul. Para trabalho comercial nesses mercados, essa rota está fora.
- **Gerações pagas punem entradas ruins.** Uma vista na ranhura errada pode dar ao personagem uma segunda cara na nuca; isso é um refazer pago. Confira as vistas antes de enviar.
- **Os limites do motor não são sugestões.** O Roblox limita um mesh a 20.000 triângulos e quatro ossos por vértice; 1024 px é o tamanho seguro de textura; malhas com rig devem exportar com Apply Transform desligado porque a própria documentação do Blender marca isso como quebrado com armaduras.
- **Os $0,60 são só a geração.** Não incluem o plano do Claude, seu tempo nem a limpeza que torna a malha utilizável. Props são de fato grátis por modelo; personagens são baratos, não grátis.

## Veredito

> **Recomendação principal**
>
> Leia como um manual de campo, não como uma promessa. Se você precisa de props, prédios ou veículos, a rota Python é o fluxo 3D gratuito mais confiável publicado até agora. Se precisa de personagens, reserve $0,60 e uma tarde para o primeiro — o dinheiro é trivial, o trabalho real é a pintura de pesos.

Se você copiar só seis coisas:

1. Peça vistas ortográficas antes de qualquer outra coisa.
2. Escreva as dimensões e confira você mesmo.
3. Uma parte por prompt, numa sessão nova.
4. Coloque as regras que não mudam no `CLAUDE.md`, não em cada prompt.
5. Divida e etiquete a casca antes do rig; nunca suavize pesos entre partes.
6. Faça o modelo se verificar com números e, mesmo assim, olhe o render.
