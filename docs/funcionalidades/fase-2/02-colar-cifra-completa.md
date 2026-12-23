# Colar cifra completa
Fase 2 — Cifra no app · Etapa: Com o architect · Atualizado em 23/12/2026

Planejado com Manoela ausente. As escolhas abaixo são a opção recomendada, seguida em 23/12/2026; Manoela valida depois.

## Para quem é e que problema resolve
Para a banda toda. Em 23/12/2026 nenhuma das 54 músicas do banco tem letra ou cifra guardada; 28 têm o link do CifraClub. No ensaio, cada um abre o site no próprio celular, em tons diferentes, com propaganda no meio. Manoela pediu: "importar/copiar cifra. eu preciso da cifra completa com as notas, no estilo cifraclub."

O caminho desta fase é a banda copiar a cifra no site e colar no app, e o app fazer o resto. O app buscar a cifra sozinho pelo link fica de fora (ver "O que fica de fora" e "Referências").

## O que o músico consegue fazer
- Como quem toca, quero colar a cifra inteira do jeito que copiei do site e ver o app separar acordes, letra, seções e tablatura, para não arrumar nada à mão.
- Como quem toca, quero que o app leia o tom e o capotraste da cifra colada, para ela abrir no tom do show mesmo que eu tenha copiado em outro tom.
- Como quem monta a lista, quero passar pelas músicas sem cifra uma depois da outra, com o link de cada uma à mão, para preencher o setlist numa sentada.
- Como quem monta a lista, quero colar várias cifras de uma vez, cada uma embaixo do nome da música.

## Regras

### O que o app lê no texto colado
- **Cabeçalho.** As linhas "Tom: …", "Capotraste na …ª casa" (e "Capostraste", como o site às vezes escreve) e "Afinação: …" saem do texto e viram dados. Linhas soltas do site ("Cifra Club", "Imprimir", "Ver vídeo" e parecidas) são descartadas, como hoje.
- **Tom que soa e tom em que está escrito.** "Tom: Bb (forma dos acordes no tom de G)" quer dizer: a música soa em Bb e os acordes da página estão escritos em G. O app guarda o tom em que os acordes estão escritos (o "tom da cifra") e a casa do capotraste. Sem a parte entre parênteses e sem capotraste, o tom da cifra é o próprio tom lido. Com capotraste (ou afinação diferente da padrão) e sem a parte entre parênteses, o app não adivinha: a pessoa escolhe (ver "Situações especiais"). Regra do music-expert, 23/12/2026.
- **Seções.** Linha com um nome entre colchetes ("[Intro]", "[Primeira Parte]", "[Refrão]", "[Final]") é título de seção: fica na cifra e na letra e nunca é tratada como acorde. Quando o título vem na frente dos acordes ("[Intro] C G"), o título fica e os acordes continuam acordes.
- **Acordes.** Linha só de acordes, com ou sem marcas de repetição ("(2x)", "|"), é linha de acordes, com qualquer quantidade de acordes (uma introdução inteira numa linha só).
- **Rótulo com acordes.** Linha que começa com uma palavra só terminada em dois-pontos e depois tem só acordes e marcas ("Intro: C G", "Solo: Am F", "Refrão: C G (2x)") é linha de acordes: os acordes andam com o tom e o rótulo fica como foi escrito. Se depois do rótulo vem qualquer palavra que não é acorde ("Leo: la la", "Em: la la", "Mi: lá"), a linha continua letra. A linha só com o nome e dois-pontos ("Leo:") continua marcando quem canta dali em diante, como na Fase 1; "Leo: C G" é linha de acordes com o rótulo "Leo:", e não muda quem canta. Decisão de Manoela, 23/12/2026.
- **Tablatura.** Linhas de tablatura ("E|--3--", uma por corda) ficam na cifra, juntas, e não entram na letra.
- **Letra.** O que sobra é letra. A aba Letra recebe a letra e os títulos de seção, sem os espaços da frente.
- O app nunca corrige a cifra: guarda o que foi colado, só sem o cabeçalho e as sobras do site. As tabulações viram espaços, mantendo as colunas, para o acorde continuar em cima da sílaba (revisão da entrega 3, pendente de validação de Manoela).

