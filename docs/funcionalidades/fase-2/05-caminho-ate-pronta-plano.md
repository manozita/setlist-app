# Plano técnico: Caminho até Pronta
Planejamento: [05-caminho-ate-pronta.md](05-caminho-ate-pronta.md) · Entrega: 5 da Fase 2, junto com o plano 06 (T1 a T5) · Atualizado em 23/12/2026

Plano escrito com Manoela ausente: opção recomendada, seguida em 23/12/2026; Manoela valida depois.

## Resumo da solução
A regra entra em `pedidoDeSituacao`, a função sem tela por onde toda mudança de situação já passa: de `treino` para `pronta` ela devolve um bloqueio em vez de caminhos. A janela "Situação" mostra "Pronta" sem poder escolher enquanto a música está em Treino individual. O botão da situação sai de `#m-dados` e vai para a linha do artista.

## Tarefas
Lógica (developer):
- [x] T1 `pedidoDeSituacao(musica, pessoas, idMusica, nova)`: quando `nova` é `pronta` e `situacaoDe(musica)` é `treino`, devolve `{caminhos:{}, faltam:[], pergunta:'', bloqueio:'Pronta vem depois do Ensaio.'}`; nos outros casos devolve o de hoje, com `bloqueio:''`. `mudarSituacao` devolve `{bloqueio}` sem gravar quando houver — Onde: `index.html`, seção `situação` — Depende de: —
- [x] T2 Casos de regra de T1 e ajuste dos casos de hoje que passam de treino direto para pronta — Onde: seção `verificações` — Depende de: T1

Telas (frontend-developer):
- [x] T3 `modalSituacao`: com a música em `treino`, o botão "Pronta" ganha `aria-disabled="true"`, o desenho de desligado e, embaixo da fileira, o texto do bloqueio; tocar nele não grava (mostra o mesmo texto por `aviso`). Com a música em `ensaio` ou `pronta`, a janela é a de hoje — Onde: seção `situação`, CSS "SITUAÇÃO DE APRENDIZADO" — Depende de: T1
- [x] T4 Tela da música: `#m-artista` e a situação passam a dividir uma linha (o artista à esquerda, cortado com reticências; a situação à direita, com `rotuloCurtoDaSituacao`, classe `sit sit-<situação>` e altura de toque de `--toque` na área clicável). Sai o botão de `#m-dados`. No Palco (`noPalco`) e em bloco ou pausa a situação não é desenhada; sem artista, a linha tem só a situação. Conferir nas três formas de abrir a música (tela inteira, lado a lado, aberta por "Todas as músicas") — Onde: HTML de `#tela-musica`, `renderMusica`, CSS "TELA MÚSICA" — Depende de: —
- [x] T5 Conferência da regra na tabela: a célula "Situação" do Organizar já abre `modalSituacao`; conferir que não há outro caminho que grave `situacao` (procurar no arquivo por `/situacao`) — Onde: seção `modo organização` — Depende de: T1

## Verificações
- Regra → casos de regra: de `treino` para `pronta`: `caminhos` vazio e `bloqueio` preenchido; de `ensaio` para `pronta`: caminho `musicas/<id>/situacao: 'pronta'`, sem bloqueio nem pergunta; de `pronta` para `treino` e de `pronta` para `ensaio`: gravam, e nenhum caminho toca `treino/`; de `treino` para `ensaio` com alguém faltando: a pergunta de hoje; música sem `situacao` (conta como treino) para `pronta`: bloqueio.
- Janela (390 px e 1280 px) → roteiro: numa música de teste em Treino individual, "Pronta" aparece desligada com "Pronta vem depois do Ensaio."; tocar não muda nada; passar para Ensaio (confirmando quem falta); "Pronta" liga; tocar: a música fica Pronta e aparece no Palco; voltar para Treino individual: as marcações de treino continuam.
- Tela da música (390 px) → roteiro: a situação está na linha do artista; a fileira dos dados tem o tom, quem canta e os links, sem o botão; música sem artista; artista de 40 letras (cortado, situação inteira). Medir a altura do topo da tela da música antes e depois da entrega e anotar: tem de diminuir quando a fileira dos dados deixa de quebrar.
- Palco → roteiro: a situação não aparece.
- Dois aparelhos → roteiro: A com a janela aberta em Treino individual; B passa para Ensaio; em A o botão "Pronta" liga sozinho.
- Sem internet → roteiro: mudar a situação mostra o aviso de conexão.
  - Medido em 23/12/2026 (entrega 5), em 390 px, na mesma música sem artista do banco de mentira ("Caso Indefinido"): topo da tela da música (`.m-cabeca`) de 154 px para 137 px; a fileira dos dados de 84 px (duas linhas) para 38 px (uma); a letra começa em 280 px, e não mais em 297 px.
- Não precisa de verificação: as cores dos selos, que já existem.

## Dados e publicação
- Formato dos dados: não muda. Nenhuma música tem a situação trocada pela entrega.
- Depende de internet: só para gravar.
- Publicação: aparelho com a cópia antiga do app aberta ainda pula para Pronta até recarregar.

## Decisões deste plano
- **Rótulo curto da tabela na tela da música** (entrega 5, 23/12/2026): a situação na linha do artista usa `rotuloCurtoDaSituacao`, como o plano pede, e por isso mostra "Treino · 2 de 5", "Ensaio" e "Pronta", o mesmo texto da tabela do Organizar; o documento 05 dá "Treino 2/5" como exemplo. Por quê: é a mesma regra, e um terceiro formato do mesmo selo deixaria o app com dois textos para a mesma coisa. Pendente de validação (Manoela).
- **De Pronta para Ensaio continua com a pergunta de quem falta** (entrega 5): o plano pede que, fora de treino para pronta, `pedidoDeSituacao` devolva o de hoje, e hoje a passagem para Ensaio pergunta quando falta alguém, venha de onde vier. Pendente de validação (Manoela): voltar de Pronta para Ensaio talvez não devesse perguntar.
- **A situação na tela da música é um botão com a altura de `--toque`**, com margens negativas para a linha do artista não crescer por causa dele (26 px de altura), e um nome para leitor de tela "Situação: <selo da lista>" (por exemplo "Situação: Treino individual · 2 de 5").
- A regra fica só no app: o banco é aberto e não confere nada. É o mesmo limite das outras regras (cantor obrigatório, regras do setlist).
