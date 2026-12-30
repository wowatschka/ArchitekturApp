/* Service Worker: macht Baukunst offline nutzbar. App-Dateien, Texte und Karte werden beim Installieren geladen,
   Fotos beim Ansehen oder über die Einstellung "Fotos laden". Version und Pfad stehen in der Adresse dieser Datei. */
var Q=new URL(self.location.href).searchParams,V=Q.get('v')||'0',P=Q.get('p')||'';
var CACHE='baukunst-'+V,IMG='baukunst-img',FONT='baukunst-fonts';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','styles.css?v='+V,'app.js?v='+V].concat(['buildings','architects','models','texts.de','texts.en','texts.es','texts.fr','photos','arch.de'].map(function(n){return P+n+'.json?v='+V;}),[P+'world.json?v='+V],['font-sans-latin','font-sans-latin-ext','font-serif-latin','font-serif-latin-ext'].map(function(n){return n+'.woff2';}));
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(CACHE).then(function(c){
  return Promise.all(FILES.map(function(u){return fetch(u,{cache:'reload'}).then(function(r){if(r.ok)return c.put(u,r);}).catch(function(){});}));
 }).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('baukunst-')===0&&k!==CACHE&&k!==IMG&&k!==FONT;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));
});
function fromCache(req,name){return caches.open(name).then(function(c){return c.match(req);});}
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET')return;
 var u=new URL(r.url);
 if(u.origin===self.location.origin){
  if(u.pathname.slice(-12)==='/version.json'||u.pathname==='version.json'){
   e.respondWith(fetch(r,{cache:'no-store'}).catch(function(){return new Response('{}',{headers:{'content-type':'application/json'}});}));return;
  }
  if(r.mode==='navigate'){
   e.respondWith(fetch(r).then(function(res){var cp=res.clone();caches.open(CACHE).then(function(c){c.put('index.html',cp);});return res;}).catch(function(){return caches.open(CACHE).then(function(c){return c.match('index.html').then(function(m){return m||c.match('./');});});}));
   return;
  }
  e.respondWith(fromCache(r,CACHE).then(function(m){return m||fetch(r).then(function(res){if(res.ok){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp);});}return res;});}));
  return;
 }
 if(u.hostname==='upload.wikimedia.org'||u.hostname==='thumb.wikimedia.org'){
  e.respondWith(fromCache(r.url,IMG).then(function(m){
   if(m)return m;
   return fetch(r.url,{mode:'cors',credentials:'omit'}).then(function(res){if(res.ok){var cp=res.clone();caches.open(IMG).then(function(c){c.put(r.url,cp);});}return res;}).catch(function(){return fetch(r);});
  }));
  return;
 }
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){
  e.respondWith(fromCache(r.url,FONT).then(function(m){
   return m||fetch(r).then(function(res){if(res.ok||res.type==='opaque'){var cp=res.clone();caches.open(FONT).then(function(c){c.put(r.url,cp);});}return res;});
  }));
 }
});
