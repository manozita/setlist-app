# Arquitetura do Setlist App
Atualizado em 23/12/2026. As seções "Como é hoje" descrevem a versão 26 do `index.html`. As seções "Como fica na Fase 1" valem a partir da entrega 1. A seção "Fase 2" descreve o que os planos de `docs/funcionalidades/fase-2/` vão mudar; ela vale conforme cada entrega for construída.

## O que é
- Um arquivo só, `index.html`, com HTML, CSS e JavaScript, sem biblioteca e sem etapa de montagem.
- Está publicado no Vercel (serviço de hospedagem de sites) e a banda abre pelo link, sem login. Informação de Manoela em 22/12/2026.
- O `CLAUDE.md` ainda diz que o app é publicado como artefato do Claude: pendente de validação (Manoela aprova a correção).
- Como o arquivo sobe para o Vercel: desde 23/12/2026 o projeto `setlist-app` do Vercel (antes `niver-jonas`; o app responde em `app-setlist.vercel.app` e no endereço antigo, `niver-jonas.vercel.app`) está ligado ao repositório `manozita/setlist-app` e publica sozinho a cada mudança na `main` que mexa no `index.html` (opção "Ignored Build Step" com `git diff --quiet HEAD^ HEAD -- index.html`). Antes disso, as publicações eram feitas pelo comando `vercel deploy`. Não há ferramenta do Vercel neste computador nem configuração na pasta: a ligação fica no painel do Vercel.
- Publicação automática ainda não testada de ponta a ponta: pendente de validação no primeiro merge que mexer no `index.html` (Manoela faz o merge).

## Mapa do repositório
- `index.html` — o app inteiro.
- `index-v26.html` — cópia da versão 26, de antes da Fase 1. Não é publicada; sai quando a fase fechar.
- `CLAUDE.md` — regras do projeto.
- `.claude/skills/` — as skills.
- `docs/produto/` — visão e fases.
- `docs/funcionalidades/fase-<n>/` — um documento por funcionalidade e, ao lado, o plano técnico (`<nn>-<nome>-plano.md`). Existem `fase-1/` (publicada em 23/12/2026) e `fase-2/` (planejada em 23/12/2026).
- `docs/tecnico/arquitetura.md` — este arquivo.
- `docs/memoria/` — decisões e aprendizados (ainda não existe).

