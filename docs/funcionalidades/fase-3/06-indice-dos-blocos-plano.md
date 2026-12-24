# Plano técnico: Índice dos blocos ("Ir para")
Planejamento: [06-indice-dos-blocos.md](06-indice-dos-blocos.md) · Entrega: Fase 3 · Menu (06 e 07), PR #10 · Atualizado em 24/12/2026

Plano escrito em 24/12/2026 com a aprovação geral de Manoela relatada pela sessão "Orquestrar chats e subchats [08] e [09]": pendente de validação (Manoela).

## Resumo da solução
Uma função pura tira dos itens do setlist aberto a lista de blocos com a contagem de músicas. O menu lateral ganha, logo depois de `#btn-lista`, uma lista de botões (um por bloco), desenhada a cada `renderLista`. No celular, um botão "Ir para" ao lado de `#btn-filtrar-lista` abre a mesma lista numa janela (`abrirModal`). Tocar num bloco vai para a Lista (se preciso), desliga busca e filtros, redesenha e rola até a linha `li[data-id]` do bloco, descontando a altura do topo preso da Lista (o mesmo cálculo de `mostrarLinhaAberta`).

## Tarefas
- [x] T1 `blocosDoSetlist(itens)`: devolve `[{id, titulo, n}]` na ordem; `titulo` vazio vira "Bloco"; `n` conta as músicas até o próximo bloco; músicas antes do primeiro bloco e pausas ficam de fora. Mais `rotuloDoBloco(b)` para o leitor de tela ("Sertanejo, 8 músicas" / "1 música"). — Onde: `index.html`, seção `lista` — Depende de: —
- [x] T2 `irParaBloco(id)`: se `modoAtual!=='lista'`, `trocarModo('lista')` (que já respeita `podeSairDoForm`); zera `#busca`, `filtro` e `filtroSituacao`; `renderChips()`, `renderLista()`; rola até o bloco com o topo preso descontado. Durante o Organizar da entrega do documento 11, rola a tabela até a linha do bloco: esse ramo entra na entrega que fizer primeiro a outra parte (se o 11 ainda não existir, não há ramo). — Onde: seção `lista` — Depende de: T1
- [x] T3 Menu lateral: `<div id="menu-blocos" role="group" aria-label="Partes do setlist">` logo depois de `#btn-lista` no `<nav id="rodape-lista">`; `pintarIndice()` chamada no fim de `renderLista` e em `marcarModo` (some no Palco, no menu recolhido e abaixo de 720 px, pelo CSS). Botões com a classe dos botões do menu, recuados, título com reticências (`text-overflow`), número à direita, altura `var(--toque)`. — Onde: HTML do menu, CSS do menu (bloco `@media(min-width:720px)`), seção `modos` — Depende de: T1, T2
- [x] T4 Celular: botão `#btn-ir-para` ("Ir para") ao lado de `#btn-filtrar-lista`, escondido quando não há bloco e a partir de 720 px; abre `abrirModal('Ir para', …)` com um botão por bloco; tocar fecha a janela e chama `irParaBloco`. — Onde: HTML do topo da Lista, seção `lista` — Depende de: T1, T2

## Verificações
- Casos de regra (na seção `verificações`, em `setlistVerificar()`):
  - `blocosDoSetlist([m, bloco "A", m, m, pausa, bloco "B", bloco "", m])` → `[{A,2},{B,0},{Bloco,1}]` (música antes do primeiro bloco fora; pausa não conta; título vazio vira "Bloco").
  - `blocosDoSetlist([m, m])` → `[]`.
  - `rotuloDoBloco({titulo:'A',n:1})` → `"A, 1 música"`; `n:0` → `"A, 0 músicas"`.
- Roteiros no navegador (dados de exemplo do próprio app, com gravações bloqueadas como nas outras entregas):
  1. 1280 px, setlist com 3 blocos: o menu mostra os 3 abaixo de "Lista", com as contagens certas. Tocar no terceiro: a linha do bloco fica logo abaixo do topo da Lista.
  2. 1280 px, "Minhas pendências" ligado, tocar num bloco: filtros desligados, Lista inteira, rolada até o bloco.
  3. 1280 px, em "Todas as músicas", tocar num bloco: abre a Lista no bloco.
  4. 1280 px, menu recolhido e Palco: o índice não aparece.
  5. 390 px: "Ir para" ao lado de "Filtrar"; abre a janela, tocar num bloco fecha e rola. Setlist sem bloco: botão escondido.
  6. Com música aberta ao lado (≥1100 px): tocar num bloco rola a Lista e a música continua aberta.
  7. Título de bloco muito comprido: reticências no menu, título inteiro no leitor (aria-label).
- Não precisa de verificação: atualização quando outro aparelho muda um bloco (já vem do `renderLista` existente, chamado a cada mudança).

## Como ficou na entrega (PR #10)
- O número de músicas fica numa coluna à direita do título, como na Lista, e não no texto "Sertanejo · 8" (`textoDoBloco` saiu). O leitor de tela lê o rótulo inteiro.
- O índice ganhou uma seção própria no `index.html` (`/* ===== índice dos blocos ===== */`), logo depois da seção `lista`.
- O ramo de `irParaBloco` para o Organizar com Salvar (documento 11) ainda não existe: entra com o 11.

## Como ficou com o Organizar com Salvar (PR #12, revisão de 24/12/2026)
- O ramo do Organizar entrou: com o Organizar de um setlist aberto, `irParaBloco` não troca de modo nem pergunta nada; `rolarOrganizarAteBloco` desliga os filtros e a ordenação por coluna do Organizar (eles escondem os blocos, como a busca e os filtros na Lista), redesenha e rola `#tela-organizar` até a linha (ou o cartão) do bloco, logo abaixo do cabeçalho preso da tabela. O rascunho não muda.
- Com uma música aberta pelo Organizar por cima, o toque num bloco fecha a música antes (passando por `podeSairDoForm`) e depois rola; e o índice continua com o rascunho (`arvoreDoRascunho`). Decisão do architect, escolhida pela recomendação, pendente de validação: Manoela.
- No Organizar, o índice lê a tabela, e não o banco (`itensDoIndice`: `montarEstado(arvoreDaTabela(), setlistDoOrganizar()).itens`), e é redesenhado junto com ela (`pintarOrganizar`): um bloco novo, renomeado ou tirado no rascunho aparece no índice na hora. Fora do Organizar, volta a ser o do setlist aberto.

## Dados e publicação
- Formato dos dados: não muda.
- Depende de internet: não; usa a última lista vista.
- Publicação: nada muda para quem grava ou lê.
