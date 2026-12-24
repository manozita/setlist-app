# Plano técnico: Minhas pendências e tipo de integrante

> Desfeito em parte em 24/12/2026 pelo plano 13 (front mais direto): saíram o botão Pendências, o contador e o filtro Minhas pendências. O tipo Cantor/Musicista e a regra de quem participa do treino continuam. Ver [13-front-mais-direto-plano.md](13-front-mais-direto-plano.md).
Planejamento: [07-minhas-pendencias.md](07-minhas-pendencias.md) · Entrega: Fase 3 · Menu (06 e 07), PR #10 · Atualizado em 24/12/2026

Plano escrito em 24/12/2026 com a aprovação geral de Manoela relatada pela sessão "Orquestrar chats e subchats [08] e [09]": pendente de validação (Manoela).

## Resumo da solução
Cada pessoa ganha no banco um campo opcional `tipos`. Uma função pura, `participaDa(pessoa, musica)`, decide quem participa de uma música; `resumoTreino` e `minhasPendencias` passam a usá-la, e com isso a contagem do treino, o "Falta X" de `pedidoDeSituacao` e o filtro de pendências mudam juntos, sem duplicar a regra. O menu ganha um botão de pendências com contador. Ajustes ganha a escolha do tipo, e o formulário da música e os filtros de pessoa mostram só os cantores.

## Tarefas
- [x] T1 Ler o tipo: `pessoaDoBanco(id, dados)` devolve `{id, nome, cor, ordem, tipos}` e substitui os dois mapeamentos iguais em `montarEstado` e `opcoesDeRegras` (mesma regra, uma função só, padrão do `CLAUDE.md`). `tiposSeguros(t)` devolve `{cantor:bool, musicista:bool}`; ausente, inválido ou os dois falsos → `{cantor:false, musicista:true}`. — Onde: seção `estado` — Depende de: —
- [x] T2 Regra: `participaDa(p, musica)`: `p.tipos.musicista` → verdadeiro; senão, `p.id` está em `musica.cantores`. `resumoTreino(musica, pessoas)` conta só quem participa (total e faltam). `minhasPendencias(lista, quem)` exige que a pessoa participe. `contarPendencias(itens, quem)` para o menu. — Onde: seção `situação` — Depende de: T1
- [x] T3 Gravar o tipo: em `caminhosDePessoas` (seção `modais`), pessoa nova grava `tipos:{musicista:true}`; mudança de tipo grava `pessoas/<id>/tipos` inteiro (só os `true`, mapa sem falsos). Pessoas criadas pela cópia de segurança restaurada mantêm o que vier nela. — Onde: seção `modais` — Depende de: T1
- [x] T4 Ajustes: a seção "Quem canta" passa a "Banda"; cada pessoa ganha dois marcadores, "Cantor" e "Musicista" (componente `.marcador` com `aria-pressed`, já usado em "Quem canta" do formulário); salvar com uma pessoa sem nenhum tipo mostra "Marque Cantor, Musicista ou os dois." no `#a-erro-pessoa` e não grava. — Onde: seção `modais` (`modalAjustes`) — Depende de: T3
- [x] T5 Só cantores: em `#f-cantores` (formulário) aparecem as pessoas com `tipos.cantor` mais as que já estão em `cantores` da música; na célula "Quem canta" da tabela e na linha "Nova música" do Organizar e nos filtros de pessoa da Lista (`renderChips`), só quem tem `tipos.cantor` (`quemPodeCantar`). Enquanto ninguém da banda tem Cantor marcado, aparecem todos, como antes. O filtro "Quem canta" do Organizar continua com todas as pessoas. — Onde: seções `formulário`, `lista`, `modo organização` — Depende de: T1
- [x] T6 Menu: `#btn-pendencias` depois de `#menu-blocos` (documento 06) e antes do separador: ícone, `.rot` "Pendências" no computador e no celular ("Minhas pendências" não cabe nos 232 px do menu lateral; o leitor de tela lê "Minhas pendências, n"), e `.contador` com o número (vazio quando 0 ou sem pessoa). Tocar: sem `quemSou()`, `modalQuem` e depois filtra; com, `trocarModo('lista')` e `filtroSituacao='pend'`. `marcarModo` marca `#btn-pendencias` (e não `#btn-lista`) quando `modoAtual==='lista'&&filtroSituacao==='pend'`; tocar em `#btn-lista` com `pend` ligado volta para `'todas'`. `pintarPendencias()` roda em `renderLista`. No celular o menu de baixo passa a ter quatro botões; conferir que cabem em 360 px. — Onde: HTML do menu, CSS do menu, seção `modos` — Depende de: T2