## Partes do index.html
Os comentários de seção do arquivo servem de índice. Conferido no `index.html` em 23/12/2026, depois da entrega 9.
- CSS: variáveis no `:root`, depois blocos "TELA LISTA" (com o menu dos modos), "TELA MÚSICA", "FORMULÁRIO", "MODAIS", "TELA SHOWS", "SITUAÇÃO DE APRENDIZADO", "MODO ORGANIZAÇÃO" e "AVISOS DO BANCO". O bloco `@media(min-width:720px)` no fim põe o menu na lateral esquerda; a largura dele é a variável `--menu-l`. O bloco `@media(min-width:1100px)`, depois dele, põe a lista e a música lado a lado no modo Lista (entrega 7).
- HTML: `#tela-lista` (topo, busca, chips de pessoas e de situação, lista), `#rodape-lista` (o menu, que vem primeiro no HTML: o botão do seletor `#btn-setlist`, Palco, Lista e Organizar com a dica de cada um, "Todas as músicas" (`#btn-musicas`, só no computador) e Ajustes, mais o botão de recolher no computador), `#lado-vazio` (a orientação "Escolha uma música na lista.", que só aparece em tela larga, no modo Lista, sem música aberta), `#tela-musica` (leitura, abas Letra/Cifra/Notas, formulário, rodapé de navegação), `#seletor` (o seletor de setlist: folha embaixo no celular, lista suspensa no computador), `#tela-organizar` (uma tela para as duas áreas, "Organizar" e "Todas as músicas": topo com título e resumo, ações, filtros, contagem, linha "Nova música" e a tabela ou os cartões), `#tela-palco` (aviso do Palco sem música pronta), `#modais`, `#toast`.
- `<script id="estado-inicial">` — os dados do show, em JSON. Saiu na entrega 1; só existe no `index-v26.html`.
- `estado` — monta o estado das telas a partir da árvore do banco: `clonar`, `novoId`, `porOrdem`, `tipoSeguro`, `corSegura`, `itemDeMusica`, `montarEstado`, `atualizarTela`.
- `banco` — recebe e grava: `porNoCaminho`, `aplicarEvento`, `mudouNaTela`, `receberAviso`, `perderConexao`, `ouvirBanco`, `guardarCopia`, `lerCopia`, `gravar`, `gravarSeNaoExiste`, `mesmoValor`, `respostaDaRecusa`, `tentarAteGravar`, `mostrarConexao`. Da Fase 2, entrega 4 (cópia de segurança): `quandoDoEspelho`, `memoriaDasCopias`, `ehMapa`, `resumoDaArvore`, `encolheu`, `lerCopiaGuardada`, `listarCopias`, `copiaBoaMaisNova`, `copiaMaior`, `limparCopias`, `rotuloDeAntes`, `guardarCopiaDatada`, `deveGuardarCopia`, `guardadaEm`, `diaEmQueGuardou`, `encolheuDesdeACopia`, `dadosDoAviso`, `textoDoAviso`, `chaveDoAviso`, `cuidarDasCopias`, `semEspacoParaCopia`, `arvoreDaCopia`, `copiaValida`, `arquivoDeCopiaValido`, `caminhosDeRestaurar`, `podeRestaurarPorCima`, `restaurar`. As telas ficam em `modais`: `dataDaCopia`, `textoDoResumo`, `nomeDoArquivo`, `baixarArquivo`, `pintarCopias`, `lerArquivoDeCopia`, `modalRestaurar`, `mostrarAvisoDeEncolher`.
- `shows` — qual show abre, as regras do setlist, o seletor e as janelas de setlist (entrega 8): `regrasDoSetlist`, `encaixaNoSetlist`, `contarQueEncaixam`, `foraDasRegras`, `opcoesDeRegras`, `regrasDaJanela`, `regrasMarcadas`, `caminhosDeEditarSetlist`, `gruposDoSeletor`, `listaLivre`, `listaNaFrente`, `fixarShow`, `retomarEscolhaDoShow`, `conferirDia`, `hoje`, `antesDe`, `escolherShow`, `ordenarShows`, `contarMusicas`, `idDoShowNovo`, `nomePelaData`, `dadosDoShowNovo`, `trocarShow`, `criarShow`, `caminhosDeApagar`, `apagarShow`, `resumoNoSeletor`, `pintarMenuSetlist`, `pintarSeletor`, `abrirSeletor`, `fecharSeletor`, `textoDeEncaixe`, `textoDeForaDasRegras`, `htmlDasRegras`, `ligarRegras`, `modalNovoShow`, `modalEditarShow`, `modalApagarShow`, `dataPorExtenso`, `contagemDeMusicas`. O show aberto fica em `idShowAberto` e não é guardado no aparelho; `seletorAberto` diz se o seletor está aberto.
- `banco de músicas` — criar, tirar do show, apagar e gêneros: `registroDeMusica`, `ordemNoFim`, `caminhosDeItemNoFim`, `caminhosDeCriarMusica`, `criarMusica`, `musicaExiste`, `temCantor`, `musicaComMesmoNome`, `caminhosDeTirar`, `tirarDoShow`, `showsDaMusica`, `caminhosDeApagarMusica`, `apagarMusica`, `caminhosDePor`, `musicasParaEscolher`, `caminhosDeAdicionar`, `caminhosDeDesfazer`, `idDeGenero`, `generoDoBanco`, `caminhosDeGenero`, `modalNomeRepetido`, `modalApagarMusica`.
- `situação` — situação de aprendizado e quem é a pessoa: `situacaoDe`, `quemValido`, `quemSou`, `guardarQuem`, `juntarNomes`, `resumoTreino`, `rotuloSituacao`, `caminhosDeTreino`, `marcarTreino`, `pedidoDeSituacao`, `mudarSituacao`, `filtrarPorSituacao`, `minhasPendencias`, `passaNoFiltroDeSituacao`, `modalQuem`, `devePerguntarQuem`, `perguntarQuemNaPrimeiraVez`, `modalSituacao`, `modalPassarParaEnsaio`, `renderFiltrosDeSituacao`.
- `capacidade de publicar` — saiu na entrega 1.
- As entregas 8 e 9 (plano 08, T1 a T28) estão construídas: regras do setlist, seletor no menu, "Novo setlist" e "Editar setlist", Organizar do setlist, "Todas as músicas", "Escolher músicas", tirar com desfazer, cartão curto no celular e tom com nome.
- `transposição` — `bemol`, `deslocar`, `ehAcorde`, `transporAcorde`, `linhaDeCifra`, `transporLinha`, `raiz`, `semitons`, `transporTexto`, `quebrarAcordes`, `quebrarPar`, `pintarCifra`, `nomeDoTom`, `tomComNome`. Da Fase 2, entrega 1: as opções da lista de tom (`opcoesDeTom`) e a marca de atenção do tom que não é um tom (`tomComAtencao`). Da entrega 2: `pedacosDaLinha` (a leitura única de uma linha de acordes: título da frente, marcas e acordes), `trocarAcordesEmColchete` (a regra única do acorde entre colchetes), `tomDasFormas` (o tom das formas com capotraste), `tomEscritoDaCifra` e `cifraParaTocar` (a cifra como deve aparecer: texto, semitons, capotraste e aviso). `quebrarPar` e `quebrarAcordes` (Fase 2, entrega 3) cortam o par de acordes e letra, ou a linha só de acordes, na largura em colunas, sem partir acorde e sem tirar o acorde de cima da sílaba.
- `leitor de colagem` — `analisar` separa cifra e letra de um texto colado; `tipoDeLinha` (Fase 2, entrega 2) diz o que é cada linha (vazia, cabeçalho, seção, tablatura, acordes ou letra) e `semTabulacao` troca as tabulações da colagem por espaços. `partesDaCifra` (Fase 2, entrega 3) divide a cifra já transposta em partes (seção, par, acordes, letra, tablatura, marca de cantor, vazia ou texto corrido) para a aba Cifra desenhar.
- `colagem de letras em lote` — `normalizar`, `analisarLote`, `caminhosDeLetras`, `modalLetras`.
- `voz na letra` — `marcaDeVoz` reconhece a linha "Nome:" (regra única da aba Letra e da aba Cifra) e `blocosVoz` pinta as partes de cada cantor na letra.
- `lista` — `pessoa`, `musicas`, `resumoShow`, `renderCabecalho`, `quemParticipa`, `vazioComBotao`, `renderChips`, `renderLista`, `marcarAberta`, `mostrarLinhaAberta`, `ordemEntre`, `caminhosDeMover`, `caminhosDeMoverPara`, `linhaMusica`, `linhaPausa`, `linhaBloco`.
- `modos` — os modos e o menu (entrega 6; `musicas`, a área "Todas as músicas", na entrega 9): `itensDoPalco`, `contarProntas`, `itensDaTela`, `textoDoPalco`, `marcarModo`, `mostrarPalcoVazio`, `abrirOrganizarDoSetlist`, `pintarPalco`, `entrarNoPalco`, `vizinhaNoPalco`, `acertarPalco`, `trocarModo`, `menuComecaRecolhido`, `mostrarMenu`. O modo na tela fica em `modoAtual` (`palco`, `lista` ou `organizar`) e não é guardado no aparelho; o menu recolhido fica em `setlist-app:v2:menu`.
- `modo organização` — a tela das duas áreas (entregas 5 e 9): "Organizar", sempre do setlist aberto, e "Todas as músicas", o banco.
  - Sem tela: `filtrosVazios`, `setlistDoOrganizar`, `opcoesDeFiltro`, `relevanciaDe`, `itemDaMusica`, `linhaDeMusica`, `filtrarMusicas`, `ordenarMusicas`, `contar`, `moverParaPosicao`, `mudancasDaEscolha`, `foiEditado`, `caminhosDeCelula`, `caminhosDeShowsDaMusica`, `caminhosDoCampo`, `ordemLivre`, `temFiltroOrg`, `resumoDoOrganizar`, `textoDoQueEntra`, `textoDeEscolhidas`, `escolhidasQueValem`.
  - Desenho: `linhasDoOrganizar`, `rotuloCurtoDaSituacao`, `valorDaCelula`, `colunasDaArea`, `nomeDaColuna`, `botaoDaCelula`, `botaoCurto`, `botaoDoItem`, `botaoDeTirar`, `htmlDaTabela`, `quantasCabem`, `ajustarEtiquetas`, `ajustarCaixaOrg`, `htmlDosCartoes`, `modalMais`, `htmlDoVazio`, `opcoes`, `pintarFiltrosOrg`, `pintarNovaOrg`, `cantoresDaNovaOrg`, `pintarOrganizar`.
  - Ações: `abrirOrganizar`, `fecharOrganizar`, `abrirPelaTabela`, `abrirPeloOrganizar`, `gravarCampo`, `editarNaCelula`, `modalTexto`, `modalEscolha`, `editarCampo`, `criarPelaLinha`, `criarItemPelaTabela`, `tirarComDesfazer`, `modalEscolherMusicas`, `limparAlvoOrg`, e os eventos de arrastar.
