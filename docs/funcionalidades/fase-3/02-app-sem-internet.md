# App sem internet e instalável no celular
Fase 3 — Pronto para a banda · Etapa: Aprovada · Atualizado em 23/12/2026

## Para quem é e que problema resolve
Para quem está no palco, cantando ou tocando. Muito local de show não tem sinal, ou tem um Wi-Fi que conecta mas não navega. Hoje o app guarda a lista no aparelho, mas só abre sem rede se o navegador também tiver guardado a página, e isso não é garantido. No iPhone, o Safari ainda apaga o que um site guardou depois de 7 dias de uso sem abrir esse site. Exemplo: o baixista não abre o app desde o ensaio da semana passada. No show, sem sinal, ele toca no endereço e a tela fica em branco.

## O que o músico consegue fazer
- Como quem toca, quero abrir o setlist, a letra e a cifra no tom do show com o celular em modo avião, para tocar mesmo sem sinal no local.
- Como quem canta ou toca, quero saber que estou sem internet e de quando é a lista que estou vendo, para saber se ela pode estar velha.
- Como integrante, quero ter o app na tela inicial do celular, para abrir com um toque, como os outros apps.
- Como integrante, quero que a versão nova do app chegue sozinha, sem mudar nada no meio da música.

## Regras
- **O que abre sem internet:** o setlist e a troca de setlist, a Lista, o Palco, a letra, a cifra no tom do show, as Notas, a busca, o tamanho da letra e as cópias de segurança do aparelho (ver e baixar).
- **O que pede internet:** editar, o Organizar, editar em Todas as músicas, importar PDF e restaurar uma cópia.
- **Lista inteira no aparelho.** O aparelho guarda todos os setlists e todas as músicas, como já faz hoje, para dar para trocar de setlist sem rede.
- **Primeira vez precisa de internet.** O aparelho que nunca abriu o app com internet e nunca entrou (funcionalidade 1) não tem o que mostrar sem rede.
- **Sem internet, nada se altera.** O app avisa, como hoje ("Sem conexão. Conecte à internet para alterar."), e o que foi digitado continua na tela. Nada fica guardado para enviar depois: no app vale a última gravação, e uma alteração enviada horas depois apagaria o que outra pessoa mudou nesse meio-tempo. Decisão de Manoela, 23/12/2026.
- **Wi-Fi sem internet conta como sem conexão.** O app não confia só no que o celular diz ("conectado"). Sem resposta do banco, vale a regra de sem conexão. O indicador de rede do aparelho não garante acesso à internet: [MDN, Navigator.onLine](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/onLine).
- **De quando é a lista.** Sem conexão, a faixa da Lista diz a data e a hora em que o aparelho recebeu a lista do banco pela última vez. Com conexão, a faixa some.
- **Sinal no Palco.** Sem conexão, o Palco mostra um sinal pequeno e fixo, "Sem conexão", que não cobre a letra nem a cifra. Quando a rede volta, o sinal some e o Palco continua como já é: nada muda sozinho, e se a lista mudou aparece "A lista foi atualizada." com "Atualizar".
- **Versão nova.** Com internet, o aparelho baixa a versão nova do app sozinho, sem atrapalhar o que está na tela. Ela entra na próxima vez que o app for aberto. Fora do Palco, aparece também "Versão nova do app." com "Atualizar". No Palco, nunca troca nem avisa. O aviso também não aparece com uma janela de editar aberta: espera a pessoa voltar para a lista.
- **Atualizar volta ao mesmo lugar.** Depois de "Atualizar", o app reabre no mesmo setlist e, se havia uma música aberta, nela.
- **Versão nova não apaga nada do aparelho.** A lista guardada, as cópias de segurança, a entrada (funcionalidade 1) e as preferências (aba Letra ou Cifra, tamanho da letra, larguras) continuam.
- **Instalar.** Em Ajustes, "Instalar no celular" explica o passo a passo do iPhone e do Android. No Android, quando o navegador oferece a instalação, aparece também o botão "Instalar". O app não convida a instalar sozinho em nenhuma outra tela. No iPhone não existe convite automático do navegador para instalar ([web.dev, Installation](https://web.dev/learn/pwa/installation)).
- **Por que instalar no iPhone.** O app instalado na tela inicial fica fora da regra do Safari que apaga o que o site guardou depois de 7 dias de uso sem abrir o site ([WebKit, 24/03/2020](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/)). Se o iOS de hoje ainda funciona assim: não confirmado.
- **Aberto pela tela inicial,** o app ocupa a tela sem a barra de endereço do navegador, o que deixa mais espaço para a letra e a cifra.
- **Nome embaixo do ícone:** "Setlist". Decisão de Manoela, 23/12/2026.
- **Arquivo novo ao lado do `index.html`.** Garantir que o app abra sem rede e possa ser instalado pede arquivos próprios ao lado do `index.html`: o que guarda o app para abrir sem rede e, para instalar, o nome e o ícone. Decisão de Manoela, 23/12/2026: aprovados só os que essa funcionalidade precisar. Quantos e quais é do `architect`.

## Quando está pronta
- Quando o celular já entrou no app com internet uma vez, o app é fechado de vez e o celular entra em modo avião, o app deve abrir pelo ícone e pelo endereço, com o setlist do dia.
- Quando, em modo avião, alguém abre uma música, o app deve mostrar a letra, a cifra e as notas, como com internet. 🎵
- Quando, em modo avião, a música tem tom do show diferente do tom da cifra, a cifra deve aparecer transposta para o tom do show, igual a com internet. 🎵
- Quando, em modo avião, alguém troca de setlist, o app deve abrir o outro setlist com as suas músicas.
- Quando, em modo avião, alguém entra no Palco e toca em "Próxima", a música seguinte deve abrir na aba lembrada (Letra ou Cifra) e o sinal "Sem conexão" deve aparecer sem cobrir a letra. 🎵
- Quando alguém tenta salvar uma alteração sem internet, o app deve mostrar "Sem conexão. Conecte à internet para alterar.", não enviar nada e manter o que foi digitado na tela. Quando a rede volta, nada deve ser enviado sozinho.
- Quando o celular está num Wi-Fi que conecta mas não tem internet, o app deve mostrar a faixa de sem conexão, como em modo avião.
- Quando o app está sem conexão e a última lista chegou em 23/12 às 14:32, a faixa da Lista deve dizer "Sem conexão. Lista recebida em 23/12, 14:32."
- Quando a rede volta com o Palco aberto e a lista mudou nesse meio-tempo, o sinal "Sem conexão" deve sumir e "A lista foi atualizada." deve aparecer, sem trocar a música da tela.
- Quando uma versão nova é publicada e o aparelho tem internet, a próxima abertura do app deve usar a versão nova.
- Quando a versão nova já chegou e a pessoa está na Lista, deve aparecer "Versão nova do app." com "Atualizar". Quando ela está no Palco, nada deve aparecer.
- Quando alguém toca em "Atualizar", o app deve reabrir no mesmo setlist e na mesma música.
- Quando a versão nova entra, as cópias de segurança, a entrada e a aba lembrada devem continuar como estavam, sem pedir a senha de novo.
- Quando alguém abre Ajustes num iPhone, "Instalar no celular" deve mostrar o passo a passo do iPhone. Num Android em que o navegador oferece a instalação, deve aparecer o botão "Instalar".
- Quando o app já foi aberto pelo ícone da tela inicial, "Instalar no celular" deve dizer que o app já está instalado.
- Quando o app é instalado, o ícone na tela inicial deve ter o nome "Setlist", e o app deve abrir sem a barra de endereço.

## Situações especiais
- **Aparelho que nunca entrou:** sem internet, mostra a tela "Entrar" da funcionalidade 1, com o aviso de que é preciso internet para entrar a primeira vez.
- **No iPhone, o app instalado é separado do Safari.** Cada instalação guarda os próprios dados ([web.dev, Installation](https://web.dev/learn/pwa/installation)). Quem usava pelo Safari e instala precisa abrir o app instalado uma vez com internet, e talvez entrar de novo (funcionalidade 1, não confirmado). As cópias de segurança guardadas no Safari ficam lá. A banda precisa saber disso antes do show, e o passo a passo de Ajustes avisa.
- **Lista que mudou depois do último recebimento:** o app não tem como saber sem rede. A faixa com a hora é o que mostra que a lista pode estar velha.
- **Sem conexão e entrada não confirmada ao mesmo tempo:** vale a faixa de sem conexão, com a hora. A faixa "Entre de novo para ver as mudanças." (funcionalidade 1) aparece quando há conexão e a entrada não pode ser confirmada.
- **App fechado pelo sistema no meio do show** (pouca bateria, outro app): abre de novo pelo ícone, sem rede, com a lista guardada, no setlist do dia.
- **App aberto de novo no meio do show com uma versão nova já baixada:** a versão nova entra nessa abertura. A proteção é a regra do projeto de só publicar o que está pronto para a banda ver.
- **Versão nova publicada sem internet no aparelho:** nada acontece. O aparelho continua na versão que tem e baixa a nova quando a rede voltar.
- **Dois aparelhos com versões diferentes do app:** os dois leem e gravam o mesmo banco, e a versão antiga continua funcionando até abrir de novo com internet. A exceção é a estreia do login, em que a versão antiga deixa de ler e gravar (funcionalidade 1).
- **Depois de "Sair" ou de ter o acesso tirado:** o repertório guardado no aparelho é apagado (funcionalidade 1), e o app deixa de abrir sem internet até a pessoa entrar de novo com rede.
- **Aparelho sem espaço ou em navegação privada:** não guarda a lista, e o aviso que já existe aparece ("Não deu pra guardar a lista neste aparelho. Sem conexão, ela não abre.").
- **Importar PDF sem internet:** continua o aviso que já existe ("Sem internet: o leitor de PDF não abriu. Cole o texto da cifra.").
- **Tocar em "Instalar" no Android e desistir:** nada muda, e o botão continua em Ajustes enquanto o navegador oferecer.

## Dependência com a funcionalidade 1 (Login e banco fechado)
`docs/funcionalidades/fase-3/01-login-e-banco-fechado.md` já responde ao que esta funcionalidade precisa:
- **A entrada não vence por tempo.** O aparelho que já entrou abre sem internet com o repertório guardado, sem pedir senha.
- **Entrar a primeira vez exige internet.** O aparelho que nunca entrou não mostra nada guardado.
- **"Sair" e acesso tirado apagam o repertório guardado no aparelho,** também o que esta funcionalidade guardar.
- **Falha ao confirmar a entrada nunca apaga nada nem abre janela por cima do Palco.**

O que esta funcionalidade garante para a 1: a página do app abre sem rede. A meta 1 da Fase 3 ("com o celular em modo avião, o setlist e as cifras abrem") só é conferida com as duas prontas. Ordem: a 1 primeiro. O `architect` planeja as duas juntas, para a regra de entrada não impedir a página guardada de abrir. Se o app instalado no iPhone guarda a entrada é dúvida do `architect` nos dois documentos.

## O que fica de fora
- Alterar sem internet e enviar quando a rede voltar (decisão de Manoela, 23/12/2026).
- Importar PDF sem internet.
- Convite para instalar fora de Ajustes (na primeira abertura, por exemplo).
- Ver quais aparelhos da banda estão com a lista velha ou com a versão antiga.
- App nas lojas (App Store, Google Play) e notificações no celular.

## Regras musicais
Não se aplica. Sem internet, a cifra segue as regras que já valem (tom do show, transposição e as decisões de "Palco e música").

## O que cada tela precisa ter
As telas são feitas na conversa "[08] Front".

### Lista
- Mostra: sem conexão, a faixa com a data e a hora em que a lista chegou; com a versão nova baixada, o aviso de versão nova.
- Permite: "Atualizar" no aviso de versão nova.
- Textos: "Sem conexão. Lista recebida em <dd/mm>, <hh:mm>." (no lugar de "Sem conexão. Mostrando a última lista vista.", que fica só quando a hora não é conhecida), "Versão nova do app.", "Atualizar".

### Palco
- Mostra: sem conexão, o sinal pequeno e fixo, sem cobrir a letra nem a cifra.
- Textos: "Sem conexão".

### Ajustes
- Mostra: a seção "Instalar no celular" com o passo a passo do aparelho; quando já instalado, só a frase de instalado.
- Permite: "Instalar", só no Android e só quando o navegador oferece.
- Textos: "Instalar no celular", "Instale para abrir pelo ícone e não perder a lista guardada no aparelho.", "No iPhone: abra no Safari, toque em Compartilhar e depois em Adicionar à Tela de Início. Abra o app pelo ícone uma vez com internet.", "No Android: toque em Instalar ou, no menu do Chrome, em Instalar app.", "Instalar", "O app já está instalado neste aparelho."

### Tela inicial do celular
- Mostra: o ícone do app com o nome "Setlist".

## Dúvidas em aberto
- Todos os textos novos acima: pendente de validação (Manoela).
- O desenho do ícone: pendente (Manoela, na conversa "[08] Front").
- O nome exato dos botões em português no iPhone ("Compartilhar", "Adicionar à Tela de Início") e no Chrome do Android ("Instalar app"): não confirmado. Conferir num aparelho de verdade (funcionalidade 4 da Fase 3, Manoela ou alguém da banda).
- Se o iOS de hoje ainda apaga os dados do site depois de 7 dias sem abrir: não confirmado (a fonte é de 2020). O teste em aparelho de verdade confirma que o app instalado mantém a lista.
- Se o app instalado no iPhone guarda a entrada da funcionalidade 1: `architect`.
