# Fases do Setlist App
Atualizado em 23/12/2026. Próximo show: 27/12/2026.

## Fase 1 — Vários shows e banco de músicas · Publicada em 23/12/2026 · revisão depois do show de 27/12

**Metas**
1. A banda monta o show de 27/12 sem perder o de 07/11 — Como saber se deu certo: no dia 27, o app abre a lista do dia 27 e a de 07/11 continua igual à de hoje.
2. Manoela organiza o repertório no app, sem precisar do Notion — Como saber se deu certo: ela cria uma música e define gênero e quem canta direto na tabela, e vê quantas músicas cada um tem no setlist.
3. O que um muda, todos veem na hora — Como saber se deu certo: uma alteração feita num aparelho aparece no outro sem ninguém publicar.

**Funcionalidades** (na ordem de construção)
- Banco de dados: shows, banco de músicas e alterações ficam guardados num banco de dados, em vez de dentro do arquivo do app, para todos verem as mudanças na hora.
- Shows por data: guardar cada show com a sua lista e trocar de um para o outro.
- Banco de músicas: listagem geral, de onde cada show escolhe as suas.
- Trazer as músicas da tabela do Notion para o banco e para o show de 27/12.
- Modo organização: tabela no computador, ocupando a largura toda da tela, com edição direto na célula (música, artista, gênero, quem canta, tom original, tom do show e situação).
- Contagem de músicas por pessoa, por setlist.
- No modo organização: arrastar músicas com um show escolhido, blocos e pausas na tabela, e Relevância (1, 2 ou 3) com cor, da mais forte à mais clara.
- Tabela do modo organização confortável também no celular.
- Coluna "em quais shows já tocou".
- Situação de aprendizado: Treino individual, Ensaio e Pronta, com cada integrante marcando o próprio treino e o app sabendo quem é cada um, sem senha. Detalhe em `docs/funcionalidades/fase-1/07-situacao-de-aprendizado.md`.
- Modos e menu: Palco (dia do show, só as prontas), Lista (ensaio) e Organizar (montar o repertório). Detalhe em `docs/funcionalidades/fase-1/06-modos-e-menu.md`.
- No computador, lista do show e música aberta lado a lado, à direita do menu lateral.
- Setlist no menu e todas as músicas (redesenho pedido por Manoela em 23/12/2026, com o mockup aprovado de antemão): o setlist é escolhido num seletor no menu, que substitui a tela "Setlists"; cada setlist diz quem participa e quais gêneros valem; "Organizar" passa a ser do setlist escolhido e "Todas as músicas" é o banco inteiro; "Escolher músicas", tirar com "Desfazer" e tom com nome ("Fm - Fá menor"). Em duas entregas, 8 e 9. Detalhe em `docs/funcionalidades/fase-1/08-setlist-no-menu-e-todas-as-musicas.md`. As opções recomendadas seguidas sem a resposta dela estão listadas no fim desse documento: pendente de validação (Manoela).

A revisão da fase (metas atingidas ou não, o que aprendemos) fica para depois do show de 27/12: pendente (Manoela).

## Fase 2 — Cifra no app · Próxima · sem data

Planejada em 23/12/2026 com Manoela ausente, a pedido dela ("planejamento da fase 2 com as funcionalidades necessárias. exemplo: importar/copiar cifra. eu preciso da cifra completa com as notas, no estilo cifraclub"). O que entra, o que fica de fora e a ordem são a opção recomendada, seguida em 23/12/2026; Manoela valida depois. A lista do que ela precisa validar está no fim deste arquivo.

**Metas**
1. A banda guarda no app a cifra completa de uma música copiando do site e colando, sem redigitar nada — Como saber se deu certo: com o site da cifra aberto, uma pessoa guarda a cifra de uma música em até 1 minuto (copiar, colar, conferir e usar), e o setlist de 27/12 passa a ter cifra em todas as músicas que a banda colou.
2. Quem toca lê a cifra no celular, no tom do show, sem rolar para o lado — Como saber se deu certo: no ensaio, uma música colada em outro tom abre com os acordes no tom do show, cada acorde em cima da sílaba certa, e nenhuma linha passa da largura da tela em 390 px.
3. O trabalho da banda não se perde nem entra errado — Como saber se deu certo: todo tom novo vem da lista com nome ("D - Ré", "Em - Mi menor"); e, apagando o banco de mentira num teste, o aparelho recupera a cópia do dia.

