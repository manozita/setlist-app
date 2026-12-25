# Decisões do Setlist App

Só as decisões que valem hoje.

## Produto
- O banco fica aberto, sem login: cada aparelho escolhe "Quem é você?" uma vez e fica com esse nome; o risco de direito autoral foi aceito por Manoela (24/12/2026; antes era login por e-mail e senha, mudou porque Manoela não quer e-mail nem senha para a banda)
- Os textos e telas novos seguem o padrão de Manoela (regras 10 a 12 da `frontend-developer`: direto, sucinto, rótulo de uma palavra, verbo no botão, sem texto de ajuda em cinza, mesmo dado com o mesmo desenho); são propostos no rascunho da tela e aprovados de uma vez, sem revisão um a um, e ajustados quando soarem estranhos no uso (23/12/2026)
- Ao salvar "Editar setlist", as músicas do setlist que ficam fora das regras (quem participa e gêneros) saem dele e continuam em Todas as músicas; antes de salvar, a janela avisa "N músicas serão removidas ao salvar. Deseja continuar?". A janela tem "+ Gênero" para criar um gênero novo (24/12/2026; antes as músicas ficavam na lista até alguém tirar e só apareciam os gêneros com música, mudou a pedido de Manoela)
- Sem internet o app só mostra o repertório guardado: nada se altera e nada fica guardado para enviar depois (23/12/2026)
- O tutorial abre uma vez por pessoa no primeiro acesso e começa por "Você canta, toca ou os dois?", sem "Pular". Depois faz um passeio curto pela tela de verdade, só de navegação (filtros, Minhas pendências, abrir a música, marcar o treino, Lista e Palco): o toque no ponto destacado faz a ação, e o treino marcado no passeio é desmarcado em silêncio no fim ou em "Pular". O balão mostra "n de N" e "Pular". A Ajuda abre o mesmo passeio, direto. Com o Palco ou uma música aberta, ele espera a pessoa voltar para a Lista (24/12/2026; antes era uma demonstração em modo de teste em que nada acontecia ao tocar, mudou porque Manoela quis o tutorial funcionando de verdade e mostrando só como navegar)
- Sem o botão "Pendências": o menu tem Setlist, Palco e Lista. "Minhas pendências" é uma opção do filtro Status (24/12/2026; antes havia o botão Pendências com o contador e o filtro Minhas pendências do plano 07; o botão saiu porque Manoela quis o app mais direto, e a opção voltou no filtro porque a banda precisa ver o que falta treinar)
- Os filtros são os mesmos na Lista, no Organizar e em Todas as músicas: Cantor, Status (com "Minhas pendências") e Cifra e letra, cada um com várias opções; entre filtros vale "e", dentro de um filtro vale "ou" (24/12/2026; antes cada tela tinha os seus, com gênero e setlist no Organizar e em Todas as músicas e "Minhas pendências", mudou porque Manoela aprovou o mockup do front mais direto)

## Palco e música
- A tela da cifra segue o visual do PDF do Cifra Club: letra em fonte de largura fixa e acordes em negrito logo acima da sílaba (23/12/2026)
- A marca "!" de tom que não existe aparece só onde se edita (Organizar e Todas as músicas); a lista de leitura fica sem marca (23/12/2026)
- "Próxima" abre a música seguinte na aba lembrada (Letra ou Cifra), nunca em Notas (23/12/2026)
- Cifra sem tom do show aparece como foi colada, sem aviso: o cabeçalho já mostra que falta o tom (23/12/2026)
- "Colar várias de uma vez" pode trocar letra já guardada, sempre com aviso antes (23/12/2026). Fica em Todas as músicas, em "Adicionar cifras + letras" (24/12/2026)

## Técnica
- Ao lado do `index.html` só entram os arquivos que o app sem internet e instalável precisa: `sw.js`, `manifest.webmanifest` e os ícones (23/12/2026)
