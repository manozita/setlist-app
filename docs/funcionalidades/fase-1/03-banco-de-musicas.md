# Banco de músicas
Fase 1 — Vários shows e banco de músicas · Etapa: Com o architect · Atualizado em 23/12/2026

## Para quem é e que problema resolve
Para quem monta o repertório. Hoje uma música só existe dentro da lista de um show; para pensar o repertório inteiro, Manoela usa uma tabela no Notion, separada do app.

## O que o músico consegue fazer
- Como quem monta a lista, quero uma listagem com todas as músicas da banda, para escolher quais entram em cada show.
- Como quem monta a lista, quero criar uma música no banco sem precisar colocá-la num show.
- Como quem toca, quero que letra, cifra, tom e notas de uma música sejam os mesmos em todos os shows.

## Regras
- Cada música existe uma vez no banco, com: nome, artista, gênero, quem canta, tom original, tom do show, situação, links, cifra, letra e notas.
- A lista de um show aponta para músicas do banco. A mesma música pode estar em vários shows, e uma vez só em cada show.
- Mudar uma música muda em todos os shows em que ela está.
- Criar uma música dentro de um show também a coloca no banco.
- Música nova entra sem tom original e sem tom do show; a banda preenche. O tom é opcional ao criar (aprovado por Manoela em 23/12/2026).
- Cada música tem pelo menos um cantor (decisão de Manoela em 23/12/2026). Vale ao criar e ao salvar uma música: sem cantor, o app não salva e pede para escolher.
- Uma música que já esteja no banco sem cantor fica como está até Manoela dizer quem canta; ao salvar o formulário dela, o app pede o cantor. Em 23/12/2026 não há nenhuma: as 29 músicas do banco têm cantor.
- Tirar uma pessoa da banda nos Ajustes não pode deixar música sem cantor: se ela canta sozinha alguma música, o app não tira e diz em quantas (opção recomendada, seguida em 23/12/2026; Manoela valida depois).
- A música é criada no banco geral e não depende de setlist. Até o modo Organizar existir, o "+ Música" da lista cria a música no banco e a põe no fim do setlist aberto; depois, a música nasce no Organizar e entra nos setlists que forem marcados (documentos "Modo organização" e "Modos e menu").
- Na tela, a lista de um show se chama setlist (documento "Shows por data"): "Tirar do setlist" e "Tirada do setlist. Continua no banco."
- Tirar uma música de um show não a apaga do banco.
- Apagar uma música do banco pede confirmação, diz em quais shows ela está e a tira deles.
- Gênero é uma lista de opções que cresce conforme se digita, como no Notion. Começa com 16 nomes padrão (decisão de Manoela em 23/12/2026): Sertanejo, Gospel, Samba, Pagode, MPB, Rap/Hip-hop, Funk, Forró, Pop, Rock, Rock BR, Música latina, Country, Eletrônica, K-pop e Trap. O que está como "Sertanojo" na tabela do Notion entra como "Sertanejo".
- Situação tem três opções: Treino individual, Ensaio e Pronta. As regras estão no documento "Situação de aprendizado".
- Blocos e pausas são de cada show, não do banco.

## Músicas do Notion
Fonte: tabela "ANIVER IONAS" do Notion de Manoela, lida em 22/12/2026, com 45 músicas.
- As 45 músicas da tabela entram no banco com nome, gênero e quem canta.
- As 20 que já estão no app (mesmo nome, sem contar maiúsculas e acentos) não são duplicadas: mantêm artista, tons, links, cifra, letra e notas, e ganham o gênero do Notion. Quem canta é igual nos dois lugares em todas elas.
- As 25 novas entram com artista e tons vazios. Todas as músicas, novas e antigas, entram em Treino individual.
- As 45 linhas do Notion têm quem canta, então nenhuma das 25 novas entra sem cantor (conferido em 23/12/2026 na tabela preparada para a entrada).
- "Complicated" entra como Rock (correção de Manoela; no Notion está como Rock BR).
- As músicas do show de 07/11 que não estão no Notion continuam no banco, sem gênero.
- O show de 27/12 recebe as 45, na ordem da coluna "Ordem", em 5 blocos com o nome do gênero e sem pausas: Sertanejo (1 a 21), Rock (22 a 27), Rock BR (28 a 36), Rock (37 a 41) e Sertanejo (42 a 45).

