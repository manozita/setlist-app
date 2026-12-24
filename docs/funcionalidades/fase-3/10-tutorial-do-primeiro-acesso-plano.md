# Plano técnico: Tutorial do primeiro acesso

> Mudado em 24/12/2026 pelo plano 13 (front mais direto): depois de "Você canta, toca ou os dois?", os passos deixam as miniaturas e viram uma demonstração na tela de verdade, em modo de teste (nada é gravado, o passo avança com o toque no ponto destacado). Gatilho e marca `tutorialVisto` não mudaram. Ver [13-front-mais-direto-plano.md](13-front-mais-direto-plano.md).

> Com a saída do login (plano 12, decisão de Manoela em 24/12/2026), o tutorial abre depois da primeira escolha de "Quem é você?" e na primeira árvore inteira de cada abertura, para quem tem nome e ainda não viu; não depende mais de entrar com e-mail e senha. O que este plano diz sobre a entrada vale para essa escolha.
Planejamento: [10-tutorial-do-primeiro-acesso.md](10-tutorial-do-primeiro-acesso.md) · Entrega: com o login (documento 01), PR #11 (rascunho, sobre o #10) · Atualizado em 24/12/2026

Esboço escrito em 24/12/2026 com a aprovação geral de Manoela relatada pela sessão "Orquestrar chats e subchats [08] e [09]": pendente de validação (Manoela). **Não pode ser construído antes do plano do login**: as tarefas T2 e T3 dependem de como o login guarda a entrada e a pessoa.

## Resumo da solução
O tutorial reaproveita `PASSOS_AJUDA` e a tela de passos da Ajuda (plano 09), com um passo a mais no começo: a escolha do tipo (plano 07). A marca de "visto" fica no banco, na pessoa, para valer em todos os aparelhos dela.

## Tarefas
- [x] T1 `abrirTutorial()`: passo do tipo (marcadores "Cantor" e "Musicista", "Próximo" só com um marcado, grava `pessoas/<id>/tipos` pelo caminho do plano 07) e depois os passos de `PASSOS_AJUDA` com "Pular" e, no último, "Começar". — Onde: seção `ajuda` — Depende de: plano 09 (T1, T2) e plano 07 (T3)
- [x] T2 Marca de visto: `pessoas/<id>/tutorialVisto: true`, gravada ao tocar em "Pular" ou "Começar". Ausente = não visto. — Onde: seção `ajuda` — Depende de: plano do login (a pessoa vem da conta, não de "Quem é você?")
- [x] T3 Quando abrir: depois da entrada confirmada pelo login, com a Lista na frente, se a pessoa da conta não tem `tutorialVisto`; nunca com o Palco ou uma música aberta (reaproveitar `listaNaFrente()`). — Onde: `abrirTutorialSePrecisa()`, pronta no #11; falta a ligação no #8: `depoisDeEntrar(){ abrirTutorialSePrecisa(); }` — Depende de: plano do login

## Verificações (a completar com o plano do login)
- Casos de regra: `deveAbrirTutorial({tutorialVisto:true}, listaNaFrente)` → falso; sem a marca e com a Lista na frente → verdadeiro; com o Palco → falso.
- Roteiros: primeira entrada mostra o tipo e os passos; "Pular" não volta nem em outro aparelho; app fechado no meio volta na próxima entrada com o tipo marcado.

## Dados e publicação
- Formato dos dados: `pessoas/<id>/tutorialVisto` (opcional). Ausente = não visto: na estreia do login, todos veem uma vez, como diz o documento 01.
- Depende de internet: a primeira entrada já pede internet; a marca de visto é gravada como as outras gravações.
- Publicação: entra junto com o login.

## Decisões deste plano
- Com o Palco, uma música, uma janela, o seletor, o Organizar ou a busca na frente quando a entrada é confirmada, o tutorial espera a Lista voltar à frente e abre nessa hora (decisão de Manoela, 24/12/2026).
- Sem internet e sem tipo escolhido, o primeiro passo fica parado até a conexão voltar; é caso raro, porque a primeira entrada já precisa de internet (decisão de Manoela, 24/12/2026).
- O código ficou numa seção própria, `/* ===== tutorial do primeiro acesso ===== */`, depois da seção `ajuda`.
