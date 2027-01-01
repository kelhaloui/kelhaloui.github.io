/* Scope /read/ only. Never change the other apps' caches. */
importScripts('./version.js?v=1.3.1');
const prefix='iqra-v1-', cacheName=prefix+READ_VERSION;
const files=['./','version.js','audio/short.js','audio/names.js','audio/long.js','audio/edge.js','index.html','manifest.webmanifest','style.css','book.svg','reader.js','deck.js',
 'naskh-layout.js','naskh-paths.js','hafs-layout.js','hafs-paths.js','words.js','advanced.js','examples.js',
 '/colours.js','/nunito.woff2','/quran/quran.woff2','/ayah/270/fonts/noto-naskh-arabic.woff2',
 '/ayah/270/assets/icon.svg','/ayah/270/remote.js'];
const urls=files.map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith(prefix)&&old!==cacheName)await caches.delete(old);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==location.origin)return;
 const key=u.origin+u.pathname,art=u.pathname.startsWith('/ayah/270/assets/');
 const clip=u.pathname.startsWith('/read/audio/edge/')&&u.pathname.endsWith('.mp3');
 if(!clip&&!art&&!urls.includes(key))return;
 e.respondWith((async()=>{
   const c=await caches.open(cacheName);
   const stored=await c.match(clip?req.url:key);
   if(clip){
     // Media elements often request partial content. Cache only entire MP3s.
     let whole=stored;
     if(!whole){
       whole=await fetch(req.url);
       if(whole.status!==200||whole.redirected)return whole;
       await c.put(req.url,whole.clone()).catch(()=>{});
     }
     const range=req.headers.get('Range');
     if(!range)return whole;
     const match=/^bytes=(\d+)-(\d*)$/.exec(range);
     if(!match)return fetch(req);
     const bytes=await whole.arrayBuffer();
     const from=+match[1],to=match[2]?Math.min(+match[2],bytes.byteLength-1):bytes.byteLength-1;
     if(from>to)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}});
     return new Response(bytes.slice(from,to+1),{status:206,headers:{
       'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(to-from+1),
       'Content-Range':'bytes '+from+'-'+to+'/'+bytes.byteLength
     }});
   }
   if(art&&stored)return stored;
   try{
     const r=await fetch(req);
     if(r.ok&&!r.redirected)await c.put(key,r.clone()).catch(()=>{});
     return r.ok||!stored?r:stored;
   }catch(err){if(stored)return stored; throw err;}
 })());
});
