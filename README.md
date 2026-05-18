# Projet 1 — Avis et alertes de Montréal

**Étudiant :** Deiby Zapata

## Installation

```bash
npm install
```

## Démarrage

```bash
npm run dev
```

L'application sera accessible à l'adresse `http://localhost:5173`.

## Choix techniques

**React + Vite** — initialisation rapide du projet avec rechargement automatique pendant le développement.

**react-router-dom** — gestion du routage côté client avec `<Routes>`, `<Route>` et `<Outlet>` pour la mise en page partagée.

**useSearchParams** — les filtres (arrondissement, sujet, date) et la recherche sont stockés dans l'URL. Cela permet de partager ou rafraîchir la page sans perdre les filtres actifs.

**Servicio desacoplado** — les données sont isolées dans `src/services/alertes.js` avec des fonctions asynchrones (`getAlertes`, `getAlerteById`). Les composants ne connaissent pas la source des données, ce qui facilitera l'intégration d'une vraie API au projet 2.

**CSS vanilla** — un seul fichier `App.css` avec des variables CSS pour les couleurs officielles de la Ville de Montréal.