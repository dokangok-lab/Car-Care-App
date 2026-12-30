const CACHE='garage-v0.41';
const D=['./','index.html','app.js','daten.js','autos.js','motoren.js','wissen.js','bericht.js','schein.js','lesen.js','icons.js','qrcode.js','icon.svg','schrift-80er.woff2','rad-dopp-silber.webp','rad-dopp-bi.webp','rad-fuenf-silber.webp','rad-fuenf-bi.webp','rad-viel-silber.webp','rad-viel-schwarz.webp','rad-dreh-bi.webp','rad-aero-bi.webp','rad-kappe-silber.webp','rad-stahl-stahl.webp','kennzeichen-mittel.woff2','kennzeichen-eng.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(D)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('garage-')&&x!=CACHE&&x!='garage-autos'&&x!='garage-lesen-1').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Erst Netz, sonst Speicher. Fremde Adressen (Spritpreise) bleiben unberuehrt.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;if(/\/autos\/.+\.webp$/.test(u.pathname))return e.respondWith(caches.open('garage-autos').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));
// Texterkennung (11 MB): nur einmal laden, danach aus dem Speicher
if(/\/(lesen-\d\.onnx|ort[\w.-]+\.(wasm|js))$/.test(u.pathname))return e.respondWith(caches.open('garage-lesen-1').then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(CACHE).then(c=>c.put(e.request,k));return r}return caches.match(e.request,{ignoreSearch:true}).then(c=>c||r)}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
// Tipp auf die Mitteilung zur laufenden Fahrt oeffnet die App
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async l=>{if(l[0]){await l[0].focus().catch(()=>{});l[0].postMessage('fahrt')}else await self.clients.openWindow('./#fahrt')}))});
