const C='maddie-v4',F=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "sticker1.jpg", "sticker2.jpg", "outfit1.jpg", "inspo4.jpg", "inspo5.jpg", "outfit2.jpg", "outfit3.jpg", "inspo6.jpg", "inspo7.jpg", "inspo1.jpg", "inspo2.jpg", "inspo3.jpg"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith('http'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
