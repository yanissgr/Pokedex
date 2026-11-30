# Pokédex

Application Pokédex en React + TypeScript + Vite, utilisant l'API [PokeAPI](https://pokeapi.co/).

- **Site en ligne** : https://A-COMPLETER.vercel.app
- **Dépôt GitHub** : https://github.com/yanissgr/Pokedex

## Fonctionnalités

- Interface en forme de **Pokédex ouvert** qui **tient entièrement dans l'écran** (seul le contenu des écrans défile, jamais la page) :
  - volet gauche : objectif bleu, voyants, écran (liste ou sprite), écran vert et croix directionnelle (page ou Pokémon précédent/suivant) ;
  - charnière au centre ;
  - volet droit : écran noir (aperçu du Pokémon survolé, ou infos et notes), touches bleues (accès direct aux pages, ou statistiques), touches blanches du menu, et deux rectangles en bas (formulaire de commentaire sur la fiche) ;
  - sur mobile, un seul volet est affiché : on glisse vers la droite pour ouvrir l'autre.
- **Tout en français** : noms des Pokémon, talents, types et statistiques
- Liste paginée des Pokémon (24 par page) avec leur numéro, leur image et leurs types
- La page courante est dans l'URL (`/?page=3`) : le retour depuis une fiche ramène à la bonne page
- Fiche détail : taille, poids, talents, statistiques en barres, navigation vers le Pokémon précédent/suivant
- Menu global : « Liste » et « Au hasard » (ouvre un Pokémon aléatoire)
- Commentaires par Pokémon : envoyés en **POST** avec axios, puis conservés dans le `localStorage`
- Gestion des états de chargement et d'erreur (avec bouton « Réessayer »)

## Lancer le projet

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` : serveur de développement
- `npm run build` : vérification TypeScript puis build de production
- `npm run lint` : analyse avec Oxlint
- `npm test` : lance les tests avec Vitest

## Architecture

Le projet suit la méthodologie **Feature-Sliced Design (FSD)** : le code est découpé en *couches*, chaque couche ne pouvant importer que celles situées **en dessous** d'elle.

```
app  →  pages  →  widgets  →  features  →  entities  →  shared
```

```
src/
├── app/                        Initialisation : point d'entrée, routes, styles globaux
│   ├── main.tsx
│   ├── App.tsx
│   └── App.css
├── pages/                      Écrans reliés aux routes
│   ├── home/                   Liste paginée des Pokémon
│   └── poke-details/           Détails d'un Pokémon
├── widgets/                    Blocs d'interface composés
│   └── pokedex-layout/         Coque du Pokédex (2 volets, charnière) + menu global
├── features/                   Actions utilisateur
│   ├── pagination/             Croix + écran vert (Pagination), touches bleues (PageKeys)
│   └── comments/               Commentaires : store (Context + useReducer), POST, CommentForm, CommentList
├── entities/                   Objets métier
│   └── pokemon/                Types, requêtes (getPokemon), traductions, PokeCard, PokeSprite, TypeBadges, StatKeys
└── shared/                     Code générique, sans logique métier
    ├── api/                    Clients axios (PokeAPI en GET, JSONPlaceholder en POST)
    ├── config/                 Constantes (Pokémon par page, numéro maximum)
    ├── ui/                     Composants visuels génériques (DPad)
    └── assets/                 Images (curseur)
```

Chaque *slice* (`home`, `pokemon`, `comments`…) est organisée en segments (`ui/` pour les composants et leurs styles, `model/` pour les types et l'état, `api/` pour les requêtes, `lib/` pour les fonctions utilitaires) et expose une **API publique** via son `index.ts` : les autres couches n'importent jamais un fichier interne directement.

Exemple : `pages/home` place ses éléments dans les emplacements du widget `PokedexLayout` (`screen`, `controls`, `display`, `keys`, `bottom`) : `PokeCard` (`entities/pokemon`) dans l'écran, `Pagination` et `PageKeys` (`features/pagination`) dans les commandes et les touches bleues. La coque est ainsi écrite une seule fois et partagée par les deux pages.

### Technologies

| Rôle | Outil |
| --- | --- |
| Framework | React 19 |
| Langage | TypeScript |
| Bundler | Vite |
| Routage | react-router-dom |
| Requêtes HTTP | axios |
| Lint | Oxlint |
| Tests | Vitest + Testing Library |

## Stratégie de rendu

L'application utilise le **CSR (Client-Side Rendering)** sous forme de **SPA** :

- Vite génère un `index.html` quasi vide et des fichiers JavaScript ; React construit toute l'interface dans le navigateur.
- React Router change de page sans recharger le site.
- Les données sont récupérées côté client (axios dans des `useEffect`), avec un état de chargement affiché pendant l'attente.
- Sur Vercel, `vercel.json` redirige toutes les URL vers `index.html` : on peut donc ouvrir ou recharger directement `/pokeDetails/25` sans erreur 404.
- Le code est découpé par route (voir *Performances*) : chaque page n'est téléchargée que lorsqu'elle est affichée.

Ce choix est adapté ici : il n'y a pas d'enjeu de référencement, et les données viennent d'une API publique déjà rapide. Un rendu serveur (SSR avec Next.js) ou statique (SSG) serait plus pertinent pour un site qui doit être bien référencé.

## Optimisation des performances

- **Code splitting par route** ([App.tsx](src/app/App.tsx)) : les pages sont chargées avec `React.lazy` + `Suspense`. Au build, Vite produit un fichier `home-*.js` et un fichier `poke-details-*.js` séparés du reste : la fiche détail n'est téléchargée que si l'utilisateur l'ouvre.
- **`React.memo` sur `PokeCard`** ([PokeCard.tsx](src/entities/pokemon/ui/PokeCard.tsx)) : une carte n'est pas re-rendue si son Pokémon n'a pas changé.
- **Images** : `loading="lazy"` (les images hors de l'écran ne sont chargées qu'au défilement), `decoding="async"`, et `width`/`height` fixés pour éviter les décalages de mise en page.
- **24 Pokémon par page au lieu de 100** : chaque Pokémon demande 2 requêtes (données + nom français), on passe donc de 201 à 49 requêtes par page.
- **Traductions des types et statistiques en local** plutôt que par l'API : 0 requête au lieu d'une par type et par statistique.
- **Annulation des requêtes** avec `AbortController` quand on change de page avant la fin du chargement.
- **`preconnect`** vers les domaines des polices et des images dans [index.html](index.html).

## KISS et qualité du code

On applique le principe **KISS (Keep It Simple, Stupid)** : la solution la plus simple qui répond au besoin.

- **Pas de librairie superflue** : la gestion d'état utilise ce que React fournit déjà (Context + `useReducer`) plutôt que Redux ; les styles sont en CSS simple.
- **État dérivé plutôt que dupliqué** : la page courante est lue dans l'URL au lieu d'être recopiée dans un `useState`. Dans [PokeDetails.tsx](src/pages/poke-details/ui/PokeDetails.tsx), l'état « en chargement » est calculé (`result.id !== id`) au lieu d'être stocké.
- **Petits composants à une seule responsabilité**, réutilisés : `PokedexLayout` (la coque, commune aux deux pages), `TypeBadges` (cartes, aperçu, fiche), `DPad` (pagination et Pokémon précédent/suivant), `formatNumber` (`25` → `#025`).
- **Constantes centralisées** dans `shared/config` au lieu de valeurs écrites en dur à plusieurs endroits.
- **Outils** : TypeScript strict, lint avec Oxlint (lancé dans la CI), tests automatisés.

