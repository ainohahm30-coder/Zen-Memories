const CACHE = 'zen-v2';

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c =>
    c.addAll(['./','index.html','gato.png',
    'manifest.json','icon.png','icon512.png'])
  ));
});

self.addEventListener('activate', e =>
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k =>
      k !== CACHE && k.startsWith('zen-')
    ).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()))
);

self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(() =>
    caches.match(e.request)
  ));
});
