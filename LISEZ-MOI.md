# LevelUP : mode d'emploi

## Voir le site tout de suite
Décompressez le dossier et double-cliquez sur `index.html`. Les articles d'exemple s'affichent sans rien installer.

## Changer le nom, les rubriques ou les types de jeu
Tout est dans `config.js` :
- `nom` : le nom du site, repris sur toutes les pages.
- `rubriques` et `types` : ajoutez, retirez ou renommez. Une fois le site en ligne, ne changez que `nom`, pas le mot de gauche.
- `exemples: false` : masque les articles inventés.
- `email` : l'adresse affichée sur la page Contact.

Les couleurs et les polices sont au début de `style.css`.
Palette : orange doux #E8A477, pêche clair #F3D5B8, crème #F5EFE6, brun taupe #887568, brun profond #332D29.
L'icône de l'onglet est dans `logo.svg`. Le logo de l'en-tête est au début de `site.js`.
Le bandeau de l'en-tête est `bandeau.webp`. Les images provisoires des articles sont à côté, une par type de jeu, nommées avec le mot de gauche de `config.js`. Pour les changer, remplacez-les en gardant les mêmes noms.
Polices : Manrope pour les titres, Inter pour les textes, les menus et les boutons.

## La base (comptes, articles, commentaires)
Le site est relié au projet Firebase `site-gaming-89770`. À vérifier dans la console Firebase :
1. Authentication : la connexion « E-mail / Mot de passe » est activée.
2. Firestore Database : la base est créée.
3. Firestore, onglet Règles : le contenu de `firestore.rules` est collé et publié. Indispensable : ces règles protègent les comptes et les articles.

## Créer le premier administrateur
1. Inscrivez-vous sur le site, page Connexion, onglet Inscription.
2. Dans la console Firebase, ouvrez Firestore, collection `users`, puis votre fiche.
3. Remplacez `role` : `lecteur` par `super-admin`, puis rechargez le site.

Vous pourrez ensuite donner les rôles aux autres depuis la page Comptes.

## Mettre en ligne
Avec les outils Firebase installés, lancez dans ce dossier :

    firebase login
    firebase deploy

## Les fichiers
- `index.html`, `categorie.html`, `article.html` : les pages lues par le public
- `creer-article.html`, `moderation.html`, `disposition.html`, `auteurs.html`, `pubs.html`, `gestion-comptes.html`, `permissions.html` : l'administration
- `site.js` : en-tête, pied de page, menu du compte, confort de lecture
- `journal.css` : mise en page des pages publiques
- `exemples.js` : articles d'exemple et images provisoires

## Pas encore actif
- La lettre de la rédaction
- « Mot de passe oublié » et « Se souvenir de moi » : déjà inactifs dans le site d'origine
- Les conditions d'utilisation et la politique de confidentialité : à rédiger avant d'ouvrir les inscriptions

## Envoyer sur GitHub depuis le site
Dans la page Sauvegarde, la section « Envoyer sur GitHub » envoie les fichiers sans passer par l'interface de GitHub.
1. Sur GitHub : Settings, Developer settings, Personal access tokens, Fine-grained tokens, Generate new token.
2. Repository access : Only select repositories, puis votre dépôt. Permissions : Contents, Read and write. Choisissez une expiration courte.
3. Collez la clé et le nom du dépôt dans la page. La clé n'est enregistrée nulle part.
Les fichiers supprimés du dossier ne sont pas supprimés sur GitHub : faites-le à la main si besoin.
