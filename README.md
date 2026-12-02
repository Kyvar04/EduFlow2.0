# EduFlow Platform — version 2.0

Plateforme éducative progressive (PWA) en français : cours, quiz, progression, espace communautaire, suggestions d'amélioration et authentification Firebase (e-mail/mot de passe, Google et téléphone/SMS).

## Ce que contient cette version

- Interface responsive repensée pour téléphone et ordinateur.
- Navigation Accueil, Cours, Quiz, Communauté, Suggestions, Progression et Profil.
- Huit parcours de démonstration avec suivi local.
- Quiz interactif avec correction, score et meilleur résultat.
- Publications communautaires et demandes d'amélioration.
- Mode invité utilisable sans compte ; données de démonstration stockées sur l'appareil.
- Connexion Firebase prévue : e-mail/mot de passe, Google et téléphone avec vérification reCAPTCHA.
- Synchronisation du profil et envoi des publications/suggestions dans Firestore une fois Firebase configuré.
- PWA avec manifeste, icônes PNG et service worker.

## IMPORTANT : Firebase doit être configuré

Le projet est livré avec les écrans et le code d'intégration Firebase, mais aucun projet Firebase ne peut être créé à ta place sans accès à ton compte Google et sans autorisation. Les connexions réelles ne fonctionneront qu'après les étapes du guide `docs/FIREBASE-SETUP.md`.

### Publication GitHub Pages

1. Décompresse le ZIP.
2. Ouvre le dossier `EduFlow-Platform`.
3. Envoie **tout son contenu** à la racine du dépôt GitHub (pas le dossier parent lui-même).
4. Vérifie que `index.html`, `manifest.json`, `sw.js`, `css/`, `js/` et `assets/` se trouvent directement à la racine publiée.
5. Active GitHub Pages sur la branche et le dossier utilisés par ton dépôt.
6. Attends le déploiement puis ouvre l'URL HTTPS de ton dépôt.

### Contrôles après publication

Remplace `EduFlow2.0` si le dépôt porte un autre nom :

- `https://kyvar04.github.io/EduFlow2.0/`
- `https://kyvar04.github.io/EduFlow2.0/manifest.json`
- `https://kyvar04.github.io/EduFlow2.0/sw.js`
- `https://kyvar04.github.io/EduFlow2.0/css/style.css`
- `https://kyvar04.github.io/EduFlow2.0/js/app.js`
- `https://kyvar04.github.io/EduFlow2.0/assets/icons/icon-192.png`
- `https://kyvar04.github.io/EduFlow2.0/assets/icons/icon-512.png`
- `https://kyvar04.github.io/EduFlow2.0/assets/icons/icon-maskable-512.png`

Chaque URL doit répondre sans erreur 404. Le manifeste doit afficher du JSON et les icônes doivent s'ouvrir en images PNG.

## Génération Android

Cette archive est une PWA, pas un APK. Après publication HTTPS et validation du manifeste dans PWABuilder, génère le paquet Android. Pour distribuer les mises à jour sous la même identité Android, conserve la même clé de signature et les paramètres de package ID.

## Sécurité et limites actuelles

- `js/firebase-config.js` contient uniquement la configuration publique d'une application Firebase Web. Ne mets jamais de clé privée de compte de service dans le dépôt.
- Les règles Firestore de départ sont dans `firestore.rules`. Déploie-les et relis-les avant une ouverture publique.
- Le mode invité stocke les activités sur le téléphone ; il ne les synchronise pas.
- Les posts communautaires et suggestions ne sont réellement partagés qu'après connexion Firebase et déploiement des règles.
- La modération, les rôles administrateur, les signalements, les notifications push, l'upload de documents et un véritable back-office sont des étapes ultérieures, non prétendues comme déjà opérationnelles.
- Le contenu pédagogique inclus est un jeu de démonstration ; il doit être enrichi et validé avant une utilisation scolaire officielle.

## Fichiers

```text
EduFlow-Platform/
├── index.html
├── manifest.json
├── sw.js
├── firebase.json
├── firestore.rules
├── .gitignore
├── README.md
├── ASSETS.md
├── css/style.css
├── js/app.js
├── js/firebase-config.js
├── assets/icons/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── icon-maskable-512.png
├── assets/images/eduflow-preview.png
└── docs/FIREBASE-SETUP.md
```
