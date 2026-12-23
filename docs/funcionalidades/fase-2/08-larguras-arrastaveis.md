# Larguras arrastáveis do menu e da música
Fase 2 — Cifra no app · Etapa: Com o architect · Atualizado em 23/12/2026

Pedido de Manoela em 23/12/2026: "o tamanho horizontal do menu da esquerda e do escolha uma música na lista devem ser arrastáveis e minimizáveis." Planejado com ela ausente: as escolhas abaixo são a opção recomendada, seguida em 23/12/2026; Manoela valida depois. Sem mockup. Depende do documento 07 (o lado da música só aparece ao tocar numa música).

## Para quem é e que problema resolve
Para quem usa o app no computador. Hoje o menu tem duas larguras fixas (aberto ou recolhido) e o lado da música tem a largura que sobra ao lado de uma lista de 380 a 480 px. Quem lê a cifra no computador quer o lado da música mais largo, para a linha não quebrar; quem organiza quer mais espaço para a lista ou para a tabela do Organizar.

## O que o músico consegue fazer
- Como quem usa o computador, quero arrastar a borda do menu para deixá-lo mais largo ou mais estreito, e recolhê-lo, para dar espaço ao que estou fazendo.
- Como quem lê a cifra no computador, quero arrastar a divisa entre a lista e a música, para a cifra caber sem quebrar.
- Como quem lê a cifra, quero recolher o lado da música numa faixa estreita sem fechar a música, e abrir de novo com um toque.
- Como quem usa teclado ou leitor de tela, quero fazer o mesmo pelas setas.

## Regras
### Menu (a partir de 720 px, onde o menu fica na lateral)
- A borda direita do menu tem uma alça. Arrastar muda a largura do menu aberto, entre 200 e 360 px (hoje: 232 px).
- Arrastar para a esquerda passando de 160 px recolhe o menu (fica só com os ícones, como o botão de recolher faz hoje). Arrastar a borda do menu recolhido para a direita abre de novo.
- O botão de recolher continua; ao abrir de novo, o menu volta à última largura escolhida.
- Dois cliques na alça voltam à largura padrão.
- Vale para todos os modos em que o menu aparece ao lado (Lista, Organizar, Todas as músicas). O Organizar e "Todas as músicas" começam depois do menu, como hoje: menu mais largo deixa a tabela com menos espaço (e ela rola dentro da caixa dela, regra de hoje). No Palco o menu não aparece.

### Divisa entre a lista e a música (a partir de 1100 px, modo Lista, com música aberta)
- Entre a lista e a música há uma alça. Arrastar muda a largura da lista; a música fica com o resto.
- A lista tem no mínimo 320 px; a música, no mínimo 420 px. Se a janela não comporta as duas, vale o mínimo da música e a lista encolhe até o mínimo dela.
- **Recolher a música.** Arrastar a alça para a direita até a música ficar abaixo do mínimo recolhe a música numa faixa estreita à direita, com o botão "Abrir a música". A música continua aberta (marcada na lista); "Próxima" e "Anterior" não aparecem na faixa. Tocar em "Abrir a música", tocar noutra música da lista ou arrastar a alça para a esquerda abre de novo, na última largura.
- "Fechar" (documento 07) continua fechando a música de vez.
- Dois cliques na alça voltam à largura padrão (a de hoje: 40% do espaço, entre 380 e 480 px de lista).

### Para as duas alças
- A alça é fina na tela, mas a área de pegar é larga (no toque, pelo menos a metade da área de toque do app de cada lado da linha), e o cursor muda para a seta de arrastar para os lados.
- **Teclado e leitor de tela.** A alça recebe o foco pelo Tab e é anunciada como divisória, com o nome ("Largura do menu", "Largura da lista e da música") e a largura atual. Seta para a esquerda e para a direita mudam a largura em 16 px (com Shift, 64 px); Home vai à menor largura, End à maior; Enter recolhe e abre de novo. É o padrão de "divisória de janelas" do W3C (`w3.org/WAI/ARIA/apg/patterns/windowsplitter/`, lido em 23/12/2026). As setas na alça não trocam de música.
- **Lembrado no aparelho.** Cada aparelho lembra a largura do menu e a largura da lista. A música recolhida não é lembrada: abrir uma música sempre abre o lado. Celular e computador são aparelhos diferentes, cada um com a sua.
- Janela que fica mais estreita que as larguras lembradas: o app encolhe o que for preciso na tela, sem esquecer a largura escolhida; alargando de novo, ela volta.
- **Cifra.** Mudar a largura refaz a quebra da cifra aberta (regra do documento 03), mantendo a parte da música que estava no alto da tela. Enquanto o dedo arrasta, a cifra é refeita no máximo algumas vezes por segundo, e de novo ao soltar.
- No celular (menos de 720 px) nada muda: não há alça, o menu continua embaixo.

