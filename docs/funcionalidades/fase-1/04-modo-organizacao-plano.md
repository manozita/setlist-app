# Plano técnico: Modo organização
Planejamento: [04-modo-organizacao.md](04-modo-organizacao.md) · Entrega: 5, modo organização (feita em 23/12/2026) · Atualizado em 23/12/2026

> Nota de 23/12/2026: o plano [08-setlist-no-menu-e-todas-as-musicas-plano.md](08-setlist-no-menu-e-todas-as-musicas-plano.md) muda o que as tarefas T1, T5, T7, T9, T14 e T16 construíram: `#tela-organizar` passa a ser desenhada em duas áreas, o setlist do Organizar deixa de ser um filtro (`filtrosOrg.show` fica só em "Todas as músicas"), as colunas e larguras mudam e o segundo toque de excluir sai da tabela. As tarefas abaixo continuam como registro do que foi feito.

## Resumo da solução
Uma tela nova, `#tela-organizar`, mostra as músicas do banco numa tabela HTML comum, desenhada a partir da árvore do banco. Cada célula grava só o seu campo, com `gravar`, e a tabela se redesenha quando chega uma mudança, menos a célula em edição. Filtros, ordenação, contagem e mudança de ordem são funções sem tela, com caso de regra. No celular, a mesma lista vira cartões.

## O que entrou em 22/12/2026
O planejamento foi atualizado por Manoela: arrastar linhas com um show no filtro, blocos e pausas como linhas da tabela, Relevância com cor e as situações novas. O menu e os modos são do [plano 06](06-modos-e-menu-plano.md); a situação de aprendizado é do [plano 07](07-situacao-de-aprendizado-plano.md).

## O que entrou em 23/12/2026
Decisões de Manoela: cada música tem pelo menos um cantor (T3, T8, T9 e verificações); nos textos, "show" vira "setlist" (T7); "+ Música" cria no banco geral, sem depender de setlist (T9). Esta é a entrega 5: vem depois da situação de aprendizado (plano 07, entrega 4) e antes de modos e menu (plano 06, entrega 6).

