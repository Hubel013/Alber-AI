const C = "alber-shell-v4", CDN = "alber-cdn-v1";
self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k !== CDN).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Bibliothèques jsDelivr (versions fixées) : servies depuis le cache après la 1re visite → démarrage plus rapide.
  if (u.hostname === "cdn.jsdelivr.net") {
    e.respondWith(caches.open(CDN).then(c => c.match(e.request).then(m => m || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => { const c = r.clone(); caches.open(C).then(k => k.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(m => m || caches.match("./")))
  );
});
