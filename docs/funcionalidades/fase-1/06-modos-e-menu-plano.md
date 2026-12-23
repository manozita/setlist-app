# Plano técnico: Modos e menu
Planejamento: [06-modos-e-menu.md](06-modos-e-menu.md) · Entrega: 6, modos e menu · Atualizado em 23/12/2026

> Nota de 23/12/2026: o plano [08-setlist-no-menu-e-todas-as-musicas-plano.md](08-setlist-no-menu-e-todas-as-musicas-plano.md) muda o que as tarefas T1, T6 e T9 construíram: `modoAtual` ganha o valor `musicas`, o menu ganha `#btn-setlist` e as dicas, e os avisos de vazio do Palco e da Lista ganham botão. As tarefas abaixo continuam como registro do que foi feito.

## Resumo da solução
Uma variável `modoAtual` (`palco`, `lista` ou `organizar`) decide qual tela aparece; o app abre em `lista`. O `nav` que hoje é o rodapé da lista vira o menu dos três modos: embaixo no celular e na lateral esquerda a partir de 720 px, só por CSS. O Palco passa a percorrer uma lista própria, só com as músicas prontas, calculada por uma função sem tela.

## Ordem das entregas
Esta é a entrega 6, a penúltima: depois dela só vem o lado a lado (plano 05, entrega 7). Ela vem depois da situação (plano 07, entrega 4) e do Organizar (plano 04, entrega 5): ela tira "+ Música", "+ Pausa" e "Reordenar" da Lista, e isso só pode acontecer depois que o Organizar (plano 04) criar e reordenar, e depois que a situação (plano 07) existir. Até ela ser publicada, o Palco continua mostrando todas as músicas, como hoje.

## Tarefas
- [x] T1 `modoAtual` e `trocarModo(modo)`: mostra a tela do modo, fecha a música aberta e marca o botão do menu. Abre em `lista` — Onde: `index.html`, seção nova `/* ===== modos ===== */` — Depende de: planos 04 e 07
- [x] T2 `itensDoPalco(itens)`: devolve, na ordem, as músicas com `situacao` `pronta`; mantém um bloco só se houver música pronta entre ele e o próximo bloco; mantém uma pausa só se houver música pronta antes e depois dela, sem duas pausas seguidas — Onde: seção `modos` — Depende de: plano 07
- [x] T3 `contarProntas(itens)`: devolve prontas e total de músicas do show — Onde: seção `modos` — Depende de: T2
- [x] T4 Palco sobre `itensDoPalco`: entrar pelo modo Palco abre a primeira música pronta; `irPara`, o contador e o arrastar para o lado andam só nessa lista. O botão de editar não aparece no Palco. A regra de nada mudar sozinho, do plano 01, continua — Onde: seção `tela música` — Depende de: T2
- [x] T5 Lista sem criar nem reordenar: tirar `btn-musica`, `btn-pausa`, `btn-reordenar`, `reordenando`, `botoesOrdem` e `mover`. Alterar a música pela tela dela continua. Saem também `adicionar`, `abrirMusicaNova` e `salvarMusicaNova`, se nada mais os usar: a música passa a nascer só no Organizar, no banco geral. O texto do setlist vazio vira "Nenhuma música neste setlist. Monte a lista no Organizar."; o de nenhum setlist ("Nenhum setlist ainda. Crie um em Setlists.") já vem do plano 02 — Onde: HTML do rodapé, seções `lista`, `tela música`, `formulário` e `ações` — Depende de: plano 04
- [x] T6 Menu (frontend-developer): `#rodape-lista` passa a ter Palco (com a classe `forte`, que já existe), Lista, Organizar e Ajustes, com o modo atual marcado por `aria-current`. A partir de 720 px fica fixo na lateral esquerda; abaixo, embaixo — Onde: HTML, CSS "TELA LISTA" — Depende de: T1
- [x] T7 Recolher o menu no computador (frontend-developer): botão que alterna entre nome e ícone; a escolha fica em `setlist-app:v2:menu` — Onde: CSS e seção `modos` — Depende de: T6
- [x] T8 Largura das telas no computador (frontend-developer): `.envelope` deixa de centralizar em 680 px e ocupa o espaço ao lado do menu; o Palco continua em tela inteira. A música aberta ao lado da lista é do plano 05 — Onde: CSS, bloco `@media(min-width:720px)` — Depende de: T6
- [x] T9 Avisos do Palco (frontend-developer): ao entrar, "<x> de <y> prontas. As outras não aparecem."; sem nenhuma pronta, a mensagem do planejamento no lugar da música, sem abrir a tela vazia — Onde: seções `modos` e `tela música` — Depende de: T3, T4
- [x] T10 Casos de regra na seção `verificações` — Onde: fim do script — Depende de: T2, T3

