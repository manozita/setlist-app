# Lista e música lado a lado no computador
Fase 1 — Vários shows e banco de músicas · Etapa: Com o architect · Atualizado em 22/12/2026

> Nota de 23/12/2026: o documento [08-setlist-no-menu-e-todas-as-musicas.md](08-setlist-no-menu-e-todas-as-musicas.md) muda o menu que fica à esquerda da lista (ganha o seletor de setlist e "Todas as músicas"). As regras deste documento continuam valendo todas; o lado a lado tem de continuar funcionando com o menu novo.

## Para quem é e que problema resolve
Para quem usa o app no computador, em casa ou no ensaio. Hoje o computador mostra a tela do celular numa coluna estreita no meio: sobra espaço dos lados, e para ver outra música é preciso voltar à lista.

## O que o músico consegue fazer
- Como quem prepara o show no computador, quero ver a lista e a música aberta ao mesmo tempo, para passar de uma música a outra com um clique.

## Regras
- Em tela larga, a lista do show fica à esquerda e a música aberta à direita. O menu lateral (documento "Modos e menu") fica antes das duas: menu, lista e música.
- Vale para o modo Lista. O Organizar ocupa a largura toda.
- Clicar em outra música troca o lado direito; a lista fica onde estava e destaca a música aberta.
- Sem música aberta, o lado direito mostra uma orientação.
- O modo palco continua ocupando a tela inteira.
- No celular, e em janela estreita no computador, nada muda.

## Quando está pronta
- Quando alguém abre o app numa tela larga e clica numa música, o app deve mostrar a música à direita e manter a lista visível à esquerda.
- Quando alguém clica em outra música da lista, o app deve trocar a música da direita sem rolar a lista de volta ao topo.
- Quando alguém estreita a janela até a largura de um celular, o app deve voltar a mostrar uma tela de cada vez, na mesma música.

## Situações especiais
- Janela redimensionada com uma música aberta: a música continua aberta.
- Bloco ou pausa clicados na lista: aparecem à direita, como uma música.
- Lista vazia: o lado direito mostra a mesma orientação.

## O que fica de fora
- Escolher a largura de cada lado.

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
### Lista do show, em tela larga
- Mostra: a lista à esquerda, com a música aberta destacada, e a música à direita.
- Textos: "Escolha uma música na lista."
