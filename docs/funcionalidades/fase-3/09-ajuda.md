# Ajuda
Fase 3 — Pronto para a banda · Etapa: Com o architect · Atualizado em 24/12/2026

Decisões de Manoela em 23/12/2026: a Ajuda tem o mesmo conteúdo do tutorial do primeiro acesso (documento 10) e serve para consultar depois, caso a pessoa esqueça. As simulações são miniaturas da tela desenhadas pelo próprio app, com músicas de exemplo inventadas, nunca o repertório da banda. A Ajuda sai antes do login; o tutorial entra com ele. As opções marcadas com (rec.) foram escolhidas pela recomendação em 24/12/2026, com a aprovação geral de Manoela relatada pela sessão "Orquestrar chats e subchats [08] e [09]": pendente de validação (Manoela).

## Para quem é e que problema resolve
Para quem já viu o tutorial, ou entrou antes dele existir, e esqueceu como faz alguma coisa: trocar de setlist, achar a cifra, marcar o treino. Hoje a pessoa precisa perguntar a alguém da banda.

## O que o músico consegue fazer
- Como integrante, quero achar como se faz uma coisa no app sem perguntar a ninguém.
- Como integrante, quero rever o tutorial inteiro quando quiser.

## Regras
- A Ajuda é uma lista de temas e um botão "Ver o tutorial". Cada tema é um passo do tutorial.
- Cada passo tem um título, uma miniatura da tela e uma ou duas frases curtas. Um destaque na miniatura mostra onde tocar.
- A miniatura usa o visual de verdade do app, com músicas, artistas e integrantes de exemplo inventados. Ela não grava nada, e tocar nela não muda nada.
- No celular, a miniatura é a tela do celular; no computador, a do computador. (rec.)
- **Onde fica:** no computador, "Ajuda" no menu lateral, acima de Ajustes; no celular, na folha do seletor, junto de "Todas as músicas" e Ajustes.
- A Ajuda abre sem internet.
- Quem muda uma tela que aparece na Ajuda revisa o passo dela na mesma entrega.
- Temas (rec.):
  1. Escolher o setlist
  2. Abrir uma música
  3. Tom do show
  4. Passar de música
  5. Ir para uma parte do show
  6. Marcar o treino e ver as pendências
  7. Palco
  8. Importar cifra
  9. Organizar
  10. Tamanho da letra

## Quando está pronta
- Quando alguém toca em "Ajuda", o app deve abrir a lista de temas e o botão "Ver o tutorial".
- Quando alguém abre um tema, o app deve mostrar a miniatura com as músicas de exemplo e nenhum título, artista ou nome do banco da banda.
- Quando alguém toca em "Ver o tutorial", o app deve mostrar os passos em sequência, com "Voltar" e "Próximo".
- Quando o celular está em modo avião, a Ajuda deve abrir com todas as miniaturas.
- Quando a Ajuda é aberta no celular (390 px) e no computador (1280 px), a miniatura deve caber na largura sem rolar para o lado.

## Situações especiais
- Sem internet: abre normalmente.
- Setlist vazio, ou nenhum setlist: a Ajuda abre igual, porque não depende do banco.
- No Palco com uma música aberta: a Ajuda não está ao alcance, como Ajustes.
- Quem desliga animações: o destaque aparece parado.
- Leitor de tela: a miniatura é uma imagem com descrição; as frases são lidas normalmente.

## O que fica de fora
- Vídeo.
- Busca dentro da Ajuda.
- Botão "?" em cada tela.

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
### Menu e folha do seletor
- Mostra: "Ajuda".
- Permite: abrir a Ajuda.

### Ajuda
- Mostra: a lista de temas e "Ver o tutorial"; aberto um tema, o título, a miniatura e as frases.
- Permite: abrir um tema, voltar à lista, ver o tutorial, fechar.
- Textos: "Ajuda", "Ver o tutorial", "Voltar", "Próximo", "Fechar" e os títulos e frases dos temas, no plano técnico (`09-ajuda-plano.md`).
