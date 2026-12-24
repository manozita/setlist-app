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

/* ===== instalar e ativar ===== */
self.addEventListener('install', function(event){
  // cache:'reload' busca no servidor, sem passar pelo cache comum do navegador, para guardar a versão publicada agora
  event.waitUntil(caches.open(CACHE_APP).then(function(cache){
    return cache.addAll([new Request(RAIZ, {cache: 'reload'}), new Request(MANIFESTO, {cache: 'reload'})]);
  }).then(guardarFontes).then(function(){return self.skipWaiting();}));
});

// função guardarFontes: guarda já na instalação a folha do Google Fonts que a página usa e os arquivos de fonte dos
// blocos latin e latin-ext dela. O navegador só baixa cada peso quando a tela o usa: sem isto, a fonte da cifra só
// ficaria guardada depois de uma cifra aberta com internet. Sem rede, a instalação segue, e as fontes são guardadas
// na primeira vez que a tela as usa (fonteGuardadaOuRede).
function guardarFontes(){
  return Promise.all([caches.open(CACHE_APP).then(function(c){return c.match(RAIZ);}), caches.open(CACHE_FONTES)]).then(function(r){
    var pagina = r[0], cache = r[1];
    if(!pagina) return;
    return pagina.text().then(function(html){
      // o endereço é o do <link> da página, para não haver duas cópias dele para manter iguais
      var achado = /href="(https:\/\/fonts\.googleapis\.com\/[^"]+)"/.exec(html);
      if(!achado) return;
      var folha = achado[1].replace(/&amp;/g, '&');
      // modo cors: a resposta pode ser lida (a do <link> vem opaca); é guardada também, no lugar da folha da página
      return fetch(folha, {mode: 'cors'}).then(function(resposta){
        if(!resposta.ok) return;
        return resposta.clone().text().then(function(css){
          return cache.put(folha, resposta).then(function(){
            return cache.addAll(arquivosDeFonte(css));
          });
        });
      });
    });
  }).catch(function(){
    // sem rede, ou o Google Fonts não respondeu: a instalação não falha por isso
  });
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
      if(!nova.ok) return;
      // a cópia que vai para o cache sai antes de ler o texto: depois de lida, a resposta não pode ser guardada
      var copia = nova.clone();
      return Promise.all([guardada ? guardada.text() : null, nova.text()]).then(function(textos){
        if(textos[0] === textos[1]) return;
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
function guardadoOuRede(pedido){
  return caches.match(pedido).then(function(guardada){
    return guardada || fetch(pedido);
  });
}

// função fonteGuardadaOuRede: devolve a fonte guardada ou, na primeira vez, busca na rede e guarda. A folha de estilo
// do Google Fonts vem "opaca" (o navegador não deixa ler o conteúdo, por ser de outro site) e é guardada assim mesmo.
function fonteGuardadaOuRede(pedido){
  return caches.open(CACHE_FONTES).then(function(cache){
    return cache.match(pedido).then(function(guardada){
      if(guardada) return guardada;
      return fetch(pedido).then(function(resposta){
        if(resposta.ok || resposta.type === 'opaque') cache.put(pedido, resposta.clone());
        return resposta;
      });
    });
  });
}
