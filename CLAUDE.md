# Setlist App

<!--
Notas para quem mantém este arquivo (comentários HTML não entram no contexto do Claude):
- Manter abaixo de 100 linhas. Cada linha é lida em toda conversa; arquivo longo é obedecido pior.
- Só acrescentar uma linha quando o Claude errar a mesma coisa duas vezes ou quando houver uma decisão que ele não deduz do repositório.
- Regras concretas, sem IMPORTANT/MUST em caixa alta. Regra que nunca pode falhar vira hook.
- Citar arquivos pelo caminho, sem @: com @ o arquivo carrega em toda conversa.
- Revisar de tempos em tempos com /doctor (regras contraditórias ou desatualizadas).
- Adaptado do CLAUDE.md do MACCS Finanças em 22/12/2026.
- Pendente de validação (Manoela): como o app passa a guardar mais de um show; onde estão as decisões que o código cita por código (D-01, D-04, D-05, RE-01, RE-02, RE-05).
-->

App web com a ordem dos shows da banda Nota 6. É genérico, para vários shows: o repertório que está hoje no arquivo (show "Niver Jonas") é só o primeiro. Cada show tem músicas em blocos e pausas, quem canta, tom original e tom do show com a cifra transposta, letra, cifra, notas e um modo palco para ler no celular enquanto toca.

## Como o app funciona

- O app inteiro é o `index.html`: HTML, CSS, JavaScript e os dados do show, sem biblioteca (exceção abaixo, em "Padrões de código") e sem etapa de montagem. Ele é publicado no Vercel (serviço de hospedagem de sites) e a banda abre pelo link, sem login. O mockup das telas é que é um artefato do Claude.
- Até a versão 26, o repertório fica no bloco `<script id="estado-inicial">` do próprio arquivo e o que cada pessoa altera fica só no `localStorage` (memória do navegador) do celular dela. Na Fase 1 os dados passam para o Firebase (banco de dados do Google); o formato está em `docs/tecnico/arquitetura.md`.
- Por isso a cópia local do `index.html` pode estar atrás da publicada. Antes de alterar o arquivo, confirme com Manoela que ele é a versão mais recente.
- Não altere músicas, tons, cantores, letras ou notas dos dados sem pedido explícito. O repertório é da banda.
- Não escreva letras nem cifras de memória: elas entram pelo que a banda cola no app.

## Onde fica cada coisa

- O repositório é a fonte da verdade. Consulte os arquivos abaixo quando o assunto pedir; não suponha o que está neles.
- Decisões em vigor: `docs/memoria/decisoes.md`. Leia antes de propor algo que possa contrariá-las.
- Aprendizados e erros das skills: `docs/memoria/aprendizados.md`.
- Esses arquivos e as demais pastas de `docs/` são criados pelas skills na primeira vez que forem usados, com o ok de Manoela. Se ainda não existirem, é porque nada foi registrado.

## Como trabalhar com Manoela

- Tudo em português. Ela entende inglês e espanhol: não traduza material nessas línguas.
- Resposta direta e curta, explicação simples, em markdown.
- Termo técnico vem, na primeira vez, com explicação simples entre parênteses e com o nome real do produto.
- Se não entendeu o pedido, não sabe a resposta ou não consegue fazer, diga e pergunte. Não invente.
- Não concorde só porque ela afirmou: questione e procure uma fonte que confirme.
- Todo número ou fato musical (tom original de uma gravação, por exemplo) vem com fonte verificável citada. Sem fonte, escreva "não medido" ou "não confirmado".
- O que falta vira `pendente de validação`, com o nome de quem resolve.
- Decida sozinho, conferindo antes ("essa é mesmo a melhor decisão para o objetivo do projeto?"): nomes no código, ordem e títulos de seções, correção de digitação, qual skill usar, subagente ou sessão separada, divisão de uma tarefa do plano em passos, escolha entre formas equivalentes de código e comandos que só leem.
- Pergunte antes de: criar arquivo novo (a não ser que um plano aprovado por ela já o preveja), mudar uma regra aprovada no `CLAUDE.md` ou numa skill, mudar uma decisão de `docs/memoria/decisoes.md`, escrever texto que o músico vê no app, mexer nos dados do show, apagar arquivo, publicar o app e qualquer coisa que custe dinheiro. Fora dessas duas listas, pergunte.
- Nada de gambiarra (solução improvisada que contorna o problema) sem autorização dela.

## Conversas

