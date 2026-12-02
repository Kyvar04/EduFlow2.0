# EduFlow : kit corrigé (tout à plat)

Les icônes étaient dans un dossier `icons/` : GitHub depuis un téléphone ne permet pas d'envoyer un dossier, d'où des erreurs 404 dans PWABuilder. Ici, tous les fichiers sont à la RACINE.

1. GitHub : dépôt PUBLIC (par exemple `eduflow`), Add file > Upload files : sélectionne les 6 fichiers (index.html, manifest.json, sw.js, icon-192.png, icon-512.png, icon-maskable-512.png), Commit changes. Puis Settings > Pages > main > / (root) > Save.
2. Contrôle dans Chrome : https://kyvar04.github.io/NOM-DU-DEPOT/icon-192.png doit afficher l'image.
3. pwabuilder.com : analyse https://kyvar04.github.io/NOM-DU-DEPOT/ . Plus d'erreur rouge sur les icônes.
4. Package for stores > Android > Other Android. Package ID : io.github.kyvar04.eduflow
5. Envoie-moi le fichier « unsigned » : je le signe.
