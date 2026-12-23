# Plano técnico: Banco de músicas
Planejamento: [03-banco-de-musicas.md](03-banco-de-musicas.md) · Entrega: 3, banco de músicas e Notion (T1 a T11) e ajustes de 23/12/2026 (T12 a T15, a fazer) · Atualizado em 23/12/2026

## Resumo da solução
Desde a entrega 1, cada música existe uma vez em `musicas/<id>` e a lista de um show só aponta para ela. Esta entrega ajusta as ações da lista a essa regra (criar, tirar do show, apagar do banco) e traz as 45 músicas do Notion, numa gravação única conferida por Manoela antes. A tela do banco é o modo organização, do plano 04.

## Tarefas
- [x] T1 `criarMusica(campos)`: grava `musicas/<id>` sem tom original e sem tom do show, com `situacao` `treino`. O "+ Música" da lista chama `criarMusica` e, na mesma gravação, cria o item no fim do show aberto — Onde: `index.html`, seção nova `/* ===== banco de músicas ===== */` e seção `ações` — Depende de: entrega 2
- [x] T2 `musicaComMesmoNome(titulo)`: compara com `normalizar()`, que já existe; quem cria avisa antes de gravar — Onde: seção `banco de músicas` — Depende de: T1
- [x] T3 `tirarDoShow(idShow, idItem)`: apaga só o item. O botão de excluir da tela da música passa a fazer isso — Onde: seções `banco de músicas` e `formulário` — Depende de: T1
- [x] T4 `apagarMusica(id)`: lista os shows em que ela está, pede confirmação e, num `PATCH` só, apaga a música e os itens que apontam para ela — Onde: seção `banco de músicas` — Depende de: T3
- [x] T5 `porMusica(idShow, idMusica)`: põe uma música do banco no fim de um show; recusa se ela já estiver nele — Onde: seção `banco de músicas` — Depende de: T1
- [x] T6 Campo `genero` no formulário da música; gênero novo digitado entra em `generos`. A situação é do plano 07 — Onde: seção `formulário` — Depende de: T1
- [x] T7 "Colar várias letras" continua casando pelo nome entre as músicas do show aberto e grava a letra em `musicas/<id>` — Onde: seção `colagem de letras em lote` — Depende de: entrega 1
- [x] T8 Preparar a entrada do Notion: ler a tabela "ANIVER IONAS" pelo conector, casar com o banco por `normalizar()` e montar a gravação: 25 músicas novas (nome como no Notion, gênero com o nome padrão que já está em `generos` — "Sertanojo" do Notion entra como "Sertanejo" —, quem canta e `situacao` `treino`; o resto vazio), gênero nas 20 que já existem, "Complicated" como Rock, show com o nome "27/12", data 2026-12-27 e local vazio, com 5 blocos e 45 músicas na ordem da coluna "Ordem" — Onde: comando avulso, sem arquivo novo — Depende de: T1
- [x] T9 Mostrar a Manoela a tabela do que vai entrar e esperar o ok; só então gravar, num `PATCH` único — Onde: comando avulso — Depende de: T8
- [x] T10 Telas (frontend-developer): aviso de nome repetido, confirmação de apagar do banco com a lista de shows, e os textos novos do botão de excluir — Onde: HTML, CSS — Depende de: T2, T3, T4
- [x] T11 Casos de regra na seção `verificações` — Onde: fim do script — Depende de: T1 a T5

