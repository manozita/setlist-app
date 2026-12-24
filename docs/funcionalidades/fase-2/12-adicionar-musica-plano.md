# Plano técnico: Adicionar música
Planejamento: [12-adicionar-musica.md](12-adicionar-musica.md) · Entrega: 7 (Parte B dos ajustes de 23/12) · Atualizado em 23/12/2026

## Resumo da solução
A janela "Adicionar música" (`modalAdicionarMusica`) substitui a linha `#o-nova`. "Importar cifra" usa a mesma janela de hoje (`modalColar`) num modo sem música: em vez de gravar, ela devolve a leitura para a janela de adicionar. "Salvar" monta a música por `caminhosDeMusicaNova` (plano 11, T2) e grava tudo numa gravação só.

## Tarefas
- [ ] T1 (developer) `modalColar(null, {titulo, aoUsar})`: sem música, a janela não grava. "Salvar" chama `aoUsar(r, opcoes, pdfLido)` e fecha. O aviso "Outra música identificada" compara com o título recebido; sem título, não avisa. — Onde: `modais` — Depende de: plano 11, T4
- [ ] T2 (developer) `camposComACifra(campos, r, opcoes, pdfLido)`: função pura. Preenche título e artista do PDF só se estiverem vazios, o tom original com o tom lido só se ele estiver vazio e for um dos 30 da lista (`tomDaLista`), e a letra da cifra só se a letra estiver vazia. Nunca mexe no tom do show. — Onde: `banco de músicas` — Depende de: —
- [ ] T3 (developer) `criarMusica(campos, idShow, r, opcoes)` passa a montar os caminhos por `caminhosDeMusicaNova`, que leva a cifra, `tomCifra` e `capoCifra` na mesma chave. `criarPelaLinha`, `pintarNovaOrg` e `cantoresDaNovaOrg` saem. — Onde: `banco de músicas`, `modo organização` — Depende de: plano 11, T2
- [ ] T4 (frontend-developer) Botão "Adicionar música" no lugar de `#o-nova` e janela com os campos:
  - Título, Cantor (marcadores), Artista;
  - Tom original e Tom do show (`htmlDoSelectDeTom`);
  - "Importar cifra", e a linha "Cifra em <tom>" com "Trocar" e "Tirar";
  - Letra.
  Erros embaixo do campo: "Escreva o título." e `erroDeCantor()`. A pergunta "Nome repetido" antes de criar. "Cancelar" com algo preenchido abre "Descartar o que você mudou?". A música nova entra em `novasOrg`. "Salvar" fica parado enquanto grava. — Onde: `modo organização`, `modais` — Depende de: T1, T2, T3

## Verificações
- Cifra com "Tom: G" e tom original vazio → caso de regra: `camposComACifra` devolve tom original G e tom do show vazio. 🎵
- 🎵 Vale sempre → caso de regra: `camposComACifra` nunca muda `tomShow`, com qualquer leitura.
- Título já digitado e PDF com outro título → caso de regra: o título digitado fica.
- Letra digitada → caso de regra: a letra da cifra não troca a digitada.
- Criar com cifra → caso de regra: `caminhosDeMusicaNova` devolve um caminho só, `musicas/<id>`, com `cifra`, `tomCifra`, `capoCifra`, `cantores` e `situacao: 'treino'`.
- Sem título ou sem cantor → caso de regra: erro e nenhum caminho.
- Roteiro no navegador, em 390 px e em 1280 px:
  1. "Adicionar música" → a janela abre, e a linha "Nova música" não existe mais.
  2. "Salvar" vazio → os dois erros.
  3. Importar um PDF → título, artista, tom original e letra preenchidos.
  4. "Salvar" → a música aparece em "Todas as músicas", em nenhum setlist.
  5. "Cancelar" com algo preenchido → pergunta antes.
  6. Título repetido → "Nome repetido".
- Não precisa de verificação nova: a leitura da cifra dentro de "Importar cifra" (planos 02 e 09).

## Dados e publicação
- Formato dos dados: não muda.
- Depende de internet: "Salvar" e o leitor de PDF, como hoje; sem internet, a janela continua com tudo preenchido.
- Publicação: com a Fase 2.
