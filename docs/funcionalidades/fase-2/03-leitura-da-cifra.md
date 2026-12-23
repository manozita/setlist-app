# Leitura da cifra
Fase 2 — Cifra no app · Etapa: Com o architect · Atualizado em 23/12/2026 (regras de seções e tablatura trocadas pelo documento 10)

Planejado com Manoela ausente. As escolhas abaixo são a opção recomendada, seguida em 23/12/2026; Manoela valida depois. Não há mockup desta tela: o documento diz o que ela precisa ter, e o desenho segue o que o app já tem.

## Para quem é e que problema resolve
Para quem toca, no ensaio e no palco. Hoje a aba Cifra mostra o texto numa largura fixa: no celular, a linha comprida some para a direita e é preciso rolar para o lado com a mão que devia estar no instrumento. Sem cifra no banco isso não aparecia; com as cifras coladas (funcionalidade 02), aparece em toda música.

## O que o músico consegue fazer
- Como quem toca, quero ler a cifra inteira rolando só para baixo, com cada acorde em cima da sílaba dele, para não perder o lugar.
- Como quem toca, quero ver onde começa cada parte ("Refrão", "Final") de relance.
- Como quem canta e toca, quero ver na cifra as partes de cada cantor, como já vejo na letra.
- Como quem toca, quero que o app abra direto na Cifra no meu celular, e na Letra no celular de quem só canta.

## Regras
- **Linha que não cabe quebra em par.** A linha de acordes e a linha de letra logo abaixo formam um par. Quando o par não cabe na largura da tela, ele quebra nas duas linhas no mesmo ponto, entre duas palavras, e o pedaço que desce leva os acordes dele junto.
- Um acorde nunca é cortado ao meio nem troca de sílaba.
- Linha só de acordes (introdução, solo) que não cabe quebra entre dois acordes.
- **Seções.** O título aparece como no PDF do Cifra Club: "[Refrão]", com os colchetes, na mesma letra da cifra, em preto e sem faixa. O título na frente de uma linha só de acordes ("[Intro] G D") fica na mesma linha, em preto, com os acordes ao lado; se não couber, o título fica numa linha e os acordes descem. Mudado em 23/12/2026 a pedido de Manoela ("a tela da cifra deve ficar com o texto e os acordes em cima bem parecido com o visual do PDF"; documento [10-cifra-com-visual-do-pdf.md](10-cifra-com-visual-do-pdf.md)). Antes: título destacado numa faixa, sem os colchetes.
- **Partes de cada cantor.** Uma linha só com o nome de um integrante e dois-pontos ("Leo:") marca que dali em diante canta aquela pessoa, com a cor dela, igual à aba Letra. Com acordes depois do nome ("Leo: C G") a linha é de acordes, com o rótulo na frente, e não muda quem canta (documento 02, "Rótulo com acordes").
- **Rótulo com acordes.** "Intro: C G" aparece como linha de acordes, com o rótulo como foi escrito; não vira título de seção.
- **Tablatura.** Fica num bloco próprio, sem caixa nem borda (mudado em 23/12/2026 a pedido de Manoela, documento 10), que não quebra: se não couber, só esse bloco rola para o lado; arrastar a tablatura para o lado não troca de música (revisão da entrega 3, pendente de validação de Manoela). Quando a cifra está transposta, o bloco avisa que a tablatura está no tom em que foi colada, e o rodapé não repete o aviso.
- **Tom.** Os acordes aparecem no tom do show (regra da funcionalidade 02). O rodapé da aba diz o que vale: no tom do show, com capotraste, ou como foi colada. Quando há capotraste ou aviso (cifra como foi colada, tons que não combinam), as mesmas linhas aparecem também no alto da aba, antes da cifra, para o músico ver antes de começar a tocar. Revisão da entrega 3, pendente de validação (Manoela).
- **Tamanho.** Os botões de aumentar e diminuir a letra valem também para a cifra, como hoje, e a quebra se refaz na hora. Girar o celular ou mudar a largura da janela também refaz.
- **Aba lembrada.** Cada aparelho lembra a última aba escolhida (Letra ou Cifra) e abre as próximas músicas nela. Se a música não tem conteúdo nessa aba e tem na outra, abre na outra.
- Vale igual na Lista, no Palco e no lado a lado do computador.
- Cifra com os acordes dentro da letra, entre colchetes ("[C]la la"), continua aparecendo como texto corrido, que já quebra sozinho.

## Quando está pronta
- Quando uma linha de letra tem 60 letras e a tela mostra 34 por linha, o app deve mostrar o par em dois pedaços, cada um com os acordes em cima das mesmas sílabas de antes. 🎵
- Quando o ponto de quebra cairia no meio de um acorde, o app deve quebrar antes dele. 🎵
- Quando a cifra está transposta e um acorde ficou mais comprido ("Dm" virou "Bbm"), o app deve manter cada acorde em cima da sílaba dele, sem juntar dois acordes. 🎵
- Quando alguém aumenta a letra, o app deve refazer a quebra sem mudar a rolagem de lugar para outra parte da música.
- Quando a cifra tem "[Refrão]", o app deve mostrar "[Refrão]" com os colchetes, em preto e sem faixa (documento 10, 23/12/2026).
- Quando a cifra tem a linha "Leo:" e Leo é integrante, o app deve pintar o trecho seguinte com a cor do Leo.
- Quando a cifra tem tablatura e está transposta, o app deve mostrar a tablatura sem mudar os números e com o aviso. 🎵
- Quando alguém escolhe a aba Cifra e abre a música seguinte, o app deve abrir na Cifra; depois de fechar e abrir o app, também.
- Quando a tela tem 390 px de largura, nenhuma parte da cifra, fora o bloco de tablatura, deve passar da largura da tela.

