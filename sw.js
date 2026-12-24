/* Service worker do Setlist App (plano 02 da Fase 3): o programa que o navegador guarda e que responde pelo app quando
   não há rede. Guarda só os arquivos do app (a página, o manifesto e as fontes), nunca o repertório: o repertório fica
   no localStorage, pelo espelho, e "Sair" o apaga de lá. */

/* ===== caches ===== */
// CACHE_APP: a página e o manifesto. O número só muda quando este arquivo mudar: aí o cache antigo é apagado no activate.
var CACHE_APP = 'setlist-app-v1';
// CACHE_FONTES: as fontes do Google Fonts, que a cifra usa (largura fixa) e que sem rede não chegariam.
var CACHE_FONTES = 'setlist-fontes';
// RAIZ: o endereço da página (./ ao lado deste arquivo). É a chave da cópia guardada, qualquer que seja a busca na URL.
var RAIZ = new URL('./', self.location).href;
var MANIFESTO = new URL('manifest.webmanifest', self.location).href;
var HOSTS_DE_FONTE = ['fonts.googleapis.com', 'fonts.gstatic.com'];
// MARCA_DO_APP: um pedaço que toda versão do index.html tem (a tela da música, desde a versão 26). Uma resposta sem ela
// (página de erro, de login de um Wi-Fi, outro site) não é guardada como o app.
var MARCA_DO_APP = 'id="tela-musica"';
// PRAZO_FONTES: quanto a instalação espera pelas fontes antes de desistir delas (milissegundos).
var PRAZO_FONTES = 8000;

/* ===== instalar e ativar ===== */
self.addEventListener('install', function(event){
  // cache:'reload' busca no servidor, sem passar pelo cache comum do navegador, para guardar a versão publicada agora
  event.waitUntil(caches.open(CACHE_APP).then(function(cache){
    return Promise.all([guardarPagina(cache), cache.add(new Request(MANIFESTO, {cache: 'reload'}))]);
  }).then(guardarFontes).then(function(){return self.skipWaiting();}));
});

// função guardarPagina: na instalação, busca a página e guarda só se ela for o app (textoDoApp). Se não for, nada é
// guardado: a primeira abertura usa a da rede, e buscarVersaoNova guarda a primeira cópia que for o app.
function guardarPagina(cache){
  return fetch(RAIZ, {cache: 'reload'}).then(function(resposta){
    var copia = resposta.clone();
    return textoDoApp(resposta).then(function(texto){
      if(texto !== null) return cache.put(RAIZ, copia);
    });
  });
}

// função textoDoApp: recebe a resposta da rede para a página e devolve uma promessa com o texto dela, ou null quando
// ela não é o app: resposta de erro, redirecionada (um Wi-Fi de hotel que manda para a página de login dele), sem
// text/html no tipo, ou sem a MARCA_DO_APP. Lê o corpo: quem for guardar a resposta tira um clone antes.
function textoDoApp(resposta){
  var tipo = resposta.headers.get('Content-Type') || '';
  if(!resposta.ok || resposta.redirected || tipo.indexOf('text/html') < 0) return Promise.resolve(null);
  return resposta.text().then(function(texto){
    return texto.indexOf(MARCA_DO_APP) >= 0 ? texto : null;
  });
}

