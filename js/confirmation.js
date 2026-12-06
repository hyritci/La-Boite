// ---------------------------------------------------------------------------
// confirmation.js — Personnalise le message de confirmation avec le chef
// choisi, puis nettoie la valeur pour qu'un rafraîchissement ultérieur ne
// réaffiche pas une information périmée.
// ---------------------------------------------------------------------------

(function () {
  const subtitleEl = document.getElementById('confirm-subtitle');
  const chef = sessionStorage.getItem('laboite_last_chef');

  // Cette page n'a de sens qu'après un envoi réussi depuis ecrire.html.
  if (!chef) {
    window.location.href = 'index.html';
    return;
  }

  subtitleEl.textContent = 'Ton message a bien été transmis à ' + chef + '.';
  sessionStorage.removeItem('laboite_last_chef');
})();