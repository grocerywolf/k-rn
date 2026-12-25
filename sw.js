// network first, cache as the offline fallback. Only this app's own caches are ever removed: other apps on the same address keep theirs
const NAME='korn-v1',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','favicon-32.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('korn-')&&n!=NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!='GET'||!e.request.url.startsWith('http'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const c=r.clone();e.waitUntil(caches.open(NAME).then(x=>x.put(e.request,c)))}return r}).catch(async()=>await (await caches.open(NAME)).match(e.request,{ignoreSearch:e.request.mode=='navigate'})||Response.error()));
});
