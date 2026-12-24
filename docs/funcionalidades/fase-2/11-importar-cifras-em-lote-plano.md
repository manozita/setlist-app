# Plano técnico: Importar cifras em lote
Planejamento: [11-importar-cifras-em-lote.md](11-importar-cifras-em-lote.md) · Entrega: 7 (Parte B dos ajustes de 23/12) · Atualizado em 23/12/2026

## Resumo da solução
A janela "Colar várias" (`modalLetras`) é reescrita como a janela "Importar cifras" (`modalImportarCifras`). A leitura do texto colado e dos PDFs continua a mesma (`analisarLote`, `lerPdfs`, `destinoDoPdf`, `blocoDoPdf`). O que muda é o fim: em vez da prévia com "Usar nas N", aparece uma lista de linhas, cada uma com a sua situação e o seu "Salvar". A situação e os caminhos de cada linha saem de funções sem tela, com caso de regra. A fila "Falta cifra" sai inteira.

## Tarefas
- [ ] T1 (developer) `blocosDoTexto(txt, musicas)`: generaliza `analisarLote` para também devolver o trecho antes do primeiro nome reconhecido, como bloco `{nova: true, titulo: ''}`. É a mesma regra de separar o texto colado. `analisarLote` continua com a mesma saída para quem já a chama. — Onde: `colagem de letras em lote` — Depende de: —
- [ ] T2 (developer) `caminhosDeMusicaNova(arv, id, campos, r)`: generaliza `caminhosDeMusicaDoPdf` para receber os campos da música (`titulo`, `artista`, `cantores`, `link`, `tomOriginal`, `tomShow`, `letra`) e a leitura `r` da cifra, que pode faltar. Devolve um caminho só, `musicas/<id>`. `caminhosDeMusicaDoPdf` passa a chamar esta. O plano 12 usa a mesma função. — Onde: `importar PDF` — Depende de: —
- [ ] T3 (developer) `situacaoDaLinha(arv, linha)` e `caminhosDaLinha(arv, linha, campos, id)`:
  - A situação é `achada`, `nova`, `repetido` ou `erro`, mais o tipo (`cifra` ou `letra`), sempre calculada com a árvore de agora: uma música apagada volta a ser `nova`.
  - Caminhos de uma linha `achada` de cifra: `caminhosDeColarCifra` com `trocarLetra: false`, mais `caminhosDoLinkDoPdf`.
  - `achada` de letra: só `musicas/<id>/letra`.
  - `nova`: `caminhosDeMusicaNova` com o título e o cantor da linha. Devolve o erro `titulo` ou `cantor` sem caminhos.
  - `repetido` sem música escolhida, e `erro`: vazio.
  - Também `avisosDasLinhas(arv, linhas)`: "já tem cifra", "já tem letra" e "outra linha da mesma música".
  — Onde: `colagem de letras em lote` — Depende de: T1, T2
- [ ] T4 (developer) Tirar a fila:
  - saem `abrirFilaDeCifras` e `restantesDaFila`, e `musicasSemCifra` se ficar sem uso;
  - o parâmetro `fila` sai de `modalColar`, que passa a ser `modalColar(idMusica, inicial)`, com `inicial.aoSalvar` (avisa a janela em lote que a linha foi salva pelo "Conferir");
  - os chamadores mudam, e as verificações da fila saem.
  — Onde: `modais`, `banco de músicas` — Depende de: —
- [ ] T5 (frontend-developer) Janela "Importar cifras" no lugar de `modalLetras`:
  - campo de texto, lido 250 ms depois de parar de digitar, como em "Importar cifra";
  - "Importar PDF" com vários arquivos;
  - lista de linhas com a situação, a lista para trocar a música, os campos Título e Cantor (`lerMarcados`) da música nova e os avisos;
  - botões "Salvar" ou "Salvar como letra" (parados enquanto gravam), "Conferir" (`modalColar(id, {texto, pdf, aoSalvar})`) e "Remover";
  - a marca "Salva";
  - "Fechar sem salvar?" no ✕, quando sobra linha não salva;
  - a pergunta "Nome repetido" (`modalNomeRepetido`) antes de criar.
  A divisória da seção fica como está. — Onde: `colagem de letras em lote` — Depende de: T3, T4
- [ ] T6 (frontend-developer) "Cifras" aparece só em "Todas as músicas" e abre `modalImportarCifras` (`#o-cifras`, `pintarOrganizar`). "Colar várias de uma vez" sai dos Ajustes (`modalAjustes`). — Onde: `modo organização`, `modais` — Depende de: T5

## Verificações
- Texto com dois nomes do banco, cada um sozinho numa linha → caso de regra: `blocosDoTexto` devolve 2 blocos, cada um com a música certa.
- Texto colado antes do primeiro nome → caso de regra: o primeiro bloco é `{nova: true, titulo: ''}`. Sem nenhum nome do banco → um bloco só, `nova`.
- `analisarLote` não muda → os casos de regra que já existem continuam passando.
- Linha achada de cifra → caso de regra: `caminhosDaLinha` grava `cifra`, `tomCifra` e `capoCifra`; grava `tomOriginal` só quando ele está vazio; não grava `letra` quando a música já tem. 🎵
- 🎵 Vale sempre → caso de regra: nenhum resultado de `caminhosDaLinha` contém `tomShow`; a cifra gravada é igual à de `caminhosDeColarCifra` para o mesmo texto.
- Linha nova sem cantor → caso de regra: erro `cantor` e nenhum caminho.
- Linha nova com título e cantor → caso de regra: um caminho `musicas/<id>`, com `cantores`, `situacao: 'treino'`, a cifra, `tomCifra` e `linkCifra`, e sem item em `itens/`. 🎵
- Linha de letra achada → caso de regra: só `musicas/<id>/letra`.
- Música apagada depois da leitura → caso de regra: `situacaoDaLinha` vira `nova`.
- Dois PDFs da mesma música → caso de regra: `avisosDasLinhas` marca as duas linhas.
- Roteiro no navegador, em 390 px e em 1280 px:
  1. Em "Todas as músicas", tocar em "Cifras" → abre "Importar cifras".
  2. Escolher 3 PDFs: um de música do banco, um de música nova e um sem acordes → 3 linhas: Achada, Música nova, Não parece cifra.
  3. "Salvar" na linha achada → só ela fica "Salva".
  4. "Salvar" na linha nova sem cantor → "Escolha quem canta.".
  5. Marcar o cantor e salvar → a música aparece em "Todas as músicas".
  6. "Conferir" → abre "Importar cifra" já com o texto; salvar lá → a linha fica "Salva".
  7. ✕ com uma linha não salva → "Fechar sem salvar?".
  8. Ajustes sem "Colar várias"; Organizar sem "Cifras".
- Roteiro com dois aparelhos: salvar uma linha em A → a cifra aparece em B.
- Não precisa de verificação nova: a leitura do PDF (plano 09) e a leitura da cifra (plano 02), que não mudam.

## Dados e publicação
- Formato dos dados: não muda. A música nova é o registro de sempre (`registroDeMusica`), agora com `cantores`.
- Depende de internet: o leitor de PDF (como hoje) e cada "Salvar". Sem internet, o texto colado é lido, e as linhas continuam na janela com os avisos de hoje.
- Publicação: vai junto com a Fase 2, no merge da `fase-2` (Manoela).

## Decisões deste plano
- A janela nova reescreve `modalLetras` em vez de nascer ao lado dela, porque "Colar várias" sai do app (decisão de Manoela).
