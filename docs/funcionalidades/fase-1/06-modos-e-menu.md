# Modos e menu
Fase 1 — Vários shows e banco de músicas · Etapa: Com o architect · Atualizado em 23/12/2026

> Nota de 23/12/2026: o documento [08-setlist-no-menu-e-todas-as-musicas.md](08-setlist-no-menu-e-todas-as-musicas.md) substitui deste o desenho do menu (entra o seletor de setlist, as dicas "pra tocar", "pra ensaiar" e "pra montar" e "Todas as músicas"; no celular, "Ajustes" vai para dentro da folha do seletor), a frase "Setlists e Ajustes continuam ao alcance", o Organizar como único lugar de criar música (a música passa a ser criada em "Todas as músicas") e os avisos de vazio, que ganham botão. Os três modos, o Palco só com as prontas e o menu recolhido continuam valendo.

## Para quem é e que problema resolve
Para a banda toda. Hoje o app tem uma tela só para tudo: ensaiar, tocar no show e montar o repertório, com todos os botões juntos no rodapé. No palco, sobram botões que ninguém deveria tocar; em casa, falta espaço para organizar.

## O que o músico consegue fazer
- Como quem toca, quero um modo só para o dia do show, com as músicas prontas e nada que me deixe alterar a lista sem querer.
- Como quem ensaia, quero a lista do show para abrir cada música e corrigir tom, cifra, letra e notas.
- Como quem monta o repertório, quero um lugar só para criar músicas e pausas e mudar a ordem.

## Regras
- O app tem três modos: Palco, Lista e Organizar.
- No menu, a ordem é Palco, Lista e Organizar, com o Palco em destaque. O app abre na Lista.
- A Lista é para o ensaio: mostra a lista do show aberto, abre cada música e deixa alterar a música (tom, quem canta, cifra, letra, links e notas). Não cria música nem pausa e não muda a ordem.
- O Palco é para o dia do show: mostra só as músicas prontas do show aberto, na ordem da lista, com os blocos e as pausas. Nele nada muda sozinho (regra do documento "Mudanças que todos veem na hora").
- O Organizar é para montar o repertório: é onde se criam músicas, pausas e blocos e onde se muda a ordem.
- "Reordenar", "+ Música" e "+ Pausa" saem do menu e da Lista. Criar música passa a ser só no Organizar, no banco geral, sem depender de setlist (decisão de Manoela em 23/12/2026).
- Na tela, a lista de um show se chama setlist (documento "Shows por data"). Neste documento, "show" e "setlist" são a mesma coisa. "Palco" e "Tom do show" continuam com esses nomes.
- O aviso de atualização do Palco fica dentro do topo da música (aprovado por Manoela em 23/12/2026).
- No computador, o menu fica na lateral esquerda e pode ser recolhido; o aparelho lembra se ficou aberto ou recolhido.
- No celular, o menu fica embaixo, com os três modos.
- "Setlists" e "Ajustes" continuam ao alcance em qualquer modo, menos dentro de uma música aberta no Palco.
- Ao entrar no Palco, o app diz quantas músicas do show estão prontas.

## Quando está pronta
- Quando alguém abre o app, o app deve mostrar a Lista do próximo show.
- Quando alguém toca em Palco num show com 12 músicas prontas de 45, o app deve avisar "12 de 45 prontas" e mostrar só as 12, na ordem da lista.
- Quando alguém está na Lista, o app não deve mostrar ação de criar música, criar pausa nem de mudar a ordem.
- Quando alguém altera o tom do show de uma música pela Lista, o app deve guardar e mostrar a cifra no tom novo. 🎵
- Quando a tela tem largura de computador, o app deve mostrar o menu na lateral esquerda; ao recolher e reabrir o app, o menu deve continuar recolhido.
- Quando a tela tem largura de celular, o app deve mostrar o menu embaixo, com Palco, Lista e Organizar.

## Situações especiais
- Nenhuma música pronta no show: o Palco avisa e não abre uma lista vazia sem explicação.
- Setlist sem nenhuma música: a Lista mostra "Nenhuma música neste setlist. Monte a lista no Organizar."
- Nenhum setlist criado: a Lista mostra "Nenhum setlist ainda. Crie um em Setlists."; o Organizar funciona e cria músicas no banco.
- O dia vira com o app aberto: o app passa para o próximo setlist só com a Lista na frente, nunca no Palco nem com uma música aberta (documento "Shows por data").
- Bloco sem nenhuma música pronta: não aparece no Palco.
- Música aberta ao trocar de modo: fecha, e o modo novo abre no começo.
- Janela estreitada no computador: o menu passa para baixo, no mesmo modo.
- Sem internet: os três modos abrem; alterar continua pedindo conexão.
- Toque sem querer no Palco: como não há ação de criar, apagar ou reordenar, o pior que acontece é trocar de música.

## O que fica de fora
- Escolher quais modos aparecem no menu.
- Palco com músicas que não estão prontas.

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
### Menu
- Mostra: os três modos, com o Palco em destaque e o modo atual marcado.
- Permite: trocar de modo; no computador, recolher e abrir o menu; abrir Ajustes.
- Textos: "Palco", "Lista", "Organizar", "Ajustes".

### Lista
- Mostra: nome e data do setlist aberto, a busca, os filtros e a lista com blocos e pausas.
- Permite: abrir "Setlists", abrir uma música e alterá-la.
- Textos: "Nenhuma música neste setlist. Monte a lista no Organizar." no lugar de "Nenhuma música ainda. Toque em + Música aqui embaixo."; "Nenhum setlist ainda. Crie um em Setlists." (opção recomendada, seguida em 23/12/2026; Manoela valida depois).

### Palco
- Mostra: só as músicas prontas, com blocos e pausas, e quantas estão prontas.
- Permite: passar de uma música para a outra, mudar o tamanho da letra e voltar.
- Textos: "<x> de <y> prontas. As outras não aparecem." e "Nenhuma música pronta neste setlist. Marque as prontas no Organizar."
- O mockup "Mockup Setlist App, Fase 1" ainda diz "show": nos textos, vale este documento.

