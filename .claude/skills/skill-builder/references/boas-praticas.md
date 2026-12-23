# Boas práticas para escrever prompts e skills

Leia este arquivo inteiro antes de escrever ou alterar qualquer skill. Ele resume a pesquisa feita nas fontes oficiais (Anthropic, OpenAI, Google), na skill `skill-creator` da Anthropic, na `writing-skills` do repositório obra/superpowers e em guias da comunidade. As fontes estão no fim.

## Sumário

1. Princípios de escrita de prompts
2. Particularidades dos modelos Claude atuais
3. Anatomia de uma skill
4. Como escrever a description
5. Tom e grau de liberdade
6. Como testar
7. Anti-padrões
8. Skill, subagente, CLAUDE.md ou hook
8c. Custo de tokens e velocidade
9. Padrões do Nota 6 - Show
10. Checklist final
11. Fontes

---

## 1. Princípios de escrita de prompts

- **Seja claro e explícito.** O modelo segue o texto ao pé da letra e não adivinha intenção. Teste mental: uma pessoa sem contexto conseguiria seguir a instrução?
- **Explique o porquê.** Uma regra acompanhada do motivo é melhor generalizada do que uma ordem seca. Exemplo: "não use reticências, porque o texto vai para um leitor de voz".
- **Diga o que fazer, não só o que evitar.** "Escreva em prosa" funciona melhor que "não use listas".
- **Seja verificável.** "Rode `npm test` e mostre a saída" em vez de "teste suas mudanças".
- **Use exemplos poucos e variados** (de 3 a 5), marcados como exemplo. Exemplos parecidos entre si são copiados literalmente.
- **Organize em seções** com cabeçalhos Markdown ou tags XML, usando um só estilo por arquivo.
- **Evite instruções contraditórias.** Diante de um conflito, o modelo escolhe uma das regras de forma arbitrária.
- **Comece mínimo e itere.** Acrescente regras só para falhas que você realmente observou.
- **Poucas regras, cada uma com o motivo.** Um estudo de 2026 mostrou que arquivos de instrução cheios de requisitos não melhoram o resultado e encarecem o trabalho em mais de 20%, porque a IA tenta cumprir tudo (https://arxiv.org/abs/2602.11988). Cada linha precisa justificar o espaço.
- **Escolha a altitude certa.** Nem lógica rígida codificada, nem diretriz vaga: dê heurísticas concretas.
- **O estilo do prompt contamina a saída.** Prompt cheio de Markdown gera resposta cheia de Markdown.

## 2. Particularidades dos modelos Claude atuais

- **Ênfase em excesso atrapalha.** IMPORTANTE, NUNCA e SEMPRE em maiúsculas fazem o modelo aplicar a regra demais. Prefira "Use X quando…" e explique o motivo. Se você estiver escrevendo várias palavras em maiúsculas, é sinal amarelo.
- **Ação vs. sugestão.** "Pode sugerir…?" leva o modelo a só sugerir. "Altere…" leva a implementar. Deixe claro qual dos dois a skill deve fazer.
- **Não use frases antigas de "anti-preguiça"** ("seja minucioso", "não pare", "pense mais"). Hoje elas causam excesso de trabalho.
- **Peça explicitamente** os resumos ou atualizações de progresso que você quer. Os modelos atuais são concisos por padrão.
- **Limite o escopo.** Peça para não criar features, refatorações, abstrações ou validações que não foram pedidas.
- **Investigue antes de responder.** O modelo não deve especular sobre código ou arquivos que não abriu.
- **Confirmação para o que é irreversível.** Apagar, publicar ou fazer push exige perguntar antes.
- **Papel em uma ou duas frases** ajuda. Personas superdetalhadas limitam o modelo.

## 3. Anatomia de uma skill

**Frontmatter**
- O `---` de abertura fica na linha 1. Se o YAML for inválido, a skill perde o acionamento automático.
- `name`: minúsculas, números e hífens, até 64 caracteres. Não pode conter "claude" nem "anthropic".
- `description`: obrigatória na prática, até cerca de 1.000 caracteres (ver seção 4).
- `disable-model-invocation: true` faz a skill rodar só quando Manoela chamar `/nome`. Use em skills com efeito colateral forte (commit, deploy, publicar) ou quando Manoela pedir.
- Campos úteis no Claude Code: `allowed-tools`, `argument-hint`, `model`, `context: fork` (roda isolada num subagente).
- **Uma skill que precisa conversar com Manoela não pode rodar com `context: fork`.** A ferramenta de perguntas (AskUserQuestion) não existe em subagentes.

**Corpo**
- Menos de 500 linhas; o ideal é bem menos.
- As regras mais importantes vão no topo. Depois de uma compactação da conversa, só os primeiros cerca de 5 mil tokens da skill permanecem.
- Escreva regras permanentes ("rode os testes após cada edição"), não passos que valem uma vez só. A skill é lida uma vez e depois fica na memória da conversa.
- Só entra o que o Claude não sabe sozinho. Para cada parágrafo, pergunte se ele justifica o espaço que ocupa.
- Terminologia consistente: um nome para cada coisa, sempre o mesmo.

**Arquivos de apoio** (revelação progressiva)
- `references/` para documentação lida sob demanda e `scripts/` para código executado.
- Referências a um nível de distância do SKILL.md, sem cadeia de arquivos que apontam para arquivos.
- Arquivo com mais de 100 linhas leva sumário no topo.
- Nomes descritivos (`regras-de-validacao.md`, não `doc2.md`).
- Diga no SKILL.md quando ler cada arquivo.

## 4. Como escrever a description

A description é o **único gatilho** da skill: é por ela que o Claude decide se a skill entra.

Fórmula adotada no projeto: **o que faz, em uma frase curta, depois "Use quando…" com os gatilhos e, no fim, "Não use para…".**

- Escreva em terceira pessoa, nunca "eu posso…" ou "você pode…".
- Use as palavras que Manoela diria naturalmente, mais sinônimos e sintomas ("está errando", "esqueceu").
- **Não resuma o passo a passo na description.** Num teste da `writing-skills`, o agente seguiu o resumo e ignorou o corpo da skill.
- Termine com "Não use para…", nomeando o que parece da skill mas é de outra. Isso evita que ela entre na hora errada.
- Seja um pouco insistente. O Claude tende a não acionar skills, então vale dizer "mesmo que não mencione X explicitamente" quando fizer sentido.
- Se a skill aciona demais, deixe a description mais específica. Se aciona de menos, acrescente as palavras do usuário.

Exemplos:
- Ruim: "Ajuda com documentos." (vago)
- Ruim: "Use para qualquer coisa de código." (amplo demais)
- Ruim: "Lê a spec, gera o plano, valida com o usuário e salva em docs/." (resume o fluxo)
- Bom: "Gera mensagens de commit a partir do diff. Use quando Manoela pedir para commitar, escrever mensagem de commit ou revisar o que está staged."

## 5. Tom e grau de liberdade

- Use o imperativo, de forma direta, sempre com o porquê.
- Ofereça um caminho padrão e uma saída para exceções, em vez de cinco opções equivalentes.
- Ajuste o grau de liberdade ao risco:
  - **alto** (heurísticas em texto): quando várias abordagens são válidas, como planejar ou revisar;
  - **médio** (passos ou pseudocódigo): quando existe um jeito preferido;
  - **baixo** (comando exato): para operações frágeis, como migrations.
- Case a forma da regra com a falha:
  - o modelo viola a regra sob pressão → proibição explícita com motivo;
  - a saída sai no formato errado → receita positiva ou template;
  - o modelo esquece um elemento → campo obrigatório no template.

## 6. Como testar

O projeto usa **teste leve**:
1. Escolha 3 cenários realistas: um pedido que deve acionar a skill, um caso de borda (como uma entrada que ainda não existe) e um "quase acerto" que não deve acionar.
2. Use um subagente que lê a skill e descreve, passo a passo, o que faria, sem criar arquivos.
3. Observe o que ele leu, ignorou ou entendeu errado.
4. Corrija o mínimo necessário e generalize. Não ajuste a skill só para passar no cenário, porque ela será usada em muitas situações diferentes.

Para uma skill que conversa com Manoela, o subagente descreve as perguntas que faria e o momento de cada uma, já que ele mesmo não pode perguntar.

## 7. Anti-padrões

- Description vaga, ampla demais, em primeira pessoa ou que resume o fluxo.
- Explicar o óbvio ou encher de prosa.
- Regras em maiúsculas empilhadas, ou ameaças.
- Uma regra nova a cada erro sem rever o conjunto, o que gera contradições.
- Descrever estrutura de pastas ou código que o Claude consegue ler sozinho.
- Informação com data que vai envelhecer.
- Referências aninhadas e arquivos com nomes genéricos.
- Skill com efeito colateral que pode ser acionada sozinha sem querer.
- Achar que uma skill garante uma regra. O que precisa valer sempre vira hook.
- Duas skills com papéis sobrepostos. Cada skill tem um papel só.

## 8. Skill, subagente, CLAUDE.md ou hook

- **CLAUDE.md**: fatos e regras que valem em toda sessão (comandos, convenções). Menos de 200 linhas.
- **Skill**: procedimento ou papel repetível, carregado sob demanda.
- **Subagente**: tarefa isolada que lê muito e devolve só um resumo, ou trabalho em paralelo. Não conversa com Manoela.
- **Hook**: o que precisa acontecer sempre, de forma determinística. Instrução em skill ou CLAUDE.md pode ser esquecida numa conversa longa; hook não.
- **Tarefa ou documento**: o que acontece uma vez só. Skill é para trabalho que se repete. Exceção do projeto: um roteiro que roda uma vez por projeto novo, com `disable-model-invocation: true`, para não ocupar as outras conversas.

**Skill chamando skill.** É instável no Claude Code: há relatos de a skill principal parar depois que a outra termina, e uma skill com `disable-model-invocation` recusa ser chamada por outra. Prefira a passagem por instrução ("acione a skill X"), que deixa a conversa seguir com a próxima skill.
- **MCP**: conecta o Claude a dados e serviços (o Figma ou o GitHub, por exemplo). A skill ensina o que fazer com eles.

## 8c. Custo de tokens e velocidade

- **A descrição é custo fixo.** Nome e descrição de toda skill ficam em toda conversa, e a lista inteira tem um limite (cerca de 1% do contexto); passando dele, as descrições são cortadas. Mantenha cada descrição com cerca de 300 a 400 caracteres, com as palavras que acionam a skill no começo. Entre aspas simples no frontmatter, para o YAML não quebrar com ":".
- **O corpo fica na conversa até o fim** depois de carregado. Corte o que o Claude já sabe; material longo e usado de vez em quando vai para `references/`, que só custa quando é lido.
- **Subagentes custam caro:** um agente gasta cerca de 4 vezes os tokens de um chat, e vários agentes, cerca de 15 vezes. Use só para trabalho paralelo e grande ou para revisão independente, com o menor número que resolve.
- **Modelo mais barato para buscar e ler:** subagentes de pesquisa, leitura e testes leves usam `model: sonnet`. Síntese, decisões e revisão de código ficam com o modelo principal.
- **Uma conversa por etapa:** como as skills passam o trabalho por arquivos, ao mudar de etapa vale `/clear` ou uma conversa nova, para não acumular skills na mesma conversa.
- **Portões só onde importa:** aprovação para decisões e para o que não tem volta. Junte aprovações pequenas numa mensagem só, porque aprovar coisa demais vira clique automático.
- **Medir:** `/usage`, `/context` e `/skill-doctor` mostram o gasto e as skills nunca usadas.

## 9. Padrões do Nota 6 - Show

Toda skill do projeto segue estes padrões, já combinados com Manoela:
- **Dúvidas passam pelo `interviewer`; aprovação de um texto pronto é pedida direto.**
- **Nada é gravado sem o ok de Manoela,** mostrando o texto completo (ou o trecho antes e depois) no chat.
- **Entrar sozinha só para avisar,** em uma linha, sem alterar nada. Se o `memory-keeper` também for entrar, os avisos vão juntos numa mensagem só.
- **Linguagem simples,** com os termos técnicos explicados entre parênteses. Quem usa o app são os músicos da banda, no palco: vale o termo que a banda usa (tom, cifra, bloco), não o de teoria musical nem o de programação.
- **O que fazer quando uma entrada não existe** (primeira vez, arquivo faltando) fica escrito na skill.
- **O repositório é a fonte da verdade.** O repertório (músicas, tons, letras, cifras) mora nos dados do app, dentro do `index.html`; as skills não o copiam para outros documentos.
- **Proporcional ao tamanho do app.** O Nota 6 - Show é um arquivo só, usado pela banda em vários shows. Documento, teste ou etapa só entra quando evita um erro no palco ou uma dúvida real.
- **Letra e cifra vêm do que a banda cola no app.** Nenhuma skill escreve letra de música de memória, porque são obras com direito autoral e a IA erra versos.
- **Decisões importantes vão para o `memory-keeper`,** uma linha cada.

## 10. Checklist final

Antes de entregar uma skill, confira:
- [ ] Frontmatter válido; `name` em inglês com hífens.
- [ ] Description com "o que faz" + "Use quando…" + "Não use para…", sem resumir o fluxo, com cerca de 300 a 400 caracteres e entre aspas simples.
- [ ] Subagentes só onde valem, com `model: sonnet` para busca e leitura.
- [ ] As oito seções do modelo padrão, nesta ordem e só elas.
- [ ] Regras mais importantes no topo, cada uma com o porquê.
- [ ] "O que NÃO faz" claro, sem sobrepor o papel de outra skill.
- [ ] Saídas com pasta e formato definidos.
- [ ] Passagem para a próxima skill descrita.
- [ ] Sem ênfase em maiúsculas desnecessária, sem contradições, sem o óbvio.
- [ ] Menos de 500 linhas; material longo em `references/`.
- [ ] Padrões do Nota 6 - Show (seção 9) aplicados.
- [ ] O que fazer quando uma entrada não existe está escrito.
- [ ] Inspirações citadas no comentário abaixo do frontmatter.
- [ ] Teste leve com 3 cenários feito e mostrado a Manoela.
- [ ] Catálogo atualizado.

## 11. Fontes

- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview
- https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
- https://code.claude.com/docs/en/best-practices
- https://code.claude.com/docs/en/skills
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
- https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills
- https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md
- https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md
- https://agentskills.io/skill-creation/optimizing-descriptions
- https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide
- https://developers.openai.com/cookbook/examples/gpt4-1_prompting_guide
- https://www.humanlayer.dev/blog/writing-a-good-claude-md