### O que é guardado
- A cifra (acordes, letra, seções e tablatura, no desenho original), o tom da cifra e o capotraste da cifra.
- A letra, quando a música ainda não tem letra. Se já tem, o app só troca a letra se a pessoa marcar "Trocar também a letra", porque a letra guardada pode ter as partes de cada cantor marcadas.
- O tom original da música só é preenchido quando está vazio, com o tom que soa. Se já tem valor, o app não mexe. O tom do show nunca é mexido pela colagem.
- Colar numa música que já tem cifra troca a cifra, depois do aviso.

### Tom do show
- A cifra aparece sempre no tom do show: o app transpõe do tom da cifra para o tom do show. Por isso não é mais preciso transpor no site antes de copiar.
- Sem tom do show, a cifra aparece como foi colada.
- Cifra colada sem tom lido nem escolhido fica marcada como "tom não informado": aparece como foi colada, sem "Acordes já no tom do show", com o aviso "Cifra como foi colada. Escolha o tom da cifra para passar para o tom do show." (no Palco, só "Cifra como foi colada."). O tom se informa depois em "Editar", na lista "A cifra está escrita em", ou colando de novo. Revisão da entrega 2, pendente de validação (Manoela). Enquanto a cifra está assim, essa lista não oferece "Sem tom" (só "Tom não informado" e os tons): só a escolha de um tom tira a marca. Revisão da entrega 3, pendente de validação (Manoela).
- Cifra antiga ou digitada à mão, sem tom da cifra, usa o tom original da música, como hoje.
- O formulário da música mostra o tom da cifra e o capotraste da cifra, para corrigir quando o app leu errado.

### Colar rápido
- A janela de colar tem o botão "Colar", que traz o texto copiado sem precisar tocar e segurar; quando o navegador não deixa, a pessoa cola no campo como hoje.
- O app analisa assim que o texto entra, sem botão de analisar, e mostra o que leu: tom que soa, tom da cifra, capotraste, quantas linhas de acordes, se há tablatura, e a prévia.
- A aba Cifra de uma música sem cifra tem o botão "Colar cifra" (menos no Palco), no lugar da instrução "Editar → Colar cifra".
- No Palco, a aba Cifra de uma música que ainda não tem cifra guardada diz para que tom transpor no site: "No site, transponha para <tom do show>." (sem tom do show, o tom original), como antes da entrega 2. Na Lista, onde se cola a cifra, fica só "Copie no site como está; o app passa para o tom do show.", porque as duas frases juntas se contradiziam. Música com cifra guardada não mostra a frase. Decisões de Manoela, 23/12/2026.
- **Fila "Falta cifra".** No Organizar (músicas do setlist, na ordem) e em "Todas as músicas" (o banco, em ordem alfabética), o botão "Cifras" mostra quantas faltam e abre a janela de colar na primeira sem cifra, com o nome, o artista, "<n> de <total>" e "Abrir a cifra no site". Depois de "Usar", a janela passa para a próxima; "Pular" passa sem guardar.
- **Abrir a cifra no site.** Usa o link guardado na música; sem link, a busca que o app já faz. No computador abre numa janela ao lado do app; no celular, numa aba nova.
- **Colar várias.** A janela "Colar várias letras" passa a aceitar cifras: o nome da música sozinho numa linha e, embaixo, a cifra ou a letra. Bloco com acordes é tratado como cifra; bloco só com letra, como hoje. Vale para o setlist aberto quando aberta pela Lista ou pelo Organizar, e para o banco em "Todas as músicas". O botão dos Ajustes passa a ser "Colar várias de uma vez", e a instrução da janela fala de cifra e letra (decisão de Manoela, 23/12/2026).

