# Plano técnico: Cópia de segurança
Planejamento: [04-copia-de-seguranca.md](04-copia-de-seguranca.md) · Entrega: 4 da Fase 2 (T1 a T17) · Atualizado em 23/12/2026

Plano escrito com Manoela ausente: opção recomendada, seguida em 23/12/2026; Manoela valida depois.

## Resumo da solução
O espelho de hoje (`setlist-app:v2`, por `guardarCopia`) não muda: ele continua acompanhando o banco, que é o que faz o app abrir sem internet com o que todos veem. Ao lado dele, o aparelho passa a guardar cópias datadas em chaves separadas do `localStorage`. Funções sem tela decidem quando guardar (`deveGuardarCopia`, `encolheu`) e o que gravar para restaurar (`caminhosDeRestaurar`). Baixar usa um arquivo montado na própria página; restaurar é um `PATCH` na raiz que troca os cinco ramos inteiros. Nenhum arquivo novo, nenhum servidor.

## Tarefas
Lógica (developer):
- [x] T1 `resumoDaArvore(arv)`: devolve `{musicas, comCifra, shows, itens}` (contagens; árvore nula ou sem os ramos devolve zeros) — Onde: `index.html`, seção `banco` — Depende de: —
- [x] T2 `encolheu(antes, agora)`: recebe dois resumos e devolve verdadeiro quando `antes.musicas >= 4` e (`agora.musicas === 0` ou `agora.shows === 0` ou `agora.musicas * 2 < antes.musicas`) — Onde: seção `banco` — Depende de: T1
- [x] T3 Cópias no aparelho: chaves `setlist-app:v2:copia:<rotulo>`, com `<rotulo>` igual ao dia (`aaaa-mm-dd`) ou `antes-<milissegundos>`; valor `{quando, motivo, arvore}` (`motivo`: `dia`, `mudanca` ou `restaurar`). `listarCopias()` lê as chaves e devolve `[{rotulo, quando, motivo, resumo}]`, da mais nova para a mais velha, ignorando chave com conteúdo que não abre; `lerCopiaGuardada(rotulo)`; `guardarCopiaDatada(rotulo, motivo, arv)`: grava e, depois, apaga as cópias `dia` além das 3 mais novas e as `mudanca`/`restaurar` além das 2 mais novas; se o navegador negar por falta de espaço, apaga a mais velha de todas e tenta de novo, até não haver o que apagar; devolve se guardou — Onde: seção `banco` — Depende de: T1
- [x] T4 `deveGuardarCopia(copias, resumoAgora, dia)`: verdadeiro quando não há cópia `dia` com o rótulo de hoje e o resumo de agora não `encolheu` em relação à cópia mais nova (sem cópia nenhuma, guarda se houver pelo menos uma música ou um setlist). Chamada quando a árvore inteira chega do banco (o primeiro aviso do `EventSource`), não a cada mudança — Onde: seção `banco` (`receberAviso`) — Depende de: T2, T3
- [x] T5 Antes do sumiço: em `receberAviso`, antes de trocar `arvore`, se `encolheu(resumoDaArvore(arvore), resumoDaArvore(nova))`, `guardarCopiaDatada('antes-'+agora, 'mudanca', arvore)` e marcar o aviso (uma vez por ocorrência). O mesmo teste, contra a cópia mais nova, quando a primeira árvore do dia chega já encolhida — Onde: seção `banco` — Depende de: T2, T3
- [x] T6 `copiaValida(obj)`: verdadeiro quando `obj` é objeto e cada um de `musicas`, `shows`, `itens`, `pessoas` e `generos`, quando presente, é objeto (não lista, não texto), e há pelo menos `musicas` ou `shows`. Aceita tanto `{quando, motivo, arvore}` quanto a árvore direta (`arvoreDaCopia(obj)` devolve a árvore) — Onde: seção `banco` — Depende de: —
- [x] T7 `caminhosDeRestaurar(arv)`: devolve `{pessoas, generos, musicas, shows, itens}` com o ramo da cópia ou `null` para cada um (no `PATCH` da raiz, cada chave troca o ramo inteiro; os caminhos não têm barra). `restaurar(rotuloOuArvore)`: guarda `antes-<agora>` com motivo `restaurar`, e só então `gravar(caminhosDeRestaurar(...))`; se a cópia de antes não puder ser guardada, não restaura e avisa — Onde: seção `banco` — Depende de: T3, T6
- [x] T8 Casos de regra de T1 a T7, com o `localStorage` trocado por um objeto de mentira dentro do caso (nenhum caso mexe nas cópias de verdade do aparelho nem grava no banco) — Onde: seção `verificações` — Depende de: T1 a T7

