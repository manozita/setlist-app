# Plano técnico: Larguras arrastáveis do menu e da música
Planejamento: [08-larguras-arrastaveis.md](08-larguras-arrastaveis.md) · Entrega: 6 da Fase 2 (junto com os planos 07, 09 e 10) · Atualizado em 23/12/2026

Plano escrito com Manoela ausente: opção recomendada, seguida em 23/12/2026; Manoela valida depois. Depende do plano 07 (lista na largura toda sem música; classes `lado-entrando` e `lado-saindo`).

## Resumo da solução
Duas alças (`role="separator"`), uma na borda do menu e outra entre a lista e a música. A largura escolhida vai para duas variáveis CSS postas no `body` pelo JavaScript: `--menu-aberto` (o bloco `@media(min-width:720px)` passa a dizer `--menu-l:var(--menu-aberto,232px)`; o recolhido continua `78px`, por isso a variável nova não pode ser a própria `--menu-l`) e `--lista-l` (o bloco de 1100 px passa a usar `flex:0 0 var(--lista-l,clamp(380px,40%,480px))`). Arrastar a música até o fim fecha a música (`fecharMusica`). As contas (limites, tecla, soltar) ficam em funções sem tela, com caso de regra; o arrastar usa eventos de ponteiro (`pointerdown`/`pointermove`/`pointerup`, que cobrem mouse, toque e caneta) com `setPointerCapture`. Tudo o que muda a largura chama, no fim, o que `mostrarMenu` já chama hoje: `ajustarCaixaOrg()` e `conferirLarguraDaCifra()`. Nada muda nos dados do banco.

## Tarefas
Lógica (developer):
- [ ] T1 Constantes e leitura: `LARGURAS = {menuMin:200, menuMax:360, menuPadrao:232, menuRecolhe:160, listaMin:320, musicaMin:420, passo:16, passoGrande:64}`; chaves `CHAVE_LARGURA_MENU = CHAVE2+':largura-menu'`, `CHAVE_LARGURA_LISTA = CHAVE2+':largura-lista'` (número inteiro em px, guardado como texto). `larguraGuardada(texto, min, max)`: devolve o número inteiro dentro dos limites, ou `null` para vazio, texto que não é número, `NaN` ou infinito (aí vale o padrão) — Onde: `index.html`, seção `modos` — Depende de: —
- [ ] T2 `limitesDaLista(janela, menu)`: devolve `{min, max}` da lista: `min = 320`; `max = janela − menu − 420`, nunca menor que `min`. `larguraNaTela(escolhida, limites, padrao)`: a escolhida (ou, sem ela, o padrão) presa aos limites; não muda o que está guardado. O padrão da lista é o de hoje, calculado: 40% de `janela − menu`, preso entre 380 e 480 — Onde: seção `modos` — Depende de: T1
- [ ] T3 `soltarAlca(qual, largura, limites)`: decide o resultado de arrastar. Menu: largura abaixo de 160 → `{recolhido:true}`; senão `{largura: presa entre 200 e 360}`. Lista: largura acima de `limites.max + 420/2` (a música ficaria com menos da metade do mínimo) → `{fecharMusica:true}`, sem mudar a largura guardada; senão `{largura: presa aos limites}` — Onde: seção `modos` — Depende de: T2
- [ ] T4 `teclaDaAlca(tecla, shift, atual, limites)`: `ArrowLeft`/`ArrowRight` → `atual ∓ 16` (com Shift, 64), presa aos limites; `Home` → `min`; `End` → `max`; `Enter` → `'alternar'`; outra tecla → `null` (a alça não trata) — Onde: seção `modos` — Depende de: T2
- [ ] T5 Casos de regra de T1 a T4 — Onde: seção `verificações` — Depende de: T1 a T4

