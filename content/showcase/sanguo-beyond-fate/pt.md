---
slug: sanguo-beyond-fate
name: Sanguo: Beyond Fate
summary: Jogo tático HD-2D dos Três Reinos feito sozinho com programação por IA, Godot, Blender e NB3: a ordem de quatro passos, 149 verificações e dois bugs que elas pegaram.
category: experiment
tags: [Godot, Blender, NB3, HD-2D, Programação com IA, Jogo Indie]
author: AI的岔路口 (WeChat)
externalUrl: https://mp.weixin.qq.com/s/Jaesee7WwbwUm5f_VurUGQ
publishedAt: 2026-12-23
updatedAt: 2026-12-23
facts:
  - key: author
    value: AI的岔路口 · artigo do WeChat
  - key: version
    value: 0.9.8 · jogável do prólogo ao capítulo 3
  - key: scale
    value: 70 locais · 105 ruas · 529 fachadas
    highlight: true
  - key: models
    value: NB3 (Nano Banana 3) · programação por IA
  - key: stack
    value: Godot · Blender (scripts Python sem interface)
  - key: checks
    value: 132 scripts de jogo · 149 scripts de verificação automática
  - key: performance
    value: 60 fps · 2,640 quadros · 95% ≤ 17.1 ms
  - key: platforms
    value: Apenas macOS durante o desenvolvimento · 2560 × 1440
  - key: caveats
    value: Sem build pública · capítulos seguintes não feitos
sources:
  - title: AI的岔路口 — Como fiz um jogo dos Três Reinos HD-2D com programação por IA
    url: https://mp.weixin.qq.com/s/Jaesee7WwbwUm5f_VurUGQ
    publisher: WeChat
    date: 2026-12-23
cover:
  src: /showcase/sanguo-beyond-fate.jpg
---

## Um build 0.9.8 com 529 fachadas, relatado pelo próprio desenvolvedor

Em 23 de dezembro de 2026, a conta de WeChat AI的岔路口 publicou um diário de desenvolvimento em primeira pessoa sobre 《三国·天命之外》 — *Sanguo: Beyond Fate*, título provisório —, um jogo tático HD-2D dos Três Reinos feito com programação por IA, Godot, Blender e NB3 (Nano Banana 3). O autor afirma que do prólogo ao capítulo 3 o jogo roda de ponta a ponta, que o build local está em 0.9.8 e que mantém 60 fps em 2560 × 1440 por 70 locais, 105 ruas a pé e 529 fachadas de loja.

O artigo não traz link de download nem build jogável, apenas um vídeo de gameplay e cinco cards comparativos. Todos os números abaixo são, portanto, relato do autor; não consegui reproduzir nenhum. O que dá para verificar é o raciocínio, e essa é a parte mais rara.

![Cena noturna da ponte com interface de diálogo em inglês: "The shoal is north of here. Cross the river and you're behind the watchtower."](/showcase/sanguo-dialogue.jpg)

## O conselho real é uma ordem de quatro passos, não uma lista de ferramentas

O texto se propõe a explicar como não abandonar um jogo feito com programação por IA no meio do caminho. A resposta não é um modelo nem um prompt, mas a ordem em que o trabalho aconteceu:

| Passo | O caminho óbvio — e por que quebra | O que o build 0.9.8 fez |
| --- | --- | --- |
| 1. Definir o escopo | A IA amplia recursos sem parar; trocar a camada visual depois derruba a base | Prototipar do prólogo ao capítulo 3 em 2D simples no Godot e trocar só a camada de apresentação no fim |
| 2. Produzir a arte | Modelar 3D à mão não escala; geração livre perde escala e coerência | Scripts Python no Blender para o entorno; NB3 veste manequins brancos para os personagens em pixel |
| 3. Trocar a câmera | A perspectiva de rua fica bonita, mas esconde casas no tático | Perspectiva de 29° para explorar; ortográfica de 50° ao posicionar unidades |
| 4. Evitar regressões | Mais cenas significam mais quebras; testar a pé nunca cobre tudo | 149 scripts de verificação via linha de comando do Godot para bloqueio, oclusão e tempo de quadro |

O resto do texto segue essa ordem, porque as ferramentas são substituíveis e a sequência é o julgamento que se pode levar embora.

## Passo 1: cortar recursos antes que a IA corte o jogo por você

O aviso para a primeira semana é específico: no começo dá vontade de incluir política interna, construção de cidades e coleta de recursos, e um agente de programação vai estender cada uma dessas ideias com prazer. «Se você não colocar um limite, em poucos dias terá um monte de sistemas pela metade que brigam entre si», diz o artigo (traduzido do chinês).

O escopo foi cortado com força: sem política interna, sem construção, sem coleta, sem gacha. O combate guarda uma regra de ferro — **um general ocupa uma casa e o número de tropas é a única barra de vida**. Soldados comuns nunca agem sozinhos; encontros, duelos e batalhas usam o mesmo cálculo numérico.

