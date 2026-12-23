# Cópia de segurança
Fase 2 — Cifra no app · Etapa: Com o architect · Atualizado em 23/12/2026

Planejado com Manoela ausente. As escolhas abaixo são a opção recomendada, seguida em 23/12/2026; Manoela valida depois.

## Para quem é e que problema resolve
Para a banda toda, e principalmente para quem monta o repertório. O banco é aberto: quem tiver o endereço pode apagar tudo, por engano ou não. Hoje cada aparelho guarda só um espelho do banco, e o espelho acompanha o banco em 1 segundo: se o banco for apagado, a cópia de cada celular some junto. Com as cifras coladas, o banco passa a guardar horas de trabalho da banda.

## O que o músico consegue fazer
- Como integrante, quero que o meu aparelho guarde sozinho uma cópia do repertório por dia, sem eu fazer nada.
- Como quem monta a lista, quero ser avisado quando o banco chegar vazio ou muito menor, e poder devolver a cópia para todos.
- Como quem monta a lista, quero baixar um arquivo com tudo, para guardar fora do celular.

## Regras
- **Cópia do dia.** Na primeira vez em que o app recebe o banco em cada dia, o aparelho guarda uma cópia com a data. Ficam as 3 cópias mais recentes; a mais antiga sai quando entra uma nova.
- **Cópias de antes.** Ficam as 2 cópias "antes da mudança" mais recentes e, separadas, as 2 "antes de restaurar" mais recentes: uma nunca apaga a outra (restaurar várias vezes não tira a cópia de antes de o banco encolher). A cópia com mais músicas e a cópia boa mais nova nunca saem; sem espaço no aparelho, sai a mais velha das outras. Decisão de Manoela, 23/12/2026.
- **Banco que encolheu não vira cópia.** Se o que chega não tem nenhuma música ou nenhum setlist, ou tem menos da metade das músicas da cópia mais recente, o app não guarda cópia nova por cima e avisa.
- **No dia seguinte, o banco menor vira a referência.** Se a última cópia guardada é uma "antes da mudança" ou "antes de restaurar" de um dia anterior, o aviso já foi dado: o app guarda a cópia do dia do banco como ele está e não avisa de novo. Banco sem nenhuma música ou sem nenhum setlist continua avisando e não vira cópia. A cópia com mais músicas nunca sai do aparelho. Pendente de validação (Manoela).
- **Antes do sumiço.** Se o banco encolhe desse jeito com o app aberto, o aparelho guarda na hora o que tinha antes, como uma cópia a mais ("antes da mudança"), e avisa. A cópia leva a hora em que aquilo veio do banco: ao abrir o app, é a hora do que estava guardado no aparelho, que pode ser de dias atrás. Se essa hora não é conhecida (aparelho que vem da versão anterior), essa cópia não é guardada; as cópias do dia já guardam o repertório. Pendente de validação (Manoela).
- O aviso não muda o que está na tela: o app continua mostrando o banco como ele está, para todos verem a mesma coisa. Restaurar é sempre uma escolha de alguém.
- **Baixar.** Em Ajustes, "Cópia de segurança" lista as cópias do aparelho (data, quantas músicas, quantas com cifra, quantos setlists) e deixa baixar o banco de agora ou uma cópia, num arquivo.
- **Restaurar.** Restaurar troca, no banco, as músicas, os setlists, as listas, as pessoas e os gêneros pelo que está na cópia, para todos. Antes de trocar, o app mostra o que há hoje e o que há na cópia, pede a confirmação, e guarda o estado de agora como cópia "antes de restaurar" (se o banco estiver sem nenhuma música e nenhum setlist, essa cópia não é guardada: ela não poderia ser restaurada). Cópia sem música não vai por cima de banco com música, e cópia sem setlist não vai por cima de banco com setlist.
- Dá para restaurar de uma cópia do aparelho ou de um arquivo baixado antes. Arquivo que não é uma cópia do app é recusado, e também o que não tem músicas, setlists e pessoas, ou tem campos estragados (título, cifra, letra ou tom que não são texto): restaurar um arquivo parcial apagaria o resto do banco de todos. Pendente de validação (Manoela).
- Restaurar e baixar não existem no Palco.

