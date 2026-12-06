// Offline cache. App files: network first (so updates arrive), cache as fallback.
// Google Fonts: cache first.
const VERSION = "v3";
const DATA = ["chapters", "ch1", "ch2", "ch3", "ch4", "ch5", "ch6", "ch7"].map(n => `data/${n}.js`);
const CORE = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", ...DATA];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const put = (key, r) => { if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(VERSION).then(c => c.put(key, copy)); } return r; };
  if (url.origin === self.location.origin) {
    const key = e.request.mode === "navigate" ? "index.html" : e.request;
    e.respondWith(fetch(e.request).then(r => put(key, r)).catch(() => caches.match(key, { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => put(e.request, r))));
});