Telas (frontend-developer):
- [ ] T6 CSS das variáveis: no bloco `@media(min-width:720px)`, `body{--menu-l:var(--menu-aberto,232px)}` (o `body.menu-recolhido{--menu-l:78px}` continua vencendo); no bloco de 1100 px, a lista com `var(--lista-l, clamp(380px,40%,480px))`. `pintarLarguras()` põe `--menu-aberto` e `--lista-l` no `style` do `body` a partir do guardado, presos por `larguraNaTela`; roda ao carregar (junto com `mostrarMenu`, na seção `modos`) e no `resize` da janela — Onde: CSS, seções `modos` e `ações` — Depende de: T2
- [ ] T7 As alças no HTML: `#alca-menu` dentro do `nav#rodape-lista` (posição absoluta na borda direita) e `#alca-lista` logo depois de `#tela-lista` (item da fileira do lado a lado, `position:sticky` com a altura da janela). As duas: `role="separator"`, `aria-orientation="vertical"`, `tabindex="0"`, `aria-label` ("Largura do menu", "Largura da lista e da música"), `aria-controls` (`rodape-lista`, `tela-lista`), `aria-valuemin`, `aria-valuemax`, `aria-valuenow` e `aria-valuetext` ("300 pixels"), `title` com a dica. Visual: linha de 1 px na cor `--linha`, que fica `--brasa` com foco ou ao arrastar; área de pegar de 12 px (com `@media (pointer:coarse)`, 24 px, metade de `--toque` arredondada para os espaços de 4 em 4 px do app); `cursor:col-resize`; `touch-action:none`. A alça do menu só aparece a partir de 720 px; a da lista só no lado a lado com `musica-aberta` e fora do Palco — Onde: HTML, CSS "TELA LISTA" e blocos `@media` — Depende de: T6
- [ ] T8 Arrastar: no `pointerdown`, `setPointerCapture`, fecha o seletor de setlist (`fecharSeletor`), põe a classe `arrastando` no `body` (sem transição do plano 07, `user-select:none`, cursor de arrastar na página toda). No `pointermove`, calcula a largura pelo `clientX` (menu: `clientX`; lista: `clientX − largura do menu`) e aplica num `requestAnimationFrame` (no máximo uma vez por quadro), com `ajustarCaixaOrg()` e a cifra conferida no máximo a cada 150 ms (a mesma espera do `resize`). No `pointerup`/`pointercancel`: `soltarAlca`, guarda (com `try`, como `CHAVE_MENU`), `mostrarMenu` quando recolhe, e de novo `ajustarCaixaOrg()` e `conferirLarguraDaCifra()`. Dois cliques (`dblclick`): apaga a chave e volta ao padrão — Onde: seção `ações` — Depende de: T3, T7
- [ ] T9 Teclado: `keydown` na alça usa `teclaDaAlca`; quando trata a tecla, chama `preventDefault` e `stopPropagation` (as setas do documento trocam de música: na alça não podem). `Enter` no menu = o botão de recolher; na lista = fechar a música (`fecharMusica`). Atualiza `aria-valuenow`/`aria-valuetext` a cada mudança — Onde: seção `ações` — Depende de: T4, T7
- [ ] T10 Fechar arrastando: quando `soltarAlca` devolve `{fecharMusica:true}`, chama `fecharMusica` (a mesma do botão "Fechar" do plano 07, com a transição de saída); durante o arrasto, abaixo do ponto de fechar, a música aparece esmaecida para avisar que vai fechar. Sem classe, botão ou chave novos (decisão de Manoela em 23/12/2026: "pode fechar mesmo") — Onde: seção `tela música` — Depende de: T7
- [ ] T11 `mostrarMenu` e a alça do menu: abrir de novo usa a largura guardada; recolhido, a alça anuncia o valor 78 e `aria-valuetext` "Menu recolhido" — Onde: seção `modos` — Depende de: T6
- [ ] T12 Atualizar a arquitetura (chaves novas do aparelho, variáveis `--menu-aberto` e `--lista-l`, classe `arrastando`, funções novas) quando a outra sessão liberar o arquivo — Onde: `docs/tecnico/arquitetura.md` — Depende de: T1 a T11

## Verificações
Como rodar: casos de regra com `setlistVerificar()`; roteiros num banco de mentira com cifras de letra inventada, em 1280 px, 1000 px (tablet) e 390 px.

