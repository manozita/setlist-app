# Plano técnico: Ajuda

> Mudado em 24/12/2026 pelo plano 13 (front mais direto): a Ajuda virou uma grade de cartões com ícone, sem "Ver o tutorial" e sem miniaturas; o cartão abre a demonstração daquele passo na tela de verdade. Ver [13-front-mais-direto-plano.md](13-front-mais-direto-plano.md).
Planejamento: [09-ajuda.md](09-ajuda.md) · Entrega: Fase 3 · Ajuda (09; o 10 entra depois, com o login), PR #10 · Atualizado em 24/12/2026

Plano escrito em 24/12/2026 com a aprovação geral de Manoela relatada pela sessão "Orquestrar chats e subchats [08] e [09]": pendente de validação (Manoela). Os textos abaixo são proposta; Manoela aprova.

## Resumo da solução
Os passos ficam numa lista no código, `PASSOS_AJUDA`, usada pela Ajuda e, depois, pelo tutorial (documento 10). Cada passo tem `id`, `titulo`, `frase` e uma função `mini(largo)` que devolve o HTML da miniatura. A miniatura é montada com as mesmas classes CSS das telas de verdade (`.rodape`, `.item`, `.bloco`, `.m-rodape`, `.aba`…), com dados de exemplo fixos (`AJUDA_EXEMPLO`), dentro de uma moldura reduzida e sem interação (`inert`, `aria-hidden`), com um destaque (`.ajuda-alvo`) no ponto de toque. Como as classes são as reais, o visual acompanha as mudanças de tela; quem muda uma tela revisa o passo (regra do documento). Por estar dentro do `index.html`, a Ajuda abre sem internet, sem arquivo novo e sem imagens.

Escolha entre as formas de simular (pedido da conversa: avaliar contra imagens):

| Opção | O que é | Prós | Contras |
|---|---|---|---|
| Miniatura com as classes reais (escolhida) | HTML pequeno com os componentes do app e dados de exemplo | acompanha o visual; sem arquivo novo; abre sem internet; nunca mostra o repertório | o conteúdo da miniatura (quais botões aparecem) precisa ser revisto quando a tela muda |
| Imagens (prints) | arquivos PNG ao lado do `index.html` | fiel no dia em que foi tirado | ficam velhas a cada mudança; pedem pasta e arquivos novos; pesam no celular; precisam do app sem internet (item 2) para abrir offline |
| Desenhar a tela inteira de verdade com dados falsos | chamar `renderLista`/`renderMusica` com um estado de exemplo | 100% igual | as funções leem o estado global; trocar o estado arrisca gravar ou misturar com o banco |

## Tarefas
- [x] T1 Dados e passos: `AJUDA_EXEMPLO` (setlist "Show de exemplo", blocos "Abertura" e "Final", músicas "Canção de exemplo", "Outra canção" e "Terceira canção" de "Banda de exemplo", integrantes "Ana" e "Beto", letra "lá lá lá" e acordes C, G, Am, F) e `PASSOS_AJUDA` com os 10 passos abaixo; `miniDoPasso(passo, largo)` devolve a moldura com a miniatura e o destaque. Nenhum dado de exemplo é gravado nem entra no `estado`. — Onde: `index.html`, seção nova `/* ===== ajuda ===== */` depois de `modais` — Depende de: —
- [x] T2 Tela da Ajuda: `abrirAjuda(tema)` usa `abrirModal('Ajuda', …)`: lista de temas (botões) e "Ver o tutorial"; tocar num tema mostra título, miniatura e frase, com "Voltar" para a lista; "Ver o tutorial" mostra os passos em sequência com "Voltar", "Próximo" e a posição ("3 de 10"). A miniatura escolhe o desenho do celular ou do computador por `LARGURA_MENU.matches`. Destaque parado com `prefers-reduced-motion`. — Onde: seção `ajuda`; CSS novo `.ajuda-*` perto do CSS dos modais, só com tokens do `:root` — Depende de: T1
- [x] T3 Entradas: `#btn-ajuda` no menu lateral, antes de `#btn-ajustes` (escondido no celular, como `#btn-ajustes`); "Ajuda" em `.sel-pe` da folha do seletor, junto de "Todas as músicas" e "Ajustes". — Onde: HTML do menu e do seletor, seção `ações` — Depende de: T2

