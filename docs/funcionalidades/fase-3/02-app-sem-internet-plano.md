# Plano técnico: App sem internet e instalável no celular
Planejamento: [02-app-sem-internet.md](02-app-sem-internet.md) · Entrega: Fase 3 · Sem internet (02) · Atualizado em 24/12/2026

Plano escrito em 24/12/2026 pela sessão "[10] Execução da Fase 3", com a regra de Manoela para esta execução: seguir sempre a opção recomendada. As escolhas marcadas "(escolhida pela recomendação)" ficam pendentes de validação (Manoela). Planejado junto com o plano do login (01): o service worker guarda só os arquivos do app, nunca o repertório, então "Sair" e acesso tirado não têm nada dele a apagar.

Nesta execução entram só as tarefas sem tela (T1 a T6 e T9). As telas (T7) esperam a decisão de Manoela sobre onde as telas da Fase 3 são feitas; os ícones (T8) esperam o desenho dela, na conversa "[08] Front".

## Resumo da solução
Um service worker (programa que o navegador guarda e que responde pelo app quando não há rede), no arquivo `sw.js`, guarda o `index.html`, o manifesto e as fontes. Ao abrir, ele entrega a cópia guardada na hora e, em segundo plano, busca o `index.html` na rede; se veio diferente, guarda a versão nova para a próxima abertura e avisa a página, que marca `versaoNova` (o aviso "Versão nova do app." é tela, T7). O repertório continua onde está hoje: no `localStorage`, pelo espelho. O manifesto (`manifest.webmanifest`, arquivo com o nome e os ícones do app) deixa instalar na tela inicial, com o nome "Setlist".

## Arquivos novos (decisão de Manoela, 23/12/2026: aprovados só os que esta funcionalidade precisar)
- `sw.js`: o service worker. Precisa ser um arquivo da mesma origem: não pode ser registrado a partir de um texto dentro da página (`developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register`, lida em 24/12/2026).
- `manifest.webmanifest`: nome, cores, endereço de abertura e ícones.
- `icone-192.png` e `icone-512.png` (T8, esperando o desenho): o Chrome do Android só oferece instalar com um ícone de 192 e um de 512 declarados (`web.dev/articles/install-criteria`); o iPhone usa o `apple-touch-icon` do HTML quando existe (`webkit.org/blog/12445/`), que aponta para o de 192.
- Nenhum outro arquivo. As regras do banco e a configuração do Vercel continuam fora do repositório.

## Tarefas
- [x] T1 `sw.js`: cache `setlist-app-v1` (o número só muda quando o próprio `sw.js` mudar). `install`: guarda `./` e `manifest.webmanifest`, `skipWaiting()`. `activate`: apaga caches de outro nome, `clients.claim()`. `fetch`, só `GET`:
  - navegação (`request.mode==='navigate'`) e `./`/`index.html` da mesma origem: responde com a cópia guardada de `./` (sem olhar a busca da URL) ou, sem cópia, com a rede; em segundo plano (`event.waitUntil`), busca `./` com `cache:'no-cache'`, e, se `ok` e o texto for diferente do guardado, guarda (`cache.put` com `clone`) e manda `{tipo:'versao-nova'}` a todas as janelas (`clients.matchAll`); a primeira cópia não gera aviso;
  - `manifest.webmanifest` e ícones da mesma origem: o guardado primeiro, depois a rede;
  - fontes (`fonts.googleapis.com` e `fonts.gstatic.com`): cache `setlist-fontes`, o guardado primeiro, guardando a resposta da rede na primeira vez (a folha de estilo vem sem leitura de conteúdo, "opaca", e é guardada assim mesmo; é o que faz a letra e a cifra abrirem sem rede com a fonte de largura fixa do app);
  - todo o resto (banco, login, pdf.js): não intercepta, vai direto para a rede, como hoje.
  Comentários em português, no estilo do `index.html` (`var`, `function`). — Onde: `sw.js` (novo) — Depende de: —
