# Plano técnico: Organizar com Salvar e Cancelar
Planejamento: [11-organizar-com-salvar.md](11-organizar-com-salvar.md) · Entrega: Fase 3, depois dos documentos 06 e 07 (menu) · Atualizado em 24/12/2026

## Resumo da solução
O rascunho é a lista dos caminhos que o Organizar gravaria (`{"itens/<show>/<item>/ordem": 3, "musicas/<id>/tomShow": "G"}`), guardada no aparelho, uma por setlist.
- `arvore` continua sendo só o banco: o espelho, as cópias, a Lista e o Palco não mudam.
- A tabela do Organizar lê `arvoreDaTabela()`, que é o banco com o rascunho aplicado por cima (`aplicarEvento` numa cópia), e grava por `gravarDaTabela()`. No Organizar, `gravarDaTabela()` junta os caminhos ao rascunho; em "Todas as músicas", chama `gravar` como hoje.
- "Salvar" confere se alguém mudou o setlist ou o que está no rascunho e manda tudo num `PATCH` só.

## Formato do rascunho
Chave `setlist-app:v2:rascunho:<idShow>` no `localStorage`, com o valor:
`{"comecou": <ms>, "itensNoInicio": <itens/<idShow> do banco ao começar, ou null>, "caminhos": {<caminho>: <valor>}, "antes": {<caminho>: <valor do banco quando o caminho entrou no rascunho>}}`

## Tarefas
- [x] T1 (developer) Seção nova `/* ===== rascunho do organizar ===== */`. `juntarCaminhos(caminhos, novos)` junta os caminhos novos aos que já estão no rascunho sem deixar um caminho e outro dentro dele, porque o banco recusa os dois no mesmo `PATCH`:
  - um caminho novo apaga os de dentro dele;
  - um caminho dentro de outro que já está no rascunho entra no valor desse outro (`porNoCaminho`).
  — Onde: seção nova — Depende de: —
- [x] T2 (developer) `valorNoCaminho(arv, caminho)` e `rascunhoCom(rascunho, arv, novos)`, que devolve o rascunho novo e guarda em `antes` o valor do banco só na primeira vez que cada caminho entra. — Onde: rascunho do organizar — Depende de: T1
- [x] T3 (developer) `conflitoDoRascunho(arv, rascunho, idShow)` → `{apagado, mudou}`:
  - `apagado` quando o setlist não existe mais;
  - `mudou` quando `itens/<idShow>` está diferente de `itensNoInicio` (`mesmoValor`), ou quando algum caminho do rascunho tem no banco um valor diferente do que está em `antes`.
  — Onde: rascunho do organizar — Depende de: T2
- [x] T4 (developer) `caminhosParaSalvar(arv, rascunho, idShow)`: tira os caminhos de campo de uma música que não existe mais (`musicas/<id>/<campo>`) e de campo de um item que não existe mais (`itens/<show>/<item>/<campo>`). Mantém o item inteiro novo e os `null`. Setlist apagado → vazio. — Onde: rascunho do organizar — Depende de: T1
- [x] T5 (developer) Guardar, ler e apagar o rascunho no aparelho (`try`/`catch`, como `CHAVE_MENU`), e o evento `storage`, que redesenha o Organizar quando outra aba muda o rascunho. Se o aparelho não deixa guardar, o rascunho fica só enquanto o app está aberto, com o aviso "Não deu pra guardar o rascunho neste aparelho." (texto escolhido pela recomendação em 23/12/2026, com a aprovação geral de Manoela; ajustável no uso). — Onde: rascunho do organizar — Depende de: T2
- [x] T6 (developer) `noRascunho()`, `arvoreDaTabela()` e `gravarDaTabela(caminhos, txtFalha)`. `noRascunho()` é verdadeiro com o Organizar de um setlist na frente e a tela da música fechada. `gravarDaTabela` devolve uma promessa, como `gravar`.
  - Trocam `gravar` por `gravarDaTabela`: célula (`editarNaCelula`, `gravarCampo`), "+ Pausa" e "+ Bloco", `tirarComDesfazer` e o "Desfazer", "Escolher músicas", mover (botões e arrastar), `marcarTreino` e `mudarSituacao` quando `noRascunho()`.
  - Trocam `arvore` por `arvoreDaTabela()`: as leituras dessas funções e de `linhasDoOrganizar`, `caminhosDoCampo`, `modalMais`, `modalSituacao` e `modalEscolherMusicas`.
  - Sem conexão, a edição e o arrastar ficam liberados quando `noRascunho()`.
  — Onde: `modo organização`, `situação`, `banco de músicas` — Depende de: T2, T5
