// ---------------------------------------------------------------------------
// pwa.js — Enregistre le service worker. Inclus sur toutes les pages pour
// que l'appli fonctionne hors-ligne une fois visitée une première fois.
// ---------------------------------------------------------------------------

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js').catch(() => {
      // Pas grave si ça échoue (ex. ouvert en local sans HTTPS) : l'appli
      // fonctionne quand même, juste sans mode hors-ligne.
    });
  });
}