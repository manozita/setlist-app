# Inspirações por papel

Este arquivo mostra o que as skills e frameworks mais populares da web fazem em cada papel. Use como ponto de partida ao criar uma skill: **o que Manoela decidir na entrevista prevalece sobre qualquer inspiração daqui.**

## Sumário

1. Padrões que valem para todos os papéis
2. Interviewer
3. Researcher
4. Planner (negócio e produto)
5. Architect
6. Developer
7. Frontend developer (a partir do Figma)
8. Registro de decisões e aprendizados
9. Erros da IA no código e como evitar
10. Testes
11. Revisor (reviewer)
12. Git e entregas
13. Fontes

---

## 1. Padrões que valem para todos os papéis

- **A passagem entre papéis é feita por arquivos markdown no repositório,** não pelo chat. Exemplo: o planner gera a spec, o architect lê a spec e gera o plano, o developer lê o plano. Todos os frameworks pesquisados fazem assim (BMAD, superpowers, Spec Kit, Agent OS, Kiro).
- **Cada papel tem fronteiras claras.** O planner não decide tecnologia. O architect não escreve código e não decide produto. O developer não muda nada fora do plano.
- **Portões de aprovação humana** entre as etapas. Nada avança sem o "ok" explícito de quem decide.
- **"Done" quem decide é a pessoa.** No BMAD v7, o developer termina em "construído", e só o usuário marca como concluído.

## 2. Interviewer

**O que os melhores fazem**
- **Leem antes de perguntar** (superpowers brainstorming, "Look Before You Ask"). Não perguntam o que o código ou a conversa já responde.
- **Só perguntam o que muda o resultado.** Quando a resposta não mudaria nada, o agente afirma uma proposta com o motivo e deixa o usuário corrigir.
- **Cada pergunta vem com uma recomendação e com o motivo de importar** (Spec Kit `/clarify`: "Recommended" + "Why it matters").
- **Começam abertos e depois oferecem opções.** Primeiro perguntas abertas, até entender o porquê. Depois opções concretas com prós, contras e recomendação.
- **Devolvem um resumo a cada etapa** (playbacks de 200 a 300 palavras) e perguntam o que está errado ou faltando.
- **Tratam o tema como uma árvore de decisões** (Matt Pocock, `grilling`). Fatos do ambiente o agente descobre sozinho; decisões ficam com o usuário.
- **Registram as respostas** (Spec Kit: seção `## Clarifications` com `Q: … → A: …` e a data).
- **Detectam lacunas por categorias** (Spec Kit): escopo, dados, fluxo de UX, requisitos não funcionais, integrações, casos de borda, restrições, terminologia, critério de pronto.

**Variações de ritmo**
- Uma pergunta por vez (Spec Kit, superpowers, Agent OS).
- Lote numerado das perguntas que já dá para responder, cada uma com resposta recomendada, de modo que "sim" aceita a recomendação (`grilling`).
- Despejo livre do usuário primeiro, depois de 2 a 3 perguntas por turno (BMAD v7).

**Ferramenta AskUserQuestion (Claude Code):** de 1 a 4 perguntas por chamada, com 2 a 4 opções cada. A interface acrescenta sozinha uma opção "Outro" com texto livre. A opção recomendada vai em primeiro e leva "(Recomendado)" no rótulo. A ferramenta não funciona dentro de subagentes.

**Técnicas de produto:** The Mom Test pergunta sobre fatos passados ("me conte a última vez que…"), nunca hipóteses ("você usaria…?"). Jobs To Be Done pergunta qual "trabalho" a pessoa contrata o produto para fazer.

**Anti-padrões:** menus que induzem a escolha, defaults preenchidos em silêncio, tratar um "ok" vago como aprovação, perguntar o óbvio, entrevistar quando não há ambiguidade.

## 3. Researcher

