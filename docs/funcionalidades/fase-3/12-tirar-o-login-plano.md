# Plano técnico: tirar o login e voltar ao "Quem é você?"
Planejamento: decisão de Manoela em 24/12/2026, relatada pela sessão "[10] Orquestrador da fase 3 e front" (palavras dela: "Eu acho que eu quero tirar o acesso por e-mail e senha. Acho que não precisa ter e-mail nem senha. Eu quero só o acesso normal mesmo. […] a pessoa decide quem é e você atribui o usuário à máquina"; das três opções, ela escolheu "Aberto, como antes") · Entrega: tirar o login · Atualizado em 24/12/2026

Desfaz o login do plano 01 (PR #8). Escrito pela sessão "[10] Execução da Fase 3" com a regra desta execução: seguir a opção recomendada. As escolhas marcadas "(escolhida pela recomendação)" ficam pendentes de validação (Manoela).

## Resumo da solução
O app volta ao jeito de antes do PR #8 no que é login: banco aberto, lido e gravado sem token, e cada aparelho escolhe "Quem é você?" uma vez, guardado no aparelho (`setlist-app:v2:quem`). O código de "Quem é você?" volta da `main` de antes do login (commit `d318f87`), ajustado ao que entrou depois: app sem internet (#9), índice, pendências e tipo de integrante (#10), tutorial (#11) e Organizar com Salvar (#12), que ficam.

## O que volta (da `main` antes do login, `d318f87`)
- `CHAVE_QUEM` lida ao abrir, `quemGuardado`, `guardarQuem(id)`, `quemSou()` lendo o aparelho (com `quemValido`).
- `modalQuem(depois)`, `devePerguntarQuem`, `perguntarQuemNaPrimeiraVez`, `perguntouQuem`, `pintarQuem`.
- Em Ajustes, o campo "Quem é você?" para trocar, no lugar da seção "Conta".
- Onde o login pôs `avisoSemQuem()` (marcar treino, janela de situação, chip e filtro "Minhas pendências" na Lista e no Organizar, "Pendências" do menu), volta a abrir "Quem é você?" e depois seguir (`modalQuem(depois)`), como era.
- Os textos são os de antes do login, sem texto novo.

## O que sai
- Seção `entrada` inteira: `CHAVE_API`, `pedirAuth`, `entrar`, `renovarToken`, `tokenAtual`, `comToken`, `comAuth`, `lerNoBanco`, `gravarNaRaiz`, `RAIZ_BANCO`, `erroDeEntrar`, `oQueFazerNaRecusa`, `fazerNaRecusa`, `recusaDaEntrada`, `reabrirDepois` e a espera crescente que só servia ao login, `conferirAcesso`, `conferirAcessoAoConectar`, `apagarQuandoPuder`, `acessoTiradoEsperando`, `podeTirarDaTela`/`conferirTirarDaTela`/`pedidoDaLeitura` (se não sobrar quem use), `chavesDoRepertorio`/`apagarDoAparelho` (o "Sair"), `comoAbrir`, `abrirApp`, `abrirSoParaLer`, `soLeitura`, `sairDaLeitura`, `mostrarEntrar`, `entradaNaoConfirmada`, `depoisDeEntrar`/`entradaConfirmada`, "Quem tem acesso" (`lerAcessos`, `situacaoDoAcesso`, `liberar`, `tirarAcesso`, `mandarEmailDeNovo`, `erroDeLiberar`, `caminhosDeLiberar`, `contasSemRegistro`, limite de e-mail…), `avisoSemQuem`, `TXT_SEM_NOME`.
- Telas: a tela Entrar (`#tela-entrar` e o CSS de `body.sem-entrada`), a faixa "Entre de novo…" (`#faixa-entrar`; `faixaDaLista` volta a só decidir a faixa de sem conexão, ou some se não sobrar uso), a seção "Conta" de Ajustes, as janelas "Quem tem acesso", "Liberar pessoa" e "Tirar acesso".
- Banco: `ouvirBanco` abre `BANCO+'.json'` sem `?auth=`; `gravar` e `gravarSeNaoExiste` mandam sem token. `auth_revoked` e `cancel` voltam ao que eram antes do login.
- Os casos de regra do login saem; os de "Quem é você?" de antes voltam.

## O que fica
- App sem internet (#9): `sw.js`, manifesto, faixa com a hora, aviso de versão nova, "Instalar no celular". `conexaoEmSilencio` perde as guardas do login (`entradaNaoConfirmada`, `acessoTiradoEsperando`). O `sw.js` pode continuar sem interceptar os endereços do login: não faz mal (não mexer nele nesta entrega).
- Índice, pendências e tipo Cantor/Musicista (#10). Organizar com Salvar (#12): os rascunhos ficam no aparelho como estão (o "Sair", que os apagava, sai).
- Tutorial (#11): passa a abrir depois da primeira escolha de "Quem é você?" e não mais pelo login. Ponto fixo: no lugar de `depoisDeEntrar()`, a primeira árvore inteira de cada abertura chama `abrirTutorialSePrecisa()` quando há pessoa escolhida (assim quem já tinha escolhido o nome antes, e nunca viu o tutorial, vê uma vez), e `modalQuem` chama `abrirTutorialSePrecisa()` logo depois de uma escolha (escolhida pela recomendação). A marca `pessoas/<id>/tutorialVisto` continua; a regra de abrir só com a Lista na frente também. A ordem na primeira vez fica: "Quem é você?" → tutorial (que começa por "Você canta, toca ou os dois?").

## Tarefas
- [x] T1 Banco sem token: `ouvirBanco`/`abrirFonte`, `gravar`, `gravarSeNaoExiste` sem `comToken`/`comAuth`; `auth_revoked`/`cancel` como antes do login. — Onde: `banco` — Depende de: —
- [x] T2 "Quem é você?" de volta (lógica e tela, como era): `CHAVE_QUEM`, `quemGuardado`, `guardarQuem`, `quemSou`, `modalQuem`, `devePerguntarQuem`, `perguntarQuemNaPrimeiraVez` (chamada onde era), campo de Ajustes; trocar `avisoSemQuem()` por `modalQuem(depois)` nos pontos listados acima. — Onde: `situação`, `lista`, `modo organização`, `modais` — Depende de: T1
- [x] T3 Tirar a seção `entrada`, a tela Entrar, a faixa "Entre de novo", "Conta" e "Quem tem acesso", e o que só servia a eles (lista em "O que sai"). Abertura como antes do login: `arvore=lerCopia()` e `ouvirBanco()`. Ao abrir, apagar a entrada guardada (`setlist-app:v2:entrada`), que não serve mais. — Onde: `entrada`, fim do script, HTML e CSS — Depende de: T1, T2
- [x] T4 Tutorial: `abrirTutorialSePrecisa()` na primeira árvore inteira de cada abertura (com pessoa) e depois da escolha em `modalQuem`. — Onde: `tutorial do primeiro acesso`, `banco` — Depende de: T2, T3
- [x] T5 Verificações: saem as do login; voltam as de "Quem é você?" de antes (adaptadas ao que entrou depois); casos novos para o tutorial depois da escolha. — Onde: `verificações` — Depende de: T1 a T4
- [x] T6 Documentos: `docs/tecnico/arquitetura.md` (sem a seção do login; decisões "Banco fechado, com login" e "Quem é a pessoa vem da conta" trocadas de volta por banco aberto e "Quem é você?" no aparelho); nota no alto do plano 01 e do documento 01 ("desfeito em 24/12/2026, ver plano 12"); `docs/memoria/decisoes.md` com o texto exato aprovado (abaixo). — Depende de: T1 a T5

## Verificações
- Casos de regra:
  - `quemSou()` com `quemGuardado` de quem está na banda → o id; de quem saiu → vazio.
  - `devePerguntarQuem` como antes do login (só depois da árvore do banco, sem pessoa válida, com a Lista na frente, uma vez por uso).
  - Marcar treino, chip e filtro "pend" e "Pendências" sem pessoa → abrem "Quem é você?" e, escolhida a pessoa, seguem (treino marcado, filtro ligado).
  - `gravar` manda `BANCO+'.json'` sem `?auth=`; `ouvirBanco` abre sem `?auth=`.
  - Ao abrir, a chave `setlist-app:v2:entrada` some; espelho, cópias, rascunhos e preferências ficam.
  - Tutorial: escolher "Quem é você?" pela primeira vez com a Lista na frente e sem `tutorialVisto` → tutorial abre; com `tutorialVisto` → não abre; primeira árvore inteira com pessoa escolhida e sem `tutorialVisto` → abre uma vez.
  - Nenhum caso faz pedido de rede de verdade.
- Roteiros no navegador (390 px e 1280 px):
  1. Aparelho limpo: abre a Lista; chega a árvore; "Quem é você?" abre sozinha; escolher → tutorial começa por "Você canta, toca ou os dois?".
  2. Ajustes: "Quem é você?" troca o nome; não há "Conta", "Quem tem acesso" nem "Sair".
  3. Aparelho que tinha entrado com a conta (entrada guardada): abre a Lista sem a tela Entrar, a entrada some do `localStorage`, "Quem é você?" pergunta de novo.
  4. Abrir com dados salvos da versão anterior ao login (`:quem` guardado): o nome continua.
  5. Modo avião: abre com o espelho e a faixa com a hora (#9).
  6. Organizar com rascunho: continua funcionando (#12).
- Não precisa de verificação: o ramo `acesso` no banco (fica parado, sem uso).

## Dados e publicação
- Formato dos dados: nada muda no banco. O ramo `acesso` e as contas do Firebase Authentication ficam parados, sem uso (limpar no console é opcional, de Manoela). No aparelho, a chave `setlist-app:v2:entrada` é apagada ao abrir; `setlist-app:v2:quem` volta a ser lida.
- Quem entrou com a conta escolhe "Quem é você?" de novo (decisão de Manoela). Nada do repertório se perde.
- Regras do banco: as "regras da estreia" podem ficar como estão, porque `setlistApp` continua aberto (`.read`/`.write` verdadeiros).
- Depende de internet: como antes do login (abre sem internet com o espelho; alterar precisa de conexão).
- Publicação: o merge publica no Vercel. O banco já está aberto em `setlistApp`, então a versão nova funciona na hora, e a versão com login, ainda aberta em algum celular, continua funcionando até recarregar.

## Linhas de `docs/memoria/decisoes.md` (texto aprovado por Manoela, relatado pela orquestração)
- Em Produto, no lugar da linha do login: `- O banco fica aberto, sem login: cada aparelho escolhe "Quem é você?" uma vez e fica com esse nome; o risco de direito autoral foi aceito por Manoela (24/12/2026; antes era login por e-mail e senha, mudou porque Manoela não quer e-mail nem senha para a banda)`
- Saem: "Acesso tirado só apaga o repertório do aparelho…", "Login pelo serviço do Firebase chamado por endereço web…" e "A chave da web do Firebase pode ficar no `index.html`…".

## Decisões deste plano
- Trazer de volta o código de "Quem é você?" da `main` de antes do login, em vez de escrever de novo (escolhida pela recomendação): é o código que a banda já usou, com as verificações dele.
- O tutorial abre depois da escolha de "Quem é você?" e também na primeira árvore de cada abertura, para quem já tinha nome e nunca viu (escolhida pela recomendação).
- A entrada guardada é apagada, sem passar a pessoa dela para "Quem é você?" (como Manoela descreveu: quem entrou escolhe de novo).
- O `CLAUDE.md` ainda cita a exceção da chave da web e "sem login": mudar é decisão de Manoela (pendente de validação: Manoela).
