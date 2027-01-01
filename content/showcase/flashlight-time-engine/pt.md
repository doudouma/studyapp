---
slug: flashlight-time-engine
name: Flashlight Time Engine
summary: Engenheiro da OpenAI criou com GPT-6.3 Astra um motor C++ onde o tempo só anda sob a lanterna; ele diz que o gosto ainda decide.
category: ai
tags: [GPT-6.3 Astra, Motor de jogo, C++, Ray tracing, Simulação física, Programação com IA]
author: Justin Ankrom (@jankrom123)
externalUrl: https://x.com/jankrom123/status/2138474705061310571
publishedAt: 2027-01-01
updatedAt: 2027-01-01
facts:
  - key: author
    value: Justin Ankrom (@jankrom123) · engenheiro da OpenAI, ex-Meta
  - key: model
    value: GPT-6.3 Astra · motor e física em C++ do zero
  - key: mechanic
    value: O tempo só avança onde o feixe da lanterna incide
  - key: simulation
    value: Até 10 M de partículas de água · 1 M+ células de fogo · 120 Hz de tempo local
    highlight: true
  - key: context
    value: Dia 6 de “12 days of Astra” · perdeu os 3 primeiros, prometeu os 9 restantes
  - key: status
    value: Demo técnica jogável · sem objetivo · sem link público nos posts
  - key: reception
    value: 7,7 M visualizações · 66,9 K curtidas · 23,2 K salvamentos (1 jan 2027)
  - key: quote reach
    value: Destrinche em espanhol do Nozel · 206 K visualizações
  - key: build cost
    value: Tempo de construção e gasto de tokens não revelados
sources:
  - title: Justin Ankrom no X — I built a game where time only moves wherever I shine my flashlight
    url: https://x.com/jankrom123/status/2138474705061310571
    publisher: X
    date: 2026-12-31
  - title: Nozel (@Nozelcode) no X — destrinche em espanhol da demo
    url: https://x.com/Nozelcode/status/2138655704365867455
    publisher: X
    date: 2026-12-31
  - title: Justin Ankrom no X — “game developers are going to thrive more than ever”
    url: https://x.com/jankrom123/status/2138571831590182943
    publisher: X
    date: 2026-12-31
  - title: Justin Ankrom no X — como ele itera com referências visuais e de áudio
    url: https://x.com/jankrom123/status/2136987218535129126
    publisher: X
    date: 2026-12-27
  - title: Justin Ankrom no X — “Right now, no objective”
    url: https://x.com/jankrom123/status/2138496070820745694
    publisher: X
    date: 2026-12-31
  - title: Jared Friedman no X — desafio 12 days of Astra
    url: https://x.com/snowmaker/status/2136520967828746624
    publisher: X
    date: 2026-12-25
  - title: Tao Media — Justin Ankrom Uses Astra 6.3 to Build a C++ Demo Where Flashlight Beams Control Time
    url: https://tao.media/justin-ankrom-uses-astra-6-3-to-build-a-cpp-demo-where-flashlight-beams-control-time
    publisher: Tao Media
    date: 2026-12-31
cover:
  src: /showcase/flashlight-time-engine.jpg
---

## O feixe é o relógio

Um feixe de lanterna varre uma praia congelada no meio de um desastre: uma onda gigante se curva sobre uma caminhonete de resgate vermelha suspensa no ar, com palmeiras dobradas atrás. Onde a luz cai, a água explode em gotas e a caminhonete começa a se mover. Quando a luz sai, aquela parte do mundo para de novo.

Esse é todo o gancho da demo de 54 segundos de Justin Ankrom. A descrição cabe em uma frase: “I built a game where time only moves wherever I shine my flashlight.” O clipe parece trailer de jogo AAA, e por isso a primeira reação de muita gente foi perguntar se era real. A resposta dele é incomumente específica sobre a escala e sobre os limites: “Yes, my game is real. Yes, it's playable. And yes, it's a tech demo.”

O interessante não é só um modelo ter escrito um renderizador. É como um engenheiro experiente descreve o que o impressionou, o que ainda considera em aberto e o que quer que o resto das pessoas entenda dali.

