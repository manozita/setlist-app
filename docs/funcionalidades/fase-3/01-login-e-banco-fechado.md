# Login e banco fechado só para a banda
Fase 3 — Pronto para a banda · Etapa: Com o architect · Atualizado em 24/12/2026

> Desfeito em 24/12/2026, por decisão de Manoela: o app voltou ao banco aberto e ao "Quem é você?" em cada aparelho. Ver [12-tirar-o-login-plano.md](12-tirar-o-login-plano.md).

Sem mockup: segue direto para o `architect`, e as telas são feitas na conversa "[08] Front" (escolhida pela recomendação em 24/12/2026, com a aprovação geral de Manoela).

## Para quem é e que problema resolve
Para a banda toda. Hoje o repertório fica num banco aberto: quem tiver o endereço lê as letras e as cifras inteiras (obras com direito autoral) e pode mudar ou apagar tudo. E o app só sabe quem é cada pessoa porque ela escolheu o próprio nome em "Quem é você?", sem senha: qualquer um pode escolher o nome de outro e marcar o treino dele.

Com o login, só quem é da banda abre o app, cada um entra com o próprio e-mail e o app sabe quem é quem em todos os aparelhos da pessoa. No palco nada muda: quem já entrou no aparelho não digita senha de novo, nem sem internet.

Esta funcionalidade troca duas decisões em vigor em `docs/tecnico/arquitetura.md`, "Banco aberto, sem login" e "Identificação sem senha", e a primeira linha de "Produto" em `docs/memoria/decisoes.md`. O registro da troca é do `memory-keeper`, depois da aprovação.

## O que o músico consegue fazer
- Como integrante, quero entrar uma vez no meu celular com e-mail e senha e não precisar entrar de novo, nem no palco, nem sem internet.
- Como integrante, quero que o app já saiba quem eu sou, para marcar o meu treino sem escolher o meu nome.
- Como integrante, quero liberar uma pessoa nova da banda e tirar o acesso de quem saiu.
- Como banda, queremos que quem não é da banda não leia nem mude o repertório.