## Situações especiais
- Palavra sozinha maior que a tela (ou sequência de acordes sem espaço na letra): o par é cortado na largura, sem partir acorde.
- Acorde que passa por cima do espaço entre duas palavras: o corte fica logo depois do espaço, com o acorde inteiro em cima, e a palavra seguinte desce inteira (revisão da entrega 3, pendente de validação de Manoela).
- Letra mais curta que a linha de acordes (acordes sobrando no fim do verso): os acordes que sobram ficam no último pedaço e, se não couberem, descem como linha só de acordes.
- Linha de acordes sem letra embaixo, seguida de linha vazia: é linha só de acordes.
- Nome antes dos dois-pontos que não é integrante ("Todos:", "Coro:"): aparece como marca de parte, sem cor.
- Música sem cifra: a tela de hoje, com o botão "Colar cifra" (funcionalidade 02) e, na Lista e no Palco, "No site, transponha para <tom do show>." (decisão de Manoela, 23/12/2026).
- Sem internet: a cifra guardada no aparelho abre igual.
- Chega uma mudança de outro aparelho com a música aberta: fora do Palco a cifra se redesenha sem voltar ao topo; no Palco vale a regra de hoje (espera o "Atualizar").
- Aparelho que não deixa guardar a aba (modo privado ou memória cheia): a aba vale até fechar o app.

## O que fica de fora
- Rolagem automática e virar página por pedal.
- Esconder a tablatura, duas colunas no computador e imprimir.
- Diagrama do acorde ao tocar nele.
- Capotraste sugerido para o tom do show.

## Regras musicais
Conferido em 23/12/2026 pelo music-expert. Exemplos com letra inventada.

**O app não pode errar**
- O acorde vale para a sílaba que está embaixo dele. Se a quebra de linha empurra a letra e deixa o acorde na linha de cima, quem toca troca o acorde na hora errada. Por isso o par quebra junto.
- Acorde cortado ("F#" num pedaço e "m" no outro) é outro acorde. A quebra nunca cai dentro de um acorde.
- A cifra depende de letra de largura fixa: acordes e letra têm de usar a mesma fonte de largura fixa, e os espaços não podem ser encolhidos.
- Na transposição, o acorde pode ficar mais comprido ou mais curto, mas começa na mesma coluna. Quando o anterior ocupou a coluna, o acorde entra um espaço depois (regra que o app já tem), e nunca gruda no anterior: "BbmF" não existe.

**O músico precisa**
- Rolar só para baixo.
- Achar o refrão de relance ao voltar para ele.
- Saber em que tom está lendo, sem fazer conta.

**Cálculos**
- Quebra do par: com a largura de N colunas, o corte fica no último espaço da letra até a coluna N em que a linha de acordes também está entre dois acordes. Exemplo, com N = 12, acordes `C       G     Am` (C na coluna 0, G na 8, Am na 14) e letra `la la la la la la` (17 letras): o último espaço da letra até a coluna 12 é o da coluna 11, e na linha de acordes a coluna 11 está entre o G (coluna 8) e o Am (coluna 14). Primeiro pedaço: acordes `C       G`, letra `la la la la`; segundo pedaço: a letra `la la` (que começava na coluna 12) com o Am na coluna 2 (14 − 12). O Am continua em cima do mesmo "la".
- Casos que valem sempre: juntando os pedaços na ordem, a letra é a mesma de antes; todo acorde aparece uma vez só, inteiro, e à mesma distância do começo da sílaba dele; nenhum pedaço passa de N colunas, a não ser quando uma palavra ou um acorde sozinho é maior que N.

## O que cada tela precisa ter
### Aba Cifra
- Mostra: as seções entre colchetes, como no PDF (documento 10); os pares de acordes e letra; as marcas de cantor com a cor; a tablatura em bloco próprio, sem caixa; no fim, o que vale para o tom; no alto, o capotraste e os avisos, quando houver.
- Permite: aumentar e diminuir a letra, como hoje.
- Textos: "Acordes já no tom do show (<tom>)." (já existe), "Capotraste na <n>ª casa." , "Cifra como foi colada. Escolha o tom da cifra para passar para o tom do show." (na Lista) e "Cifra como foi colada." (no Palco), "Tom da cifra (<tom>) e tom do show (<tom>) não combinam: um é maior e o outro é menor. Confira.", "Tablatura no tom em que foi colada."

### Abas Letra, Cifra e Notas
- Permite: trocar de aba; o aparelho lembra Letra ou Cifra.

## Dúvidas em aberto
- Todos os textos novos: pendente de validação (Manoela).
- O desenho da aba (sem mockup): Manoela valida no ensaio.
- Lembrar a aba por aparelho, e não por música: opção recomendada; Manoela valida.
- Teste em aparelho de verdade, com o celular de quem toca, a um braço de distância: pendente (Manoela e a banda).
