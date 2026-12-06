---
slug: ai-game-studio-stack
name: 20 repositórios, um estúdio de jogos com IA de graça
summary: A lista de 20 repositórios do Leo para fazer jogos com IA, reordenada pelo passo que está realmente falhando — os cinco que eu instalaria hoje, os quatro que custam mais contexto do que devolvem e os dois que mais mudam o resultado.
category: resource
tags: [Jogos com IA, Código aberto, Claude Code, MCP, Jogos indie, Three.js]
publishedAt: 2026-12-04
updatedAt: 2026-12-06
author: Leo (@double_burger_2)
externalUrl: https://x.com/double_burger_2/status/2128762823241277481
facts:
  - key: repos
    value: 20 repositórios · 4 etapas
  - key: shortlist
    value: 5 que eu instalaria hoje
    highlight: true
  - key: stars
    value: ~581 mil no total em 6 de dezembro (engines incluídas)
  - key: licenses
    value: MIT e Apache-2.0, mais uma GPL-3.0
  - key: agent
    value: Claude Code · Codex · Antigravity
  - key: author
    value: Leo (@double_burger_2)
  - key: reach
    value: 4,7 mil curtidas · 397 reposts · 329 mil views em dois dias
---

## É um bom menu, não um plano de instalação

O post do Leo é bem feito. Vinte repositórios com estrelas, limites e casos de uso: melhor do que a maioria das threads de «desenvolvimento de jogos com IA».

Mas uma lista é um menu. Se você instalar os vinte, não ganha um estúdio: ganha um agente mais lento e uma pasta de repositórios que nunca mais vai abrir.

Sei disso porque já fiz. Cada servidor MCP e cada pasta de skills deixam o agente um pouco mais lento, e cada repositório que salvei porque o README era melhor do que o meu problema atual continua lá, fechado.

Então reordenei a lista pela pergunta que faço no meio do projeto: qual passo está falhando agora? Todo mundo já tem uma engine. O que falha é mais específico. O agente lê o código, mas não vê a viewport. O jogo abre, e ninguém consegue provar que continua abrindo depois da próxima mudança. A arte é caixa cinza. A música é um loop de doze segundos. A ideia de mod precisa de uma máquina que você não se importe de quebrar.

Essa troca transforma vinte repositórios em cinco decisões.

## Ordene pela falha, não pelas estrelas

| O que falha | Use | Por quê |
| --- | --- | --- |
| O agente não alcança o editor | a ponte MCP da sua engine | Muda o que o modelo pode ver e fazer, não o que ele sabe |
| Você não prova que o build ainda roda | Playwright | Capturas e erros de console trocam «parece bom» por evidência |
| Tudo é uma caixa cinza | Blender MCP, depois Blender Skills | A ponte dá mãos; as skills dão um fluxo de trabalho |
| Sem música, sem impacto | ACE-Step 1.5 e pixelfx | Os dois rodam local e de graça; os dois são passos que o projeto solo pula |
| O agente escreve código de jogo genérico | um pacote de skills da sua engine | Seis pacotes com router disputam a mesma janela de contexto |
| Você quer moddar um jogo de PC já lançado | Universal Modder | O único item que mexe em software que você não escreveu |

## Os cinco que eu instalaria hoje

### Playwright é a coisa mais valiosa da lista e não é uma ferramenta de jogo

O caso do Cinderwatch aqui no site é o argumento. O repositório dele traz um driver de Chrome headless —wait, shot, eval, click, move, key e emulação de celular— e um gravador fixo em 1/60 s amarrado a uma seed, com parâmetros de URL para seed, bioma, nível, velocidade e framerate. Não é teste por teste. É o que permite iterar um jogo de arquivo único sem uma pessoa rejogar os primeiros três minutos a cada mudança.

Quase todo projeto de fim de semana termina em «roda na minha máquina». Playwright é o jeito mais barato de mover essa linha de chegada: carregar o build, esperar, capturar, falhar se houver erro de console, comparar dois quadros. Você não precisa de uma religião de testes. Precisa de um script que diga que o canvas não está preto.

É também o item que melhor sobrevive a uma troca de modelo. Capturas não expiram.

### Blender MCP, e só depois Blender Skills

37 mil estrelas, GPL-3.0, a ponte mais usada do canto 3D desta lista. Deixa o agente montar cenas, ajustar materiais e luzes e exportar assets, em vez de escrever um script de Blender e torcer.

As 94 skills de Blender só fazem sentido depois que a ponte funciona. Antes disso, são um vocabulário para uma conversa que o agente não consegue ter.

Uma nota de licença: GPL-3.0 está tudo bem para usar a ferramenta; vale olhar duas vezes se você for redistribuir um pacote que a inclua.

### Three.js Game Skills, porque este site publica links

Dez skills para 3D no navegador, um pacote inicial de efeitos de arma e magia, scripts de jogo automático e suporte nativo a Claude Code, Codex e Antigravity. É o mais próximo dos builds de arquivo único que cobrimos, e o pacote de efeitos é a parte que economiza dias de verdade.

Se o alvo é um minijogo de WeChat, olhe o DSH Game Studio. O limite de «menos de 4 MB» não é nota de rodapé: é uma restrição de distribuição que decide que arte você pode usar.

### pixelfx é o achado escondido

244 efeitos, cada um um pedaço pequeno de código, exportável como quadros de animação. Num build de arquivo único, efeitos por código são determinísticos, pequenos e fáceis de ajustar. Um atlas de texturas de explosões não é nenhuma das três coisas. A skill de Claude Code incluída deixa o agente desenhar, olhar o quadro e corrigir: um pequeno ciclo de feedback dentro da etapa de arte.

