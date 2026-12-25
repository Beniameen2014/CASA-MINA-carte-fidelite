// ============================================
// CONFIGURATION FIREBASE
// ============================================
// 1. Allez sur https://console.firebase.google.com
// 2. Créez un projet gratuit (Spark plan)
// 3. Ajoutez une application Web et copiez la config ici
// 4. Activez Firestore Database (mode production)
// ============================================

const firebaseConfig = {
    apiKey: "VOTRE_API_KEY",
    authDomain: "VOTRE_PROJET.firebaseapp.com",
    projectId: "VOTRE_PROJET_ID",
    storageBucket: "VOTRE_PROJET.appspot.com",
    messagingSenderId: "VOTRE_SENDER_ID",
    appId: "VOTRE_APP_ID"
};

// Initialisation Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Paramètres du programme de fidélité
const LOYALTY_CONFIG = {
    totalVisits: 10,        // Nombre de visites pour la récompense
    rewardAmount: 20,       // Montant de la récompense (€)
    currency: "€",
    maxScansPerDay: 1       // Anti-fraude : scans max par jour
};
