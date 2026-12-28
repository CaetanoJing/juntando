const CACHE='meta2027-v24';
const ROOT=new URL('./',self.location.href).href;
const url=p=>new URL(p,ROOT).href;
const SHELL=url('index.html');
const ASSETS=['index.html','recuperar.html','manifest.webmanifest','manifest.webmanifest?v=24','icon-192.png','icon-512.png','maskable-512.png','apple-touch-icon.png'].map(url);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();await Promise.all((await caches.keys()).filter(k=>/^meta2027-v(?:1|2|21|22|23)$/.test(k)).map(k=>caches.delete(k)))})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(ROOT))return;const u=new URL(r.url);if(r.mode==='navigate'){e.respondWith((async()=>{try{const response=await fetch(r,{cache:'no-store'});if(response.ok)return response}catch{}const c=await caches.open(CACHE);return await c.match(u.pathname.endsWith('/recuperar.html')?url('recuperar.html'):SHELL)||Response.error()})());return}if(!ASSETS.includes(r.url)||r.cache==='no-store')return;e.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(r)||fetch(r)})())});