- [x] T2 Manifesto: `manifest.webmanifest` com `name` e `short_name` "Setlist", `start_url` e `scope` `./`, `display` `standalone`, `background_color` e `theme_color` com os valores de `--papel` e `--tinta` do `:root`, e `icons` vazio até a T8. No `<head>`: `<link rel="manifest" href="manifest.webmanifest">` e `<meta name="theme-color">`. Tirar o `<title>` repetido do `<head>` (há dois, linhas 6 e 10). — Onde: `manifest.webmanifest` (novo), `<head>` do `index.html` — Depende de: —
- [x] T3 Registro e aviso de versão: no fim do script, `registrarServiceWorker()` registra `sw.js` só em `https:` ou `localhost` (no `file:` não existe) e ouve `navigator.serviceWorker` `message`: `{tipo:'versao-nova'}` → `versaoNova=true` e chama `pintarVersaoNova()`, que por enquanto não desenha nada (ponto de ligação da T7). `deveAvisarVersao({versaoNova, palco, janela, editando})` → só fora do Palco, sem janela aberta e sem formulário aberto. — Onde: seção nova `/* ===== sem internet e instalar ===== */` depois de `banco` (ou depois de `entrada`, se o login já estiver) — Depende de: T1
- [x] T4 Voltar ao mesmo lugar: `guardarLugar()` guarda no `sessionStorage` (memória que dura só esta aba), chave `setlist-app:v2:lugar`, `{show, item, aba}` (o setlist aberto, o id do item da música aberta e a aba); `atualizarApp()` guarda e recarrega (`location.reload()`); na abertura, `lugarParaVoltar()` lê, apaga a chave e, quando a árvore tem o setlist e o item, abre no mesmo setlist e na mesma música. Sem nada guardado, abre como hoje. — Onde: seção `sem internet e instalar` e fim do script — Depende de: T3
- [x] T5 Wi-Fi que conecta mas não navega: `silencioDemais(agora, ultimoAviso, abertaEm, respondeuEm)` → verdadeiro quando, com a tela à vista: antes de o banco responder (evento `open` do EventSource, guardado em `respondeuEm`), passaram 15 s desde a abertura da conexão; depois do `open`, 60 s sem o primeiro aviso (num Wi-Fi lento a lista inteira demora, e reabrir a faria recomeçar); depois do primeiro aviso desta conexão, 45 s sem nenhum aviso (o banco manda um sinal a cada 30 s). Decisão do architect em 24/12/2026, escolhida pela recomendação (pendente de validação: Manoela), no lugar de "15 s sem o primeiro aviso". Um relógio de 15 s confere e chama `perderConexao()` e `ouvirBanco()`, só quando não há nova tentativa já marcada (`tReabrir`, a espera crescente do login): `conexaoEmSilencio()`. Assim a faixa de sem conexão aparece mesmo com o celular dizendo "conectado" (`developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine`). — Onde: seção `banco` — Depende de: —
- [x] T6 Regras para as telas da T7, sem tela: `textoDaFaixa(quandoMs)` → "Sem conexão. Lista recebida em <dd/mm>, <hh:mm>." com a hora do espelho (`quandoDoEspelho()`), ou "Sem conexão. Mostrando a última lista vista." quando a hora não é conhecida; `estaInstalado()` → `matchMedia('(display-mode: standalone)')` **ou** `(display-mode: fullscreen)` **ou** `navigator.standalone===true` (no iPhone o primeiro dá falso no app instalado, bug WebKit 264218, segundo `developer.mozilla.org/en-US/docs/Web/CSS/@media/display-mode`); `qualCelular(userAgent, toques)` → `'iphone' | 'android' | 'outro'` (iPad que se diz Mac conta como iPhone quando tem toque); guardar o evento `beforeinstallprompt` em `pedidoDeInstalar` (e `preventDefault()`), para o botão "Instalar" da T7. — Onde: seção `sem internet e instalar` — Depende de: —
- [ ] T7 (tela, esperando a decisão de Manoela) A faixa da Lista com a hora (`textoDaFaixa`); o sinal "Sem conexão" pequeno e fixo no Palco; o aviso "Versão nova do app." com "Atualizar" (`atualizarApp`); a seção "Instalar no celular" em Ajustes (textos do documento 02; o passo do iPhone pode citar o caminho da página da Apple em português: Compartilhar → "Adicionar à Tela de Início" → "Abrir como App da Web" → "Adicionar", `support.apple.com/pt-br/guide/iphone/iphea86e5236/ios`, lida em 24/12/2026).
- [ ] T8 (esperando o desenho do ícone, Manoela no "[08] Front") `icone-192.png` e `icone-512.png`, declarados no manifesto, e `<link rel="apple-touch-icon" href="icone-192.png">`.
- [x] T9 Documentos: `docs/tecnico/arquitetura.md` (mapa do repositório com os arquivos novos; o que o service worker guarda; a decisão "App sem internet por service worker", no lugar de "App garantido sem internet fica fora da Fase 2"). — Depende de: T1 a T6