## Quando está pronta
- Quando o app recebe o banco pela primeira vez no dia, o aparelho deve passar a ter uma cópia com a data de hoje.
- Quando já existem 3 cópias e entra a de um dia novo, o aparelho deve ficar com as 3 mais recentes.
- Quando o banco chega sem nenhuma música e o aparelho tem uma cópia com 54, o app deve avisar, não guardar cópia nova e manter as cópias que tinha.
- Quando o banco perde mais da metade das músicas com o app aberto, o aparelho deve guardar o que tinha antes e avisar.
- Quando alguém toca em "Baixar cópia", o aparelho deve receber um arquivo com a data no nome.
- Quando alguém escolhe restaurar, o app deve mostrar os dois resumos e só gravar depois de "Restaurar para todos".
- Quando alguém restaura, todos os aparelhos devem passar a ver o que estava na cópia, e o aparelho que restaurou deve ter a cópia "antes de restaurar".
- Quando alguém escolhe um arquivo que não é do app, o app deve recusar sem gravar nada.

## Situações especiais
- Sem internet: as cópias do aparelho aparecem e dá para baixar; restaurar pede conexão. Sem internet e sem nada guardado no aparelho, "Baixar cópia" mostra o aviso de conexão.
- Aparelho que não deixa guardar (modo privado) ou sem espaço: o app tenta guardar menos cópias; se nem uma couber, avisa uma vez e segue.
- Aparelho que ficou dias sem abrir o app: só tem as cópias dos dias em que abriu.
- Cópia restaurada mais antiga que mudanças de hoje: as mudanças de hoje se perdem no banco; o aviso da restauração diz isso, e a cópia "antes de restaurar" permite voltar.
- Dois aparelhos restauram ao mesmo tempo: vale a última gravação, como no resto do app.
- Banco que diminuiu de propósito (a banda apagou muitas músicas de teste): o aviso aparece; a pessoa fecha e, no dia seguinte, a cópia nova passa a ser a referência. Se o aparelho abre de novo no mesmo dia, o aviso volta, sem dizer que guardou cópia. O mesmo vale depois de restaurar uma cópia menor.
- Quem apagou o banco também pode restaurar uma cópia errada: a cópia não protege de má-fé, só de acidente. Fechar o banco com login é outra funcionalidade (fora desta fase).

## O que fica de fora
- Cópia automática fora dos aparelhos (num servidor ou no próprio banco).
- Histórico de quem mudou o quê e desfazer uma alteração só.
- Login e banco fechado.

## Regras musicais
Não se aplica.

## O que cada tela precisa ter
### Ajustes
- Mostra: "Cópia de segurança", com as cópias do aparelho.
- Permite: "Baixar cópia" do banco de agora; em cada cópia, "Baixar" e "Restaurar"; "Restaurar de um arquivo".
- Textos: "Cópia de segurança", "Este aparelho guarda uma cópia por dia, das 3 últimas vezes.", "<data> · <n> músicas (<c> com cifra) · <s> setlists", "antes da mudança", "antes de restaurar", "Baixar cópia", "Baixar", "Restaurar", "Restaurar de um arquivo", "Nenhuma cópia neste aparelho ainda."

### Restaurar
- Mostra: "Hoje no banco: <resumo>" e "Na cópia de <data>: <resumo>".
- Permite: "Restaurar para todos" e "Cancelar".
- Textos: "Restaurar a cópia de <data>?", "Isso troca o que está no banco para toda a banda. O que foi mudado depois dessa cópia se perde.", "Restaurar para todos", "Cópia restaurada.", "Este arquivo não é uma cópia do Setlist App."

### Aviso de banco menor
- Mostra: o aviso e o caminho para as cópias.
- Textos: "O banco chegou com muito menos músicas (<antes> → <agora>). Este aparelho guardou uma cópia de antes.", "Ver cópias". A segunda frase só aparece quando o aparelho guardou a cópia naquele momento. Quando o que sumiu foram os setlists (as músicas continuam): "O banco chegou com muito menos setlists (<antes> → <agora>).", com o resto igual. Texto novo: pendente de validação (Manoela).

## Dúvidas em aberto
- Todos os textos novos: pendente de validação (Manoela).
- Três cópias por aparelho e o limite de "menos da metade": opção recomendada; Manoela valida. Duas vagas para cada tipo de cópia de antes: decidido por Manoela em 23/12/2026.
- Qualquer integrante poder restaurar: opção recomendada (o banco já é aberto); Manoela valida.
- Baixar arquivo no navegador do celular da banda: teste em aparelho de verdade, pendente (Manoela).
