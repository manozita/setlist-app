# Plano técnico: Apagar música
Planejamento: [13-apagar-musica.md](13-apagar-musica.md) · Entrega: 7 (Parte B dos ajustes de 23/12) · Atualizado em 23/12/2026

## Resumo da solução
A lógica já existe (`caminhosDeApagarMusica`, `apagarMusica`, `modalApagarMusica`, com casos de regra). Falta pôr o botão em "Todas as músicas" e trocar os textos da janela, que o formulário também usa.

## Tarefas
- [ ] T1 (developer) `textoDeApagar(titulo, shows)`: função pura. Devolve "Apagar <música> de todas as músicas?" e, quando há setlists, " Ela sai de: <setlists>.". `modalApagarMusica` passa a usá-la, com o título "Apagar música", o botão "Apagar" e o aviso "Apagada.". `fecharMusica` só roda se a música estiver aberta. — Onde: `banco de músicas` — Depende de: —
- [ ] T2 (frontend-developer) Coluna `['apagar', 'Apagar', 58]` no fim de `COLUNAS_BANCO`. A largura mínima de "Música" cai de 196 para 138 px, para a soma continuar em 990. No celular, "Apagar" entra em `modalMais` quando a área é "Todas as músicas". — Onde: `modo organização` — Depende de: T1

## Verificações
- Música em dois setlists → caso de regra: `textoDeApagar` cita os dois; sem setlist, só a pergunta.
- Apagar → os casos de regra de `caminhosDeApagarMusica` que já existem.
- Roteiro no navegador, em 390 px e em 1280 px:
  1. "Apagar" numa linha → a pergunta, sem gravar.
  2. "Cancelar" → nada muda.
  3. "Apagar" → a música some de "Todas as músicas" e dos setlists.
  4. O "Apagar" do formulário mostra a mesma janela.
- Roteiro com dois aparelhos: apagar em A com a janela aberta em B → em B, a janela fecha sem erro.
- Não precisa de verificação nova: o apagar em si, que não muda.

## Dados e publicação
- Formato dos dados: não muda.
- Depende de internet: só para apagar (como hoje).
- Publicação: com a Fase 2.
