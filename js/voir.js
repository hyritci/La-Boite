// ---------------------------------------------------------------------------
// voir.js — Sélection d'un chef, vérification du mot de passe, puis accès
// à la page de messages de ce chef (messages.html).
// Dépend de : chef-access.js (doit être chargé avant ce fichier, définit
// `CHEF_ACCESS`)
// ---------------------------------------------------------------------------

(function () {
  const chefRows = document.querySelectorAll('.chef-row');

  function closeAllPanels(except) {
    chefRows.forEach((row) => {
      const panel = row.querySelector('.password-panel');
      const btn = row.querySelector('.chef-row-btn');
      if (panel !== except) {
        panel.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
        panel.querySelector('.password-input').value = '';
        hideError(panel);
      }
    });
  }

  function showError(panel, msg) {
    const errorBox = panel.querySelector('.form-error');
    errorBox.textContent = msg;
    errorBox.hidden = false;
  }

  function hideError(panel) {
    panel.querySelector('.form-error').hidden = true;
  }

  function tryOpen(chef, panel) {
    const input = panel.querySelector('.password-input');
    const password = input.value.trim();

    if (!password) {
      showError(panel, 'Entre le mot de passe.');
      return;
    }

    if (CHEF_ACCESS[chef] !== password) {
      showError(panel, 'Mot de passe incorrect.');
      return;
    }

    // Autorisation valable pour cet onglet le temps de consulter les messages
    sessionStorage.setItem('laboite_access_' + chef, '1');
    window.location.href = 'messages.html?chef=' + encodeURIComponent(chef);
  }

  chefRows.forEach((row) => {
    const chefBtn = row.querySelector('.chef-row-btn');
    const panel = row.querySelector('.password-panel');
    const ouvrirBtn = row.querySelector('.btn-ouvrir');
    const input = panel.querySelector('.password-input');

    chefBtn.addEventListener('click', () => {
      const alreadyOpen = !panel.hidden;
      closeAllPanels(panel);
      panel.hidden = alreadyOpen; // referme si déjà ouvert, sinon ouvre
      chefBtn.setAttribute('aria-expanded', String(!panel.hidden));
      if (!panel.hidden) {
        input.focus();
      }
    });

    ouvrirBtn.addEventListener('click', () => {
      hideError(panel);
      tryOpen(chefBtn.dataset.chef, panel);
    });

    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        hideError(panel);
        tryOpen(chefBtn.dataset.chef, panel);
      }
    });
  });
})();