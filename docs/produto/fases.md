# Fases do Setlist App
Atualizado em 23/12/2026. Próximo show: 27/12/2026.

## Fase 1 — Vários shows e banco de músicas · Agora · até 27/12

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

## Depois
- Escrever a visão do app (`docs/produto/visao.md`).
