/* Keeps the page on the phone or computer, so that it also opens without the internet when it lives on a website.
   Small files are answered from the store and refreshed in the background. The large ones (python, voice) are stored when they are first used. */
const BOX = 'study-desk', BIG = /\/(python|voice|read|rlang|llm|lib|fonts|icons)\//;
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(BOX), page = await (await fetch('index.html', {cache:'reload'})).text(), files = [...page.matchAll(/(?:src|href)="((?:js|css|content|icons)\/[^"]+|manifest\.webmanifest)"/g)].map(m => m[1]);
  await Promise.all(['./', 'index.html', 'lib/sql-asm.js', 'fonts/big-shoulders.woff2', 'fonts/figtree.woff2', 'fonts/jetbrains-mono.woff2', 'fonts/kalam-400.woff2', 'fonts/kalam-700.woff2', ...files].map(f => c.add(new Request(f, {cache:'reload'})).catch(() => {}))); self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(BOX), hit = await c.match(e.request, {ignoreSearch:true}); if (hit && BIG.test(u.pathname)) return hit;
    const net = fetch(e.request).then(r => { if (r.ok && r.status === 200) c.put(e.request, r.clone()); return r; }); if (hit) { net.catch(() => {}); return hit; } return net;
  })());
});