## Regras
- **Só entra quem foi liberado.** Sem entrar, o app mostra só a tela "Entrar", sem nada do repertório: nem setlists, nem músicas, nem nomes dos integrantes. O banco também recusa ler e gravar para quem não entrou, mesmo pedindo direto pelo endereço.
- **Entrar:** e-mail e senha. A pessoa entra uma vez em cada aparelho e fica entrada até tocar em "Sair" ou até ter o acesso tirado. O app nunca pede a senha de novo por tempo passado.
- **Liberar uma pessoa:** qualquer integrante que já entrou libera outra pessoa com o e-mail dela e o nome dela na banda: um integrante que ainda não tem e-mail ou um integrante novo. A pessoa recebe um e-mail e cria a própria senha; ninguém conhece a senha de outro.
- **Integrante novo:** liberar um nome que ainda não está na banda cria o integrante. Ele passa a aparecer em "quem canta" e como "faltando" nas músicas em Treino individual, como já acontece hoje com integrante novo.
- **Uma conta, um integrante.** Cada e-mail fica ligado a um integrante, e cada integrante tem um e-mail só. Pessoa que trocou de e-mail: alguém tira o acesso do antigo e libera o novo com o mesmo nome.
- **"Quem é você?" deixa de existir.** O app sabe quem é pela conta. Marcar o treino, "Minhas pendências" e tudo o que hoje usa "Quem é você?" passam a usar o integrante da conta, em todos os aparelhos da pessoa. Ninguém marca o treino com o nome de outro.
- **Primeiro acesso abre o tutorial.** Na primeira vez em que uma pessoa entra, em qualquer aparelho, o app abre o tutorial de como usar o app (pedido de Manoela em 23/12/2026). O primeiro passo é "Você canta, toca ou os dois?", que guarda o tipo da pessoa (Cantor, Musicista ou os dois) usado em "Minhas pendências"; esse passo não tem "Pular" (documentos 07 e 10). É uma vez por pessoa: no segundo aparelho, depois de "Sair" e entrar de novo, ou depois de ter o acesso tirado e liberado outra vez, não abre. Pular conta como visto. Rever o tutorial fica na aba de ajuda. O tutorial e a ajuda são de tela e ficam com a conversa "[08] Front"; este documento só diz quando ele é chamado. Quem cumpre esta regra é o plano 10 (tutorial), que entra depois do login: o login sozinho é publicado sem o tutorial e sem o passo do tipo, e deixa o ponto `depoisDeEntrar()` para ele.
- **Todos os liberados leem e gravam tudo,** como hoje: músicas, setlists, cifras, treino, cópia de segurança. Não há papéis diferentes.
- **Tirar o acesso:** qualquer integrante tira o acesso de outro, depois de confirmar. Ninguém tira o próprio acesso (para sair do aparelho existe "Sair"), e por isso a banda nunca fica sem ninguém com acesso.
- **Tirar o acesso só tira o acesso.** O integrante continua nas músicas em que canta e nas marcações de treino. Tirar a pessoa da banda (deixar de contar no treino) continua fora do app, como hoje.
- **Quem teve o acesso tirado** deixa de ler e gravar na hora. Na próxima vez em que o aparelho dele tiver internet, o app volta para a tela "Entrar" e apaga o repertório guardado no aparelho. Se nessa hora o Palco, uma música ou uma janela estiver na frente, o app espera a pessoa voltar para a Lista para apagar, sem gravar nada enquanto isso: no Palco nada muda sozinho (decisão de Manoela, 24/12/2026). O "Sair" que a própria pessoa toca apaga na hora.
- **Sair:** em Ajustes, com confirmação. O aparelho volta para a tela "Entrar" e apaga o repertório guardado nele, para um celular emprestado não ficar com as cifras da banda.
- **O acesso é à banda inteira:** todos os setlists, de qualquer data, e todo o banco de músicas. Nenhuma regra depende de um setlist, de um show ou de quem está hoje na banda.
- **Nunca no meio da música.** Se em algum momento o app não conseguir confirmar a entrada, ele não abre nenhuma janela por cima do Palco nem da música aberta: continua mostrando o último repertório recebido, e na Lista aparece uma faixa pedindo para entrar de novo. O repertório guardado só é apagado em "Sair" ou quando o acesso foi tirado, nunca por falha de conexão.
- **Os e-mails da banda não entram em arquivos do repositório,** que é público.
- **Estreia combinada com a banda:** a versão com login entra no ar antes de um ensaio, nunca na véspera de um show, e todos entram no ensaio. A primeira pessoa com acesso é Manoela, preparada na construção; ela libera os outros.

## Quando está pronta
- Quando alguém abre o endereço do app sem ter entrado, o app deve mostrar só a tela "Entrar", sem nome de setlist, música ou integrante.
- Quando alguém pede os dados direto ao banco, sem entrar, o banco deve recusar a leitura e a gravação.
- Quando um integrante liberado entra com e-mail e senha, o app deve abrir como abre hoje (na Lista do setlist do dia) e não deve perguntar "Quem é você?".
- Quando uma pessoa entra pela primeira vez, o app deve abrir o tutorial, começando por "Você canta, toca ou os dois?"; quando ela pula ou chega ao fim, e depois entra num segundo aparelho, o tutorial não deve abrir de novo.
- Quando um integrante entra em dois aparelhos e marca o treino de uma música num deles, o outro deve mostrar a marca com o nome dele, sem ninguém escolher nome.
- Quando um integrante tenta marcar o treino de outro, o app não deve deixar, em nenhum aparelho.
- Quando alguém libera um e-mail com um nome, a pessoa deve receber um e-mail para criar a senha e, depois de criar, conseguir entrar.
- Quando alguém libera um nome que não está na banda, o integrante novo deve aparecer em "quem canta" e como "faltando" nas músicas em Treino individual.
- Quando alguém tira o acesso de um integrante, o app deve pedir confirmação antes; depois, o aparelho dessa pessoa, na próxima vez com internet, deve voltar à tela "Entrar" sem o repertório guardado.
- Quando um integrante abre a lista de acesso, o app não deve oferecer "Tirar acesso" no nome dele mesmo.
- Quando um aparelho que já entrou abre semanas depois, o app deve abrir entrado, sem pedir senha.
- Quando um aparelho que já entrou está em modo avião, o app deve abrir o último repertório guardado sem pedir senha (a página abrir sem internet é garantida pela funcionalidade 2).
- Quando a entrada não pode ser confirmada com uma música aberta no Palco, o app deve continuar na música, sem janela por cima, e não deve apagar nada.
- Quando alguém toca em "Sair" e confirma, o aparelho deve voltar à tela "Entrar" e não deve ter mais o repertório guardado.
- Quando alguém erra o e-mail ou a senha, o app deve dizer que não conferem, sem dizer se o e-mail é ou não da banda.
- Quando alguém toca em "Esqueci a senha" com o e-mail preenchido, a pessoa deve receber um e-mail para criar uma senha nova.
- Quando alguém cria um setlist novo, todos os integrantes liberados devem vê-lo, sem liberar nada a mais.

