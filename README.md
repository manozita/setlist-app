# setlist-app

App web com a ordem dos shows de uma banda (hoje, a banda Nota 6), feito para ler no celular enquanto toca.

## Sobre o projeto

É um projeto particular, feito para facilitar os mini shows que fazemos. O objetivo do app também era testar orquestrações e desenvolvimento feitos por IA, com o uso de agentes autônomos.

## O que ele faz

- Mostra as músicas do show em blocos, com as pausas.
- Mostra quem canta cada música, o tom original e o tom do show.
- Transpõe a cifra para o tom do show.
- Guarda letra, cifra e notas de cada música.
- Tem um modo palco, com letra grande para ler durante o show.

## Como é feito

O app inteiro é o arquivo `index.html`: HTML, CSS e JavaScript puro, sem biblioteca e sem etapa de montagem. Para usar, basta abrir o arquivo no navegador.

## Organização

- `index.html`: o app.
- `index-v26.html`: cópia da versão 26, guardada como referência.
- `docs/`: planejamento e decisões técnicas.
- `.claude/` e `CLAUDE.md`: instruções para o Claude Code, usado no desenvolvimento.