- `tela música` — `ladoALado`, `telaAcesa`, `indiceAtual`, `itemAtual`, `abrirMusica`, `mostrarMusica`, `abrirMusicaAvulsa`, `esconderMusica`, `fecharMusica`, `mostrarAvisoPalco`, `renderMusica`, `linkSeguro`, `completarLink`, `linkExterno`, `renderAbas`, `buscaCifra`, `vazioComLink`, `renderConteudo`, `irPara`. Da Fase 2, entrega 3: a aba lembrada (`abaGuardada`, `guardarAba`, `abaParaAbrir`; chave `setlist-app:v2:aba`) e a aba Cifra desenhada por partes (`colunasDaCifra` mede quantas letras cabem na área em que a música está, `htmlDaCifra` monta o HTML, `rodapeDaCifra` (entrega 2) escreve as linhas do tom embaixo da cifra e `avisoAntesDaCifra` as repete no alto quando há capotraste ou aviso, `cifraNaTela`, `redesenharConteudo` refaz a quebra guardando a rolagem pela parte que estava no alto, `conferirLarguraDaCifra` só redesenha se o número de colunas mudou). No CSS, a classe `.cifra-txt` saiu e entraram `.cifra`, `.cifra-par`, `.cifra-ac`, `.cifra-le`, `.cifra-secao`, `.cifra-tab`, `.cifra-nota`, `.cifra-vazia` e `.cifra-corrido`.
- `formulário` — `htmlDasOpcoesDeTom` e `htmlDoSelectDeTom` (Fase 2, entrega 1: a lista fechada de tom, no lugar de `listaDeTons`), `abrirForm`, `erroDeCantor`, `conferirCantor`, `lerMarcados`, `lerForm`, `camposAlterados`, `formMudou`, `podeSairDoForm`, `salvarForm`, `listaDeGeneros`.
- `modais` — `abrirModal`, `modalColar`, `caminhosDeColarCifra`, `modalAjustes`, `nomeNosAjustes`, `musicasSoDe`, `pessoaQueCantaSozinha`, `textoDeQuemCantaSozinho`, `ajustesAlterados`, `textoDaLista`, `copiarLista`, `mostrarTexto`, `aviso` (aceita um botão, o "Desfazer"), `fecharAvisoComAcao`.
- `ações` — `guardarTam`; liga os botões, o arrastar para o lado (`rolaParaOLado` deixa de fora o toque que começa na tablatura que rola) e as setas do teclado. Desde a entrega 3 da Fase 2, também o `resize` da janela (com espera de 150 ms) e o fim do carregamento das fontes, que conferem a largura da cifra.
- `verificações` — `verificar`, que roda com `setlistVerificar()`.

## Dados do show

### Como é hoje (versão 26)
- Um objeto: `versao`, `exemplo`, `show` (`nome`, `data`, `local`), `pessoas` (`id`, `nome`, `cor`) e `itens`.
- Cada item tem `id`, `tipo` (`musica`, `bloco` ou `pausa`), `titulo` e `notas`. A música tem também `artista`, `cantores` (lista de ids), `tomOriginal`, `tomShow`, `linkCifra`, `linkVideo`, `cifra` e `letra`.
- A versão 26 tem 29 músicas, 4 blocos e 3 pausas. `show.data` está vazia. `cifra` e `letra` estão vazias em todas as músicas.

### Como fica na Fase 1
Os dados saem do arquivo e vão para o Firebase Realtime Database (banco de dados do Google), numa árvore com a raiz `setlistApp`. O endereço do banco é `https://setlist-app-db-default-rtdb.firebaseio.com` (desde 23/12/2026; o banco anterior, `nota-6-show-db`, ficou vazio):

