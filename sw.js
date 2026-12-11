/* Offline support: app shell is cached on install; CDN files (Chart.js, fonts) are cached the first time they load. */
const C='smartattend-v1',CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const keep=res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res};
 e.respondWith(r.mode==='navigate'?fetch(r).then(keep).catch(()=>caches.match('index.html')):caches.match(r).then(h=>h||fetch(r).then(keep)))});