## Quando está pronta
- Quando alguém arrasta a borda do menu de 232 para 300 px, o app deve mostrar o menu com 300 px e as telas começando depois dele; ao recarregar a página, o menu continua com 300 px.
- Quando alguém arrasta a borda do menu para menos de 160 px, o app deve recolher o menu; tocando no botão de abrir, ele volta com 300 px.
- Quando alguém arrasta a divisa da lista para a direita com a cifra aberta, o app deve refazer a quebra na largura nova, sem nenhuma linha passando da borda e com cada acorde em cima da sílaba dele. 🎵
- Quando alguém arrasta a divisa até a música ficar com menos de 420 px, o app deve recolher a música numa faixa com "Abrir a música", mantendo a música marcada na lista.
- Quando a alça tem o foco e alguém aperta a seta para a direita, o app deve alargar 16 px e o leitor de tela deve anunciar a largura nova, sem trocar de música.
- Quando alguém dá dois cliques na alça, o app deve voltar à largura padrão.
- Quando o Organizar está aberto e alguém alarga o menu, o app deve recalcular se a tabela cabe (rolando dentro da caixa dela se não couber), sem a página rolar para o lado.
- Quando a tela tem 390 px, o app não deve mostrar nenhuma alça.

## Situações especiais
- Aparelho que não deixa guardar (modo privado, memória cheia): as larguras valem até fechar o app.
- Valor estranho guardado no aparelho (texto, número fora dos limites): vale a largura padrão (ou o limite mais próximo).
- Arrastar e soltar fora da janela: a largura fica onde o dedo ou o mouse saiu.
- Arrastar com o formulário "Editar" aberto: permitido (não troca de música).
- Música recolhida e "Fechar"/Esc: Esc fecha a música, como hoje.
- Seletor de setlist aberto no computador e alguém arrasta o menu: o seletor fecha (a posição dele foi medida com o menu antigo).
- Tablet entre 720 e 1099 px: só a alça do menu.

## O que fica de fora
- Arrastar a largura no celular.
- Lembrar larguras por setlist ou por pessoa (é por aparelho).
- Mudar a altura de qualquer área.

## Regras musicais
Não se aplica (a quebra da cifra segue o documento 03).

## O que cada tela precisa ter
### Menu lateral
- Mostra: a alça na borda direita.
- Permite: arrastar, dois cliques, setas, Home, End e Enter na alça; o botão de recolher de hoje.
- Textos: nome da alça para leitor de tela "Largura do menu"; dica ao passar o mouse "Arraste para mudar a largura. Dois cliques voltam ao tamanho padrão."

### Lista e música lado a lado
- Mostra: a alça entre as duas; com a música recolhida, a faixa à direita com o botão "Abrir a música".
- Permite: arrastar, dois cliques, setas, Home, End e Enter na alça; "Abrir a música".
- Textos: "Largura da lista e da música" (leitor de tela), "Abrir a música", "Recolher a música" (nome do Enter para leitor de tela), a mesma dica de arrastar.

## Dúvidas em aberto
- Limites (menu de 200 a 360 px; lista de 320 px no mínimo; música de 420 px no mínimo): opção recomendada; Manoela valida no uso.
- "Minimizar" a música como faixa que mantém a música aberta (e não como fechar): opção recomendada, porque fechar já existe no documento 07; Manoela valida.
- Os textos novos seguem a decisão de 23/12/2026 (ficam como escritos e são ajustados no uso).
