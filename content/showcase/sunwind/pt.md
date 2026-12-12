---
summary: Um teste do GPT-6.3 Astra no dia do lançamento: um arquivo HTML, 1 hora e 11 minutos e um vale de girassóis para pedalar.
tags: [GPT-6.3 Astra, Three.js, Arquivo único, Mundo procedural, Jogo de navegador, Teste de modelo]
facts:
  - key: build
    value: 1 hora e 11 minutos · um HTML, sem recursos externos
    highlight: true
  - key: model
    value: GPT-6.3 Astra, lançado em 12 de dezembro
  - key: size
    value: 10,3 MB transferidos · 14,8 MB decodificados
  - key: world
    value: Sunwind · Aurelia Valley
  - key: controls
    value: W pedalar · A/D virar · S frear · Espaço cruzeiro · V cinema
  - key: author
    value: Token Gremlin — testador independente de modelos
  - key: context
    value: 3 mundos em ~3 horas · 8% de uma cota Pro de US$ 200
  - key: provenance
    value: Dados próprios · sem repositório ou build log
  - key: reception
    value: 47 mil visualizações · 1 mil curtidas · 69 respostas · 14 citações
---

## Ele está testando o modelo, não lançando um jogo

A bio de Token Gremlin é direta: independente, sem vínculos com laboratórios, principalmente opiniões, testes e builds. Sunwind é um teste. O GPT-6.3 Astra é o modelo da OpenAI de 12 de dezembro. Ele postou no mesmo dia, às 00:54 UTC, com a maior afirmação possível:

> O GPT-6.3 Astra resolveu o desenvolvimento de jogos.
>
> Construí isto em apenas 1 hora e 11 minutos. Um mundo 3D inteiro, rodando direto no navegador, dentro de um único arquivo HTML com menos de 15 MB. Sem recursos externos.
>
> A esta altura, o único limite é a minha criatividade.

Isso não é uma resenha. É uma demonstração de força, e a demonstração é o ponto: um rastreador de modelos com um modelo de fronteira novo e um cronômetro.

No mesmo dia, ele disse que construiu três mundos jogáveis em cerca de três horas, usando vários subagentes em paralelo, por 8% da sua cota Pro de US$ 200. O modelo também montou o trailer cinematográfico, renderizado direto dos jogos em 4K a 60 fps. Sunwind é um dos três. O resumo dele para essa leva: «Honestly, I'm speechless». Leia como um teste de estresse de um usuário avançado, não como uma produção de estúdio.

## Como 1 hora e 11 minutos se parecem

Você é um ciclista de capa vermelha numa estrada de terra que corta um vale de girassóis. Há um lago com cisnes, um moinho, linhas de transmissão e um castelo flutuante com cachoeiras. O minimapa mostra o caminho; o velocímetro começa em zero. Os controles ficam na parte de baixo: W para pedalar, A e D para virar, S para frear, Espaço para cruzeiro, V para a vista de cinema.

Pedalei por alguns segundos. O velocímetro subiu para 30 km/h, o odômetro para 0,10 km, e apareceu um aviso: «Sunflower 1 · Tailwind!». O castelo se aproximou. A câmera desceu entre as flores. É um lugar, não uma captura de tela.

![Campos de girassóis e o castelo flutuante, depois de uns cem metros](/showcase/sunwind-ride.jpg)

A história do arquivo confere. Abri a página e medi o documento: 10,3 MB transferidos, 14,8 MB decodificados, abaixo dos 15 MB da manchete. As únicas outras requisições foram os scripts de verificação da Cloudflare. Nenhum modelo, textura, áudio ou biblioteca externa foi carregado. O mundo está mesmo dentro do HTML.

Essa é a parte fácil de verificar. O tempo não.

## O que não está resolvido

Não encontrei repositório nem build log do Sunwind, só o post e o arquivo. A hora e onze minutos é o número dele. A peça prova que o resultado existiu; não prova o cronômetro.

«Resolveu o desenvolvimento de jogos» é o enquadramento dele, não um benchmark. O que vi nos primeiros cem metros foi um diorama de bicicleta com um contador de girassóis, não uma estrutura de missões. Isso pode mudar mais adiante; a demo é primeiro um lugar, depois um jogo. A distinção importa porque a frase junta duas conquistas diferentes: gerar um mundo bonito e desenhar um jogo que as pessoas continuem jogando.

As respostas são poucas e curiosas, não avaliativas. A mais útil é a de @AmirMushich: «yeah man, this is wild to experiment with...». No post dos três mundos, Satyajit escreveu «GPT Astra really cooked this time» e mykel «looks good! check your dms!». O post tem 47 mil visualizações e 1 mil curtidas; as demos maiores dele passaram de 100 mil. Ninguém está resenhando Sunwind como jogo ainda. Estão reagindo ao modelo.

## O que ficou barato de verdade

O primeiro mundo jogável agora é barato. Setenta e um minutos para um lugar coerente com horizonte, castelo, estrada, HUD e uma bicicleta que funciona é outra ordem de custo em relação a um vertical slice tradicional. A restrição de arquivo único impõe disciplina: cada flor, cisne e moinho é gerado, não importado. É por isso que abre na hora.

Mas a demo também mostra onde o limite está. A direção de arte é a parte humana: girassóis, uma capa vermelha, linhas de transmissão cruzando um vale fantástico, um castelo que parece ter caído de outro jogo. Essas escolhas dão um ponto de vista à geometria gerada. O modelo pode preencher um mundo; alguém ainda precisa decidir o que entra nele.

«O único limite é a minha criatividade» é uma frase melhor que «o desenvolvimento de jogos está resolvido». O gargalo de produção se moveu. O de gosto não.

## Pedale até o castelo

> **Dê dez minutos**
> Aperte W, mantenha o castelo no enquadramento e troque para a vista de cinema com V. Os primeiros cem metros são a prova: um mundo que carrega de um arquivo e se move sob você.

O arquivo tem 10,3 MB. A afirmação é muito maior. Pedale e decida em qual das duas você acredita.
