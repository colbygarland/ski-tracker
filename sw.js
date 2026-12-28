// Keeps a copy of the app on the phone so it opens with no signal.
// Online, it fetches the newest page. Change CACHE when icons or fonts change.
// Saved ski days are in localStorage, so nothing here touches them.
const CACHE = 'ski-days-v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/baloo-2-latin-600-normal.woff2', 'fonts/baloo-2-latin-800-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('ski-days-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Weak signal on the hill: give the network 3 seconds, then use the saved page.
async function page(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match('./');
  const stop = new AbortController();
  const timer = saved && setTimeout(() => stop.abort(), 3000);
  try {
    const fresh = await fetch(request.url, { signal: stop.signal, cache: 'no-cache' });
    if (!fresh.ok) return saved || fresh;
    await cache.put('./', fresh.clone());
    return fresh;
  } catch (err) {
    if (saved) return saved;
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

self.addEventListener('fetch', e => {
  const { request } = e;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  e.respondWith(request.mode === 'navigate' ? page(request) : caches.match(request).then(hit => hit || fetch(request)));
});