Tarefas novas, das decisões de Manoela em 23/12/2026 ("Cada música deve ter pelo menos um cantor atribuído a ela"). Os textos "Tirar do setlist" e "Tirada do setlist. Continua no banco." são da T15 do [plano 02](02-shows-por-data-plano.md).
- [x] T12 `temCantor(cantores)`: verdadeiro quando o mapa tem pelo menos uma pessoa marcada. `salvarMusicaNova` e `salvarForm` (só para música) não gravam sem cantor e mostram o erro. As outras gravações (colar cifra, colar letras em lote, Ajustes) não conferem o cantor — Onde: `index.html`, seções `banco de músicas` e `formulário` — Depende de: —
- [x] T13 Tirar uma pessoa nos Ajustes: `musicasSoDe(arv, idPessoa)` devolve as músicas em que a pessoa é a única cantora. Se houver alguma, salvar os Ajustes não grava nada e mostra o aviso; sem nenhuma, continua como hoje (a pessoa sai de "quem canta" das músicas) — Onde: seção `modais`, `modalAjustes` e `ajustesAlterados` — Depende de: T12
- [x] T14 Textos e erro do cantor (frontend-developer): "Escolha quem canta." abaixo de "Quem canta" no formulário, com `campo-erro` e `role="alert"`, como o erro do nome; sem nenhuma pessoa cadastrada, "Cadastre quem canta nos Ajustes."; nos Ajustes, "<nome> canta sozinho(a) em <n> música(s). Escolha outro cantor para elas antes." — Onde: seções `formulário` e `modais` — Depende de: T12, T13
- [x] T15 Casos de regra das tarefas T12 e T13 na seção `verificações` — Onde: fim do script — Depende de: T12, T13

## Verificações
- Criar uma música no banco → caso de regra: depois de `criarMusica`, a música está em `musicas` e em nenhum `itens/<idShow>`. O roteiro fica no plano 04, que tem a tela.
- Música nova sem tom 🎵 → caso de regra que vale sempre: `criarMusica` devolve `tomOriginal` e `tomShow` vazios, e `semitons` dela é 0 (a cifra aparece como foi colada). Roteiro: "+ Música" abre o formulário com os dois campos de tom vazios.
- Colocar uma música do banco num show → caso de regra: depois de `porMusica`, `montarEstado` do show traz a música com os mesmos campos de `musicas/<id>`; chamar de novo não cria segundo item.
- Tom do show em todos os shows 🎵 → roteiro: mudar o tom do show de "Infiel" de Fm para Gm no show de 27/12; em "Niver Jonas", a cifra aparece em Gm. Caso de regra que vale sempre: de Am para Fm são −4 e Am, Dm, G, C viram Fm, Bbm, Eb, Ab, nos dois shows.
- Tirar de um show → caso de regra: depois de `tirarDoShow`, a música continua em `musicas` e nos itens dos outros shows.
- Entrada do Notion → contagem depois da gravação: 54 músicas no banco; 50 itens no show de 27/12 (45 músicas e 5 blocos); blocos nas posições Sertanejo (1 a 21), Rock (22 a 27), Rock BR (28 a 36), Rock (37 a 41), Sertanejo (42 a 45); "Niver Jonas" com os mesmos 36 itens, na mesma ordem.
- Tons das 20 músicas que já existiam 🎵 → comparação antes e depois: `tomOriginal`, `tomShow`, `artista`, links, `cifra`, `letra` e `notas` das 29 músicas antigas são iguais; só `genero` muda nas 20.
- Nome repetido → caso de regra: `musicaComMesmoNome('infiel')` e `('INFIÉL')` acham "Infiel"; `('Infiel 2')` não acha.
- Música sem tom, cifra ou letra → roteiro: abrir uma das 25 novas; a tela mostra "Tom não definido" e os avisos de cifra e letra que já existem.
- Apagar do banco → roteiro: apagar uma música que está nos dois shows; a confirmação cita os dois; depois ela some dos dois e do banco.
- Dados salvos da versão anterior → roteiro: abrir com a cópia `setlist-app:v2` de antes do Notion; ao conectar, o app mostra os dados novos.
- Não precisa de verificação: a ordem alfabética ou visual da listagem geral, que é do plano 04.

