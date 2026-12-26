// 꼬물탱크 원정대: 한 번 열면 인터넷 없이도 켜지고, 새 버전은 뒤에서 받아 다음에 쓴다
const CACHE = 'kkomul-4b9db995a1', FONTS = 'kkomul-fonts', CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./assets/atlas0.ac517b16.webp", "./assets/atlas1.cf4ad2d8.webp", "./assets/bg1.8a18208a.webp", "./assets/bg2.7f6a3433.webp", "./assets/bg3.aa3fb051.webp", "./assets/bg4.ee4d3c6d.webp", "./assets/bg5.1f5eaf35.webp", "./assets/bg6.ed989ae3.webp", "./assets/tile1.9b06c534.webp", "./assets/tile2.3f93fb24.webp", "./assets/tile3.86e88fde.webp", "./assets/tile4.2975cf01.webp", "./assets/tile5.e1413ac2.webp", "./assets/tile6.6156b187.webp"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kkomul-') && k !== CACHE && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET') return; const u = new URL(q.url);
  if (u.origin === location.origin) { if (q.mode === 'navigate') { e.respondWith(caches.open(CACHE).then(async c => (await c.match('./index.html')) || fetch(q))); return; } e.respondWith(caches.match(q).then(r => r || fetch(q))); return; }
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') e.respondWith(caches.open(FONTS).then(async c => { const h = await c.match(q); if (h) return h; try { const r = await fetch(q); c.put(q, r.clone()); return r; } catch (_) { return Response.error(); } }));
});
