const CACHE = 'mysite-v286';
/* Precache keys must exactly match the URLs pages request, otherwise
   caches.match() never hits (query params are part of the cache key).
   Bump styles.css?v= / app.js?v= / data.js?v= in every HTML head together
   with the versioned keys below.
   Only add URLs that return HTTP 200 for anonymous requests: /404.html is
   internal in nginx (returns 404), and including it here used to fail the
   whole install. Demo screenshots and PWA icons cache lazily on demand so
   first-visit install stays light. */
const SHELL = [
  './',
  './index.html',
  './projects.html',
  './showcase.html',
  './notes.html',
  './about.html',
  './archive.html',
  './project.html',
  './note.html',
  './styles.css?v=203',
  './styles-home.css?v=40',
  './styles-about.css?v=16',
  './fonts/syne-latin-var-v1.woff2',
  './fonts/space-grotesk-latin-var-v1.woff2',
  './xiaohongshu-logo.png',
  './app.js?v=144',
  './boot-guard.js?v=5',
  './data.js?v=65',
  './data-list.js?v=22',
  './notfound.js',
  './favicon-v2.svg',
  './manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      // Fetch navigations in parallel with service-worker startup.
      if (self.registration.navigationPreload) {
        try {
          await self.registration.navigationPreload.enable();
        } catch (error) {}
      }
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    })()
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  /* Navigations are network-first: a deploy lands on the next online
     visit instead of waiting for a second load. Offline falls back to
     the exact cached URL, then strips query params (?lang=en, ?slug=)
     so every precached page and detail shell works offline in both locales. */
  if (e.request.mode === 'navigate') {
    e.respondWith(
      (async () => {
        try {
          const preload = await e.preloadResponse;
          const response = preload || (await fetch(e.request));
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE).then((c) => c.put(e.request, clone));
          }
          return response;
        } catch (error) {
          const cached =
            (await caches.match(e.request)) ||
            (await caches.match(e.request, { ignoreSearch: true }));
          if (cached) return cached;
          const path = url.pathname;
          const shell = path.endsWith('/project.html')
            ? './project.html'
            : path.endsWith('/note.html')
              ? './note.html'
              : './index.html';
          return (await caches.match(shell)) || (await caches.match('./index.html')) || Response.error();
        }
      })()
    );
    return;
  }

  /* Versioned statics (?v=) are immutable: cache-first is safe because
     every deploy mints new URLs. Unversioned misses go to network. */
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request)
        .then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE).then((c) => c.put(e.request, clone));
          }
          return response;
        })
        .catch(() => Response.error());
    })
  );
});
