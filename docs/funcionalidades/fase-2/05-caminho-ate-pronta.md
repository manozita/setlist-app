# Caminho até Pronta
Fase 2 — Cifra no app · Etapa: Com o architect · Atualizado em 23/12/2026

Ajuste na funcionalidade "Situação de aprendizado" da Fase 1 (`docs/funcionalidades/fase-1/07-situacao-de-aprendizado.md`). Planejado com Manoela ausente: opção recomendada, seguida em 23/12/2026; Manoela valida depois.

## Para quem é e que problema resolve
Para a banda toda. Manoela descreveu, em 23/12/2026, que a música chega a Pronta "depois da passagem do status de ensaio. qualquer um tem essa permissão". Hoje dá para pular de Treino individual direto para Pronta, e a música aparece no Palco sem nunca ter sido ensaiada. Além disso, o botão da situação na tela da música cria uma fileira a mais no celular, empurrando a letra para baixo.

## O que o músico consegue fazer
- Como integrante, quero que só chegue a Pronta a música que passou pelo Ensaio, para o Palco mostrar só o que a banda tocou junta.
- Como integrante, quero ver e mudar a situação na tela da música sem perder uma fileira da letra.

## Regras
- A ordem é Treino individual → Ensaio → Pronta. De Treino individual não se passa direto para Pronta.
- De Ensaio para Pronta, qualquer integrante passa, sem confirmação.
- Voltar é livre: de Pronta para Ensaio ou Treino individual, e de Ensaio para Treino individual. As marcações de treino continuam guardadas.
- Passar de Treino individual para Ensaio continua como hoje (direto com todos marcados; com alguém faltando, a pergunta com os nomes).
- Música que já está Pronta continua Pronta. Em 23/12/2026 as 54 músicas do banco estão em Treino individual.
- Na tela da música, a situação fica na linha do artista, em rótulo curto, e abre a mesma janela "Situação". No Palco continua sem aparecer.

## Quando está pronta
- Quando a música está em Treino individual e alguém escolhe Pronta, o app não deve mudar a situação e deve dizer que ela passa antes pelo Ensaio.
- Quando a música está em Ensaio e alguém escolhe Pronta, o app deve mudar sem perguntar.
- Quando a música está Pronta e alguém escolhe Treino individual, o app deve mudar e manter quem já tinha marcado o treino.
- Quando alguém abre uma música no celular (390 px), a situação deve estar na linha do artista e a fileira dos dados não deve ter o botão da situação.
- Quando alguém abre a música no Palco, a situação não deve aparecer.

## Situações especiais
- Música sem artista: a linha tem só a situação.
- Nome de artista comprido: o artista é cortado com reticências; a situação fica inteira.
- Dois aparelhos: um passa para Ensaio e o outro, com a janela aberta ainda em Treino individual, escolhe Pronta: a janela já se redesenhou com a situação nova e a passagem vale.
- Cópia antiga do app aberta num aparelho: ainda deixa pular para Pronta até recarregar. Conhecido e aceito.
- Sem internet: a situação aparece; mudar pede conexão, como hoje.

## O que fica de fora
- Travar quem pode passar para Pronta (qualquer um pode, como ela disse).
- Exigir todos marcados para ir a Ensaio (continua sendo uma pergunta).
- Situação diferente por setlist.

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
### Janela "Situação"
- Mostra: as três situações; em Treino individual, "Pronta" aparece sem poder ser escolhida, com o motivo.
- Textos: "Pronta vem depois do Ensaio."

### Tela da música
- Mostra: na linha do artista, a situação em rótulo curto ("Treino 2/5", "Ensaio", "Pronta").
- Permite: abrir a janela "Situação".

## Dúvidas em aberto
- O texto novo e o rótulo curto: pendente de validação (Manoela).
- O lugar da situação (linha do artista), sem mockup: opção recomendada; Manoela valida.