- Cada conversa tem um objetivo. Quando ele for atingido, sugira arquivar a conversa.
- Atividades paralelas, ou que gastariam muito contexto, vão para outra sessão ou para um subagente.
- Ao fim de cada entrega na conversa, liste as pendências da conversa, acumuladas. Uma pendência só sai da lista quando for resolvida.

## Fluxo de trabalho

As skills ficam em `.claude/skills/`; o catálogo completo está em `.claude/skills/skill-builder/references/catalogo.md`. Antes de qualquer tarefa, veja se alguma skill cobre.
- Decidir algo em aberto: `interviewer`. Referências da web: `researcher`.
- Planejar: `product-planner` (visão e fases) → `feature-planner` (cada funcionalidade) → `architect` (plano técnico).
- Construir: `developer` (lógica e dados) e `frontend-developer` (telas) → `reviewer` (verificações e revisão antes do pull request).
- Ao longo do caminho: `music-expert` (tom, transposição, cifra, vozes), `memory-keeper` (decisões e aprendizados). Criar ou corrigir uma skill: `skill-builder`.
- O fluxo é proporcional: um ajuste pequeno e sem dúvida pode ir direto ao `developer` ou ao `frontend-developer`, dizendo antes o que vai mudar.
- Cada etapa passa o trabalho por arquivos no repositório. Ao mudar de etapa, use `/clear` ou abra uma conversa nova: fica mais barato e rápido, e nada se perde.

## Organização do repositório

- Não crie pasta, tipo de arquivo ou padrão de organização novo sem a aprovação de Manoela. Ela quer o repositório conciso e quer saber sempre onde fica cada coisa.
- O app continua sendo um arquivo só. Separar CSS, JavaScript ou dados em outros arquivos é decisão dela.

## Padrões de código

Valem para todo código do projeto. O `index.html` já tem um jeito próprio; siga-o em vez de trazer outro.

- Ao escrever ou mudar código, mesmo fora da skill `developer`, siga as regras permanentes de `.claude/skills/developer/SKILL.md`.
- Nomes de funções e variáveis em português, em camelCase (decisão de Manoela em 22/12/2026), como já estão: `transporAcorde`, `renderLista`.
- JavaScript puro, no estilo do arquivo (`var` e `function`, dentro da função que envolve todo o script), sem biblioteca. Única exceção: a pdf.js (biblioteca da Mozilla que lê PDF), só para importar o PDF de cifra do Cifra Club, carregada na hora de importar (decisão de Manoela em 23/12/2026). Outra biblioteca é decisão dela.
- Comentários em português. O arquivo é dividido em seções com uma divisória: `/* ===== transposição ===== */`. Código novo entra na seção certa ou ganha uma seção com divisória igual. Códigos como `(D-01)` nas divisórias apontam decisões antigas; não invente códigos novos.
- Antes de cada função nova, um comentário (o código que já existe não tem; não saia comentando as funções antigas): `// função transporAcorde: recebe um acorde e os semitons e devolve o acorde transposto, inclusive o baixo depois da barra.`
- Comente as lógicas que não são óbvias, explicando o porquê.
- Cores, fontes e área de toque vêm das variáveis CSS do `:root`. O tema é claro e fixo, a pedido de Manoela.
- Todo texto que vem de fora (digitado, colado ou dos dados) passa por `esc()` antes de virar HTML.
- Antes de criar uma função, procure no código algo que já faça o mesmo. Se for a mesma regra (muda pelo mesmo motivo), generalize a função existente em vez de copiar. Se for só parecido, mantenha separado. Um trecho repetido da mesma regra vira função já na segunda vez.

## Git e GitHub

- O projeto usa o GitHub (decisão de Manoela em 22/12/2026, no lugar do GitLab). Desde 23/12/2026 a pasta é um repositório Git ligado a `github.com/manozita/setlist-app`, com a branch principal `main`. O repositório se chama `setlist-app`; a pasta continua `nota-6-show`.
- O repositório é público: nada de senha, chave ou dado pessoal nos arquivos. Exceção: a chave da web do Firebase, que não é segredo (decisão de Manoela em 24/12/2026). Os commits deste projeto usam o e-mail anônimo do GitHub (configuração local do repositório); não troque.
- Nunca envie código direto para a branch principal; toda mudança entra por pull request. Criar branch, abrir pull request e fazer merge são de Manoela.
- O merge na `main` publica o app: desde 23/12/2026 o Vercel está ligado ao repositório e publica sozinho quando o `index.html` muda na `main` (decisão de Manoela). Por isso o merge continua sendo só dela, e nada vai para a `main` sem estar pronto para a banda ver.
