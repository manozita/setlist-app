# Minhas pendências e tipo de integrante

> Desfeito em parte em 24/12/2026 pelo plano 13 (front mais direto): saíram o botão Pendências, o contador e o filtro Minhas pendências. O tipo Cantor/Musicista e a regra de quem participa do treino continuam. Ver [13-front-mais-direto-plano.md](13-front-mais-direto-plano.md).
Fase 3 — Pronto para a banda · Etapa: Com o architect · Atualizado em 24/12/2026

Decisões de Manoela em 23/12/2026: "Pendências" é um 4º botão, com o número, no menu de baixo do celular (muda a decisão do documento 11, que deixava só seletor, Palco e Lista). Cada integrante é Cantor, Musicista ou os dois. Quem é só Cantor não tem pendência nas músicas em que não canta, porque não participa delas; Musicista sempre participa. A contagem do treino segue a mesma regra. O tipo é escolhido no primeiro acesso (login) e muda em Ajustes. Em "quem canta" só aparecem os cantores. Manô e Leo são Cantor; os outros integrantes de hoje, Musicista. As opções marcadas com (rec.) foram escolhidas pela recomendação em 24/12/2026, com a aprovação geral de Manoela relatada pela sessão "Orquestrar chats e subchats [08] e [09]": pendente de validação (Manoela).

## Para quem é e que problema resolve
Para cada integrante, antes do ensaio. Hoje "Minhas pendências" é um filtro escondido em "Filtrar" e conta todas as músicas em treino que a pessoa não marcou, até as que ela nem canta. Quem só canta fica com uma lista de pendências que não são dela, e a contagem do treino ("2/5") nunca chega ao total.

## O que o músico consegue fazer
- Como integrante, quero ver no menu quantas músicas ainda preciso treinar neste setlist e chegar a elas com um toque.
- Como quem só canta, quero que só as músicas em que eu canto contem como minhas.
- Como integrante, quero dizer se canto, toco ou os dois, e mudar isso depois.

## Regras
### Tipo de integrante
- Cada integrante é Cantor, Musicista ou os dois, e tem pelo menos um tipo.
- Participa de uma música: o Musicista, sempre; quem é só Cantor, só quando está em "quem canta" dela.
- O tipo é escolhido no primeiro acesso, com o login (documento 10), e muda em Ajustes, na lista das pessoas. Até o login entrar, só em Ajustes.
- Integrante sem tipo guardado (todos os de hoje, antes de alguém escolher) conta como Musicista, para nunca esconder uma pendência. (rec.)
- Pessoa nova criada em Ajustes vem como Musicista. (rec.)
- Integrantes de hoje: Manô e Leo, Cantor; os outros, Musicista (resposta de Manoela). Como "sem tipo" já conta como Musicista, só Manô e Leo precisam ser marcados, em Ajustes, depois da entrega.

### Treino e "quem canta"
- A contagem do treino ("2/5") e o "Falta X" ao passar para Ensaio contam só quem participa da música.
- A escolha de "quem canta" mostra só quem é Cantor (inclusive quem é os dois). Os filtros de pessoa da Lista também mostram só os cantores.
- Música que já tem em "quem canta" alguém que não é Cantor: o nome continua lá e conta como quem canta. No formulário, ele aparece marcado e dá para desmarcar, mas não para marcar de novo. Nenhum dado muda sozinho. (rec.)

### Pendências
- Pendência é uma música do setlist aberto, em Treino individual, de que a pessoa participa e cujo treino ela ainda não marcou.
- **Computador:** "Minhas pendências", com o número, no menu lateral, abaixo do índice dos blocos (documento 06) e antes do separador.
- **Celular:** um 4º botão "Pendências", com o número, no menu de baixo: seletor, Palco, Lista e Pendências.
- Tocar abre a Lista com o filtro "Minhas pendências" ligado, o mesmo que já existe em "Filtrar". Enquanto ele está ligado, o menu marca "Pendências", e não "Lista"; tocar em "Lista" desliga o filtro. (rec.)
- Com 0 pendências, o botão fica sem número. (rec.)
- Durante o Organizar com mudanças não salvas, tocar em "Pendências" pergunta antes de sair (documento 11).

## Quando está pronta
- Quando Leo, que é só Cantor, não está em "quem canta" da música X, em Treino individual, X não deve contar nas pendências dele, e o treino de X numa banda de 5 deve mostrar "0/4".
- Quando um Musicista não marcou o treino de X, X deve contar nas pendências dele.
- Quando alguém é Cantor e Musicista, toda música em treino que ele não marcou deve contar como pendência dele.
- Quando a música X tem Leo e um Musicista sem treino marcado e alguém passa X para Ensaio, a pergunta deve citar só quem participa e ainda não marcou.
- Quando alguém marca o treino de uma música, o número de pendências deve diminuir na hora, também nos outros aparelhos.
- Quando alguém toca em "Pendências" (ou "Minhas pendências"), o app deve abrir a Lista só com as pendências dela neste setlist e marcar esse botão no menu.
- Quando o filtro de pendências está ligado e alguém toca em "Lista", o app deve mostrar a Lista inteira.
- Quando alguém escolhe quem canta numa música, a lista de nomes deve mostrar só os cantores.
- Quando alguém muda o tipo de uma pessoa em Ajustes e salva, as pendências e as contagens devem mudar na hora, em todos os aparelhos.
- Quando alguém tenta salvar uma pessoa sem nenhum tipo, o app não deve deixar.

## Situações especiais
- Ninguém escolhido em "Quem é você?" (antes do login): o botão fica sem número; tocar nele pergunta "Quem é você?" e depois filtra, como o filtro faz hoje.
- Pessoa que saiu da banda: as marcações dela são ignoradas, como hoje.
- Música sem ninguém em "quem canta": só os Musicistas participam dela.
- Banda só com cantores e música sem cantor: ninguém participa; o treino mostra "0/0" e a música não é pendência de ninguém.
- No Palco: tocar em "Pendências" leva à Lista.
- Sem internet: o número vem da última lista vista; mudar o tipo pede conexão, como as outras gravações.
- Aparelho com a versão antiga do app aberta: continua contando todos no treino até recarregar; o tipo guardado não atrapalha nada nele.

## O que fica de fora
- Pendências de todos os setlists juntos.
- Tirar a pessoa da banda pelo app (continua fora, como hoje).

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
### Menu
- Mostra: no computador, "Minhas pendências" com o número; no celular, "Pendências" com o número, como 4º botão.
- Permite: tocar para ver as pendências.
- Textos: "Minhas pendências", "Pendências". Para o leitor de tela: "Minhas pendências, <n>".

### Ajustes
- Mostra: a seção "Banda" (antes "Quem canta"), com cada pessoa, a cor e o tipo.
- Permite: marcar Cantor, Musicista ou os dois em cada pessoa; criar pessoa, que vem como Musicista.
- Textos: "Banda", "Cantor", "Musicista", "Marque Cantor, Musicista ou os dois." (erro ao salvar sem tipo).

### Formulário da música
- Mostra: em "Quem canta", só os cantores, mais quem já estava marcado.
