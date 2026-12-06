// ---------------------------------------------------------------------------
// ecrire.js — Logique de la page "Écrire" : validation du formulaire,
// envoi via FirestoreService, puis redirection vers confirmation.html.
// Dépend de : firestore-service.js (doit être chargé avant ce fichier)
// ---------------------------------------------------------------------------

(function () {
  const chefSelect = document.getElementById('chef-select');
  const messageText = document.getElementById('message-text');
  const envoyerBtn = document.getElementById('envoyer-btn');
  const errorBox = document.getElementById('form-error');

  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.hidden = false;
  }

  function hideError() {
    errorBox.hidden = true;
  }

  function setSending(isSending) {
    envoyerBtn.disabled = isSending;
    envoyerBtn.textContent = isSending ? 'Envoi...' : 'Envoyer';
  }

  async function handleSend() {
    hideError();

    const chef = chefSelect.value;
    const message = messageText.value.trim();

    if (!chef) {
      showError('Choisis un chef avant d\'envoyer.');
      return;
    }
    if (!message) {
      showError('Le message est vide.');
      return;
    }

    setSending(true);
    try {
      await FirestoreService.sendMessage(chef, message);

      // Transmet le destinataire à la page de confirmation, puis quitte.
      sessionStorage.setItem('laboite_last_chef', chef);
      window.location.href = 'confirmation.html';
    } catch (err) {
      // Message d'erreur réel affiché pour pouvoir diagnostiquer pendant
      // les tests (config Firebase, permissions, réseau...).
      console.error('Erreur Firestore:', err);
      showError((err && err.message) || 'Envoi impossible. Vérifie ta connexion et réessaie.');
      setSending(false);
    }
  }

  envoyerBtn.addEventListener('click', handleSend);
})();