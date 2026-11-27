---
summary: "Um tower defense 3D em arquivo único com piloto automático de verdade: em 30 minutos sem tocar em nada, caiu duas vezes, reiniciou e ainda chegou à quinta terra — com todos os modelos, texturas, sons e regras dentro de um HTML de 1,11 MB."
tags: [Arquivo único, Tower defense, Three.js, Claude Fable 5.2, Arte procedural]
facts:
  - key: author
    value: Kevin Ngo (@kevin_t_ngo)
  - key: autopilot
    value: 30 min sem tocar em nada · 2 quedas · terra 5, onda 23
    highlight: true
  - key: size
    value: Um index.html de 1,11 MB (691 KB são three.js r170)
  - key: content
    value: 4 torres × 3 níveis · 20 monstros · 5 terras · um chefe a cada 5 ondas
  - key: commander
    value: Comandante de IA embutido; assuma o comando ou devolva quando quiser
  - key: stack
    value: JS puro · three.js · modelos, texturas e áudio procedurais · zero arquivos externos
  - key: license
    value: MIT
---

## Trinta minutos com o comandante no comando

Abri uma seed fixa (`#seed=4`), deixei o comando com a IA e usei o próprio parâmetro de avanço rápido do jogo para levar a partida trinta minutos adiante. O resultado é mais interessante que uma demo de «a IA é invencível»: ela morre.

| Métrica | Resultado |
| --- | --- |
| Tempo sem tocar em nada | 30 minutos |
| Quedas e reinícios | 2 |
| No fim | Terra 5, onda global 23, 20 vidas |
| Abates totais | 1.622 |

Um detalhe importa ao ler a tabela: cada nova terra reinicia vidas e ouro (300 + 80 × índice da terra) e aumenta os multiplicadores de recompensa e dano. Reiniciar não é um castigo de volta à onda um; é uma economia nova em outro mapa. O comandante não aguenta trinta minutos com uma vida só; caiu duas vezes e, no último reinício, voltou a chegar à quinta terra.

O que faz o piloto automático funcionar é também a decisão de produto mais inteligente do arquivo: o «comandante de IA» não é uma chamada a um modelo. É código heurístico local. O jogo abre de `file://` sem rede, nunca espera por uma API e roda a 3× sem gastar um token. Aqui «IA» descreve um recurso, não uma conta de inferência.

Ele também erra: deixa passar inimigos, cai antes da quinta terra e reinicia sob as mesmas regras. Isso o torna uma base que você pode superar, não um piloto que termina o jogo por você.

A passagem de comando é igualmente literal. O primeiro clique numa plataforma coloca você no comando e o comandante para de tocar em tudo; aperte `C` ou clique na placa dele para devolver. Enquanto você manda, a IA não corrige seus erros escondido.

## O visual: baixa resolução como estilo, não como desculpa

Cinderwatch desenha a cena 3D em cerca de metade da resolução e depois empilha um pontilhado ordenado, desfoque tilt-shift com profundidade, vinheta e granulação de filme. O resultado parece um diorama em miniatura iluminado, não um jogo de navegador. A luz é a protagonista: o farol, um braseiro em cada torre, flechas em chamas, clarões de canhão, correntes de raios e sombras em movimento.

O melhor momento não é o combate. Quando um chefe cai, a laje que você defendeu racha em blocos flutuantes e um novo campo de batalha se monta a partir do escuro, com outra rota e outra paleta. Transforma a transição de fase na recompensa.

![O campo de batalha se despedaça após um chefe e um novo caminho se monta no escuro](/showcase/cinderwatch-crumble.jpg)

Depois vêm cinco terras: Ashen Pass, Frostfall, Mirefen, Emberscar e Duskmesa.

![Frostfall, Mirefen, Emberscar e Duskmesa, um painel para cada uma](/showcase/cinderwatch-biomes.jpg)

O preço desse visual é a legibilidade. O fogo é quase sempre a coisa mais brilhante da tela, as unidades são pequenas, e o pontilhado com as sombras em movimento pode engolir o caminho numa onda cheia. O HUD é legível — pixels amarelos sobre preto —, mas fica nos cantos: o primeiro minuto serve para achar o relógio da onda e a placa do comandante. As plataformas brilhantes ajudam, mas o jogo ainda pede que você olhe em volta antes de pedir uma decisão.

## O que o autor acertou: um arquivo é formato de entrega, não base de código

