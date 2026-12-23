# Modo organização
Fase 1 — Vários shows e banco de músicas · Etapa: Com o architect · Atualizado em 23/12/2026

> Nota de 23/12/2026: o documento [08-setlist-no-menu-e-todas-as-musicas.md](08-setlist-no-menu-e-todas-as-musicas.md) substitui deste o Organizar único com filtro de setlist. Passam a existir duas áreas: "Organizar", sempre do setlist aberto (sem o filtro de setlist, sem a coluna "Setlists" e sem a linha "Nova música"; com "+ Músicas" e "Tirar"), e "Todas as músicas", o banco inteiro (com a linha "Nova música" em cima da tabela). Também muda o cartão do celular, que fica curto, e o apagar de bloco e pausa. A edição na célula, a ordenação, a contagem, a ordem pelo número e o arrastar continuam valendo.

## Para quem é e que problema resolve
Para quem monta o repertório, em casa, antes do ensaio. Hoje, para mudar o cantor de dez músicas, é preciso abrir e salvar uma por uma, e não dá para ver quantas músicas cada um canta. Por isso Manoela organiza numa tabela do Notion.

## O que o músico consegue fazer
- Como quem monta o repertório, quero ver todas as músicas numa tabela e alterar direto na célula, para organizar rápido como no Notion.
- Como quem monta o repertório, quero filtrar por show, gênero e quem canta, para ver só um pedaço do repertório.
- Como quem monta o repertório, quero ver quantas músicas cada um canta no que está na tela, para equilibrar o show.
- Como quem monta o repertório, quero marcar em quais shows cada música entra e mudar a ordem dela no show, para montar um setlist sem sair da tabela.

## Regras
- A tabela mostra as músicas do banco, uma por linha, com as colunas: música, artista, gênero, quem canta, tom original, tom do show, situação, relevância e shows.
- No computador, a tabela ocupa a largura toda da tela e o cabeçalho das colunas fica fixo ao rolar.
- Clicar numa célula permite alterar ali mesmo; a alteração é guardada ao sair da célula. Gênero e situação são de escolha única, quem canta e shows são de escolha múltipla, e os demais são texto.
- Na tela, a lista de um show se chama setlist (documento "Shows por data"): a coluna e o filtro dizem "Setlists". Neste documento, "show" e "setlist" são a mesma coisa.
- Uma linha no fim da tabela cria uma música: digitar o nome, escolher quem canta e confirmar já a coloca no banco. A música nasce no banco geral, sem depender de setlist: ela não entra em nenhum setlist, mesmo com um escolhido no filtro, até ser marcada na coluna "Setlists". Dá para criar música sem existir nenhum setlist.
- Cada música tem pelo menos um cantor (decisão de Manoela em 23/12/2026): a linha nova não cria sem cantor, e a célula "quem canta" não deixa desmarcar o último.
- A coluna "shows" mostra em quais shows a música está. Marcar um show ali coloca a música no fim da lista dele; desmarcar tira.
- Dá para filtrar por show, por gênero e por quem canta, juntos, e ordenar clicando no nome de uma coluna.
- Com um show escolhido no filtro, a tabela começa na ordem da lista desse show e ganha a coluna "ordem", com a posição da música no show.
- Alterar o número da coluna "ordem" leva a música para aquela posição na lista do show, e as outras se ajustam. A música passa a ficar no bloco da música que ocupava a posição.
- Sem um show escolhido no filtro, a coluna "ordem" não aparece.
- Com um show escolhido no filtro, dá para arrastar uma linha para mudar a ordem; sem show escolhido, as linhas não arrastam. No celular, a ordem muda pelo número.
- Com um show escolhido no filtro, a tabela mostra também os blocos e as pausas dele, como linhas, que podem ser criados, renomeados, arrastados e apagados ali.
- Relevância é 1, 2 ou 3 e pode ficar vazia. Só aparece no Organizar. Cada valor tem uma cor: o 1 é a mais forte e o 3 a mais clara.
- A contagem mostra o total de músicas e quantas cada pessoa canta, sempre do que está na tela depois dos filtros. Música com dois cantores conta para os dois. A contagem "Sem cantor" só aparece quando há alguma música sem cantor na tela (música antiga, de antes da regra do cantor); com zero, ela não aparece.
- Letra, cifra, links e notas não ficam na tabela: abrir a música leva à tela dela.
- No celular, cada música vira um cartão com os mesmos campos, alterados com um toque, e com os mesmos filtros e a mesma contagem.