## Quando está pronta
- Quando alguém cria uma música no banco, o app deve mostrá-la na listagem geral e em nenhum show.
- Quando alguém cria uma música, o app deve deixá-la sem tom original e sem tom do show. 🎵
- Quando alguém tenta salvar uma música nova sem marcar quem canta, o app não deve criar a música e deve mostrar "Escolha quem canta."
- Quando alguém desmarca o único cantor de uma música e salva, o app não deve salvar e deve manter o cantor que estava.
- Quando alguém tenta tirar da banda uma pessoa que canta sozinha 3 músicas, o app não deve tirar e deve dizer que são 3.
- Quando alguém coloca uma música do banco num show, o app deve mostrá-la na lista desse show com os mesmos dados do banco.
- Quando alguém muda o tom do show de uma música, o app deve mostrar a cifra no tom novo em todos os shows em que ela está. 🎵
- Quando alguém tira uma música de um show, o app deve mantê-la no banco e nos outros shows.
- Quando as músicas do Notion entram, o app deve ter 45 músicas no show de 27/12, na ordem do Notion, e o show de 07/11 igual ao de hoje.
- Quando as músicas do Notion entram, o app deve manter os tons das 20 músicas que já existiam. 🎵

## Situações especiais
- Música nova com o nome de uma que já existe: o app avisa antes de criar.
- Música sem tom, sem cifra ou sem letra: entra normalmente; a tela da música mostra o que falta, como hoje.
- Nenhuma pessoa cadastrada na banda: o app não salva a música e pede para cadastrar quem canta nos Ajustes.
- Colar cifra ou colar várias letras numa música antiga sem cantor: funciona; o cantor só é pedido ao salvar o formulário da música.

## O que fica de fora
- Tom ou cantor diferente por show.
- Manter o Notion e o app atualizados um pelo outro: o Notion entra uma vez só.

## Regras musicais
Conferido em 22/12/2026 pelo music-expert.

**O app não pode errar**
- A cifra de uma música aparece no mesmo tom em todos os shows — o tom do show agora é da música; se um show mostrasse a cifra em Fm e outro em Am, alguém tocaria no tom errado.
- Música sem tom original ou sem tom do show não é transposta — sem os dois tons não há conta a fazer; a cifra aparece como foi colada.
- Música nova entra sem tom, nunca com um tom de exemplo — um "G" que ninguém conferiu vira fato na tela e desloca a cifra inteira.
- Trazer as músicas do Notion não muda nenhum tom que já está no app — o Notion não tem tom; as 20 músicas que já existem mantêm os seus.

**O músico precisa**
- Ver na tabela, lado a lado, o tom original e o tom do show, para achar de relance as músicas que ainda estão sem tom antes do ensaio.

**Cálculos**
- Semitons entre tom original e tom do show: conta-se do original até o do show, pelo caminho mais curto. Exemplo: "Infiel", de Am para Fm, são −4 (Lá → Sol# → Sol → Fá# → Fá); os acordes Am, Dm, G e C viram Fm, Bbm, Eb e Ab. Premissas: o cálculo não muda nesta funcionalidade; é o que o app já faz hoje.

## O que cada tela precisa ter
A tela do banco fica no documento do modo organização. O mockup "Mockup Nota 6 - Show, Fase 1" ainda diz "show": nos textos, vale o documento.

### Formulário da música
- Mostra: o erro abaixo de "Quem canta" quando ninguém está marcado.
- Textos: "Escolha quem canta."; sem nenhuma pessoa cadastrada, "Cadastre quem canta nos Ajustes."; "Tirar do setlist"; "Tirada do setlist. Continua no banco." Os dois primeiros são opção recomendada, seguida em 23/12/2026; Manoela valida depois.

### Ajustes
- Textos: "<nome> canta sozinho(a) em <n> música(s). Escolha outro cantor para elas antes." (opção recomendada, seguida em 23/12/2026; Manoela valida depois).
