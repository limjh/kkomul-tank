// 꼬물탱크 원정대: 한 번 열면 인터넷 없이도 켜지고, 새 버전은 뒤에서 받아 다음에 쓴다
const CACHE = 'kkomul-df84ee3bec', FONTS = 'kkomul-fonts', CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./assets/atlas0.c2b91661.webp", "./assets/atlas1.c7d21842.webp", "./assets/atlas2.dca831a2.webp", "./assets/bg1.c6d3ce4f.webp", "./assets/bg2.35487c49.webp", "./assets/bg3.f2db97d5.webp", "./assets/bg4.a60e8a28.webp", "./assets/bg5.1727afe6.webp", "./assets/bg6.3620e747.webp", "./assets/tile1.1d0a3256.webp", "./assets/tile2.b8f5074d.webp", "./assets/tile3.0e96f320.webp", "./assets/tile4.15ec5439.webp", "./assets/tile5.3310b6b2.webp", "./assets/tile6.dc16ab27.webp"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kkomul-') && k !== CACHE && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET') return; const u = new URL(q.url);
  if (u.origin === location.origin) { if (q.mode === 'navigate') { e.respondWith(caches.open(CACHE).then(async c => (await c.match('./index.html')) || fetch(q))); return; } e.respondWith(caches.match(q).then(r => r || fetch(q))); return; }
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') e.respondWith(caches.open(FONTS).then(async c => { const h = await c.match(q); if (h) return h; try { const r = await fetch(q); c.put(q, r.clone()); return r; } catch (_) { return Response.error(); } }));
});
