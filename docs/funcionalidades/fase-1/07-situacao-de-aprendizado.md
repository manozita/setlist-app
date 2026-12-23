# Situação de aprendizado
Fase 1 — Vários shows e banco de músicas · Etapa: Com o architect · Atualizado em 22/12/2026

## Para quem é e que problema resolve
Para a banda toda. Hoje ninguém sabe, olhando o app, quais músicas cada um já tirou em casa e quais dá para levar para o ensaio. Marca-se ensaio de música que metade da banda ainda não estudou.

## O que o músico consegue fazer
- Como integrante, quero marcar que já treinei a minha parte de uma música, para a banda saber.
- Como integrante, quero ver só as músicas que eu ainda não treinei, para saber o que estudar.
- Como quem monta o repertório, quero ver quem falta em cada música e filtrar por situação, para decidir o que entra no ensaio.

## Regras
- Cada música tem uma situação: Treino individual, Ensaio ou Pronta. Ela é da música e vale em todos os shows.
- Música nova começa em Treino individual. As músicas que já existem também entram em Treino individual.
- A banda tem integrantes, que vêm dos dados: hoje Leo, Daniel, PH (verde), Jonas (roxo) e Manô. "Quem canta" continua sendo escolhido entre eles.
- Na primeira vez, o app pergunta "Quem é você?" e o aparelho lembra a resposta. Dá para trocar nos Ajustes. Não há senha.
- No Treino individual, cada integrante marca só o próprio nome. A música mostra quantos já marcaram e quem falta.
- Com todos marcados, qualquer um passa a música para Ensaio direto. Faltando alguém, o app pede confirmação dizendo quem falta.
- Passar para Pronta, e voltar para qualquer situação, é livre. As marcações de cada um ficam guardadas.
- Dá para filtrar por situação na Lista e no Organizar, e ver "minhas pendências": as músicas em Treino individual que eu ainda não marquei.
- O Palco não tem esse filtro: ele mostra só as prontas (documento "Modos e menu").

## Quando está pronta
- Quando alguém abre o app pela primeira vez num aparelho, o app deve perguntar quem é e lembrar a resposta nas próximas vezes.
- Quando a Manô marca o treino dela em "Infiel", o app deve mostrar "1 de 5" e os outros quatro como faltando, em todos os aparelhos.
- Quando alguém tenta marcar o treino de outro integrante, o app não deve deixar.
- Quando os 5 marcaram e alguém passa a música para Ensaio, o app deve mudar sem perguntar.
- Quando faltam PH e Jonas e alguém passa a música para Ensaio, o app deve perguntar "Faltam PH e Jonas. Passar para Ensaio mesmo assim?" e só mudar com a confirmação.
- Quando alguém filtra por "Ensaio" na Lista, o app deve mostrar só as músicas nessa situação.
- Quando o Leo escolhe "Minhas pendências", o app deve mostrar só as músicas em Treino individual que ele não marcou.
- Quando alguém cria uma música, o app deve colocá-la em Treino individual, sem ninguém marcado.

## Situações especiais
- Ninguém escolhido em "Quem é você?": dá para ver tudo; ao tentar marcar o treino, o app pergunta quem é.
- Nome escolhido errado: troca nos Ajustes; o que foi marcado com o nome errado pode ser desmarcado por quem estiver com aquele nome.
- Integrante novo na banda: entra como "faltando" nas músicas em Treino individual; as que já estão em Ensaio ou Pronta não mudam.
- Integrante que saiu: deixa de contar.
- Dois marcam ao mesmo tempo: ficam as duas marcações.
- Sem internet: dá para ver a situação e quem falta; marcar pede conexão.
- Música voltou de Pronta para Treino individual: as marcações antigas continuam lá.

## O que fica de fora
- Senha ou login de verdade. Fica para depois de 27/12, se a banda quiser.
- Histórico de quem mudou a situação.
- Aviso por mensagem quando alguém marca.
- Situação diferente da mesma música em cada show.

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
### Quem é você
- Mostra: os nomes dos integrantes.
- Permite: escolher um.
- Textos: "Quem é você?"

### Música (na Lista e no Organizar)
- Mostra: a situação e, em Treino individual, quantos marcaram e quem falta.
- Permite: marcar e desmarcar o próprio treino; mudar a situação.
- Textos: "Treino individual", "Ensaio", "Pronta", "<n> de <total>", "Faltam <nomes>. Passar para Ensaio mesmo assim?", "Passar" e "Cancelar".

### Filtros (na Lista e no Organizar)
- Permite: filtrar por situação e por "Minhas pendências".
- Textos: "Todas as situações", "Minhas pendências".

