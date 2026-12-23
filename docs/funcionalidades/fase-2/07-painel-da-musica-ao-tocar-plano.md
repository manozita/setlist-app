# Plano técnico: Painel da música só ao tocar numa música
Planejamento: [07-painel-da-musica-ao-tocar.md](07-painel-da-musica-ao-tocar.md) · Entrega: 6 da Fase 2 (junto com os planos 08, 09 e 10) · Atualizado em 23/12/2026

Plano escrito com Manoela ausente: opção recomendada, seguida em 23/12/2026; Manoela valida depois. É só tela (frontend-developer); não há lógica nova de dados.

## Resumo da solução
Hoje o lado a lado (bloco `@media(min-width:1100px)` do CSS, Fase 1, entrega 7) põe a lista com `flex:0 0 clamp(380px,40%,480px)` e, à direita, `#tela-musica` ou `#lado-vazio`. O `#lado-vazio` sai: sem a classe `musica-aberta`, a lista passa a `flex:1 1 auto`. A transição anima a largura da lista (`flex-basis`) entre "tudo" e a largura do lado a lado; a música, com `flex:1 1 0`, ocupa o que sobra. Como `#tela-musica` com `hidden` não tem largura para animar, a abertura usa uma classe de começo (`lado-entrando`) que é tirada dois quadros depois; o fechamento usa `lado-saindo` e só chama o fechamento de hoje no fim da transição. Com movimento reduzido, nenhuma classe de transição é usada. Nada muda nos dados.

## Tarefas
Telas (frontend-developer):
- [x] T1 Tirar `#lado-vazio`: o `div` do HTML, a regra `#lado-vazio{display:none}` e as duas menções no bloco `@media(min-width:1100px)`. No mesmo bloco: `.modo-lista:not(.palco-aberto):not(.musica-aberta) #tela-lista{flex:1 1 auto}`. Conferir com busca no arquivo que nada mais usa `lado-vazio` — Onde: `index.html`, CSS "TELA LISTA" e bloco `@media(min-width:1100px)`, HTML — Depende de: —
- [x] T2 Transição no CSS, só dentro de `@media (prefers-reduced-motion:no-preference)` (o padrão que o `#toast` já usa): `.modo-lista:not(.palco-aberto) #tela-lista{transition:flex-basis .2s ease-out}`; `body.lado-entrando #tela-lista, body.lado-saindo #tela-lista{flex-basis:100%}` (com `musica-aberta` já posta, a lista começa ocupando tudo e a música com largura zero). Fora do bloco de movimento, as duas classes não fazem nada visível além do estado final — Onde: bloco `@media(min-width:1100px)` — Depende de: T1
- [x] T3 `movimentoReduzido()`: `window.matchMedia('(prefers-reduced-motion: reduce)').matches` (consultado a cada abertura, porque o ajuste pode mudar com o app aberto). `abrirLado()`: chamada por `mostrarMusica` só quando `ladoALado()` e a música estava fechada (`el('tela-musica').hidden` antes de abrir); sem movimento reduzido, põe `lado-entrando` no `body` antes de mostrar a música e tira com dois `requestAnimationFrame` seguidos (o primeiro deixa o navegador desenhar o começo). Ao fim da transição (`transitionend` de `flex-basis` em `#tela-lista`, ou uma espera de 300 ms se o evento não vier), chama `conferirLarguraDaCifra()` — Onde: seção `tela música` — Depende de: T2
- [x] T4 `fecharLado(depois)`: com `ladoALado()` e sem movimento reduzido, põe `lado-saindo` e, no fim da transição (mesmo `transitionend` ou 300 ms), tira a classe e chama `depois`. `fecharMusica` passa a fazer o fechamento de hoje dentro de `depois`. Uma abertura que chega durante a saída cancela a saída (tira `lado-saindo`, não fecha) e só troca a música. Fechar de novo durante a saída não faz nada — Onde: seção `tela música` — Depende de: T3
- [x] T5 Botão do alto: em `renderMusica`, no lado a lado o `#m-voltar` diz "Fechar", com `aria-label="Fechar a música"`; fora dele, o texto de hoje ("← Lista", "← Organizar", "← Músicas") e sem `aria-label`. Ao cruzar os 1100 px com a música aberta, `LARGURA_LADO` (um `change` novo) chama `renderMusica(true)` para acertar o texto — Onde: seções `tela música` e `ações` — Depende de: —
- [x] T6 Toque repetido: `abrirMusica` com o mesmo id já aberto e o lado aberto não faz nada (nem transição, nem redesenho) — Onde: seção `tela música` — Depende de: T3
- [x] T7 Atualizar "Partes do index.html" e o padrão do lado a lado no `docs/tecnico/arquitetura.md` (sai `#lado-vazio`, entram `lado-entrando` e `lado-saindo`). Fica para quem puder editar a arquitetura depois que a outra sessão terminar — Onde: `docs/tecnico/arquitetura.md` — Depende de: T1 a T6

