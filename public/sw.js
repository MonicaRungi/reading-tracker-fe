// Spegne la vecchia PWA. Chi l'aveva installata ha un service worker che serve
// l'app dalla cache: il browser lo aggiorna con questo, che svuota le cache, si
// toglie e ricarica le pagine aperte sul sito nuovo. Non rimuovere questo file.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.registration.unregister();
      const windows = await self.clients.matchAll({ type: "window" });
      for (const client of windows) await client.navigate("/");
    })(),
  );
});