## Verificações
- Casos de regra:
  - `tiposSeguros(undefined)` → `{cantor:false, musicista:true}`; `{cantor:true}` → `{cantor:true, musicista:false}`; `{cantor:false, musicista:false}` → `{cantor:false, musicista:true}`; `"x"` → musicista.
  - `participaDa({id:'leo', tipos:{cantor:true}}, {cantores:['mano']})` → falso; com `cantores:['leo']` → verdadeiro; `{tipos:{musicista:true}}` com `cantores:[]` → verdadeiro; `{tipos:{cantor:true, musicista:true}}` com `cantores:[]` → verdadeiro.
  - `resumoTreino` com 5 pessoas (Leo só Cantor, fora de "quem canta"; 4 Musicistas, nenhuma marcou) → `{marcaram:0, total:4}` e `faltam` sem Leo.
  - `pedidoDeSituacao(... 'ensaio')` no mesmo caso → a pergunta não cita Leo.
  - `minhasPendencias([X em treino sem Leo em quem canta], 'leo')` → `[]`; para um Musicista sem marca → `[X]`.
  - Banda só de cantores, música sem cantor → `resumoTreino` `{marcaram:0, total:0}`.
  - `caminhosDePessoas`: pessoa nova grava `tipos:{musicista:true}`; trocar Leo para Cantor grava `pessoas/leo/tipos = {cantor:true}`; sem mudança, nada.
  - As verificações já existentes de treino e pendências continuam passando (pessoas sem `tipos` contam como Musicista, o resultado é o de hoje).
- Roteiros no navegador (gravações bloqueadas):
  1. 1280 px: "Minhas pendências · n" no menu; tocar abre a Lista filtrada e marca o botão; tocar em "Lista" mostra tudo.
  2. 390 px e 360 px: quatro botões no menu de baixo, cabendo sem cortar; "Pendências" com o número.
  3. Ajustes: marcar Leo como só Cantor, salvar: pendências de Leo e contagem "0/4" nas músicas em que ele não canta.
  4. Ajustes: desmarcar os dois tipos e salvar: erro, nada gravado.
  5. Formulário de uma música: em "Quem canta" só os cantores; um Musicista que já estava marcado aparece marcado e some depois de desmarcado e salvo.
  6. Sem pessoa da conta: botão sem número; tocar não filtra e avisa (com o login: "Seu nome não está mais na banda…" para a conta cujo nome saiu da banda; "Sem conexão. Para entrar pela primeira vez, conecte à internet." no espelho só para ler, sem entrada).
  7. Abrir com dados salvos da versão anterior (pessoas sem `tipos`): tudo igual a hoje.
- Não precisa de verificação: o número mudando quando outro aparelho marca o treino (vem do `renderLista` existente).

## Dados e publicação
- Formato dos dados: `pessoas/<id>` ganha `tipos: { cantor: true, musicista: true }` (opcional; só as chaves verdadeiras). Ausente quer dizer Musicista, então nada do que já está salvo precisa ser convertido, no banco, no `localStorage` nem nas cópias de segurança. Atualizar a seção "Dados do show" do `docs/tecnico/arquitetura.md` na mesma entrega.
- Integrantes de hoje: nenhuma gravação automática. Depois da entrega, alguém marca Manô e Leo como Cantor em Ajustes (pelo app, como qualquer mudança); os outros já contam como Musicista.
- Aparelho com a versão antiga: ignora `tipos` e conta todos no treino até recarregar; ao salvar Ajustes nele, `caminhosDePessoas` antigo grava só nome e cor, sem apagar `tipos`.
- Depende de internet: só para gravar o tipo, como as outras gravações.
- Publicação: a regra do treino muda para todos na hora em que a versão nova abre; a contagem de algumas músicas diminui (quem só canta deixa de contar onde não canta).

## Como ficou na entrega (PR #10)
- No celular, para caber o 4º botão enquanto o Organizar ainda está no menu de baixo, os botões passaram a ter a largura do próprio nome, com menos folga, e o número virou um selo no canto. Em 360 px o nome do setlist quebra em duas linhas até o Organizar sair do menu (documento 11).
- A janela de situação mostra só quem participa da música.
- Sem pessoa escolhida, tocar em "Pendências" perguntava "Quem é você?"; com o login (PR #8), avisa (`avisoSemQuem`) e não filtra.

## Decisões deste plano
- `tipos` como mapa (`{cantor, musicista}`), e não um texto ("cantor"/"musicista"/"os dois"), porque cada tipo é marcado à parte e o formato segue o dos outros mapas do banco (`treino`, `shows/<id>/pessoas`).
- A regra de quem participa muda o documento 07 da Fase 1 (situação de aprendizado), que contava todos no treino: avisar o `memory-keeper` na entrega.