**O que os melhores fazem** (sistema multiagente da Anthropic, skill `deep-research`, GPT Researcher)
- **Classificam a pergunta primeiro:** aprofundar um tema por vários ângulos, cobrir subtemas independentes ou responder algo simples. O esforço acompanha o tipo: uma busca simples precisa de 3 a 10 chamadas, não de uma operação gigante.
- **Começam amplo e vão estreitando.** Consultas curtas, com menos de 5 palavras, sem repetir a mesma consulta.
- **Leem a página inteira,** porque trechos da busca saem de contexto com facilidade.
- **Preferem fontes primárias e autoritativas** a agregadores e sites otimizados para SEO.
- **Registram conflitos entre fontes** em vez de escolher um lado em silêncio. "Não achei fonte confiável sobre X" também é resultado.
- **Não inventam.** Fato sem fonte vai para a seção de lacunas.
- **Dividem em subtemas sem sobreposição** quando usam vários pesquisadores em paralelo, e quem coordena escreve a síntese final.

**Formato de saída típico**
- Conclusão principal primeiro, em um parágrafo.
- De 3 a 5 seções cujos títulos já dizem o achado.
- Fatos com link da fonte.
- Seções de inferências e lacunas.
- Lista de URLs no fim.
- Cinco afirmações bem fundamentadas valem mais que vinte sem fonte.

**Anti-padrões:** muitos agentes para pergunta simples, busca infinita, continuar depois de já ter o suficiente, consultas longas demais, subagentes duplicando trabalho.

## 4. Planner (negócio e produto)

**O que os melhores fazem** (BMAD Analyst e PM, Spec Kit `/specify`, superpowers brainstorming, Agent OS, Kiro)
- **Extraem o "o quê" e o "porquê" com perguntas,** não preenchendo template. Princípio do BMAD: o documento emerge do questionamento.
- **Não decidem pelo usuário** decisões de produto que ele não escolheu.
- **Testam se o problema vale ser resolvido** antes de defender uma solução (Analyst do BMAD) e separam fato de palpite.
- **Escrevem para pessoas de negócio, não para desenvolvedores.** Sem linguagem, framework ou API (checklist do Spec Kit).
- **Cada objetivo tem um sinal mensurável.** Sem isso, o objetivo é cortado ou registrado como pergunta aberta.
- **Não detalham demais o que vem depois.** Nada de especificar épicos futuros antes da hora.

**Saídas típicas**
- PRD com objetivos, requisitos funcionais e não funcionais, metas de UI, épicos e histórias com critérios de aceitação (BMAD).
- Spec por funcionalidade em `specs/NNN-nome/spec.md` (Spec Kit).
- Requisitos no formato "QUANDO [condição] O SISTEMA DEVE [comportamento]" (Kiro, notação EARS).
- No fim, um bloco de próximos passos para o architect.

## 5. Architect

**O que os melhores fazem** (BMAD Architect, Spec Kit `/plan`, wshobson, VoltAgent)
- **Partem dos requisitos e do código que já existe.** Verificam versões e código atuais antes de recomendar, e dizem quando estão falando de memória.
- **Complexidade proporcional ao risco real e à carga.** Nada de arquitetura distribuída para o que uma solução simples resolve. "Tecnologia chata onde der, empolgante onde precisar" (BMAD v4).
- **Fixam só o que dois desenvolvedores poderiam fazer de jeitos incompatíveis**; o resto fica para depois (BMAD v7).
- **Não inventam esquemas** para funcionalidades futuras.
- **Documento proporcional à mudança.** Uma mudança que cabe nos padrões existentes não precisa de documento de arquitetura.
- **Registram cada decisão com alternativas:** decisão, motivo e alternativas consideradas (Spec Kit `research.md`).
- **Não escrevem código e não se desviam dos padrões do projeto sem sinalizar** (wshobson ship-mate).

**Saídas típicas**
- Documento de arquitetura com stack (a fonte única da verdade), modelos de dados, componentes, APIs, árvore de pastas, padrões de código mínimos, estratégia de testes e segurança.
- Plano para o developer com arquivos a criar e alterar, passos, fluxo de dados, plano de testes e checklist de segurança, terminando em "aguardando aprovação".
- Padrões de código só com o que não é óbvio. "Use SOLID" não entra.

## 6. Developer