O dado mais útil do repositório não é o 1,11 MB. É a estrutura do código. `index.html` é montado a partir de dezenove arquivos (`00-util.js` a `90-main.js`) mais three.js r170 embutido, e `tools/build.py` faz a concatenação. Dos 1,11 MB, 691 KB são a biblioteca e cerca de 400 KB são o jogo. «Arquivo único» é o que o jogador baixa, não como o projeto é mantido.

O histórico de commits conta a mesma história. O primeiro chega às 06:18; o último, às 15:20 do mesmo dia. Dez commits em nove horas. As mensagens são específicas: manter a área de jogo nítida e acalmar a água; adicionar cinco biomas e consertar a cachoeira; adicionar quinze tipos de inimigo e quatro chefes; tornar o jogo compatível com toque; deixar as plataformas vazias visíveis; cortar o custo de sombra e desfoque por quadro; fazer os voadores seguirem a estrada e reajustar a dificuldade. A primeira geração não é o produto. As nove passadas seguintes são.

Mais três decisões que vale copiar:

* **Zero arquivos de recurso.** Cada modelo, textura e som é gerado por código. Nada dá 404, nada precisa de CORS e o arquivo abre offline. A restrição vira direção de arte.
* **Um comandante que compartilha a API do jogador.** O piloto automático constrói e melhora com as mesmas funções da interface, então não pode trapacear nem precisa de uma simulação separada.
* **Ferramentas para ver e repetir.** O repositório traz um driver de Chrome headless (`wait`, `shot`, `eval`, `click`, `move`, `key`, além de emulação de celular) e um gravador a 1/60 s fixo ligado a uma seed. Os parâmetros de URL (`seed`, `biome`, `level`, `k`, `ff`, `fps`, `nodof`, `noopt`, `manual`) tornam uma partida reproduzível. É a diferença entre «parecia bom quando testei» e poder iterar.

## Onde eu tiraria pontos

**O comandante tem teto, mas o jogo não transforma isso em objetivo.** Ele caiu duas vezes e chegou à onda 23 em meia hora. É um rival pronto; no entanto, o HUD só lembra a sua melhor onda. Não há marca de «supere o comandante», registro de quais terras você limpou nem seed diária. O gancho existe; a camada meta não.

**Ao assumir o comando, o tabuleiro ainda esconde informação.** Fogo, pontilhado e unidades pequenas deixam a estrada carregada; no meio da onda, fica difícil ver qual torre cobre qual trecho. A prévia de alcance ajuda, mas falta um sinal de «este é o próximo a escapar». Quem joga pela primeira vez aprende na tentativa.

**A promessa mobile ainda não foi provada.** O README é honesto: o toque foi testado na emulação de celular do Chrome, não em aparelhos reais, e o controle nunca foi testado em hardware. Zoom com pinça, toque longo, áreas seguras e o primeiro parse de 1,11 MB num Android modesto são exatamente o que um emulador não resolve.

## Quem deveria abrir

* **Quem publica em arquivo único**: leia `tools/build.py`, a cadeia de pós-processamento e o gravador antes de fazer a captura bonita.
* **Quem quer um «modo demo» no produto**: é um exemplo limpo de piloto automático real, local e sem custo por uso.
* **Quem aprende three.js**: geometria procedural, pós-processamento com pontilhado e um loop determinístico por seed num repositório MIT legível.
* **Quem só quer jogar um pouco**: os três primeiros minutos valem muito.
* **Quem busca progressão longa**: espere pelos desafios diários ou por um ranking.

## Veredito

> **Em uma linha**
> Cinderwatch transforma o «arquivo único» de truque em estratégia de distribuição: a complexidade fica no código e o jogador recebe um duplo clique.

> **O que falta**
> O visual e o piloto automático são ganchos fortes; o jogo de longo prazo não acompanhou. O comandante dá uma base a superar, mas o jogo nunca transforma isso em rivalidade: assumir o comando ainda parece opcional, não urgente.

## Repercussão

O post do autor somou 1.811 curtidas e cerca de 93.500 visualizações; a recomendação chinesa de CF长风 acrescentou 547 curtidas e 44 respostas. O GitHub chegou a 100 estrelas e 27 forks em um dia, sob licença MIT. O fablelist colocou o jogo em 13º entre 116 jogos por curtidas; o VibeGamer indica sessão média de três minutos. Essa média destoa de um piloto automático de 30 minutos: o jogo consegue segurar a tela por muito mais tempo do que a maioria das sessões dura.

As respostas são quase todas variações de «incrível, agora me dê catorze desses» (dan build) ou «looks great!» (Silicon Jungle). Quase todo mundo fala do formato e do visual. Quase ninguém fala do que você faz no terceiro dia. Isso é ao mesmo tempo a conquista e o próximo problema.
