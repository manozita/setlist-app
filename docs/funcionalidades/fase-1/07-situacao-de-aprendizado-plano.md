# Plano técnico: Situação de aprendizado
Planejamento: [07-situacao-de-aprendizado.md](07-situacao-de-aprendizado.md) · Entrega: 4, situação de aprendizado · Atualizado em 23/12/2026

## Resumo da solução
Cada música guarda `situacao` (`treino`, `ensaio` ou `pronta`) e um mapa `treino` com quem já marcou. O aparelho guarda quem é a pessoa, escolhida uma vez em "Quem é você?". Marcar o treino grava só a entrada da própria pessoa, então duas marcações ao mesmo tempo não se apagam. Resumo, confirmação e filtros são funções sem tela.

## Tarefas
- [ ] T1 Integrantes: gravar PH (verde, `#4F9153`) e Jonas (roxo, `#7B5EA7`) em `pessoas`, com `ordem`. As duas cores já estão na paleta de pessoas do app. Aprovado por Manoela em 22/12/2026 — Onde: comando avulso, sem arquivo novo — Depende de: entrega 1
- [ ] T2 `quemSou`: lê e grava `setlist-app:v2:quem`; se o id não existir mais em `pessoas`, volta a ficar vazio — Onde: `index.html`, seção nova `/* ===== situação ===== */` — Depende de: entrega 1
- [ ] T3 `resumoTreino(musica, pessoas)`: devolve quantos marcaram, o total de integrantes e os nomes de quem falta, contando só pessoas que existem — Onde: seção `situação` — Depende de: T2
- [ ] T4 `marcarTreino(idMusica, marcado)`: grava ou apaga só `musicas/<id>/treino/<quemSou>`; sem `quemSou`, abre "Quem é você?" antes — Onde: seção `situação` — Depende de: T2
- [ ] T5 `mudarSituacao(idMusica, nova)`: para `ensaio` com alguém faltando, pede confirmação com os nomes; nos outros casos grava direto. Nunca apaga o mapa `treino` — Onde: seção `situação` — Depende de: T3
- [ ] T6 `filtrarPorSituacao(lista, situacao)` e `minhasPendencias(lista, quemSou)`: a segunda devolve as músicas em `treino` que a pessoa não marcou — Onde: seção `situação` — Depende de: T2
- [ ] T7 Tela "Quem é você?" (frontend-developer): modal com os nomes dos integrantes, aberto na primeira vez e pelos Ajustes; usa `abrirModal` — Onde: seção `modais` — Depende de: T2
- [ ] T8 Situação na tela da música (frontend-developer): a situação, o resumo "<n> de <total>" que abre quem falta, o botão de marcar o próprio treino e a troca de situação com a confirmação do planejamento — Onde: seções `tela música` e `formulário` — Depende de: T4, T5
- [ ] T9 Situação e filtros na Lista (frontend-developer): a situação em cada linha e os filtros "Todas as situações", cada situação e "Minhas pendências", ao lado dos chips de pessoas — Onde: seção `lista` — Depende de: T6
- [ ] T10 Casos de regra na seção `verificações` — Onde: fim do script — Depende de: T3, T5, T6

## Verificações
- Primeira abertura pergunta quem é → roteiro: aparelho sem `setlist-app:v2:quem`; abrir, escolher "Manô", recarregar; não pergunta de novo.
- Manô marca o treino em "Infiel" → caso de regra: `resumoTreino` com só Manô marcada e 5 integrantes devolve 1, 5 e os outros quatro nomes. Roteiro com dois aparelhos: Manô marca; o outro aparelho mostra "1 de 5".
- Marcar o treino de outro → caso de regra: `marcarTreino` com `quemSou` Leo só gera o caminho `musicas/<id>/treino/<idLeo>`. Roteiro: a tela só oferece marcar o próprio nome.
- Todos marcaram e vai para Ensaio → caso de regra: `mudarSituacao(id, 'ensaio')` com 5 de 5 não pede confirmação.
- Faltam PH e Jonas → caso de regra: devolve pedido de confirmação com os nomes "PH e Jonas"; sem confirmar, nada é gravado. Roteiro: a pergunta aparece com os dois nomes.
- Filtro por Ensaio → caso de regra: `filtrarPorSituacao` de uma lista com uma música de cada situação devolve só a de `ensaio`.
- Minhas pendências do Leo → caso de regra: de três músicas (em treino sem Leo marcado; em treino com Leo marcado; pronta), devolve só a primeira.
- Música nova → caso de regra: `criarMusica` devolve `situacao` `treino` e nenhum marcado.
- Ninguém escolhido → roteiro: fechar "Quem é você?" sem escolher; tudo aparece; ao marcar o treino, a pergunta volta.
- Integrante novo ou que saiu → caso de regra: `resumoTreino` ignora uma marcação de um id que não está em `pessoas` e conta como faltando um integrante novo.
- Dois marcam ao mesmo tempo → roteiro com dois aparelhos: Leo e Manô marcam a mesma música; ficam as duas marcações.
- Sem internet → roteiro: em modo avião, a situação e quem falta aparecem; marcar mostra o aviso de conexão.
- Voltou de Pronta para Treino individual → caso de regra: depois de `mudarSituacao` para `pronta` e de volta para `treino`, o mapa `treino` é o mesmo.
- Dados salvos da versão anterior → roteiro: música gravada sem `situacao` aparece como Treino individual, sem ninguém marcado.
- Não precisa de verificação: guardar a escolha no aparelho, além do primeiro roteiro.

## Dados e publicação
- Formato dos dados: entram `situacao` com os valores novos e o mapa `treino` nas músicas, e dois integrantes em `pessoas`. Música sem `situacao` é tratada como `treino`.
- Depende de internet: para marcar e para mudar a situação.
- Publicação: o arquivo novo sobe uma vez.

## Decisões deste plano
- Quem é a pessoa fica só no aparelho, sem senha: qualquer um pode escolher outro nome. Risco aceito por Manoela em 22/12/2026.
- Esta é a entrega 4: vem antes do Organizar (plano 04, entrega 5) e do menu (plano 06, entrega 6), porque os dois dependem da situação.
- PH e Jonas (T1) entram como integrantes e passam a poder ser escolhidos em "quem canta"; isso não muda o cantor de nenhuma música. A regra de pelo menos um cantor por música é do plano 03 (T12 a T15).
- O filtro de situação no Organizar é a tarefa T17 do plano 04.
- As telas seguem o mockup "Mockup Nota 6 - Show, Fase 1". O mockup ainda diz "show": nos textos que falam da lista, vale "setlist" (documento 02).
