// Service worker simples: guarda a "casca" do app para abrir rápido.
// O conteúdo dos esboços NÃO fica guardado (só assinantes, sempre online).
const CACHE = "cc-v31";
const CASCA = ["./", "index.html", "privacidade.html", "config.js", "manifest.webmanifest", "textura.jpg", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CASCA)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.headers.has("range") || u.pathname.endsWith(".mp4")) return; // vídeo vai direto (iPhone pede por partes)
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});

// Notificações (segunda e quinta: esboço novo)
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { corpo: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.titulo || "Construindo & Compartilhando", {
    body: d.corpo || "Novo esboço com mensagem disponível.", icon: "icons/icon-192.png", badge: "icons/icon-192.png",
    data: { link: d.link || "/" }, tag: "esboco-novo", renotify: true
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const alvo = new URL(e.notification.data && e.notification.data.link || "/", self.location.origin).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(ws => {
    for (const w of ws) { if ("focus" in w) { w.navigate(alvo); return w.focus(); } }
    return clients.openWindow(alvo);
  }));
});
