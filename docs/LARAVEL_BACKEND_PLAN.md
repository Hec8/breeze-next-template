# Plan Backend Laravel (API) pour ce frontend Next.js

## Stack recommandée

- Laravel 12+
- Laravel Sanctum
- Laravel Breeze API scaffolding
- Base de données: MySQL/PostgreSQL

## Pourquoi Sanctum

- Session cookies `httpOnly` (plus sûr qu'un stockage JS du token).
- Protection CSRF native via `/sanctum/csrf-cookie`.
- Flux natif Laravel, maintenance long terme.

## Routes API nécessaires

### Public

- `GET /sanctum/csrf-cookie`
- `POST /register`
- `POST /login`
- `POST /forgot-password`
- `POST /reset-password`

### Protégées (`auth:sanctum`)

- `GET /api/user`
- `POST /logout`
- `POST /email/verification-notification`

### Optionnelles mais conseillées

- `POST /api/auth/refresh` (si vous ajoutez une logique custom de rotation/session)
- `GET /api/me/permissions`

## Contrôleurs à prévoir

- `Auth\AuthenticatedSessionController`
- `Auth\RegisteredUserController`
- `Auth\PasswordResetLinkController`
- `Auth\NewPasswordController`
- `Auth\EmailVerificationNotificationController`
- `Api\UserController@show` (ou route closure `/api/user`)

## Modèles

- `User`
  - champs minimum: `name`, `email`, `password`, `email_verified_at`
  - champ conseillé: `role` (`user|admin`) pour un démarrage simple

## Middleware

- `auth:sanctum`
- `verified` (sur routes nécessitant email vérifié)
- `throttle` (login/reset)

## Migrations de base (exemple)

- Table `users` (+ `role` par défaut `user`)
- Tables reset password/failed jobs via migrations Laravel par défaut

## Commandes utiles

```bash
# Création
laravel new backend
cd backend

# Auth API
composer require laravel/breeze --dev
php artisan breeze:install api

# Migration
php artisan migrate

# Optionnel: ajouter un rôle simple
php artisan make:migration add_role_to_users_table --table=users
```

## Configuration `.env` backend

```dotenv
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:3000
SESSION_DRIVER=cookie
SESSION_DOMAIN=localhost
SANCTUM_STATEFUL_DOMAINS=localhost:3000
```

## CORS (`config/cors.php`)

Vérifier:

- `supports_credentials => true`
- Origine `http://localhost:3000`
- Méthodes/headers standards autorisés

## Flux de test minimal

1. `GET /sanctum/csrf-cookie`
2. `POST /register`
3. `GET /api/user` (doit retourner l'utilisateur)
4. `POST /logout`
5. `GET /api/user` (doit retourner 401)
