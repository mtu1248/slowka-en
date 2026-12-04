// Service worker: działanie offline. Po zmianie plików podbij numer wersji.
const CACHE = "slowka-en-v3";
const FILES = ["./", "index.html", "words.js", "aviation.js", "lex/_loader.js", "lex/A1.js", "lex/A1b.js", "lex/A2.js", "lex/B1.js", "lex/B2.js", "lex/C1.js", "lex/C1b.js", "lex/C2.js", "lex/C2b.js", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Najpierw sieć (świeże słówka), przy braku internetu – pamięć podręczna.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