## O veredito pessoal dele: uma função que ama e um limite que admite

O favorito de Ankrom não é a contagem de partículas nem o ray tracing. É a **simulação local do tempo**: “Time is simulated independently across different parts of the world, down to individual water droplets and tiny pockets of fire. 120 times a second, the engine calculates how much light reaches each one and determines how fast time moves for it.”

Essa escolha diz muito sobre o gosto dele. Quase toda demo técnica persegue um número grande — dez milhões de partículas, quatro milhões de polígonos. Ankrom escolhe a mecânica que muda o comportamento do mundo e a mede na escala de uma gota. “VERY impressed by how well the physics simulation turned out”, acrescenta. É o julgamento de um criador, não um bullet de release.

Ele também é direto sobre o que a demo não é. Perguntado se há objetivo, responde: “Right now, no objective. Just wanted to make a cool ass world with this concept.” Há praia, fogo numa jangada, lanterna e uma regra de tempo; não há progressão, história, multiplayer nem motivo para continuar jogando. No texto longo, diz que está “nowhere near a fully fleshed out game with a compelling gameplay loop” — e ainda assim é legal.

E ele separa a parte impressionante da parte difícil. Dois dias antes escreveu: “we're past the visual slop era, you just need to be creative and good at prompting. But still requires lots of iteration on gameplay loop and making it fun. The actual ‘game’ part isn't solved yet.”

## O que o Astra 6.3 realmente construiu

Segundo Ankrom, o GPT-6.3 Astra escreveu tanto o motor de jogo quanto o de física do zero em C++. A lista de sistemas é longa:

- Simulação de fluidos em GPU com até 10 milhões de partículas de água.
- Fogo volumétrico simulado em mais de um milhão de células.
- Dinâmica de corpos rígidos própria, movimento de folhagem e deformação de areia.
- Pipeline de renderização próprio com ray tracing acelerado por hardware, iluminação HDR, reflexos e refração.
- Um cálculo de luz por elemento a 120 vezes por segundo para definir a velocidade local da simulação.

![Vista em primeira pessoa de uma palmeira e uma onda enquanto o feixe da lanterna ilumina a água](/showcase/flashlight-time-engine-wave.jpg)

No vídeo, a lanterna aponta para uma onda gigante e a água explode ao redor da caminhonete; depois, o mesmo feixe ilumina uma jangada e o fogo cresce e se espalha. A simulação local permite que partes diferentes da mesma cena andem em velocidades diferentes: gotas de água paradas enquanto as chamas próximas sobem.

Foi isso que Nozel (@Nozelcode) amplificou em espanhol para seus 213 K seguidores: “Astra 6.3 construiu seu próprio motor gráfico e de física do zero em C++”, seguido de partículas, ray tracing e tempo local. A versão dele chama de “BRUTAL” e termina dizendo que “a IA não está apenas criando jogos, está construindo os motores que os tornam possíveis”. Fica de fora o contexto cauteloso que o autor original deu.

## O julgamento por trás da demo: quem a construiu

Uma resposta duvidou que o autor realmente entendesse o código. A resposta foi direta: “I'm an engineer at openai and was at meta before. I know how to code.”

Isso importa ao ler a demo. Ankrom não é alguém que digita uma frase pela primeira vez e recebe um jogo completo. Ele trabalha em Emerging Products na OpenAI e antes esteve na Meta. Usa o modelo num domínio em que consegue julgar o resultado: se o fluido parece plausível, se a iluminação funciona, se a física se comporta. A experiência pessoal dele faz parte do artefato.

Ele também enquadra o projeto como desafio, não lançamento de produto. Depois de perder os três primeiros dias do desafio “12 days of Astra”, prometeu um jogo novo para cada um dos nove dias restantes. Esta demo é o dia seis. O desafio, anunciado por Jared Friedman com a equipe da OpenAI, oferecia US$ 8.500 em créditos da OpenAI aos melhores projetos 3D. Esse contexto explica a velocidade e o formato demo.

## O fluxo de trabalho: referências, voz, críticos e muita direção

