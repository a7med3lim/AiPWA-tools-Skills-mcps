/* Skills app service worker.
   Every build gets a new cache name, and the shell is network-first so an
   installed copy picks up new files on the next online load instead of
   serving the old app.js forever.
   Precache: the four files the app cannot start without are retried once and
   then allowed to fail the install loudly, so a half-empty shell is never
   silently accepted. Everything else (manifest, icons, data) is best effort,
   retried once, and topped up again on activate. */
var CACHE = 'skills-shell-v31';
var CORE = ['./', 'index.html', 'style.css?v=28', 'app.js?v=28'];
var EXTRA = ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'data.json'];

function add(c, u) {
  return c.add(new Request(u, { cache: 'reload' }));
}
function retry(c, u) {
  return add(c, u).catch(function (err) {
    return new Promise(function (r) { setTimeout(r, 700); }).then(function () { return add(c, u); });
  });
}
function topUp(c) {
  return Promise.all(CORE.concat(EXTRA).map(function (u) {
    return c.match(u).then(function (hit) { return hit ? null : retry(c, u); }).catch(function () {});
  }));
}

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      // core: if these still fail after a retry, the install fails on purpose
      return Promise.all(CORE.map(function (u) { return retry(c, u); })).then(function () {
        return Promise.all(EXTRA.map(function (u) { return retry(c, u).catch(function () {}); }));
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () {
      return caches.open(CACHE).then(topUp).catch(function () {});
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET') return;
  var u = new URL(r.url);
  if (u.origin !== location.origin) return;

  // network first everywhere: always try the real file, fall back to the cache offline
  e.respondWith(
    fetch(r).then(function (res) {
      if (res && res.status === 200 && res.type === 'basic') {
        var cp = res.clone();
        caches.open(CACHE).then(function (c) { c.put(r, cp); }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(r, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (r.mode === 'navigate') {
          return caches.match('index.html').then(function (h) { return h || caches.match('./'); });
        }
        return new Response('', { status: 504, statusText: 'offline' });
      });
    })
  );
});
