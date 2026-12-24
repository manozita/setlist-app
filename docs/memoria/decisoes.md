# Decisões do Setlist App

Só as decisões que valem hoje.

## Produto
- O banco é fechado só para a banda, com login por e-mail e senha ligado a um integrante. Qualquer integrante libera e tira acesso, e o app nunca pede a senha de novo por tempo (24/12/2026; antes era banco aberto e "Quem é você?" sem senha, mudou porque as cifras precisam ficar só com a banda e ninguém pode marcar o treino de outro)
- Os textos e telas novos seguem o padrão de Manoela (regras 10 a 12 da `frontend-developer`: direto, sucinto, rótulo de uma palavra, verbo no botão, sem texto de ajuda em cinza, mesmo dado com o mesmo desenho); são propostos no rascunho da tela e aprovados de uma vez, sem revisão um a um, e ajustados quando soarem estranhos no uso (23/12/2026)
- Sem internet o app só mostra o repertório guardado: nada se altera e nada fica guardado para enviar depois (23/12/2026)
- O tutorial abre uma vez por pessoa no primeiro acesso e começa por "Você canta, toca ou os dois?", sem "Pular". Com o Palco ou uma música aberta, ele espera a pessoa voltar para a Lista (24/12/2026)

## Palco e música
- A tela da cifra segue o visual do PDF do Cifra Club: letra em fonte de largura fixa e acordes em negrito logo acima da sílaba (23/12/2026)
- A marca "!" de tom que não existe aparece só onde se edita (Organizar e Todas as músicas); a lista de leitura fica sem marca (23/12/2026)
- "Próxima" abre a música seguinte na aba lembrada (Letra ou Cifra), nunca em Notas (23/12/2026)
- Cifra sem tom do show aparece como foi colada, sem aviso: o cabeçalho já mostra que falta o tom (23/12/2026)
- "Colar várias de uma vez" pode trocar letra já guardada, sempre com aviso antes (23/12/2026)
- Acesso tirado só apaga o repertório do aparelho quando a pessoa volta para a Lista: no Palco ou com uma música aberta, nada some no meio do show (24/12/2026)

## Técnica
- Login pelo serviço do Firebase chamado por endereço web, sem biblioteca. Quem tem acesso fica em `acesso/<uid>`, fora do repertório, para os e-mails não irem para o celular de cada um (24/12/2026)
- A chave da web do Firebase pode ficar no `index.html`: ela identifica o projeto e não é segredo; quem protege os dados são as regras do banco (24/12/2026)
- Ao lado do `index.html` só entram os arquivos que o app sem internet e instalável precisa: `sw.js`, `manifest.webmanifest` e os ícones (23/12/2026)
