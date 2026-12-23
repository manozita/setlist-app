# Plano técnico: Lista e música lado a lado no computador
Planejamento: [05-lado-a-lado-no-computador.md](05-lado-a-lado-no-computador.md) · Entrega: 7, lado a lado · Atualizado em 23/12/2026

> Nota de 23/12/2026: o plano [08-setlist-no-menu-e-todas-as-musicas-plano.md](08-setlist-no-menu-e-todas-as-musicas-plano.md) não muda nenhuma tarefa deste; ele repete os roteiros do lado a lado com o menu novo e com a troca de setlist pelo seletor.

## Resumo da solução
Só muda a aparência em tela larga, no modo Lista: a tela da música, que hoje cobre a tela inteira, passa a ocupar a coluna da direita, com a lista à esquerda e o menu lateral antes das duas. O que decide é a largura da janela, por CSS, e a mesma música continua aberta quando a janela muda de tamanho. No Palco e no celular nada muda.

## Tarefas
- [x] T1 Layout em três colunas a partir de 1100 px, no modo Lista: menu, lista e música. Abaixo disso, uma tela de cada vez, como hoje. `#tela-musica` deixa de ser `position: fixed` nessa largura quando o modo é Lista (frontend-developer) — Onde: `index.html`, CSS, bloco `@media` — Depende de: plano 06
- [x] T2 `abrirMusica` em tela larga: não esconde a lista nem trava a rolagem da página; marca a linha aberta com `aria-current`; não mexe na rolagem da lista — Onde: seções `tela música` e `lista` — Depende de: T1
- [x] T3 Lado direito sem música aberta: mostra "Escolha uma música na lista." (frontend-developer) — Onde: HTML e seção `tela música` — Depende de: T1
- [x] T4 Bloco e pausa clicados aparecem à direita, como hoje aparecem na tela da música — Onde: seção `tela música` — Depende de: T2
- [x] T5 "← Lista" e a tecla Esc, em tela larga, fecham a música e mostram a orientação da T3 — Onde: seção `ações` — Depende de: T3

## Verificações
- Abrir numa tela larga e clicar numa música → roteiro (1280 px): a música aparece à direita e a lista continua visível, com a linha destacada.
- Clicar em outra música → roteiro: rolar a lista até a música 20, clicar nela; o lado direito troca e a lista não volta ao topo.
- Estreitar a janela → roteiro: com uma música aberta, de 1280 px para 390 px; aparece só a música, a mesma.
- Janela redimensionada de volta → roteiro: de 390 px para 1280 px; lista e música lado a lado, na mesma música.
- Bloco ou pausa clicados → roteiro: clicar num bloco; aparece à direita.
- Lista vazia e nenhuma música aberta → roteiro: setlist novo, sem músicas; à direita aparece "Escolha uma música na lista."
- Palco → roteiro (1280 px): entrar no Palco; ele ocupa a tela inteira.
- Dados salvos da versão anterior → não se aplica: esta entrega não toca os dados.
- Não precisa de verificação: caso de regra, porque não há lógica nova, só layout.

## Dados e publicação
- Formato dos dados: não muda.
- Depende de internet: não.
- Publicação: o arquivo novo sobe uma vez.

## Decisões deste plano
- A largura de 1100 px é a menor em que menu aberto (240 px), lista e música cabem sem apertar a letra. O developer pode ajustar se o roteiro mostrar aperto.
- É a última entrega da fase (entrega 7): depende do menu lateral e não afeta o celular.
- Na tela, a lista se chama setlist (documento 02); esta entrega não traz texto novo com "show".