```
setlistApp/
  pessoas/<id>          { nome, cor, ordem }
  generos/<id>          "<nome do gênero>"
  musicas/<id>          { titulo, artista, genero, cantores: { <idPessoa>: true },
                          tomOriginal, tomShow, situacao, treino: { <idPessoa>: true }, relevancia,
                          linkCifra, linkVideo, cifra, letra, notas }
  shows/<id>            { nome, data, local, criadoEm,
                          pessoas: { <idPessoa>: true }, generos: { <idGenero>: true } }   (os dois opcionais; plano 08)
  itens/<idShow>/<id>   { tipo, ordem, musica }            (música)
                        { tipo, ordem, titulo, notas }     (bloco ou pausa)
```

- `genero` guarda o nome do gênero em texto; vazio é `""`. `generos` começa com 16 nomes padrão: Sertanejo, Gospel, Samba, Pagode, MPB, Rap/Hip-hop, Funk, Forró, Pop, Rock, Rock BR, Música latina, Country, Eletrônica, K-pop e Trap. Os ids são o nome sem acento, em minúsculas e com hífen (`rock-br`, `musica-latina`).
- O id de um show é a data dele, `aaaa-mm-dd` (o show de 07/11 é `2026-11-07`). A regra para dois shows na mesma data e para show sem data está no plano 02.
- No código e no banco o nome é `shows`; nos textos que o músico vê, a lista se chama "setlist" (decisão de Manoela em 23/12/2026). O show criado pela data guarda no `nome` a data em dia e mês (`27/12`); o criado pelo nome guarda `data` vazia. Um show pode ter nome próprio e data, como "Niver Jonas".
- Toda música salva pelo formulário ou criada no Organizar tem pelo menos uma pessoa em `cantores` (decisão de Manoela em 23/12/2026). O banco não obriga: o código continua tratando `cantores` ausente como vazio.
- `situacao` é `treino`, `ensaio` ou `pronta`; os nomes que o músico vê ("Treino individual", "Ensaio", "Pronta") ficam no código. `treino` guarda quem já marcou o treino individual.
- `pessoas` são os integrantes da banda; "quem canta" é escolhido entre eles.
- Regras do setlist (plano 08, a partir da entrega 8): `shows/<id>/pessoas` diz quem participa e `shows/<id>/generos` diz quais gêneros valem; a chave de `generos` é o id do gênero, o mesmo de `generos/<id>`. Mapa ausente quer dizer "todos": o app só grava o mapa quando parte está desmarcada e o apaga quando tudo volta a ficar marcado. Os shows `2026-11-07` e `2026-12-27` não têm os campos e valem como todas as pessoas e todos os gêneros, sem nenhuma conversão. As pessoas continuam sendo da banda, em `pessoas/<id>`: o setlist só escolhe entre elas.
- Uma música se encaixa num setlist quando o gênero dela vale nele e pelo menos um dos cantores participa; música sem gênero ou sem cantor se encaixa sempre. O banco não obriga a regra: ela só decide o que o app oferece ("Escolher músicas", filtros) e o que ele avisa. Música fora das regras num setlist é um estado válido.
- `relevancia` é 1, 2 ou 3; sem valor, o campo não existe.
- `data` é `aaaa-mm-dd` ou `""`. `criadoEm` é o momento da criação, em milissegundos.
- `ordem` é um número com casas decimais. Mover um item grava só a `ordem` dele, com a média das ordens dos dois vizinhos novos.
- `cantores` é um mapa, e não uma lista, para que dois aparelhos possam marcar cantores diferentes sem um apagar o outro.
- O banco não guarda lista vazia nem campo sem valor. O código trata campo ausente como vazio.
- Dentro do app, o código monta um `estado` com o mesmo desenho de hoje (`show`, `pessoas`, `itens`) para o show aberto, e as telas continuam lendo dele.

## Como o estado é salvo e publicado

### Como é hoje
- O estado inicial vem do bloco `estado-inicial`. O que cada pessoa altera fica no `localStorage` (memória do navegador) do aparelho dela, na chave `ordem-do-show:v1`, e só vale enquanto a `versao` do arquivo for a mesma.
- "Publicar pra todos" não funciona no Vercel. Uma alteração só chega à banda quando o arquivo é publicado de novo.

### Como fica na Fase 1
- Ler: uma conexão `EventSource` (recurso do navegador que recebe avisos do servidor) aberta em `setlistApp.json`. O primeiro aviso traz a árvore inteira; os seguintes trazem só o que mudou.
- Gravar: `fetch` com `PATCH`, enviando só os campos alterados. Quando a gravação toca mais de um lugar, um `PATCH` na raiz com os caminhos nas chaves (`"musicas/<id>/tomShow"`), porque um objeto dentro de outro no `PATCH` apaga os campos vizinhos.
- Conflito: vale a última gravação de cada campo. A exceção é criar um show: vale o primeiro a criar, com gravação condicional (ver "Decisões").
- Sem internet: o app guarda a última árvore recebida no `localStorage`, na chave `setlist-app:v2`, e abre com ela. Sem conexão, nenhuma gravação é enviada.
- Preferências de cada aparelho ficam no `localStorage`: `setlist-app:v2:quem` (quem é a pessoa, escolhida em "Quem é você?") e `setlist-app:v2:menu` (menu aberto ou recolhido).
- A chave antiga `ordem-do-show:v1` não é lida nem apagada. A chave `ordem-do-show:v1:tam` (tamanho da letra) continua valendo.
- O banco é aberto, sem login: quem souber o endereço pode ler e alterar. Risco aceito por Manoela em 22/12/2026.

