const CACHE_NAME = "bionav-gps-marino-v12";
const TILES_CACHE_NAME = "bionav-map-tiles-v1";

const APP_SHELL = [
  "./",
  "./index.html",
  "./profiles.js",
  "./manifest.webmanifest",
  "./icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  const validCaches = [CACHE_NAME, TILES_CACHE_NAME];
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => !validCaches.includes(key))
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

function isMapTileRequest(url) {
  return (
    url.hostname.includes("tile.openstreetmap.org") ||
    url.hostname.includes("arcgisonline.com") ||
    url.pathname.includes("/tile/")
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  if (isMapTileRequest(url)) {
    event.respondWith(
      caches.open(TILES_CACHE_NAME).then(async (tileCache) => {
        const cachedTile = await tileCache.match(req);
        if (cachedTile) {
          return cachedTile;
        }
        try {
          const netRes = await fetch(req);
          if (netRes && (netRes.ok || netRes.type === "opaque")) {
            tileCache.put(req, netRes.clone()).catch(() => {});
          }
          return netRes;
        } catch (err) {
          return Response.error();
        }
      })
    );
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req)
          .then((netRes) => {
            if (netRes && netRes.ok) {
              const copy = netRes.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
            }
            return netRes;
          })
          .catch(() => caches.match("./index.html"));
      })
    );
  }
});
