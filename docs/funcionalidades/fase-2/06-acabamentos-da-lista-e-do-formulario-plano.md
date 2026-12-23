# Plano técnico: Acabamentos da Lista e do formulário
Planejamento: [06-acabamentos-da-lista-e-do-formulario.md](06-acabamentos-da-lista-e-do-formulario.md) · Entrega: 5 da Fase 2, junto com o plano 05 (T6 a T10; a numeração continua a do plano 05) · Atualizado em 23/12/2026

Plano escrito com Manoela ausente: opção recomendada, seguida em 23/12/2026; Manoela valida depois.

## Resumo da solução
Três ajustes pequenos, quase todos de CSS. Os filtros da Lista ganham o mesmo padrão do Organizar (`filtrosAbertosOrg`): uma variável fora do HTML e uma classe. O nome do setlist no menu troca `white-space:nowrap` por duas linhas. O "Cancelar" do formulário passa por `formMudou`, que já existe.

## Tarefas
Lógica (developer):
- [x] T6 `filtrosLigadosNaLista(filtro, filtroSituacao)`: devolve quantos filtros estão ligados (cada pessoa marcada conta 1; situação diferente de `todas` conta 1). `textoDeFiltrar(n)`: "Filtrar" ou "Filtrar · <n>". Casos de regra dos dois — Onde: `index.html`, seções `lista` e `verificações` — Depende de: —

Telas (frontend-developer):
- [x] T7 Lista: botão `#btn-filtrar-lista` na `.busca-caixa`, visível só abaixo de 720 px (`LARGURA_MENU`); variável `filtrosAbertosLista` (falsa ao abrir o app); as duas fileiras `.chips` ficam escondidas no celular enquanto ela é falsa (classe no `header`, sem `style`); `aria-expanded` e `aria-controls` no botão; `renderChips` atualiza o texto do botão. A partir de 720 px o botão some e as fileiras aparecem sempre. Com o setlist sem pessoas e sem itens, o botão não aparece — Onde: HTML de `#tela-lista`, CSS "TELA LISTA" e bloco `@media(min-width:720px)`, seção `lista` — Depende de: T6
- [x] T8 Menu no celular: `.set-nome` passa a até duas linhas (`-webkit-line-clamp:2`, sem `nowrap`), com a letra menor quando o nome passa de uma linha (medir `scrollWidth` ao pintar, em `pintarMenuSetlist`, e pôr uma classe); a altura da linha do menu não pode mudar (conferir o espaço de baixo da Lista, do Organizar e das janelas). No computador (720 px ou mais) nada muda — Onde: CSS "TELA LISTA", seção `shows` (`pintarMenuSetlist`) — Depende de: —
- [x] T9 Cancelar: `#f-cancelar` (nos dois formulários, de música e de bloco ou pausa) chama `formMudou(formAntes, lerForm(...))`; se mudou, abre a janela "Descartar o que você mudou?" com "Continuar editando" (fecha a janela e devolve o foco ao formulário) e "Descartar" (fecha o formulário como hoje); se não mudou, fecha direto — Onde: seção `formulário` — Depende de: —
- [x] T10 Conferência final da Fase 2: rodar `setlistVerificar()` (lista vazia), os roteiros "Fase 1 continua igual" de cada plano e atualizar `docs/tecnico/arquitetura.md` ("Partes do index.html" e padrões) com o que as entregas 1 a 5 criaram — Onde: `docs/tecnico/arquitetura.md` — Depende de: todas

## Verificações
- Contagem → casos de regra: `filtrosLigadosNaLista([], 'todas')` → 0; `(['leo'], 'todas')` → 1; `(['leo','mano'], 'ensaio')` → 3; `textoDeFiltrar(0)` → "Filtrar"; `textoDeFiltrar(2)` → "Filtrar · 2".
- Topo da Lista (390 px) → roteiro: medir a altura do `header` da Lista (`getBoundingClientRect`) com os filtros fechados: no máximo 150 px (antes: 231 px, medida da revisão da Fase 1); "Filtrar" abre as duas fileiras; marcar Leo e "Ensaio": a Lista filtra; fechar: o botão mostra "Filtrar · 2" e a Lista continua filtrada; desmarcar tudo: volta a "Filtrar".
- Topo da Lista (1280 px) → roteiro: não há botão "Filtrar"; as duas fileiras aparecem como hoje; o lado a lado continua igual.
- Largura que muda → roteiro: em 390 px com os filtros fechados, alargar para 1280 px: os filtros aparecem; voltar: fechados.
- "Minhas pendências" → roteiro (390 px): sem ninguém escolhido, tocar em "Minhas pendências" abre "Quem é você?" e depois filtra.
- Nome no menu → roteiro: no banco de mentira, com o setlist "Niver Jonas" aberto, o botão do menu mostra o nome inteiro em 390 px e em 360 px; renomear um setlist de teste para "Aniversário de casamento da Fernanda": duas linhas com reticências, e a linha do menu com a mesma altura; a última música da Lista não fica atrás do menu.
- Cancelar → roteiro (390 px e 1280 px): "Editar", mudar o título, "Cancelar": a pergunta aparece; "Continuar editando": o título digitado continua; "Cancelar" e "Descartar": a tela mostra o título antigo e nada foi gravado; "Editar" e "Cancelar" sem mexer: fecha direto. Repetir num bloco.
- Fase 1 continua igual → roteiro: trocar de música com o formulário alterado continua mostrando "Salve ou cancele a edição antes de trocar."
  - Medido em 23/12/2026 (entrega 5): topo da Lista em 390 px com os filtros fechados, 127 px (antes 231 px); aberto, 231 px; em 1280 px, 231 px, como antes. Botão do setlist no menu com "Niver Jonas" em 390 px e em 360 px: 46 px, o nome inteiro em duas linhas de 15 px; linha do menu com 63 px, como antes. "Aniversário de casamento da Fernanda": duas linhas, a primeira palavra partida ("ANIVER / SÁRIO…") porque sozinha não cabe na largura do botão, e reticências.
- Não precisa de verificação: a letra menor do nome, além da conferência visual.

## Decisões deste plano
- **Nome do setlist: letra menor só quando não cabe** (entrega 5, 23/12/2026): `medirNomeDoSetlist` mede o nome numa linha só, de 20 px como hoje; se não couber, a classe `nome-longo` passa a até duas linhas de 15 px (12 px do rótulo e 2 × 15 px cabem nos 46 px de `--toque`). Duas linhas de 20 px deixariam o botão mais alto que os vizinhos, o que o plano não permite. Palavra que sozinha não cabe numa linha é partida (`overflow-wrap:anywhere`). Pendente de validação (Manoela).
- **"Descartar" com o desenho de apagar** (`.b-excluir confirma`), como "Apagar setlist": é a ação que perde o que foi digitado. O ✕ e o toque fora da janela valem como "Continuar editando".
- **Filtrar conta "Minhas pendências" como filtro de situação** (1), como as outras situações.

## Dados e publicação
- Formato dos dados: não muda.
- Depende de internet: não.
- Publicação: nada muda.