## Verificações
- Abrir o app → roteiro: abrir; aparece a Lista do próximo show, com "Lista" marcado no menu.
- Palco com 12 prontas de 45 → caso de regra: `contarProntas` devolve 12 e 45; `itensDoPalco` devolve as 12 na ordem da lista. Roteiro: marcar 12 como prontas, tocar em Palco; aparece o aviso e o contador vai de "1 / 12" a "12 / 12".
- Lista sem criar nem reordenar → roteiro (390 px e 1280 px): na Lista não há "+ Música", "+ Pausa" nem "Reordenar".
- Setlist vazio e nenhum setlist → roteiro: abrir um setlist recém-criado; aparece "Nenhuma música neste setlist. Monte a lista no Organizar." e nenhum texto cita "+ Música". Com a árvore sem `shows`, aparece "Nenhum setlist ainda. Crie um em Setlists." e o Organizar cria uma música.
- Tom do show pela Lista 🎵 → roteiro: abrir "Infiel" pela Lista, editar o tom do show para Gm; a cifra aparece em Gm. Caso de regra que vale sempre: de Am para Gm são −2, e subir 12 semitons não muda a cifra.
- Menu no computador → roteiro (1280 px): menu à esquerda; recolher, recarregar; continua recolhido.
- Menu no celular → roteiro (390 px): menu embaixo, com Palco, Lista e Organizar.
- Nenhuma música pronta → caso de regra: `itensDoPalco` devolve lista vazia. Roteiro: tocar em Palco; aparece a mensagem e a tela da música não abre.
- Bloco sem música pronta → caso de regra: lista com bloco A (1 pronta), bloco B (nenhuma pronta) e bloco C (1 pronta) devolve só A e C com as suas músicas.
- Pausas → caso de regra: uma pausa no começo, no fim ou colada em outra pausa não aparece.
- Música aberta ao trocar de modo → roteiro: abrir uma música na Lista, tocar em Organizar; a música fecha.
- Janela estreitada → roteiro: de 1280 px para 390 px; o menu vai para baixo, no mesmo modo.
- Sem internet → roteiro: em modo avião, os três modos abrem.
- Dados salvos da versão anterior → roteiro: aparelho sem `setlist-app:v2:menu` abre com o menu aberto.
- Não precisa de verificação: a posição do menu por largura, além dos dois roteiros (é CSS de `@media`).

## Dados e publicação
- Formato dos dados: não muda. Só entra a preferência `setlist-app:v2:menu` em cada aparelho.
- Depende de internet: não, para trocar de modo.
- Publicação: o arquivo novo sobe uma vez.

## Decisões deste plano
- Um menu só no HTML, reposicionado por CSS, para não manter dois conjuntos de botões.
- A regra das pausas no Palco não está no planejamento; o plano evita pausa solta no começo, no fim ou repetida.
- "Setlists" (antes "Shows") continua no topo da Lista (plano 02); "Ajustes" vai para o menu.
- As telas seguem o mockup "Mockup Setlist App, Fase 1". O mockup ainda diz "show": nos textos, vale o planejamento ("Nenhuma música pronta neste setlist. Marque as prontas no Organizar.").
- O aviso de atualização do Palco fica dentro do topo da música, como já está no código (`#aviso-palco`): aprovado por Manoela em 23/12/2026.
- A troca de setlist no dia novo (plano 02, T13) usa `listaNaFrente` e `noPalco`; a T1 mantém essas duas condições valendo com os modos, para o setlist nunca trocar no Palco nem com música aberta.