## Gestion d'état moderne

Les commentaires utilisent **Context API + `useReducer`** ([features/comments/model](src/features/comments/model)) :

- [`reducer.ts`](src/features/comments/model/reducer.ts) : fonction pure `commentsReducer(state, action)`. Toute modification passe par une action (`{ type: "added", comment }`), ce qui rend l'état prévisible et facile à tester.
- [`CommentsProvider.tsx`](src/features/comments/model/CommentsProvider.tsx) : fournit l'état à toute l'application (placé dans `App`). L'état initial est lu dans le `localStorage`, puis sauvegardé à chaque changement avec un `useEffect`.
- [`useComments.ts`](src/features/comments/model/useComments.ts) : hook personnalisé qui renvoie les commentaires d'un Pokémon (filtrés avec `useMemo`) et une fonction `addComment` qui envoie le commentaire en **POST** avec axios, puis déclenche l'action.

Les composants n'accèdent jamais directement au `localStorage` ni au contexte : ils passent par `useComments`.

L'**URL** sert aussi d'état : `useSearchParams` stocke la page de la liste (`/?page=3`), ce qui la rend partageable et conservée au retour arrière.

## Requêtes HTTP (axios)

| Méthode | API | Utilisation |
| --- | --- | --- |
| GET | `https://pokeapi.co/api/v2/pokemon` | Liste paginée et détails d'un Pokémon |
| GET | `https://pokeapi.co/api/v2/pokemon-species/{id}` | Nom français du Pokémon |
| GET | `https://pokeapi.co/api/v2/ability/{id}` | Nom français des talents (fiche détail uniquement) |
| POST | `https://jsonplaceholder.typicode.com/comments` | Envoi d'un commentaire |

Les requêtes vers PokeAPI sont regroupées dans [getPokemon.ts](src/entities/pokemon/api/getPokemon.ts). Les noms français viennent de l'API (champ `names`, langue `fr`) ; les 18 types et les 6 statistiques, qui ne changent jamais, sont traduits avec un simple dictionnaire ([translations.ts](src/entities/pokemon/lib/translations.ts)) pour éviter des requêtes inutiles.

JSONPlaceholder est une fausse API REST : elle répond `201 Created` mais n'enregistre rien. Les commentaires sont donc conservés localement après une réponse réussie ; si le POST échoue, un message d'erreur s'affiche et le texte reste dans le formulaire.

## Tests

Les tests sont lancés avec `npm test` (Vitest, environnement jsdom).

- **Tests unitaires** :
  - [Pagination.test.tsx](src/features/pagination/ui/Pagination.test.tsx) : bouton « Précédent » désactivé sur la page 1, clic sur « Suivant ».
  - [reducer.test.ts](src/features/comments/model/reducer.test.ts) : ajout d'un commentaire par le reducer, filtrage des données invalides du `localStorage`.
- **Tests fonctionnels** ([App.functional.test.tsx](src/app/App.functional.test.tsx)) : montent toute l'application avec des API simulées. Ils couvrent le parcours liste → détails → retour, l'erreur de chargement suivie du « Réessayer », et l'ajout d'un commentaire (POST puis affichage).

Les API sont simulées avec `vi.mock`, les tests ne dépendent donc pas d'Internet.

## CI/CD

Le workflow GitHub Actions ([deploy.yaml](.github/workflows/deploy.yaml)) se déclenche à chaque push sur `main` :

1. **test** : installation (`npm ci`), lint, tests.
2. **deploy** : déploiement en production sur Vercel (uniquement si `test` réussit).

Secrets requis dans le dépôt GitHub : `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