## Tarefas
- [x] T1 `filtrarMusicas(arvore, filtros)`: por show, gênero e quem canta, juntos; com show no filtro, devolve na ordem da lista dele e com a posição — Onde: `index.html`, seção nova `/* ===== modo organização ===== */` — Depende de: entrega 3
- [x] T2 `ordenarMusicas(lista, coluna, sentido)` — Onde: seção `modo organização` — Depende de: T1
- [x] T3 `contar(lista, pessoas)`: total, quantas cada pessoa canta (dois cantores contam para os dois) e quantas estão sem cantor. A tela só mostra "Sem cantor" quando esse número é maior que zero (música antiga, de antes da regra do cantor) — Onde: seção `modo organização` — Depende de: T1
- [x] T4 `moverParaPosicao(itensDoShow, idItem, posicao)`: devolve a `ordem` nova. Subindo, o item entra logo antes da música que ocupa a posição; descendo, logo depois. Posição menor que 1 vira 1, maior que o total vira o total, vazia não muda nada. Se a distância entre as ordens vizinhas ficar menor que 0,000001, devolve a renumeração de todos os itens — Onde: seção `modo organização` — Depende de: entrega 1
- [x] T5 Marcar e desmarcar show na coluna "shows": usa `porMusica` e `tirarDoShow`, do plano 03 — Onde: seção `modo organização` — Depende de: entrega 3
- [x] T6 Campo `relevancia` (1, 2, 3 ou ausente) em `musicas/<id>`, mostrado só nesta tela — Onde: seção `modo organização` — Depende de: T1
- [x] T7 Tela no computador (frontend-developer): `#tela-organizar` na largura toda, cabeçalho fixo, colunas Ordem (só com show no filtro), Música, Artista, Gênero, Quem canta, Tom original, Tom do show, Situação, Relevância e Setlists (o texto da coluna e do filtro é "Setlists" e "Todos os setlists"; no código continua `shows`); clicar no cabeçalho ordena; filtros e contagem no topo; botão "Organizar" na lista do show e volta para ela — Onde: HTML, CSS, seção `modo organização` — Depende de: T1 a T3
- [x] T8 Edição na célula (frontend-developer): texto grava ao sair da célula; gênero e situação de escolha única; quem canta e shows de escolha múltipla; tons com a lista `lista-tons` que já existe. Em "quem canta", desmarcar o último cantor não grava e mostra "Escolha quem canta." (usa `temCantor`, do plano 03). Em falha ou sem conexão, a célula volta ao valor anterior e avisa — Onde: seção `modo organização` — Depende de: T7
- [x] T9 Linha "Nova música" no fim: nome, quem canta e confirmar chamam `criarMusica` sem show (a música entra só no banco, mesmo com um show no filtro e mesmo sem nenhum show criado); nome vazio não cria; sem cantor não cria e mostra "Escolha quem canta." (`temCantor`, do plano 03); nome repetido avisa antes — Onde: seção `modo organização` — Depende de: T7
- [x] T10 Atualização de fora: redesenhar as linhas mantendo a célula em edição e a posição da rolagem — Onde: seção `modo organização` — Depende de: T8
- [x] T11 Abrir a música a partir da linha: usa `abrirMusica`; se ela não estiver no show aberto, abre só a música, sem anterior e próxima — Onde: seções `modo organização` e `tela música` — Depende de: T7
- [x] T12 Arrastar linhas (frontend-developer): só com um show no filtro e só com mouse, no computador; soltar chama `moverParaPosicao`. Sem show no filtro, as linhas não arrastam — Onde: seção `modo organização` — Depende de: T4, T7
- [x] T13 Cor da Relevância (frontend-developer): 1 com fundo `--brasa` e texto branco, 2 com fundo `--brasa-fraca`, 3 com fundo `--papel` e texto `--tinta2`; vazia sem cor. Só tokens que já existem — Onde: CSS e seção `modo organização` — Depende de: T6
- [x] T14 Celular (frontend-developer): abaixo de 720 px, cada música vira um cartão com os mesmos campos; a escolha só é gravada ao confirmar; mesmos filtros e mesma contagem — Onde: CSS e seção `modo organização` — Depende de: T8
- [x] T15 Casos de regra na seção `verificações` — Onde: fim do script — Depende de: T1 a T4
- [x] T16 Blocos e pausas na tabela: com um show no filtro, `filtrarMusicas` devolve também os itens de bloco e pausa na ordem; a tela mostra cada um como uma linha própria, com "+ Pausa" e "+ Bloco" para criar, edição do texto na célula, arrastar e apagar. Sem show no filtro, não aparecem — Onde: seção `modo organização` — Depende de: T1, T12
- [x] T17 Filtro por situação e por "Minhas pendências": `filtrarMusicas` aceita os dois, usando as funções do plano 07 — Onde: seção `modo organização` — Depende de: T1, plano 07

