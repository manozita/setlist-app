# Plano técnico: Tom em lista com nome
Planejamento: [01-tom-em-lista-com-nome.md](01-tom-em-lista-com-nome.md) · Entrega: 1 da Fase 2 (T1 a T7) · Atualizado em 23/12/2026

Plano escrito com Manoela ausente: opção recomendada, seguida em 23/12/2026; Manoela valida depois.

## Resumo da solução
Os dois campos de tom deixam de ser `input` com `datalist` e passam a ser `select` (lista fechada do navegador), montado por uma função sem tela, `opcoesDeTom`. O valor guardado não muda de formato. Nada é convertido no banco: valor fora da lista entra como uma opção a mais, só enquanto estiver guardado.

## Tarefas
Lógica (developer):
- [x] T1 `TONS_DA_LISTA`: a lista dos 30 tons, na ordem do documento. `tomDaLista(t)`: verdadeiro se `t` é um dos 30. `tomTemFormato(t)`: verdadeiro se `t` casa com `^[A-G](#|b)?m?$` (o mesmo teste de `nomeDoTom`) — Onde: `index.html`, seção `transposição` — Depende de: —
- [x] T2 `opcoesDeTom(valor)`: devolve a lista de `{valor, texto}` do `select`: primeiro `{valor:'', texto:'Sem tom'}`; depois os 30, com `tomComNome`; e, se `valor` não é vazio nem está nos 30, uma opção a mais logo depois de "Sem tom": `tomComNome(valor)+' (fora da lista)'` quando `tomTemFormato`, senão `valor+' (não é um tom)'`. `htmlDoSelectDeTom(id, valor)` monta o `select` com `esc()` em valor e texto e a opção guardada marcada — Onde: seção `transposição` (a função de opções) e seção `formulário` (o HTML) — Depende de: T1
- [x] T3 `tomComAtencao(t)`: verdadeiro quando `t` não é vazio e não `tomTemFormato` (é o que decide a marca de atenção). `caminhosDeCelula` e `caminhosDoCampo` não mudam: continuam gravando o texto recebido, que agora vem do `select` — Onde: seção `transposição` — Depende de: T1
- [x] T4 Casos de regra de T1 a T3 e troca do caso "os 29 tons de `listaDeTons` têm nome" por "os 30 de `TONS_DA_LISTA` têm nome e nota conhecida" — Onde: seção `verificações` — Depende de: T1 a T3

Telas (frontend-developer):
- [x] T5 Formulário: `#f-tom1` e `#f-tom2` viram `select` (mesmos ids, para `lerForm`, `formAntes` e `camposAlterados` continuarem iguais); saem `listaDeTons`, `DATALIST` e o `datalist` `lista-tons`. O `select` usa a altura de `--toque` e as variáveis do `:root` — Onde: seção `formulário`, CSS "FORMULÁRIO" — Depende de: T2
- [x] T6 Organizar e "Todas as músicas": em `editarNaCelula`, os campos `tomOriginal` e `tomShow` abrem um `select` na célula (grava ao escolher, Esc ou sair sem mudar não grava, como `foiEditado` já garante); no celular, `modalTexto` ganha o parâmetro de opções e desenha o `select` no lugar do `input`. Sai o `datalist` `lista-tons-org`. Largura da coluna "Tom do show" (74 px): conferir se "G#m" e a seta do `select` cabem; se não couber, a célula mostra só o tom e a lista abre por cima — Onde: seção `modo organização` (ações e desenho) — Depende de: T2
- [x] T7 Marca de atenção: na célula e no cartão do celular, tom com `tomComAtencao` ganha a marca e o `title` "Não é um tom. Escolha um da lista."; procurar no arquivo por `lista-tons` e `listaDeTons` e não deixar sobra — Onde: seção `modo organização`, CSS "MODO ORGANIZAÇÃO" — Depende de: T3, T6

## Verificações
Como rodar: casos de regra com `setlistVerificar()` no console; roteiros em 390 px e 1280 px, com a cópia do banco real num banco de mentira.

- Lista fechada 🎵 → casos de regra: `TONS_DA_LISTA` tem 30 itens, sem repetição, 15 terminando em "m" e 15 não; `tomDaLista('Em')` verdadeiro, `tomDaLista('D#')` falso, `tomDaLista('S#')` falso. Caso que vale sempre: para os 30, `nomeDoTom` devolve nome não vazio e `SEMI[raiz(t)]` existe.
- Opções 🎵 → casos de regra: `opcoesDeTom('')` tem 31 itens e o primeiro é "Sem tom"; `opcoesDeTom('Em')` tem 31 e inclui `{valor:'Em', texto:'Em - Mi menor'}`; `opcoesDeTom('S#')` tem 32 e o segundo é `{valor:'S#', texto:'S# (não é um tom)'}`; `opcoesDeTom('D#')` tem 32 e o segundo é `{valor:'D#', texto:'D# - Ré sustenido (fora da lista)'}`. Nomes conferidos à mão: `Cb` → "Cb - Dó bemol"; `A#m` → "A#m - Lá sustenido menor".
- Atenção → casos de regra: `tomComAtencao('S#')` verdadeiro; de `''`, `'Em'` e `'D#'`, falso.
- Transposição não muda 🎵 → casos que valem sempre (já existem): `semitons` de Am para Fm continua −4; os casos de `transporTexto` continuam passando.
- Formulário (390 px e 1280 px) → roteiro: abrir "Editar" de "Infiel": os dois tons são listas, com "Am - Lá menor" e "Fm - Fá menor" escolhidos; trocar o tom do show para "Gm - Sol menor" e salvar: a tela mostra "Tom: Am → Gm (−2)"; voltar para Fm. Abrir e salvar sem mexer: nada é gravado (conferir no banco de mentira).
- Valor inválido → roteiro: abrir "Logo Eu": "S# (não é um tom)" está escolhido; salvar sem mexer não grava; em "Todas as músicas" a célula tem a marca de atenção; escolher "Sem tom" e depois recarregar: a opção "S#" sumiu (só no banco de mentira).
- Célula (1280 px) → roteiro: clicar no tom do show de uma música: a lista abre na célula; escolher grava; Esc não grava; todas as colunas continuam cabendo sem rolar para o lado.
- Celular (390 px) → roteiro: "Mais" → tom do show: a janela tem a lista; escolher e salvar grava; o cartão mostra o tom com nome.
- Sem internet → roteiro: em modo avião, clicar na célula mostra o aviso de conexão.
- Dados salvos da versão anterior → roteiro: com a cópia `setlist-app:v2` de antes da entrega, o app abre e os tons aparecem escolhidos nas listas.
- Não precisa de verificação: o desenho da lista aberta (é do navegador).

## Dados e publicação
- Formato dos dados: não muda. `tomOriginal` e `tomShow` continuam texto; nenhum valor é convertido. Cópias antigas do app abertas continuam gravando texto livre até recarregar.
- Depende de internet: só para gravar, como hoje.
- Publicação: nada muda.

## Decisões deste plano
- `select` do navegador, e não uma lista desenhada: é acessível, abre a roda de escolha no celular e não precisa de código novo. Alternativa: manter `datalist` e recusar o que não está na lista, descartada porque o navegador do celular mostra o `datalist` de jeitos diferentes (não confirmado em qual).
