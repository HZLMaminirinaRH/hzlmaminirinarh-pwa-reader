export function createHybridSw({
  cacheName = "pwa-cache-v1",
  precacheUrls = ["./", "./index.html"],
  dataPrefixes = ["/data/", "/assets/"]
} = {}) {
  self.addEventListener("install", (event) => {
    event.waitUntil(caches.open(cacheName).then((c) => c.addAll(precacheUrls)));
    self.skipWaiting();
  });

  self.addEventListener("activate", (event) => {
    event.waitUntil(
      caches.keys().then((keys) =>
        Promise.all(keys.filter((k) => k !== cacheName).map((k) => caches.delete(k)))
      )
    );
    self.clients.claim();
  });

  self.addEventListener("fetch", (event) => {
    const req = event.request;
    if (req.method !== "GET") return;
    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    const isData = dataPrefixes.some((p) => url.pathname.includes(p));
    if (isData) {
      event.respondWith(
        caches.match(req).then((cached) =>
          cached || fetch(req).then((res) => {
            const copy = res.clone();
            caches.open(cacheName).then((c) => c.put(req, copy));
            return res;
          })
        )
      );
      return;
    }

    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(cacheName).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req))
    );
  });
}
