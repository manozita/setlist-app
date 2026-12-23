# Mudanças que todos veem na hora
Fase 1 — Vários shows e banco de músicas · Etapa: Com o architect · Atualizado em 22/12/2026

## Para quem é e que problema resolve
Para a banda toda. Hoje, o que alguém muda fica só no celular dessa pessoa até alguém usar "Publicar pra todos", e os outros precisam recarregar a página. No ensaio, um troca o tom de uma música e os outros continuam vendo o tom antigo.

## O que o músico consegue fazer
- Como quem monta a lista, quero que cada alteração apareça para a banda sem eu publicar, para ninguém ensaiar com a lista velha.
- Como quem toca, quero ver a lista atual ao abrir o app, sem recarregar nem pedir que alguém publique.
- Como quem está tocando, quero que a música aberta não mude sozinha, para não me perder no meio dela.

## Regras
- Toda alteração (lista, música, show, pessoas) é guardada sozinha, sem botão de publicar.
- Qualquer pessoa com o link do app pode alterar.
- Na lista, as alterações dos outros aparecem sozinhas, sem recarregar.
- No modo palco, nada muda sozinho: o app avisa que houve atualização e oferece um botão para atualizar. Ao atualizar, o músico continua na mesma música.
- Com a música aberta fora do modo palco, as alterações dos outros aparecem sozinhas, e o músico continua na mesma música.
- Se duas pessoas alteram a mesma música, vale a última alteração de cada campo: tom alterado por um e nota alterada por outro ficam as duas.
- Sem internet, o app só mostra: para alterar é preciso estar conectado.
- Os dados de hoje (show de 07/11, com letras, cifras e notas) passam para o banco de dados sem perder nada.
- O botão "Publicar pra todos" e o aviso de alterações não publicadas deixam de existir. "Copiar lista" continua igual.

## Quando está pronta
- Quando alguém muda o tom do show de uma música num aparelho, o app deve mostrar o tom novo na lista do outro aparelho sem ninguém publicar nem recarregar. 🎵
- Quando alguém altera uma música que está aberta no modo palco em outro aparelho, o app deve manter a tela desse aparelho como estava e mostrar o aviso com o botão de atualizar. 🎵
- Quando o músico toca em atualizar, o app deve mostrar os dados novos e continuar na mesma música.
- Quando alguém altera uma música que está aberta fora do modo palco em outro aparelho, o app deve mostrar os dados novos sozinho e continuar na mesma música. 🎵
- Quando alguém abre o app pela primeira vez depois da mudança, o app deve mostrar o show de 07/11 igual ao de hoje, com todas as letras, cifras e notas.
- Quando o aparelho está sem internet, o app deve abrir com a última lista que ele viu e avisar que está sem conexão.
- Quando alguém tenta alterar algo sem internet, o app deve avisar que precisa de conexão e não alterar nada.
- Quando uma alteração não consegue ser guardada, o app deve avisar quem alterou e manter o que foi digitado.

## Situações especiais
- Sem internet no local: o app abre com a última lista vista naquele aparelho, com letras e cifras, e mostra o aviso de sem conexão.
- A música aberta foi tirada da lista por outra pessoa: o app continua mostrando a música até o músico sair dela; no modo palco, mostra também o aviso de atualização.
- Tela apagando ou app em segundo plano: ao voltar, vale a mesma regra (lista e música aberta atualizam sozinhas; modo palco só com o botão).
- Alterações que estavam só num celular, sem publicar, antes da mudança: pendente de validação (Manoela, Leo e Daniel).

## O que fica de fora
- Alterar sem internet e enviar depois.
- Histórico de quem mudou o quê.
- Desfazer uma alteração de outra pessoa.
- Cadastro ou senha para alterar.

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
### Lista do show
- Mostra: a lista atual e, sem internet, o aviso de sem conexão.
- Deixa de ter: a barra de alterações não publicadas e o botão "Publicar pra todos".
- Textos: "Sem conexão. Mostrando a última lista vista."

### Modo palco
- Mostra: o aviso de atualização, quando outra pessoa alterou algo.
- Permite: atualizar, ficando na mesma música.
- Textos: "A lista foi atualizada." e o botão "Atualizar".

### Qualquer tela em que se altera algo
- Textos: "Sem conexão. Conecte à internet para alterar." e "Suas alterações não puderam ser salvas. O que você digitou continua aqui."

## Dúvidas em aberto
- Alterações que estejam só no celular de alguém, sem publicar: confirmar com a banda antes da mudança (Manoela, Leo e Daniel).
