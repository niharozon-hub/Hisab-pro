var C='hisab-fb-v113';
var A=['./','index.html','manifest.webmanifest','icon-192.png','logo.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(A.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('message',function(e){if(e.data==='skipWaiting')self.skipWaiting()});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(function(x){if(x&&x.ok){var cp=x.clone();caches.open(C).then(function(c){c.put(r,cp)})}return x}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('index.html')})}))});