## Quando está pronta
- Quando alguém cola uma cifra com "Tom: Am" e quatro linhas de acordes, o app deve mostrar "Tom lido: Am", guardar a cifra sem a linha do tom e a letra sem os acordes. 🎵
- Quando o texto tem "Tom: Bb (forma dos acordes no tom de G)" e "Capotraste na 3ª casa", o app deve guardar tom da cifra G e capotraste 3, e preencher o tom original com Bb só se ele estiver vazio. 🎵
- Quando o texto tem "Tom: Bb" e "Capotraste na 3ª casa", sem a forma dos acordes, o app não deve escolher o tom da cifra: a lista fica em "Tom não informado", com os botões "Formas de G (Bb com capotraste na 3ª)" e "Escrita em Bb"; sem escolher, deve guardar a cifra como "tom não informado", com o capotraste 3. 🎵
- Quando o texto tem "Intro: C G" e o tom do show fica 2 semitons acima, o app deve mostrar "Intro: D A"; "Leo: la la" continua letra, sem mudar. 🎵
- Quando o texto tem "[Final]" ou "[Estrofe]" sozinho numa linha, o app deve tratar a linha como título de seção e nunca trocar as letras dela ao transpor. 🎵
- Quando o texto tem "[Intro] C G" e o tom do show fica 2 semitons acima, o app deve mostrar "[Intro] D A". 🎵
- Quando o texto tem seis linhas de tablatura, o app deve mantê-las juntas na cifra, sem transpor, e fora da letra. 🎵
- Quando a música já tem letra e alguém cola a cifra sem marcar "Trocar também a letra", o app deve guardar a cifra e deixar a letra como estava.
- Quando a música tem tom original "Am" e alguém cola uma cifra com "Tom: Fm", o app deve guardar o tom da cifra Fm e não mexer no tom original. 🎵
- Quando alguém usa a fila com 3 músicas sem cifra e toca em "Usar" na primeira, o app deve guardar e mostrar a segunda, com "2 de 3".
- Quando alguém cola três blocos em "Colar várias", dois com acordes e um só com letra, o app deve dizer o que achou para cada música e, ao usar, guardar duas cifras e uma letra numa gravação só.
- Quando o texto colado não tem nenhuma linha de acordes, o app deve avisar que não achou acordes e oferecer guardar só como letra.
- Quando o campo está vazio e alguém toca em "Usar", o app não deve gravar nada.

## Situações especiais
- Texto sem a linha "Tom": o app mostra "Não achei o tom no texto." e deixa escolher o tom da cifra na lista; sem escolher, a cifra é guardada como "tom não informado" e aparece sem transpor, também em "Colar várias".
- Capotraste sem "forma dos acordes", com tom lido: o app não adivinha. A lista "A cifra está escrita em" fica em "Tom não informado", o capotraste lido fica preenchido, o app pede "Confira o tom e o capotraste." e mostra dois botões de um toque: "Formas de <tom lido menos as casas> (<tom lido> com capotraste na <n>ª)" e "Escrita em <tom lido>". O primeiro preenche o tom das formas e o capotraste; o segundo preenche o tom lido e "Sem capotraste" (os acordes escritos já são os que soam). A pessoa também pode escolher nas listas. Sem escolher, a cifra é guardada como "tom não informado", com o capotraste, e aparece como foi colada, com o aviso de sempre; em "Colar várias" (sem janela por música), também. Exemplo: "Tom: Bb" e capotraste na 3ª casa: "Formas de G (Bb com capotraste na 3ª)" e "Escrita em Bb". Regra do music-expert, 23/12/2026 (ver "Regras musicais"); os dois textos dos botões: pendente de validação (Manoela). Capotraste sem tom nenhum: guarda o capotraste e pede "Confira o tom da cifra."
- Afinação diferente da padrão ("Afinação: Eb Ab Db Gb Bb Eb", "Afinação: meio tom abaixo", "tune down 1/2 step") sem "forma dos acordes", com tom lido: o app também não adivinha. A lista fica em "Tom não informado", o app pede "Confira o tom da cifra." e mostra só o botão "Escrita em <tom lido>". Afinação padrão ("E A D G B E", "Padrão") não muda nada. Com a forma escrita, segue a forma.
- Conta que não fecha (tom que soa diferente de tom da cifra mais capotraste): o app mostra "Confira o tom e o capotraste." e deixa corrigir; não bloqueia.
- Tom da cifra maior e tom do show menor (ou o contrário): o app não transpõe e avisa na aba Cifra, com o texto do documento 03 (regra em "Regras musicais").
- Letra com uma palavra que parece acorde ("E", "A", "Em" sozinhos numa linha): pode ser lida como acorde; a prévia mostra e a pessoa corrige no formulário. Conhecido e aceito.
- Texto enorme (mais de 20 mil letras, o que não é uma cifra): o app recusa com aviso.
- Sem internet: a janela abre, mas "Usar" mostra o aviso de conexão e o texto continua no campo.
- Música apagada em outro aparelho com a janela aberta: nada é gravado e o texto continua no campo, como hoje.
- Outro aparelho cola a cifra da mesma música ao mesmo tempo: vale a última; a fila pula a música que ganhou cifra enquanto estava aberta.
- "Colar várias" com nome que casa com duas músicas do banco: o bloco fica de fora e o app diz qual.
- "Colar" sem permissão do navegador para ler o que foi copiado: o foco vai para o campo, com "Toque e segure no campo para colar."
- Palco: não tem colagem.