Tão importante quanto isso é separar regras de apresentação. De 0.1 a 0.8, o jogo rodou de propósito com arte 2D mínima dentro do Godot enquanto o autor terminava o fluxo do prólogo ao capítulo 3, a evolução de classe, o domínio de facções e a compatibilidade com saves antigos, além de 12 faixas originais e sons de impacto que mudam conforme a arma. Quando a 0.9 trocou para cenas 3D com personagens em pixel, as regras e os saves quase não se mexeram: só os nós de apresentação foram substituídos.

## Passo 2: scripts de Blender para a cidade, NB3 para os manequins

![Card comparativo com duas fileiras de interiores HD-2D nas versões 0.9.3 e 0.9.8, rotulados Inn e Blacksmith](/showcase/sanguo-shop-interiors.jpg)

O autor trata o problema artístico como aritmética: modelar cenas 3D à mão e desenhar animações em pixel quadro a quadro não cabe em uma pessoa; deixar um modelo generativo improvisar perde perspectiva e estilo em dez imagens. A solução intermediária é pouco glamourosa e repetível.

Todo o entorno — casas de telhado, pontes de madeira e guarnições de margem, mais oito tipos de interior como estalagens, quartéis, farmácias e mercados militares — sai de scripts Python que pilotam o Blender sem interface e exportam GLB para o Godot. A altura das placas e a passagem junto ao balcão estão ligadas a parâmetros: quando, em alguma das 529 fachadas, o telhado fica apertado ou o balcão bloqueia a passagem, mudam-se dois parâmetros e roda-se de novo um comando do Blender, sem arrastar vértices na mão. Os scripts também assaram sombras de contato no chão de 92 cenas; sombras de árvores, luz de lanternas e reflexos da água ficam em tempo real no Godot, com uma segunda câmera para o reflexo. NB3 completou texturas de madeira, pedra e vegetação.

Os personagens exigiam controle mais rígido. Ciclos de caminhada gerados direto por imagem saem com escala inconsistente e pés escorregando, então o fluxo parte de um manequim branco comum e de uma folha-mestra que trava cores de roupa e acessórios. O NB3 preenche cinco direções, da frente às costas, em cartões de quatro quadros: a primeira metade referencia a folha-mestra e a segunda referencia a primeira, para conter a deriva entre quadros. As três direções restantes para a esquerda são espelhadas, e depois bolsa e mão da arma são conferidas separadamente.

![Folha de dezesseis quadros pixel de NPCs em quatro linhas: varrer, servir chá, carregar água e transportar carga](/showcase/sanguo-npc-actions.jpg)

Um script Python local corta a saída do NB3 em atlas de 1024 × 1024, células de 128 × 128 e ponto do pé fixado em (64, 110). No Godot eles viram billboards 3D em pixel voltados para a câmera, com sombra de contato; a caminhada usa 8 quadros por direção e a parada alterna 4. O script permite no máximo 1 pixel de ajuste de translação em cópias e rejeita a folha que não passa no controle de qualidade em vez de remendar o arquivo. Os pedestres receberam o mesmo tratamento para varrer, servir chá, carregar água e mover carga.

## Passo 3: o problema não era a proporção da arte, era a câmera

![Comparação lado a lado: exploração em perspectiva de 29° à esquerda, tática em ortográfica de 50° à direita](/showcase/sanguo-camera-split.jpg)

Quando a rua em miniatura encontrou a grade tática, apareceu o conflito: com a câmera baixa de exploração, os personagens da frente cobriam as casas de trás e não dava para ler alcance de movimento nem zona de alerta. O autor fez a conta de projeção sobre uma tela lógica de 1600 × 900 (renderizada a 2560 × 1440): cada coluna tem 72–80 pixels, a lente de 29° deixa só 35–39 pixels entre fileiras e os personagens têm cerca de 70 pixels de altura — a unidade da frente sempre tapa a fileira de trás.

O reflexo fácil é achatar a arte. O autor recusou e fez a câmera do Godot trocar de projeção conforme o estado:

1. **Explorar a 29° de perspectiva** (24.5° nas conversas), mantendo profundidade da rua e campo raso. Se um galho ou beiral cobre um personagem, só o trecho sobre o corpo some.
2. **Posicionar unidades em ortográfica de 50°**, sem profundidade de campo e escondendo telhados que tapam casas. O espaçamento entre fileiras abre para 55–61 pixels e a altura do personagem cai para cerca de 50 pixels; o anel de facção e a barra de tropas ficam legíveis na hora.
3. **Duelos corpo a corpo descem a 14°**, mantendo as posições esquerda/direita e a ordem dos turnos. Dá para acelerar ou pular, mas o mesmo cálculo roda por trás, então dano e tropas restantes coincidem exatamente.

## Passo 4: transformar a aceitação em comando, não em volta pelo mapa

Depois da 0.9, o trabalho mais chato virou evitar regressão: consertar hoje o balcão da ferraria podia bloquear amanhã o pedestre da esquina ao lado. Testar a pé não dava conta, então a aceitação também foi automatizada. O projeto tem 132 scripts de lógica de jogo e 149 scripts de verificação rodados pela linha de comando do Godot antes de cada build local:

