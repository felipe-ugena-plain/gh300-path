// Service worker: funciona sin conexión. Sube VERSION al publicar cambios en la app (index.html).
// El contenido (content/) se pide primero a la red, así que las lecturas y preguntas nuevas llegan sin tocar este archivo.
const VERSION = 'v4.0.0';
const CACHE = 'gh300-' + VERSION;
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './content/index.json'];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(SHELL);
    try { // precarga todos los módulos publicados
      const idx = await (await fetch('./content/index.json', { cache: 'no-cache' })).json();
      const files = idx.domains.flatMap(d => d.modules.filter(m => m.status === 'ready' || m.status === 'legacy').flatMap(m => [`./content/modules/${m.id}.md`, `./content/modules/${m.id}.json`, `./content/modules/${m.id}.en.json`]));
      await c.addAll(files);
    } catch (err) {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const networkFirst = key => fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(key || req, cp)); } return r; }).catch(() => caches.match(key || req, { ignoreSearch: true }));
  if (req.mode === 'navigate') e.respondWith(networkFirst('./index.html'));
  else if (url.origin === location.origin && url.pathname.includes('/content/')) e.respondWith(networkFirst());
  else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => { const net = fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => hit); return hit || net; })));
  else if (url.origin === location.origin) e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
