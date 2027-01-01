// 늘 새 파일을 먼저 받고, 인터넷이 끊겼을 때만 저장해 둔 것을 씀
const V='yasik-2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('yasik-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range')||!r.url.startsWith(self.registration.scope))return;const k=r.url.split('?')[0];
  const fresh=r.mode==='navigate'||/\/(index\.html)?$|\.(js|css|webmanifest)$/.test(new URL(k).pathname);
  e.respondWith((fresh?fetch(r.url,{cache:'no-cache',credentials:'same-origin'}):fetch(r)).then(x=>{if(x.ok&&x.status===200){const c=x.clone();caches.open(V).then(h=>h.put(k,c)).catch(()=>{})}return x}).catch(()=>caches.match(k).then(m=>m||Response.error())))});