- [x] T7 (developer) `salvarRascunho()`:
  - sem conexão → "Sem conexão. O rascunho continua neste aparelho.";
  - `apagado` → "Este setlist foi apagado." e apaga o rascunho;
  - `mudou` → a pergunta da T9;
  - depois, `gravar(caminhosParaSalvar(...))`. Se gravou: apaga o rascunho, avisa "Salvo." e chama `trocarModo('lista')`. Se falhou: o rascunho continua. "Salvar" fica parado enquanto grava.
  — Onde: rascunho do organizar — Depende de: T3, T4, T6
- [x] T8 (developer) `podeSairDoOrganizar(depois)`, no começo de `trocarModo` e `trocarShow`, como `podeSairDoForm`. Sem mudanças, deixa sair. Com mudanças, abre "Sair sem salvar?" e roda `depois` só em "Descartar" ou depois de salvar. O índice dos blocos (documento 06) não passa por aqui. — Onde: `modos`, `shows` — Depende de: T7
- [x] T9 (frontend-developer) Telas:
  - botão "Organizar" no alto da Lista, com a marca de rascunho;
  - `#btn-organizar` sai do menu;
  - "Salvar" e "Cancelar" no alto do Organizar;
  - as janelas "Outra pessoa mudou este setlist enquanto você organizava." ("Descartar", "Salvar o meu") e "Sair sem salvar?" ("Continuar", "Descartar", "Salvar");
  - "Cancelar" com mudanças usa `modalDescartar`.
  O menu de baixo (seletor, Palco, Lista e Pendências) e o índice são dos documentos 06 e 07: esta tarefa só tira o Organizar. — Onde: HTML do menu e da Lista, `modos`, `modo organização` — Depende de: T7, T8, documentos 06 e 07

## Verificações
- `juntarCaminhos` → casos de regra:
  - `{a/b: 1}` + `{a: {c: 2}}` → `{a: {c: 2}}`;
  - `{a: {c: 2}}` + `{a/b: 1}` → `{a: {b: 1, c: 2}}`;
  - `{x: null}` + `{x: {...}}` → `{x: {...}}` (tirar e depois "Desfazer").
- Outra pessoa move uma música do setlist → caso de regra: `conflitoDoRascunho` dá `mudou`.
- Outra pessoa muda o tom de uma música que não está no rascunho nem no setlist → caso de regra: não dá `mudou`.
- Outra pessoa muda o mesmo campo → caso de regra: `mudou`. Setlist apagado → `apagado`.
- "Salvar o meu" → caso de regra: `caminhosParaSalvar` mantém o campo que as duas mudaram (vale o meu) e não inclui o campo que só a outra mudou.
- Música apagada pela outra → caso de regra: os caminhos dela saem. Item novo inteiro → fica.
- 🎵 Vale sempre → caso de regra: com `tomShow` no rascunho, `arvore` (o banco) continua com o tom antigo; descartar o rascunho deixa `arvoreDaTabela()` igual a `arvore`.
- `arvoreDaTabela()` → caso de regra: não muda `arvore` (compara antes e depois com `mesmoValor`).
- Roteiro com dois aparelhos:
  1. A muda a ordem → B continua com a ordem antiga.
  2. A toca em "Salvar" → B passa a ver a ordem nova.
  3. Com o rascunho de A aberto, B move outra música → "Salvar" em A pergunta; "Salvar o meu" → as duas mudanças ficam.
- Roteiro no navegador, em 390 px e em 1280 px:
  1. "Organizar" no alto da Lista e fora do menu.
  2. "Tirar" e "Desfazer" → nada vai ao banco.
  3. Mudar o tom do show, "Cancelar" e "Descartar" → o tom fica como estava.
  4. Tocar em Palco com mudanças → "Sair sem salvar?".
  5. Fechar a aba e abrir de novo → o botão tem a marca, e o rascunho volta.
  6. Em modo avião, organizar e tocar em "Salvar" → o aviso aparece e o rascunho fica.
  7. Em "Todas as músicas", mudar um campo → grava na hora.
- Roteiro "abrir com dados salvos da versão anterior": aparelho sem chave de rascunho → o Organizar abre sem marca e sem mudanças.
- Não precisa de verificação nova: o redesenho da tabela e os filtros, que não mudam.

