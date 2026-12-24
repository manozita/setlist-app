# Adicionar música
Fase 2 — Cifra no app · Etapa: Com o architect (plano em `-plano.md`) · Atualizado em 23/12/2026

Decisão de Manoela em 23/12/2026: o campo "Nova música" de "Todas as músicas" vira o botão "Adicionar música", que abre uma janela com título e cantor obrigatórios, artista, tom original e tom do show e, embaixo, "Importar cifra" e a letra.

## Para quem é e que problema resolve
Para quem monta o repertório. Hoje a linha "Nova música" cria a música só com nome e cantor; o resto (artista, tons, cifra, letra) é preenchido depois, célula por célula. A janela deixa cadastrar a música inteira de uma vez.

## O que o músico consegue fazer
- Como quem monta o repertório, quero cadastrar uma música com título, cantor, artista, tons, cifra e letra numa janela só.

## Regras
- **Onde.** Em "Todas as músicas", o botão "Adicionar música" fica no lugar da linha "Nova música" (campo, cantores e "Criar"), que sai.
- **Campos:** Título e Cantor (obrigatórios); Artista; Tom original e Tom do show, escolhidos na lista com nome (documento 01); embaixo, "Importar cifra" e Letra.
- **"Importar cifra"** abre a mesma leitura da janela "Importar cifra" (colar ou PDF, tom e capotraste da cifra, prévia). Ao voltar, a janela mostra que há uma cifra, com o tom dela, e deixa trocar ou tirar. A cifra só é gravada no "Salvar" da janela.
- **O que a cifra preenche:** o título e o artista do PDF, se ainda estiverem vazios; o tom original lido, se estiver vazio; e a letra da cifra no campo Letra, se ele estiver vazio, para a pessoa ver o que vai entrar. O tom do show nunca vem da cifra.
- **"Salvar"** cria a música numa gravação só, fora dos setlists, na situação "Treino individual". Ela aparece em "Todas as músicas" mesmo que o filtro não a inclua, como hoje.
- **Faltando título ou cantor,** nada é criado: "Escreva o título." e "Escolha quem canta." (o texto de hoje).
- **Título igual** ao de uma música do banco: a pergunta "Nome repetido" de hoje.
- **"Cancelar"** com algo preenchido pergunta "Descartar o que você mudou?", como o formulário da música.

## Quando está pronta
- Quando a pessoa toca em "Adicionar música", o app deve abrir a janela com os campos acima, e a linha "Nova música" não deve existir mais.
- Quando falta o título ou o cantor, "Salvar" deve mostrar o erro do campo e não criar nada.
- Quando a pessoa importa uma cifra com "Tom: G" e o tom original está vazio, o tom original deve ficar G; o tom do show deve continuar vazio. 🎵
- Quando a pessoa salva, a música deve aparecer em "Todas as músicas" com todos os campos preenchidos, e em nenhum setlist.
- Quando a pessoa cancela com algo preenchido, o app deve perguntar antes de descartar.

## Situações especiais
- Sem internet: "Salvar" mostra o aviso de hoje, e a janela continua com tudo preenchido.
- Falha ao salvar: a janela continua aberta, com tudo.
- PDF de outra música: a janela usa o título do PDF só se o campo Título estiver vazio; com título digitado, avisa "Outra música identificada: <título>." sem impedir.
- Ninguém cadastrado em "Quem canta": o erro de hoje ("Cadastre quem canta nos Ajustes.").
- Toque duplo em "Salvar": cria uma música só.

## O que fica de fora
- Gênero, links, notas e relevância: ficam para a tabela ou o formulário da música, depois de criada.
- Pôr a música num setlist pela janela: é por "+ Músicas" no Organizar ou pela coluna "Setlists".

## Regras musicais
Seguem os documentos 01, 02 e 09 da Fase 2. Nenhuma regra nova.

## O que cada tela precisa ter
### "Todas as músicas"
- Permite: o botão "Adicionar música" no lugar da linha "Nova música".
### Janela "Adicionar música"
- Mostra: os campos e, depois de importar, a cifra (tom e capotraste).
- Permite: preencher, "Importar cifra", trocar ou tirar a cifra, "Salvar" e "Cancelar".
- Textos: "Adicionar música", "Título", "Cantor", "Artista", "Tom original", "Tom do show", "Importar cifra", "Letra", "Salvar", "Cancelar", "Escreva o título.", "Cifra em <tom>", "Trocar", "Tirar".
