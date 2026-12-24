# Plano técnico: Login e banco fechado só para a banda
Planejamento: [01-login-e-banco-fechado.md](01-login-e-banco-fechado.md) · Entrega: Fase 3 · Login (01) · Atualizado em 24/12/2026

> Desfeito em 24/12/2026, por decisão de Manoela: o app voltou ao banco aberto e ao "Quem é você?" em cada aparelho. Ver [12-tirar-o-login-plano.md](12-tirar-o-login-plano.md).

Plano escrito em 24/12/2026 pela sessão "[10] Execução da Fase 3", com a regra de Manoela para esta execução: seguir sempre a opção recomendada. As escolhas marcadas "(escolhida pela recomendação)" ficam pendentes de validação (Manoela). Planejado junto com o documento 02 (app sem internet): nada aqui impede a página guardada de abrir sem rede.

## Resumo da solução
O app entra pelo Firebase Authentication (serviço de login do Google, no mesmo projeto do banco) chamando os endereços REST dele com `fetch`, sem o SDK (biblioteca oficial do Firebase). A entrada fica guardada no aparelho (`setlist-app:v2:entrada`): o token de renovação não vence por tempo, então o app nunca pede a senha de novo por tempo passado e abre sem internet com o repertório guardado. Cada pedido ao banco leva o token da pessoa (`?auth=`). Quem é da banda fica num ramo novo do banco, `acesso/<uid>`, fora de `setlistApp`, e as regras do banco (Security Rules) só deixam ler e gravar quem tem `acesso/<uid>/ativo` verdadeiro. "Quem é você?" sai: a pessoa vem de `acesso/<uid>/pessoa`.

## Escolha: como fazer o login
**Por que importa:** é a única parte da Fase 3 que podia pedir biblioteca nova, e biblioteca é decisão de Manoela.

| Opção | O que é | Prós | Contras | Custo |
|---|---|---|---|---|
| REST do Firebase Auth, sem biblioteca (escolhida pela recomendação) | o app chama com `fetch` os endereços `accounts:signInWithPassword`, `accounts:signUp`, `accounts:sendOobCode` e `securetoken.googleapis.com/v1/token` | segue a regra "sem biblioteca"; é o mesmo jeito do banco (REST); nada a baixar no palco | o app cuida sozinho de renovar o token a cada hora (umas 40 linhas) | grátis no plano Spark |
| SDK do Firebase (`firebase/auth`) | biblioteca oficial, carregada de um site de fora | renova o token sozinha | biblioteca nova (decisão de Manoela); mais de 100 KB; precisa estar guardada para abrir sem internet | grátis |
| Servidor próprio (função do Vercel) | um programa no meio faz o login | esconde a chave | arquivo novo, servidor, e o plano Hobby do Vercel é só para uso pessoal | grátis/limitado |

Fontes (lidas em 24/12/2026): `firebase.google.com/docs/reference/rest/auth`, `firebase.google.com/docs/auth/admin/manage-sessions` (o token de acesso dura 1 hora; o de renovação só vence se a conta for apagada, desativada ou trocar senha ou e-mail), `firebase.google.com/docs/database/rest/auth` (`?auth=<token>`, também no streaming), `firebase.google.com/docs/reference/rest/database` (eventos `auth_revoked` e `cancel`), `firebase.google.com/docs/database/security/core-syntax` (permissão dada no nó pai não pode ser tirada no filho), `docs.cloud.google.com/identity-platform/docs/admin/email-enumeration-protection` (projetos novos respondem `INVALID_LOGIN_CREDENTIALS` e `signUp` continua com `EMAIL_EXISTS`), `firebase.google.com/docs/auth/limits` (150 e-mails de redefinição por dia no plano grátis).

