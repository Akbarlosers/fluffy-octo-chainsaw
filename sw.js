/**
 * ZType Clone - Service Worker
 * Progressive Web App implementation with caching strategies
 * 
 * @author ZType Clone Developer
 * @version 1.0.0
 */

'use strict';

// ===== CACHE CONFIGURATION =====
const CACHE_NAME = 'ztype-clone-v1.0.0';
const STATIC_CACHE = 'ztype-static-v1.0.0';
const DYNAMIC_CACHE = 'ztype-dynamic-v1.0.0';

// Files to cache immediately
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/styles.css',
    '/script.js',
    '/words.json',
    '/test-suite.js',
    '/game-tests.js',
    '/manifest.json'
];

// Audio files (optional - cache if available)
const AUDIO_ASSETS = [
    '/sounds/shoot.mp3',
    '/sounds/explosion.mp3',
    '/sounds/hit.mp3',
    '/sounds/powerup.mp3',
    '/sounds/background.mp3'
];

// Cache strategies
const CACHE_STRATEGIES = {
    CACHE_FIRST: 'cache-first',
    NETWORK_FIRST: 'network-first',
    STALE_WHILE_REVALIDATE: 'stale-while-revalidate'
};

// ===== SERVICE WORKER EVENTS =====

// Install Event - Cache static assets
self.addEventListener('install', (event) => {
    console.log('Service Worker: Installing...');
    
    event.waitUntil(
        Promise.all([
            // Cache static assets
            caches.open(STATIC_CACHE).then((cache) => {
                console.log('Service Worker: Caching static assets');
                return cache.addAll(STATIC_ASSETS);
            }),
            
            // Try to cache audio assets (don't fail if not available)
            caches.open(STATIC_CACHE).then((cache) => {
                console.log('Service Worker: Attempting to cache audio assets');
                return Promise.allSettled(
                    AUDIO_ASSETS.map(asset => 
                        cache.add(asset).catch(err => 
                            console.warn(`Failed to cache ${asset}:`, err)
                        )
                    )
                );
            })
        ]).then(() => {
            console.log('Service Worker: Installation complete');
            // Force activation of new service worker
            return self.skipWaiting();
        })
    );
});

// Activate Event - Clean up old caches
self.addEventListener('activate', (event) => {
    console.log('Service Worker: Activating...');
    
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    // Delete old caches
                    if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
                        console.log('Service Worker: Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        }).then(() => {
            console.log('Service Worker: Activation complete');
            // Take control of all pages immediately
            return self.clients.claim();
        })
    );
});

// Fetch Event - Handle network requests
self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    
    // Skip non-GET requests
    if (request.method !== 'GET') {
        return;
    }
    
    // Skip cross-origin requests (except for fonts/CDN resources)
    if (url.origin !== location.origin && !isCDNResource(url)) {
        return;
    }
    
    // Determine cache strategy based on resource type
    const strategy = getCacheStrategy(request);
    
    event.respondWith(
        handleRequest(request, strategy)
    );
});

// ===== CACHE STRATEGY IMPLEMENTATIONS =====

async function handleRequest(request, strategy) {
    try {
        switch (strategy) {
            case CACHE_STRATEGIES.CACHE_FIRST:
                return await cacheFirst(request);
            
            case CACHE_STRATEGIES.NETWORK_FIRST:
                return await networkFirst(request);
            
            case CACHE_STRATEGIES.STALE_WHILE_REVALIDATE:
                return await staleWhileRevalidate(request);
            
            default:
                return await networkFirst(request);
        }
    } catch (error) {
        console.error('Service Worker: Request handling failed:', error);
        return await handleOfflineFallback(request);
    }
}

// Cache First - Good for static assets
async function cacheFirst(request) {
    const cachedResponse = await caches.match(request);
    
    if (cachedResponse) {
        return cachedResponse;
    }
    
    try {
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const cache = await caches.open(STATIC_CACHE);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        throw new Error(`Network request failed: ${error.message}`);
    }
}

