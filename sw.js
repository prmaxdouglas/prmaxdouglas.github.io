// Service worker: deixa o app funcionando também SEM INTERNET.
// - "casca" do app, Bíblia, fontes e bibliotecas ficam guardadas no aparelho;
// - as respostas do servidor (lista de esboços, pregadores, estudos, agenda…) ficam
//   guardadas na última vez que a pessoa abriu com internet e são usadas quando cair a conexão.
const CACHE = "cc-v65";            // casca (troca a cada versão)
const LIBS = "cc-libs";            // fontes e bibliotecas externas (permanente)
const DADOS = "cc-dados";          // respostas do servidor (apagado ao sair da conta)
const SUPA = "tfbensjghcqcveputsju.supabase.co";
const CASCA = ["./", "index.html", "privacidade.html", "instalar.html", "config.js", "manifest.webmanifest", "textura.jpg", "capa.jpg", "autor.jpg",
  "autor-palco.jpg", "autor-familia.jpg", "bonus-antes.jpg", "bonus-apolo.jpg", "bonus-pregacao.jpg", "bonus-entenda.jpg", "doacao-qr.png",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "biblia/livros.json", "biblia/glossario.json",
  "fundo-adoracao.jpg", "fundo-biblia.jpg", "fundo-ceia.jpg", "fundo-contribuicao.jpg", "fundo-cruz.jpg", "fundo-familia.jpg", "fundo-fe.jpg", "fundo-fogo.jpg", "fundo-jovens.jpg", "fundo-lideranca.jpg", "fundo-missoes.jpg", "fundo-mulheres.jpg", "fundo-oracao.jpg", "fundo-vida.jpg", "fundo-volta.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(CASCA.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^cc-v\d/.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

const guardar = (nome, chave, r) => { if (r && (r.ok || r.type === "opaque")) { const c = r.clone(); caches.open(nome).then(k => k.put(chave, c)); } return r; };

self.addEventListener("fetch", e => {
  const req = e.request, u = new URL(req.url);
  if (req.headers.has("range") || /\.(mp4|mp3|m4a)$/i.test(u.pathname)) return; // vídeo e áudio vão direto

  // 1) Fontes e bibliotecas (Google Fonts, jsDelivr): usa a guardada; atualiza por trás
  if (req.method === "GET" && /(^|\.)fonts\.(googleapis|gstatic)\.com$|(^|\.)cdn\.jsdelivr\.net$/.test(u.hostname)) {
    e.respondWith(caches.match(req).then(m => {
      const rede = fetch(req).then(r => guardar(LIBS, req, r)).catch(() => m);
      return m || rede;
    }));
    return;
  }

  // 2) Servidor (Supabase): leituras e consultas guardadas para usar sem internet
  if (u.hostname === SUPA) {
    if (u.pathname.startsWith("/auth/")) return;
    const leitura = req.method === "GET" && (u.pathname.startsWith("/rest/v1/") || u.pathname.startsWith("/storage/v1/object/public/"));
    const consulta = req.method === "POST" && u.pathname.startsWith("/rest/v1/rpc/");
    if (!leitura && !consulta) return; // gravações vão direto
    e.respondWith((async () => {
      let chave = req.url;
      if (consulta) { try { chave += "#" + (await req.clone().text()); } catch (x) {} }
      const k = new Request(chave);
      try { return guardar(DADOS, k, await fetch(req)); }
      catch (err) { const m = await caches.match(k); if (m) return m; throw err; }
    })());
    return;
  }

  // 3) Arquivos do próprio app: rede primeiro; sem internet, a cópia guardada
  if (req.method !== "GET" || u.origin !== location.origin) return;
  // rede com prazo: se a internet estiver lenta, abre na hora com a cópia guardada e atualiza por trás
  e.respondWith((async () => {
    const guardada = () => caches.match(req, { ignoreSearch: true }).then(m => m || (req.mode === "navigate" ? caches.match("index.html") : undefined));
    const rede = fetch(req).then(r => guardar(CACHE, req, r));
    const m = await guardada();
    if (!m) return rede.catch(() => Response.error());
    e.waitUntil(rede.catch(() => {}));
    return Promise.race([rede.catch(() => m), new Promise(ok => setTimeout(() => ok(m), 2500))]);
  })());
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