- Um script de ruas percorre os 70 locais e as 529 portas de loja, procurando entradas bloqueadas e placas saindo do quadro.
- Um script de pedestres simula 10 minutos de caminhada — 18,000 passos — em 78 casos de desvio de esquina, vigiando personagens presos.
- Um script de combate roda 7,882 checagens de orientação e contato, verificando se no instante do golpe o ponto de impacto cai ao mesmo tempo sobre pixels não transparentes dos dois personagens, além de 3,000 checagens de áudio.
- Scripts de câmera fixa capturam build antigo e novo lado a lado, então uma coluna torta não se esconde.

![Card comparativo da cidade em 0.9.3 e 0.9.8 com notas sobre pavimento molhado e altura das casas](/showcase/sanguo-town-comparison.jpg)

Dois bugs reais saíram desse esquema, e os números são a parte mais convincente do texto:

- **O plano da ponte.** Numa segunda visita a certa ponte, a câmera aproximada entrou na copa das árvores da margem e folhas de salgueiro cobriram quase toda a tela. Depois de ajustar a câmera e corrigir a regra de ocultação da balaustrada, foram amostrados 94 quadros de cada build: o pico de pixels verde-claros acima da caixa de diálogo caiu de 78.13% para 0.58%.
- **O engasgo do primeiro quadro de poeira.** Num mercado de carroças, o quadro em que o personagem dá o primeiro passo e levanta poeira disparou para 111 ms contra 17 ms normais. Os logs mostraram que o material era criado preguiçosamente na primeira aparição da partícula. Os dois grupos de partículas passaram a compartilhar um material de luz e foram pré-aquecidos na entrada da cena. Em quatro rodadas de render real somando 2,640 quadros, a média ficou em 60 fps, 95% dos quadros dentro de 17.1 ms e o mais lento abaixo de 32.5 ms.

## O que 0.9.8 ainda não prova

- **Não é um jogo terminado nem vendável.** O conteúdo jogável vai do prólogo ao capítulo 3; os capítulos seguintes não foram feitos. O autor admite que 0.9.8 ainda está longe de um produto.
- **Só Mac.** Os testes de desenvolvimento foram num Mac a 2560 × 1440; suporte multiplataforma e publicação ficaram para depois.
- **A reutilização aparece de perto.** Caixas ao longe, montes de feno e alguns golpes de oficiais comuns ainda denunciam origem compartilhada, segundo o próprio autor.
- **Os números são autorrelatados.** O artigo não oferece build jogável, repositório nem download, então os 60 fps, a queda de 78.13% para 0.58% e os 17.1 ms não podem ser verificados de forma independente. Versões de modelo e custos também não são detalhados; NB3 é identificado apenas como Nano Banana 3.
- **As ferramentas economizaram o andaime, não o julgamento.** A conclusão do autor é sóbria: Godot e Blender com NB3 e programação por IA baixam a barreira inicial para código, cenários e personagens, mas só poupam o trabalho braçal de montar o andaime. Para aguentar olhar de perto, ainda foi preciso cortar escopo cedo e escrever especificações de arte e verificações de aceitação em scripts.

## O que eu copiaria — e o que eu ainda questionaria

Três movimentos são claramente reutilizáveis. Primeiro, provar o loop na representação mais simples antes de melhorar a camada visual. Segundo, gerar o entorno com scripts paramétricos e filtrar personagens com um script de controle de qualidade em vez de consertar folhas ruins à mão. Terceiro, tratar projeção de câmera e orçamento de quadro como estados com verificações de regressão, não como polimento final.

Eu ficaria cético em três pontos. Uma suíte de 149 scripts é mais um código para manter, e rodar uma caminhada simulada de 10 minutos antes de cada build local tem seu custo de iteração; o artigo não diz quanto tempo a bateria completa leva. Um mapa com 70 locais, 105 ruas e 529 fachadas já é uma superfície enorme para uma pessoa, e os próximos capítulos vão testar se a ordem «primeiro 2D simples» ainda vale nessa escala. Além disso, o fluxo de manequins com NB3 é ajustado ao comportamento do NB3: uma troca de modelo pode quebrar suposições das folhas-mestras. E, acima de tudo: critérios de aceitação provam que o jogo não quebra, não que é divertido. Sem build pública, sensação de combate, ritmo e equilíbrio seguem não verificados.

> **Recomendação principal**
> Copie a ordem, não a pilha de ferramentas: termine regras e saves sob a apresentação mais barata que funcione, faça a câmera trocar conforme o estado do jogo e escreva as verificações de aceitação antes de o mapa crescer. A disciplina do autor — cortar recursos cedo e recusar retoques manuais em assets gerados ruins — foi o que impediu um projeto de 529 fachadas de desmoronar sob as próprias mudanças.
>
> **Observe se...** você é desenvolvedor solo usando Godot, Blender e programação por IA e o projeto não para de crescer. Espere um build público antes de tratar 0.9.8 como prova de toque, equilíbrio ou acabamento; a evidência real do artigo é o processo, e essa parte merece ser levada a sério.
