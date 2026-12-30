/* Menyimpan game supaya bisa dibuka tanpa internet. Berkas selalu dicek ke server dulu, jadi pembaruan langsung masuk. */
const NAMA='hadvhy-family',ISI=['./','index.html','versi.json','huruf-1.css','huruf-2.css','three.min.js','manifest.webmanifest','ikon-180.png','ikon-192.png','ikon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAMA).then(c=>c.addAll(ISI)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(NAMA),lama=await c.match(e.request,{ignoreSearch:true});
    const baru=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(!lama)return baru;
    /* jaringan lambat: pakai simpanan setelah 4 detik */
    return Promise.race([baru.catch(()=>lama),new Promise(s=>setTimeout(()=>s(lama.clone()),4000))])})())});
