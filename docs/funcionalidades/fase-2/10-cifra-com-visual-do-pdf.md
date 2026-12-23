# Cifra com o visual do PDF do Cifra Club
Fase 2 — Cifra no app · Etapa: Construída (branch `fase-2`, entrega 6) · Atualizado em 23/12/2026

Pedido de Manoela em 23/12/2026: "a tela da cifra deve ficar com o texto e os acordes em cima bem parecido com o visual do PDF." A decisão está na memória do projeto (`docs/memoria/decisoes.md`, "Palco e música": "A tela da cifra segue o visual do PDF do Cifra Club"). Planejado com ela ausente; em 23/12/2026 Manoela aceitou o planejamento e decidiu a cor dos acordes (`--acorde`, ver "Cor dos acordes"). Os textos novos ficam como escritos (decisão em `docs/memoria/decisoes.md`). A referência é o PDF de exemplo que ela mandou, usado só para ver o visual (nada dele está neste documento). Muda regras do documento [03-leitura-da-cifra.md](03-leitura-da-cifra.md) (seções destacadas sem colchetes, tablatura em caixa).

## Para quem é e que problema resolve
Para quem toca, no ensaio e no palco. A banda já lê cifra no site e no PDF do Cifra Club: o olho está acostumado com letra preta de largura fixa, acorde em negrito laranja colado em cima da sílaba e o título da parte entre colchetes. A aba Cifra de hoje (entrega 3) usa faixas bege nos títulos, acordes marrons e a tablatura numa caixa, e a banda perde tempo se acostumando a outro desenho.

## O que o músico consegue fazer
- Como quem toca, quero ver a cifra no app do mesmo jeito que vejo no PDF do Cifra Club, para ler sem estranhar.
- Como quem toca, quero ver logo no alto da cifra em que tom ela está, como no PDF.

## Como é hoje e o que muda
| Parte | PDF do Cifra Club | Aba Cifra hoje | Fica assim |
|---|---|---|---|
| Letra | largura fixa, preta | largura fixa, preta | igual a hoje |
| Acordes | negrito, laranja, logo acima da sílaba | seminegrito, marrom, com um respiro acima | negrito, laranja (cor nova, ver "Cor dos acordes"), colado na letra de baixo |
| Título de parte | "[Refrão]" em texto comum, preto, com colchetes | "REFRÃO" em maiúsculas, numa faixa bege, sem colchetes | "[Refrão]" como no PDF: mesma letra da cifra, preta, com colchetes, sem faixa |
| Parte com acordes na mesma linha | "[Intro] G D" numa linha | o título vira faixa e os acordes descem | "[Intro]" preto e os acordes ao lado, em laranja, na mesma linha (se couber; senão o título fica numa linha e os acordes na de baixo) |
| Rótulo com acordes ("Intro: C G", documento 02) | — | tudo na cor dos acordes | o rótulo em preto, os acordes em laranja |
| Espaço entre estrofes | uma linha em branco | meia linha | uma linha em branco |
| Tablatura | largura fixa, sem moldura | numa caixa com borda | largura fixa, sem caixa; continua rolando para o lado sozinha quando não cabe, com o aviso do tom |
| Alto da cifra | "Tom:" e "Afinação:" em negrito, valor em laranja | os avisos de tom e capotraste, quando há | "Tom:" em negrito com o tom em laranja, e embaixo os avisos de hoje |
| Título e artista da música | título grande; artista em laranja | título grande em maiúsculas; artista em cinza | título como hoje; artista em laranja, em seminegrito |

## Regras
- Vale para a aba Cifra na Lista, no Palco e no lado a lado do computador. A aba Letra e a aba Notas não mudam (o artista em laranja aparece nas três, porque o cabeçalho da música é um só).
- **Tom no alto.** A primeira linha da aba Cifra é "Tom: <tom>", com o tom em que os acordes estão na tela: o tom do show quando a cifra foi passada para ele; o tom da cifra quando ela aparece como foi colada. Com capotraste: "Tom: <tom que soa> (formas de <tom dos acordes>)", como o site escreve, e o aviso do capotraste logo embaixo (como hoje). Sem tom nenhum: "Tom: não informado". Com capotraste e tom do show que não é o que a cifra soa com ele (um maior e o outro menor, por exemplo), a cifra fica como foi colada e a linha é "Tom: não informado (formas de <tom>)", como sem tom do show: o app não escreve um tom que o músico não vai tocar (decidido na construção, 23/12/2026). 🎵
- "Afinação:" não aparece: o app não guarda a afinação (ver "O que fica de fora").
- Os avisos de hoje (capotraste, "Cifra como foi colada…", tons que não combinam) continuam no alto, logo depois da linha do tom, e no rodapé.
- Continuam valendo todas as regras do documento 03: a linha que não cabe quebra junto com os acordes, nenhum acorde é cortado nem troca de sílaba, nenhuma linha passa da largura da tela (fora a tablatura), cores de cada cantor com a borda e o nome, A− e A+, aba lembrada.
- No Palco, a um braço de distância, o tamanho da letra e dos acordes é o de hoje (A− e A+ mudam os dois juntos). Negrito e laranja só podem deixar o acorde mais fácil de achar, nunca menor.
- **Cor dos acordes.** O laranja do PDF, num fundo branco, fica abaixo do contraste mínimo para texto pequeno (conta na seção "Regras musicais"). O app usa um laranja mais escuro, parecido, que passa no mínimo: `#B45309` (decisão de Manoela, 23/12/2026). A cor é a mesma no texto colado da janela de colar (prévia) e no artista.

