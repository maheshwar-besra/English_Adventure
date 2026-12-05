/**
 * E4A Study Class – Offline PWA Service Worker (sw.js)
 * Place this file in your repository ROOT folder (right next to index.html).
 *
 * Strategy:
 * - Pre-caches index.html, manifest.json, logo.png, Tailwind CDN, and all 39 lessons (L1–L3)
 * - Logo image: Cache-First (ignores ?v= query strings; bump CACHE_NAME when replacing logo.png)
 * - HTML pages, Tailwind CDN & Google Fonts: Stale-While-Revalidate with offline fallback
 */

const CACHE_NAME = "e4a-grammar-v14";

// Core app shell files (must cache for offline launch)
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/logo.png",
];

// All 13 Topics × 3 Levels (39 interactive lessons) for full offline access
const LESSON_ASSETS = [
  // Topic 01: The Sentence
  "./l1/sentence_L1.html",
  "./l2/sentence_L2.html",
  "./l3/sentence_L3.html",
  // Topic 02: Noun
  "./l1/noun_L1.html",
  "./l2/noun_L2.html",
  "./l3/noun_L3.html",
  // Topic 03: One and Many
  "./l1/one_and_many_L1.html",
  "./l2/one_and_many_L2.html",
  "./l3/one_and_many_L3.html",
  // Topic 04: Gender
  "./l1/gender_L1.html",
  "./l2/gender_L2.html",
  "./l3/gender_L3.html",
  // Topic 05: Pronoun
  "./l1/pronoun_L1.html",
  "./l2/pronoun_L2.html",
  "./l3/pronoun_L3.html",
  // Topic 06: Articles
  "./l1/articles_L1.html",
  "./l2/articles_L2.html",
  "./l3/articles_L3.html",
  // Topic 07: Adjective
  "./l1/adjective_L1.html",
  "./l2/adjective_L2.html",
  "./l3/adjective_L3.html",
  // Topic 08: Verb
  "./l1/verb_L1.html",
  "./l2/verb_L2.html",
  "./l3/verb_L3.html",
  // Topic 09: Helping Verbs
  "./l1/helping_verbs_L1.html",
  "./l2/helping_verbs_L2.html",
  "./l3/helping_verbs_L3.html",
  // Topic 10: Adverb
  "./l1/adverb_L1.html",
  "./l2/adverb_L2.html",
  "./l3/adverb_L3.html",
  // Topic 11: Preposition
  "./l1/preposition_L1.html",
  "./l2/preposition_L2.html",
  "./l3/preposition_L3.html",
  // Topic 12: Conjunction
  "./l1/conjunction_L1.html",
  "./l2/conjunction_L2.html",
  "./l3/conjunction_L3.html",
  // Topic 13: Opposite Words
  "./l1/opposite_L1.html",
  "./l2/opposite_L2.html",
  "./l3/opposite_L3.html",
];

// External styling assets to warm up for offline rendering
const EXTERNAL_ASSETS = [
  "https://cdn.tailwindcss.com",
];

// Install: pre-cache core shell + all 39 lessons gracefully so one slow file never breaks install
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        // Cache core shell first
        await cache.addAll(CORE_ASSETS).catch((err) => {
          console.warn("SW core pre-cache warning:", err);
        });

        // Cache all 39 lessons individually so a single missing/slow file won't abort installation
        await Promise.allSettled(
          LESSON_ASSETS.map((url) =>
            fetch(url)
              .then((res) => {
                if (res && res.ok) return cache.put(url, res);
              })
              .catch(() => {})
          )
        );

        // Warm up Tailwind CDN for offline styling
        await Promise.allSettled(
          EXTERNAL_ASSETS.map((url) =>
            fetch(url, { mode: "no-cors" })
              .then((res) => {
                if (res) return cache.put(url, res);
              })
              .catch(() => {})
          )
        );
      })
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
            .catch(() => cached || cache.match("./index.html"));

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
