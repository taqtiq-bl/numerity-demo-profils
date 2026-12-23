/* Démo Numerity : fonctionne sans réseau après une première ouverture.
   Pour forcer la mise à jour des tablettes, changer VERSION. */
const VERSION = "demo-2026-12-23a";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "fonts/Merriweather-latin-920604.woff2",
  "fonts/Merriweather-latin-ext-da7d34.woff2",
  "fonts/Poppins-latin-178956.woff2",
  "fonts/Poppins-latin-5a6413.woff2",
  "fonts/Poppins-latin-ext-4445c0.woff2",
  "fonts/Poppins-latin-ext-4754f6.woff2",
  "fonts/Poppins-latin-ext-5078a1.woff2",
  "fonts/Poppins-latin-fd1924.woff2",
  "fonts/SourceSans3-latin-263ee0.woff2",
  "fonts/SourceSans3-latin-ext-7ee8ef.woff2",
  "fonts/SourceSerif4-latin-ext-afd792.woff2",
  "fonts/SourceSerif4-latin-fe5374.woff2"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate") {
    /* Page : le réseau d'abord (pour recevoir les mises à jour), sinon, après 3 s, la copie gardée. */
    e.respondWith(
      Promise.race([fetch(r), new Promise((_, no) => setTimeout(no, 3000))]).then(res => { const c = res.clone(); caches.open(VERSION).then(k => k.put("index.html", c)); return res; })
        .catch(() => caches.match("index.html"))
    );
    return;
  }
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(hit => hit || fetch(r)));
});
