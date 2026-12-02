# Configuration Firebase d'EduFlow Platform

Ce guide active les comptes réels. Il faut utiliser ton propre compte Google ; ne partage jamais ton mot de passe Google, tes codes SMS ou une clé privée.

## 1. Créer le projet

1. Ouvre https://console.firebase.google.com/ et connecte-toi.
2. Clique sur **Ajouter un projet**.
3. Nom conseillé : `eduflow-platform`.
4. Termine l'assistant. Google Analytics est facultatif pour cette première version.
5. Dans les paramètres du projet, ajoute une **application Web** (`</>`), nomme-la `EduFlow Web` et copie l'objet `firebaseConfig`.

## 2. Renseigner la configuration web

Ouvre `js/firebase-config.js` et remplace les six valeurs `REMPLACER_...` par celles fournies par Firebase. La configuration Web est conçue pour être présente côté client ; elle ne remplace pas les règles de sécurité Firestore.

## 3. Activer les méthodes de connexion

Dans **Build → Authentication → Sign-in method** :

- Active **Email/Password**.
- Active **Google**, sélectionne l'adresse e-mail d'assistance et enregistre.
- Active **Phone** pour le code SMS.

Pour le téléphone, Firebase utilise une vérification reCAPTCHA. Ajoute les domaines autorisés dans **Authentication → Settings → Authorized domains** :

- `kyvar04.github.io` (pour GitHub Pages)
- le domaine personnalisé éventuel.

Le numéro doit être saisi au format international, par exemple `+242...`. Les SMS peuvent être soumis à des quotas et à une facturation selon le pays et l'utilisation. Pour les tests, configure des numéros de téléphone fictifs dans Firebase Authentication afin d'éviter les SMS réels.

## 4. Créer Firestore

1. Dans **Build → Firestore Database**, crée une base de données.
2. Choisis la région avec soin : elle ne se change pas facilement après création.
3. Ouvre l'onglet **Rules** et remplace les règles initiales par le contenu de `firestore.rules`.
4. Publie les règles.

Les règles fournies sont un socle minimal : chaque utilisateur peut lire/écrire son document de profil, publier un message sous son propre UID et créer une suggestion qui reste en attente. Les suggestions sont privées à leur auteur dans ces règles. Une console de modération administrateur devra être ajoutée avant de permettre à une équipe de les traiter.

## 5. Déployer et vérifier

1. Enregistre `js/firebase-config.js` dans GitHub.
2. Attends la publication GitHub Pages.
3. Ouvre EduFlow en HTTPS, puis essaie la création de compte par e-mail.
4. Teste Google, puis SMS après avoir ajouté le domaine autorisé.
5. Dans Firebase → Authentication → Users, vérifie que le compte de test apparaît.
6. Dans Firestore → Data, vérifie la création du document `users/{uid}` et des collections `communityPosts` / `suggestions` après les actions correspondantes.

## 6. Important pour Google et Android

- Le bouton Google utilise une fenêtre popup. Certains navigateurs intégrés peuvent la bloquer ; teste avec Chrome.
- Les méthodes Google et téléphone doivent être activées dans Firebase, et le domaine doit être autorisé.
- Une PWA empaquetée dans un APK doit être testée sur l'URL HTTPS finale. Pour une application TWA/Play, configure aussi correctement le package Android et `assetlinks.json` selon l'outil de génération.
- Ne publie jamais de mot de passe, fichier `.p12`, `.jks`, clé de compte de service ou secret serveur dans GitHub.

## 7. Évolutions nécessaires pour une plateforme publique

Avant une ouverture à grande échelle, prévoir : modération des contenus, blocage et signalement, limitation anti-spam, validation des cours, règles de protection des mineurs si concernés, politique de confidentialité, conditions d'utilisation, procédure de suppression de compte et sauvegardes Firestore.