## O que fica de fora
- **O app buscar a cifra pelo link.** Não entra nesta fase. Ver "Referências".
- Adivinhar o tom pelos acordes quando o texto não diz.
- Sugerir capotraste para o tom do show e transpor tablatura.
- Editar a cifra com ajuda (arrastar acorde, etc.): continua sendo o campo de texto do formulário.
- Guardar mais de uma versão da cifra por música.

## Regras musicais
Conferido em 23/12/2026 pelo music-expert. Exemplos com letra inventada, para não reproduzir obra de ninguém.

**O app não pode errar**
- Título de seção não é acorde. Hoje o app trata qualquer colchete que começa com letra de A a G como acorde: "[Final]" viraria "[Ginal]" subindo 2 semitons, e a presença dele faria o app parar de transpor as linhas de acordes. Só é acorde entre colchetes o que passa no teste de acorde ("[Am]", "[D/F#]").
- Numa linha de acordes, só o que é acorde anda. "[Intro]", "(2x)", "|" e "Final]" ficam como estão. O rótulo da frente também: "Intro: C G" subindo 2 vira "Intro: D A".
- Verso não vira acorde por causa do rótulo: "Em: la la" e "Mi: lá" são letra ("Em:" não é o acorde Em, e "la" não é acorde). Só é linha de acordes quando tudo depois do rótulo é acorde ou marca.
- Acorde entre parênteses anda junto: "(C G)" subindo 2 vira "(D A)".
- O baixo depois da barra anda junto com o acorde: "D/F#" subindo 2 vira "E/G#". O tipo do acorde não muda: "C#m7(b5)" subindo 1 vira "Dm7(b5)".
- Tom que soa e tom em que a cifra está escrita são coisas diferentes quando há capotraste. Formas em G com capotraste na 3ª casa soam em Bb (G mais 3 semitons: G, G#, A, Bb). Transpor a partir de Bb uma cifra escrita em G daria todos os acordes 3 semitons errados.
- Tablatura não é transposta: os números são casas do braço. Com a cifra transposta, a tablatura continua no tom em que foi colada, e o app diz isso.
- Maior e menor não se misturam na conta: de G para Em não são "3 semitons para baixo"; Em é o relativo menor de G e usa os mesmos acordes. Quando um tom é maior e o outro é menor, o app não transpõe e pede para conferir.

**O músico precisa**
- Ver os acordes no tom do show sem fazer conta, e saber quando a cifra está como foi colada (sem tom do show ou sem tom da cifra).
- Ver o aviso do capotraste só quando ele vale: se o tom do show é o tom que a cifra soa com o capotraste, a cifra aparece como foi colada, com "Capotraste na 3ª casa". Em qualquer outro tom do show, aparecem os acordes reais, sem capotraste.

**Cálculos**
- Semitons da cifra: do tom da cifra até o tom do show, pelo caminho mais curto. Exemplo: cifra em Am, show em Fm: de A a F são −4 (A, G#, G, F#, F). Am → Fm, F → Db, C → Ab, G → Eb (Fm pede bemol).
- Com capotraste: tom que soa = tom da cifra + casa do capotraste. Exemplo: formas G, C, D, Em com capotraste na 3ª soam Bb, Eb, F, Gm. Tom do show Bb: mostra G, C, D, Em e "Capotraste na 3ª casa". Tom do show A: do tom da cifra G até A são +2: A, D, E, F#m, sem capotraste. Conferência pelo outro lado: de Bb (o que soa) para A é −1: Bb → A, Eb → D, F → E, Gm → F#m. Bate.
- Casos que valem sempre: subir 12 semitons não muda nenhum acorde; subir N e descer N devolve os mesmos acordes (a posição na linha pode mudar quando um acorde fica mais comprido, e por isso o app sempre transpõe a partir do texto guardado, nunca de um texto já transposto); texto sem acorde sai igual.
- Premissa: quando o texto não traz "forma dos acordes", nem capotraste, nem afinação diferente, os acordes estão escritos no tom lido. Com "forma dos acordes" escrita, o "Tom:" é o que soa e a forma é o que está escrito (confirmado pelo music-expert em 23/12/2026; fonte: a página do Cifra Club com tom e forma com capotraste, abaixo).
- Capotraste ou afinação diferente sem "forma dos acordes": o app não adivinha (regra do music-expert, 23/12/2026, seguida por ordem de Manoela). Por quê: o "Tom:" do site às vezes já desconta a afinação, e quem envia a cifra escreve de jeitos diferentes: às vezes as formas, às vezes o que soa. Adivinhar errado daria "Acordes já no tom do show" com todos os acordes 3 semitons fora (capotraste na 3ª). Os dois botões oferecem as duas leituras: "Formas de <tom lido − N>" usa a mesma conta de antes (tom lido menos as casas: "Tom: Bb" e capotraste na 3ª: Bb, A, Ab, G: formas de G; show em Bb mostra G, C, D, Em com "Capotraste na 3ª casa."; show em A mostra A, D, E, F#m, de G para A +2, o mesmo que −1 a partir de Bb); "Escrita em <tom lido>" guarda o tom lido sem capotraste (show em A, de Bb para A −1: G, C, D, Em viram F#, B, C#, D#m). Fontes, todas por resumo de busca em 23/12/2026, sem abrir as páginas (o site é bloqueado nesta rede):
  - tom e forma com capotraste na mesma página: `https://cifraclub.com.br/matt-costa/astair/sgwmkw.html`;
  - "Tom:" que já desconta a afinação: `https://www.cifraclub.com.br/linkin-park/somewhere-belong/`;
  - "Tom:" igual ao tom das formas: `https://www.cifraclub.com.br/edguy/all-the-clowns/`.

## Referências
Pesquisa de 23/12/2026. A rede deste computador bloqueia o `cifraclub.com.br`, então nada foi lido direto do site: o que está abaixo veio do resumo de buscas na web.
- **Termos do Cifra Club.** A página existe em `cifraclub.com.br/aviso-legal.html` (Studio Sol). O que ela diz sobre copiar, guardar ou coletar as cifras: **não confirmado** (página não lida).
- **Site parecido.** O Vagalume diz que o conteúdo é só para ver no site e proíbe copiar, publicar e coletar a base (`vagalume.com.br/terms/`, resumo de busca).
- **Lei.** A Lei 9.610/98, art. 46, II, permite a cópia de "pequenos trechos", num só exemplar, para uso privado de quem copia e sem lucro (`jus.com.br/artigos/10064`, resumo de busca; texto oficial em `planalto.gov.br/ccivil_03/leis/l9610.htm`, não lido). A cifra inteira num banco aberto não é "pequeno trecho" nem cópia privada: é risco e decisão de Manoela.
- **Ler outro site direto da página.** Se o `cifraclub.com.br` deixa uma página de outro endereço ler o conteúdo dele: **não medido** (a rede bloqueou o teste). Sem essa permissão do site, a busca precisaria de um servidor no meio.
- **Servidor.** O plano gratuito do Vercel (Hobby) é só para uso pessoal e não comercial e tem limites de uso (`vercel.com/docs/plans/hobby`, resumo de busca; os números das funções: não confirmado). Seria um arquivo novo no repositório e uma decisão de Manoela.
- **Formato do site.** "Tom: Bb (forma dos acordes no tom de G)", "Capotraste na 3ª casa" (às vezes "Capostraste"), seções entre colchetes e blocos de tablatura aparecem em páginas do Cifra Club (resumo de busca). Se a linha do tom vem junto quando se seleciona e copia a cifra: **não confirmado**; por isso o app deixa escolher o tom da cifra quando não o acha.

## O que cada tela precisa ter
### Colar cifra (uma música)
- Mostra: o nome e o artista; o campo do texto; o que o app leu (tom que soa, tom da cifra, capotraste, linhas de acordes, tablatura); a prévia da cifra e da letra; o aviso de que vai trocar o que já existe.
- Permite: "Colar"; "Abrir a cifra no site"; corrigir o tom da cifra e o capotraste; marcar "Trocar também a letra"; "Usar"; "Cancelar".
- Textos: "Colar", "Abrir a cifra no site", "Tom lido: <tom>", "A cifra está escrita em", "Capotraste da cifra", "Sem capotraste", "<n>ª casa", "Tom não informado", "Formas de <tom> (<tom lido> com capotraste na <n>ª)" e "Escrita em <tom lido>" (os dois: pendente de validação, Manoela), "Não achei o tom no texto.", "Confira o tom da cifra.", "Confira o tom e o capotraste.", "Tem tablatura: fica na cifra, no tom em que foi colada.", "Não achei acordes neste texto. Guardar só como letra?", "Trocar também a letra", "Esta música já tem cifra. Usar vai trocar.", "Toque e segure no campo para colar.", "Texto grande demais para uma cifra.", "Cifra guardada."

### Fila "Falta cifra"
- Mostra: a mesma janela, com "<n> de <total>" e o nome da música da vez.
- Permite: "Usar e ir para a próxima", "Pular", fechar.
- Textos: "Cifras", "Faltam <n>", "Todas as músicas têm cifra.", "Usar e ir para a próxima", "Pular".

### Colar várias
- Mostra: a instrução, o campo, e o que achou para cada música (cifra ou letra).
- Textos: "Colar várias", "Colar várias de uma vez" (botão dos Ajustes), "Cole tudo de uma vez. Antes de cada cifra ou letra, ponha o nome da música sozinho numa linha, exatamente como está na lista. Acento e maiúscula não importam." e o exemplo com "(cifra ou letra)", "<n> cifras e <m> letras", "Nome repetido no banco: <nome>. Cole esta pela tela da música."

### Aba Cifra sem cifra
- Permite: "Colar cifra" (fora do Palco), além dos links que já existem.
- Textos: na Lista, "A cifra ainda não está guardada aqui. Copie no site como está; o app passa para o tom do show."; no Palco, "A cifra ainda não está guardada aqui. No site, transponha para <tom do show>." Sem tom nenhum, o Palco fica só com a primeira frase.

### Aba Cifra com cifra sem tom informado
- Textos (pendente de validação, Manoela): "Cifra como foi colada. Escolha o tom da cifra para passar para o tom do show." na Lista; "Cifra como foi colada." no Palco; "Tom não informado" na lista "A cifra está escrita em" do formulário.

### Formulário da música
- Mostra e permite: "A cifra está escrita em" (lista de tons) e "Capotraste da cifra", ao lado do campo da cifra.

## Dúvidas em aberto
- Todos os textos novos: pendente de validação (Manoela).
- Resolvido (Manoela, 23/12/2026): na Lista as frases "No site, transponha para <tom>." e "Copie no site como está; o app passa para o tom do show." se contradiziam; a Lista ficou só com a segunda, e o Palco só com a primeira.
- Os textos ao redor de "Colar várias" que ainda falam só de letra (o título "Letras" e a ajuda "Cole as letras de várias músicas juntas…" nos Ajustes, e o aviso "Não reconheci nenhum nome de música. Confira se cada letra vem depois do título sozinho numa linha." da janela) ficaram como estavam: pendente de validação (Manoela).
- Guardar cifra inteira num banco aberto: risco e decisão de Manoela (ver "Referências").
- Não mexer no tom original quando ele já tem valor: opção recomendada; hoje a colagem troca. Manoela valida.
- Não trocar a letra que já existe, a não ser marcando: opção recomendada; hoje a colagem troca. Manoela valida.
- O que vem no texto quando se copia do CifraClub no celular da banda (se traz "Tom:" e "Capotraste"): Manoela ou alguém da banda testa com uma música; o app funciona nos dois casos.
