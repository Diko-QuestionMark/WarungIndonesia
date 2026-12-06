const CACHE_NAME = "warung-pojok-v23";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./manifest.json",
  "./js/data.js",
  "./js/audio.js",
  "./js/scenes/home.js",
  "./js/scenes/warung.js",
  "./js/scenes/rest.js",
  "./js/game.js",
  "./assets/bg/rest_room.jpg",
  "./assets/chars/pakrt.png",
  "./assets/chars/kost.png",
  "./assets/ui/heart.png",
  "./assets/ui/mood_happy.png",
  "./assets/ui/mood_neutral.png",
  "./assets/ui/mood_angry.png",
  "./assets/ui/icon-192.png",
  "./assets/ui/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