## Padrões do código
- JavaScript puro com `var` e `function`, dentro da função que envolve todo o script.
- Nomes em português, em camelCase — `transporAcorde`, `renderLista`.
- Seções com divisória — `/* ===== transposição ===== */`.
- Todo texto que vem de fora passa por `esc()` antes de virar HTML.
- Cores, fontes e área de toque vêm das variáveis do `:root` — `var(--brasa)`, `var(--toque)`. O tema é claro e fixo.
- Telas inteiras são `section` com `hidden`; janelas por cima usam `abrirModal`; avisos curtos usam `aviso()`.
- Toda gravação passa por uma função `caminhosDe…`, sem tela, que devolve os caminhos a gravar (`{"musicas/<id>/tomShow": "Gm"}`; vazio quando nada muda), e só então por `gravar`. É o que os casos de regra conferem.
- O banco é aberto: valor que vem dele e entra em nome de classe, `style` ou comparação passa antes por uma função que só aceita os valores conhecidos (`tipoSeguro`, `corSegura`, `situacaoDe`, `relevanciaDe`), além do `esc()`.
- Janela ou célula de edição guarda o valor de quando abriu e grava só o que o músico mudou nela (`formAntes`, `mudancasDaEscolha`, `foiEditado`), para não desfazer o que outro aparelho alterou nesse meio-tempo.
- Tela que se redesenha inteira a cada mudança (a "Organizar") guarda fora do HTML o que não pode se perder no redesenho: a célula em edição, a rolagem e os filtros.
- Desde o plano 08 (entregas 8 e 9): `modoAtual` ganha o valor `musicas` ("Todas as músicas"), que usa a mesma tela do Organizar (`#tela-organizar`, com `noOrganizar` verdadeiro nos dois); o Organizar lê o setlist de `idShowAberto`, e não mais de um filtro. O seletor de setlist é um painel só (`#seletor`), reposicionado por CSS como o menu; ele não entra em `#modais`, e por isso `listaLivre` tem a condição `seletor`.
- Desde o plano 08 (entregas 8 e 9): tirar um item do setlist não pede confirmação; o aviso traz "Desfazer", que regrava o item com o mesmo id e a mesma `ordem` (`caminhosDeDesfazer`).
- Desde o plano 08 (entregas 8 e 9): os espaços do menu, do seletor, das janelas novas e das duas áreas usam só 4, 8, 12, 16, 24 e 32 px, escritos direto no CSS; botões e campos têm a altura de `--toque` (46 px).
- O que o CSS precisa saber sobre a tela fica em classes no `body`: `modo-lista` (posta por `marcarModo` quando o modo é Lista), `musica-aberta`, `palco-aberto` e `menu-recolhido`.
- Lado a lado (entrega 7): a partir de 1100 px, no modo Lista e fora do Palco, o `body` vira uma fileira (`display:flex`) com a lista (de 380 a 480 px, 40% do espaço ao lado do menu) e a coluna da direita (`#tela-musica` ou `#lado-vazio`, com `position:sticky` e a altura da janela). A página continua rolando a lista; a música rola dentro da coluna dela. Tudo é decidido pela largura da janela no CSS, sem JavaScript, e por isso a mesma música continua aberta quando a janela muda de tamanho. Abaixo de 1100 px, no Palco e na música aberta pelo Organizar, a tela da música continua `position:fixed`, uma tela de cada vez.
- Com uma música aberta, a página de baixo para de rolar pela regra `body.musica-aberta{overflow:hidden}` do CSS (desfeita no lado a lado), e não mais por `style` posto pelo JavaScript. As telas "Setlists" e "Organizar" continuam travando a rolagem pelo `style`.
- Seletor de setlist (entrega 8): um painel só (`#seletor`), fora de `#modais`. No celular é uma folha com fundo escuro; a partir de 720 px é uma lista suspensa embaixo do bloco do seletor no menu, na posição que `abrirSeletor` mede e passa ao CSS pelas variáveis `--sel-topo` e `--sel-esq`. Fecha com Esc, clique fora, ao escolher e quando a janela cruza os 720 px (`LARGURA_MENU`). Trocar de setlist (`trocarShow`) mantém o modo, fecha a música aberta e, no Palco, entra de novo com o setlist escolhido.
- Janelas "Novo setlist" e "Editar setlist": "Quem participa" e "Gêneros" são botões de marcar (`htmlDasRegras`, `ligarRegras`). A janela de editar guarda as marcas como estavam ao abrir e, ao salvar, aplica só as que o músico virou por cima do mapa que está na árvore naquela hora (`caminhosDeEditarSetlist`); tudo marcado apaga o mapa. Assim abrir e salvar sem mexer nunca grava nada, e a marca que outro aparelho mudou com a janela aberta não é desfeita. O nome só acompanha a data nova se o nome na árvore ainda for o de quando a janela abriu.
- `regrasDoSetlist(show, arv)`: com a árvore, só contam as pessoas que ainda existem; regra que só tinha pessoas que saíram vale como "todas".
- Formulário "Editar" alterado segura também "← Lista" (e "← Organizar", "← Músicas") e a abertura de "Novo setlist".
- Foco no seletor: fechar devolve o foco ao `#btn-setlist`; o redesenho a cada aviso do banco mantém o foco no mesmo botão; a folha do celular tem `aria-modal` e o Tab dá a volta dentro dela.
- Duas áreas numa tela (entrega 9): `modoAtual` vale `organizar` ou `musicas`, e `#tela-organizar` é desenhada por `pintarOrganizar` do jeito de cada uma. O Organizar lê o setlist de `setlistDoOrganizar()` (o aberto); `filtrosOrg.show` só existe em "Todas as músicas", onde só escolhe quais músicas aparecem. De uma área para a outra, e ao trocar de setlist no Organizar, os filtros e a ordenação recomeçam. Com o menu recolhido a largura é 78 px.
- Tabela por área: `COLUNAS_SETLIST` (Ordem 58, Música 192, Artista 104, Gênero 92, Quem canta 112, Tom original 80, Tom do show 74, Situação 124, Relevância 96, Tirar 58) e `COLUNAS_BANCO` (Música 196, as mesmas do meio e Setlists 112); as duas somam 990 px e todas as linhas têm a altura de `--toque` mais a borda (47 px). "Tom do show" tem 74 px, e não os 64 do plano, para "G#m" caber no campo de edição.
- Tirar e apagar (entrega 9): um toque, sem confirmação; `tirarComDesfazer` copia o item antes de tirar e o aviso traz "Desfazer", que regrava por `caminhosDeDesfazer` e não grava se o lugar já foi ocupado, a música foi apagada ou o setlist sumiu. O aviso com botão some ao trocar de modo ou de setlist.
- "Escolher músicas" (entrega 9): janela que guarda fora do HTML a busca, o gênero e as escolhidas (`pintarEscolher` a redesenha quando a árvore muda) e grava todas numa gravação só (`caminhosDeAdicionar`).
- No celular (entrega 9) o cartão da música é curto (ordem, nome, "Mais", quem canta, tom do show e situação); a janela "Mais" (`modalMais`) traz os outros campos, "Abrir" e "Tirar do setlist". Os filtros ficam atrás de "Filtrar" (`filtrosAbertosOrg`).
- Tom com nome (entrega 9): `nomeDoTom` só dá nome ao que tem o formato de um tom; o valor guardado continua sendo só o tom. O nome aparece no `title` e no nome para leitor de tela da célula, no cartão do celular e no `label` das sugestões.
- Banco vazio em "Todas as músicas": "Definir a primeira música acima". É adaptação do texto de Manoela ("…abaixo"), porque a linha "Nova música" subiu para cima da tabela: pendente de validação (Manoela).
- No HTML o menu (`#rodape-lista`) vem antes da lista, para o foco do teclado seguir a ordem da tela no computador (menu, lista, música). Lado a lado, abrir uma música leva o foco para o título dela e fechar devolve o foco para a linha que estava aberta (`ladoALado`).
- Formulário "Editar" aberto com algum campo alterado segura a troca de música, de modo e de setlist (`podeSairDoForm`), com o aviso "Salve ou cancele a edição antes de trocar."; sem alteração, a troca acontece.
- O Organizar mostra a tabela a partir de 1000 px (`comTabela`) e os cartões abaixo disso. Quando a tabela (990 px) não cabe ao lado do menu, a caixa dela rola para o lado (`ajustarCaixaOrg`, classe `rola`) e o cabeçalho deixa de ficar preso no alto; a página nunca rola para o lado.
- A linha do item aberto na tela da música fica marcada na lista (`marcarAberta`: classe `aberta` no `li` e `aria-current` no botão); cada `li` da lista guarda o id do item em `data-id`.
- Os códigos `D-01`, `D-04`, `D-05`, `RE-01`, `RE-02`, `RE-05` e `RF-17` nos comentários apontam documentos que não estão no repositório: pendente de validação (Manoela).
- O comentário "palco, sempre escura" no CSS está desatualizado: o tema é claro.

