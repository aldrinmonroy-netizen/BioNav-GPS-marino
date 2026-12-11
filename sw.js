const CACHE_NAME = "bionav-gps-marino-v12";
const TILES_CACHE_NAME = "bionav-map-tiles-v1";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./profiles.js",
  "./manifest.webmanifest",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.css",
  "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.js",
  "https://cdn.jsdelivr.net/npm/@turf/turf@7/turf.min.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map(async (url) => {
          const isExternal = /^https?:\/\//i.test(url);
          const req = isExternal ? new Request(url, { mode: "cors" }) : url;
          const res = await fetch(req);
          if (res.ok) {
            await cache.put(url, res);
          }
        })
      );
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", (event) => {
  const validCaches = [CACHE_NAME, TILES_CACHE_NAME];
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => !validCaches.includes(k)).map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  // Teselas cartográficas en caché separada para no perderlas al actualizar la app
  if (
    url.hostname.includes("openstreetmap.org") ||
    url.hostname.includes("arcgisonline.com")
  ) {
    event.respondWith(
      caches.open(TILES_CACHE_NAME).then(async (tileCache) => {
        const cachedTile = await tileCache.match(event.request);
        try {
          const res = await fetch(event.request);
          if (res && res.ok) {
            tileCache.put(event.request, res.clone());
          }
          return res;
        } catch {
          return (
            cachedTile ||
            new Response("", { status: 503, statusText: "Offline tile" })
          );
        }
      })
    );
    return;
  }

  // Recursos de la app y CDN: caché primero, red como respaldo
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request)
        .then((res) => {
          if (
            res &&
            res.ok &&
            (url.origin === self.location.origin ||
              url.hostname.includes("cdn.jsdelivr.net"))
          ) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => {
          if (event.request.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("", { status: 503, statusText: "Offline" });
        });
    })
  );
});