// Network First - Good for dynamic content
async function networkFirst(request) {
    try {
        const networkResponse = await fetch(request);
        
        if (networkResponse.ok) {
            const cache = await caches.open(DYNAMIC_CACHE);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        const cachedResponse = await caches.match(request);
        
        if (cachedResponse) {
            return cachedResponse;
        }
        
        throw error;
    }
}

// Stale While Revalidate - Good for frequently updated content
async function staleWhileRevalidate(request) {
    const cachedResponse = await caches.match(request);
    
    // Start network request in background
    const networkPromise = fetch(request).then((networkResponse) => {
        if (networkResponse.ok) {
            const cache = caches.open(DYNAMIC_CACHE);
            cache.then(c => c.put(request, networkResponse.clone()));
        }
        return networkResponse;
    }).catch(error => {
        console.warn('Background fetch failed:', error);
    });
    
    // Return cached version immediately if available
    if (cachedResponse) {
        return cachedResponse;
    }
    
    // If no cache, wait for network
    return await networkPromise;
}

// ===== UTILITY FUNCTIONS =====

function getCacheStrategy(request) {
    const url = new URL(request.url);
    const pathname = url.pathname;
    
    // Static assets - cache first
    if (pathname.endsWith('.css') || 
        pathname.endsWith('.js') || 
        pathname.endsWith('.json') ||
        pathname.endsWith('.mp3') ||
        pathname.endsWith('.ogg') ||
        pathname.endsWith('.ico')) {
        return CACHE_STRATEGIES.CACHE_FIRST;
    }
    
    // HTML pages - network first
    if (pathname.endsWith('.html') || pathname === '/') {
        return CACHE_STRATEGIES.NETWORK_FIRST;
    }
    
    // Default - stale while revalidate
    return CACHE_STRATEGIES.STALE_WHILE_REVALIDATE;
}

function isCDNResource(url) {
    const cdnDomains = [
        'fonts.googleapis.com',
        'fonts.gstatic.com',
        'cdnjs.cloudflare.com',
        'cdn.jsdelivr.net'
    ];
    
    return cdnDomains.some(domain => url.hostname.includes(domain));
}

async function handleOfflineFallback(request) {
    const url = new URL(request.url);
    
    // For HTML requests, return cached index.html
    if (request.headers.get('accept')?.includes('text/html')) {
        const cachedPage = await caches.match('/index.html');
        if (cachedPage) {
            return cachedPage;
        }
    }
    
    // For other requests, return a generic offline response
    return new Response(
        JSON.stringify({
            error: 'Offline',
            message: 'This resource is not available offline'
        }),
        {
            status: 503,
            statusText: 'Service Unavailable',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );
}

// ===== MESSAGE HANDLING =====

self.addEventListener('message', (event) => {
    const { type, payload } = event.data;
    
    switch (type) {
        case 'SKIP_WAITING':
            self.skipWaiting();
            break;
            
        case 'GET_CACHE_SIZE':
            getCacheSize().then(size => {
                event.ports[0].postMessage({ type: 'CACHE_SIZE', payload: size });
            });
            break;
            
        case 'CLEAR_CACHE':
            clearCache(payload?.cacheName).then(() => {
                event.ports[0].postMessage({ type: 'CACHE_CLEARED' });
            });
            break;
            
        default:
            console.warn('Unknown message type:', type);
    }
});

async function getCacheSize() {
    const cacheNames = await caches.keys();
    let totalSize = 0;
    
    for (const cacheName of cacheNames) {
        const cache = await caches.open(cacheName);
        const requests = await cache.keys();
        
        for (const request of requests) {
            const response = await cache.match(request);
            if (response) {
                const blob = await response.blob();
                totalSize += blob.size;
            }
        }
    }
    
    return {
        bytes: totalSize,
        mb: (totalSize / (1024 * 1024)).toFixed(2),
        cacheCount: cacheNames.length
    };
}

async function clearCache(cacheName) {
    if (cacheName) {
        await caches.delete(cacheName);
    } else {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map(name => caches.delete(name)));
    }
}

// ===== BACKGROUND SYNC (if supported) =====

if ('sync' in self.registration) {
    self.addEventListener('sync', (event) => {
        if (event.tag === 'background-sync') {
            event.waitUntil(doBackgroundSync());
        }
    });
}

async function doBackgroundSync() {
    // Implement background sync logic here
    // For example: sync high scores, game statistics, etc.
    console.log('Service Worker: Background sync triggered');
}

console.log('Service Worker: Script loaded');
