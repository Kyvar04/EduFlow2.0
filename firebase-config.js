// 1) Crée un projet sur https://console.firebase.google.com/
// 2) Ajoute une application Web et copie les valeurs de configuration ci-dessous.
// 3) Ne place JAMAIS de clé privée de compte de service dans ce fichier.
export const firebaseConfig = {
  apiKey: "REMPLACER_PAR_API_KEY",
  authDomain: "REMPLACER_PAR_PROJECT_ID.firebaseapp.com",
  projectId: "REMPLACER_PAR_PROJECT_ID",
  storageBucket: "REMPLACER_PAR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "REMPLACER_PAR_SENDER_ID",
  appId: "REMPLACER_PAR_APP_ID"
};
export const isFirebaseConfigured = Object.values(firebaseConfig).every(v =>
  typeof v === "string" && v.length > 0 && !v.startsWith("REMPLACER_")
);
