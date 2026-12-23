# Acabamentos da Lista e do formulário
Fase 2 — Cifra no app · Etapa: Com o architect · Atualizado em 23/12/2026

Três pendências da Fase 1, anotadas pela revisão final. Planejado com Manoela ausente: opção recomendada, seguida em 23/12/2026; Manoela valida depois.

## Para quem é e que problema resolve
Para quem usa o app no celular, no ensaio.
- O topo da Lista ocupa 231 px em 390 px de largura (medida da revisão da Fase 1), com a busca e duas fileiras de filtros: sobra pouco para as músicas.
- O nome do setlist aparece cortado no botão do menu do celular ("Niver Jonas" não cabe).
- "Cancelar" no formulário da música descarta o que foi digitado sem perguntar.

## O que o músico consegue fazer
- Como integrante, quero ver mais músicas na primeira tela da Lista e abrir os filtros só quando preciso.
- Como integrante, quero ler o nome inteiro do setlist em que estou.
- Como quem cadastra, quero ser avisado antes de perder o que digitei.

## Regras
- **Filtros recolhidos no celular.** Abaixo de 720 px, os filtros de pessoa e de situação ficam atrás de um botão "Filtrar", ao lado da busca, como já é no Organizar. Com algum filtro ligado, o botão mostra quantos são e os filtros continuam valendo mesmo fechados. No computador nada muda.
- Abrir e fechar os filtros não é lembrado: o app abre com eles fechados.
- **Nome do setlist no menu.** No celular, o nome do setlist no botão do menu pode ocupar duas linhas, em letra menor quando precisa. Nome que mesmo assim não cabe é cortado com reticências; o nome inteiro continua no topo da Lista.
- **Cancelar que pergunta.** No formulário da música (e no de bloco e pausa), "Cancelar" com algum campo alterado pergunta antes de descartar. Sem alteração, fecha direto, como hoje.

## Quando está pronta
- Quando alguém abre a Lista em 390 px sem filtro ligado, o topo deve ocupar no máximo 150 px e os filtros não devem aparecer.
- Quando alguém toca em "Filtrar", o app deve mostrar as duas fileiras de filtros; ao tocar de novo, esconder.
- Quando há 2 filtros ligados e os filtros estão fechados, o botão deve mostrar "Filtrar · 2" e a Lista deve continuar filtrada.
- Quando o setlist se chama "Niver Jonas", o botão do menu em 390 px e em 360 px deve mostrar o nome inteiro.
- Quando alguém muda o título no formulário e toca em "Cancelar", o app deve perguntar; "Continuar editando" volta ao formulário com o que foi digitado, e "Descartar" fecha sem gravar.
- Quando alguém abre o formulário e toca em "Cancelar" sem mexer, o app deve fechar sem perguntar.

## Situações especiais
- Setlist sem ninguém e sem música: a Lista não mostra o botão "Filtrar" (hoje os filtros já somem).
- "Minhas pendências" sem ninguém escolhido em "Quem é você?": continua perguntando antes de filtrar.
- Janela que passa de 390 px para 1280 px com os filtros fechados: no computador eles aparecem, como hoje.
- Nome de setlist muito comprido ("Aniversário de casamento da Fernanda"): duas linhas e reticências.
- Formulário alterado e troca de música, de modo ou de setlist: continua valendo o aviso de hoje ("Salve ou cancele a edição antes de trocar.").

## O que fica de fora
- "Mover para o bloco…" no celular.
- Redesenho da tela da música no ensaio e do formulário de editar (pedem mockup).
- Lembrar os filtros de um dia para o outro.

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
### Lista (celular)
- Mostra: a busca e o botão "Filtrar", com a contagem de filtros ligados.
- Permite: abrir e fechar os filtros.
- Textos: "Filtrar", "Filtrar · <n>" (o Organizar já usa "Filtrar").

### Menu (celular)
- Mostra: o nome do setlist em até duas linhas.

### Formulário
- Permite: "Cancelar" com pergunta quando algo mudou.
- Textos: "Descartar o que você mudou?", "Continuar editando", "Descartar".

## Dúvidas em aberto
- Os textos novos: pendente de validação (Manoela).
- Esconder os filtros de pessoa no celular (hoje ficam sempre à vista): opção recomendada; Manoela valida no ensaio.
