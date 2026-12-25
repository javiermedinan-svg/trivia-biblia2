const CACHE_NAME = "trivia-biblia-v8";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./audio.js",
  "./app.js",
  "./manifest.json",
  "./data/maestro.js",
  "./data/profeta.js"
];

const OPTIONAL_ASSETS = [
  "./icon-192.png",
  "./icon-512.png",
  "./audio/0136_Haganos_ser_sus_estrellas.mp3",
  "./audio/0182_Aquel_que_cambia_al_mundo.mp3",
  "./audio/0221_El_cielo_esta_en_mi.mp3",
  "./audio/0238_Oh_Madre_llena_de_amor.mp3",
  "./audio/0381_Madre_mia_oro_a_usted.mp3",
  "./audio/Como-dio-tanto-amor-a-este-gran-pecador.mp3",
  "./audio/El-Verbo-fue-hecho-carne.mp3",
  "./audio/En-el-corazon-del-Padre.mp3",
  "./audio/Oh-Padre-lo-extraño-con-el-corazon.mp3"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      await Promise.allSettled(
        OPTIONAL_ASSETS.map((url) => cache.add(encodeURI(url)))
      );
    })
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith("http")) return;

  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});