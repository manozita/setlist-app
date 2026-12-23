# Plano técnico: Shows por data
Planejamento: [02-shows-por-data.md](02-shows-por-data.md) · Entrega: 2, shows por data · Atualizado em 22/12/2026

## Resumo da solução
Os shows já existem no banco desde a entrega 1 (`shows/<id>` e `itens/<idShow>/<id>`). Esta entrega acrescenta a escolha do show ao abrir, a tela "Shows" e as ações de criar, trocar e apagar. O show aberto fica numa variável e `montarEstado` monta a lista dele.

## Tarefas
- [x] T1 `escolherShow(shows, hoje)`: devolve o show de menor data igual ou depois de hoje; no empate, o de menor `criadoEm`; se não houver, o de maior data passada; show sem data só é escolhido se nenhum tiver data, e aí vale o de menor `criadoEm` — Onde: `index.html`, seção nova `/* ===== shows ===== */` — Depende de: entrega 1
- [x] T2 `ordenarShows(shows)`: por data crescente, sem data no fim; marca o próximo — Onde: seção `shows` — Depende de: T1
- [x] T3 `idShowAberto`: definido por `escolherShow` ao abrir o app e pelo músico ao trocar; não é guardado no aparelho. Uma mudança vinda do banco não troca o show aberto — Onde: seções `shows` e `estado` — Depende de: T1
- [x] T4 `criarShow(nome, data, local)`: grava `shows/<id>` com `criadoEm` e a lista vazia. O id é a data do show (`aaaa-mm-dd`); se já existir um show com esse id, ganha `-2`, `-3` e assim por diante; o id não muda quando a data do show muda depois — Onde: seção `shows` — Depende de: T3
- [x] T5 `apagarShow(id)`: um `PATCH` na raiz que apaga `shows/<id>` e `itens/<id>`; recusa quando só existe um show; as músicas não são tocadas. Se o show apagado era o aberto, chama `escolherShow` — Onde: seção `shows` — Depende de: T3
- [x] T6 Nome, data e local do show passam a gravar em `shows/<idShowAberto>`; as pessoas continuam em `pessoas`, valendo para todos — Onde: seção `modais`, `modalAjustes` — Depende de: T3
- [x] T7 Telas (frontend-developer): o topo da lista abre "Shows"; tela ou modal "Shows" com a lista em ordem de data, nome, data, local, número de músicas, "Próximo show" em destaque, "Novo show" e "Apagar show" com a confirmação do planejamento — Onde: HTML, CSS, seção `shows` — Depende de: T2, T4, T5
- [x] T8 Casos de regra na seção `verificações` — Onde: fim do script — Depende de: T1, T2

## Verificações
- Criar o show de 27/12 → roteiro: "Novo show", data 27/12/2026; a lista dele aparece vazia; voltar a "Niver Jonas" e conferir as 29 músicas na mesma ordem.
- Abrir entre hoje e 27/12 → caso de regra: `escolherShow` com shows em 2026-11-07 e 2026-12-27 e hoje 2026-12-22 devolve o de 27/12; com hoje 2026-12-27 devolve o de 27/12; com hoje 2026-12-28 devolve o de 27/12 (o mais recente).
- Trocar de show → roteiro: abrir "Shows", tocar em "Niver Jonas"; o topo mostra nome, data e local dele e a lista dele.
- Mudar a ordem num show mantém os outros → roteiro: com uma música nos dois shows, reordenar no de 27/12; a ordem de "Niver Jonas" não muda.
- Tom do show de uma música em dois shows 🎵 → roteiro: mudar o tom do show num deles e abrir a música no outro: mesmo tom e mesma cifra. Caso de regra que vale sempre: `montarEstado` de dois shows com a mesma música devolve o mesmo `tomOriginal`, `tomShow` e `cifra` nos dois.
- Apagar um show → roteiro: "Apagar show" pede confirmação; depois, as músicas dele continuam no banco. Caso de regra: os caminhos de `apagarShow` só contêm `shows/<id>` e `itens/<id>`.
- Dois shows no mesmo dia → caso de regra: `escolherShow` devolve o de menor `criadoEm`.
- Show sem data → caso de regra: fica por último em `ordenarShows` e não é escolhido quando outro tem data.
- Sem internet → roteiro: em modo avião, trocar entre os shows; as listas aparecem.
- Só existe um show → roteiro: "Apagar show" não está disponível. Caso de regra: `apagarShow` com um show só não grava nada.
- Dados salvos da versão anterior → roteiro: abrir com a cópia `setlist-app:v2` gravada pela entrega 1; o app abre no show certo.
- Não precisa de verificação: a data digitada, que o campo de data do navegador já valida.

## Dados e publicação
- Formato dos dados: não muda; usa `shows` e `itens` da entrega 1.
- Depende de internet: para criar, alterar e apagar. Trocar de show funciona sem ela, com a cópia do aparelho.
- Publicação: o arquivo novo sobe uma vez.

## Decisões deste plano
- O show aberto não é guardado no aparelho: o planejamento pede que o app abra sempre no próximo show.
- "Hoje" é a data do aparelho, comparada como texto `aaaa-mm-dd`.
- O id do show é a data dele (decisão de Manoela em 23/12/2026; o show de 07/11 já está no banco como `2026-11-07`). O segundo show da mesma data ganha o sufixo `-2` (depois `-3` e assim por diante) e o show criado sem data usa como id a data do dia em que foi criado: opção recomendada, seguida em 23/12/2026; Manoela valida depois.
- Todos os shows sem data: o planejamento não cobre; o app abre o criado primeiro. Opção recomendada, seguida em 23/12/2026; Manoela valida depois.
- Na entrega (23/12/2026): a variável do show aberto se chama `idShowAberto` (antes `idShow`); `escolherShow` tomou o lugar de `primeiroShow`, da entrega 1, e o caso de regra "abre o show criado primeiro" virou os casos de `escolherShow`. O app abre com a cópia do aparelho e escolhe o show de novo quando chega a primeira árvore do banco (fora do palco), porque a cópia pode não ter o show mais novo; depois disso, uma mudança vinda do banco não troca o show aberto. T6 já estava atendida pela entrega 1 (`ajustesAlterados` grava em `shows/<id>`); só foi conferida.
