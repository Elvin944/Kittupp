const C='kx-v7';
const U=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
'https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(U.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
const same=new URL(r.url).origin===location.origin;
if(!same&&!r.url.startsWith('https://cdnjs.cloudflare.com/'))return;
e.respondWith(same?fetch(r).then(n=>{if(n&&n.status===200){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp))}return n}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html')))
:caches.match(r).then(m=>m||fetch(r).then(n=>{if(n&&n.status===200){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp))}return n})))});
