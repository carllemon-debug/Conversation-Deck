/* Offline support. Online: fetch the newest files and refresh the saved copy.
   Offline, or after 2.5 seconds on a weak signal: use the saved copy. */
const CACHE = "conversation-deck-v1";
const FILES = ["./", "extra.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
const FONT_CSS = "https://fonts.googleapis.com/css2?family=Special+Elite&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&family=JetBrains+Mono:wght@400;600&display=swap";

async function saveFonts(cache){ // nice to have: the deck works with system fonts too
  try{
    const res = await fetch(FONT_CSS);
    if(!res.ok) return;
    const css = await res.clone().text();
    await cache.put(FONT_CSS, res);
    const urls = [...css.matchAll(/\/\* latin \*\/[^}]*?url\(([^)]+)\)/g)].map(m => m[1]);
    await Promise.all([...new Set(urls)].map(u => cache.add(u).catch(() => {})));
  }catch(e){ /* try again on a later visit */ }
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES.map(f => new Request(f, { cache: "reload" })));
    await Promise.race([saveFonts(cache), new Promise(done => setTimeout(done, 8000))]);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for(const name of await caches.keys())
      if(name.startsWith("conversation-deck-") && name !== CACHE) await caches.delete(name);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const req = event.request, url = new URL(req.url);
  if(req.method !== "GET") return;

  if(/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)){
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const saved = await cache.match(req.url);
      if(saved) return saved;
      const res = await fetch(req);
      if(res.ok) await cache.put(req.url, res.clone());
      return res;
    })());
    return;
  }

  if(url.origin !== location.origin) return;
  const key = req.mode === "navigate" ? new URL("./", self.registration.scope).href : url.origin + url.pathname;
  const fresh = (async () => {
    const res = await fetch(req);
    if(res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  })();
  event.waitUntil(fresh.catch(() => {}));
  event.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(key);
    if(!saved) return fresh;
    const slow = new Promise(done => setTimeout(() => done(saved), 2500));
    return Promise.race([fresh.then(r => r.ok ? r : saved, () => saved), slow]);
  })());
});
