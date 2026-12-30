/* ==========================================================================
   AR LAB — Service Worker (Offline-Ready PWA)
   - Precaches core app (~2 MB): HTML, CSS, manifest, 26 JS modules, 12 SFX
   - Network-first for HTML/JS/CSS/JSON so online updates always apply immediately
   - Cache-first on demand for heavy MediaPipe AR (~26 MB), SFX, and BGM
   - Relative URLs so it works on both GitHub Pages (/sinholab/) and Netlify/localhost (/)
   ========================================================================== */

const CACHE_VERSION = 'sinholab-offline-v1';

const PRECACHE_URLS = [
  './',
  './index.html',
  './so-kien-thuc.html',
  './styles.css',
  './manifest.json',
  './assets/favicon.svg',
  './js/app.js',
  './js/ar-camera.js',
  './js/audio.js',
  './js/curriculum.js',
  './js/curriculum-extra.js',
  './js/draw-props.js',
  './js/labs-bai23.js',
  './js/labs-bai24.js',
  './js/labs-bai26.js',
  './js/labs-bai27.js',
  './js/labs-bai29.js',
  './js/labs-chem9-extra.js',
  './js/labs-k6.js',
  './js/labs-k6-extra.js',
  './js/labs-k7.js',
  './js/labs-k7-extra.js',
  './js/labs-k8.js',
  './js/labs-k8-extra.js',
  './js/labs-phys6.js',
  './js/labs-phys7.js',
  './js/labs-phys7-extra.js',
  './js/labs-phys8.js',
  './js/labs-phys8-extra.js',
  './js/labs-phys9.js',
  './js/labs-phys9-extra.js',
  './js/minigame.js',
  './assets/sfx/boom.mp3',
  './assets/sfx/click.mp3',
  './assets/sfx/clink.mp3',
  './assets/sfx/correct.mp3',
  './assets/sfx/drop.mp3',
  './assets/sfx/fizz.mp3',
  './assets/sfx/flame.mp3',
  './assets/sfx/glass_break.mp3',
  './assets/sfx/ignite.mp3',
  './assets/sfx/lighter.mp3',
  './assets/sfx/pop.mp3',
  './assets/sfx/pour.mp3'
];

const AR_OFFLINE_URLS = [
  './assets/mediapipe/vision_bundle.mjs',
  './assets/mediapipe/hand_landmarker.task',
  './assets/mediapipe/wasm/vision_wasm_internal.js',
  './assets/mediapipe/wasm/vision_wasm_internal.wasm',
  './assets/mediapipe/wasm/vision_wasm_nosimd_internal.js',
  './assets/mediapipe/wasm/vision_wasm_nosimd_internal.wasm'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
        )
      );
      await self.skipWaiting();
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(
        keys
          .filter((k) => k.startsWith('sinholab-offline-') && k !== CACHE_VERSION)
          .map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })
  );
});

self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'CACHE_AR_OFFLINE') return;
  event.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      await Promise.allSettled(
        AR_OFFLINE_URLS.map((url) =>
          cache.match(url).then((hit) => hit || cache.add(url).catch(() => {}))
        )
      );
    })
  );
});

function isCacheableStaticAsset(url) {
  return url.pathname.includes('/assets/');
}

function canStoreResponse(req, res) {
  return (
    req.method === 'GET' &&
    !req.headers.has('range') &&
    res &&
    res.ok &&
    res.status === 200
  );
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (_) {
    return;
  }

  // Only handle same-origin requests; let external CDNs/fonts fail naturally when offline
  if (url.origin !== self.location.origin) return;

  // Heavy/static media & MediaPipe WASM/model: Cache-First (offline-friendly & fast)
  if (isCacheableStaticAsset(url)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (canStoreResponse(req, res)) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // Navigation & App Code (HTML/JS/CSS/JSON): Network-First with Cache Fallback
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (canStoreResponse(req, res)) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req, { ignoreSearch: req.mode === 'navigate' });
        if (cached) return cached;
        if (req.mode === 'navigate') {
          return (await caches.match('./index.html')) || (await caches.match('./'));
        }
        return Response.error();
      })
  );
});
