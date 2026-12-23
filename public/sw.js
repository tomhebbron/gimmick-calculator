const version='calculator-1'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['/','/index.html','/icon.png','/manifest.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))
