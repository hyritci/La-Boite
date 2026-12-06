// ---------------------------------------------------------------------------
// firestore-service.js — Toute la logique d'accès à Firestore passe par ici.
// Les pages (ecrire.js, messages.js, ...) appellent ces fonctions et n'ont
// jamais besoin de connaître la structure interne de la base.
//
// Dépend de : firebase-init.js (doit être chargé avant, définit `db` et le
// global `firebase`)
//
// Collection Firestore : "messages"
//   { chef: string, message: string, createdAt: Timestamp }
// ---------------------------------------------------------------------------

const FirestoreService = (function () {
  const MESSAGES_COLLECTION = 'messages';
  const DEFAULT_TIMEOUT_MS = 15000;

  // Firestore peut rester bloqué à réessayer en silence sur un réseau
  // instable ou une config invalide, sans jamais rejeter sa promesse.
  // Ce timeout garantit qu'un appel ne reste jamais bloqué pour de bon.
  function withTimeout(promise, ms, timeoutMessage) {
    let timeoutId;
    const timeout = new Promise((_, reject) => {
      timeoutId = setTimeout(() => reject(new Error(timeoutMessage)), ms);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId));
  }

  function assertFirebaseReady() {
    if (typeof db === 'undefined') {
      throw new Error('Firebase ne s\'est pas chargé. Vérifie ta connexion et js/firebase-init.js.');
    }
  }

  return {
    /**
     * Envoie un message anonyme à un chef.
     * @param {string} chef - doit correspondre exactement à une des valeurs
     *   utilisées dans ecrire.html et voir.html (ex. "Chef Roky")
     * @param {string} message - texte du message, déjà validé non-vide
     * @returns {Promise<void>}
     * @throws {Error} si Firebase n'est pas chargé, si le délai de 15s est
     *   dépassé, ou si Firestore refuse l'écriture (règles, config invalide...)
     */
    async sendMessage(chef, message) {
      assertFirebaseReady();
      await withTimeout(
        db.collection(MESSAGES_COLLECTION).add({
          chef: chef,
          message: message,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        }),
        DEFAULT_TIMEOUT_MS,
        'Délai dépassé (15s). Vérifie ta connexion et js/firebase-init.js (config Firebase).'
      );
    },

    /**
     * Récupère les messages adressés à un chef, du plus récent au plus ancien.
     * @param {string} chef
     * @param {number} [limit=50]
     * @returns {Promise<Array<{message: string, createdAt: firebase.firestore.Timestamp|null}>>}
     * @throws {Error} mêmes cas que sendMessage()
     */
    async fetchMessagesForChef(chef, limit = 50) {
      assertFirebaseReady();
      const snapshot = await withTimeout(
        db.collection(MESSAGES_COLLECTION)
          .where('chef', '==', chef)
          .orderBy('createdAt', 'desc')
          .limit(limit)
          .get(),
        DEFAULT_TIMEOUT_MS,
        'Délai dépassé (15s). Vérifie ta connexion et js/firebase-init.js (config Firebase).'
      );
      return snapshot.docs.map((doc) => {
        const data = doc.data();
        return { message: data.message || '', createdAt: data.createdAt || null };
      });
    }
  };
})();