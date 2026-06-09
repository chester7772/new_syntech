const STATIC_CACHE = "syntech-static-v1";
const DYNAMIC_CACHE = "syntech-dynamic-v1";
const STATIC_ASSETS = [
  "./manifest.json",
  "./lessons.html",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

// Install and pre-cache essentials
self.addEventListener("install", event => {
  console.log("🛠 Installing service worker...");
  event.waitUntil(
    caches.open(STATIC_CACHE).then(cache =>
      Promise.all(
        STATIC_ASSETS.map(asset =>
          cache.add(asset).catch(err => {
            console.warn("⚠️ Failed to cache:", asset, err);
          })
        )
      )
    )
  );
});

// Activate service worker
self.addEventListener("activate", event => {
  console.log("✅ Service worker activated");
  event.waitUntil(self.clients.claim());
});

// Intercept fetch requests
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request)
        .then(response => {
          return caches.open(DYNAMIC_CACHE).then(cache => {
            cache.put(event.request, response.clone());
            return response;
          });
        })
        .catch(() => {
          return new Response("🔌 You are offline.");
        });
    })
  );
});

// Listen for message from main thread (used when downloading lessons)
self.addEventListener("message", event => {
  const data = event.data;

  if (typeof data === "string") {
    // Handle lesson download by fetching and caching manually
    const url = new URL(data, self.location.origin).href;

    caches.open(DYNAMIC_CACHE).then(cache => {
      fetch(url).then(response => {
        if (response.ok) {
          cache.put(url, response.clone());
          console.log("✅ Cached dynamically:", url);
        } else {
          console.error("❌ Fetch failed with status:", response.status);
        }
      }).catch(err => {
        console.error("❌ Fetch error:", err);
      });
    });

  } else if (data && data.action === "delete" && data.url) {
    const url = new URL(data.url, self.location.origin).href;
    caches.open(DYNAMIC_CACHE).then(cache => {
      cache.delete(url).then(success => {
        console.log(success ? `🗑️ Removed from cache: ${url}` : `⚠️ Not found in cache: ${url}`);
      });
    });
  } else {
    console.warn("⚠️ Invalid message received in service worker:", data);
  }
});

function deleteLesson(id) {
  const filename = `lesson-player-${id}.html`;
  localStorage.removeItem(`lesson-${id}`);
  alert("🗑️ Lesson deleted.");

  // Send message to service worker to remove from cache
  if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
    navigator.serviceWorker.controller.postMessage({
      action: "delete",
      url: `/${filename}`
    });
    console.log("🗑️ Requested removal from cache:", `/${filename}`);
  }

  renderModules();
}
