# Importar o PDF de cifra
Fase 2 — Cifra no app · Etapa: Construída (branch `fase-2`, entrega 6) · Atualizado em 23/12/2026

Pedido de Manoela em 23/12/2026: "o colar várias juntas, vou te mostrar como deve ser. das cifras, temos um pdf exportavel com a cifra, e o mesmo deve poder ser importável." Ela mandou um PDF exportado do Cifra Club como exemplo. Planejado com ela ausente: as escolhas abaixo são a opção recomendada, seguida em 23/12/2026; Manoela valida depois. Sem mockup. Em 23/12/2026 Manoela decidiu: a pdf.js vem da internet (jsDelivr) só ao tocar em "Importar PDF", com versão travada e impressão digital conferida; o PDF de uma música que não está no banco cria a música (regra "Música nova", abaixo); os textos novos ficam como escritos.

Este documento descreve o formato do PDF de forma abstrata e usa exemplos inventados ("la la la"). Nenhuma letra, cifra ou título do PDF de exemplo entra no repositório (direito autoral e regra do projeto).

## Para quem é e que problema resolve
Para quem monta o repertório. Hoje a cifra entra copiando o texto da página e colando no app, uma música por vez ou várias com o nome de cada uma digitado antes. O Cifra Club deixa baixar a cifra em PDF; com vários PDFs baixados, a banda quer escolher todos de uma vez e o app guardar cada cifra na música certa, sem copiar, colar nem digitar nome.

## O que o músico consegue fazer
- Como quem monta o repertório, quero escolher vários PDFs de cifra de uma vez em "Colar várias de uma vez" e ver o app reconhecer a música de cada um, para guardar todas numa gravação só.
- Como quem monta o repertório, quero escolher na mão a música de um PDF que o app não reconheceu.
- Como quem monta o repertório, quero importar o PDF de uma música que ainda não está no banco e ver o app criar a música com o título, o artista, o tom e a cifra do PDF.
- Como quem toca, quero importar o PDF de uma música pela janela de colar cifra dela, e ver a mesma leitura (tom, capotraste, acordes, prévia) que o app mostra para o texto colado.

## Como é o PDF do Cifra Club (exemplo de 23/12/2026, descrito sem conteúdo)
- Feito pelo "imprimir" do navegador a partir da página da cifra. Várias páginas, contínuas.
- No alto da primeira página: o título da música (letra grande), o artista (menor, em laranja), uma linha "Composição de: …", o logotipo do site (desenho, não texto), "Tom:" e "Afinação:" com o valor em laranja.
- Depois, a cifra: títulos de seção entre colchetes ("[Intro]", "[Refrão]"), às vezes com acordes na mesma linha ("[Solo] C G Am"); linhas de acordes em negrito laranja acima das linhas de letra, em letra de largura fixa; linhas em branco entre estrofes; tablatura ("E|---…|") em letra de largura fixa.
- No fim, os desenhos dos acordes usados (diagramas), com o nome de cada acorde em cima. O nome é texto; o desenho não.
- O PDF guarda, por dentro, o nome "<artista> - <música> - Cifra Club" e o link da página da cifra.
- No texto escondido do PDF (o que dá para selecionar), os acordes não vêm junto da letra: vêm todos depois, cada um com a sua posição na página. Para montar a cifra, o app tem de usar a posição de cada pedaço para saber em que linha e em cima de qual letra está cada acorde.
- O PDF de exemplo não tem número de página nem endereço no rodapé; um PDF impresso com os cabeçalhos do navegador ligados teria (data, título, endereço, "1/3").