## Verificações
- Casos de regra (`setlistVerificar()`):
  - `textoDaFaixa(0)` → "Sem conexão. Mostrando a última lista vista."; com a hora de 23/12 às 14:32 (hora local) → "Sem conexão. Lista recebida em 23/12, 14:32."
  - `deveAvisarVersao` com Palco → falso; com janela aberta → falso; na Lista sem nada aberto e `versaoNova` → verdadeiro; sem `versaoNova` → falso.
  - `silencioDemais`: aberto há 20 s sem resposta do banco → verdadeiro; aberto há 10 s → falso; respondeu há 50 s sem aviso → falso; respondeu há 70 s sem aviso → verdadeiro; último aviso há 50 s → verdadeiro; há 30 s → falso; aviso só da conexão anterior e a nova aberta há 10 s → falso.
  - `conexaoEmSilencio`: com `tReabrir` marcado → falso.
  - `qualCelular('...iPhone...', 5)` → `'iphone'`; `'...Macintosh...'` com 5 toques → `'iphone'`; com 0 → `'outro'`; `'...Android...'` → `'android'`.
  - `lugarParaVoltar` com `{show:'S', item:'i2', aba:'cifra'}` guardado → devolve e apaga; sem nada → `null`.
- Roteiros no navegador, com um servidor local (`python3 -m http.server`), porque o service worker não funciona em `file:`:
  1. Abrir `http://localhost:<porta>/`, esperar o service worker ativo (`navigator.serviceWorker.controller` não nulo depois de recarregar). Parar o servidor e recarregar: o app abre com o espelho do aparelho e a fonte de largura fixa na cifra.
  2. Com o servidor parado, abrir uma música (letra, cifra no tom do show, notas) e trocar de setlist: tudo como com rede. 🎵
  3. Mudar uma linha do `index.html` e subir o servidor de novo: recarregar uma vez mostra ainda a versão antiga e `versaoNova` fica verdadeiro; a próxima abertura mostra a nova.
  4. `atualizarApp()` com um setlist e uma música abertos: reabre no mesmo setlist e na mesma música, na mesma aba.
  5. Os pedidos ao banco e ao login não passam pelo service worker (aba de rede: sem "ServiceWorker" neles).
  6. Abrir com dados salvos da versão anterior (espelho e cópias no `localStorage`): continuam lá depois do primeiro registro do service worker e depois de uma versão nova.
- Depois do merge (Manoela ou alguém da banda, em aparelho de verdade, item 4 da Fase 3): modo avião abrindo pelo endereço e pelo ícone; Wi-Fi sem internet mostrando a faixa.
- Não precisa de verificação: o que o navegador garante (procurar `sw.js` novo a cada abertura sem olhar o cache, `web.dev/articles/service-worker-lifecycle`).

## Dados e publicação
- Formato dos dados: não muda. Nada novo no `localStorage`; no `sessionStorage`, `setlist-app:v2:lugar`, que some ao abrir.
- Depende de internet: só a primeira abertura (para guardar o app) e a busca da versão nova. Sem internet, abre o que está guardado.
- Publicação: o Vercel publica só quando o `index.html` muda na `main` (opção "Ignored Build Step" do painel, `arquitetura.md`). Esta entrega muda o `index.html`, então os arquivos novos sobem juntos. Uma mudança futura só no `sw.js` ou no manifesto não publica sozinha: incluir `sw.js` e `manifest.webmanifest` no "Ignored Build Step" é passo de Manoela no painel do Vercel (pendente de validação: Manoela).
- Como o Vercel serve arquivos estáticos com `cache-control: public, max-age=0, must-revalidate` (`vercel.com/docs/caching/cache-control-headers`), a busca da versão nova sempre confere com o servidor. O tipo com que o Vercel serve o `.webmanifest` não foi confirmado: conferir depois de publicado (`curl -I`).
- Primeira abertura depois do merge: quem abre com internet passa a ter o app guardado; até lá, vale o que vale hoje.

## Decisões deste plano
- Service worker com "entrega o guardado e atualiza por trás" para o `index.html`, comparando o texto da página (escolhida pela recomendação): a versão nova nunca troca o que está na tela e entra na abertura seguinte, como pede o documento 02. Alternativa descartada: buscar na rede primeiro, que deixa a abertura lenta num Wi-Fi ruim e pode travar até o tempo de espera.
- Fontes guardadas pelo service worker (escolhida pela recomendação): sem elas, a cifra sem rede abre com outra fonte de largura fixa do aparelho.
- Manifesto sem ícones até o desenho de Manoela: o app já abre sem internet; a instalação no Android e o ícone na tela inicial esperam a T8.
