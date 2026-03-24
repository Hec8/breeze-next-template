# Breeze Next + Laravel API Template

Template frontend Next.js moderne (App Router) prêt à être connecté à un backend Laravel API avec authentification Sanctum.

## 1) État du projet et audit rapide

### Ce qui a été modernisé

- Dépendances principales mises à niveau (Next.js, React, Axios, SWR, Headless UI, ESLint, Tailwind 3 latest).
- Refactor du hook auth pour une gestion d'erreurs robuste (validation Laravel `422`, erreurs réseau, redirections).
- Centralisation de la config API dans [src/config/api.js](src/config/api.js).
- Client API enrichi dans [src/lib/axios.js](src/lib/axios.js) (timeout, message d'erreur, debug optionnel).
- Correction de bugs de navigation/auth sur:
  - [src/app/(auth)/login/page.js](src/app/(auth)/login/page.js)
  - [src/app/(auth)/password-reset/[token]/page.js](src/app/(auth)/password-reset/[token]/page.js)
  - [src/app/(app)/Navigation.js](src/app/(app)/Navigation.js)

### Auth côté frontend (attendu Laravel)

Le frontend suit un flux **Laravel Sanctum SPA** (cookies sécurisés):

1. `GET /sanctum/csrf-cookie`
2. `POST /login` ou `POST /register`
3. `GET /api/user` pour hydrater la session
4. `POST /logout` pour invalider la session

Routes additionnelles utilisées:

- `POST /forgot-password`
- `POST /reset-password`
- `POST /email/verification-notification`

## 2) Installation frontend

Prérequis recommandés:

- Node.js 20+
- npm 10+

Étapes:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Frontend disponible sur `http://localhost:3000`.

## 3) Configuration environnement frontend

Variables clés dans [.env.example](.env.example):

- `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000`
- `NEXT_PUBLIC_BACKEND_URL=http://localhost:8000` (compat legacy)
- `NEXT_PUBLIC_ENABLE_API_DEBUG=false`

## 4) Setup backend Laravel rapide (recommandé)

### Pourquoi Sanctum (et non JWT) ?

Pour un couple Next.js + Laravel API sur même domaine logique (ou CORS contrôlé), **Sanctum** est plus sûr et plus simple:

- cookies `httpOnly` (token non exposé à JS)
- protection CSRF native
- intégration Laravel officielle
- maintenance long terme plus stable que la plupart des implémentations JWT custom

### Commandes de bootstrap backend

```bash
laravel new backend
cd backend

composer require laravel/breeze --dev
php artisan breeze:install api

php artisan migrate
php artisan serve
```

Variables `.env` backend minimales:

```dotenv
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
SESSION_DOMAIN=localhost
SANCTUM_STATEFUL_DOMAINS=localhost:3000
```

## 5) Plan backend à implémenter

Plan complet disponible dans [docs/LARAVEL_BACKEND_PLAN.md](docs/LARAVEL_BACKEND_PLAN.md).

Résumé:

- Contrôleurs auth (`login`, `register`, `logout`, `me`, `refresh` optionnel)
- Middleware `auth:sanctum`
- Vérification email et reset password
- Base rôles `user/admin` via champ `users.role` ou table pivot

## 6) Tester l'authentification de bout en bout

1. Lancer Laravel (`:8000`).
2. Lancer Next.js (`:3000`).
3. Créer un compte via `/register`.
4. Vérifier que `/dashboard` charge le user (`/api/user`).
5. Tester logout/login/password reset.

## 7) Mise à jour des dépendances

Commande recommandée:

```bash
npm outdated
npm update
```

Puis valider:

```bash
npm run lint
npm run build
```

## 8) Réutilisation comme template multi-projets

Workflow:

1. Cloner ce repo frontend.
2. Créer un backend Laravel via les commandes ci-dessus.
3. Adapter `.env.local` et `.env` backend.
4. Développer les features métier sur une base auth déjà prête.

---

Licence: MIT. Voir [LICENSE.md](LICENSE.md).
