const CACHE='garage-v0.06';
const D=['./','index.html','app.js','daten.js','icons.js','qrcode.js','icon.svg','auto-range-rover-l405-3d-lack.webp','auto-range-rover-l405-3d.webp','auto-seat-ibiza-5-lack.webp','auto-seat-ibiza-5.webp','auto-vw-tiguan-2-lack.webp','auto-vw-tiguan-2.webp'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(D)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('garage-')&&x!=CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Erst Netz, sonst Speicher. Fremde Adressen (Spritpreise) bleiben unberuehrt.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(CACHE).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
