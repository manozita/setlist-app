# Shows por data
Fase 1 — Vários shows e banco de músicas · Etapa: Com o architect · Atualizado em 23/12/2026

> Nota de 23/12/2026: o documento [08-setlist-no-menu-e-todas-as-musicas.md](08-setlist-no-menu-e-todas-as-musicas.md) substitui deste a tela "Setlists" e o botão "Setlists" do topo da Lista (o seletor passa para o menu), nome, data e local nos Ajustes e o apagar (passam para "Editar setlist"), o texto "Nenhum setlist ainda. Crie um em Setlists." e a abertura do setlist novo (passa a abrir no Organizar). Ele acrescenta "quem participa" e "gêneros" a cada setlist. As regras de qual setlist abre, de nome e data e de apagar continuam valendo.

Decisões de Manoela em 23/12/2026 entraram neste documento. O que está marcado como "opção recomendada" foi seguido sem a resposta dela: opção recomendada, seguida em 23/12/2026; Manoela valida depois.

## Para quem é e que problema resolve
Para quem monta a lista e para a banda toda. Hoje o app guarda um show só: para montar o de 27/12 seria preciso desmanchar o de 07/11.

## O que o músico consegue fazer
- Como quem monta a lista, quero criar um setlist pela data da apresentação ou por um nome, para montar a lista dele sem mexer nas outras.
- Como quem toca, quero abrir o app e cair no setlist certo, para não procurar a lista na hora de tocar.
- Como qualquer um da banda, quero rever a lista de um show antigo, para lembrar o que tocamos.

## Regras
- No app, a lista de um show se chama **setlist** (decisão de Manoela em 23/12/2026: "vamos por setlist, e nao show"). Neste documento, "show" e "setlist" são a mesma coisa. "Tom do show" e "Palco" continuam com esses nomes.
- Cada setlist tem nome, data, local e a sua própria lista (ordem das músicas, blocos e pausas).
- Criar um setlist começa por uma escolha única entre "Data da Apresentação" e "Nome":
  - Por data: escolhe-se a data, e o nome do setlist é a data, em dia e mês (o de 27/12/2026 se chama "27/12").
  - Por nome: escreve-se o nome, e o setlist fica sem data.
  - O local é opcional nos dois casos.
- Os setlists que já existem não mudam. "Niver Jonas" continua com o nome próprio e com a data 07/11/2026: um setlist pode ter nome e data, e isso só acontece pelos Ajustes.
- Nos Ajustes dá para alterar o nome, a data e o local do setlist aberto. Opção recomendada:
  - Se o nome era a própria data (como "27/12") e a data muda, o nome acompanha a data nova.
  - Nome apagado num setlist com data: o nome volta a ser a data.
  - Nome apagado num setlist sem data: o app não salva e pede o nome.
- Um setlist novo começa com a lista vazia. O app não mostra aviso ao criar: ele só cria e aparece.
- Ao abrir, o app mostra o próximo setlist pela data (hoje ou depois). Se não houver, mostra o mais recente.
- Com o app aberto de um dia para o outro, ele passa a mostrar o próximo setlist do dia novo sem ninguém recarregar. A troca só acontece com a lista na frente: nunca no Palco, nem com uma música ou uma janela aberta.
- Os setlists aparecem em ordem de data, com o próximo em destaque; os sem data ficam no fim.
- As pessoas da banda (quem canta) valem para todos os setlists.
- O tom do show e quem canta são da música, não do setlist: valem para todos.
- Setlists antigos continuam podendo ser alterados.
- Apagar um setlist pede confirmação e não apaga as músicas do banco.

## Quando está pronta
- Quando alguém cria um setlist pela data 27/12/2026, o app deve mostrar a lista dele vazia, com o nome "27/12", e manter a de 07/11 como estava.
- Quando alguém cria um setlist pelo nome "Ensaio aberto", o app deve criá-lo sem data e mostrá-lo no fim da lista de setlists.
- Quando alguém escolhe "Data da Apresentação", o app deve pedir só a data e o local; quando escolhe "Nome", só o nome e o local.
- Quando alguém abre o app entre hoje e 27/12, o app deve abrir no setlist de 27/12.
- Quando o app fica aberto na lista do dia 27 para o dia 28 e existe um setlist de 30/12, o app deve passar a mostrar o de 30/12 sem recarregar.
- Quando o dia vira com uma música aberta ou no Palco, o app deve continuar onde está e só trocar de setlist quando o músico voltar para a lista.
- Quando alguém troca de setlist, o app deve mostrar nome, data, local e a lista daquele setlist.
- Quando alguém muda a ordem da lista de um setlist, o app deve manter a ordem dos outros.
- Quando alguém muda o tom do show de uma música que está em dois setlists, o app deve mostrar o tom novo nos dois. 🎵
- Quando alguém apaga um setlist, o app deve pedir confirmação, manter as músicas no banco e avisar "Excluído."
- Quando alguém muda, nos Ajustes, a data do setlist "27/12" para 28/12, o app deve passar a chamá-lo de "28/12"; "Niver Jonas" deve manter o nome quando a data dele muda.

