const CACHE = "hyrox531-v8";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(ASSETS.map(a =>
        // cache:"reload" defeats the HTTP cache (GitHub Pages serves HTML with max-age=600)
        fetch(new Request(a, {cache:"reload"}))
          .then(r => (r && r.ok) ? c.put(a, r) : null)
          .catch(() => null)
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // App shell: network-first so a redeploy lands immediately, cache as offline fallback.
  const isShell = req.mode === "navigate" ||
                  url.pathname.endsWith("/") ||
                  url.pathname.endsWith("/index.html");

  if (isShell) {
    e.respondWith(
      // no-cache => always revalidate with the origin, so a redeploy lands immediately
      fetch(new Request(req, {cache:"no-cache"}))
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put("./index.html", copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match("./index.html").then(r => r || caches.match("./")))
    );
    return;
  }

  // Everything else: cache-first.
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => null))
  );
});