## Formato dos dados
```
acesso/<uid>            { pessoa: "<id da pessoa>", email: "<e-mail>", ativo: true,
                          liberadoEm: <ms>, liberadoPor: "<id da pessoa>", entrouEm: <ms> }   (entrouEm só depois da 1ª entrada)
setlistApp/pessoas/<id> { ..., tipos: { cantor: true, musicista: true } }                   (tipos: plano 07; opcional)
```
- `acesso` fica na raiz, ao lado de `setlistApp`, por dois motivos: a regra que impede tirar o próprio acesso só funciona fora de um nó com permissão de gravação inteira (permissão em cascata); e restaurar uma cópia (que troca ramos inteiros de `setlistApp`) não mexe em quem tem acesso.
- Tirar o acesso grava `ativo: false` e guarda o registro: liberar o mesmo e-mail de novo reaproveita a conta (o Firebase responde `EMAIL_EXISTS` e o app acha o `uid` pelo e-mail em `acesso`).
- Os e-mails ficam só no banco fechado, nunca no repositório.
- Entrada guardada no aparelho, chave `setlist-app:v2:entrada`: `{uid, email, pessoa, token, renovacao, venceEm}`.

## Regras do banco (Manoela cola no console)
```json
{
  "rules": {
    "setlistApp": {
      ".read": "auth != null && root.child('acesso').child(auth.uid).child('ativo').val() === true",
      ".write": "auth != null && root.child('acesso').child(auth.uid).child('ativo').val() === true"
    },
    "acesso": {
      ".read": "auth != null && root.child('acesso').child(auth.uid).child('ativo').val() === true",
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid !== $uid && newData.exists() && root.child('acesso').child(auth.uid).child('ativo').val() === true",
        ".validate": "newData.hasChildren(['pessoa', 'email', 'ativo'])",
        "entrouEm": {
          ".write": "auth != null && auth.uid === $uid && root.child('acesso').child(auth.uid).child('ativo').val() === true"
        }
      }
    }
  }
}
```
- Cada pessoa lê o próprio registro mesmo sem acesso: é assim que o app descobre que o acesso foi tirado.
- Ninguém apaga o registro de outro (`newData.exists()`): tirar o acesso grava `ativo: false` e guarda o registro, e liberar o mesmo e-mail de novo continua funcionando. O `.validate` não impediria, porque é ignorado quando o dado novo é vazio (`firebase.google.com/docs/database/security/rules-conditions`).
- Ninguém grava o próprio registro, só o `entrouEm` dele: ninguém se tira (nem se devolve) o acesso.
- "Ninguém marca o treino de outro" fica no app, e não nas regras: com a permissão em cascata, fechar `treino/<pessoa>` exigiria abrir cada ramo separado e quebraria "Restaurar para todos", que grava `musicas` inteiro (escolhida pela recomendação). O app só grava o treino de `quemSou()`, que vem da conta.

### Regras da estreia (antes do merge, enquanto a versão antiga ainda pode estar aberta em algum celular)
Iguais às de cima no ramo `acesso`, com `setlistApp` ainda aberto. Sem elas, o app com login não lê `acesso/<uid>` e ninguém entra (T14).
```json
{
  "rules": {
    "setlistApp": { ".read": true, ".write": true },
    "acesso": {
      ".read": "auth != null && root.child('acesso').child(auth.uid).child('ativo').val() === true",
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid !== $uid && newData.exists() && root.child('acesso').child(auth.uid).child('ativo').val() === true",
        ".validate": "newData.hasChildren(['pessoa', 'email', 'ativo'])",
        "entrouEm": {
          ".write": "auth != null && auth.uid === $uid && root.child('acesso').child(auth.uid).child('ativo').val() === true"
        }
      }
    }
  }
}
```
- Conferir no simulador de regras do console antes de publicar:
  - ler `acesso/<uid de Manoela>` com o uid dela → permitido; com outro uid → recusado; ler `setlistApp` sem `auth` → permitido;
  - gravar `acesso/<uid dela>/ativo` com o uid dela → recusado; gravar `acesso/<uid dela>/entrouEm` com o uid dela → permitido;
  - uma atualização em `/` com os dois caminhos de "Liberar" (`acesso/<uid novo>` com `pessoa`, `email` e `ativo`, e `setlistApp/pessoas/<id>`) com o uid dela → permitido (confirma que as regras são conferidas caminho a caminho);
  - não usar "tirar o acesso de um uid sem registro" como teste: o `.validate` recusa porque o registro não tem `pessoa` nem `email`, e não por permissão.