## Regras
- **Onde.** Na janela "Colar várias de uma vez", o botão "Importar PDF" abre o seletor de arquivos do aparelho, que aceita vários PDFs de uma vez. Na janela "Colar cifra" de uma música, o mesmo botão aceita um PDF. Fora do Palco, como as outras colagens.
- **O que o app tira de cada PDF.** O título, o artista, o tom, o capotraste e a afinação do alto, a cifra (seções, acordes em cima da sílaba certa, letra, linhas em branco entre estrofes, tablatura) e o link da cifra. A partir daí, a cifra segue as mesmas regras do texto colado (documento 02): tom da cifra, capotraste, "Confira o tom…", letra sem os acordes, tablatura sem transpor.
- **O que nunca entra na cifra.** "Composição de: …", o logotipo, os desenhos e os nomes dos acordes do fim, e o que estiver no cabeçalho ou no rodapé das páginas (número de página, data, endereço, nome do site).
- **Várias páginas viram uma cifra só,** na ordem, sem linhas a mais na troca de página.
- **Acorde em cima da sílaba.** Cada acorde fica na mesma coluna em que estava no PDF, em cima da mesma letra da linha de baixo. 🎵
- **Reconhecer a música.** O app procura o título do PDF nas músicas da área aberta (o setlist aberto, ou o banco em "Todas as músicas"), do mesmo jeito que "Colar várias" procura os nomes: sem diferença de acento e maiúscula. Se dois casam, desempata pelo artista. Se nenhuma da área casa, procura no banco inteiro (a música que está no banco e não no setlist aberto recebe a cifra, sem entrar no setlist). Sem título legível no alto, usa o nome guardado dentro do PDF e, por último, o nome do arquivo.
- **Dois títulos iguais no banco que o artista não desempata.** O PDF aparece com "Nome repetido no banco" e a lista para escolher a música; sem escolher, fica de fora.
- **Música nova** (decisão de Manoela, 23/12/2026; substitui "sem escolher, fica de fora"). O PDF cujo título não casa com nenhuma música do banco cria a música no banco, na mesma gravação das cifras: título e artista do PDF, tom original igual ao "Tom:" lido quando ele é um dos 30 tons da lista (documento 01), tom da cifra e capotraste pela regra do texto colado (documento 02), a cifra e a letra, o link da cifra do PDF, sem cantor, sem gênero, sem tom do show e na situação "Treino individual", como toda música nova. Ela não entra em nenhum setlist sozinha: aparece em "Todas as músicas". Antes de gravar, a lista mostra "Música nova: <título>" em cada uma; o músico pode escolher uma música do banco no lugar ou tirar o PDF com "Deixar de fora". Dois PDFs com o mesmo título novo criam uma música só (vale o último).
- **Dois PDFs para a mesma música:** vale o último da lista, e o app avisa.
- **Prévia antes de guardar.** Para cada PDF, o app mostra a música reconhecida, o tom lido e se achou acordes, como a prévia de "Colar várias" mostra hoje. Nada é gravado antes de "Usar".
- **Guardar.** Igual a "Colar várias" (documento 02): uma gravação só, cifra trocada com aviso quando já existia, letra trocada com aviso (decisão de Manoela, 23/12/2026).
- **Link da cifra.** Se a música ainda não tem link da cifra, o link que está dentro do PDF é guardado junto. Se já tem, não muda.
- **Na janela de uma música.** O texto montado do PDF entra no campo de texto, e a janela mostra a leitura como se a pessoa tivesse colado. Se o título do PDF não é o da música, o app avisa antes de "Usar", sem impedir.
- **Precisa de internet só na primeira vez de cada sessão:** o leitor de PDF vem de fora na hora de importar. Sem internet, o app avisa e a colagem de texto continua funcionando. (Guardar a cifra já precisa de internet hoje.)

## Quando está pronta
- Quando alguém escolhe três PDFs do Cifra Club de músicas do setlist aberto, o app deve reconhecer as três e, ao tocar em "Usar", guardar as três cifras numa gravação só.
- Quando o PDF tem um acorde sobre a 7ª letra de uma linha de letra, o app deve guardar a cifra com 6 espaços antes do acorde, em cima da mesma 7ª letra. 🎵
- Quando o PDF tem "Tom: G" no alto, o app deve mostrar "Tom lido: G" e passar a cifra para o tom do show como no texto colado. 🎵
- Quando o PDF tem "[Solo]" com acordes na mesma linha, o app deve guardar a linha como no site, com o título e os acordes, e transpor só os acordes. 🎵
- Quando o PDF tem os desenhos dos acordes no fim, o app não deve pôr os nomes desses acordes na cifra.
- Quando o PDF tem três páginas, o app deve montar uma cifra só, sem número de página, sem o endereço e sem "Composição de".
- Quando o título do PDF não casa com nenhuma música do banco, o app deve mostrar "Música nova: <título>" e, ao tocar em "Usar", criar a música no banco, fora de qualquer setlist, com título, artista, tom original, tom da cifra e cifra do PDF; com "Deixar de fora", nada é criado.
- Quando a música não tem link da cifra, o app deve guardar o link do PDF; quando já tem, não deve mudar.
- Quando o aparelho está sem internet e alguém toca em "Importar PDF", o app deve avisar que o leitor de PDF não abriu, sem perder o que já está na janela.

## Situações especiais
- **PDF que é só imagem** (foto ou digitalização, sem texto): "Este PDF não tem texto para ler." O PDF fica de fora.
- **PDF com senha:** fica de fora, com aviso.
- **Arquivo que não é PDF** (escolhido por engano): fica de fora, com aviso.
- **PDF de outro site** (sem acordes em cima da letra no formato do Cifra Club): o app monta o texto pela posição do mesmo jeito; se não achar acordes, vale a regra do texto colado ("Não achei acordes neste texto. Guardar só como letra?") na janela de uma música, e "letra" na prévia de várias.
- **PDF muito grande** (mais de 5 MB, ou texto montado acima do limite de hoje de 20 mil letras): fica de fora, com aviso.
- **Muitos PDFs de uma vez** (mais de 30): o app lê os 30 primeiros e avisa.
- **PDF impresso com tamanho de letra ou margens diferentes:** a coluna de cada acorde é calculada pela largura da letra do próprio PDF, e não por um número fixo.
- **Linha de acordes sem letra embaixo** (introdução, solo): fica como linha só de acordes.
- **Acorde no começo da linha** (coluna 0) ou letra que começa com espaços: as colunas são contadas da margem da cifra, e não do primeiro pedaço da linha.
- **Tablatura cortada no PDF** (o site às vezes imprime só uma linha): entra como está.
- **Sem internet com a janela aberta depois de o leitor já ter aberto:** importar funciona; "Usar" segue a regra de hoje (aviso de conexão, nada perdido).
- **Música apagada em outro aparelho** com a prévia aberta: fica de fora ao usar, como em "Colar várias".
- **Celular:** o seletor de arquivos abre os arquivos do aparelho (pasta de downloads, Arquivos); escolher vários depende do aparelho.

