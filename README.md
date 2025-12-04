# Gestionnaire de Commandes

Ce programme permet de gérer les commandes d'une entreprise avec une interface graphique simple et intuitive.

## Fonctionnalités

- Ajout de clients avec leurs commandes
- Tri automatique par date, heure et nom
- Visualisation des commandes par client
- Calcul des totaux par objet
- Sauvegarde automatique des données

## Installation

### Version Exécutable (Recommandée)

1. Double-cliquez sur le fichier `GestionnaireCommandes.exe`
2. Le programme se lance directement, aucune installation requise

### Version Python

1. Assurez-vous d'avoir Python 3.6 ou supérieur installé
2. Double-cliquez sur le fichier :
   - Windows : `lancer_programme.bat`
   - Linux/Mac : `lancer_programme.sh`

## Utilisation

### Ajouter un Client

1. Allez dans l'onglet "Ajouter Client"
2. Remplissez les informations :
   - Nom du client
   - Date (jour et mois)
   - Heure (format 24h)
3. Ajoutez les commandes :
   - Entrez l'objet et la quantité
   - Cliquez sur "Ajouter Objet"
4. Cliquez sur "Enregistrer Client"

### Consulter les Clients

- Allez dans l'onglet "Liste Clients"
- Les clients sont triés par :
  1. Date
  2. Heure
  3. Ordre alphabétique des noms

### Voir les Totaux

- Allez dans l'onglet "Totaux par Objet"
- Affiche la somme des quantités pour chaque objet commandé

## Données

- Les données sont automatiquement sauvegardées dans `commandes.json`
- La sauvegarde se fait à chaque ajout de client
- Les données sont automatiquement chargées au démarrage