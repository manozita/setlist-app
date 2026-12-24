# Apagar música
Fase 2 — Cifra no app · Etapa: Com o architect (plano em `-plano.md`) · Atualizado em 23/12/2026

Decisão de Manoela em 23/12/2026: apagar fica em "Todas as músicas", apaga a música do banco e de todos os setlists, e pede confirmação antes: "Apagar <música> de todas as músicas?".

## Para quem é e que problema resolve
Para quem cuida do repertório. Hoje só dá para apagar uma música abrindo a música, tocando em "Editar" e indo até o fim do formulário. Uma música criada por engano ou repetida precisa sair do banco sem esse caminho.

## O que o músico consegue fazer
- Como quem cuida do repertório, quero apagar uma música direto em "Todas as músicas", sabendo antes de quais setlists ela sai.

## Regras
- **Onde.** Em "Todas as músicas": no computador, um botão "Apagar" no fim de cada linha da tabela; no celular, "Apagar" na janela que abre ao tocar no cartão (ao lado de "Abrir"). No Organizar do setlist continua só o "Tirar", que tira do setlist sem apagar.
- **Confirmação:** a janela "Apagar música" pergunta "Apagar <música> de todas as músicas?" e, quando a música está em algum setlist, completa: "Ela sai de: <setlists>." Os botões são "Cancelar" e "Apagar".
- **Apagar** tira a música do banco e de todos os setlists numa gravação só, como já acontece hoje pelo formulário. Aviso depois: "Apagada." Sem "Desfazer": a confirmação vem antes.
- **O "Apagar" do formulário da música** passa a usar a mesma janela e os mesmos textos.

## Quando está pronta
- Quando a pessoa toca em "Apagar" numa linha de "Todas as músicas", o app deve perguntar "Apagar <música> de todas as músicas?" antes de qualquer gravação.
- Quando a música está em dois setlists, a pergunta deve dizer quais.
- Quando a pessoa confirma, a música deve sumir de "Todas as músicas" e dos setlists, neste e nos outros aparelhos.
- Quando a pessoa toca em "Cancelar", nada deve mudar.

## Situações especiais
- Música já apagada por outro aparelho com a janela aberta: a janela fecha sem erro.
- Sem internet ou falha ao gravar: o aviso de hoje, e a janela continua aberta.
- Música aberta em outro aparelho: lá ela fecha, como hoje.
- Música mexida no rascunho do Organizar de outro aparelho: o apagar vale (ver Fase 3, documento 11).
- Toque duplo em "Apagar": grava uma vez só.

## O que fica de fora
- Apagar várias de uma vez.

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
### "Todas as músicas"
- Permite: "Apagar" em cada linha (tabela) ou na janela do cartão (celular).
### Janela "Apagar música"
- Textos: "Apagar música", "Apagar <música> de todas as músicas?", "Ela sai de: <setlists>.", "Cancelar", "Apagar", "Apagada."
