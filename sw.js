/* GLICO Attendance service worker: installable + opens offline. Database calls are never cached. */
const V='atds-v28';
const SHELL=['./','index.html','manifest.json','logo.png','icon-192.png','icon-512.png','icon-maskable-192.png','icon-maskable-512.png','apple-touch-icon.png'];
const LIBS=['https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
const EXT=/^https:\/\/(www\.gstatic\.com\/firebasejs\/|fonts\.googleapis\.com\/|fonts\.gstatic\.com\/)/;
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
 await Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})));
 await Promise.all(LIBS.map(u=>{const r=new Request(u,{mode:'no-cors'});return fetch(r).then(x=>c.put(r,x)).catch(()=>{})}));
 self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=q.url;
 if(q.mode==='navigate'&&u.startsWith(self.location.origin)){e.respondWith(fetch(q).then(r=>{const k=r.clone();caches.open(V).then(c=>c.put(q,k)).catch(()=>{});return r}).catch(()=>caches.match(q).then(m=>m||caches.match('index.html')||caches.match('./'))));return}
 if(u.startsWith(self.location.origin)){e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put(q,k)).catch(()=>{})}return r}).catch(()=>caches.match(q)));return}
 if(EXT.test(u)){e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>{const k=r.clone();caches.open(V).then(c=>c.put(q,k)).catch(()=>{});return r})));return}
});
