# Plano técnico: Leitura da cifra
Planejamento: [03-leitura-da-cifra.md](03-leitura-da-cifra.md) · Entrega: 3 da Fase 2 (T1 a T10) · Atualizado em 23/12/2026

Plano escrito com Manoela ausente: opção recomendada, seguida em 23/12/2026; Manoela valida depois. Depende da entrega 2 (`tipoDeLinha`, `cifraParaTocar`).

## Resumo da solução
A aba Cifra deixa de ser um `<pre>` só. O texto já transposto (`cifraParaTocar`) passa por duas funções sem tela: `partesDaCifra`, que agrupa as linhas em seções, pares, linhas de acordes, tablaturas e marcas de cantor, e `quebrarPar`, que corta um par na largura que cabe. A largura em colunas é medida uma vez por desenho (largura da área dividida pela largura de uma letra da fonte de largura fixa). A aba escolhida fica no `localStorage`. Nada muda nos dados.

## Tarefas
Lógica (developer):
- [x] T1 `partesDaCifra(txt, pessoas)`: percorre as linhas com `tipoDeLinha` e devolve uma lista de partes: `{tipo:'secao', texto}` (sem os colchetes); `{tipo:'par', acordes, letra}` (linha `acordes` seguida de linha `letra`); `{tipo:'acordes', acordes}` (linha `acordes` sem letra embaixo; o `[texto]` da frente vira uma parte `secao` antes dela); `{tipo:'letra', letra}`; `{tipo:'tab', linhas}` (linhas `tab` seguidas, juntas); `{tipo:'voz', nome, cor}` (linha `Nome:`, pela mesma regra de `blocosVoz`; `cor` só quando o nome é de um integrante, passada por `corSegura`); `{tipo:'vazia'}` (uma só para várias seguidas). Texto em que `transporTexto` reconhece acordes entre colchetes devolve uma parte só, `{tipo:'corrido', texto}`. A regra do nome com dois-pontos sai de `blocosVoz` para uma função `marcaDeVoz(l, pessoas)` usada pelas duas — Onde: `index.html`, seções `voz na letra` e `leitor de colagem` — Depende de: entrega 2
- [x] T2 `quebrarPar(acordes, letra, colunas)`: devolve a lista de pedaços `{acordes, letra}`. Se o par cabe (as duas linhas, sem os espaços do fim, têm até `colunas`), devolve um pedaço. Senão, procura o corte da coluna `colunas` para trás: um espaço da letra em que a linha de acordes também tem espaço naquela coluna e na anterior (ou acabou antes); corta as duas linhas ali, tira os espaços do começo do pedaço seguinte nas duas linhas pela mesma quantidade, e repete. Sem espaço que sirva, corta no começo do último acorde que começa antes de `colunas`; sem isso, corta em `colunas` (ou no fim do acorde que atravessa). `colunas` menor que 8 vale 8. `quebrarAcordes(acordes, colunas)` faz o mesmo para a linha só de acordes, cortando entre dois acordes — Onde: seção `transposição` — Depende de: —
- [x] T3 Aba lembrada: `CHAVE_ABA = CHAVE2+':aba'`; `abaGuardada()` devolve `letra` ou `cifra` (qualquer outro valor vale `letra`); `guardarAba(a)` guarda só esses dois, com `try`; `abaParaAbrir(guardada, it)`: a guardada, a não ser que o item não tenha conteúdo nela e tenha na outra. `abrirMusica`, `abrirMusicaAvulsa` e `irPara` usam `abaParaAbrir` no lugar de `abaAtual='letra'` — Onde: seção `tela música` — Depende de: —
- [x] T4 Casos de regra de T1 a T3 — Onde: seção `verificações` — Depende de: T1 a T3

Telas (frontend-developer):
- [ ] T5 `colunasDaCifra()`: mede a largura útil de `#m-conteudo` e a de uma letra (um `span` escondido com 10 letras na fonte e no tamanho da cifra, dividido por 10) e devolve o número inteiro de colunas — Onde: seção `tela música` — Depende de: —
- [ ] T6 `htmlDaCifra(partes, colunas, transposta)`: monta o HTML: seção como título (`.cifra-secao`); par como bloco `.cifra-par` com duas linhas `white-space:pre` (a de acordes com a cor `--brasa`, como o `<b>` de hoje); tablatura em `.cifra-tab` com `overflow-x:auto` e, com `transposta`, "Tablatura no tom em que foi colada."; marca de voz como em `.letra-voz`, com a borda da cor até a marca seguinte; parte `corrido` em `white-space:pre-wrap` com os acordes pintados. Todo texto por `esc()`. `renderConteudo` usa `cifraParaTocar` → `partesDaCifra` → `htmlDaCifra`, e o rodapé da aba mostra o texto do tom (T16 da entrega 2) — Onde: seção `tela música`, CSS "TELA MÚSICA" — Depende de: T1, T2, T5
- [ ] T7 Redesenho: ao mudar o tamanho (`A+`/`A−`), ao girar o aparelho e ao mudar a largura da janela (um `resize` com espera de 150 ms, só com a aba Cifra na tela), refazer a quebra guardando a rolagem pela parte que estava no alto da tela (índice da parte), e não pelo número de pixels — Onde: seções `tela música` e `ações` — Depende de: T6
- [ ] T8 Abas: o toque em Letra ou Cifra chama `guardarAba`; Notas não é guardada — Onde: seção `ações` — Depende de: T3
- [ ] T9 Palco e lado a lado: conferir as três formas de abrir a música (tela inteira, Palco, coluna da direita a partir de 1100 px): a medida de `colunasDaCifra` usa a largura da coluna em que a música está — Onde: seção `tela música`, CSS dos blocos `@media` — Depende de: T6
- [ ] T10 Limpeza: tirar `.cifra-txt` e o uso de `pintarCifra` na aba, se nada mais usar (a prévia da janela de colar continua com `<pre>`); atualizar "Partes do index.html" na arquitetura — Onde: CSS "TELA MÚSICA", `docs/tecnico/arquitetura.md` — Depende de: T6

