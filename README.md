# EventHub

Application Angular 22 standalone pour la gestion des événements des clubs étudiants.

## Commandes

```bash
npm install
npm start
npm run build
npm test -- --watch=false
```

Après démarrage, ouvrir `http://localhost:4200/`.

## Comptes de démonstration

| Identifiant | Mot de passe | Rôle |
|---|---|---|
| etudiant@iset.tn | etudiant123 | Étudiant |
| club@iset.tn | club123 | Organisateur |

## Exigences réalisées dans cette étape

- EF-01 : structure générale, en-tête, pied de page différé
- EF-02 : liste des événements, cartes standalone, favoris
- EF-03 : recherche, filtres, tri, pipes personnalisés
- EF-04 : détail routé avec liaison des paramètres
- EF-09 : page introuvable

## Partie 1 — Modèles et données

- interfaces `Evenement`, `Reservation` et `Utilisateur`
- catégories d’événements
- huit événements initiaux
- cas particuliers : événement complet, une seule place restante, événement passé

## Partie 2 — Architecture

- dossiers `modeles`, `donnees`, `services`, `pipes`, `composants` et `pages`
- composants standalone d’en-tête, pied de page et carte
- layout principal avec `router-outlet`
- routes principales préparées pour le lazy loading
