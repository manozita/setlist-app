# Importar cifras em lote
Fase 2 — Cifra no app · Etapa: Com o architect (plano em `-plano.md`) · Atualizado em 23/12/2026

Decisões de Manoela em 23/12/2026: a janela em lote substitui a fila "Falta cifra" e também "Colar várias de uma vez", que sai dos Ajustes; "Cifras" sai do Organizar do setlist e fica só em "Todas as músicas"; cada linha tem o seu "Salvar".

## Para quem é e que problema resolve
Para quem monta o repertório. Hoje "Cifras" abre a fila "Falta cifra", uma música por vez, e colar várias cifras juntas fica escondido nos Ajustes. Com dez PDFs baixados do Cifra Club, a pessoa quer escolher todos de uma vez, ver numa lista o que o app achou de cada um e salvar linha por linha, criando na hora a música que ainda não está no banco.

## O que o músico consegue fazer
- Como quem monta o repertório, quero escolher vários PDFs e colar várias cifras de uma vez para guardar tudo sem abrir música por música.
- Como quem monta o repertório, quero ver a situação de cada cifra (achou a música, música nova, não parece cifra) e salvar cada uma quando estiver certa.
- Como quem monta o repertório, quero criar ali mesmo a música que ainda não existe, só com título e cantor.
- Como quem monta o repertório, quero abrir uma cifra para conferir o tom e o capotraste antes de salvar.

## Regras
- **Onde.** O botão "Cifras" de "Todas as músicas" abre a janela "Importar cifras". O "Cifras" do Organizar do setlist sai. "Colar várias de uma vez" sai dos Ajustes. A fila "Falta cifra" deixa de existir. Nada disso aparece no Palco.
- **O que entra.** Vários PDFs pelo botão "Importar PDF" (até 30 de uma vez, como hoje) e texto colado no campo, com várias cifras ou letras, cada uma depois do nome da música sozinho numa linha, como em "Colar várias" hoje. Dá para juntar PDFs e texto na mesma janela.
- **Uma linha por cifra.** Cada PDF e cada trecho colado vira uma linha da lista, na ordem em que entrou.
- **Achar a música.** O app procura no banco inteiro, sem diferença de acento e maiúscula. No PDF vale o título do alto; dois títulos iguais são desempatados pelo artista. No texto colado, só um nome que já está no banco separa uma cifra da outra.
- **Situação de cada linha:**
  - *Achada*: mostra a música (título · artista), o tom lido e se a música já tem cifra ("Já tem cifra. Salvar vai trocar."). Uma lista deixa trocar a música. "Salvar" guarda a cifra nela.
  - *Música nova*: o título não casou com nenhuma música. A linha mostra os campos Título (preenchido com o título do PDF) e Cantor, os dois obrigatórios. "Salvar" cria a música com a cifra, como a regra "Música nova" do documento 09, agora com o cantor escolhido.
  - *Não parece cifra*: o texto não tem acordes. Com a música achada, o botão é "Salvar como letra" e troca a letra com aviso quando ela já existe ("Já tem letra. Salvar vai trocar."). Sem a música achada, a linha tem os campos de música nova e "Salvar como letra" cria a música com a letra.
  - *Nome repetido no banco* (dois títulos iguais que o artista não desempata): a linha pede para escolher a música na lista e só salva depois disso.
  - *PDF que não deu para ler*: a linha mostra o aviso de erro de hoje e não salva.
- **"Conferir".** Cada linha de cifra com a música achada tem "Conferir", que abre a janela "Importar cifra" daquela música já com o texto, para corrigir o tom, o capotraste e "Importar também como letra". Salvar lá marca a linha como salva.
- **O que "Salvar" grava** é o mesmo que "Importar cifra" de uma música (documentos 02 e 09): a cifra, o tom e o capotraste da cifra, o tom original só quando ele está vazio, e a letra só quando a música ainda não tem letra (para trocar, use "Conferir"). O tom do show nunca muda. O link da cifra do PDF entra quando a música ainda não tem link. A música nova fica fora dos setlists, na situação "Treino individual".
- **Depois de salvar,** a linha mostra "Salva" e não salva de novo. "Remover" tira uma linha da lista sem gravar nada.
- **Duas linhas da mesma música:** as duas mostram "Outra linha também é desta música." Cada uma salva sozinha, e vale a última salva.
- **Fechar a janela** com linhas ainda não salvas pergunta antes: "Fechar sem salvar?" (botões "Continuar" e "Fechar").