Ankrom descreveu o método em outra thread, sobre um jogo de paintball anterior. É prático e pouco glamuroso:

- **Começar por referências.** Para o paintball usou vídeos em primeira pessoa e fotos de partidas reais, e descreveu detalhes concretos: trilhas enlameadas, bolinhas de tinta no chão, respiração e companheiros gritando posições.
- **Falar em vez de digitar.** Ele passa vários minutos “rambling to the model in voice to text” sobre como o jogo deve parecer, soar e ser jogado. “AI isn't magic, it can't read your thoughts.”
- **Usar um conselho de críticos.** No prompt noturno para o Codex, pede que o modelo crie três subagentes — especialista em gráficos/fotografia, especialista em física/animação/imersão e um diretor criativo/técnico brutal — e continue iterando até os três darem 10/10 em cada categoria.
- **Corrigir cedo.** “When you see the model going in a direction you don't like… articulate exactly what you want.” Ele insiste que o jogo não saiu de uma tentativa só. Sem referências do mundo real, primeiro gera imagens até achar uma estética e ancora o projeto nelas.
- **Ser honesto sobre o custo.** O prompt noturno é feito para “burn through your tokens”. Ele não publicou gasto de tokens nem tempo de construção desta demo, e diz que loops de jogo de qualidade ainda exigem muita iteração.

Esse fluxo é a parte mais transferível da história. O resultado veio de notas de voz longas, coleta de referências, painéis de imagens, correções repetidas e críticos — não de um único prompt.

## O que ele pensa dos desenvolvedores de jogos

As reações virais logo viraram “os desenvolvedores de jogos acabaram”. Ankrom discorda: “I actually think the exact opposite is going to happen. I think game developers are going to thrive more than ever before AND we're going to see a massive increase in the number of people building games. The overall pie is going to get a LOT bigger.”

O raciocínio é concreto. Desenvolvedores experientes vão prototipar mecânicas mais rápido e gastar mais tempo em gameplay, mundo, interação, história e direção de arte. Quem antes não tinha tempo ou habilidade poderá dar vida às próprias ideias. O resumo dele é quase uma tese: “AI is a tool. creativity, taste, vision and effort still matter.”

![O feixe da lanterna incendeia uma jangada na praia enquanto a água próxima continua congelada](/showcase/flashlight-time-engine-fire.jpg)

## O que eu não consegui verificar

Assisti ao clipe de 54 segundos e li as threads de Ankrom, mas não há build pública nem repositório linkados no post original ou nas respostas que li. Por isso não consegui rodar a demo, checar o frame rate numa GPU comum ou testar se a mecânica do tempo aguenta mais do que alguns segundos de jogo. Que é jogável é afirmação dele; o que posso confirmar é o vídeo, não a build.

Também ficam em aberto vários números:

- **Custo de construção:** tokens, quantidade de prompts e horas desta demo não foram divulgados.
- **Hardware:** o vídeo é 4K, mas máquina e frame rate não são informados.
- **Profundidade:** segundo ele, não há objetivo, progressão nem loop de repetição.
- **Autoria:** ele diz que o modelo escreveu o motor, mas não detalha quanto de arquitetura, depuração e otimização veio de direção humana.

Para fechar isso, eu gostaria de uma build ou repositório público, um registro representativo de prompts e iterações, um benchmark numa GPU conhecida e uma sessão longa sem cortes. Até lá, trate como demonstração de uma mecânica e de um fluxo de trabalho, não como prova de que a IA já resolveu a parte difícil do desenvolvimento de jogos.

## Veredito

> **Assista se…**
> Você se interessa por onde o desenvolvimento de jogos assistido por modelos está indo. A mecânica é genuinamente esperta, e a parte mais útil é o comentário de Ankrom: relógios locais, uma demo sem objetivo e um método baseado em referências, notas de voz, críticos e iteração.
>
> **Não superinterprete se…**
> Você acha que um clipe de 54 segundos prova o fim dos desenvolvedores de jogos. O autor diz o contrário, e a lista honesta de lacunas — sem objetivo, sem progressão, sem build pública, custo desconhecido — é o enquadramento certo.
