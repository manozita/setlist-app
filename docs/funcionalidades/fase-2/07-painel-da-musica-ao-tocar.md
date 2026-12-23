# Painel da música só ao tocar numa música
Fase 2 — Cifra no app · Etapa: Construído (branch `fase-2`) · Atualizado em 23/12/2026

Pedido de Manoela em 23/12/2026: "o Escolha uma música na lista só deve aparecer quando eu clico numa musica, e aí ele expande com transição." Planejado com ela ausente: as escolhas abaixo são a opção recomendada, seguida em 23/12/2026; Manoela valida depois. Sem mockup: o desenho segue o que o app já tem. Muda uma regra da Fase 1 (documento [05-lado-a-lado-no-computador.md](../fase-1/05-lado-a-lado-no-computador.md): "Sem música aberta, o lado direito mostra uma orientação").

## Para quem é e que problema resolve
Para quem usa o app no computador (a partir de 1100 px de largura), no modo Lista. Hoje, sem música aberta, metade da tela fica vazia com "Escolha uma música na lista." e a lista fica espremida à esquerda. Quem está montando o ensaio quer ver a lista inteira e só abrir o lado da música quando escolher uma.

## O que o músico consegue fazer
- Como quem prepara o ensaio no computador, quero a lista ocupando a largura toda enquanto nenhuma música está aberta, para ler nomes, cantores e tons sem cortes.
- Como quem prepara o ensaio, quero que o lado da música apareça ao tocar numa música, com uma transição curta, para entender de onde ele veio.
- Como quem prepara o ensaio, quero fechar o lado da música e voltar à lista inteira.

## Regras
- Vale só no lado a lado: computador a partir de 1100 px, modo Lista, fora do Palco. No celular, em janela estreita, no Palco e no Organizar, nada muda.
- Sem música aberta, a lista ocupa toda a largura ao lado do menu. A orientação "Escolha uma música na lista." sai.
- Tocar numa música (ou num bloco ou pausa) abre o lado da música à direita: ele cresce da borda direita até a largura dele, e a lista encolhe junto, na mesma transição curta (cerca de um quinto de segundo).
- Com o lado já aberto, tocar em outra música só troca o conteúdo, sem transição de novo.
- "Próxima" e "Anterior" (botões, setas do teclado e arrastar para o lado) trocam a música com o lado aberto, sem fechar nem animar.
- **Fechar.** O botão do alto da música, que hoje diz "← Lista", passa a ser "Fechar" no lado a lado; Esc também fecha (como hoje). Fechar encolhe o lado até sumir, com a mesma transição, e a lista volta à largura toda.
- **Movimento reduzido.** Quem pediu ao aparelho para reduzir os movimentos (ajuste de acessibilidade do sistema) vê o lado aparecer e sumir na hora, sem transição.
- **Foco.** Ao abrir, o foco do teclado vai para o título da música (como hoje); ao fechar, volta para a linha da música na lista (como hoje).
- A cifra só é quebrada na largura final do lado, depois da transição: o músico nunca vê a cifra se refazendo várias vezes.
- A lista mantém a rolagem: abrir e fechar o lado não a leva de volta ao topo, e a linha da música aberta continua à vista.

## Quando está pronta
- Quando alguém abre o app no computador (1280 px), no modo Lista, sem música aberta, o app deve mostrar a lista ocupando toda a largura ao lado do menu, sem "Escolha uma música na lista.".
- Quando alguém toca numa música, o app deve abrir o lado da música com uma transição curta e mostrar a música, com a lista ainda visível à esquerda.
- Quando alguém toca em "Fechar" ou aperta Esc, o app deve fechar o lado com a transição e devolver a largura toda à lista, com o foco na linha da música.
- Quando alguém toca em "Próxima" com o lado aberto, o app deve trocar a música sem fechar o lado e sem transição.
- Quando o aparelho pede movimento reduzido, o app deve abrir e fechar o lado sem transição.
- Quando a aba Cifra está aberta e o lado acabou de abrir, o app deve mostrar a cifra já quebrada na largura do lado, sem nenhuma linha passando da borda. 🎵

## Situações especiais
- Janela que estreita para menos de 1100 px com a música aberta: continua a música aberta, em tela inteira (regra de hoje). Alargar de novo: volta ao lado a lado com o lado aberto, sem transição.
- Janela que alarga para 1100 px ou mais sem música aberta: a lista ocupa tudo.
- Lista vazia (setlist sem músicas): a lista ocupa tudo e mostra o vazio de hoje.
- Formulário "Editar" com alteração: "Fechar" segura, com o aviso de hoje ("Salve ou cancele a edição antes de trocar.").
- Música tirada do setlist por outro aparelho com o lado aberto: o lado continua mostrando a última cópia, como hoje.
- Toque duplo rápido na mesma música: abre uma vez só.
- Trocar de setlist com o lado aberto: fecha o lado (regra de hoje, `trocarShow`).

## O que fica de fora
- Mudar a largura de cada lado e recolher o lado da música: documento 08.
- Transição no celular (lá a música continua abrindo em tela inteira, como hoje).

## Regras musicais
Não se aplica (a quebra da cifra segue o documento 03).

## O que cada tela precisa ter
### Lista, no computador
- Mostra: sem música aberta, só a lista (na largura toda); com música aberta, a lista e o lado da música.
- Permite: tocar numa música para abrir o lado.
- Textos: sai "Escolha uma música na lista.".

### Lado da música, no computador
- Mostra: a música, como hoje.
- Permite: "Fechar" (no lugar de "← Lista"), Esc, "Próxima", "Anterior".
- Textos: "Fechar" (nome para leitor de tela: "Fechar a música").

## Dúvidas em aberto
- Tirar a orientação "Escolha uma música na lista." de vez: opção recomendada (a lista inteira já diz o que fazer); Manoela valida.
- "Fechar" no lugar de "← Lista" só no lado a lado (no celular continua "← Lista"): opção recomendada; Manoela valida.
- Duração da transição (cerca de 0,2 s): Manoela valida no uso.
- Decidido por Manoela em 23/12/2026: os textos novos ("Fechar", "Fechar a música") ficam como escritos e são ajustados no uso (`docs/memoria/decisoes.md`).
