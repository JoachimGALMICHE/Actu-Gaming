# Mode d'emploi

## Voir le site tout de suite
Décompressez le dossier et double-cliquez sur `index.html`. Les articles d'exemple s'affichent sans rien installer.

## Changer le nom, les rubriques ou les types de jeu
Tout est dans `config.js` :
- `nom` : le nom du site, repris sur toutes les pages. Mettez `nomProvisoire: false` pour retirer l'étiquette.
- `rubriques` et `types` : ajoutez, retirez ou renommez. Une fois le site en ligne, ne changez que `nom`, pas le mot de gauche.
- `exemples: false` : masque les articles inventés.
- `email` : l'adresse affichée sur la page Contact.

Les couleurs et les polices sont au début de `style.css`.
Palette : orange doux #E8A477, pêche clair #F3D5B8, crème #F5EFE6, brun taupe #887568, brun profond #332D29.
Polices : Manrope pour les titres, Inter pour les textes, les menus et les boutons.

## Relier votre base (comptes, articles, commentaires)
Le site n'est volontairement plus relié à la base de L'Œil d'Euclide. Il lui faut son propre projet.

1. Sur https://console.firebase.google.com, créez un projet.
2. Dans Authentication, activez la connexion « E-mail / Mot de passe ».
3. Dans Firestore Database, créez une base en mode production.
4. Dans Firestore, onglet Règles, collez le contenu de `firestore.rules` et publiez. Cette étape est indispensable : ces règles protègent les comptes et les articles.
5. Dans les paramètres du projet, ajoutez une application Web. Copiez les valeurs données dans la partie `firebase` de `config.js`.
6. Dans `.firebaserc`, remplacez `A_REMPLIR` par l'identifiant du projet.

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