Se eu tivesse que ficar com um dos vinte, ficaria com este.

### ACE-Step 1.5 é o passo que todo mundo pula

Menos de 4 GB de VRAM, local, grátis, ilimitado, com suporte a Mac. Música e loops são onde o projeto solo para, não onde começa. Isso transforma «depois eu coloco áudio» numa tarefa de dez minutos.

É essa a instalação inteira: um pacote de skills para a engine, uma ponte para os assets, uma biblioteca de efeitos, um modelo de música e um driver de navegador que roda o build toda noite. Cinco repositórios, um trabalho cada. Os outros quinze ficam nos favoritos.

## Os quatro que eu não instalaria hoje

**Claude Code Game Studios** (42 mil estrelas, MIT). 49 agentes de função e 75 skills de fluxo. Quando trabalho sozinho preciso de três papéis: alguém para discutir o design, alguém para escrever o código e alguém para quebrar o build. 49 cargos são um menu de prompts que vou abrir uma vez.

**Awesome GameDev Agent Skills** (13,5 mil estrelas, 79 skills, 12 engines). Amplitude é o oposto de alavancagem. Um router que escolhe a skill por você resolve um problema que você não tem: você já sabe que engine está usando. Instale o pacote dessa engine.

**TRELLIS.2** (13,4 mil estrelas, MIT, 4 bilhões de parâmetros). Imagem para 3D é realmente útil para props. É a ferramenta errada para um personagem com esqueleto, e é um compromisso de GPU. O último push foi em julho de 2026, velho para este canto do mundo.

**Universal Modder** (10 mil estrelas). Aponte um agente para um jogo de PC instalado, leia o código, escreva um mod e teste no jogo real. É o item mais legal e o de maior raio de dano: anti-cheat, saves, software que você não escreveu. Use uma máquina separada ou não use.

## Onde o diagnóstico acerta

A abordagem do Leo é melhor do que a maioria das threads de «desenvolvimento de jogos com IA»: a lacuna está no processo, no controle da engine, na arte e no playtest. Está correto, e a lista se organiza em torno disso.

A seção de engines também acerta por um motivo menos óbvio: arquivos de projeto em texto puro são o que tornam uma engine amigável ao agente. Godot guarda cenas e scripts como texto; three.js é um arquivo; Unity e Unreal são projetos binários com uma camada de texto por cima. Se você quer que o agente leia o projeto, escolha a engine que permite isso.

Os casos deste site ficam nos dois extremos da lista. Cinderwatch junta um arquivo de 1,11 MB, zero assets externos e um gravador com seed fixa no mesmo build: a prova de que a aceitação automática não é um extra. AI Fishing Game seguiu o outro caminho com Blender MCP e Godot, e pagou com um plano Claude Max que bateu no limite em poucos dias, obrigando o Codex a assumir. Os dois terminam no mesmo lugar: conecte o passo primeiro, conte instalações depois.

## O que a lista não diz

- **Estrelas medem distribuição, não encaixe.** Uma engine de 121 mil não é melhor do que um pacote de 3 mil para o seu problema. E os números mudam: OhMyGame foi de 4,9 mil no post para 5,5 mil em dois dias; pixelfx, de 10,7 mil para 11,4 mil.
- **Pacotes de skills apodrecem rápido.** Eles codificam como um modelo se comporta, e atualizações quebram isso. Fixe um commit e guarde uma cópia que funcione.
- **Cada ferramenta MCP é um imposto de contexto.** Cinquenta ferramentas em quatro servidores podem empurrar seu código real para fora. Instale uma ponte por vez e confirme que o agente ainda escreve bem.
- **Nenhum repositório diz se o jogo é divertido.** Playwright prova que o build não está quebrado. Não prova que vale a pena jogar.
- **O documento de design continua seu.** Vinte repositórios melhoram a execução. Nenhum decide o que o jogador faz nos primeiros trinta segundos.
- **A conta não é o software.** Os vinte são grátis. A GPU, a assinatura do agente e as horas ligando MCPs não são.

## Uma entrada de 90 minutos

1. **Dez minutos:** escolha o destino de distribuição e depois a engine. Um link significa three.js ou Phaser; Steam significa Godot ou Unity.
2. **Vinte minutos:** instale o MCP dessa engine e prove o ciclo. O agente cria um cubo, move e tira uma captura. Se não conseguir, nada mais da lista importa.
3. **Vinte minutos:** instale o Playwright e escreva um script: carregue o build, espere três segundos, capture e falhe se houver erro de console.
4. **Vinte minutos:** construa o menor ciclo completo: uma entrada, um estado de derrota, um de vitória. Sem arte.
5. **Vinte minutos:** só agora adicione um pacote de skills, pixelfx e ACE-Step. Adicionar antes do passo quatro é como a pasta enche e o jogo nunca sai.

## Veredicto

> **Em uma linha**
> A lista vale salvar; a ordem vale ignorar. Instale primeiro os ciclos de feedback e depois o estúdio.

> **O desconto**
> O diagnóstico está certo e o menu é generoso. Mas vinte repositórios são um catálogo de peças, e um estúdio é uma ordem de operações. As duas coisas que vão mudar sua produção são as menos específicas de jogo: um driver de navegador que prove que o build ainda roda e uma ponte que deixe o agente ver o editor.

## Recepção

O post somou 4,7 mil curtidas, 397 reposts e 329 mil views em dois dias, com 102 respostas. É a sequência para jogos da lista de UI/UX que Leo publicou em 30 de novembro — dezessete repositórios de frontend, o mesmo formato: número, estrelas, uma linha sobre o limite e um link.

O formato é fácil de copiar. A pergunta difícil vem depois: instalo os vinte? O post não responde. Este texto tenta responder.
