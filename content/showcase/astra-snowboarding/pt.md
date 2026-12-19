---
slug: astra-snowboarding
name: Astra Snowboarding
summary: O experimento de 12 horas de Leo com GPT-6.3 Astra: um jogo de snowboard no navegador sem engine, mostrado só em um clipe de 38 s.
category: experiment
tags: [GPT-6.3 Astra, Three.js, Jogo de navegador, Vibe Coding, Snowboard]
author: Leo (@Leo_Elory)
externalUrl: https://x.com/Leo_Elory/status/2134018037150023849
publishedAt: 2026-12-18
updatedAt: 2026-12-19
facts:
  - key: author
    value: Leo (@Leo_Elory) · construindo @EloryAI
  - key: models
    value: GPT-6.3 Astra
  - key: build time
    value: 12 horas · sozinho · sem engine de jogo
    highlight: true
  - key: stack
    value: Navegador + Three.js (segundo cobertura) · puro código
  - key: session cost
    value: ~20% da cota semanal de um plano de US$ 100 (~US$ 5) · estimativa do autor
  - key: shown
    value: Clipe de 38 segundos · 1920×1080
  - key: playable
    value: Sem build público ainda (2026-12-19)
  - key: reach
    value: 2,3 mi de visualizações · 3,7 mil curtidas · 1,5 mil salvamentos (2026-12-19)
sources:
  - title: Leo no X — o post do snowboard
    url: https://x.com/Leo_Elory/status/2134018037150023849
    publisher: X
  - title: Leo no X — "estou construindo uma plataforma onde vou hospedar todos os meus jogos"
    url: https://x.com/Leo_Elory/status/2134088737722445972
    publisher: X
  - title: VibeGamer — a demo de snowboard de descida de Leo feita em 12 horas com Astra 6.3 e Three.js
    url: https://vibegamer.io/blog/leo-elory-astra-6-3-snowboarding-demo
    publisher: VibeGamer
cover:
  src: /showcase/astra-snowboarding.jpg
---

## Leo passou 12 horas pedindo ao Astra uma única descida

Em 18 de dezembro de 2026, Leo (@Leo_Elory) — um desenvolvedor cuja bio diz "building @EloryAI" — publicou um clipe de 38 segundos com quatro linhas de texto: pediu ao GPT-6.3 Astra um jogo de snowboard de descida. Foram 12 horas de trabalho. Sem engine de jogo, só código. Roda no navegador.

Esse é todo o registro público até agora: uma legenda, um clipe e nenhum link para jogar. O vídeo abre com um rider de jaqueta laranja inclinando em uma curva na neve sobre uma crista coberta de neve, picos alpinos pontiagudos e um sol dourado baixo atrás. É um quadro bonito. Ainda não é um jogo que você possa tocar.

![Um snowboarder de jaqueta laranja fazendo curvas em uma crista alpina sob um sol baixo](/showcase/astra-snowboarding.jpg)

## O que 38 segundos podem e não podem te dizer

Só pelo clipe, o movimento de descida parece contínuo: o rider manobra várias vezes, joga uma nuvem de neve e mantém a linha em direção à crista. O que o clipe não mostra é tudo o que faz de um jogo um jogo — tela inicial, loop de pontuação, como é cair, como os controles respondem, se a pista é feita à mão ou gerada, ou como fica a taxa de quadros num notebook comum.

Não consegui jogar; em 19 de dezembro de 2026 não há build público. Então isto é o relato do autor e um vídeo, não um teste prático. A leitura mais honesta é tratar como um diário de desenvolvimento com um trailer anexado.

## O número que faz o post valer a leitura

Nas respostas, Leo estimou que a sessão de 12 horas consumiu cerca de 20% da cota semanal da sua assinatura de US$ 100 — algo em torno de US$ 5 em termos de assinatura, ou perto de US$ 200 se cobrado como créditos brutos de API, segundo a matéria do VibeGamer. É a contabilidade do próprio autor, não uma fatura, e não foi verificada.

Ainda assim, é o detalhe mais útil da thread, porque transforma "12 horas" em algo com que outro criador solo pode se comparar. Tempo sem custo esconde a restrição real do coding agêntico: um jogo de navegador em um dia impressiona menos se, sem avisar, bebe um mês de cota.

| Afirmação | De onde vem | O que resolveria |
| --- | --- | --- |
| 12 horas de trabalho | Post original de Leo | Logs de sessão, commits ou um time-lapse |
| Sem engine de jogo, só código | Post original de Leo | Código-fonte ou inspeção do build |
| Feito com Three.js | Cobertura do VibeGamer, não o post | Código-fonte |
| ~20% da cota semanal | Leo nas respostas, via VibeGamer | Painel de uso ou recibo |
| Roda no navegador | Post de Leo + clipe 1080p | Um link jogável, testado em desktop e celular |

## "Sem engine" é a afirmação que merece cutucada

Se a legenda estiver correta, não há projeto de Unity nem de Godot por trás — só código de navegador e um renderizador, que o VibeGamer identifica como Three.js. É uma escolha que faz sentido para um protótipo solo: um pacote web comum abre por URL, é compartilhado com um amigo e carrega em qualquer máquina com navegador, sem pipeline de exportação.

Também torna a frase fácil de superinterpretar. "Sem engine de jogo" não é o mesmo que "sem bibliotecas" nem que "tudo do zero". Sem o código ou o prompt, não há como saber quanto da montanha, da iluminação e do rider é procedural, quanto é truque de shader ou quanto de preparação de assets há por trás do vídeo. A afirmação é plausível; ainda não é verificável.

## Aí a internet pediu o link

O post viajou muito além da conta de Leo, que tinha 1.530 seguidores quando conferi. Até 19 de dezembro — cerca de 16 horas após a publicação — o X mostrava cerca de 2,3 milhões de visualizações, 3.696 curtidas, 183 reposts, 1.483 salvamentos e 314 respostas, além de outras 107 citações. As respostas eram dominadas por um único pedido: onde eu jogo isso?

A resposta de Leo veio cerca de cinco horas depois do post original: "A lot of people are asking for a link to play it. I'm building a platform where I will host all my games from. Follow @EloryAI." Essa réplica somou mais 83 mil visualizações e 94 curtidas. É uma sequência bem 2026 — a demo conquista a audiência, e aí se anuncia uma plataforma de hospedagem para capturá-la. A distância entre o clipe viral e o build inexistente é a história de verdade.

## Onde o entusiasmo deve parar

- Não há link jogável, repositório, prompt ou lista de créditos no post original. Tudo o que é técnico além de "navegador + código" vem de cobertura secundária ou das respostas.
- Um clipe de 38 segundos não é prova de um loop de jogo completo. Mostra um trecho de descida, não progressão, pontuação, falha ou rejogabilidade.
- O custo é uma estimativa dada pelo autor nas respostas e arredondada por uma matéria de terceiros. Trate como referência, não como benchmark.
- A prometida plataforma de hospedagem @EloryAI não estava no ar na hora da escrita, então "hospedar todos os meus jogos" é um plano declarado, não um recurso lançado.

## Veredito

> **Acompanhe se** você segue o que uma pessoa consegue entregar em um dia de trabalho com um modelo de código de ponta, e se importa com a parte pouco glamourosa: cota consumida, número de iterações e se uma demo se torna algo jogável.
>
> **Não arquive como** "o Astra construiu um jogo completo de snowboard em 12 horas". É um experimento de navegador de 12 horas mostrado em 38 segundos, sem build jogável na hora da escrita. O interessante é o fluxo de trabalho e a transparência de custo em torno dele — não um jogo pronto para comparar recurso por recurso.