## Quando está pronta
- Quando alguém muda o gênero de uma música na célula, o app deve guardar e mostrar o gênero novo sem abrir outra tela.
- Quando alguém digita um nome na linha do fim, escolhe quem canta e confirma, o app deve criar a música no banco, sem tom e em nenhum setlist. 🎵
- Quando alguém confirma a linha do fim sem escolher quem canta, o app não deve criar a música e deve mostrar "Escolha quem canta."
- Quando alguém tenta desmarcar o único cantor de uma música na célula, o app deve manter o cantor e mostrar "Escolha quem canta."
- Quando todas as músicas da tela têm cantor, o app não deve mostrar a contagem "Sem cantor".
- Quando alguém filtra pelo show de 27/12, o app deve mostrar só as músicas dele, na ordem da lista, e a contagem só delas.
- Quando alguém filtra por "Manô" e "Sertanejo", o app deve mostrar só essas músicas e o total delas.
- Quando alguém marca o show de 27/12 na coluna "shows" de uma música, o app deve mostrá-la no fim da lista desse show.
- Quando alguém muda a ordem de uma música de 10 para 3, com um show no filtro, o app deve mostrá-la na posição 3 na tabela e na lista do show, com as músicas que estavam de 3 a 9 uma posição abaixo.
- Quando alguém muda o tom do show na célula, o app deve mostrar a cifra da música no tom novo. 🎵
- Quando a tela tem largura de computador, a tabela deve ocupar a largura toda, com todas as colunas visíveis sem rolar para o lado.

## Situações especiais
- Nome vazio na linha nova: o app não cria a música.
- Linha nova sem cantor: o app não cria a música e pede o cantor; o nome digitado continua na linha.
- Nenhum setlist criado ainda: a tabela e a linha nova funcionam; o filtro de setlist e a coluna "Setlists" ficam sem opções.
- Nome igual ao de uma música que já existe: o app avisa antes de criar.
- Número de ordem vazio, zero ou maior que o total de músicas do show: o app leva a música para a posição válida mais próxima; vazio não muda nada.
- Sem internet: a tabela aparece, mas não dá para alterar, e o app avisa.
- Outra pessoa altera uma música enquanto a tabela está aberta: a linha atualiza sozinha, menos a célula que está sendo editada.
- Banco vazio ou filtro sem resultado: a tabela mostra um aviso no lugar das linhas.
- Toque sem querer numa escolha, no celular: a escolha só é guardada ao confirmar.

## O que fica de fora
- Criar colunas novas, como no Notion.
- Apagar ou renomear uma opção de gênero.

## Regras musicais
Conferido em 22/12/2026 pelo music-expert.

**O app não pode errar**
- Tom original e tom do show ficam em colunas vizinhas e com o nome na coluna — dois tons soltos na tela, sem dizer qual vale, é o erro clássico de palco.
- Alterar o tom na tabela tem o mesmo efeito de alterar na tela da música — a cifra de "Infiel" não pode estar em Fm num lugar e em Am no outro.

**O músico precisa**
- Achar de relance as músicas sem tom: célula de tom vazia fica visivelmente vazia, sem tom de exemplo.

**Cálculos**
- Nenhum novo. Vale o cálculo de semitons do documento do banco de músicas.

## O que cada tela precisa ter
### Lista do show
- Permite: abrir o modo organização.
- Textos: "Organizar".

### Modo organização
- Mostra: a tabela (ou os cartões, no celular), os filtros em uso e a contagem.
- Permite: filtrar, ordenar, alterar célula, criar música, mudar a ordem no show, abrir uma música e voltar à lista do show.
- Textos: os nomes das colunas ("Ordem", "Música", "Artista", "Gênero", "Quem canta", "Tom original", "Tom do show", "Situação", "Setlists"); "Todos os setlists", "Todos os gêneros", "Todos"; "Nova música"; "+ Pausa"; "+ Bloco"; "Relevância"; "Sem cantor"; "Escolha quem canta."; "Nenhuma música com esse filtro."
- O mockup "Mockup Setlist App, Fase 1" ainda diz "show": nos textos, vale este documento. "Tom do show" continua.