// função guardarFontes: guarda já na instalação a folha do Google Fonts que a página usa e os arquivos de fonte dos
// blocos latin e latin-ext dela. O navegador só baixa cada peso quando a tela o usa: sem isto, a fonte da cifra só
// ficaria guardada depois de uma cifra aberta com internet. Sem rede, a instalação segue, e as fontes são guardadas
// na primeira vez que a tela as usa (fonteGuardadaOuRede). Depois de PRAZO_FONTES, os pedidos são cancelados
// (AbortController), para a instalação nunca ficar presa num Wi-Fi que não responde.
function guardarFontes(){
  var controle = new AbortController(), prazo = setTimeout(function(){controle.abort();}, PRAZO_FONTES);
  return Promise.all([caches.open(CACHE_APP).then(function(c){return c.match(RAIZ);}), caches.open(CACHE_FONTES)]).then(function(r){
    var pagina = r[0], cache = r[1];
    if(!pagina) return;
    return pagina.text().then(function(html){
      // o endereço é o do <link> da página, para não haver duas cópias dele para manter iguais
      var achado = /href="(https:\/\/fonts\.googleapis\.com\/[^"]+)"/.exec(html);
      if(!achado) return;
      var folha = achado[1].replace(/&amp;/g, '&');
      // modo cors: a resposta pode ser lida (a do <link> vem opaca); é guardada também, no lugar da folha da página
      return fetch(folha, {mode: 'cors', signal: controle.signal}).then(function(resposta){
        if(!resposta.ok) return;
        return resposta.clone().text().then(function(css){
          return cache.put(folha, resposta).then(function(){
            return Promise.all(arquivosDeFonte(css).map(function(u){
              return fetch(u, {mode: 'cors', signal: controle.signal}).then(function(r){
                if(r.ok) return cache.put(u, r);
              });
            }));
          });
        });
      });
    });
  }).catch(function(){
    // sem rede, o Google Fonts não respondeu ou o prazo acabou: a instalação não falha por isso
  }).then(function(){clearTimeout(prazo);});
}

// função arquivosDeFonte: recebe o texto da folha do Google Fonts e devolve os endereços (url(...)) dos blocos
// marcados /* latin */ e /* latin-ext */, os alfabetos do português. Os outros (cirílico, vietnamita…) ficam de fora.
function arquivosDeFonte(css){
  var lista = [], bloco = /\/\*\s*(latin|latin-ext)\s*\*\/\s*@font-face\s*\{([^}]*)\}/g, m, u;
  while((m = bloco.exec(css))){
    u = /url\(\s*['"]?([^'")]+)['"]?\s*\)/.exec(m[2]);
    if(u && lista.indexOf(u[1]) < 0) lista.push(u[1]);
  }
  return lista;
}

self.addEventListener('activate', function(event){
  event.waitUntil(caches.keys().then(function(nomes){
    return Promise.all(nomes.filter(function(n){return n !== CACHE_APP && n !== CACHE_FONTES;})
      .map(function(n){return caches.delete(n);}));
  }).then(function(){return self.clients.claim();}));
});

/* ===== pedidos ===== */
self.addEventListener('fetch', function(event){
  var pedido = event.request;
  if(pedido.method !== 'GET') return;
  var url = new URL(pedido.url);
  if(ehPagina(url)){responderPagina(event); return;}
  if(ehArquivoDoApp(url)){event.respondWith(guardadoOuRede(pedido)); return;}
  if(HOSTS_DE_FONTE.indexOf(url.hostname) >= 0){event.respondWith(fonteGuardadaOuRede(pedido)); return;}
  // todo o resto (banco, login, pdf.js) fica de fora: sem respondWith, o navegador vai direto à rede, como antes
});

// função ehPagina: recebe a URL e diz se é a página do app (./ ou index.html, da mesma origem), sem olhar a busca da
// URL. Navegar para outro arquivo da pasta (um documento de docs, por exemplo) vai para a rede.
function ehPagina(url){
  if(url.origin !== self.location.origin) return false;
  var pasta = new URL(RAIZ).pathname;
  return url.pathname === pasta || url.pathname === pasta + 'index.html';
}

// função ehArquivoDoApp: recebe a URL e diz se é o manifesto ou um ícone (icone-<tamanho>.png) da mesma origem.
function ehArquivoDoApp(url){
  if(url.origin !== self.location.origin) return false;
  var pasta = new URL(RAIZ).pathname;
  if(url.pathname === pasta + 'manifest.webmanifest') return true;
  return url.pathname.indexOf(pasta) === 0 && /^icone-\d+\.png$/.test(url.pathname.slice(pasta.length));
}