## Tarefas
- [x] T1 Entrada, sem tela: `CHAVE_API` (a chave da web do projeto; vazia até Manoela passar), `pedirAuth(acao, corpo)` (POST em `identitytoolkit.googleapis.com/v1/accounts:<acao>?key=`), `entrar(email, senha)` (signInWithPassword → lê `acesso/<uid>` com o token → só guarda a entrada se `ativo`), `renovarToken()` (POST `securetoken.googleapis.com/v1/token`, corpo `grant_type=refresh_token&refresh_token=…`, resposta em `id_token`/`refresh_token`/`expires_in`), `tokenAtual()` (promessa com o token; renova quando faltam menos de 5 minutos), `lerEntrada`/`guardarEntrada`, `erroDeEntrar(codigo)` → texto. — Onde: seção nova `/* ===== entrada ===== */` depois de `banco` — Depende de: —
- [x] T2 Banco com token: `ouvirBanco` abre `setlistApp.json?auth=<token>`; `gravar`, `gravarSeNaoExiste` (e com eles `restaurar`) esperam `tokenAtual()` e mandam `?auth=`. `auth_revoked` → renova e reabre; `cancel` → `conferirAcesso()`. `conferirAcesso` renova o token e lê `acesso/<uid>`: sem registro ou `ativo` falso → `apagarDoAparelho()` e tela Entrar; renovação recusada (`TOKEN_EXPIRED`, `USER_DISABLED`, `USER_NOT_FOUND`, `INVALID_REFRESH_TOKEN`) → `entradaNaoConfirmada=true` (faixa); falha de rede → `perderConexao()`, como hoje. A decisão fica numa função pura, `oQueFazerNaRecusa(resposta)` → `'apagar' | 'entrar-de-novo' | 'sem-conexao'`. — Onde: seções `banco` e `entrada` — Depende de: T1
- [x] T3 Sair e acesso tirado: `chavesDoRepertorio()` devolve o espelho (`CHAVE2`), a hora do espelho, todas as cópias de segurança (`PREFIXO_COPIA…`), a entrada e a chave antiga `:quem`; `apagarDoAparelho()` apaga essas chaves, fecha o `EventSource`, zera `arvore` e mostra a tela Entrar. Preferências (aba, tamanho da letra, larguras, menu) ficam. "Sair" apaga também as cópias de segurança do aparelho (escolhida pela recomendação). — Onde: seção `entrada` — Depende de: T1
- [x] T4 Abertura: o fim do script passa a decidir por `comoAbrir(entrada, temEspelho, online)` → `'app' | 'entrar' | 'espelho-so-ler'`. Com entrada: abre com o espelho e `ouvirBanco()` (sem internet, abre com o espelho, como hoje). Sem entrada: tela Entrar; exceção da estreia, sem entrada, com espelho e sem internet (`navigator.onLine===false`): mostra o espelho só para ler, com a faixa "Entre de novo para ver as mudanças.", e vai para a tela Entrar quando a rede voltar (escolhida pela recomendação); se a rede voltar com o Palco, uma música ou uma janela na frente, a saída espera a Lista voltar à frente (`podeTirarDaTela`; decisão do architect na revisão, escolhida pela recomendação). Depois de entrar: grava `acesso/<uid>/entrouEm` se ainda não houver. — Onde: fim do script e seção `entrada` — Depende de: T2, T3
- [x] T5 Quem é a pessoa: `quemSou()` passa a devolver `entrada.pessoa` (se a pessoa ainda existe em `estado.pessoas`). Saem `modalQuem`, `devePerguntarQuem`, `perguntarQuemNaPrimeiraVez`, `guardarQuem`, `pintarQuem`, `perguntouQuem` e a leitura de `CHAVE_QUEM`; quem chamava `modalQuem` (marcar treino, filtro "Minhas pendências" na Lista e no Organizar, janela de situação) trata a pessoa ausente (conta cujo nome foi tirado de Ajustes) com o aviso "Seu nome não está mais na banda. Peça a alguém da banda para liberar você de novo." As verificações de `devePerguntarQuem` e de `modalQuem` saem junto. — Onde: seções `situação`, `lista`, `modo organização`, `modais`, `verificações` — Depende de: T1
- [x] T6 Acesso, sem tela: `lerAcessos()` (GET `acesso.json?auth=`, só quando "Quem tem acesso" abre), `situacaoDoAcesso(registro)` → `'com-acesso' | 'esperando' | 'sem-email'` (sem registro ativo = sem e-mail; ativo sem `entrouEm` = esperando), `liberar(email, idPessoaOuNome)`: `signUp` com senha sorteada de 32 letras (`crypto.getRandomValues`), descartando os tokens da conta nova; `EMAIL_EXISTS` → procura o e-mail em `acesso`: ativo → "Este e-mail já está liberado."; inativo → reativa o mesmo `uid`; sem registro → "Não deu para liberar este e-mail." (a conta existe fora da banda e só o console resolve), a não ser que este app a tenha criado agora e não conseguido gravar (`contasSemRegistro`). Depois, `caminhosDeLiberar(...)` (um PATCH na raiz do banco, tentado até 3 vezes na hora por `gravarAcessoComTentativas`, porque a conta já foi criada, com `acesso/<uid>` e, para nome novo, `setlistApp/pessoas/<id>` com a primeira cor da paleta de Ajustes que ninguém usa — escolhida pela recomendação) e `sendOobCode` `PASSWORD_RESET` com o cabeçalho `X-Firebase-Locale: pt-BR`. `mandarEmailDeNovo(email)`, `caminhosDeTirarAcesso(uid)` → `{"acesso/<uid>/ativo": false}`, `podeTirarAcesso(uid, meuUid)`. Um e-mail por integrante: "Liberar pessoa" só oferece quem está sem e-mail, mais "Integrante novo". — Onde: seção `entrada` — Depende de: T2
- [x] T7 Tela Entrar (frontend): `#tela-entrar`, fora do resto do app (o `body` ganha `sem-entrada`, que esconde menu, lista e tela da música), com o nome do app, "E-mail", "Senha", "Entrar" e "Esqueci a senha". Erros pelo `erroDeEntrar`. "Esqueci a senha" com o e-mail preenchido → `sendOobCode` e sempre "Mandamos um e-mail para <e-mail> para criar uma senha nova." (o banco não diz se o e-mail existe). Sem internet: "Sem conexão. Para entrar pela primeira vez, conecte à internet." — Onde: HTML depois de `#toast`, CSS perto dos modais, seção `entrada` — Depende de: T4
- [x] T8 Ajustes e "Quem tem acesso" (frontend): no lugar de "Quem é você?", "Você entrou como <nome> (<e-mail>)", "Quem tem acesso" e "Sair" (confirmação "Sair deste aparelho? O repertório guardado nele será apagado. Para voltar, entre de novo com e-mail e senha."). Janela "Quem tem acesso" (`abrirModal`): cada integrante com o e-mail e a situação ("Esperando criar a senha", "Sem e-mail"), "Mandar o e-mail de novo", "Tirar acesso" (menos no próprio nome; confirmação "Tirar o acesso de <nome>? <nome> deixa de abrir o app em todos os aparelhos.") e "Liberar pessoa" (e-mail e "Nome na banda": lista dos sem e-mail mais "Integrante novo"). Não abre no Palco. Sem internet, a janela avisa `TXT_SEM_CONEXAO`. — Onde: seção `modais` — Depende de: T6
- [x] T9 Faixa "Entre de novo para ver as mudanças." na Lista quando `entradaNaoConfirmada` e há conexão; tocar abre a tela Entrar (sem apagar nada). Sem conexão vale a faixa de sem conexão. Nunca no Palco nem por cima da música. — Onde: HTML da lista (ao lado de `#faixa-conexao`), seção `entrada` — Depende de: T2
- [ ] T10 (saiu desta entrega: o passo virou o primeiro passo do tutorial, plano 10, num PR sobre o plano 07) Passo "Você canta, toca ou os dois?" no primeiro acesso: depois de entrar, se a pessoa da conta não tem `tipos`, abre a janela com os marcadores "Cantor" e "Musicista" (`.marcador`, `aria-pressed`) e "Próximo", que só segue com um marcado e grava `pessoas/<id>/tipos` (só as chaves verdadeiras, formato do plano 07). Sem "Pular". Só com a Lista na frente (`listaNaFrente()`). O tutorial (plano 10) vai reaproveitar esta janela como primeiro passo. — Onde: seção `entrada` — Depende de: T4
- [x] T12 Perceber o acesso tirado antes de as regras fecharem: com as regras abertas, o `cancel` nunca chega. A cada conexão aberta (evento `open` do `EventSource`: a primeira e as que o navegador refaz), `conferirAcessoAoConectar()` lê `acesso/<uid>`; sem registro ou com `ativo` falso → `apagarQuandoPuder()`. Acesso ativo, rede caída ou leitura recusada não mudam nada. — Onde: seções `banco` e `entrada` — Depende de: T2, T3
- [x] T15 Acesso tirado com o Palco, uma música ou uma janela na frente (decisão de Manoela, 24/12/2026): `apagarQuandoPuder()` apaga na hora só com a Lista na frente; senão marca `acessoTiradoEsperando`, fecha a conexão e espera. `conferirTirarDaTela()` (chamada onde a Lista pode voltar à frente: `atualizarTela`, `retomarEscolhaDoShow`, "Voltar" da tela Entrar) apaga quando a Lista volta. Vale para a checagem a cada conexão e para o `cancel` (`fazerNaRecusa`). Enquanto espera, nada é gravado: `gravar` e `gravarSeNaoExiste` já recusam sem conexão, `gravarNaRaiz` recusa, e `ouvirBanco` não reabre. `abrirFonte` também não abre (renovação que termina durante a espera). A regra "só com a Lista na frente" é uma só, `podeTirarDaTela(pedido, naLista)`, a mesma do modo só para ler (antes `podeSairDaLeitura`; o pedido da leitura é `pedidoDaLeitura(redeVoltou, online)`). Enquanto espera, quem mexe em algo no Palco ou na música lê "Sem conexão. Conecte à internet para alterar." (o aviso de `gravar`), mesmo com internet: pendente de validação, Manoela. Risco conhecido: se a espera começar com uma liberação no meio (conta criada, `acesso` ainda não gravado), a conta fica sem registro, e liberar esse e-mail depois dá "Não deu para liberar este e-mail.". O "Sair" que a pessoa toca continua apagando na hora. — Onde: seções `banco` e `entrada` — Depende de: T12
- [x] T13 Ponto fixo da entrada confirmada: `depoisDeEntrar()` (vazia), chamada uma vez por abertura com entrada, na primeira árvore inteira do banco, também com o Palco na frente (`entradaConfirmada` zera em `abrirApp` e `apagarDoAparelho`). O tutorial (plano 10, T3) abre aí, conferindo ele mesmo a Lista na frente e a marca de visto. — Onde: seções `banco` e `entrada` — Depende de: T2
- [ ] T14 Teste contra o Firebase de verdade, antes do merge. Feito em 24/12/2026, sem conta e sem gravar nada (só leituras e pedidos recusados), com a chave da web:
  - `setlistApp` sem `auth` → 200 (as regras de hoje abrem só `setlistApp`); com `?auth=lixo` → 200 também (pedido comum ignora token inválido em caminho aberto).
  - `acesso/<uid>` e a raiz, sem `auth` ou com `?auth=lixo` → 401 `"Permission denied"`. **Contradiz o plano:** com as regras de hoje, o ramo `acesso` é recusado para todos, então `entrar` (que lê `acesso/<uid>`) e "Liberar" não funcionam com o banco "ainda aberto". Correção: as "regras da estreia" (abaixo) entram antes do merge.
  - `EventSource` em `setlistApp.json?auth=lixo` → o banco responde `Could not parse auth token.` e não abre a escuta (o app renova o token antes de vencer, pelo relógio do aparelho; se o relógio do celular estiver atrasado, o banco pode recusar com 401 e o app mostra "Sem conexão" até o prazo local vencer e ele renovar; token vencido com a escuta aberta chega como `auth_revoked`). Em `acesso/<uid>` sem `auth` → 401 `Permission denied`.
  - Renovação com token de renovação inválido → 400 `INVALID_REFRESH_TOKEN` (está em `RECUSAS_DA_RENOVACAO`: faixa "Entre de novo", nada apagado). Chave errada → 400 `API key not valid. Please pass a valid API key.` (na renovação cai em `reabrirDepois`, espera crescente; no `entrar`, `erroDeEntrar` mostra "E-mail ou senha não conferem…", o que só aconteceria se a chave fosse apagada ou restringida).
  - Falta, porque precisa de conta e senha (a sessão de código não cria conta nem entra com senha no Firebase de verdade): Manoela, depois das "regras da estreia" e com `acesso/<uid dela>` gravado, entra na prévia do Vercel deste PR com a própria conta e confere: entrar com a senha errada (texto "E-mail ou senha não conferem…"), entrar com a certa (abre a Lista do setlist do dia), "Esqueci a senha" (chega o e-mail em português). A prévia usa o banco de verdade: qualquer mudança feita nela muda o repertório da banda. Liberar fica para o ensaio (passo 3): "Liberar pessoa" na prévia criaria um integrante de teste para a banda toda ou ligaria um e-mail de teste a um integrante de verdade. Anotar aqui o que divergir. — Onde: nada no código — Depende de: `CHAVE_API` (feito) e passo 1 de Manoela em "Dados e publicação"
