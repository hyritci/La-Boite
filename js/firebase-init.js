// ---------------------------------------------------------------------------
// firebase-init.js — Connexion à Firebase. C'est le SEUL endroit du projet
// où la config du projet Firebase doit être renseignée.
// ---------------------------------------------------------------------------
// Remplace les valeurs ci-dessous par celles de TON projet Firebase :
// Console Firebase > Paramètres du projet > Tes applications > SDK config
//
// Ce fichier doit être chargé APRÈS les scripts Firebase (firebase-app-compat.js
// et firebase-firestore-compat.js) et AVANT firestore-service.js.
// ---------------------------------------------------------------------------

const firebaseConfig = {
  apiKey: "AIzaSyCqSJ4EvnG8sOwYcoRxySMujk4fMC5XqzQ",
  authDomain: "la-boite-a27de.firebaseapp.com",
  projectId: "la-boite-a27de",
  storageBucket: "la-boite-a27de.firebasestorage.app",
  messagingSenderId: "319286213597",
  appId: "1:319286213597:web:90a0ec6089e754dd471434"
};

firebase.initializeApp(firebaseConfig);

// Instance Firestore partagée par toute l'appli, via firestore-service.js
const db = firebase.firestore();