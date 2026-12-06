// ---------------------------------------------------------------------------
// service-worker.js — Mise en cache simple de la coquille de l'appli (PWA)
// Les appels Firestore ne sont pas mis en cache : ils ont besoin du réseau.
// ---------------------------------------------------------------------------

const CACHE_NAME = 'la-boite-v3';
const APP_SHELL = [
  './index.html',
  './ecrire.html',
  './confirmation.html',
  './voir.html',
  './messages.html',
  './css/style.css',
  './js/pwa.js',
  './js/firebase-init.js',
  './js/firestore-service.js',
  './js/chef-access.js',
  './js/ecrire.js',
  './js/confirmation.js',
  './js/voir.js',
  './js/messages.js',
  './manifest.json',
  './assets/logo.png',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Ne jamais intercepter les requêtes vers Firebase/Firestore : réseau direct
  if (event.request.url.includes('firestore') || event.request.url.includes('googleapis')) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});