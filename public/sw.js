// Retire only MealEase's old app shell. Existing clients update on their next visit.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await Promise.all(['mealease-static-v1','mealease-runtime-v1'].map(key => caches.delete(key)))
    await self.registration.unregister()
  })())
})