## Fase 2 (planejada em 23/12/2026)
Seis planos em `docs/funcionalidades/fase-2/`, em cinco entregas, numa branch só (`fase-2`) e um pull request ao fim da fase (pedido de Manoela em 23/12/2026: "publicar fase por fase com 1 MR"). Plano escrito com ela ausente: opção recomendada, seguida em 23/12/2026; Manoela valida depois.

### Ordem das entregas
1. Tom em lista com nome (plano 01, T1 a T7).
2. Colar cifra completa (plano 02, T1 a T16).
3. Leitura da cifra (plano 03, T1 a T10). Depende da 2.
4. Cópia de segurança (plano 04, T1 a T11).
5. Caminho até Pronta e acabamentos (planos 05 e 06, T1 a T10).

Em cada entrega, lógica (`developer`) antes de tela (`frontend-developer`); um só escritor no `index.html` de cada vez; revisão (`reviewer`) ao fim de cada entrega. A entrega 2 usa `htmlDoSelectDeTom`, da 1; se a 1 não estiver pronta, a 2 não começa.

### O que muda nos dados
- `musicas/<id>` ganha dois campos opcionais (plano 02): `tomCifra`, o tom em que a cifra guardada está escrita, e `capoCifra`, a casa do capotraste da cifra (1 a 11). Ausentes valem "usar `tomOriginal`" e "sem capotraste": nada é convertido no banco. `tomCifra:'?'` é a marca de "tom não informado" (cifra colada sem tom lido nem escolhido): a cifra aparece como foi colada, sem transpor. Campo ausente continua querendo dizer cifra antiga, em que vale o tom original.
- `tomOriginal` e `tomShow` continuam texto; a lista fechada (plano 01) só muda como o valor é escolhido. Valor fora da lista continua guardado até alguém trocar.
- No aparelho (`localStorage`): `setlist-app:v2:aba` (aba Letra ou Cifra, plano 03), `setlist-app:v2:copia:<rotulo>` (cópias datadas, plano 04) e `setlist-app:v2:espelho-em` (a hora em que o espelho foi guardado, plano 04, correção da revisão). O espelho `setlist-app:v2` não muda.
- Restaurar uma cópia (plano 04) é a única gravação que troca ramos inteiros: um `PATCH` na raiz com `pessoas`, `generos`, `musicas`, `shows` e `itens`.