**O que os melhores fazem** (BMAD Dev, superpowers, Spec Kit `/implement`, wshobson ship-mate)
- **Seguem o plano em sequência:** ler a tarefa, implementar, testar, validar, marcar como feita.
- **Seguem os padrões do código existente** e reutilizam o que já existe. O plano do BMAD v7 traz um "mapa do código" com o que reutilizar e o que não mudar.
- **Não acrescentam estrutura especulativa** nem abstrações além do pedido.
- **Sem mudanças oportunistas** ("já que estou aqui…"), sem TODO, sem código comentado, sem log de debug esquecido.
- **Param e escalam** quando aparece uma decisão de arquitetura, uma ambiguidade, uma dependência não aprovada ou falhas repetidas (o BMAD para depois de 3 falhas seguidas).
- **Testes:** o superpowers exige o teste antes do código. O BMAD exige um teste para cada caso da matriz de entradas e casos de borda. Se o teste discorda do esperado, nunca se altera a expectativa para bater com o código.
- **Registram o que fizeram:** arquivos alterados e notas de implementação, em modo que só acrescenta.
- **Alertas:** código gerado por IA tende a duplicar e a crescer demais. O BMAD recomenda uma passada de refatoração ao fim de cada épico.

## 7. Frontend developer (a partir do Figma)

**O que os melhores fazem** (Figma MCP oficial e skill `figma-design-to-code`, skill `frontend-design` da Anthropic)
- **Usam o Figma MCP:**
  - `get_design_context`: código de referência;
  - `get_screenshot`: alvo visual;
  - `get_variable_defs`: tokens;
  - `get_metadata`: frames grandes, buscando depois só os nós necessários.
- **Tratam o código que vem do Figma como referência de design, não como código final.** Ele é adaptado à stack e aos padrões do projeto.
- **Traduzem posicionamento absoluto para o layout nativo do projeto** (flex ou grid). O Auto Layout do Figma corresponde a flex.
- **Reutilizam componentes e tokens** do projeto, sem valores fixos no código e sem adicionar novos pacotes de ícones.
- **Dividem telas grandes em partes menores.**
- **O screenshot é o alvo visual,** nunca um asset usado no código.
- **Piso de qualidade:** layout responsivo, foco visível, contraste e respeito a `prefers-reduced-motion`.

**Atenção:** as fontes oficiais da Figma falam em fidelidade visual "1:1" e "pixel-perfect". **Manoela quer o contrário:** bom alinhamento e boa disposição, em vez de copiar proporções exatas. Nenhuma fonte oficial diz isso, então essa regra precisa estar escrita na skill.

**Anti-padrões:** usar o screenshot como imagem, trocar ou redesenhar ícones, valores fixos, ignorar responsividade, selecionar frames gigantes, visual genérico de IA (cards idênticos, animação em toda seção).

## 8. Registro de decisões e aprendizados

- **ADR (Architecture Decision Record):** um arquivo numerado por decisão, com título, contexto, decisão, status e consequências. Numeração nunca reaproveitada. Uma decisão mudada ganha um novo registro que substitui o antigo, sem apagá-lo. Formatos: Nygard (2011) e MADR (`docs/decisions/NNNN-titulo.md`, com opções consideradas).
- **Decisões dentro dos artefatos:** formato "Decisão / Motivo / Alternativas" (Spec Kit). No superpowers, desviar do plano sem registrar a decisão é considerado "decisão tomada em segredo".
- **Aprendizados:**
  - log que só cresce, onde o histórico nunca é reescrito (BMAD `.memlog.md`);
  - erros recorrentes dos agentes registrados como armadilhas;
  - retrospectiva por épico;
  - notas de soluções lidas antes do próximo planejamento (Compound Engineering, `docs/solutions/`).

## 9. Erros da IA no código e como evitar

**Erros mais comuns** (estudos de 2024 a 2026)
- Inventa pacotes e usa funções velhas de bibliotecas (5% a 22% de pacotes inexistentes em estudos).
- "Trapaceia" no teste: escreve no código a resposta esperada ou mexe no teste.
- Esconde erros: bloco de erro vazio, resposta fixa, valor inventado (a falha silenciosa mais comum).
- Mexe fora do escopo, duplica em vez de reaproveitar, vaza senhas, diz "pronto" sem ter rodado nada.
- Contas com número quebrado (dinheiro com vírgula) e datas sem fuso.

