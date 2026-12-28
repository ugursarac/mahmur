// Açılan her şey telefonda kalır, Mahmur internetsiz de çalışır.
const C='mahmur-202612281513',ON=['./','./index.html','./mahmur.webmanifest','./uygulama/','./uygulama/match.js','./uygulama/fonts.css','./uygulama/gunes.mp3','./uygulama/fx-ac.mp3','./uygulama/fx-kapat.mp3','./uygulama/fx-sustu.mp3','./uygulama/kilif/pamuk.webp'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(ON)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mahmur-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||e.request.headers.has('range'))return;
 const sakla=r=>{if(r.status==200){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r};
 e.respondWith(e.request.mode=='navigate'?fetch(e.request).then(sakla).catch(()=>caches.match(e.request,{ignoreSearch:true})):caches.match(e.request).then(r=>r||fetch(e.request).then(sakla)))});