- [x] T11 Documentos: `docs/tecnico/arquitetura.md` (o banco com login, `acesso`, a entrada guardada, a seção "Decisões" trocando "Banco aberto, sem login" e "Identificação sem senha"). O registro em `docs/memoria/decisoes.md` é do `memory-keeper`, com o ok de Manoela. — Depende de: T1 a T9, T12, T13, T15

## Verificações
- Casos de regra (com `fetch` de mentira, como os de banco já fazem):
  - `erroDeEntrar('INVALID_LOGIN_CREDENTIALS')`, `'EMAIL_NOT_FOUND'`, `'INVALID_PASSWORD'`, `'USER_DISABLED'` → "E-mail ou senha não conferem. Se você é novo na banda, peça a alguém da banda para liberar o seu e-mail."; `'TOO_MANY_ATTEMPTS_TRY_LATER'` → "Muitas tentativas. Espere um pouco e tente de novo."
  - `entrar` com o banco respondendo `acesso/<uid>` com `ativo:false` → não guarda a entrada e mostra o mesmo erro.
  - `tokenAtual` com `venceEm` daqui a 10 minutos → não renova; daqui a 2 minutos → renova uma vez e guarda o token novo.
  - `oQueFazerNaRecusa`: registro `null` → `'apagar'`; `{ativo:false}` → `'apagar'`; renovação com `TOKEN_EXPIRED` → `'entrar-de-novo'`; falha de rede → `'sem-conexao'`.
  - `comoAbrir(null, true, false)` → `'espelho-so-ler'`; `comoAbrir(null, true, true)` → `'entrar'`; `comoAbrir(null, false, false)` → `'entrar'`; `comoAbrir(entrada, false, false)` → `'app'`.
  - `chavesDoRepertorio()` numa memória de mentira com espelho, duas cópias, entrada, `:quem`, `:aba` e `:tam` → todas menos `:aba` e `:tam`.
  - `situacaoDoAcesso`: `{ativo:true, entrouEm:1}` → `'com-acesso'`; `{ativo:true}` → `'esperando'`; `{ativo:false}` e `undefined` → `'sem-email'`.
  - `podeTirarAcesso('a','a')` → falso; `('b','a')` → verdadeiro.
  - `caminhosDeLiberar` para nome novo → `acesso/<uid>` com `pessoa`, `email`, `ativo:true`, `liberadoEm`, `liberadoPor` e `setlistApp/pessoas/<id>` com nome, cor livre e ordem depois da última; para integrante que já existe → só `acesso/<uid>`.
  - `liberar` com `signUp` respondendo `EMAIL_EXISTS` e `acesso` com o e-mail inativo → reativa o mesmo `uid` e manda o e-mail.
  - `liberar` com `EMAIL_EXISTS` e sem registro do e-mail em `acesso` → recusa `'CONTA_FORA'` ("Não deu para liberar este e-mail."), sem gravar; conta criada e o PATCH falhando uma vez → 2 PATCHs e liberado; falhando 3 vezes → recusa e guarda o `uid`, e liberar de novo com o app aberto grava esse `uid`.
  - `conferirAcessoAoConectar`: registro ativo → nada; `ativo:false` ou sem registro → apaga do aparelho; rede caída ou leitura recusada → nada.
  - Acesso tirado com o Palco na frente: não apaga, fecha a conexão; `gravar` e `gravarNaRaiz` não mandam nada; `ouvirBanco` não reabre; com a Lista de volta, `conferirTirarDaTela` apaga. O `cancel` (`fazerNaRecusa('apagar')`) espera do mesmo jeito. `podeTirarDaTela(true,true)` → verdadeiro; `(true,false)` e `(false,true)` → falso.
  - `depoisDeEntrar`: um `patch` não chama; duas árvores inteiras (`put` em `/`) chamam uma vez; com o Palco na frente também chama.
  - `quemSou()` com a entrada de uma pessoa que existe → o id dela; que não existe mais → vazio.
  - As verificações que já existem continuam passando (sem as de "Quem é você?", que saem com T5).
