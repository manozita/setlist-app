# Shows por data
Fase 1 — Vários shows e banco de músicas · Etapa: Com o architect · Atualizado em 22/12/2026

## Para quem é e que problema resolve
Para quem monta a lista e para a banda toda. Hoje o app guarda um show só: para montar o de 27/12 seria preciso desmanchar o de 07/11.

## O que o músico consegue fazer
- Como quem monta a lista, quero criar um show com nome, data e local, para montar a lista dele sem mexer nas outras.
- Como quem toca, quero abrir o app e cair no show certo, para não procurar a lista na hora de tocar.
- Como qualquer um da banda, quero rever a lista de um show antigo, para lembrar o que tocamos.

## Regras
- Cada show tem nome, data, local e a sua própria lista (ordem das músicas, blocos e pausas).
- A lista que existe hoje vira o show "Niver Jonas", de 07/11/2026.
- Um show novo começa com a lista vazia.
- Ao abrir, o app mostra o próximo show pela data (hoje ou depois). Se não houver, mostra o mais recente.
- Os shows aparecem em ordem de data, com o próximo em destaque.
- As pessoas da banda (quem canta) valem para todos os shows.
- O tom do show e quem canta são da música, não do show: valem para todos os shows.
- Shows antigos continuam podendo ser alterados.
- Apagar um show pede confirmação e não apaga as músicas do banco.

## Quando está pronta
- Quando alguém cria o show de 27/12, o app deve mostrar a lista dele vazia e manter a de 07/11 como estava.
- Quando alguém abre o app entre hoje e 27/12, o app deve abrir no show de 27/12.
- Quando alguém troca de show, o app deve mostrar nome, data, local e a lista daquele show.
- Quando alguém muda a ordem da lista de um show, o app deve manter a ordem dos outros shows.
- Quando alguém muda o tom do show de uma música que está em dois shows, o app deve mostrar o tom novo nos dois. 🎵
- Quando alguém apaga um show, o app deve pedir confirmação e manter as músicas no banco.

## Situações especiais
- Dois shows no mesmo dia: os dois aparecem; ao abrir, o app mostra o que foi criado primeiro.
- Show sem data: fica no fim da lista de shows e nunca é aberto sozinho.
- Sem internet: dá para trocar entre os shows que aquele aparelho já viu.
- Só existe um show: não dá para apagar o último.
- Alguém troca de show sem querer: o nome e a data do show ficam sempre visíveis no topo da lista.

## O que fica de fora
- Copiar um show para criar outro.
- Arquivar ou esconder shows antigos.
- Tom ou cantor diferente para a mesma música em cada show.

## Regras musicais
Não se aplica. A regra do tom do show, que é da música, fica no documento do banco de músicas.

## O que cada tela precisa ter
### Lista do show
- Mostra: nome, data e local do show aberto.
- Permite: abrir a lista de shows.

### Shows
- Mostra: todos os shows, em ordem de data, com nome, data, local e quantas músicas cada um tem; o próximo em destaque.
- Permite: abrir um show, criar um show (nome, data, local) e apagar um show.
- Textos: "Shows", "Novo show", "Próximo show", "Apagar show" e "Apagar o show <nome>? As músicas continuam no banco."
