/* 꿈틀대포 PWA 서비스 워커 — 오프라인 캐시
 * 게임은 www/ 안의 파일만으로 동작하므로 네트워크가 끊겨도 캐시로 열립니다.
 * 파일을 고칠 때는 CACHE 이름의 버전을 올리세요. */
const CACHE = 'kkumteul-daepo-v3';
const ASSETS = [
  './',
  './index.html',
  './admob-config.js',
  './app-ads.txt',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './privacy.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 온라인이면 네트워크에서 먼저 받고(항상 최신), 실패하면 캐시로 응답
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((hit) =>
          hit || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())
        )
      )
  );
});
