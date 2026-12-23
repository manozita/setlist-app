# Tom em lista com nome
Fase 2 — Cifra no app · Etapa: Com o architect · Atualizado em 23/12/2026

Planejado com Manoela ausente. As escolhas abaixo são a opção recomendada, seguida em 23/12/2026; Manoela valida depois.

## Para quem é e que problema resolve
Para quem cadastra e corrige as músicas. Hoje o tom é um campo de texto livre: dá para escrever "S#" (está assim em "Logo Eu", no banco, em 23/12/2026), "am" ou "Lá menor", e o app deixa de transpor a cifra sem avisar. Manoela pediu, em 23/12/2026: "se você quiser deixar pré-definido todos os tons. É legal escrever tipo D tracinho Ré. Porque, enfim, é o nome. É legal isso. Mi menor."

## O que o músico consegue fazer
- Como quem monta a lista, quero escolher o tom numa lista que já traz o nome ("D - Ré", "Em - Mi menor"), para não errar a escrita.
- Como quem monta a lista, quero ver quais músicas estão com um tom que não existe, para corrigir.

## Regras
- O tom original e o tom do show são escolhidos numa lista fechada, no formulário da música, na tabela do Organizar e de "Todas as músicas" e na janela do celular. Não há mais campo para digitar o tom.
- A lista tem "Sem tom" e os 30 tons da seção "Regras musicais", cada um com o nome: "C - Dó", "Cm - Dó menor", "C# - Dó sustenido".
- O que fica guardado continua sendo só o tom ("Em"); o nome é só para ler.
- Valor antigo que não está na lista não é trocado nem apagado pelo app. Ele aparece como a opção escolhida, com o motivo: "D# - Ré sustenido (fora da lista)" quando tem o formato de um tom, "S# (não é um tom)" quando não tem. Depois que alguém escolhe outro tom, a opção antiga some.
- Música com tom que não é um tom ganha uma marca de atenção na tabela e no cartão do celular, e a cifra dela aparece como foi colada, sem transpor.
- O app nunca corrige o tom sozinho: o repertório é da banda.

## Quando está pronta
- Quando alguém abre o tom de uma música, o app deve mostrar a lista com "Sem tom" e os 30 tons com nome, e nenhum campo de digitar. 🎵
- Quando alguém escolhe "Em - Mi menor", o app deve guardar "Em" e mostrar "Em - Mi menor" na tabela e no cartão. 🎵
- Quando a música tem "S#" guardado, o app deve mostrar "S# (não é um tom)" escolhido na lista, a marca de atenção na tabela, e continuar com "S#" guardado até alguém escolher outro. 🎵
- Quando a música tem "D#" guardado (tom que a lista antiga oferecia), o app deve mostrar "D# - Ré sustenido (fora da lista)" e continuar transpondo como hoje. 🎵
- Quando alguém abre a lista e fecha sem escolher, o app não deve gravar nada.
- Quando alguém escolhe "Sem tom", o app deve apagar o tom daquele campo.

## Situações especiais
- Sem internet: a lista não abre para edição, como as outras células hoje.
- Dois aparelhos: um muda o tom com a lista aberta no outro; vale a última escolha, como hoje.
- Cópia antiga do app aberta num aparelho: continua com o campo de texto até recarregar; o que ela gravar aparece na lista nova como valor guardado, dentro ou fora da lista.
- Tom do show vazio com tom original preenchido: continua valendo o que o app faz hoje (mostra o original).

## O que fica de fora
- Corrigir sozinho o "S#" de "Logo Eu": quem cadastrou corrige pelo app (pendente: Manoela).
- Mostrar o nome do tom na tela da música (hoje "Tom: Am → Fm (−4)"): fica como está, para não empurrar a letra no Palco.
- Sugerir o tom mais confortável para a voz.

## Regras musicais
Conferido em 23/12/2026 pelo music-expert.

**O app não pode errar**
- A lista tem os 30 tons que existem como armadura de clave: 15 maiores e os 15 menores relativos. Fonte: en.wikipedia.org/wiki/Key_signature e fachords.com/how-many-keys (15 armaduras, 30 tons; três pares de maiores que soam igual: B/Cb, F#/Gb e C#/Db), pelo resumo de uma busca em 23/12/2026.
  - Maiores: C, C#, Db, D, Eb, E, F, F#, Gb, G, Ab, A, Bb, B, Cb.
  - Menores: Cm, C#m, Dm, D#m, Ebm, Em, Fm, F#m, Gm, G#m, Abm, Am, A#m, Bbm, Bm.
  - Ordem na lista, pela nota: C, Cm, C#, C#m, Db, D, Dm, D#m, Eb, Ebm, E, Em, F, Fm, F#, F#m, Gb, G, Gm, G#m, Ab, Abm, A, Am, A#m, Bb, Bbm, B, Bm, Cb.
- Saem da lista de hoje "D#" e "G#" maiores, que não são armaduras usadas (quem toca lê Eb e Ab). Entram Gb, Cb e A#m. Abm como relativo menor de Cb: não confirmado na busca; segue a regra geral de que o relativo menor fica uma terça menor abaixo (de Cb para Ab).
- Tons que soam igual (F# e Gb) são opções separadas: a escolha decide se a cifra sai com sustenido ou com bemol. Exemplo: a mesma cifra sai com Gb, Db e Ab no tom Gb e com F#, C# e G# no tom F#.
- O nome segue o que está escrito: letra, "#" (sustenido) ou "b" (bemol) e "m" (menor). Tom maior não leva a palavra "maior": "D - Ré", como Manoela falou. Exemplos conferidos à mão: D → "Ré"; Em → "Mi menor"; C#m → "Dó sustenido menor"; Bb → "Si bemol"; Cb → "Dó bemol"; A#m → "Lá sustenido menor".
- Valor fora da lista nunca ganha um nome inventado: "S#" fica sem nome.

**O músico precisa**
- Ler o tom do jeito que a banda fala ("Mi menor"), sem contar sustenidos.
- Saber, na tabela, que uma música está com tom errado antes do ensaio, e não na hora de abrir a cifra.

**Cálculos**
- Nenhum cálculo novo. A transposição continua lendo só a nota do tom (`Em` e `E` têm a mesma nota). Caso que vale sempre: para os 30 tons da lista, o app sabe a nota e dá um nome.

## O que cada tela precisa ter
### Formulário da música
- Mostra: "Tom original" e "Tom no show", cada um com a lista.
- Permite: escolher um tom ou "Sem tom".
- Textos: "Sem tom", "(fora da lista)", "(não é um tom)".

### Tabela do Organizar e de "Todas as músicas"
- Mostra: o tom na célula e o nome ao passar o mouse, como hoje; a marca de atenção no tom que não é um tom.
- Permite: abrir a lista na própria célula.
- Textos: "Não é um tom. Escolha um da lista." (na marca de atenção).

### Cartão e janela do celular
- Mostra: "Fm - Fá menor" no cartão, como hoje; a lista na janela de edição.
- Permite: escolher um tom ou "Sem tom".

## Dúvidas em aberto
- Todos os textos novos: pendente de validação (Manoela).
- Tirar "D#" e "G#" maiores da lista e pôr Gb, Cb e A#m: opção recomendada; Manoela valida.
- A ordem da lista (pela nota, maior antes do menor): opção recomendada; Manoela valida.
