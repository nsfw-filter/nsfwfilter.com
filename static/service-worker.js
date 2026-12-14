// The old theme registered a Workbox worker at this path, which loads code from
// a Google CDN on every visit. This replacement clears its caches and
// unregisters itself. Keep the file until returning visitors have cycled through.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
  })());
});
