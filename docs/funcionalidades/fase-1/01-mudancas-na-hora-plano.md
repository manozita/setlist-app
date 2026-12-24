# Plano técnico: Mudanças que todos veem na hora
Planejamento: [01-mudancas-na-hora.md](01-mudancas-na-hora.md) · Entrega: 1, dados no banco · Atualizado em 22/12/2026

## Resumo da solução
Os dados saem do bloco `estado-inicial` e vão para o Firebase Realtime Database, no formato descrito em [arquitetura.md](../../tecnico/arquitetura.md). O app abre uma conexão que recebe cada mudança na hora, grava só os campos alterados e guarda no aparelho a última árvore recebida, para abrir sem internet. As telas continuam lendo de um `estado` com o desenho de hoje, montado a partir da árvore.

## Antes de começar
- Manoela cria o projeto no Firebase e passa o endereço do banco.
- Manoela cola as regras do banco (leitura e escrita abertas em `setlistApp`, no banco `setlist-app-db`; feito em 23/12/2026). Conferido em 23/12/2026 na tela de regras, por Manoela: as regras não têm data de vencimento (`".read": true` e `".write": true` em `setlistApp`, sem `now <`), então o banco não expira; leitura e gravação seguem abertas a quem tiver o endereço até entrar o login (Fase 3).
- Leo e Daniel não têm alterações só no celular (Manoela, 22/12/2026).

## Tarefas
- [x] T1 Teste do banco: página solta, fora do app e sem gravar no repositório, que grava um campo com `fetch` e escuta com `EventSource`; aberta em dois aparelhos. Se falhar, parar e avisar o architect — Onde: fora do `index.html` — Depende de: endereço do banco
- [x] T2 Converter a versão 26 para o formato novo: função `converterV26` (músicas com os mesmos ids e `situacao` `treino`, show "Niver Jonas" com id e `data` 2026-11-07, 36 itens com `ordem` de 1 a 36, pessoas com `ordem`, e 16 gêneros com nome padrão: Sertanejo, Gospel, Samba, Pagode, MPB, Rap/Hip-hop, Funk, Forró, Pop, Rock, Rock BR, Música latina, Country, Eletrônica, K-pop e Trap — decisão de Manoela em 23/12/2026) e a inversa `voltarV26`, só para conferir — Onde: comando avulso na sessão, sem arquivo novo — Depende de: T1
- [x] T3 Gravar a árvore no banco, só se `setlistApp` estiver vazio, e conferir (ver Verificações) — Onde: comando avulso — Depende de: T2
- [x] T4 Seção nova `/* ===== banco ===== */`: endereço do banco numa constante, `aplicarEvento(arvore, tipo, caminho, dados)` para os avisos `put` e `patch`, `ouvirBanco()` com `EventSource`, `gravar(caminhos)` com `PATCH` — Onde: `index.html`, seção nova depois de `estado` — Depende de: T3
- [x] T5 `montarEstado(arvore, idShow)`: devolve `show`, `pessoas` (em ordem) e `itens` (em ordem, cada música com os campos do banco, `id` do item e `musicaId`; `cantores` como lista). Trocar `carregar`, `salvar` e `sujo` por isso — Onde: seção `estado` — Depende de: T4
- [x] T6 Cópia no aparelho: guardar a árvore em `setlist-app:v2` a cada aviso aplicado, com espera de 1 segundo entre gravações; ao abrir, desenhar primeiro a cópia e depois o que chegar do banco — Onde: seção `banco` — Depende de: T5
- [x] T7 Estado de conexão: `conectado` vira falso com `navigator.onLine` falso ou erro da conexão, e verdadeiro no próximo aviso recebido. `gravar` recusa sem conexão e avisa — Onde: seção `banco` — Depende de: T4
- [x] T8 Trocar cada alteração por `gravar` com só os campos que mudaram: `salvarForm` (comparar com os valores de quando o formulário abriu), `mover` (grava só `ordem`), `adicionar`, excluir, `modalColar`, `modalLetras`, `modalAjustes`. Em falha, o formulário continua aberto com o que foi digitado — Onde: seções `lista`, `formulário`, `modais`, `ações` — Depende de: T5, T7
- [x] T9 Música aberta por id, e não por posição: `atualIdx` vira `atualId`; uma atualização de fora redesenha a música sem voltar a rolagem ao topo, sem trocar de aba e sem mexer no formulário aberto. Se o item saiu da lista, a tela mantém a última cópia dele até o músico sair — Onde: seção `tela música` — Depende de: T5
- [x] T10 Modo palco: `noPalco` verdadeiro ao entrar pelo botão "▶ Palco" e falso em `fecharMusica`. No palco, os avisos atualizam a árvore recebida, mas não a tela; aparece o aviso com o botão de atualizar, que redesenha na mesma música — Onde: seção `tela música` — Depende de: T9
- [x] T11 Música nova sem tom: tirar o `G` de `adicionar` e tirar os exemplos `ex.: G` e `ex.: Am` dos campos de tom, que ficam sem exemplo — Onde: seções `ações` e `formulário` — Depende de: T8
- [x] T12 Tirar o que saiu: `#barra`, `gerarDocumento`, `publicar`, `atualizarBarra`, o bloco `estado-inicial` e o botão "Apagar os exemplos". Só depois de T3 conferida — Onde: HTML, CSS "BARRA DE PUBLICAÇÃO", seção `capacidade de publicar` — Depende de: T8
- [x] T13 Telas (frontend-developer): faixa "Sem conexão. Mostrando a última lista vista." na lista; aviso "A lista foi atualizada." com "Atualizar" no palco; avisos "Sem conexão. Conecte à internet para alterar." e "Suas alterações não puderam ser salvas. O que você digitou continua aqui." — Onde: HTML e CSS — Depende de: T7, T10
- [x] T14 Seção `/* ===== verificações ===== */` com os casos de regra deste plano — Onde: fim do script — Depende de: T5

