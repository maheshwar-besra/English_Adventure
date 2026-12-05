/**
 * E4A Study Class – Service Worker (sw.js)
 * Place this file in your repository ROOT folder (right next to index.html).
 *
 * Strategy:
 * - Logo image: Cache-First (ignores ?v= query strings; bump CACHE_NAME when replacing logo.png)
 * - HTML pages, Tailwind CDN & Google Fonts: Stale-While-Revalidate
 */

const CACHE_NAME = "e4a-grammar-v2";

// Core assets to pre-cache on first visit (relative paths work on GitHub Pages)
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./assets/logo.png",
];

// Install: pre-cache core shell and activate immediately
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .catch((err) => console.warn("SW pre-cache warning:", err))
      .then(() => self.skipWaiting())
  );
});

// Activate: delete older cache versions (including old logo.png) and take control of open tabs
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Fetch: serve cached files instantly and refresh in the background
self.addEventListener("fetch", (event) => {
  const req = event.request;

  // Only cache GET requests
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // 1. Brand Logo: Cache-First, ignoring ?v= query parameters
  if (url.pathname.toLowerCase().endsWith("/assets/logo.png")) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.ok) {
              cache.put("./assets/logo.png", res.clone());
            }
            return res;
          });
        })
      )
    );
    return;
  }

  // 2. HTML pages (ignore ?lang=&level= when looking up cache)
  const isSameOrigin = url.origin === self.location.origin;
  const isHtmlPage =
    req.mode === "navigate" ||
    (isSameOrigin && url.pathname.endsWith(".html"));

  if (isHtmlPage) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req, { ignoreSearch: true }).then((cached) => {
          const networkFetch = fetch(req)
            .then((res) => {
              if (res && res.ok) {
                cache.put(url.origin + url.pathname, res.clone());
              }
              return res;
            })
            .catch(() => cached);

          // Serve immediately from cache if available; otherwise wait for network
          return cached || networkFetch;
        })
      )
    );
    return;
  }

  // 3. External CDNs (Tailwind & Google Fonts) + other same-origin assets: Stale-While-Revalidate
  const isCacheableExternal =
    url.hostname === "cdn.tailwindcss.com" ||
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com";

  if (isSameOrigin || isCacheableExternal) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          const networkFetch = fetch(req)
            .then((res) => {
              // Cache both normal (200) and opaque CORS responses
              if (res && (res.ok || res.type === "opaque")) {
                cache.put(req, res.clone());
              }
              return res;
            })
            .catch(() => cached);

          return cached || networkFetch;
        })
      )
    );
  }
});
