const C = "alber-shell-v3";
self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => { const c = r.clone(); caches.open(C).then(k => k.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(m => m || caches.match("./")))
  );
});

// Notifications d’Alby
self.addEventListener("push", e => {
  let d = {}; try { d = e.data.json(); } catch {}
  e.waitUntil(self.registration.showNotification(d.title || "Alby", { body: d.body || "Alby a terminé ta tâche.", icon: "icon-512.png", tag: d.tag || "alby" }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window" }).then(l => l[0] ? l[0].focus() : clients.openWindow("./")));
});
