// Service worker — cache básico para instalar e abrir offline.
// Troque a versão sempre que mudar páginas ou dados: o "activate" apaga os
// caches antigos (v4: links da Bíblia do Caminho passaram de .htm para .html).
const CACHE = "ese-med-v4";
const CORE = [
  "/prece-de-caritas.html",
  "/meditacao.html",
  "/med-data.js",
  "/manifest.webmanifest",
  "/temas.html",
  "/sermao-da-montanha.html",
  "/parabolas.html",
  "/evangelho-segundo-espiritismo.html",
  "/",
  "/index.html"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()).catch(() => {}));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Nunca cacheia a API de texto bíblico nem os comentários externos
  if (url.hostname !== location.hostname) return;
  // Páginas/JS locais: rede primeiro, cache como reserva (offline).
  // "no-cache" obriga a conferir com o servidor, para o app instalado nunca
  // ficar preso numa versão antiga guardada pelo navegador.
  e.respondWith(
    fetch(url.href, { cache: "no-cache", credentials: "same-origin" }).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      return res;
    }).catch(() => caches.match(req).then((r) => r || caches.match("/meditacao.html")))
  );
});
