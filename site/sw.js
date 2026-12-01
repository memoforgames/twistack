// Twistack service worker — plays offline after the first visit.
// Bump VERSION on every update so players receive the new files.
const VERSION="twistack-v1.33";
const SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const req=e.request;if(req.method!=="GET")return;const url=new URL(req.url);
 if(req.mode==="navigate"){const app=/\/(index\.html)?$/.test(url.pathname);e.respondWith(fetch(req).then(r=>{if(app&&r.ok){const c=r.clone();caches.open(VERSION).then(x=>x.put("./index.html",c))}return r}).catch(()=>app?caches.match("./index.html"):caches.match(req)));return;}
 e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r&&(r.ok||r.type==="opaque")&&(url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname))){const c=r.clone();caches.open(VERSION).then(x=>x.put(req,c))}return r}).catch(()=>hit)))});