Telas (frontend-developer):
- [x] T9 Ajustes: bloco "Cópia de segurança" em `modalAjustes`, com a lista de `listarCopias()`, "Baixar cópia" (arquivo `setlist-app-<aaaa-mm-dd>.json` montado com `Blob` e um link com `download`; se o navegador não baixar, abrir o texto numa aba), "Baixar" e "Restaurar" por cópia, e "Restaurar de um arquivo" (`input type="file"`, lido com `FileReader`, tamanho máximo de 5 MB, conferido por `copiaValida`) — Onde: seção `modais` — Depende de: T3, T6
- [x] T10 Janela "Restaurar": os dois resumos, o aviso e os botões; o botão fica parado enquanto grava; em falha a janela continua aberta — Onde: seção `modais` — Depende de: T7
- [x] T11 Aviso de banco menor: `aviso()` com o botão "Ver cópias" (o `aviso` já aceita um botão), que abre os Ajustes no bloco das cópias. No Palco o aviso não aparece: fica para quando a pessoa sair do Palco — Onde: seções `banco` e `modais` — Depende de: T5, T9

Correções da revisão da entrega 4 (23/12/2026, com Manoela ausente: opção recomendada; pendente de validação):
- [x] T12 Banco que diminuiu de propósito: `encolheuDesdeACopia(copias, agora, dia)` compara com a última cópia guardada (`guardadaEm`: a hora da cópia do dia, ou a do rótulo das cópias de antes); se ela é uma cópia de antes guardada num dia anterior (`diaEmQueGuardou`) e o banco tem música e setlist, o banco de agora vira a referência e a cópia do dia é guardada sem aviso. `deveGuardarCopia` usa a mesma função. `copiaMaior` (a cópia com mais músicas) nunca sai, nem em `limparCopias` nem por falta de espaço. O aviso só diz "guardou uma cópia de antes" quando guardou naquele momento — Onde: seção `banco`
- [x] T13 Hora do espelho: `guardarCopia` grava `setlist-app:v2:espelho-em` depois do espelho (e apaga antes, para não ficar a hora de outro conteúdo); `receberAviso` passa a `cuidarDasCopias` a hora em que a árvore de antes veio do banco (`ultimoAviso`, ou `quandoDoEspelho()` antes do primeiro aviso); a cópia "antes da mudança" usa essa hora, e sem ela não é guardada — Onde: seção `banco`
- [x] T14 Arquivo inteiro: `arquivoDeCopiaValido` exige `musicas` e `shows` não vazios e `pessoas`; `copiaValida` confere que título, artista, cifra, letra, tons e notas da música, nome, data e local do setlist, nome e cor da pessoa e tipo, música, título e notas do item são texto, e a ordem do item é número, quando presentes; `podeRestaurarPorCima` recusa cópia sem setlist por cima de banco com setlist; `restaurar` de arquivo e `lerArquivoDeCopia` usam `arquivoDeCopiaValido` — Onde: seção `banco` e `modais`
- [x] T15 Aviso de setlists: `dadosDoAviso` e `textoDoAviso`; quando as músicas não diminuíram e os setlists sumiram, o aviso fala de setlists — Onde: seções `banco` e `modais`
- [x] T16 Sugestões da revisão: sem a cópia "antes de restaurar" com o banco vazio; "Baixar cópia" sem banco carregado mostra o aviso de conexão; `nomeDoArquivo` usa `diaEmTexto`, a mesma regra de `hoje()` — Onde: seções `banco`, `shows` e `modais`
- [x] T17 Casos de regra de T12 a T16 (antes do código; falharam pelo motivo esperado e depois passaram) — Onde: seção `verificações`

## Verificações
Como rodar: casos de regra com `setlistVerificar()`; roteiros em 390 px e 1280 px. **Todo roteiro de restaurar e de banco vazio roda só no banco de mentira.** Nenhum teste apaga ou restaura o banco real.