### Padrões novos
- A cifra é transposta a partir do tom da cifra (`cifraParaTocar`), e não mais do tom original; sem `tomCifra`, vale o tom original, como antes.
- Só o que passa em `ehAcorde` é transposto ou pintado como acorde: título de seção entre colchetes, tablatura e marcas de repetição saem iguais.
- A aba Cifra é desenhada por partes (`partesDaCifra`) e cada par de acordes e letra é quebrado em colunas (`quebrarPar`), medido na largura da área em que a música está.
- Nenhum texto de letra ou cifra é buscado em outro site: entra só pelo que a pessoa cola. Os casos de regra e os roteiros usam letra inventada.
- Testes de restaurar e de banco vazio rodam só no banco de mentira.
- Cópia de segurança (entrega 4): ao lado do espelho, cópias datadas em chaves próprias, guardadas quando a árvore inteira chega (`cuidarDasCopias`). A referência para "o banco encolheu" é a última cópia guardada; uma cópia de antes de outro dia faz o banco menor virar a referência. A cópia boa mais nova e a maior nunca saem. Arquivo de fora só restaura se estiver inteiro (`arquivoDeCopiaValido`).

## Verificações
Aprovado por Manoela em 22/12/2026:
- Caso de regra — uma seção `/* ===== verificações ===== */` no fim do script, com uma função `verificar()` que roda os casos (entrada e saída esperada) e devolve a lista dos que falharam. Roda digitando `setlistVerificar()` no console do navegador — prova a lógica sem ferramenta nova e funciona também no celular.
- Roteiro no navegador — passos numerados no plano, feitos em largura de celular (390 px) e de computador (1280 px) — prova telas e fluxos.
- Roteiro com dois aparelhos — para tudo o que depende do banco — prova que a mudança de um aparece no outro.
- Alternativa descartada por enquanto: ferramenta de teste automático, que exigiria arquivos e instalação novos.

## Git e GitHub
- GitHub, com uma branch por entrega e pull request; nada direto na principal. Decisão de Manoela em 22/12/2026, no lugar do GitLab.
- Desde 23/12/2026 a pasta é um repositório ligado a `github.com/manozita/setlist-app` (público), com a branch principal `main`.
- O primeiro commit da `main` é o app na versão 26; o `index-v26.html` continua na pasta como cópia de referência dessa versão.

