# Kasa

## Fichiers principaux

1. App.jsx : définit les routes du site et affiche le Header et le Footer sur toutes les pages.
2. App.scss : fixe la largeur maximale et les marges communes à toutes les pages.
3. index.scss : contient les styles globaux (police, couleurs, remise à zéro des marges).

## Pages

1. Home : affiche la bannière et la liste des logements sous forme de cartes.
2. About : affiche la bannière et les valeurs de Kasa dans des menus déroulants.
3. Property : affiche le détail d'un logement à partir de son identifiant dans l'URL.
4. Error : affiche la page 404 quand l'adresse n'existe pas.

## Composants

1. Header : affiche le logo et les liens de navigation.
2. Footer : affiche le logo et le copyright en bas de page.
3. Banner : affiche une image de fond avec un titre optionnel.
4. Card : affiche un logement (photo et titre) et mène à sa page de détail.
5. Collapse : affiche un titre qui ouvre ou ferme un contenu au clic.
6. Gallery : affiche les photos d'un logement avec des flèches pour passer de l'une à l'autre.
7. Tags : affiche les étiquettes d'un logement.
8. Host : affiche le nom et la photo de l'hôte.
9. Rating : affiche la note du logement sur 5 étoiles.