- Resumo → casos de regra: a árvore de exemplo devolve as contagens certas; `null` e `{}` devolvem zeros.
- Encolheu → casos de regra: de 54 para 0 músicas, verdadeiro; de 54 para 26, verdadeiro; de 54 para 27, falso; de 54 para 54 com 0 setlists, verdadeiro; de 3 para 0, falso (banco pequeno demais para julgar); de 0 para 54, falso.
- Guardar e limitar → casos de regra, no `localStorage` de mentira: guardar os dias 20, 21, 22 e 23: ficam 21, 22 e 23; guardar três `mudanca`: ficam as duas mais novas; com o `localStorage` de mentira recusando a primeira gravação por espaço: a mais velha é apagada e a nova entra; chave com texto que não é JSON é ignorada por `listarCopias`.
- Quando guardar → casos de regra: sem cópia e com 54 músicas, verdadeiro; com a cópia de hoje, falso; com a cópia de ontem (54) e hoje 54, verdadeiro; com a de ontem (54) e hoje 0, falso; sem cópia e banco vazio, falso.
- Cópia válida → casos de regra: a árvore de exemplo, verdadeiro; `{quando, motivo, arvore}`, verdadeiro; `[]`, `"x"`, `{musicas:[1,2]}`, `{foo:1}` e `null`, falso.
- Restaurar → casos de regra: `caminhosDeRestaurar` da árvore de exemplo devolve os cinco ramos; de uma cópia sem `generos`, `generos: null`. Caso que vale sempre: aplicar `caminhosDeRestaurar(c)` sobre qualquer árvore com `aplicarEvento` e montar o estado dá o mesmo que montar o estado de `c`.
- Cópia do dia → roteiro: abrir o app no banco de mentira: Ajustes mostra uma cópia de hoje com "54 músicas"; recarregar: continua uma só.
- Banco apagado → roteiro com duas abas (A e B) no banco de mentira: em B, apagar o ramo `musicas` pelo painel ou por um pedido direto; em A aparece o aviso com os números e "Ver cópias"; a lista de A tem a cópia "antes da mudança"; a tela de A mostra o banco vazio, como B.
- Restaurar, caminho feliz → roteiro: em A, "Restaurar" a cópia "antes da mudança": a janela mostra "Hoje no banco: 0 músicas" e "Na cópia: 54 músicas"; "Restaurar para todos": A e B voltam a mostrar as 54 músicas, os dois setlists e a ordem de antes; A tem a cópia "antes de restaurar".
- Restaurar, caminhos tristes → roteiro: "Cancelar" não grava; em modo avião, "Restaurar para todos" mostra o aviso de conexão e a janela continua; arquivo de texto qualquer em "Restaurar de um arquivo": "Este arquivo não é uma cópia do Setlist App."
- Baixar e restaurar do arquivo → roteiro (1280 px): "Baixar cópia" gera `setlist-app-<data>.json`; mudar o tom de uma música de teste; "Restaurar de um arquivo" com o arquivo baixado: o tom volta.
- Celular (390 px) → roteiro: o bloco cabe na janela de Ajustes, com os botões na altura de `--toque`.
- Palco → roteiro: no Palco não há aviso de cópia nem botão de restaurar.
- Dados salvos da versão anterior → roteiro: com a cópia `setlist-app:v2` de antes da entrega e nenhuma chave `copia:`, o app abre como antes e cria a primeira cópia quando o banco responde.
- Tamanho → medir e anotar no plano: o tamanho em caracteres da árvore do banco real (só as músicas, sem cifra, tinham 17.985 em 23/12/2026) e de uma árvore de mentira com 54 cifras de exemplo; se 6 cópias passarem de 3 milhões de caracteres, baixar para 2 cópias `dia` e 1 das outras. O limite do `localStorage` de cada navegador: não medido.
  - Medido em 23/12/2026 (entrega 4), contando os caracteres do JSON como o app grava: árvore do banco real 21.656 (só as músicas, 15.946; o número anterior, 17.985, contava os acentos escapados); árvore de mentira com as 54 músicas, cada uma com uma cifra de exemplo de 2.204 caracteres e uma letra de "la la la", 208.550. Seis árvores (3 cópias do dia, 2 das outras e o espelho) dão cerca de 1,26 milhão: abaixo de 3 milhões, então ficam 3 cópias `dia` e 2 das outras.
- Não precisa de verificação: o nome que o sistema dá ao arquivo baixado quando já existe um igual.

## Dados e publicação
- Formato dos dados no banco: não muda. Restaurar grava os cinco ramos inteiros de uma vez; o que outro aparelho mudou depois da cópia se perde, com aviso.
- No aparelho: chaves novas `setlist-app:v2:copia:<rotulo>`. O espelho `setlist-app:v2` e as outras chaves não mudam.
- Depende de internet: guardar cópia e baixar, não; restaurar, sim.
- Publicação: nada muda.

## Decisões deste plano
- **Cópias em chaves separadas, e não dentro do espelho.** Por quê: o espelho é regravado a cada mudança; com as cópias dentro, cada gravação reescreveria tudo e um erro de espaço derrubaria também o espelho.
- **O app não restaura sozinho.** Por quê: se cada aparelho devolvesse a sua cópia ao ver o banco menor, uma limpeza feita de propósito seria desfeita, e dois aparelhos com cópias diferentes brigariam. Alternativa: manter o espelho antigo quando o banco encolhe, descartada porque cada aparelho passaria a mostrar uma coisa.
- **`PATCH` na raiz com os cinco ramos**, e não `PUT` em `setlistApp`: é a mesma função `gravar` de todo o app, e não apaga ramos que o app não conhece.
- **Banco menor vira referência no dia seguinte, e a maior cópia fica** (correção da revisão, 23/12/2026): a referência é a última cópia guardada; se ela é uma de antes de outro dia, o banco de agora passa a valer. Por quê: o documento 04 pede que, no dia seguinte, a cópia nova seja a referência; sem isso as cópias do dia paravam e o aviso voltava sempre. Banco sem música ou sem setlist continua avisando, porque isso não acontece de propósito. A cópia com mais músicas nunca sai, para o repertório maior não se perder depois da troca (custa no máximo uma cópia a mais). Pendente de validação (Manoela).
- **Hora do espelho em chave própria** (correção da revisão, 23/12/2026): `setlist-app:v2:espelho-em`, ao lado das chaves `:quem`, `:aba` e `:menu`, em vez de mudar o formato do espelho, que a versão anterior também lê. Espelho sem hora não gera cópia "antes da mudança". Pendente de validação (Manoela).
