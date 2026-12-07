# AURIVEXA — portfolio de design d’interfaces financières

Site statique multi-pages compatible Cloudflare Pages. Les visuels WebP sont locaux dans `assets/`.

## Avant publication
1. Remplacer `CONTACT_EMAIL` dans `contact.html` et `mentions-legales.html`.
2. Créer une clé Web3Forms et remplacer `YOUR_WEB3FORMS_ACCESS_KEY` dans `contact.html`.
3. Compléter les mentions légales avec les informations réelles de l’éditeur.
4. Ajouter le domaine canonique dans les métadonnées si un domaine est choisi.

Le portfolio contient des concepts visuels seulement. Aucun écran n’ouvre un vrai compte et aucun formulaire ne collecte de données bancaires. Ne jamais placer de secret privé dans le code front-end.

## Déploiement Cloudflare Pages
1. Décompresser le dossier et pousser son contenu dans un dépôt GitHub.
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Sélectionner le dépôt et la branche de production.
4. Framework preset : `None`; Build command : laisser vide; Build output directory : `/` (racine du dépôt).
5. Lancer le déploiement, puis tester toutes les pages et le formulaire.
6. Pour Web3Forms, le formulaire envoie depuis le navigateur : la clé d’accès publique du formulaire sera visible dans le code. Configurez les protections anti-abus disponibles dans Web3Forms et n’y recueillez que des demandes de contact.
7. Vérifier les mentions légales, le domaine, les liens, l’accessibilité et Lighthouse sur mobile avant diffusion.

## Pages
- `/` — accueil
- `/portfolio.html` — portfolio
- `/produits.html` — produits conceptuels
- `/fiche-northstar.html`, `/fiche-orbit.html`, `/fiche-pulse.html` — fiches détaillées
- `/contact.html` — formulaire de contact
- `/mentions-legales.html` — mentions légales à compléter