## Dados e publicação
- Formato dos dados: o banco não muda. Muda o aparelho: a chave nova `setlist-app:v2:rascunho:<idShow>`, fora do espelho e das cópias de segurança. Aparelho com a versão antiga aberta continua gravando na hora; o aviso do "Salvar" cobre o que ele mudar.
- Depende de internet: organizar não; "Salvar" sim. Sem internet, o rascunho continua no aparelho.
- Publicação: com a Fase 3. Se o login (documento 01) entrar antes, o "Salvar" passa pelo mesmo `gravar`, e nada muda aqui.

## Decisões deste plano
- A tabela lê o banco com o rascunho por cima (`arvoreDaTabela()`), e `arvore` continua sendo só o banco. Alternativa: trocar a `arvore` global pelo rascunho enquanto se organiza. Descartada porque o espelho, as cópias de segurança e o aviso de "banco encolheu" passariam a guardar um rascunho que ninguém salvou.
- O rascunho guarda caminhos, e não a árvore inteira. Por quê: é pequeno, cabe na regra de que toda gravação passa por `caminhosDe…` e deixa conferir o conflito caminho por caminho.
- Setlist do rascunho apagado com o Organizar aberto (24/12/2026, revisão; escolhida pela recomendação, pendente de validação: Manoela): quando `atualizarTela` percebe que o setlist do Organizar sumiu, o app avisa "Este setlist foi apagado.", apaga o rascunho dele e volta para a Lista. A volta é direta, sem passar pelo formulário alterado nem pelo "Salvar" a caminho; a música e o formulário abertos ficam por cima. Alternativa descartada: trocar sozinho para organizar outro setlist.
- Gravação pela tela da música aberta pelo Organizar num lugar que está no rascunho (24/12/2026, revisão; escolhida pela recomendação, pendente de validação: Manoela): os caminhos do rascunho que batem com o que foi gravado (o mesmo, um de dentro ou um de fora) saem do rascunho (`gravouForaDoRascunho`). Vale a escolha mais recente, e o "Salvar" não acusa a própria pessoa de ter mudado o setlist.

## Correções da revisão (24/12/2026)
- Sair do Organizar pergunta também com a tela da música aberta por cima (`noOrganizarDeSetlist`, separada de `noRascunho`).
- A tabela aplica por cima só `caminhosParaSalvar`: o que outra pessoa apagou não aparece pela metade.
- Durante o "Salvar" (`salvandoRascunho`), a tabela não grava e a saída fica parada, sem aviso novo; no fim, sai do rascunho só o que foi gravado e continua igual, e `depois` só roda se a pessoa ainda está no Organizar daquele setlist (`aindaNoOrganizarDe`).
- Os casos do "Salvar" cancelam o espelho marcado para depois (`clearTimeout(tCopia)`).
- Abrir uma música pelo Organizar fecha o aviso com "Desfazer".

## Correções da revisão do merge com o login (24/12/2026)
- Tocar num bloco do índice com o Organizar aberto rola o Organizar até o bloco, sem perguntar e sem sair (documentos 06 e 11); os filtros e a ordenação do Organizar são desligados antes. O comentário de `podeSairDoOrganizar` diz isso.
- O índice, no Organizar, mostra os blocos do rascunho e é redesenhado junto com a tabela.
- "Pendências" com o rascunho mudado: depois de "Descartar" ou "Salvar" em "Sair sem salvar?", a Lista abre com o filtro de pendências ligado (`abrirPendencias` passa o próprio destino para `podeSairDoOrganizar`).
- Ajuda e tutorial: "Organizar" saiu do menu da miniatura e foi para o alto da Lista; o passo 9 usa o texto do plano 09.

## Correções da segunda revisão do merge (24/12/2026)
- Bloco do índice tocado com uma música aberta pelo Organizar por cima (computador): a música fecha primeiro, passando por `podeSairDoForm`; com o formulário alterado, nada muda (a música, o formulário e os filtros ficam). Depois, rola o Organizar até o bloco, como sem a música. Decisão do architect, escolhida pela recomendação, pendente de validação: Manoela.
- O índice mostra o rascunho sempre que a pessoa está no Organizar de um setlist, mesmo com a música aberta por cima (`arvoreDoRascunho`, a mesma regra de `arvoreDaTabela`: `arvoreComRascunho` com `caminhosParaSalvar`). O redesenho do Organizar passa a árvore já montada para o índice.
- `setlistVerificar()` com o Organizar aberto não mexe mais na tela: a tela do Organizar e a rolagem da página voltam como estavam, e o Organizar, o índice e a marca de rascunho são redesenhados depois que os rascunhos de verdade voltam.