## Decisões
- **Banco de dados: Firebase Realtime Database, sem biblioteca** (22/12/2026): os dados ficam no Firebase, lidos por `EventSource` e gravados por `fetch`. Por quê: funciona sem login, sem biblioteca, é grátis sem cartão e não pausa por falta de uso. Alternativas: banco do artefato do Claude (o app não é artefato e exigiria login); Supabase (o plano grátis pausa depois de 1 semana sem uso); continuar com os dados no arquivo (não entrega "todos veem na hora"). Fontes: firebase.google.com/docs/database/rest/retrieve-data, firebase.google.com/docs/database/rest/save-data, firebase.google.com/pricing, supabase.com/pricing, lidas em 22/12/2026. Não confirmado na documentação: leitura e gravação direto do navegador; a entrega 1 começa por esse teste.
- **Banco aberto, sem login** (22/12/2026): qualquer pessoa com o endereço altera. Por quê: a banda abre pelo link e Manoela não quer cadastro. Alternativa: login, descartada por ela.
- **Sem plano B para 27/12** (22/12/2026): não haverá segundo link com o app antigo. Por quê: Manoela considera que ficar sem o app no show não impede o show.
- **Modo palco** (22/12/2026): é só quando se entra pelo botão "▶ Palco"; voltar à lista encerra.
- **Menu lateral** (22/12/2026; o "lado a lado no computador" continua na fase, ao lado do menu): o menu de baixo passa para a lateral esquerda no computador (a partir de 720 px) e continua embaixo no celular; é um `nav` só, reposicionado por CSS. Por quê: no celular o polegar alcança embaixo; no computador sobra largura. Alternativa: lateral também no celular, descartada porque tira largura da letra e da cifra. Decisão de produto de Manoela, desenho delegado ao architect; ainda sem documento de funcionalidade.
- **Identificação sem senha** (22/12/2026): cada pessoa escolhe o próprio nome uma vez por aparelho. Por quê: o app precisa saber quem marca o treino e mostrar as pendências de cada um, e isso cabe no prazo. Alternativa: nome e senha pelo login do Firebase, que também fecharia o banco; fica para depois de 27/12, se Manoela quiser.
- **Três modos** (22/12/2026): Palco, Lista e Organizar; o app abre na Lista; o Palco mostra só as músicas prontas. Detalhe no plano 06.
- **Gravação condicional ao criar show** (23/12/2026): criar um show usa `PUT` em `shows/<id>.json` com o cabeçalho `if-match: null_etag`, que só grava se o lugar estiver vazio; se outro aparelho criou antes, o banco responde 412 e o app tenta o id seguinte (`-2`, `-3`…). Por quê: Manoela decidiu que, com dois aparelhos criando na mesma data ao mesmo tempo, conta o primeiro; com o `PATCH` comum, o segundo sobrescreveria o primeiro. Só essa gravação é condicional: a documentação cita a condição para `PUT` e `DELETE`, com uma etiqueta por pedido, e avisa que esses pedidos podem ser mais lentos. Alternativas: `PATCH` comum (o último sobrescreve o primeiro); recusar o segundo show (opção não seguida: o segundo vira `-2`, pendente de validação de Manoela). Fontes: firebase.google.com/docs/database/rest/save-data#section-conditional-requests e firebase.google.com/docs/reference/rest/database, lidas em 23/12/2026. Conferido só lendo: o banco devolve `ETag: null_etag` para um lugar vazio. Não confirmado: a gravação com `if-match` a partir do navegador; a T9 do plano 02 começa por esse teste.
- **"Setlist" nos textos, `shows` no código** (23/12/2026): os textos que falam da lista dizem "setlist"; "Tom do show" e "Palco" continuam. Nomes de funções, variáveis e caminhos do banco não mudam. Por quê: trocar os nomes no banco exigiria converter os dados a quatro dias do show. A lista dos textos está no documento 02.
- **Pelo menos um cantor por música** (23/12/2026): conferido ao salvar o formulário da música e ao criar no Organizar (`temCantor`, plano 03); as outras gravações não conferem. Por quê: travar "Colar cifra" e "Colar várias letras" por falta de cantor atrapalharia o ensaio. Em 23/12/2026 o banco não tem música sem cantor.
- **Dia novo com o app aberto** (23/12/2026): o app escolhe o show de novo quando a data do aparelho muda, só com a lista na frente (plano 02, T13), sem temporizador novo.
- **Música aberta ao lado segura a troca de setlist** (23/12/2026, entrega 7): em tela larga a lista fica visível com uma música aberta, e mesmo assim o app não troca de setlist sozinho enquanto ela estiver aberta (`listaLivre` não olha a largura). Por quê: é a opção mais segura; a música aberta é do setlist que está na tela. Quando o músico troca de setlist à mão com uma música aberta ao lado, `trocarShow` fecha a música. Alternativa: deixar a troca sozinha acontecer em tela larga, descartada porque a música da direita ficaria de um setlist e a lista de outro. Decidido pela recomendação, com Manoela ocupada: pendente de validação (Manoela).
- **Redesenho do menu, do setlist e das áreas de músicas** (23/12/2026): Manoela pediu o redesenho e aprovou o mockup de antemão ("faz o mockup, aprova automaticamente e prossegue até o final da fase 1 com o novo mockup. qualquer coisa altero depois."). Documento e plano 08. As opções recomendadas seguidas sem a resposta dela estão no fim do documento 08: pendente de validação (Manoela).
- **Regras do setlist com mapa ausente valendo "todos"** (23/12/2026): `shows/<id>/pessoas` e `shows/<id>/generos` só existem quando parte das opções está desmarcada. Por quê: os dois setlists que já existem ficam certos sem gravar nada neles, e uma pessoa ou um gênero criado depois entra sozinho nos setlists que valem para todos. Alternativa: gravar o mapa completo em todo setlist, descartada porque exigiria gravar nos setlists antigos e deixaria de fora, sem aviso, o gênero criado depois. Opção recomendada, seguida em 23/12/2026; Manoela valida depois.
- **Uma tela para "Organizar" e "Todas as músicas"** (23/12/2026): as duas áreas são a mesma `#tela-organizar`, desenhada de dois jeitos. Por quê: tabela, cartões, edição na célula, filtros e contagem são os mesmos. Alternativa: duas telas, descartada porque dobraria o código a quatro dias do show.
- **Tom com nome por regra** (23/12/2026): `nomeDoTom` monta o nome a partir do texto do tom (letra, "#" ou "b", "m"), em vez de uma tabela; texto que não é um tom fica sem nome. O nome na lista de sugestões usa o atributo `label` do `option`, que o navegador pode ou não mostrar (developer.mozilla.org/en-US/docs/Web/HTML/Element/datalist, pelo resumo de uma busca em 23/12/2026: não confirmado); o plano não depende disso.
- **Cifra entra por colagem, sem busca em outro site** (23/12/2026): a banda copia a cifra no site e cola no app; o app não busca pelo link. Por quê: a página de termos do Cifra Club (`cifraclub.com.br/aviso-legal.html`) não pôde ser lida (a rede deste computador bloqueia o site): permissão não confirmada; o Vagalume, site parecido, proíbe copiar e coletar o conteúdo (`vagalume.com.br/terms/`, resumo de busca em 23/12/2026); e se o site deixa uma página de outro endereço ler o conteúdo dele não foi medido. Alternativas: servidor próprio no meio (função do Vercel; o plano Hobby é para uso pessoal e não comercial, `vercel.com/docs/plans/hobby`, resumo de busca; seria arquivo novo e decisão de Manoela) e serviços públicos que repassam páginas (dependem de terceiros e podem cair no meio do ensaio): descartadas nesta fase. Opção recomendada, seguida em 23/12/2026; Manoela valida depois.
- **Tom da cifra separado do tom original** (23/12/2026): campos `tomCifra` e `capoCifra` na música. Por quê e alternativas: plano 02 da Fase 2.
- **Cópia de segurança só nos aparelhos** (23/12/2026): cópias datadas no `localStorage`, arquivo para baixar e restauração com confirmação; o app nunca restaura sozinho. Por quê: não pede servidor, login nem arquivo novo. Alternativa: cópia dentro do próprio banco (quem apaga o banco apagaria a cópia) e servidor com agendamento (arquivo novo, decisão de Manoela). Não protege de má-fé; fechar o banco com login continua "para depois".
- **App garantido sem internet fica fora da Fase 2** (23/12/2026): hoje o app abre sem rede só se o navegador tiver guardado a página. Garantir isso pede um "service worker" (programa que o navegador guarda para servir a página sem rede), que precisa ser um arquivo próprio no mesmo endereço do app (`developer.mozilla.org/docs/Web/API/ServiceWorkerContainer/register`, resumo de busca em 23/12/2026: o endereço do programa tem de ser da mesma origem; registrar a partir de um texto dentro da página: não confirmado). Arquivo novo ao lado do `index.html` é decisão de Manoela: pendente.
- **Hospedagem**: o Vercel fica até 27/12. Trocar de lugar é decisão de Manoela, para depois do show.
