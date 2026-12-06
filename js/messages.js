// ---------------------------------------------------------------------------
// messages.js — Affiche les messages adressés à UN chef précis (celui choisi
// sur voir.html), du plus récent au plus ancien.
// Dépend de : firestore-service.js (doit être chargé avant ce fichier)
// ---------------------------------------------------------------------------

(function () {
  const titleEl = document.getElementById('messages-title');
  const listEl = document.getElementById('messages-list');
  const statusEl = document.getElementById('messages-status');

  const params = new URLSearchParams(window.location.search);
  const chef = params.get('chef');

  // Garde-fou : on doit arriver ici depuis voir.html avec le bon mot de
  // passe déjà validé pour CE chef pendant cette session d'onglet.
  const authorized = chef && sessionStorage.getItem('laboite_access_' + chef) === '1';

  if (!authorized) {
    window.location.href = 'voir.html';
    return;
  }

  titleEl.textContent = chef;

  /*function formatDate(timestamp) {
    if (!timestamp || typeof timestamp.toDate !== 'function') {
      return '';
    }
    return timestamp.toDate().toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }*/

  function renderMessages(items) {
    listEl.innerHTML = '';

    if (items.length === 0) {
      statusEl.textContent = 'Aucun message pour ' + chef + ' pour le moment.';
      statusEl.hidden = false;
      return;
    }

    statusEl.hidden = true;

    items.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'message-card';
      li.innerHTML = '<p></p><span class="message-date"></span>';
      li.querySelector('p').textContent = item.message;
      li.querySelector('.message-date').textContent = formatDate(item.createdAt);
      listEl.appendChild(li);
    });
  }

  async function loadMessages() {
    try {
      const items = await FirestoreService.fetchMessagesForChef(chef);
      renderMessages(items);
    } catch (err) {
      console.error('Erreur Firestore:', err);
      statusEl.textContent = (err && err.message) || 'Impossible de charger les messages.';
      statusEl.hidden = false;
    }
  }

  loadMessages();
})();