const CACHE = "arkheon-v4";
const CORE_ASSETS = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/assets/ARKHEON-transparent.png",
  "/assets/ARKHEON-32.png",
  "/assets/ARKHEON-192.png",
  "/assets/ARKHEON-512.png",
  "/assets/DuleDat.webp",
  "/assets/Ukke.webp",
  "/assets/Namaked.webp",
  "/privacy.html",
  "/terms.html"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match(event.request).then(cached => cached || caches.match("/index.html")))
  );
});
