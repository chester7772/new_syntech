const CACHE_NAME = "syntech-cache-v1";
const urlsToCache = [
  "/",
  "/index.html",
  "/courses.html",
  "/lessons.html",
  "/css/courses.css",
  "/lesson-player-structure.html",
  // Add other pages, images, or lesson-player files here
];

self.addEventListener("install", function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener("fetch", function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        return response || fetch(event.request);
      })
  );
});