**Funcionalidades** (na ordem de construção; cada linha é uma entrega, a 5 junta duas)
1. Tom em lista com nome: o tom original e o tom do show são escolhidos numa lista fechada, com o nome ao lado; valor antigo que não é um tom fica marcado até alguém corrigir. Detalhe em `docs/funcionalidades/fase-2/01-tom-em-lista-com-nome.md`.
2. Colar cifra completa: colar a cifra inteira no formato do CifraClub e o app separar cabeçalho, acordes, letra e tablatura, ler o tom e o capotraste e guardar; fila "falta cifra" com o link da música ao lado; colar várias de uma vez. Detalhe em `docs/funcionalidades/fase-2/02-colar-cifra-completa.md`.
3. Leitura da cifra: cifra que quebra a linha junto com a letra, seções e partes de cada cantor destacadas, tablatura à parte e a aba (Letra ou Cifra) lembrada em cada aparelho. Detalhe em `docs/funcionalidades/fase-2/03-leitura-da-cifra.md`.
4. Cópia de segurança: cada aparelho guarda uma cópia por dia, avisa quando o banco chega vazio e deixa baixar e restaurar. Detalhe em `docs/funcionalidades/fase-2/04-copia-de-seguranca.md`.
5. Caminho até Pronta e acabamentos da Fase 1: a música só chega a Pronta passando pelo Ensaio e a situação sai da fileira extra da tela da música (`05-caminho-ate-pronta.md`); filtros da Lista recolhidos no celular, nome do setlist inteiro no menu e "Cancelar" que pergunta antes de descartar (`06-acabamentos-da-lista-e-do-formulario.md`).
6. Pedidos de Manoela de 23/12/2026, que entraram na fase com o ok dela (quatro funcionalidades, uma entrega):
   - Painel da música só ao tocar numa música: no computador, sem música aberta, a lista ocupa a largura toda; tocar numa música abre o lado dela com uma transição curta. `07-painel-da-musica-ao-tocar.md`.
   - Larguras arrastáveis: o menu e a divisa entre a lista e a música mudam de largura arrastando (ou pelo teclado), recolhem, e cada aparelho lembra a largura. `08-larguras-arrastaveis.md`.
   - Importar o PDF de cifra do Cifra Club em "Colar várias de uma vez" (vários PDFs de uma vez) e na janela de colar uma música; usa a pdf.js, única biblioteca do app, carregada só na hora de importar. `09-importar-pdf-de-cifra.md`.
   - Cifra com o visual do PDF do Cifra Club: títulos de parte entre colchetes, acordes em negrito laranja colados na letra, "Tom:" no alto. `10-cifra-com-visual-do-pdf.md`.

   Ordem de construção recomendada (opção recomendada, seguida em 23/12/2026; Manoela valida): 10, 09, 07 e 08. Por quê: a 10 muda o que a banda lê no celular e no Palco, e a 09 ajuda a pôr cifras no banco antes do show de 27/12; a 07 e a 08 valem só no computador, e a 08 depende da 07. A 10 e a 09 não mexem nas mesmas partes do app que a 07 e a 08. A tabela do Organizar mais estreita que a tela e os filtros apertados estão sendo corrigidos em outra sessão; a 08 só precisa que o Organizar continue começando depois do menu.
7. Parte B dos ajustes de Manoela de 23/12/2026 (entrega 7; decisões dela, três funcionalidades):
   - Importar cifras em lote: "Cifras" de "Todas as músicas" abre uma janela com vários PDFs e cifras coladas, uma linha por cifra com a situação e o seu "Salvar"; substitui a fila "Falta cifra" e "Colar várias de uma vez". `11-importar-cifras-em-lote.md`.
   - Adicionar música: botão no lugar da linha "Nova música", com janela de título e cantor obrigatórios, artista, tons, "Importar cifra" e letra. `12-adicionar-musica.md`.
   - Apagar música em "Todas as músicas", com confirmação. `13-apagar-musica.md`.

   Ordem de construção: 11, 12 e 13 (a 12 usa funções da 11).

**Fica de fora da Fase 2** (opção recomendada; Manoela valida)
- O app buscar a cifra sozinho pelo link. Motivos: a página de termos do Cifra Club (`cifraclub.com.br/aviso-legal.html`) não pôde ser lida nesta sessão, então a permissão é "não confirmado"; sites parecidos proíbem copiar e coletar o conteúdo (Vagalume, `vagalume.com.br/terms/`, pelo resumo de uma busca em 23/12/2026); e, se o site não liberar a leitura por outra página, a busca exigiria um servidor, que o projeto não tem (arquivo novo e decisão dela). Detalhe e fontes no documento 02.
- Login e banco fechado: decisão de Manoela para depois de 27/12.
- App garantido sem internet: precisaria de um arquivo novo ao lado do `index.html`, que é decisão dela (ver `docs/tecnico/arquitetura.md`, "Decisões").
- "Mover para o bloco…" no celular; redesenho da tela da música no ensaio e do formulário de editar (pedem mockup).
- Rolagem automática da cifra, capotraste sugerido pelo app e transposição de tablatura.

## Fase 3 — Pronto para a banda · Próxima · sem data

Planejada em 23/12/2026 com Manoela. Nada de tela é feito fora da conversa "[08] Front": os itens marcados com (front) vão para lá.