## O que fica de fora
- Ler o desenho dos acordes, o logotipo ou qualquer imagem.
- Guardar o PDF em si (só o texto montado entra no banco).
- Arrastar o arquivo para dentro da janela (pode entrar depois, se Manoela quiser).
- Importar sem internet na primeira vez (precisaria guardar o leitor de PDF junto do app, ver o plano).
- Ler a "Afinação" como dado guardado (o app já usa a afinação só para decidir se pede "Confira o tom", documento 02).

## Regras musicais
Escritas pelo planejamento seguindo as regras do documento 02 e 03 (conferidas pelo music-expert em 23/12/2026); revisão do music-expert para este documento: pendente.
- O acorde vale para a letra que está embaixo dele: a coluna do acorde no PDF tem de virar a mesma coluna no texto guardado. Um acorde uma coluna para o lado pode cair na sílaba seguinte.
- Os nomes dos acordes dos desenhos do fim não são parte da música: se entrassem, virariam uma linha de acordes tocada no final.
- O "Tom:" do PDF é o tom que soa, como no texto colado; a "forma dos acordes" e o capotraste seguem o documento 02 (sem a forma, com capotraste ou afinação diferente, o app não adivinha).
- Exemplo inventado de remontagem: no PDF, a linha de letra "la la la la" começa na margem; um acorde "G" está 3 letras à direita da margem e um "D" 6 letras à direita, na linha de cima. O texto montado é `   G  D` em cima de `la la la la`: o G em cima do 2º "la", o D em cima do 3º.

## O que cada tela precisa ter
### Colar várias de uma vez
- Mostra: além do que já tem, o botão "Importar PDF"; durante a leitura, "Lendo <n> de <total>…"; depois, uma linha por PDF: o nome do arquivo, a música reconhecida (ou "Música nova: <título>", ou "Nome repetido no banco"), a lista para trocar a música, o tom lido, cifra ou letra, e os avisos.
- Permite: "Importar PDF" (vários arquivos); trocar a música de um PDF (ou deixar "Música nova"); tirar um PDF da lista; "Usar"; "Cancelar".
- Textos: "Importar PDF", "Abrindo o leitor de PDF…", "Lendo <n> de <total>…", "Música nova: <título do PDF>", "Nome repetido no banco: <título do PDF>. Escolha a música:", "Guardar em", "Deixar de fora", "1 música nova vai ser criada, fora dos setlists." (ou "<n> músicas novas vão ser criadas, fora dos setlists."), "Dois PDFs para <música>: vale o último.", "Este PDF não tem texto para ler.", "PDF com senha: não dá para ler.", "Não é um PDF: <arquivo>.", "Arquivo grande demais: <arquivo>.", "Só os 30 primeiros PDFs foram lidos.", "Sem internet: o leitor de PDF não abriu. Cole o texto da cifra.", "Não deu para ler este PDF: <arquivo>."

### Colar cifra (uma música)
- Mostra: o botão "Importar PDF" ao lado de "Colar"; o aviso quando o título não bate.
- Textos: "Importar PDF", "O PDF parece ser de outra música: <título do PDF>."

## Dúvidas em aberto
- Guardar o link da cifra do PDF quando a música não tem link: opção recomendada; Manoela valida.
- PDF de música que não está no banco: decidido por Manoela em 23/12/2026, cria a música (regra "Música nova").
- Como a pdf.js entra: decidido por Manoela em 23/12/2026, carregada do jsDelivr só ao tocar em "Importar PDF", versão travada e impressão digital conferida (plano 09).
- PDF de música que está no banco e não no setlist aberto recebe a cifra nessa música, em vez de criar outra com o mesmo nome: opção seguida na construção (23/12/2026), pendente de validação (Manoela).
- Limites (5 MB por arquivo, 30 PDFs por vez): opção recomendada; Manoela valida no uso.
- O que vem no PDF exportado pelo celular (se é igual ao do computador): pendente (Manoela ou alguém da banda testa com uma música).
- Importar no celular de verdade (o seletor de arquivos, a biblioteca e o worker no navegador do celular): não testado na construção; pendente de validação (Manoela ou alguém da banda, roteiro "celular de verdade" do plano).
- Os textos novos seguem a decisão de 23/12/2026 (ficam como escritos e são ajustados no uso). Os textos da "Música nova" ("Música nova: <título>", "Guardar em", "1 música nova vai ser criada, fora dos setlists." (ou "<n> músicas novas vão ser criadas, fora dos setlists.")) foram escritos na construção: pendente de validação (Manoela, no uso).