## Verificações
- Mudar o gênero na célula → roteiro (1280 px): clicar no gênero de uma música, escolher "Rock"; a célula mostra "Rock" sem abrir outra tela; recarregar e conferir.
- Nome na linha do fim cria a música sem tom 🎵 → roteiro: digitar um nome, escolher quem canta e confirmar; a linha nova aparece com as duas células de tom vazias e sem nenhum setlist marcado, mesmo com o de 27/12 no filtro. Caso de regra que vale sempre: a música criada tem `tomOriginal` e `tomShow` vazios e `semitons` 0.
- Linha do fim sem cantor → roteiro: digitar um nome e confirmar sem escolher quem canta; aparece "Escolha quem canta.", nada é criado e o nome continua na linha.
- Desmarcar o único cantor na célula → roteiro: numa música só do Leo, desmarcar "Leo"; a célula volta a mostrar "Leo" e aparece "Escolha quem canta."
- Nenhum setlist criado → roteiro com a árvore sem `shows`: a tabela abre e a linha do fim cria a música.
- Filtro pelo show de 27/12 → caso de regra: `filtrarMusicas` com esse show devolve 45 músicas na ordem da lista; `contar` soma 45.
- Filtro por "Manô" e "Sertanejo" → caso de regra: com os dados do Notion, devolve as 8 músicas de Sertanejo ("Sertanojo" no Notion) em que Manô canta (Infiel, Como Faz com Ela, 10%, Erro Gostoso, Narcisista, Cobaia, Daqui Pra Sempre e Não Aprendi a Dizer Adeus, contadas na tabela do Notion em 22/12/2026); `contar` soma 8.
- Marcar o setlist de 27/12 na coluna "Setlists" → roteiro: marcar numa música que não está nele; na lista do show, ela aparece no fim.
- Ordem de 10 para 3 → caso de regra: numa lista de 12 músicas, `moverParaPosicao(…, item10, 3)` devolve uma `ordem` entre as dos itens 2 e 3; a lista nova tem o item na posição 3 e os antigos 3 a 9 nas posições 4 a 10. Com um bloco entre as posições 2 e 3, o item fica depois do bloco. Roteiro: mesma troca na tabela e conferir na lista do show.
- Tom do show na célula 🎵 → roteiro: trocar o tom do show de "Infiel" para Gm na célula; abrir a música: a cifra aparece em Gm. Caso de regra que vale sempre: alterar pela célula e pelo formulário grava o mesmo campo, `musicas/<id>/tomShow`.
- Largura de computador → roteiro: em 1280 px, todas as colunas aparecem sem rolar para o lado, com o menu aberto e recolhido.
- Arrastar → roteiro (1280 px): com o show de 27/12 no filtro, arrastar a música 10 para cima da 3; ela fica na posição 3 na tabela e na lista do show. Sem show no filtro, a linha não arrasta.
- Nome vazio na linha nova → roteiro: confirmar sem nome; nada é criado.
- Número de ordem vazio, zero ou maior que o total → caso de regra: vazio devolve "sem mudança"; 0 vira 1; 99 numa lista de 12 vira 12.
- Sem internet → roteiro: em modo avião, a tabela aparece; clicar numa célula mostra o aviso e não abre a edição.
- Outra pessoa altera com a tabela aberta → roteiro com dois aparelhos: A edita o artista de uma música (célula aberta); B muda o gênero da mesma; em A, o gênero atualiza e a célula de artista continua em edição.
- Blocos e pausas → roteiro (1280 px): com o show de 27/12 no filtro, criar uma pausa, arrastá-la para depois da música 21 e conferir na Lista; tirar o show do filtro: blocos e pausas somem da tabela. Caso de regra: `filtrarMusicas` sem show não devolve itens de bloco nem de pausa.
- Cor da Relevância → roteiro: marcar 1, 2 e 3 em três músicas; as três cores aparecem e a célula vazia fica sem cor.
- Banco vazio ou filtro sem resultado → roteiro: filtrar por uma combinação sem músicas; aparece "Nenhuma música com esse filtro."
- Toque sem querer, no celular → roteiro (390 px): abrir a escolha de gênero e fechar sem confirmar; nada muda.
- Contagem → caso de regra: três músicas (Leo; Manô e Leo; ninguém) dão total 3, Leo 2, Manô 1, sem cantor 1. Roteiro: com todas as músicas com cantor, "Sem cantor" não aparece na tela.
- Dados salvos da versão anterior → roteiro: músicas gravadas antes desta entrega, sem `relevancia`, aparecem com a célula vazia.
- Não precisa de verificação: o cabeçalho fixo (o navegador garante com `position: sticky`) e a ordenação de texto (usa a comparação do navegador para português).

## Dados e publicação
- Formato dos dados: entra o campo `relevancia` nas músicas. O que já está salvo continua valendo; música sem o campo aparece vazia.
- Depende de internet: para alterar. A tabela abre sem ela, com a cópia do aparelho.
- Publicação: o arquivo novo sobe uma vez.

