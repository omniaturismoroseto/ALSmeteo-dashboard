// service-worker.js dell'area lidi: come quello della plancia, serve solo a
// rendere installabile "Omnia Lidi" come app separata (scope: cartella lidi/).
// Nessun listener "fetch": le richieste vanno dirette alla rete.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", () => self.clients.claim());