## Situações especiais
- Dois setlists no mesmo dia: os dois aparecem; ao abrir, o app mostra o que foi criado primeiro.
- Dois aparelhos criando um setlist na mesma data ao mesmo tempo: conta o primeiro a criar (decisão de Manoela em 23/12/2026). O setlist do segundo não apaga o do primeiro: ele entra como outro setlist da mesma data (opção recomendada).
- Criar por data sem escolher a data, ou por nome sem escrever o nome: o app não cria e diz o que falta.
- Dois setlists com o mesmo nome: são permitidos; a data e o local ajudam a separar.
- Setlist sem data: fica no fim da lista de setlists e nunca é aberto sozinho. Se nenhum setlist tiver data, o app abre o criado primeiro.
- Sem internet: dá para trocar entre os setlists que aquele aparelho já viu; criar, alterar e apagar pedem conexão.
- Só existe um setlist: não dá para apagar o último.
- Não existe nenhum setlist: a lista mostra "Nenhum setlist ainda. Crie um em Setlists."
- Alguém troca de setlist sem querer: o nome e a data ficam sempre visíveis no topo da lista.
- O músico tinha aberto outro setlist à mão e o dia virou: vale a regra do dia novo, igual a recarregar o app.

## O que fica de fora
- Copiar um setlist para criar outro.
- Arquivar ou esconder setlists antigos.
- Tom ou cantor diferente para a mesma música em cada setlist.

## Regras musicais
Não se aplica. A regra do tom do show, que é da música, fica no documento do banco de músicas.

## O que cada tela precisa ter
O mockup "Mockup Setlist App, Fase 1" ainda diz "show": nos textos, vale este documento.

### Lista
- Mostra: nome, data e local do setlist aberto.
- Permite: abrir a lista de setlists.
- Textos: "Setlists" (botão do topo); sem nenhum setlist, "Nenhum setlist ainda. Crie um em Setlists." (opção recomendada); "Crie um setlist primeiro, em Setlists." no lugar de "Crie um show primeiro, em Shows."

### Setlists
- Mostra: todos os setlists, em ordem de data, com nome, data, local e quantas músicas cada um tem; o próximo em destaque.
- Permite: abrir um setlist, criar um setlist e apagar um setlist.
- Textos: "Setlists", "Novo setlist", "Próximo setlist", "Abrir", "Apagar setlist", "Apagar o setlist <nome>? As músicas continuam no banco." e, depois de apagar, "Excluído."

### Novo setlist
- Mostra: a escolha única entre "Data da Apresentação" e "Nome", com a primeira já marcada (opção recomendada).
- Permite: escolher a data ou escrever o nome, conforme a escolha; escrever o local; salvar ou cancelar.
- Textos: "Novo setlist", "Data da Apresentação", "Nome", "Data", "Nome do Setlist", "Local", "Salvar", "Cancelar". Quando falta algo (opção recomendada): "Escolha a data." e "Escreva o nome do setlist."

### Ajustes
- Mostra: nome, data e local do setlist aberto.
- Textos: "Nome do Setlist" no lugar de "Nome do show"; "Ajustes salvos." continua.

## Textos trocados e mantidos
Aprovados por Manoela em 23/12/2026: "Abrir"; "Excluído." no lugar de "Show apagado."; nenhum aviso ao criar; "Ajustes salvos." continua.

| Onde | Antes | Agora |
|---|---|---|
| Topo da lista e título da tela | "Shows" | "Setlists" |
| Tela de setlists | "Novo show" | "Novo setlist" |
| Tela de setlists | "Próximo show" | "Próximo setlist" |
| Tela de setlists e confirmação | "Apagar show" | "Apagar setlist" |
| Confirmação | "Apagar o show <nome>? As músicas continuam no banco." | "Apagar o setlist <nome>? As músicas continuam no banco." |
| Novo setlist e Ajustes | "Nome do show" | "Nome do Setlist" |
| Novo setlist | "Escreva o nome do show." | "Escreva o nome do setlist." |
| Aviso ao criar música ou pausa sem setlist | "Crie um show primeiro, em Shows." | "Crie um setlist primeiro, em Setlists." |
| Formulário da música | "Tirar do show" | "Tirar do setlist" |
| Aviso depois de tirar | "Tirada do show. Continua no banco." | "Tirada do setlist. Continua no banco." |
| Organizar (documento 04) | coluna "Shows" e filtro "Todos os shows" | "Setlists" e "Todos os setlists" |
| Palco (documento 06) | "Nenhuma música pronta neste show. Marque as prontas no Organizar." | "Nenhuma música pronta neste setlist. Marque as prontas no Organizar." |

Mantidos, porque falam do show em que a banda toca e não da lista (opção recomendada): "Tom do show" e "Tom no show"; "Acordes já no tom do show (<tom>)."; "Palco"; "Pausa no show."; "Pausa é um intervalo. Bloco é o título de uma parte do show."

## Dúvidas em aberto
- Manoela valida as opções recomendadas deste documento: escolha única com "Data da Apresentação" já marcada; o segundo aparelho criando outro setlist da mesma data; o nome acompanhar a data nos Ajustes; os textos "Escolha a data.", "Escreva o nome do setlist." e "Nenhum setlist ainda. Crie um em Setlists."; os textos mantidos com "show".