Verificações das tarefas T12 a T15:
- Música nova sem cantor → caso de regra: `temCantor({})` e `temCantor({leo:false})` são falsos; `temCantor({leo:true})` é verdadeiro. Roteiro (390 px): "+ Música", escrever o nome, salvar sem marcar ninguém; aparece "Escolha quem canta." e nada é gravado; marcar "Leo" e salvar grava.
- Música nova continua sem tom 🎵 → roteiro: salvar a música nova só com nome e cantor; os dois campos de tom ficam vazios. Caso de regra que vale sempre (já existe na T11): `tomOriginal` e `tomShow` vazios e `semitons` 0.
- Tirar o único cantor de uma música → roteiro: abrir uma música, desmarcar o único cantor e salvar; aparece o erro e o cantor continua no banco.
- Outras gravações não conferem o cantor → caso de regra: os caminhos de "Colar cifra" e de "Colar várias letras" numa música sem cantor continuam os mesmos de hoje.
- Tirar pessoa nos Ajustes → caso de regra: `musicasSoDe` com três músicas (Leo; Manô e Leo; Manô) devolve só a primeira para Leo; com o aviso, `ajustesAlterados` não é gravado. Roteiro: tentar tirar "Leo"; aparece o aviso com o número de músicas e nada muda.
- Música antiga sem cantor → caso de regra: `montarEstado` com uma música sem `cantores` abre e lista normalmente. Em 23/12/2026 não há nenhuma no banco.
- Dados salvos da versão anterior → roteiro: abrir com a cópia `setlist-app:v2` de antes; as 29 músicas aparecem com os cantores de hoje.

## Dados e publicação
- Formato dos dados: não muda. As músicas ganham `genero` preenchido; todas ficam com `situacao` `treino` e sem `relevancia`. A regra do cantor (T12 a T15) não muda o formato nem regrava música: vale só para o que for salvo dali em diante.
- Depende de internet: para criar, alterar e apagar.
- Publicação: o arquivo novo sobe uma vez. A entrada do Notion é uma gravação no banco e não exige publicar.

## Decisões deste plano
- A entrada do Notion roda uma vez, como comando avulso, e não vira botão no app: o planejamento diz que o Notion entra uma vez só.
- As 20 músicas que já existem mantêm a grafia do nome do app ("Do Seu Lado"); as 25 novas entram com a grafia do Notion.
- Conferido em 22/12/2026 no Notion: 45 linhas; 20 casam com o app; 9 músicas do app não estão no Notion (Chora Me Liga, Lucky, You're Still the One, Bring Me to Life, Meu Erro, Pássaro de Fogo, Desejo Imortal, Garçom, Sendo Assim).
- O show de 27/12 se chama "27/12" e não tem local (Manoela, 22/12/2026). É o mesmo nome que o app dá a um setlist criado pela data (plano 02, T11).
- Cantor obrigatório (Manoela, 23/12/2026). Lido em 23/12/2026, só leitura, em `https://setlist-app-db-default-rtdb.firebaseio.com/setlistApp.json`: o banco tem 29 músicas e nenhuma sem cantor. As 45 linhas da entrada do Notion (T8) têm quem canta, então as 25 novas entram com cantor. A regra é conferida ao salvar o formulário e não em toda gravação, para não travar "Colar cifra" e "Colar várias letras": opção recomendada, seguida em 23/12/2026; Manoela valida depois.
- Tirar nos Ajustes a única pessoa que canta uma música deixaria a música sem cantor; por isso o app não tira e avisa. Opção recomendada, seguida em 23/12/2026; Manoela valida depois.
- Tom opcional ao criar música: aprovado por Manoela em 23/12/2026. Só o nome e quem canta são obrigatórios.
- O "+ Música" da lista continua criando no banco e no fim do setlist aberto até a entrega 6, que tira o botão da Lista; daí em diante a música é criada só no Organizar, no banco geral, sem depender de setlist (planos 04 e 06).
- Textos e lugares que faltavam no planejamento. São sugestões do architect, a pedido de Manoela em 22/12/2026; ela pode trocar:
  - O botão "Excluir música" do formulário vira "Tirar do setlist" (era "Tirar do show" até 23/12/2026); o segundo toque, "Tocar de novo pra tirar"; o aviso depois, "Tirada do setlist. Continua no banco."
  - Logo abaixo dele, no mesmo formulário, entra "Apagar do banco". A confirmação é "Apagar <nome> do banco? Ela sai de: <shows>." ou, se não estiver em nenhum show, "Apagar <nome> do banco?"
  - Nome repetido: "Já existe uma música chamada <nome>. Criar mesmo assim?", com "Criar" e "Cancelar".
