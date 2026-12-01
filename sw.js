const CACHE_NAME = 'gpl-mods-pwa-v5';
const STATIC_ASSETS = [
    './',
    './index.html',
    './store.html',
    './archive.html',
    './signer.html',
    './profile-builder.html',
    './assets/app-shell.css',
    './assets/app-shell.js',
    './data/catalog.js',
    './manifest.json',
    './favicon.png',
    './logo.png'
];

// Install: pre-cache essential assets
self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(STATIC_ASSETS).catch(err => {
                console.warn('[SW] Pre-cache warning:', err);
            });
        })
    );
});

// Activate: clean up older caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
            );
        }).then(() => self.clients.claim())
    );
});

// Fetch: Network-First with Cache Fallback for dynamic requests, Cache-First for static assets
self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);

    // Skip non-GET requests and binary/config downloads (must be handled natively by iOS Safari)
    if (request.method !== 'GET') return;
    if (/\.(mobileconfig|ipa|zip|plist|p12|mobileprovision|wasm)$/i.test(url.pathname)) return;
    if (url.pathname.includes('/profiles/') || url.pathname.includes('/certs/') || url.pathname.includes('/ipas/')) return;

    // For store.html or index.html navigation, try network then fallback to cache
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then(networkResponse => {
                    const cloned = networkResponse.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(request, cloned));
                    return networkResponse;
                })
                .catch(async () => {
                    const cachedResponse = await caches.match(request);
                    if (cachedResponse) return cachedResponse;
                    // Fallback to store.html if navigating
                    return caches.match('./store.html');
                })
        );
        return;
    }

    // For static images, CSS, icons, fonts: Stale-While-Revalidate
    event.respondWith(
        caches.match(request).then(cachedResponse => {
            const fetchPromise = fetch(request).then(networkResponse => {
                if (networkResponse && networkResponse.status === 200) {
                    const cloned = networkResponse.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(request, cloned));
                }
                return networkResponse;
            }).catch(() => {/* ignore offline network failure */});

            return cachedResponse || fetchPromise;
        })
    );
});