// função responderPagina: entrega na hora a cópia guardada da página (sem cópia, a da rede) e, em segundo plano,
// busca a página na rede para a próxima abertura (buscarVersaoNova).
function responderPagina(event){
  event.respondWith(caches.open(CACHE_APP).then(function(cache){
    return cache.match(RAIZ);
  }).then(function(guardada){
    return guardada || fetch(event.request);
  }));
  event.waitUntil(buscarVersaoNova(event.resultingClientId));
}

// função buscarVersaoNova: busca a página na rede, conferindo com o servidor (cache:'no-cache'). Se veio diferente da
// guardada, guarda a nova e avisa as janelas do app ({tipo:'versao-nova'}). A primeira cópia é só guardada, sem aviso.
// idDaJanela é a janela que está abrindo agora: ela pode ainda não estar na lista das janelas quando o aviso sai.
function buscarVersaoNova(idDaJanela){
  return caches.open(CACHE_APP).then(function(cache){
    return Promise.all([cache.match(RAIZ), fetch(RAIZ, {cache: 'no-cache'})]).then(function(r){
      var guardada = r[0], nova = r[1];
      // a cópia que vai para o cache sai antes de ler o texto: depois de lida, a resposta não pode ser guardada
      var copia = nova.clone();
      return Promise.all([guardada ? guardada.text() : null, textoDoApp(nova)]).then(function(textos){
        // o que veio não é o app (erro, redirecionamento, outra página): continua a cópia guardada, sem aviso
        if(textos[1] === null || textos[0] === textos[1]) return;
        return cache.put(RAIZ, copia).then(function(){
          if(textos[0] !== null) return avisarVersaoNova(idDaJanela);
        });
      });
    });
  }).catch(function(){
    // sem rede, ou o servidor não respondeu: fica a cópia que já está guardada
  });
}

// função avisarVersaoNova: manda {tipo:'versao-nova'} a cada janela do app, uma vez para cada uma.
function avisarVersaoNova(idDaJanela){
  return Promise.all([
    self.clients.matchAll({type: 'window', includeUncontrolled: true}),
    idDaJanela ? self.clients.get(idDaJanela) : null
  ]).then(function(r){
    var janelas = r[0].slice(), avisadas = {};
    if(r[1]) janelas.push(r[1]);
    janelas.forEach(function(j){
      if(avisadas[j.id]) return;
      avisadas[j.id] = true;
      j.postMessage({tipo: 'versao-nova'});
    });
  });
}

// função guardadoOuRede: devolve a cópia guardada do pedido ou, sem ela, a resposta da rede.
// Não guarda o que vem da rede: os ícones da T8 precisam entrar no install (com o manifesto) e trocar o número do
// CACHE_APP, senão nunca ficam guardados nem são atualizados.
function guardadoOuRede(pedido){
  return caches.match(pedido).then(function(guardada){
    return guardada || fetch(pedido);
  });
}

// função fonteGuardadaOuRede: devolve a fonte guardada ou, na primeira vez, busca na rede e guarda. A folha de estilo
// pedida pelo <link> viria "opaca" (sem como saber se é um erro): ela é buscada em modo cors, que dá para conferir, e só
// é guardada se deu certo. Se o modo cors falhar, a página recebe a resposta comum, sem guardar.
function fonteGuardadaOuRede(pedido){
  return caches.open(CACHE_FONTES).then(function(cache){
    return cache.match(pedido).then(function(guardada){
      if(guardada) return guardada;
      var busca = pedido.mode === 'no-cors' ? fetch(pedido.url, {mode: 'cors', credentials: 'omit'}) : fetch(pedido);
      return busca.then(function(resposta){
        if(!resposta.ok) throw resposta;
        cache.put(pedido, resposta.clone());
        return resposta;
      }).catch(function(){
        return fetch(pedido);
      });
    });
  });
}
