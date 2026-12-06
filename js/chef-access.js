// ---------------------------------------------------------------------------
// chef-access.js — Mots de passe préétablis pour accéder aux messages
// ---------------------------------------------------------------------------
// Change les mots de passe ci-dessous. La clé doit être identique à la
// valeur "data-chef" utilisée dans voir.html et à la valeur "chef" écrite
// dans Firestore par ecrire.js.
//
// ATTENTION : cette vérification se fait côté navigateur (dans ce fichier
// JS, visible par quiconque sait regarder le code source). Ça suffit pour
// éviter qu'un visiteur tombe par hasard sur les messages, mais ce n'est
// pas une vraie sécurité. Pour une protection sérieuse, il faut une
// authentification Firebase (Firebase Auth) côté serveur avec des règles
// Firestore qui vérifient l'identité du lecteur.
// ---------------------------------------------------------------------------

const CHEF_ACCESS = {
  "Chef Roky": "mensahlebbderoky",
  "Chef Touré": "toure2024"
};