**Metas**
1. O app só abre para a banda e funciona no palco mesmo sem internet — Como saber se deu certo: quem não tem acesso não lê o banco; com o celular em modo avião, o setlist e as cifras abrem.
2. Tudo o que foi feito sem Manoela está validado e testado num ensaio — Como saber se deu certo: a lista "Para Manoela validar" deste arquivo fica vazia, e um ensaio inteiro é feito só com o app.
3. No show, cada pessoa chega rápido onde precisa, mesmo quem nunca usou o app — Como saber se deu certo: no ensaio, a pessoa vai do menu a qualquer bloco, ou às próprias pendências, com um toque; e alguém que nunca usou o app, depois do tutorial do primeiro acesso, abre o setlist e uma música no tom do show sem pedir ajuda.

**Funcionalidades** (na ordem recomendada)
1. Login e banco fechado só para a banda.
2. App sem internet e instalável no celular (precisa de um arquivo novo ao lado do `index.html`, decisão de Manoela).
3. Validar as pendências das Fases 1 e 2, numa conversa com o `interviewer`.
4. Teste em aparelho de verdade no ensaio: ler a cifra de longe, importar PDF no celular, baixar a cópia de segurança.
5. Arrumação: README e `arquitetura.md` desatualizados, apagar o `index-v26.html`, documentos que se contradizem.
6. (front) Índice dos blocos no menu lateral, com a contagem de músicas de cada um, para pular direto para um bloco.
7. (front) "Minhas pendências" no menu, com contador e um toque que leva até elas (o filtro já existe na Lista). Cada integrante passa a ser Cantor, Musicista ou os dois: quem é só cantor não tem pendência nem conta no treino das músicas em que não canta (decisão de Manoela em 23/12/2026).
8. Saiu da Fase 3 (ver "Fica de fora").
9. (front) Aba de ajuda: tutorial bem visual, com simulações da tela, para quem nunca mexeu no app (pedido de Manoela em 23/12/2026).
10. (front) Tutorial do primeiro acesso: na primeira vez que a pessoa entra com e-mail e senha, um passo a passo rápido e completo de como usar o app, que dá para pular (pedido de Manoela em 23/12/2026). Depende do login (item 1).
11. Organizar com Salvar e Cancelar: o Organizar vira um botão no alto da Lista e sai do menu; as mudanças ficam num rascunho no aparelho até "Salvar", com aviso se outra pessoa mudou o mesmo setlist; "Todas as músicas" continua gravando na hora (decisões de Manoela em 23/12/2026). Vem depois dos itens 6 e 7, que mexem no mesmo menu. `docs/funcionalidades/fase-3/11-organizar-com-salvar.md`.

**Fica de fora da Fase 3**
- Pedal de virar página: a banda não vai usar pedal com o navegador (decisão de Manoela em 23/12/2026). As setas ← → do teclado continuam trocando de música no computador.
- Duração de cada música, com o tempo total e o tempo restante no menu: depende de alguém cadastrar as durações (decisão de Manoela em 23/12/2026).
- Redesenho da tela da música e do formulário, "Mover para o bloco…" no celular e os itens que pedem mockup.
- Buscar a cifra pelo link.

## Depois
- Duração das músicas, com o tempo total e o tempo restante do setlist.
- Buscar a cifra pelo link, se os termos do site permitirem e Manoela aceitar um servidor.
- "Mover para o bloco…" no celular; redesenho da tela da música no ensaio e do formulário, com mockup.

## Para Manoela validar (Fase 2, planejada sem ela em 23/12/2026)
- O recorte da Fase 2: as cinco entregas acima, nessa ordem, e o que ficou de fora.
- Publicar a Fase 2 antes do show de 27/12 sem passar por um ensaio: a regra do projeto é não estrear novidade no palco. Ela autorizou a publicação por fase; se não houver ensaio antes do dia 27, ela decide se a Fase 2 fica no ar ou se o merge é desfeito até depois do show.
- Todos os textos novos que o músico vê, listados em cada documento da pasta `docs/funcionalidades/fase-2/`.
- As cifras coladas ficam num banco aberto, que qualquer pessoa com o endereço consegue ler. Letra e cifra são obras com direito autoral (Lei 9.610/98); a lei fala em cópia de "pequenos trechos" para uso privado (art. 46, II, pelo resumo de uma busca em 23/12/2026; texto oficial em `planalto.gov.br/ccivil_03/leis/l9610.htm`, não lido nesta sessão). Guardar a cifra inteira é decisão e risco dela; fechar o banco com login reduz a exposição.
- As dúvidas em aberto no fim de cada documento da Fase 2.
- Entrega 6 (planejada em 23/12/2026 com ela ausente): a ordem 10, 09, 07, 08; como a pdf.js entra (carregada do jsDelivr na hora de importar, versão travada e conferida, plano 09); a cor nova dos acordes (plano 10); os limites de largura (plano 08).