## Quando está pronta
- Quando a pessoa toca em "Cifras" em "Todas as músicas", o app deve abrir a janela "Importar cifras", e não a fila "Falta cifra".
- Quando a pessoa escolhe 3 PDFs (um de música do banco, um de música nova e um sem acordes), o app deve mostrar 3 linhas, com as situações Achada, Música nova e Não parece cifra.
- Quando a pessoa cola duas cifras, cada uma depois do nome de uma música do banco numa linha sozinha, o app deve mostrar uma linha para cada uma.
- Quando a pessoa toca em "Salvar" numa linha Achada, o app deve guardar a cifra só daquela música e marcar a linha como "Salva". As outras linhas não mudam. 🎵
- Quando a pessoa toca em "Salvar" numa linha Música nova sem cantor, o app deve mostrar "Escolha quem canta." e não criar nada.
- Quando a linha Música nova tem título e cantor, "Salvar" deve criar a música no banco, fora dos setlists, com a cifra, o artista, o tom original lido e o link do PDF. 🎵
- Quando o texto não tem acordes e a música foi achada, o app deve oferecer "Salvar como letra", e salvar deve trocar só a letra.
- Quando a música já tem cifra, a linha deve avisar antes que "Salvar" vai trocar.
- Quando a pessoa toca em "Conferir", o app deve abrir "Importar cifra" daquela música com o texto já lido. 🎵
- Quando a cifra é salva, o tom do show da música deve continuar o mesmo. 🎵
- Quando a pessoa abre os Ajustes, "Colar várias de uma vez" não deve aparecer; no Organizar do setlist, o botão "Cifras" não deve aparecer.

## Situações especiais
- Sem internet: a janela lê o texto colado. O leitor de PDF e o "Salvar" mostram os avisos de hoje, e as linhas continuam na janela.
- Falha ao salvar uma linha: a linha continua com o "Salvar", e nada se perde.
- Música apagada por outro aparelho com a janela aberta: a linha volta a "Música nova".
- Título digitado igual ao de uma música do banco: a pergunta "Nome repetido" de hoje.
- Várias músicas novas coladas seguidas: o texto colado só se separa pelos nomes que já estão no banco, então elas viram uma linha só. Para música nova, o caminho é o PDF ou "Adicionar música" (documento 12).
- Texto colado antes do primeiro nome reconhecido: vira uma linha Música nova, com o título em branco.
- Toque duplo em "Salvar": grava uma vez só.

## O que fica de fora
- "Salvar todas" de uma vez: cada linha tem o seu "Salvar", por decisão de Manoela. Dá para pôr depois, se fizer falta.
- Escolher gênero ou tom do show na linha: isso se faz depois, na tabela.

## Regras musicais
Seguem os documentos 01, 02 e 09 da Fase 2 (tom da cifra, capotraste, tom original só quando vazio, tom do show intocado). Nenhuma regra nova.

## O que cada tela precisa ter
### Janela "Importar cifras"
- Mostra: o campo de texto, a lista das linhas (arquivo ou trecho, música, situação, tom lido, avisos) e a leitura dos PDFs ("Lendo 3 de 10…").
- Permite: colar texto, "Importar PDF" (vários), trocar a música de uma linha, preencher título e cantor da música nova, "Salvar", "Salvar como letra", "Conferir", "Remover" e fechar.
- Textos: "Importar cifras", "Texto copiado", "Antes de cada cifra, o nome da música sozinho numa linha.", "Importar PDF", "Música nova", "Não parece cifra", "Nome repetido no banco. Escolha a música:", "Já tem cifra. Salvar vai trocar.", "Já tem letra. Salvar vai trocar.", "Outra linha também é desta música.", "Título", "Cantor", "Salvar", "Salvar como letra", "Conferir", "Remover", "Salva", "Fechar sem salvar?", "Continuar", "Fechar".
### "Todas as músicas"
- O botão "Cifras" abre a janela nova.
### Organizar do setlist e Ajustes
- Sem "Cifras" e sem "Colar várias de uma vez".
