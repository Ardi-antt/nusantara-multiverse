// Service worker minimal: membuat game bisa di-install sebagai aplikasi. Semua permintaan tetap lewat jaringan (selalu versi terbaru).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => { /* network passthrough */ });