- Roteiros no navegador (gravações e Auth com `fetch` de mentira; o roteiro real fica para a estreia, com Manoela):
  1. Sem entrada, 390 px e 1280 px: só a tela Entrar, sem nome de setlist, música ou integrante (conferir no HTML que a lista está vazia).
  2. Entrar com erro: a frase de erro aparece; com sucesso: a Lista do setlist do dia, sem "Quem é você?".
  3. (saiu com a T10: vai para o plano 10) Primeiro acesso sem `tipos`: "Você canta, toca ou os dois?"; "Próximo" sem marcar não segue; marcar e seguir grava `tipos`.
  4. Ajustes: "Você entrou como …", "Quem tem acesso" sem "Tirar acesso" no próprio nome; "Sair" pede confirmação e volta à tela Entrar sem espelho nem cópias no `localStorage`.
  5. Com uma música aberta no Palco, simular `cancel` com renovação recusada: nada abre por cima, nada é apagado; voltando à Lista, a faixa "Entre de novo…".
  6. Simular acesso tirado (registro com `ativo:false`): o app apaga o repertório e mostra a tela Entrar.
  7. Abrir com dados salvos da versão anterior (espelho e `:quem`, sem entrada), sem internet: o espelho só para ler, com a faixa; com internet: a tela Entrar.
