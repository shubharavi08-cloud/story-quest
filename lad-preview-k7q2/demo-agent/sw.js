const C='lad-preview-demo-v0-30';const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','xlsx.full.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  // run 94: weak signal - wait at most 3 s for the network, then open the saved copy; the network answer still refreshes the saved copy
  const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();return caches.open(C).then(c=>c.put(r,cp)).then(()=>res,()=>res)}return res});
  e.waitUntil(net.catch(()=>{}));
  const fb=()=>caches.match(r).then(m=>m||caches.match('index.html'));
  const slow=new Promise(ok=>setTimeout(ok,3000)).then(()=>caches.match(r)).then(m=>m||net);
  e.respondWith(Promise.race([net,slow]).catch(fb).then(x=>x||fb()))}
 else if(/fonts\.(googleapis|gstatic)\.com|cdnjs/.test(u.host)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})))}});