**Regras que as melhores skills usam**
- Anthropic: solução geral para todos os casos, nunca para os testes; se o teste estiver errado, avisar. Não especular sobre código que não abriu. Só o pedido.
- GitHub (2.500 repositórios): nunca remover teste que falha sem autorização; pedir antes de dependência nova; nunca commitar segredos.
- superpowers: teste antes e ver falhar; prova antes de "pronto"; suíte inteira; parar depois de 3 correções sem sucesso.
- Poucas regras, com motivo; o que precisa valer sempre vira hook.

## 10. Testes

- "Escreva testes. Não muitos. A maioria de integração" (Kent C. Dodds, troféu de testes). Unitário para lógica pura; ponta a ponta só para os fluxos críticos.
- Testar comportamento, não implementação (Google).
- Cobertura serve para achar lacunas, não como meta (Fowler). Mutation testing mede se o teste pega erro (Meta: quase metade dos testes "bons" pela cobertura não pegava).
- Vícios dos testes feitos por IA: teste que calcula o esperado com o próprio código, teste sem conferência, simulação demais (Thoughtworks).
- Cálculos: testes de regra que vale sempre (no Nota 6 - Show, subir e descer o mesmo número de semitons devolve a cifra original).

## 11. Revisor (reviewer)

- superpowers `requesting-code-review`: revisor subagente que recebe só o plano e as mudanças, sem a conversa; problemas por gravidade, com arquivo:linha, motivo e correção; lista o que não julgou.
- Anthropic `code-review`: vários revisores em paralelo, cada achado confirmado antes de entrar; "na dúvida, não aponte"; não aponta estilo nem o que o verificador automático pega.
- Revisor de "olhos frescos" achou mais erros graves que a autorrevisão (estudo de 2026, amostra pequena).

## 12. Git e entregas

As fontes abaixo falam de GitHub, que é o que o Nota 6 - Show usa.

- CCPM: funcionalidade vira issue e tarefas viram sub-issues; commits citam a tarefa. Faz tudo sozinho, o oposto do que Manoela quer.
- Spec Kit: tarefas com código, arquivos, dependência e marcação do que pode ser feito em paralelo.
- Pipeline econômico: rodar só no pull request, em rascunho até ficar pronto, cancelando execuções velhas.
- Ensinar fazendo: quem delega tudo à IA aprende menos (estudo da Anthropic); retirar a ajuda aos poucos.

## 13. Fontes

- BMAD Method: https://github.com/bmad-code-org/BMAD-METHOD
- superpowers: https://github.com/obra/superpowers
- GitHub Spec Kit: https://github.com/github/spec-kit
- Agent OS: https://github.com/buildermethods/agent-os
- Kiro: https://kiro.dev/docs/specs/
- wshobson/agents: https://github.com/wshobson/agents
- VoltAgent subagents: https://github.com/VoltAgent/awesome-claude-code-subagents
- Matt Pocock skills: https://github.com/mattpocock/skills
- Anthropic, sistema multiagente de pesquisa: https://www.anthropic.com/engineering/multi-agent-research-system
- Prompts de pesquisa do cookbook da Anthropic: https://github.com/anthropics/anthropic-cookbook/tree/main/patterns/agents/prompts
- GPT Researcher: https://github.com/assafelovic/gpt-researcher
- Figma MCP: https://developers.figma.com/docs/figma-mcp-server/
- Guia da Figma para MCP: https://github.com/figma/mcp-server-guide
- frontend-design (Anthropic): https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md
- AskUserQuestion: https://code.claude.com/docs/en/agent-sdk/user-input
- ADR (Nygard): https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
- MADR: https://adr.github.io/madr/
- Compound Engineering: https://github.com/EveryInc/compound-engineering-plugin
- Anthropic, boas práticas de prompt: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- GitHub, lições de 2.500 AGENTS.md: https://blog.github.com/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/
- superpowers (TDD, verification, code review): https://github.com/obra/superpowers
- Anthropic, plugin code-review: https://github.com/anthropics/claude-plugins-official
- Kent C. Dodds, Write tests: https://kentcdodds.com/blog/write-tests
- Thoughtworks, TDD com agentes: https://martinfowler.com/articles/exploring-gen-ai/tdd-in-the-agent-loop.html
- CCPM: https://github.com/automazeio/ccpm
