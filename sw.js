// Service worker: działanie offline + automatyczne aktualizacje.
// Strategia: zawsze najpierw sieć z pominięciem pamięci HTTP przeglądarki (cache: "no-cache"),
// a pamięć podręczna tylko gdy nie ma internetu. Po zmianie plików podbij numer wersji.
const CACHE = "slowka-en-v4";
const FILES = ["./", "index.html", "words.js", "aviation.js", "lex/_loader.js", "lex/A1.js", "lex/A1b.js", "lex/A2.js", "lex/B1.js", "lex/B2.js", "lex/C1.js", "lex/C1b.js", "lex/C2.js", "lex/C2b.js", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: "no-cache" }).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