- Depois da estreia (Manoela, com o banco de verdade): pedir `setlistApp.json` sem `?auth=` no navegador deve responder "Permission denied"; liberar um e-mail de teste deve mandar o e-mail; abrir semanas depois sem pedir senha.
- Não precisa de verificação: o envio do e-mail em si e a página de criar a senha (são do Firebase).

## Dados e publicação
- Formato dos dados: entra `acesso/<uid>` na raiz e `pessoas/<id>/tipos` (opcional, plano 07). Nada do que está salvo muda. No aparelho, entra `setlist-app:v2:entrada`; a chave `setlist-app:v2:quem` deixa de ser lida e é apagada no "Sair".
- Depende de internet: entrar a primeira vez, "Esqueci a senha", liberar e tirar acesso. Quem já entrou abre sem internet, com o repertório guardado, sem senha. A página abrir sem rede é do documento 02.
- iPhone: o app instalado na tela inicial guarda os dados separado do Safari (`webkit.org/tracking-prevention/`), então quem instalar entra de novo no app instalado uma vez (dedução; não confirmado em aparelho).
- A chave da web (`CHAVE_API`) vai no código, que é público. A chave do Firebase não precisa ser tratada como segredo e pode ficar no código; a proteção dos dados vem das regras do banco (`firebase.google.com/docs/projects/api-keys`, lido em 24/12/2026). Recomendado manter a chave restrita às APIs do Firebase (restrição por API, como a página pede; ela não fala em restringir pelo endereço do app). Feito: o Firebase criou a chave do app web já limitada aos serviços dele (25 APIs); restringir mais pediria aceitar os termos do Google Cloud, e não foi feito.
- Publicação, em ordem (passos no console são de Manoela):
  1. Console do Firebase: ligar "E-mail/senha" em Authentication; copiar a chave da web do projeto; criar o usuário de Manoela e a senha dela; em Realtime Database > Dados, criar `acesso/<uid de Manoela>` com `pessoa` (o id dela em `pessoas`), `email` e `ativo: true`; em Authentication > Modelos, o e-mail de "redefinição de senha" em português (feito em 24/12/2026; o texto não pôde ser personalizado: o console responde "Email template updates are currently unavailable for this project", então fica o texto padrão em português, que fala em redefinir a senha); publicar as "regras da estreia" (acima). Feitos em 24/12/2026: "E-mail/senha" ligado, app web "Setlist App" registrado, modelo em português, conta de Manoela criada e `acesso/<uid dela>` gravado com `pessoa`, `email`, `ativo: true`, `liberadoEm` e `liberadoPor` (sem `pessoa` ou `email`, o `.validate` recusaria o `entrouEm` dela sem aviso). Chave da web no `CHAVE_API` (exceção à regra do `CLAUDE.md` sobre chaves aprovada por Manoela em 24/12/2026). "Regras da estreia" publicadas em 24/12/2026 pela sessão de orquestração, a pedido de Manoela, com o texto deste plano (inclusive `newData.exists()`), depois de seis testes no simulador com o resultado esperado; conferido de fora: `setlistApp` sem login → 200, `acesso` sem login → 401. Falta: Manoela entrar na prévia com a própria conta (T14) e o merge.
  2. A chave entra no `CHAVE_API` (um commit no PR), roda a T14 (teste contra o Firebase de verdade) e Manoela faz o merge antes de um ensaio, nunca na véspera de um show. Com as "regras da estreia", o app com login funciona e a versão antiga continua funcionando (`setlistApp` ainda aberto).
  3. No ensaio, Manoela libera cada integrante pelo app e todos entram.
  4. Console: publicar as regras acima. A partir daí, a versão antiga do app deixa de ler e gravar.