## Situações especiais
- **Sem internet, aparelho que já entrou:** abre direto com o último repertório guardado, sem pedir senha. Gravar continua pedindo conexão, como hoje.
- **Sem internet, aparelho que nunca entrou:** não abre nada; a tela "Entrar" avisa que é preciso internet para entrar a primeira vez.
- **Primeira abertura depois da estreia, sem internet:** o aparelho que já tinha o repertório guardado mostra o que tinha, só para ler, até conseguir entrar. Assim a estreia nunca deixa alguém sem a cifra no palco.
- **Tutorial interrompido** (a pessoa fechou o app ou acabou a bateria no meio): abre de novo na próxima entrada, porque ainda não foi visto nem pulado.
- **Integrantes de hoje, na estreia:** a primeira entrada de cada um é o primeiro acesso, então todos veem o tutorial uma vez, no ensaio da estreia.
- **Aparelho com a versão antiga do app aberta:** deixa de receber e de gravar (o banco recusa); ao recarregar, pega a versão nova e pede para entrar.
- **Senha esquecida no ensaio:** "Esqueci a senha" manda o e-mail; precisa de internet. Quem já entrou no aparelho não precisa da senha no palco.
- **Pessoa liberada que não criou a senha:** aparece na lista de acesso como esperando; quem liberou pode mandar o e-mail de novo.
- **E-mail liberado com erro de digitação:** a pessoa não recebe o e-mail; alguém tira esse acesso e libera de novo com o e-mail certo.
- **Dois integrantes liberam o mesmo e-mail ao mesmo tempo:** vale um só; o segundo vê que o e-mail já está liberado. Se o segundo cair no instante entre a conta ser criada e o registro ser gravado pelo primeiro, vê "Não deu para liberar este e-mail."; tocar em "Liberar" de novo um momento depois mostra que já está liberado.
- **Integrante que saiu da banda com o celular sem internet:** continua vendo o que estava guardado até o aparelho se conectar. O app não tem como apagar antes.
- **Celular perdido ou roubado:** alguém tira o acesso da pessoa; ela entra de novo no aparelho novo depois de ser liberada outra vez.
- **Aparelho da banda usado por várias pessoas (um tablet no palco):** fica entrado com a conta de um integrante; o treino marcado nele é o desse integrante.
- **App instalado na tela inicial do celular (funcionalidade 2):** no iPhone, o app instalado é separado do Safari e guarda os próprios dados ([web.dev, Installation](https://web.dev/learn/pwa/installation), citado no documento 02), então a pessoa entra de novo uma vez dentro dele.

## Dependência com a funcionalidade 2 (App sem internet e instalável)
- **Esta funcionalidade sozinha não piora o palco sem internet:** o aparelho que já entrou abre com o repertório guardado, como hoje. O que continua sem garantia é a página do app abrir sem rede, e isso é da funcionalidade 2.
- **A funcionalidade 2 depende desta em três regras:** quem já entrou abre sem internet sem pedir senha; quem nunca entrou não vê nada guardado; "Sair" e acesso tirado apagam também o que a funcionalidade 2 guardar no aparelho.
- **A meta 1 da Fase 3** ("com o celular em modo avião, o setlist e as cifras abrem") só é conferida com as duas prontas.
- **Ordem:** esta primeiro, como em `docs/produto/fases.md`. O `architect` planeja juntas as duas formas de abrir sem internet, para a regra de entrada não impedir a página guardada de abrir.

## O que fica de fora
- Músico convidado ou substituto com acesso só para ler: fica para depois. Por enquanto, um substituto pode ser liberado como integrante e ter o acesso tirado depois do show, contando no treino enquanto estiver.
- Papéis diferentes (quem só lê, quem só organiza).
- Entrar com conta Google, código da banda ou link pelo e-mail.
- Acesso por setlist.
- Tirar a pessoa da banda pelo app (deixar de contar no treino).
- Histórico de quem mudou o quê.
- Segunda etapa de segurança (código no celular, além da senha).

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
As telas são feitas na conversa "[08] Front".

### Entrar
- Mostra: o nome do app e os campos de e-mail e senha. Nada do repertório.
- Permite: "Entrar" e "Esqueci a senha".
- Textos (proposta, Manoela aprova): "Entrar", "E-mail", "Senha", "Esqueci a senha", "E-mail ou senha não conferem. Se você é novo na banda, peça a alguém da banda para liberar o seu e-mail.", "Mandamos um e-mail para <e-mail> para criar uma senha nova.", "Sem conexão. Para entrar pela primeira vez, conecte à internet."

### Criar a senha (a partir do e-mail recebido)
- Mostra: o e-mail e o nome da pessoa na banda.
- Permite: criar a senha e entrar.
- Textos (proposta): "Criar senha", "Você foi liberado na banda como <nome>."

### Ajustes
- Mostra: no lugar de "Quem é você?", com quem a pessoa entrou.
- Permite: "Sair" e abrir "Quem tem acesso".
- Textos (proposta): "Você entrou como <nome> (<e-mail>)", "Sair", "Sair deste aparelho? O repertório guardado nele será apagado. Para voltar, entre de novo com e-mail e senha.", "Quem tem acesso".

### Quem tem acesso
- Mostra: cada integrante com o e-mail e a situação (com acesso, esperando criar a senha, sem e-mail). Não aparece no Palco.
- Permite: "Liberar pessoa" (e-mail e nome: um integrante sem e-mail ou um nome novo), "Mandar o e-mail de novo" e "Tirar acesso" (menos no próprio nome).
- Textos (proposta): "Quem tem acesso", "Liberar pessoa", "E-mail", "Nome na banda", "Integrante novo", "Liberar", "Esperando criar a senha", "Sem e-mail", "Mandar o e-mail de novo", "Tirar acesso", "Tirar o acesso de <nome>? <nome> deixa de abrir o app em todos os aparelhos.", "Este e-mail já está liberado.", "Não deu para liberar este e-mail." (e-mail com conta no Firebase fora da banda; proposto em 24/12/2026, pendente de validação: Manoela), "E-mail não enviado: limite do dia. Tente amanhã." e "Liberado, mas o e-mail não saiu: limite do dia. Mande de novo amanhã." (limite diário de e-mails do Firebase; aprovados por Manoela em 24/12/2026)

### Faixa na Lista
- Mostra: quando o app não consegue confirmar a entrada, uma faixa como a de "Sem conexão".
- Permite: tocar para entrar de novo.
- Textos (proposta): "Entre de novo para ver as mudanças."

## Dúvidas em aberto
- Os e-mails dos integrantes de hoje: pendente de validação (Manoela), reunidos com a banda fora do repositório.
- As quatro escolhas abaixo foram escolhidas pela recomendação em 24/12/2026, com a aprovação geral de Manoela (pendente de validação: Manoela):
  - tirar o acesso não tira a pessoa da contagem do treino;
  - "Sair" apaga também as cópias de segurança do aparelho, além do repertório guardado (as cópias dos outros aparelhos continuam);
  - o integrante novo criado ao liberar ganha uma cor que ainda não está em uso;
  - na estreia, sem internet, o aparelho mostra o que tinha guardado, só para ler, até a pessoa entrar.
- Respondido pelo `architect` no plano: e-mail e senha cabem sem servidor e sem biblioteca. Nesta entrega, a tela "Criar a senha" é a página padrão do Firebase, aberta pelo link do e-mail, e o modelo desse e-mail está em português; o texto não pôde ser personalizado (o console responde "Email template updates are currently unavailable for this project"), então é o texto padrão, que fala em redefinir a senha. O app instalado no iPhone é separado do Safari e guarda os próprios dados (fonte no documento 02): quem instala entra de novo uma vez.
- Todos os textos novos: Manoela aprova.