## Decisões deste plano
- A tabela é uma `table` comum redesenhada a cada mudança, sem biblioteca: são dezenas de linhas, não milhares.
- A ordem usa o mesmo número com casas decimais da lista do show, para que mover uma música grave um campo só.
- A cor da Relevância usa só tokens que já existem, do mais forte (1) ao mais claro (3), como Manoela aprovou no mockup.
- A contagem "Sem cantor" continua em `contar`, mas a tela só a mostra quando há música sem cantor: com a regra do cantor (Manoela, 23/12/2026) o normal é zero, e em 23/12/2026 o banco não tem nenhuma. Opção recomendada, seguida em 23/12/2026; Manoela valida depois.
- O mockup "Mockup Setlist App, Fase 1" ainda diz "show": nos textos, vale o planejamento.
- Na entrega (23/12/2026):
  - `moverParaPosicao(itens, idItem, posicao, idShow)` devolve os caminhos a gravar (vazio quando nada muda), como `caminhosDeMover`, em vez de só a `ordem`. As setas, o número da coluna "Ordem" e o arrastar usam a mesma função, `caminhosDeMoverPara`, na seção `lista`; `caminhosDeMover` passou a chamá-la.
  - A célula grava por `caminhosDeCelula`, que usa `camposAlterados`, do formulário: é a mesma comparação, então célula e formulário gravam o mesmo campo.
  - Texto, gênero, tons, relevância e ordem se alteram no lugar, no computador; quem canta e setlists abrem uma janela com "Salvar" (computador e celular); a situação abre a janela de situação da entrega 4. No celular, todo campo abre uma janela com "Salvar".
  - Com um setlist no filtro, blocos e pausas só aparecem quando não há outro filtro nem coluna ordenada, e só aí as linhas arrastam; o número da coluna "Ordem" funciona sempre.
  - A música criada pela linha "Nova música" continua na tela até o filtro mudar, mesmo fora dele: sem isso, com um setlist no filtro, ela sumiria ao ser criada.
  - Abrir a música: seta "›" ao lado do nome (computador) e botão "Abrir" (celular). Fora do setlist aberto, a música abre sozinha (`abrirMusicaAvulsa`), sem "Tirar do setlist".
  - No celular, bloco e pausa sobem e descem por setas, porque não têm número de ordem.
  - "Organizar" entrou como quinto botão do rodapé da lista, até o menu do plano 06; a tela tem "← Lista" para voltar. O roteiro "com o menu aberto e recolhido" fica para a entrega 6.
  - No celular os filtros ficam em duas colunas e rolam com a página (não ficam presos no topo), para não tomarem a tela.
  - Textos que faltavam no planejamento e no mockup; Manoela pode trocar: "Criar" (botão da linha "Nova música"), "Definir a primeira música abaixo" (banco vazio; texto de Manoela em 23/12/2026), "Treino · <n> de <total>" (selo curto da situação na tabela, como no mockup), "vazio" e "—" (célula sem valor), "← Organizar" (voltar da música aberta pelo Organizar), e os nomes para leitor de tela ("Abrir <música>", "<Coluna> de <música>: <valor>", "Subir", "Descer"). "Excluir", "Tocar de novo pra excluir" e "Excluído." são os que o formulário já usa.
- Correções da revisão (23/12/2026):
  - As janelas "Quem canta" e "Setlists" guardam o que estava marcado ao abrir e gravam só o que a janela marcou ou desmarcou (`mudancasDaEscolha`); a célula de texto e a janela de texto só gravam se o músico mudou o valor de quando abriram (`foiEditado`).
  - Com outro filtro junto do setlist, as linhas não arrastam e a ordem aparece sem poder ser alterada (`ordemLivre`).
  - O tipo do item e a cor da pessoa só entram na tela com valores conhecidos (`tipoSeguro`, `corSegura`).
  - Texto novo, opção recomendada, seguida em 23/12/2026; texto de Manoela em 23/12/2026: "Suas alterações não puderam ser salvas.", quando a célula volta ao valor anterior.
- Arrastar fica só no computador: no celular, arrastar com o dedo disputa com a rolagem da página e exigiria bem mais código sem biblioteca. No celular, a ordem muda pelo número da coluna "Ordem", que o planejamento já prevê.
