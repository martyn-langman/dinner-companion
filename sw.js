// Works offline, and picks up a new index.html whenever you are online.
const C='dinnerplanner-v1',F=['./','index.html','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
// Only ever clear this app's own old caches: other apps on the same github.io address share the cache list.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dinnerplanner-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)||/\.png(\?|$)/.test(e.request.url))return; // icons always come straight from the site
 e.respondWith((async()=>{const c=await caches.open(C);try{const a=new AbortController(),t=setTimeout(()=>a.abort(),4000),r=await fetch(e.request.url,{cache:'no-cache',signal:a.signal});clearTimeout(t);if(r.ok)c.put(e.request.url.split(/[?#]/)[0],r.clone());return r}
 catch(x){return await c.match(e.request,{ignoreSearch:true})||await c.match('index.html')||Response.error()}})())});
