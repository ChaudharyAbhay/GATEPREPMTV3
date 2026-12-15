const CACHE_VERSION = "v2";
const STATIC_CACHE = `gateprepmt-static-${CACHE_VERSION}`;
const PAGE_CACHE = `gateprepmt-pages-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  "/",
  "/papers",
  "/questions",
  "/mock-tests",
  "/study",
  "/study/formulas",
  "/study/concepts",
  "/study/flashcards",
  "/study/trends",
  "/study/reference",
  "/results/offline-shell",
  "/eval-keys/mocks-pool.json",
  "/pwa-192.png",
  "/logo-mark.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(PAGE_CACHE).then((cache) =>
      Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          fetch(url, { cache: "reload" }).then((res) => {
            if (res && res.ok) {
              return cache.put(url, res);
            }
          })
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  const allowed = new Set([STATIC_CACHE, PAGE_CACHE]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("gateprepmt-") && !allowed.has(k))
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isStaticAsset(pathname) {
  return (
    pathname.startsWith("/_next/static/") ||
    pathname.startsWith("/questions/") ||
    pathname.startsWith("/eval-keys/") ||
    pathname === "/logo-mark.png" ||
    pathname === "/pwa-192.png" ||
    pathname === "/pwa-512.png" ||
    pathname === "/apple-touch-icon.png" ||
    pathname === "/icon.png"
  );
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/auth/")) return;
  if (url.pathname === "/sw.js") return;

  // Immutable / static assets: cache-first with background refresh for eval-keys
  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      caches.open(STATIC_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        const networkPromise = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              void cache.put(req, res.clone());
            }
            return res;
          })
          .catch(() => null);

        if (cached) {
          if (url.pathname.startsWith("/eval-keys/")) {
            event.waitUntil(networkPromise);
          }
          return cached;
        }
        const net = await networkPromise;
        return net || new Response("Offline asset unavailable", { status: 503 });
      })
    );
    return;
  }

  // Navigations & Next.js RSC payloads: network-first with offline cache fallback
  if (
    req.mode === "navigate" ||
    req.headers.has("rsc") ||
    url.searchParams.has("_rsc")
  ) {
    event.respondWith(
      caches.open(PAGE_CACHE).then(async (cache) => {
        try {
          const res = await fetch(req);
          if (res && res.ok) {
            void cache.put(req, res.clone());
          }
          return res;
        } catch {
          const cachedExact = await cache.match(req);
          if (cachedExact) return cachedExact;

          if (req.mode === "navigate") {
            if (url.pathname.startsWith("/results/")) {
              const offlineResults = await cache.match("/results/offline-shell");
              if (offlineResults) return offlineResults;
            }
            const cachedHome = await cache.match("/");
            if (cachedHome) return cachedHome;
          }
          return new Response("Offline — page not cached yet.", {
            status: 503,
            headers: { "Content-Type": "text/plain" },
          });
        }
      })
    );
  }
});