## Passos e textos (proposta)
| # | Título | Frase | Destaque na miniatura |
|---|---|---|---|
| 1 | Escolher o setlist | Toque no nome do setlist para trocar de show. | botão do setlist no menu |
| 2 | Abrir uma música | Toque numa música. No alto, escolha Letra, Cifra ou Notas. | uma linha da Lista; depois as abas |
| 3 | Tom do show | A cifra já abre no tom do show. O tom fica no alto da música. | o tom no alto da música |
| 4 | Passar de música | Toque em Anterior ou Próxima, ou deslize para o lado. No computador, use as setas ← →. | "Próxima ▶" |
| 5 | Ir para uma parte do show | No celular, toque em Ir para e escolha a parte. No computador, as partes ficam no menu, embaixo de Lista. | "Ir para" / índice no menu |
| 6 | Marcar o treino e ver as pendências | Depois de treinar sozinho, toque na situação da música e marque o seu treino. Pendências mostra o que falta para você. | a situação na música; "Pendências" no menu |
| 7 | Palco | No dia do show, toque em Palco. Só as músicas prontas aparecem, na ordem do show. | "Palco" no menu |
| 8 | Importar cifra | Na música, toque em Importar cifra e cole a cifra ou escolha o PDF do Cifra Club. | "Importar cifra" |
| 9 | Organizar | No menu, toque em Organizar para mudar a ordem e os blocos. (Com o documento 11: "Na Lista, toque em Organizar para mudar a ordem e os blocos. No fim, toque em Salvar.") | botão "Organizar" (com o documento 11: no alto da Lista) |
| 10 | Tamanho da letra | Na música, toque em A+ para aumentar a letra e em A− para diminuir. | "A+" |

Os passos 5, 6 e 9 dependem das entregas do menu (06 e 07) e do Organizar com Salvar (documento 11): se a Ajuda entrar antes delas, esses passos descrevem a tela de hoje (passo 9: "No menu, toque em Organizar") e são revistos na entrega que muda a tela.

Outros textos: "Ajuda", "Ver o tutorial", "Voltar", "Próximo", "<n> de 10", "Fechar". Descrição da miniatura para o leitor de tela: "Exemplo da tela: <título do passo>".

Revisto na entrega do documento 11 (PR #12, 24/12/2026): o passo 9 usa a frase "Na Lista, toque em Organizar para mudar a ordem e os blocos. No fim, toque em Salvar."; "Organizar" saiu do menu da miniatura (celular e computador) e foi para o alto da miniatura da Lista, onde fica o destaque do passo. Vale para a Ajuda e para o tutorial, que usam o mesmo `PASSOS_AJUDA`.

## Verificações
- Casos de regra:
  - `PASSOS_AJUDA` tem 10 passos, cada um com `titulo`, `frase` e `mini`, e `mini(false)` e `mini(true)` devolvem HTML sem erro.
  - Nenhuma miniatura contém um título de música ou nome de integrante do banco aberto (comparar com `arvore.musicas` e `estado.pessoas`, quando houver).
  - Abrir e fechar a Ajuda não chama `gravar` (contar chamadas com a gravação bloqueada).
- Roteiros no navegador:
  1. 390 px: seletor → "Ajuda" abre a lista; cada tema mostra miniatura de celular que cabe na largura, sem rolar para o lado.
  2. 1280 px: "Ajuda" no menu lateral acima de Ajustes; miniatura de computador.
  3. "Ver o tutorial": "Próximo" até o 10, "Voltar" até o 1, posição certa.
  4. Modo avião (DevTools offline) com o app aberto: a Ajuda abre inteira.
  5. Teclado: Tab percorre temas e botões; foco visível. Esc não fecha a Ajuda, como os outros modais do app.
  6. Movimento reduzido ligado: destaque sem animação.
- Não precisa de verificação: o visual exato da miniatura (é o CSS das telas, já conferido nelas).

## Dados e publicação
- Formato dos dados: não muda. Os dados de exemplo ficam só no código.
- Depende de internet: não.
- Publicação: nada muda para quem grava ou lê.

## Decisões deste plano
- Seção nova `ajuda` no `index.html`, com divisória igual às outras (o `CLAUDE.md` prevê seção nova para código novo).
- `PASSOS_AJUDA` é a fonte única dos passos, para a Ajuda e o tutorial não se desencontrarem.