## Quando está pronta
- Quando uma cifra tem "[Refrão]" sozinho numa linha, o app deve mostrar "[Refrão]" com os colchetes, na letra da cifra, em preto e sem faixa.
- Quando uma cifra tem "[Intro] G D" e a tela cabe a linha, o app deve mostrar "[Intro]" em preto e "G D" em laranja na mesma linha; quando não cabe, "[Intro]" numa linha e os acordes embaixo, sem cortar acorde. 🎵
- Quando uma cifra tem acordes em cima de uma linha de letra, o app deve mostrar os acordes em negrito laranja logo acima, sem espaço entre as duas linhas, cada um em cima da mesma sílaba de hoje. 🎵
- Quando a cifra está em G e o tom do show é A, o app deve mostrar "Tom: A" no alto e os acordes já em A. 🎵
- Quando a cifra tem formas de G com capotraste na 3ª casa e o tom do show é Bb, o app deve mostrar "Tom: Bb (formas de G)" e "Capotraste na 3ª casa." 🎵
- Quando a cifra tem tablatura, o app deve mostrar a tablatura sem caixa, rolando para o lado só ela, quando não cabe.
- Quando a tela tem 390 px, nenhuma parte da cifra, fora a tablatura, deve passar da largura da tela, com a letra no tamanho padrão e no maior (A+ até o fim).
- Quando a cifra tem a marca "Leo:", o app deve continuar pintando a parte do Leo com a cor dele.

## Situações especiais
- Cifra com acordes entre colchetes no meio da letra ("[C]la la"): continua texto corrido; os acordes ficam laranja em negrito.
- Título de parte muito comprido (mais largo que a tela): quebra entre palavras, como texto comum.
- Rótulo com acordes que não cabe: o rótulo fica na primeira linha com os acordes que couberem; o resto desce, sem cortar acorde (regra de hoje).
- Cifra antiga, colada antes da entrega 2 (sem tom da cifra): "Tom:" mostra o tom que vale para ela (o original ou o do show, como hoje).
- Sem internet: nada muda (é só desenho).
- Fonte da cifra ainda carregando: a quebra é refeita quando a fonte chega (regra de hoje).

## O que fica de fora
- Mostrar "Afinação:": o app não guarda a afinação (o leitor de colagem só a usa para pedir "Confira o tom"). Guardar seria um campo novo; fica para quando Manoela pedir.
- Os desenhos dos acordes do fim do PDF.
- Mudar a fonte do título da música para a do PDF (o app mantém a dele).
- Mudar a aba Letra.

## Regras musicais
Escritas pelo planejamento a partir das regras do documento 03 (conferidas pelo music-expert em 23/12/2026); revisão do music-expert para este documento: pendente.
- Mudar o desenho não pode mudar a coluna de nenhum acorde: letra e acordes continuam na mesma fonte de largura fixa, e o negrito não pode deixar a letra mais larga. Se a fonte em negrito ocupasse mais espaço, o acorde sairia de cima da sílaba.
- "Tom:" diz o tom do que está escrito na tela, sem conta para o músico: com capotraste, o tom que soa e, entre parênteses, a forma que a mão faz.
- Contraste (para a cor): o laranja do PDF (`#EE6600`) é cerca de 3,2 para 1 sobre o branco (refeito com a fórmula de luminância da WCAG na construção, 23/12/2026; o planejamento tinha escrito 2,9); o mínimo para texto do tamanho da cifra é 4,5 para 1 (WCAG 2.2, critério 1.4.3, `w3.org/TR/WCAG22/#contrast-minimum`, citado de memória, não lido nesta sessão). O laranja proposto dá 5,0 para 1 (conta feita com a fórmula de luminância da WCAG em 23/12/2026).

## O que cada tela precisa ter
### Aba Cifra (Lista, Palco e lado a lado)
- Mostra: "Tom: <tom>" no alto; os avisos de hoje; títulos de parte entre colchetes; acordes em negrito laranja colados na letra; linha em branco entre estrofes; tablatura sem caixa; as partes de cada cantor como hoje; o rodapé de hoje.
- Permite: A− e A+, como hoje.
- Textos: "Tom: <tom>", "Tom: <tom> (formas de <tom>)", "Tom: não informado" (com capotraste e sem tom do show: "Tom: não informado (formas de <tom>)").

### Cabeçalho da música
- Mostra: o artista em laranja.

## Dúvidas em aberto
- ~~A cor nova dos acordes~~: decidida por Manoela em 23/12/2026 (`--acorde: #B45309`).
- Artista em laranja também nas abas Letra e Notas: opção recomendada (o cabeçalho é um só); Manoela valida.
- Título da música: mantém a fonte do app, em maiúsculas: opção recomendada; Manoela valida.
- Leitura a um braço de distância, no celular de quem toca, com a cor nova: pendente (Manoela e a banda, no ensaio).
- Os textos novos seguem a decisão de 23/12/2026 (ficam como escritos e são ajustados no uso): decidido.
