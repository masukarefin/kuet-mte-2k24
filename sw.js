const CACHE_NAME = 'kuet-mte-2k24-v1';
const CORE_ASSETS = [
  '/',
  '/index.html',
  '/squad.html',
  '/sys-log.html',
  '/campus.html',
  '/soon.html',
  '/assets/styles.css',
  '/assets/home-data.js',
  '/assets/mates-data.js',
  '/assets/sys-log-data.js',
  '/assets/campus-data.js',
  '/assets/soon-data.js',
  '/assets/app.js'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(res => {
        if (res && res.status === 200 && event.request.url.startsWith(self.location.origin)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
