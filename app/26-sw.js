/* Licentia service worker - caches the whole app on first load, offline afterwards */
var VERSION = 'licentia-1.0.3-r1';
var ASSETS = [
  './', 'index.html', 'style.css', 'fonts.css', 'pwa.css',
  'data.js', 'content.js', 'core.js', 'home.js',
  'studywhy.js', 'studywhy-en.js', 'study.js', 'library.js', 'pwa.js',
  'appicon.png', 'manifest.json',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
  'fonts/cairo-600-arabic.woff2', 'fonts/cairo-600-latin.woff2'
];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(VERSION).then(function(c){ return c.addAll(ASSETS); }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== VERSION; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate'){
    e.respondWith(caches.match('index.html').then(function(r){ return r || fetch(req); }));
    return;
  }
  e.respondWith(
    caches.match(req).then(function(r){
      if (r) return r;
      return fetch(req).then(function(res){
        if (res && res.ok && res.type === 'basic'){
          var copy = res.clone();
          caches.open(VERSION).then(function(c){ c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
