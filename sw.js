// Service worker: ƯU TIÊN MẠNG (network-first), cache chỉ là dự phòng khi mất mạng.
// Không dùng cache-first: máy đã lưu index.html sẽ chạy bản cũ mãi, mọi bản sửa
// đẩy lên không tới được người dùng (bài học từ app chi tiêu).
const CACHE_VERSION = "pmp-quest-v18";

const SHELL = [
  "./",
  "./index.html",
  "./style.css?v=10",
  "./questions.js?v=10",
  "./logic.js?v=12",
  "./sync.js?v=1",
  "./app.js?v=14",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(self.location.origin)) return;

  event.respondWith(
    fetch(req)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE_VERSION).then(c => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || caches.match("./index.html")))
  );
});