## Decisões deste plano
- Login pelo REST do Firebase Auth, sem biblioteca (escolhida pela recomendação).
- `acesso/<uid>` na raiz do banco, com `ativo` em vez de apagar o registro (escolhida pela recomendação).
- Treino de outro bloqueado só no app (escolhida pela recomendação).
- Criar a senha na página padrão do Firebase, que funciona sem configurar nada (`firebase.google.com/docs/auth/custom-email-handler`). A tela "Criar senha" dentro do app, com "Você foi liberado na banda como <nome>", fica fora desta entrega: ela pede trocar o endereço da ação no console e ler o nome sem estar entrado (escolhida pela recomendação; pendente de validação, Manoela).
- O passo "Você canta, toca ou os dois?" é o primeiro passo do tutorial (plano 10), e não do login: sai desta entrega e vai para um PR sobre o plano 07, que já lê e grava `tipos`.
- Acesso tirado com o Palco, uma música ou uma janela na frente: o aparelho só é apagado quando a Lista volta à frente, e nada é gravado até lá (decisão de Manoela, 24/12/2026, pela proposta "no Palco nada muda sozinho"). O "Sair" apaga na hora.
- Limite diário de e-mails de senha do Firebase (aprovado por Manoela em 24/12/2026): "Mandar o e-mail de novo" mostra "E-mail não enviado: limite do dia. Tente amanhã."; "Liberar pessoa", com a conta liberada e o e-mail parado no limite, mostra "Liberado, mas o e-mail não saiu: limite do dia. Mande de novo amanhã.". "Esqueci a senha" continua com o mesmo aviso de sempre, de propósito (não diz quem é da banda). O código exato do limite não foi confirmado (`RESET_PASSWORD_EXCEED_LIMIT` ou `QUOTA_EXCEEDED`): os dois são tratados (`ehLimiteDeEmail`).
- Liberação que falha no meio: depois de criar a conta, a gravação de `acesso` é tentada até 3 vezes na hora; se não gravar, o `uid` fica guardado enquanto o app está aberto, para "Liberar" de novo funcionar. Com o app fechado, só o console resolve ("Não deu para liberar este e-mail."; texto proposto, pendente de validação: Manoela): apagar a conta daquele e-mail em Authentication e liberar de novo pelo app. Nunca gravar `acesso` à mão para uma conta que o app não criou: como a chave é pública, qualquer pessoa pode criar uma conta com o e-mail de um integrante, e quem criou conhece a senha.
