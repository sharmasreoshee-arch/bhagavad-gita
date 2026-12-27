const CACHE="gita-shell-v1";
const SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET")return;
 if(u.hostname==="vedicscriptures.github.io"){
   e.respondWith(caches.open(CACHE).then(async c=>{
     const hit=await c.match(e.request);
     const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
     return hit||net;
   }));
 } else if(u.origin===location.origin){
   e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));
 }
});