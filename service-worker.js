const CACHE='year-of-hope-2027-v1';
const ASSETS=['./','./index.html','./style.css','./app.js','./passages.js','./manifest.json','./assets/icon-192.png','./assets/icon-512.png','./assets/flower-1-1.png','./assets/flower-2-1.png','./assets/flower-3-1.png','./assets/flower-3-2.png','./assets/flower-4-1.png','./assets/flower-5-1.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('year-of-hope-2027-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):Response.error())))});
