# Catálogo de skills do Nota 6 - Show

Lista as skills do projeto, o que cada uma faz e o fluxo entre elas. Atualize sempre que uma skill for criada, ou quando o papel dela ou o fluxo mudar. Não registre histórico de mudanças aqui.

## Fluxo

```
interviewer      →  início de tarefas com decisões em aberto: coleta as informações antes de definir qualquer coisa
     ↓
researcher       →  quando precisa de inspiração, boas práticas ou confirmar um fato na web
     ↓
product-planner  →  visão, para quem é, metas e fases do app; planeja cada nova fase
     ↓
feature-planner  →  planeja cada funcionalidade da fase atual, pensando primeiro em quem está no palco
     ↓              (se Manoela quiser um mockup, ele é conferido aqui)
architect        →  transforma o planejamento em plano técnico para o developer
     ↓
developer / frontend-developer  →  implementam o plano do architect (lógica e dados / telas)
     ↓
reviewer         →  roda as verificações e revisa com olhos frescos antes do pull request

Consultados ao longo do fluxo:
music-expert     →  regras musicais (tom, transposição, cifra, vozes), revisão ✅/⚠️/⛔ (consultado pelos planners)
memory-keeper    →  guarda só o essencial: decisões importantes e aprendizados (usado por todas as skills)

Fora do fluxo:
skill-builder    →  cria e melhora as skills, usando o interviewer para entrevistar
```

## Skills existentes

| Skill | O que faz | Posição no fluxo |
|---|---|---|
| `skill-builder` | Cria skills novas e melhora as existentes, aplicando as boas práticas e o modelo padrão. | Fora do fluxo; usa o `interviewer` para entrevistar. |
| `interviewer` | Coleta as informações que faltam antes de definir qualquer coisa, com rodadas de 3 a 5 perguntas numeradas, opções e uma recomendação. Não decide, não executa, não salva arquivos; entrega um resumo confirmado. | Início de toda tarefa com decisões em aberto; também chamado por outras skills. |
| `researcher` | Pesquisa na web como outros apps de repertório resolvem algo, boas práticas e fatos musicais (tom original de uma gravação), e entrega um relatório no chat, com fontes e sugestões. Não decide, não salva arquivos e não copia letras nem cifras. | Chamado por Manoela ou por outras skills quando precisam de referências; no fim, aciona o `memory-keeper`. |
| `memory-keeper` | Guarda em `docs/memoria/` (decisoes.md e aprendizados.md) só o que passa em três testes: muda o futuro, não está em outro lugar e dura. Entradas curtas, por tema, sempre com aprovação. Não guarda o repertório, que mora nos dados do app. | Chamado no fim do trabalho das outras skills, quando Manoela pede, ou sozinho ao perceber uma decisão importante. Cada skill lê só as seções do seu tema. |
| `music-expert` | Especialista em música para banda: tom, transposição, sustenido ou bemol, capotraste, formato de cifra e de letra, divisão de vozes e o que funciona no palco. Escreve a seção "Regras musicais" dos planejamentos e revisa com ✅/⚠️/⛔ (veto só no que está musicalmente errado). Não escolhe repertório, tom do show nem quem canta, e não escreve letras. | Consultado pelos planners no início e antes de fechar; também chamado por Manoela ou sozinho quando vê algo musical errado. |
| `product-planner` | Cuida da visão do app e das fases de entrega em `docs/produto/` (`visao.md` e `fases.md`): metas com "como saber se deu certo" e funcionalidades em uma linha, escolhidas por valor, esforço e incerteza, com o próximo show como prazo real. Revisa cada fase quando ela termina. Propõe; Manoela decide. | Depois do `interviewer` e do `researcher`; consulta o `music-expert`; entrega a fase ao `feature-planner`. Entra sozinho só para avisar quando uma decisão muda a visão ou uma fase. |
| `feature-planner` | Planeja uma funcionalidade por vez em `docs/funcionalidades/fase-<n>/<nn>-<nome>.md`: o que o músico consegue fazer, regras, "quando está pronta" verificável, situações especiais (sem internet, música sem cifra, tela apagando) e o que cada tela precisa ter, sem tecnologia. Confere o mockup quando houver. Etapas: Rascunho → Aprovada → Mockup conferido (se houver) → Com o architect. | Depois do `product-planner`; consulta o `music-expert`; entrega ao `architect`. Entra sozinho só para avisar quando uma decisão muda uma funcionalidade planejada. |
| `architect` | Transforma o planejamento num plano técnico (`<nn>-<nome>-plano.md`, ao lado do documento): entregas (uma branch e um pull request), tarefas do tamanho de um commit e a verificação mais simples que prova cada critério, com a seção "Dados e publicação". Mantém `docs/tecnico/arquitetura.md`, que descreve o app de um arquivo só, e propõe a Manoela qualquer mudança difícil de desfazer (biblioteca, formato dos dados, forma de publicar). | Depois do `feature-planner` ("Com o architect"); entrega ao `developer`/`frontend-developer`. Volta quando o `reviewer` aponta desvio de arquitetura. Entra sozinho só para avisar quando algo contraria a arquitetura. |
| `developer` | Implementa a lógica e os dados das tarefas do plano no `index.html`, uma por vez: verificação antes (vendo falhar), código mais simples, conferência completa e um commit por tarefa. Segue os padrões do `CLAUDE.md` e 12 regras contra erros típicos de IA (escopo, testes intocáveis, erro visível, dados do show preservados, biblioteca só com ok, prova antes de "pronto", parar após 3 tentativas). | Depois do `architect`; ao fim da entrega aciona o `reviewer`. Não entra sozinho. |
| `frontend-developer` | Constrói e ajusta as telas com ou sem mockup, com base nos tokens que já existem no `index.html` (variáveis CSS do `:root`): reaproveita classes e componentes, segue as regras do `developer` e 10 regras de tela (tokens, HTML certo, acessibilidade, estados, formulários, leitura no palco, celular primeiro, nada de visual genérico de IA). Sem mockup, propõe primeiro o rascunho em texto. | Depois do `architect`; ao fim da entrega aciona o `reviewer`. Não entra sozinho. |
| `reviewer` | Antes do pull request, roda as verificações e revisa a entrega com olhos frescos (subagente sem a conversa) contra o plano, os padrões e os erros típicos de IA, incluindo o que quebraria no palco. Entrega ⛔/⚠️/💡, só com o que tem certeza. Não corrige. | Depois do `developer`/`frontend-developer`; devolve correções a quem escreveu, desvios ao `architect`; sem pendências, libera Manoela para marcar o pull request como pronto. |

## Skills planejadas (ainda não criadas, na ordem de criação)

Nenhuma no momento.
