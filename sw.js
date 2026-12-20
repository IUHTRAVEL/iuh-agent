const C='iuh-agent-v4-mobile';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['.','index.html','styles.css?v=4-mobile','app.js?v=3','manifest.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.url.includes('generativelanguage.googleapis.com'))return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