## Como ficou (23/12/2026)
- Construído na branch `fase-2`. Diferença do T2: a transição não fica ligada o tempo todo em `#tela-lista`; ela só vale com a classe `lado-movendo` no `body`, posta durante a abertura e o fechamento (dentro de `@media (prefers-reduced-motion:no-preference)`). Por quê: as larguras arrastáveis (plano 08) e o redimensionamento da janela mudam a largura da lista a todo momento, e não podem animar.
- Funções novas na seção `tela música`: `movimentoReduzido`, `esperarFimDoLado`, `pararTransicaoDoLado`, `abrirLado` e `fecharMusicaAgora` (o fechamento de antes; `fecharMusica` passa a esperar a transição lado a lado). `esconderMusica` (trocar de modo ou de setlist) interrompe a transição e fecha na hora.
- Casos de regra novos: 8 (o app passou de 874 para 882 casos, nenhuma falha). Eles ligam a tela larga e a transição de mentira, para valer em qualquer largura de janela; os outros casos da música rodam com a transição desligada.

## Verificações
Como rodar: roteiros num banco de mentira, com músicas de letra inventada; janela em 1280 px (lado a lado) e 390 px (celular). Movimento reduzido: nas ferramentas do navegador (Chrome: "Rendering" → "Emulate CSS media feature prefers-reduced-motion"). Esta entrega não tem lógica pura nova: não há caso de regra novo, e os 789 de `setlistVerificar()` têm de continuar passando.

- Lista inteira (1280 px) → roteiro: abrir o app na Lista, sem música aberta: a lista vai do menu até a borda direita; "Escolha uma música na lista." não aparece em lugar nenhum.
- Abrir com transição (1280 px) → roteiro: tocar na 3ª música: o lado da música cresce da direita em cerca de 0,2 s, a lista encolhe junto e continua mostrando a 3ª linha marcada; o foco está no título da música.
- Cifra na largura final 🎵 → roteiro: com a aba Cifra lembrada e uma cifra de exemplo com versos de 60 letras, abrir a música: depois da transição nenhuma linha passa da borda do lado; os acordes estão em cima das mesmas sílabas do texto colado.
- Fechar (1280 px) → roteiro: tocar em "Fechar": o lado encolhe até sumir, a lista volta a ocupar tudo, o foco volta à 3ª linha e a rolagem da lista não mudou. Repetir com Esc.
- Próxima e anterior (1280 px) → roteiro: com o lado aberto, tocar em "Próxima", apertar a seta para a esquerda e arrastar para o lado: a música troca, o lado não fecha nem anima.
- Toque duplo → roteiro: tocar duas vezes rápido na mesma música: abre uma vez, sem piscar.
- Abrir durante a saída → roteiro: tocar em "Fechar" e, logo em seguida, em outra música: o lado fica aberto com a outra música.
- Movimento reduzido → roteiro: com a emulação ligada, abrir e fechar: o lado aparece e some na hora.
- Formulário alterado → roteiro: abrir "Editar", mudar um campo, tocar em "Fechar": o aviso de hoje e o lado continua aberto.
- Janela que muda de largura → roteiro: com a música aberta em 1280 px, estreitar para 900 px: a música em tela inteira, com "← Lista"; alargar de novo: lado a lado, com "Fechar", sem transição.
- Celular (390 px) → roteiro: abrir e fechar uma música na Lista: igual a hoje, "← Lista", sem transição nova.
- Fase 1 continua igual → roteiro: Palco em tela inteira; música aberta pelo Organizar em tela inteira com "← Organizar"; trocar de setlist com a música aberta fecha a música.
- Dados salvos da versão anterior → roteiro: abrir com a árvore e as chaves de aparelho de antes (`setlist-app:v2`, `:menu`, `:aba`): tudo abre igual; nenhuma chave nova.
- Não precisa de verificação: a curva da transição (é CSS do navegador).

## Dados e publicação
- Formato dos dados: não muda. Nenhuma chave nova no aparelho.
- Depende de internet: não.
- Publicação: nada muda.

## Decisões deste plano
- **Anima a largura da lista, e não a música.** Por quê: a música tem `hidden` quando fechada e não tem largura para animar; a lista sempre existe, e a música (`flex:1 1 0`) acompanha sozinha. Alternativa: deslizar a música por cima da lista (`transform`), descartada porque a lista ficaria coberta e depois teria de encolher de uma vez.
- **A cifra é medida só no fim da transição.** Por quê: medir a cada quadro redesenharia uma cifra longa dezenas de vezes. Durante os 0,2 s a cifra pode aparecer cortada na borda (a área da música não rola para o lado).
