const CACHE='year-of-hope-2027-v4-icon';
const HOME = new URL('index.html',self.registration.scope).href;
const optionalFiles=['style.css','app.js','passages.js','manifest.json','assets/icon-192.png','assets/icon-512.png','assets/flower-1-1.png','assets/flower-2-1.png','assets/flower-3-1.png','assets/flower-3-2.png','assets/flower-4-1.png','assets/flower-5-1.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const page=await fetch(HOME,{cache:'reload'});
 if(!page.ok)throw new Error('Could not cache application');
 await cache.put(HOME,page.clone());
 await cache.put(self.registration.scope,page);
 await Promise.all(optionalFiles.map(async file=>{
  try {
   const url=new URL(file,self.registration.scope).href;
   const response=await fetch(url,{cache:'reload'});
   if(response.ok)await cache.put(url,response);
  }catch(_){}
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('year-of-hope-2027-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  try{
   const response=await fetch(event.request);
   if(response.ok)await cache.put(event.request,response.clone());
   return response;
  }catch(_){
   return await cache.match(event.request)||(event.request.mode==='navigate'?await cache.match(HOME):undefined)||Response.error();
  }
 })());
});
