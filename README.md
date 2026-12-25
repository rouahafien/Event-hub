# EventHub

Application Angular 22 standalone pour consulter les événements des clubs ISET Radès, réserver des places et publier des événements.

## Lancement

```bash
npm install
npm start
```

Ouvrir `http://localhost:4200/`.

## Comptes de démonstration

| Compte | Mot de passe | Rôle |
|---|---|---|
| etudiant@iset.tn | etudiant123 | Étudiant |
| club@iset.tn | club123 | Organisateur |

## Exigences réalisées

- EF-01 : en-tête, navigation, pied de page différé — réalisé
- EF-02 : liste, cartes, badges, favoris et événements terminés — réalisé
- EF-03 : recherche, filtres, tri et trois pipes personnalisés — réalisé
- EF-04 : détail, paramètres de route et places disponibles — réalisé
- EF-05 : connexion, authGuard et organisateurGuard — réalisé
- EF-06 : formulaire réactif et réservation — réalisé
- EF-07 : réservations personnelles et annulation — réalisé
- EF-08 : création d'événement par l'organisateur — réalisé
- EF-09 : page 404 — réalisé
- EF-10 : persistance localStorage (session, réservations, événements créés et places réservées) — réalisé

## Difficultés rencontrées

Les paramètres de route sont lus avec les entrées de composant, ce qui nécessite `withComponentInputBinding()` dans la configuration du routeur. Les données initiales restent disponibles en mémoire et les réservations sont conservées dans `localStorage` lorsqu'il est disponible.

Pour repartir du jeu de données initial, supprimer les clés `eventhub_*` du localStorage.

## Captures d’écran

Voir le dossier `docs/`.

## Comptes et données

Les comptes de démonstration sont définis dans `src/app/donnees/utilisateurs.ts`.

## Notes de soutenance

- **`track` dans `@for`** : il permet à Angular d'associer chaque élément rendu à une identité stable. Une mauvaise clé peut réutiliser un DOM avec les mauvaises données.
- **Pipe pur** : il ne doit ni modifier son entrée ni avoir d'effets externes. Angular peut alors mettre en cache ses résultats.
- **`withComponentInputBinding()`** : il transforme un paramètre de route en entrée du composant. Ici, `id = input.required<string>()` reçoit directement `:id`.
- **Garde de route** : `authGuard` améliore l'expérience mais ne sécurise pas les données seules. Une vraie application doit vérifier les permissions côté serveur.
- **`inject()` et portée** : l'injection récupère une dépendance gérée par Angular. Avec `providedIn: 'root'`, le service est partagé dans toute l'application.
- **`computed()` et `effect()`** : `computed()` dérive une valeur mémorisée; `effect()` exécute une réaction comme la synchronisation localStorage.