## Verificações
Como rodar: casos de regra com `setlistVerificar()`; roteiros em 390 px e 1280 px num banco de mentira, com cifras de exemplo de letra inventada.

- Partes → caso de regra com o texto `[Intro] G  D` / vazia / `[Refrão]` / `G        C` / `la la la la` / `Leo:` / `D` / `la la` / `E|--3--|` / `B|--0--|` e pessoas com Leo: `secao "Intro"`, `acordes "G  D"`, `vazia`, `secao "Refrão"`, `par`, `voz Leo` com a cor dele, `par`, `tab` com 2 linhas. Com `Coro:` no lugar de `Leo:`: `voz` sem cor. Texto `[C]la la [G]la`: uma parte `corrido`.
- Quebra do par 🎵 → casos de regra: o exemplo do documento (`C       G     Am` sobre `la la la la la la`, 12 colunas) devolve `[{acordes:'C       G', letra:'la la la la'}, {acordes:'  Am', letra:'la la'}]`; o mesmo par com 40 colunas devolve um pedaço só, igual à entrada; corte que cairia dentro de um acorde (`C     F#m7` sobre `la la la la la`, 8 colunas: o F#m7 ocupa as colunas 6 a 9) corta antes do acorde; letra sem espaço (`lalalalalalalalala`, 8 colunas) corta em 8 sem partir acorde; acordes mais compridos que a letra (`C   G   Am  F` sobre `la la`) não perde nenhum acorde.
- Casos que valem sempre 🎵, para os pares do texto de exemplo e larguras de 8 a 60: juntando as letras dos pedaços com um espaço, sai a letra original (sem espaços repetidos); a lista de acordes dos pedaços, na ordem, é a lista de acordes original; nenhum pedaço tem linha maior que a largura, salvo palavra ou acorde sozinho maior que ela; para cada acorde, a distância até o começo da palavra de baixo é a mesma de antes.
- Depois de transpor 🎵 → caso de regra: par `Dm   G` sobre `la la la`, subindo 8 com bemol (`Bbm  Eb`), quebrado em 5 colunas: os dois acordes aparecem inteiros e separados.
- Aba lembrada → casos de regra: `abaParaAbrir('cifra', {cifra:'x', letra:'y'})` → `cifra`; `abaParaAbrir('cifra', {cifra:'', letra:'y'})` → `letra`; `abaParaAbrir('cifra', {cifra:'', letra:''})` → `cifra`; `abaGuardada()` com `notas` ou lixo no aparelho → `letra`.
- Leitura (390 px) → roteiro: abrir a música de teste com versos de 60 letras: nenhuma linha passa da largura (a página não rola para o lado); os acordes estão em cima das mesmas sílabas que no texto colado; "Refrão" aparece destacado; o trecho depois de "Leo:" tem a cor do Leo; a tablatura rola para o lado dentro do bloco dela.
- Tamanho → roteiro: tocar em `A+` três vezes no meio da música: a quebra se refaz e a parte que estava no alto continua na tela; girar o celular (ou alargar a janela): idem.
- Transposta → roteiro: com tom do show diferente do tom da cifra, os acordes mudam, a tablatura continua igual e mostra "Tablatura no tom em que foi colada."; o rodapé diz "Acordes já no tom do show (<tom>)."
- Lado a lado (1280 px) → roteiro: no modo Lista, a cifra quebra na largura da coluna da direita; recolher o menu: a quebra se refaz.
- Palco → roteiro: com a música de teste marcada como Pronta, o Palco abre na aba lembrada e a cifra quebra igual.
- Aba lembrada → roteiro: escolher Cifra, ir para a próxima música: abre na Cifra; recarregar a página e abrir uma música: Cifra; música só com letra: abre na Letra.
- Sem cifra e sem letra → roteiro: a tela vazia de hoje, com os links.
- Fase 1 continua igual → roteiro: a aba Letra e a aba Notas aparecem como antes; as partes de cada cantor na letra continuam com cor (o caso de regra de `blocosVoz` continua passando depois de `marcaDeVoz`).
- Não precisa de verificação: a rolagem lateral do bloco de tablatura (é `overflow` do navegador).

## Dados e publicação
- Formato dos dados: não muda. O aparelho ganha a chave `setlist-app:v2:aba` no `localStorage`.
- Depende de internet: não.
- Publicação: nada muda.

## Decisões deste plano
- **Quebra calculada em colunas, e não pelo navegador.** Por quê: o navegador quebra cada linha por conta própria, e a linha de acordes se separa da sílaba. Alternativa: diminuir a letra até caber, descartada porque no palco a letra pequena não se lê a um braço de distância.
- **Aba por aparelho.** Por quê: quem toca quer sempre a Cifra e quem canta, a Letra; guardar por música daria uma escolha por música em cada aparelho.
