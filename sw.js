const CACHE_NAME = "trivia-biblia-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./audio.js",
  "./app.js",
  "./manifest.json",
  "./data/basico.js",
  "./data/maestro.js",
  "./data/profeta.js"
  // Cuando agregues tus canciones en audio/, añádelas aquí también para que funcionen sin internet:
  // "./audio/cancion1.mp3"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});