const CACHE_NAME = 'mediavault-v1'
const STATIC_ASSETS = [
  '/',
  '/catalog',
  '/login',
  '/manifest.json',
]

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  )
  self.skipWaiting()
})

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  )
  self.clients.claim()
})

// Fetch event - network first for API, cache first for assets
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests for caching (we handle POST queuing separately)
  if (request.method !== 'GET') {
    // For POST/PUT/PATCH - try network, queue if offline
    event.respondWith(
      fetch(request).catch(async () => {
        // Queue the request for later
        await queueRequest(request)
        return new Response(JSON.stringify({ queued: true, message: 'Solicitud encolada para sincronización' }), {
          headers: { 'Content-Type': 'application/json' },
          status: 202,
        })
      })
    )
    return
  }

  // Skip cross-origin requests
  if (url.origin !== self.location.origin) return

  // API routes - network first
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone))
          return response
        })
        .catch(() => caches.match(request))
    )
    return
  }

  // Static assets - cache first
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response.ok) {
        const clone = response.clone()
        caches.open(CACHE_NAME).then((cache) => cache.put(request, clone))
      }
      return response
    }))
  )
})

// IndexedDB for request queueing
async function queueRequest(request) {
  const db = await openDB()
  const tx = db.transaction('outbox', 'readwrite')
  const store = tx.objectStore('outbox')
  await store.add({
    url: request.url,
    method: request.method,
    headers: Object.fromEntries(request.headers.entries()),
    body: await request.text(),
    timestamp: Date.now(),
  })
}

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('MediaVaultOffline', 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains('outbox')) {
        db.createObjectStore('outbox', { keyPath: 'timestamp' })
      }
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

// Background sync - replay queued requests when online
self.addEventListener('sync', (event) => {
  if (event.tag === 'replay-queued') {
    event.waitUntil(replayQueuedRequests())
  }
})

async function replayQueuedRequests() {
  const db = await openDB()
  const tx = db.transaction('outbox', 'readwrite')
  const store = tx.objectStore('outbox')
  const requests = await store.getAll()

  for (const req of requests) {
    try {
      await fetch(req.url, {
        method: req.method,
        headers: req.headers,
        body: req.body,
      })
      await store.delete(req.timestamp)
    } catch (e) {
      // Still offline, keep in queue
      void e
    }
  }
}

// Push notification handler
self.addEventListener('push', (event) => {
  const data = event.data?.json() ?? {}
  event.waitUntil(
    self.registration.showNotification(data.title || 'MediaVault', {
      body: data.body || '',
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      vibrate: [200, 100, 200],
    })
  )
})
