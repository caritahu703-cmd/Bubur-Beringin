const C="bubur-v6",F=["./", "index.html", "manifest.webmanifest", "ati.jpg", "biasa.jpg", "icon-192.png", "icon-512.png", "jeruk.jpg", "kopi.jpg", "kulit.jpg", "paket1.jpg", "paket3.jpg", "polos.jpg", "puyuh.jpg", "spesial.jpg", "teh.jpg", "telur.jpg", "usus.jpg"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.match(r,{ignoreSearch:true}).then(a=>{const b=fetch(r).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res});if(a){e.waitUntil(b.catch(()=>{}));return a}return b}))});
