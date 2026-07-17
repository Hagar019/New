const CACHE_NAME = "hijr-cosmic-cache-v1";
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/manifest.json",
  "/icon.svg",
  // Fallbacks and main entry points for the Physics Calculator and Physics Glossary tabs
  "/?tab=calculator",
  "/?tab=physics-glossary"
];

// Install Event: Pre-cache static shell with resilient Promise.allSettled pattern
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[Service Worker] Pre-caching offline app shell");
      return Promise.allSettled(
        STATIC_ASSETS.map((asset) => {
          return cache.add(asset)
            .then(() => console.log(`[Service Worker] Pre-cached: ${asset}`))
            .catch((err) => console.warn(`[Service Worker] Optional pre-cache skipped for ${asset}:`, err));
        })
      );
    }).then(() => self.skipWaiting())
  );
});

// Activate Event: Clean up legacy caches while preserving critical fonts cache
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME && key !== "google-fonts-cache") {
            console.log("[Service Worker] Removing old cache:", key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Cache-first for assets, Network-first for APIs with fallback
self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);

  // Skip non-GET requests and non-http/https protocols to prevent crashes with browser extensions (like chrome-extension://)
  if (event.request.method !== "GET" || (requestUrl.protocol !== "http:" && requestUrl.protocol !== "https:")) {
    return;
  }

  // Handle Google Fonts (Cache First to support beautiful offline typography for Calculator and Glossary)
  if (requestUrl.hostname === "fonts.googleapis.com" || requestUrl.hostname === "fonts.gstatic.com") {
    event.respondWith(
      caches.open("google-fonts-cache").then((cache) => {
        return cache.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          return fetch(event.request).then((networkResponse) => {
            if (networkResponse.status === 200) {
              cache.put(event.request, networkResponse.clone());
            }
            return networkResponse;
          }).catch(() => {
            // Fallback gracefully if fonts can't be fetched
            return null;
          });
        });
      })
    );
    return;
  }

  // Handle API Requests (Network-First, fallback to Cache)
  if (requestUrl.pathname.startsWith("/api/")) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // Clone and cache the successful API response
          if (response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          // Fall back to cached API response if offline
          return caches.match(event.request).then((cachedResponse) => {
            if (cachedResponse) {
              return cachedResponse;
            }
            // If no match, return a custom JSON offline state
            return new Response(
              JSON.stringify({
                error: "You are currently offline. Cosmic servers are unreachable.",
                isOffline: true
              }),
              {
                headers: { "Content-Type": "application/json" }
              }
            );
          });
        })
    );
    return;
  }

  // Handle App Assets (Stale-While-Revalidate or Cache-First)
  // For navigation and page routes (like /?tab=calculator or /?tab=physics-glossary),
  // we want to ignore search parameters to match the cached root "/" offline.
  const isNavigation = event.request.mode === "navigate" || requestUrl.pathname === "/" || requestUrl.pathname === "/index.html";
  const matchOptions = isNavigation ? { ignoreSearch: true } : {};

  event.respondWith(
    caches.match(event.request, matchOptions).then((cachedResponse) => {
      if (cachedResponse) {
        // Fetch in background to update cache (Stale-While-Revalidate) with cloned responses to avoid body locking
        fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, responseToCache);
              });
            }
          })
          .catch(() => {
            // Silently ignore network failures when validating cache
          });
        return cachedResponse;
      }

      // Cache-miss: Fetch from network, then cache
      return fetch(event.request)
        .then((networkResponse) => {
          if (!networkResponse || networkResponse.status !== 200) {
            return networkResponse;
          }

          // Allow caching of same-origin responses or typical static assets
          const isSameOrigin = requestUrl.origin === self.location.origin;
          const isAssetType = /\.(js|css|json|svg|png|jpg|woff2|ico)$/i.test(requestUrl.pathname);
          
          // Explicitly identify and log caching of Physics Calculator and Glossary assets
          const isPhysicsAsset = requestUrl.pathname.includes("Calculator") || 
                                requestUrl.pathname.includes("Glossary") || 
                                isAssetType;

          if (networkResponse.type !== "basic" && !(networkResponse.type === "cors" && (isSameOrigin || isPhysicsAsset))) {
            return networkResponse;
          }

          if (isPhysicsAsset) {
            console.log("[Service Worker] Caching static asset for Physics Calculator / Glossary:", requestUrl.pathname);
          }

          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          return networkResponse;
        })
        .catch(() => {
          // If offline and request is for index.html / navigation, return pre-cached shell
          if (isNavigation || requestUrl.search.includes("tab=calculator") || requestUrl.search.includes("tab=physics-glossary")) {
            console.log("[Service Worker] Offline fallback triggered for Physics Calculator / Glossary route");
            return caches.match("/");
          }
        });
    })
  );
});