## Verificações
- Tom do show muda num aparelho e aparece na lista do outro 🎵 → roteiro com dois aparelhos: A troca o tom de "Infiel" de Fm para Gm; em B, sem tocar em nada, a lista mostra "Am → Gm". Caso de regra que vale sempre: `aplicarEvento(arvore, 'patch', '/musicas/i05', {tomShow:'Gm'})` muda só `tomShow` e mantém `tomOriginal` "Am" e os outros campos.
- Música aberta no palco em outro aparelho 🎵 → roteiro: B entra por "▶ Palco" e vai até "Infiel"; A troca o tom; B continua vendo Fm e o aviso com "Atualizar". Caso de regra: com `noPalco` verdadeiro, um aviso não muda o `estado` da tela.
- Tocar em "Atualizar" → roteiro: B toca; a tela mostra Gm e continua em "Infiel".
- Música aberta fora do palco 🎵 → roteiro: B abre "Infiel" pela lista; A troca o tom; B vê Gm sozinho, na mesma música e na mesma aba. Caso de regra: `semitons` de Am para Fm dá −4 e Am, Dm, G, C viram Fm, Bbm, Eb, Ab; subir 12 semitons não muda a cifra.
- Primeira abertura depois da mudança → caso de regra: `voltarV26(converterV26(v26))` é igual à versão 26, campo a campo, menos `show.data`, que passa a ser 2026-11-07. Contagem no banco: 29 músicas, 1 show, 36 itens, 3 pessoas. Roteiro: a lista de "Niver Jonas" tem a mesma ordem, blocos, pausas, tons e notas da versão 26.
- Sem internet, abrir com a última lista → roteiro: abrir com internet, ligar o modo avião, recarregar. A lista aparece com a faixa de sem conexão. Se a página não abrir no modo avião, isso é limite do navegador e vira a decisão "arquivo de funcionamento sem internet" (ver Decisões).
- Alterar sem internet → roteiro: em modo avião, editar e salvar uma nota; aparece o aviso e nada muda. Caso de regra: `gravar` com `conectado` falso não chama `fetch`.
- Alteração que não consegue ser guardada → roteiro: trocar o endereço do banco por um inválido nas ferramentas do navegador, salvar o formulário; o aviso aparece e o formulário continua preenchido.
- Dois alteram a mesma música → roteiro com dois aparelhos: A muda o tom e B muda a nota da mesma música, com os formulários abertos ao mesmo tempo; ficam as duas alterações.
- Música aberta foi tirada da lista por outro → roteiro: B abre uma música; A exclui; B continua vendo até sair.
- Tela apagada ou app em segundo plano → roteiro: B deixa o app em segundo plano 1 minuto, A altera; ao voltar, B vê a alteração na lista.
- Dados salvos da versão anterior → roteiro: num aparelho com a chave `ordem-do-show:v1` gravada, abrir o app novo; ele mostra os dados do banco e a chave antiga continua lá.
- Não precisa de verificação: a remoção da barra de publicação (some com o HTML) e o "Copiar lista" dos Ajustes, que não muda.

## Dados e publicação
- Formato dos dados: muda para a árvore do Firebase. O bloco `estado-inicial` é convertido uma vez e depois sai do arquivo. O `localStorage` antigo de cada celular não é lido nem apagado; o que estiver só nele não vai para o banco. Uma cópia antiga do app ainda aberta continua mostrando a versão 26 até ser recarregada.
- Depende de internet: sim, para receber mudanças e para alterar. Sem ela, o app mostra a última árvore guardada no aparelho e não deixa alterar.
- Publicação: o arquivo novo sobe para o Vercel uma vez. Depois disso, mudar dados não exige publicar nada.

## Decisões deste plano
- Uma conexão só, na raiz `setlistApp`, em vez de uma por coleção: a árvore é pequena e o código fica mais simples.
- A conversão da versão 26 roda como comando avulso e não fica no app, porque só acontece uma vez.
- A versão 26 fica guardada em `index-v26.html`, na raiz, até o fim da Fase 1. Não é publicada.
- Abrir a página sem internet depende do navegador ter guardado o arquivo. Garantir isso exige um segundo arquivo (service worker): decisão de Manoela, só se o roteiro falhar.
- Textos que faltavam no planejamento. São sugestões do architect, a pedido de Manoela em 22/12/2026; ela pode trocar:
  - "Salvo neste aparelho." vira "Salvo."; "<n> letras coladas neste aparelho." vira "<n> letras coladas."
  - Primeira abertura sem internet e sem cópia guardada: "Sem conexão. Conecte à internet para abrir a lista."
  - Campos de tom: sem exemplo; campo vazio quer dizer sem tom.