- Leitura do guardado → casos de regra: `larguraGuardada('300',200,360)` → 300; `('100',200,360)` → 200; `('999',200,360)` → 360; `('abc',…)`, `('')`, `(null)`, `('NaN')`, `('Infinity')` → `null`; `('250.7',…)` → 250.
- Limites da lista → casos de regra: `limitesDaLista(1280, 232)` → `{min:320, max:628}` (1280 − 232 − 420); `limitesDaLista(1100, 360)` → `{min:320, max:320}` (a conta dá 320); `limitesDaLista(1100, 400)` → `{min:320, max:320}` (a conta daria 280: nunca menor que o mínimo). Padrão: janela 1280 e menu 232 → 40% de 1048 = 419; janela 1600 e menu 232 → 480 (teto); janela 1100 e menu 360 → 380 (piso, preso depois ao máximo 320 → 320).
- Largura na tela → casos de regra: escolhida 600 com `{320, 628}` → 600; com `{320, 400}` (janela menor) → 400, e o guardado continua 600.
- Soltar → casos de regra: menu 150 → recolhido; menu 170 → 200; menu 400 → 360; lista com `{320, 628}` (o ponto de recolher é 628 + 182 = 810): 700 → 628; 820 → fechar a música; 300 → 320.
- Teclas → casos de regra: `teclaDaAlca('ArrowRight', false, 300, {min:200,max:360})` → 316; com Shift → 360 (preso); `('ArrowLeft', false, 205, …)` → 200; `('Home', …)` → 200; `('End', …)` → 360; `('Enter', …)` → `'alternar'`; `('a', …)` → `null`.
- Menu arrastável (1280 px) → roteiro: arrastar a borda do menu até 300 px: o menu e a Lista acompanham; recarregar: 300 px; arrastar até 150 px: recolhe; botão de abrir: volta com 300 px; dois cliques na alça: 232 px.
- Organizar (1280 px) → roteiro: no Organizar, alargar o menu até 360 px: a caixa da tabela passa a rolar dentro dela (classe `rola`), a página não rola para o lado; estreitar: volta a caber. Repetir em "Todas as músicas".
- Divisa da lista com cifra 🎵 (1280 px) → roteiro: abrir uma cifra de exemplo com versos longos, arrastar a divisa para a esquerda e para a direita: durante o arrastar a cifra se refaz poucas vezes; ao soltar, nenhuma linha passa da borda, cada acorde segue em cima da mesma sílaba e a parte que estava no alto continua no alto.
- Fechar arrastando (1280 px) → roteiro: arrastar a divisa para a direita até o fim: a música fecha com a transição e a lista ocupa a largura toda; tocar numa música da lista: o lado abre na largura de antes.
- Teclado e leitor de tela → roteiro: Tab até a alça da lista; o leitor de tela (VoiceOver no Mac) anuncia "Largura da lista e da música, divisória, 419 pixels"; seta para a direita: 435, a música não troca; Enter: fecha a música e o foco volta para a linha dela.
- Toque → roteiro com a emulação de toque do navegador (ou um tablet em 1100 px ou mais): arrastar as duas alças com o dedo; a página não rola enquanto arrasta.
- Janela menor que o guardado → roteiro: lista em 600 px, estreitar a janela para 1150 px: a lista encolhe para caber com a música de 420 px; alargar de novo: 600 px.
- Seletor aberto → roteiro: abrir o seletor de setlist e arrastar o menu: o seletor fecha.
- Tablet (1000 px) → roteiro: só a alça do menu; a música abre em tela inteira, como hoje.
- Celular (390 px) → roteiro: nenhuma alça; menu embaixo; abrir e fechar uma música como hoje.
- Aparelho sem memória → roteiro: em janela privada que nega a gravação (ou com `localStorage.setItem` trocado por uma função que falha, no console): arrastar funciona e a largura vale até recarregar.
- Fase 1 continua igual → roteiro: botão de recolher o menu (aberto/recolhido lembrado em `setlist-app:v2:menu`), seletor de setlist na posição certa com o menu em 360 px, Palco em tela inteira, setas trocando de música fora da alça.
- Dados salvos da versão anterior → roteiro: aparelho com `setlist-app:v2:menu` = `recolhido` e sem as chaves novas: abre recolhido; ao abrir, 232 px; lista na largura de hoje.
- Não precisa de verificação: a captura do ponteiro e o cursor (são do navegador).

## Dados e publicação
- Formato dos dados: o banco não muda. O aparelho ganha `setlist-app:v2:largura-menu` e `setlist-app:v2:largura-lista` (número em px, como texto). Aparelho sem elas usa as larguras de hoje.
- Depende de internet: não.
- Publicação: nada muda.

## Decisões deste plano
- **Variável nova `--menu-aberto`, e não `--menu-l` direto.** Por quê: um valor posto no `style` do `body` venceria a regra `body.menu-recolhido{--menu-l:78px}`, e o menu recolhido ficaria largo.
- **Arrastar até o fim fecha a música.** Decisão de Manoela em 23/12/2026 ("pode fechar mesmo"), no lugar da faixa recolhida recomendada antes: menos código e um jeito só de fechar.
- **Eventos de ponteiro, e não de mouse e de toque separados.** Por quê: um código só para mouse, dedo e caneta; `setPointerCapture` segue o arrasto mesmo fora da alça. Suporte nos navegadores atuais: dito de memória, não conferido nesta sessão (Pointer Events é padrão do W3C desde 2019).
